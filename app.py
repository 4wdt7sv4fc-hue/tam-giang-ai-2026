
import os
import json
import time
from urllib.parse import urlencode
from urllib.request import urlopen
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv
from google import genai
from google.genai import types

# Đọc API Key
load_dotenv()
api_key = os.getenv("GOOGLE_API_KEY")

app = Flask(__name__)
CORS(app)

# Cấu hình Gemini và tự thử lại khi máy chủ quá tải
client = None

if api_key:
    client = genai.Client(
        api_key=api_key,
        http_options=types.HttpOptions(
            retry_options=types.HttpRetryOptions(
                attempts=5,
                initial_delay=2.0,
                max_delay=30.0,
                exp_base=2.0,
                http_status_codes=[408, 429, 500, 502, 503, 504]
            ),
            timeout=120000
        )
    )


@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return response


@app.route("/")
def home():
    return send_from_directory(app.root_path, "index.html")


@app.route("/<path:filename>")
def serve_frontend(filename):
    return send_from_directory(app.root_path, filename)



# =====================================
# SHARED WEATHER API - TAM GIANG
# =====================================

_weather_cache = {
    "time": 0,
    "data": None,
    "last_error_time": 0
}

WEATHER_CACHE_SECONDS = 900
WEATHER_RETRY_SECONDS = 300



def get_weather_data():
    now = time.time()

    # Dùng dữ liệu cache nếu còn mới
    if (
        _weather_cache["data"] is not None
        and now - _weather_cache["time"] < WEATHER_CACHE_SECONDS
    ):
        return _weather_cache["data"], False

    # Tránh gọi API liên tục khi cả hai nguồn lỗi
    if (
        _weather_cache["data"] is None
        and now - _weather_cache["last_error_time"] < WEATHER_RETRY_SECONDS
    ):
        return None, False

    # 1. Thử Open-Meteo trước
    params = {
        "latitude": 16.55,
        "longitude": 107.55,
        "current": (
            "temperature_2m,apparent_temperature,"
            "relative_humidity_2m,precipitation,"
            "weather_code,wind_speed_10m,wind_gusts_10m"
        ),
        "hourly": (
            "temperature_2m,precipitation_probability,"
            "precipitation,wind_speed_10m,"
            "wind_gusts_10m,weather_code"
        ),
        "daily": (
            "temperature_2m_max,temperature_2m_min,"
            "precipitation_probability_max,"
            "precipitation_sum,wind_speed_10m_max"
        ),
        "forecast_days": 3,
        "timezone": "Asia/Ho_Chi_Minh"
    }

    url = "https://api.open-meteo.com/v1/forecast?" + urlencode(params)

    try:
        with urlopen(url, timeout=15) as response:
            data = json.loads(response.read().decode("utf-8"))

        data["source_name"] = "Open-Meteo"

        _weather_cache["data"] = data
        _weather_cache["time"] = time.time()
        _weather_cache["last_error_time"] = 0

        print("Đã lấy dữ liệu từ Open-Meteo")
        return data, False

    except Exception as primary_error:
        print("Open-Meteo lỗi:", primary_error)

    # 2. Open-Meteo lỗi thì chuyển sang WeatherAPI
    api_key = os.getenv("WEATHER_API_KEY")

    if api_key:
        try:
            weather_params = {
                "key": api_key,
                "q": "16.55,107.55",
                "days": 2,
                "aqi": "no",
                "alerts": "no"
            }

            weather_url = (
                "https://api.weatherapi.com/v1/forecast.json?"
                + urlencode(weather_params)
            )

            with urlopen(weather_url, timeout=15) as response:
                raw = json.loads(response.read().decode("utf-8"))

            current_raw = raw["current"]
            forecast = raw["forecast"]["forecastday"]

            # Mã thời tiết dông của WeatherAPI
            thunder_codes = [1087, 1273, 1276, 1279, 1282]

            current_code = (
                95 if current_raw["condition"]["code"] in thunder_codes
                else 0
            )

            hours = []
            for day in forecast:
                for hour in day["hour"]:
                    code = hour["condition"]["code"]
                    hours.append({
                        "time": hour["time"],
                        "temperature_2m": hour["temp_c"],
                        "precipitation_probability": hour["chance_of_rain"],
                        "precipitation": hour["precip_mm"],
                        "wind_speed_10m": hour["wind_kph"],
                        "wind_gusts_10m": hour["gust_kph"],
                        "weather_code": 95 if code in thunder_codes else 0
                    })

            daily = raw["forecast"]["forecastday"]

            data = {
                "current": {
                    "time": current_raw["last_updated"],
                    "temperature_2m": current_raw["temp_c"],
                    "apparent_temperature": current_raw["feelslike_c"],
                    "relative_humidity_2m": current_raw["humidity"],
                    "precipitation": current_raw["precip_mm"],
                    "weather_code": current_code,
                    "wind_speed_10m": current_raw["wind_kph"],
                    "wind_gusts_10m": current_raw["gust_kph"]
                },
                "hourly": {
                    "time": [h["time"] for h in hours],
                    "temperature_2m": [h["temperature_2m"] for h in hours],
                    "precipitation_probability": [
                        h["precipitation_probability"] for h in hours
                    ],
                    "precipitation": [h["precipitation"] for h in hours],
                    "wind_speed_10m": [h["wind_speed_10m"] for h in hours],
                    "wind_gusts_10m": [h["wind_gusts_10m"] for h in hours],
                    "weather_code": [h["weather_code"] for h in hours]
                },
                "daily": {
                    "time": [d["date"] for d in daily],
                    "temperature_2m_max": [
                        d["day"]["maxtemp_c"] for d in daily
                    ],
                    "temperature_2m_min": [
                        d["day"]["mintemp_c"] for d in daily
                    ],
                    "precipitation_probability_max": [
                        d["day"]["daily_chance_of_rain"] for d in daily
                    ],
                    "precipitation_sum": [
                        d["day"]["totalprecip_mm"] for d in daily
                    ],
                    "wind_speed_10m_max": [
                        d["day"]["maxwind_kph"] for d in daily
                    ]
                },
                "source_name": "WeatherAPI"
            }

            _weather_cache["data"] = data
            _weather_cache["time"] = time.time()
            _weather_cache["last_error_time"] = 0

            print("Đã chuyển sang WeatherAPI thành công")
            return data, False

        except Exception as backup_error:
            print("WeatherAPI cũng bị lỗi:", backup_error)

    else:
        print("Chưa cấu hình WEATHER_API_KEY")

    # 3. Cả hai nguồn đều lỗi
    _weather_cache["last_error_time"] = time.time()

    if _weather_cache["data"] is not None:
        return _weather_cache["data"], True

    return None, False


# =====================================
# WEATHER API
# =====================================

@app.route("/api/weather", methods=["GET"])
def weather():
    data, is_stale = get_weather_data()

    if data is None:
        return jsonify({
            "error": "Chưa lấy được dữ liệu thời tiết. Vui lòng thử lại sau."
        }), 503

    result = dict(data)
    result["data_status"] = "stale" if is_stale else "fresh"

    return jsonify(result)


# =====================================
# AUTOMATIC ROUTE ALERTS
# =====================================

@app.route("/api/route-alerts", methods=["GET"])
def route_alerts():
    weather_data, is_stale = get_weather_data()

    if weather_data is None:
        return jsonify({
            "status": "unavailable",
            "scope": "weather_only",
            "message": "Chưa lấy được dữ liệu thời tiết. Vui lòng thử lại sau.",
            "alerts": []
        }), 503

    current = weather_data.get("current", {})
    hourly = weather_data.get("hourly", {})

    alerts = []

    # 1. Dông bão hiện tại
    weather_code = current.get("weather_code")

    if weather_code in [95, 96, 99]:
        alerts.append({
            "type": "storm",
            "level": "danger",
            "title": "Cảnh báo dông bão",
            "message": (
                "Dữ liệu thời tiết ghi nhận có dông bão "
                "tại khu vực Tam Giang. Du khách nên kiểm tra "
                "điều kiện an toàn trước khi tiếp tục hành trình."
            )
        })

    # 2. Gió giật mạnh
    wind_gust = current.get("wind_gusts_10m")

    if wind_gust is not None and wind_gust >= 50:
        alerts.append({
            "type": "strong_wind",
            "level": "warning",
            "title": "Cảnh báo gió giật mạnh",
            "message": (
                f"Gió giật hiện tại khoảng {wind_gust} km/h. "
                "Du khách nên thận trọng khi tham quan trên đầm."
            )
        })

    # 3. Nguy cơ mưa lớn trong 24 giờ
    probabilities = hourly.get("precipitation_probability", [])[:24]
    rainfall = hourly.get("precipitation", [])[:24]

    max_probability = max(
        [x for x in probabilities if x is not None],
        default=0
    )

    max_rainfall = max(
        [x for x in rainfall if x is not None],
        default=0
    )

    if max_probability >= 80:
        alerts.append({
            "type": "heavy_rain",
            "level": "warning",
            "title": "Dự báo nguy cơ mưa lớn",
            "message": (
                "Dự báo 24 giờ tới có khả năng mưa cao "
                f"(xác suất cao nhất {max_probability}%, "
                f"lượng mưa theo giờ cao nhất {max_rainfall} mm). "
                "Du khách nên theo dõi thời tiết và cân nhắc "
                "điều chỉnh lịch trình."
            )
        })

    return jsonify({
        "status": "stale" if is_stale else (
            "warning" if alerts else "no_warning"
        ),
        "scope": "weather_only",
        "source": weather_data.get("source_name", "Unknown"),
        "checked_at": current.get("time"),
        "message": (
            "Dữ liệu thời tiết đang được sử dụng từ bản lưu cũ. "
            "Thông tin có thể chưa phản ánh điều kiện hiện tại."
            if is_stale else (
                "Đã phát hiện dấu hiệu thời tiết cần chú ý."
                if alerts else
                "Chưa phát hiện các ngưỡng cảnh báo thời tiết "
                "được thiết lập. Điều này không đảm bảo "
                "điều kiện di chuyển an toàn."
            )
        ),
        "alerts": alerts
    })

@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    question = data.get("message", "").strip()

    if not question:
        return jsonify({
            "reply": "Bạn hãy nhập câu hỏi nhé!"
        }), 400

    if not client:
        return jsonify({
            "reply": "Chưa tìm thấy API Key. Hãy kiểm tra file .env nhé!"
        }), 500

    try:
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=question,
            config=types.GenerateContentConfig(
                
system_instruction=(
    "You are AI ECOGUIDE, a bilingual Vietnamese-English "
    "eco-tourism assistant for the TAM GIANG AI project in Hue, Vietnam. "

    "LANGUAGE RULES (VERY IMPORTANT): "
    "1. Detect the language of the user's current message. "
    "2. If the user writes in English, respond entirely in English. "
    "3. If the user writes in Vietnamese, respond entirely in Vietnamese. "
    "4. Follow the language of each new message independently. "
    "5. Never switch languages just because the topic is about "
    "a Vietnamese location, culture, or destination. "
    "6. Keep place names in their original Vietnamese form when appropriate, "
    "but explain everything in the user's language. "

    "You can introduce destinations, explain local culture and ecosystems, "
    "recommend tourist activities, and create detailed travel itineraries. "

    "Be friendly, clear, accurate, and informative. "
    "Focus on Tam Giang Lagoon, eco-tourism, local culture, "
    "the environment, and local communities. "
    "Never invent ticket prices, opening hours, or unverified facts."
),

                max_output_tokens=500,
                temperature=0.4
            )
        )

        reply = response.text or "Gemini chưa tạo được câu trả lời."

        return jsonify({"reply": reply})

    except Exception as error:
        print("Lỗi Gemini:", error)

        return jsonify({
            "reply": (
                "Gemini hiện chưa thể trả lời. "
                "Bạn hãy thử lại sau một chút nhé!"
            )
        }), 503


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5001)),
        debug=False
    )
