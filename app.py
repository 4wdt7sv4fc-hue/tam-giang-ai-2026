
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
# WEATHER API - TAM GIANG
# =====================================

@app.route("/api/weather", methods=["GET"])
def weather():
    params = {
        "latitude": 16.55,
        "longitude": 107.55,
        "current": (
            "temperature_2m,"
            "apparent_temperature,"
            "relative_humidity_2m,"
            "precipitation,"
            "weather_code,"
            "wind_speed_10m,"
            "wind_gusts_10m"
        ),
        "hourly": (
            "temperature_2m,"
            "precipitation_probability,"
            "precipitation,"
            "wind_speed_10m"
        ),
        "daily": (
            "temperature_2m_max,"
            "temperature_2m_min,"
            "precipitation_probability_max,"
            "precipitation_sum,"
            "wind_speed_10m_max"
        ),
        "forecast_days": 3,
        "timezone": "Asia/Bangkok"
    }

    url = "https://api.open-meteo.com/v1/forecast?" + urlencode(params)

    try:
        with urlopen(url, timeout=15) as response:
            weather_data = json.loads(
                response.read().decode("utf-8")
            )

        return jsonify(weather_data)

    except Exception as error:
        print("Lỗi thời tiết:", error)

        return jsonify({
            "error": "Không thể lấy dữ liệu thời tiết."
        }), 503


# =====================================
# AUTOMATIC ROUTE ALERTS - TAM GIANG
# =====================================

_alert_cache = {
    "time": 0,
    "data": None
}

@app.route("/api/route-alerts", methods=["GET"])
def route_alerts():
    # Cache 10 phút để tránh gọi API thời tiết liên tục
    now = time.time()

    if _alert_cache["data"] and now - _alert_cache["time"] < 600:
        return jsonify(_alert_cache["data"])

    params = {
        "latitude": 16.55,
        "longitude": 107.55,
        "current": (
            "temperature_2m,"
            "precipitation,"
            "weather_code,"
            "wind_speed_10m,"
            "wind_gusts_10m"
        ),
        "hourly": (
            "precipitation_probability,"
            "precipitation,"
            "wind_speed_10m,"
            "wind_gusts_10m,"
            "weather_code"
        ),
        "forecast_days": 2,
        "timezone": "Asia/Ho_Chi_Minh"
    }

    url = "https://api.open-meteo.com/v1/forecast?" + urlencode(params)

    try:
        with urlopen(url, timeout=15) as response:
            weather_data = json.loads(
                response.read().decode("utf-8")
            )

        current = weather_data.get("current", {})
        hourly = weather_data.get("hourly", {})

        alerts = []

        # 1. Kiểm tra dông bão hiện tại
        weather_code = current.get("weather_code")

        if weather_code in [95, 96, 99]:
            alerts.append({
                "type": "storm",
                "level": "danger",
                "title": "Cảnh báo dông bão",
                "message": (
                    "Dữ liệu thời tiết ghi nhận có dông bão "
                    "tại khu vực Tam Giang. "
                    "Du khách nên kiểm tra điều kiện an toàn "
                    "trước khi tiếp tục hành trình."
                )
            })

        # 2. Kiểm tra gió giật hiện tại
        wind_gust = current.get("wind_gusts_10m")

        if wind_gust is not None and wind_gust >= 50:
            alerts.append({
                "type": "strong_wind",
                "level": "warning",
                "title": "Cảnh báo gió giật mạnh",
                "message": (
                    f"Gió giật hiện tại khoảng {wind_gust} km/h. "
                    "Du khách nên thận trọng với hoạt động "
                    "tham quan trên đầm và di chuyển bằng thuyền."
                )
            })

        # 3. Kiểm tra mưa lớn trong 24 giờ tới
        probabilities = hourly.get(
            "precipitation_probability", []
        )[:24]

        rainfall = hourly.get("precipitation", [])[:24]

        max_probability = max(
            [x for x in probabilities if x is not None],
            default=0
        )

        max_rainfall = max(
            [x for x in rainfall if x is not None],
            default=0
        )

        if max_probability >= 70 and max_rainfall >= 5:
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

        result = {
            "status": "warning" if alerts else "no_warning",
            "scope": "weather_only",
            "source": "Open-Meteo",
            "checked_at": current.get("time"),
            "message": (
                "Đã phát hiện dấu hiệu thời tiết cần chú ý."
                if alerts else
                "Chưa phát hiện các ngưỡng cảnh báo thời tiết "
                "được thiết lập. Điều này không đảm bảo "
                "điều kiện di chuyển an toàn."
            ),
            "alerts": alerts
        }

        _alert_cache["time"] = now
        _alert_cache["data"] = result

        return jsonify(result)

    except Exception as error:
        print("Lỗi kiểm tra cảnh báo:", error)

        return jsonify({
            "status": "unavailable",
            "scope": "weather_only",
            "message": "Không thể kiểm tra dữ liệu thời tiết lúc này.",
            "alerts": []
        }), 503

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
