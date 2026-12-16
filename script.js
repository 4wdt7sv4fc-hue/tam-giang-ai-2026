// =====================================
// TAM GIANG AI - LANGUAGE & THEME
// =====================================
let currentLang = localStorage.getItem("tg-language") || "vi";
const placeEnglish = {
  TG001:{name:"Ru Cha Mangrove Forest",label:"NATURE",desc:"A characteristic mangrove forest, suitable for learning about ecosystems and natural landscapes."},
  TG002:{name:"Dam Chuon Lagoon",label:"NATURE",desc:"A lagoon landscape connected with local waterscapes and livelihoods."},
  TG003:{name:"Tam Giang Lagoon",label:"NATURE",desc:"A large lagoon area with scenic, ecological and cultural value."},
  TG004:{name:"Hai Duong Area",label:"CULTURE",desc:"A lagoon-side area where specific visitor sites and local information still need to be confirmed."},
  TG005:{name:"Thuan An (Fishing Port and Fishing Village)",label:"COMMUNITY",desc:"A coastal area connected with community life and local activities."},
  TG006:{name:"Ngu My Thanh Community Tourism Site",label:"COMMUNITY",desc:"A destination included in the project's community-tourism category."},
  TG007:{name:"Con Toc",label:"COMMUNITY",desc:"A destination listed for community experiences in the project's database."},
  TG008:{name:"An Truyen Communal House",label:"CULTURE",desc:"A cultural and historical site associated with Chuon village."},
  TG009:{name:"Chuon Village Rice Cake Craft Village",label:"CULTURE",desc:"The destination name still needs to be cross-checked with the project's route data."},
  "TG010":{"name": "Ngu My Thanh Floating Market", "label": "COMMUNITY", "desc": "A floating seafood trading point within the Ngu My Thanh community-tourism area."},
  "TG011":{"name": "Cu Lac – Ngu My Thanh Mural Route", "label": "CULTURE", "desc": "An outdoor mural route showing fishing life, lagoon scenery and environmental messages."},
  "TG012":{"name": "Tam Giang Lagoon Aquatic Life Exhibition", "label": "NATURE", "desc": "An exhibition space introduced in Ngu My Thanh community tourism; its location and operating status still need confirmation."},
  "TG013":{"name": "Quang Loi Lagoon", "label": "NATURE", "desc": "A broad lagoon landscape with ecological and livelihood value; a specific visitor access point has not yet been identified."},
  "TG014":{"name": "Huong Vi Tam Giang Stop", "label": "COMMUNITY", "desc": "A stop known as Huong Vi Tam Giang in Ngu My Thanh; its operator and services should be confirmed before visiting."},
  "TG015":{"name": "Bao La Bamboo and Rattan Weaving Cooperative", "label": "CULTURE", "desc": "A cooperative associated with Bao La bamboo and rattan weaving; visitor workshops need confirmation."},
  "TG016":{"name": "Bao La Village Communal House", "label": "CULTURE", "desc": "A village communal house with potential historical and community-culture value; visitor arrangements need confirmation."},
  "TG017":{"name": "Thai Duong Village Communal House", "label": "CULTURE", "desc": "A communal house associated with the beliefs and community life of Thai Duong Ha fishing village."},
  "TG018":{"name": "Ba Giang Shrine (Thai Duong Phu Nhan)", "label": "CULTURE", "desc": "A folk-belief site in the cultural area of Thuan An; its official name, exact location and management should be confirmed."},
  "TG019":{"name": "Thuan An Fishing Port", "label": "COMMUNITY", "desc": "A fishing port where visitors may learn about fishing livelihoods, unloading and seafood distribution from permitted areas."},
  "TG020":{"name": "Thuan An Market", "label": "COMMUNITY", "desc": "A local market where visitors can learn about seafood trading and everyday life in the coastal community."},
  "TG021":{"name": "An Duong Fish Sauce Craft Village", "label": "CULTURE", "desc": "A traditional fish-sauce craft area; visits should be arranged with a specific producer."},
  "TG022":{"name": "Phu Hai Boat Anchorage", "label": "COMMUNITY", "desc": "A boat anchorage used by local fishers, including for shelter during poor weather; it is not automatically an organized tourist site."},
  "TG023":{"name": "Lang Trai – Cu Lai Fish Sauce Craft Village", "label": "CULTURE", "desc": "A traditional fish-sauce and fermented seafood craft area in Cu Lai; visits require prior agreement with a producer."},
  "TG024":{"name": "Phu Hai Beach", "label": "NATURE", "desc": "A coastal beach area in Phu Hai; the access point and current shoreline conditions need field checking."}
};
const placeImages = {
  "TG001": "https://images.vietnam.travel/inline-images/56-.jpg",
  "TG002": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2j6WQEivjbkMfzAzEbNh6IJaFG0PnDuwk_fTyvj6RzA&s=10",
  "TG003": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF0yZPK61C9aNPfp_gDojeGMNzMDwM0m9p-aS1UBgbOg&s=10",
  "TG004": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDrS4aEDOQuIroT274qnUKiMe-tZ5xigxJdojaeyDAZw&s=10",
  "TG005": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlbz9D_tMj2OhKyA4VGFrv8ZJnHYXBAkrzFSnaz2cqpg&s=10",
  "TG006": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiK6Orql4Pd29l6CsdzFJLYy94sdE0gt5DyseIA_fiqQ&s=10",
  "TG007": "https://admindandien.hue.gov.vn/Portals/60/Uploads/H57.106/Nam2026/Thang10/DJI_20260930095309_0034_D_compressed.jpg",
  "TG008": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpywoo5RvChAkOxHn_6zUd9Cg6GsD0r8uZzDun8b-WUg&s=10",
  "TG009": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7OBUG8bzaEqcoKU_s9hKw3N7qZmC15M6WOY9_Tq8_6A&s=10",
  "TG010": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV8r_AeAyBc_dBUuuWMX53GODjhChaG7hxpUWEX377Sw&s=10",
  "TG011": "https://mediaen.vietnamplus.vn/images/cc571c067c64d4f85fb35f04673bf2965c9e24b45de90414b0aaa37e2fd5341fb3d7fd267068dd530c98a4c3b747c0c2/01_1.jpg",
  "TG012": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT36ArPT8BLPDOXo3ywoGYJt0GBl82pJbnPYsVrytGYA&s=10",
  "TG013": "https://thanhnien.mediacdn.vn/Uploaded/duyphuc/2022_05_28/hinh-1-2-1565.jpg",
  "TG014": "https://media.vietravel.com/images/Content/pha-tam-giang-12250.jpg",
  "TG015": "https://bvhttdl.mediacdn.vn/291773308735864832/2025/11/16/z7230476368274152123efb45b4ccc46582dbd720ebb93-176329421495551505851.jpg",
  "TG016": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS13wtx-J-GPllk6dMuUXR7AIharDqTe1dHXBnogi8WXBSk5QNolUpH9XE&s=10",
  "TG017": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_9qRYDSORDVE9tp-H_Lcbg-IXIEGYKQn3bQ8guSDSkw&s=10",
  "TG018": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR_rFzUtJO_2wJcp-wn94Butysv77yUx3NmZ6rPWlYFg&s=10",
  "TG019": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVCqmqypniUkFRYDRjKsed0wpkep6-2FsWCbRQQoBYfw&s=10",
  "TG020": "https://huetripo.hue.gov.vn/uploads/DaPhuongTien/2026/a513b9db-8ab4-4792-a37f-4204de5bf7ca_1781237161.jpg",
  "TG021": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtXzJpbW2XXoYqvtwGLtI6obV0ZpNKUN3vXH0uO4CFNw&s=10",
  "TG022": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRldv51nOGk05HF2NkgN-7AOFCBiziz6HoFqaQQLbjXOhuk7GmBxyhy5kzF&s=10",
  "TG023": "https://www.dulichvn.org.vn/nhaptin/uploads/images/2023/Thang6/306-Thua-Thien-Hue-Kha-gia-nho-ruoc-nuoc-mam.jpg",
  "TG024": "https://vietnambeauty.com.vn/uploads/wp-content/uploads/2022/10/10-2.jpg"
};

const tr = (vi,en) => currentLang === "en" ? en : vi;
const placeName = p => currentLang === "en" ? (placeEnglish[p.code]?.name || p.name) : p.name;
const placeDesc = p => currentLang === "en" ? (placeEnglish[p.code]?.desc || p.desc) : p.desc;
const placeLabel = p => currentLang === "en" ? (placeEnglish[p.code]?.label || p.label.toUpperCase()) : p.label.toUpperCase();

const places = [
 {code:"TG001",name:"Rú Chá",category:"nature",label:"Thiên nhiên",icon:"🌿",desc:"Khu rừng ngập mặn đặc trưng, phù hợp tìm hiểu hệ sinh thái và cảnh quan tự nhiên."},
 {code:"TG002",name:"Đầm Chuồn",category:"nature",label:"Thiên nhiên",icon:"🌅",desc:"Không gian đầm phá gắn với cảnh quan mặt nước và sinh kế địa phương."},
 {code:"TG003",name:"Phá Tam Giang",category:"nature",label:"Thiên nhiên",icon:"🌊",desc:"Vùng đầm phá rộng lớn, có giá trị cảnh quan, sinh thái và văn hóa."},
 {code:"TG004",name:"Khu vực Hải Dương cũ",category:"culture",label:"Văn hóa",icon:"🏘️",desc:"Khu vực ven phá cần tiếp tục xác định điểm tham quan và thông tin địa phương cụ thể."},
 {code:"TG005",name:"Thuận An (Cửa biển và làng chài)",category:"community",label:"Cộng đồng",icon:"⛵",desc:"Khu vực ven biển gắn với đời sống cộng đồng và hoạt động địa phương."},
 {code:"TG006",name:"Điểm du lịch cộng đồng Ngư Mỹ Thạnh",category:"community",label:"Cộng đồng",icon:"🛶",desc:"Địa điểm được dự án đưa vào nhóm du lịch cộng đồng."},
 {code:"TG007",name:"Cồn Tộc",category:"community",label:"Cộng đồng",icon:"🏝️",desc:"Địa điểm thuộc nhóm trải nghiệm cộng đồng trong cơ sở dữ liệu dự án."},
 {code:"TG008",name:"Đình làng An Truyền (đình làng Chuồn)",category:"culture",label:"Văn hóa",icon:"🏛️",desc:"Địa điểm văn hóa, lịch sử gắn với không gian làng Chuồn."},
 {code:"TG009",name:"Làng nghề bánh chưng, bánh tét làng Chuồn",category:"culture",label:"Văn hóa",icon:"🎋",desc:"Tên địa điểm đang cần đối chiếu lại với bảng kết nối tuyến trong dữ liệu dự án."},
 {"code": "TG010", "name": "Khu chợ nổi Ngư Mỹ Thạnh", "category": "community", "label": "Cộng đồng", "icon": "🛶", "desc": "Điểm giao thương thủy sản trên mặt nước; thuộc cụm du lịch cộng đồng Ngư Mỹ Thạnh (TG006)."},
 {"code": "TG011", "name": "Tuyến đường bích họa Cư Lạc – Ngư Mỹ Thạnh", "category": "culture", "label": "Văn hóa", "icon": "🎨", "desc": "Tuyến tranh bích họa ngoài trời phản ánh đời sống ngư dân, cảnh quan sinh thái và thông điệp bảo vệ môi trường; thuộc không gian du lịch cộng đồng Ngư Mỹ Thạnh."},
 {"code": "TG012", "name": "Nhà trưng bày sinh vật Phá Tam Giang", "category": "nature", "label": "Thiên nhiên", "icon": "🐟", "desc": "Địa điểm được giới thiệu trong sản phẩm du lịch cộng đồng Ngư Mỹ Thạnh, phục vụ tìm hiểu sinh vật và hệ sinh thái Phá Tam Giang; cần xác minh vị trí, tình trạng hoạt động và điều kiện tham quan."},
 {"code": "TG013", "name": "Đầm Quảng Lợi", "category": "nature", "label": "Thiên nhiên", "icon": "🌊", "desc": "Khu vực cảnh quan đầm phá có tiềm năng tìm hiểu hệ sinh thái nước lợ và sinh kế thủy sản; là vùng rộng, chưa xác định điểm tiếp cận tham quan cụ thể."},
 {"code": "TG014", "name": "Điểm dừng chân Hương Vị Tam Giang", "category": "community", "label": "Cộng đồng", "icon": "🍲", "desc": "Cơ sở/điểm dừng chân được giới thiệu với tên Hương Vị Tam Giang tại khu vực Ngư Mỹ Thạnh; cần xác minh chủ thể vận hành, dịch vụ và khả năng tiếp nhận khách."},
 {"code": "TG015", "name": "Hợp tác xã Mây tre đan Bao La", "category": "culture", "label": "Văn hóa", "icon": "🧺", "desc": "Cơ sở hợp tác xã gắn với nghề mây tre đan Bao La; có giá trị tìm hiểu nghề thủ công truyền thống. Chưa xác minh việc tổ chức trải nghiệm cho khách."},
 {"code": "TG016", "name": "Đình làng Bao La", "category": "culture", "label": "Văn hóa", "icon": "🏛️", "desc": "Địa điểm văn hóa làng tại Bao La, có tiềm năng tìm hiểu lịch sử và không gian sinh hoạt cộng đồng; cần xác minh hồ sơ di tích, thời gian mở cửa và quy định tham quan."},
 {"code": "TG017", "name": "Đình làng Thái Dương", "category": "culture", "label": "Văn hóa", "icon": "🏛️", "desc": "Đình làng gắn với đời sống tín ngưỡng và sinh hoạt cộng đồng của cư dân làng biển Thái Dương Hạ."},
 {"code": "TG018", "name": "Miếu Bà Giàng (Thái Dương Phu Nhân)", "category": "culture", "label": "Văn hóa", "icon": "🛕", "desc": "Địa điểm tín ngưỡng dân gian được nhắc đến trong không gian văn hóa cư dân vùng cửa biển Thuận An; cần xác minh chính xác tên gọi, vị trí và đơn vị quản lý."},
 {"code": "TG019", "name": "Cảng cá Thuận An", "category": "community", "label": "Cộng đồng", "icon": "⚓", "desc": "Khu vực cảng cá phục vụ tàu thuyền và hoạt động nghề cá, có giá trị tìm hiểu chuỗi khai thác, bốc dỡ và tiêu thụ thủy sản."},
 {"code": "TG020", "name": "Chợ Thuận An", "category": "community", "label": "Cộng đồng", "icon": "🧺", "desc": "Chợ dân sinh phục vụ cư dân địa phương và khách đến khu vực biển Thuận An; có thể tìm hiểu hoạt động mua bán thủy sản và sản vật địa phương."},
 {"code": "TG021", "name": "Làng nghề nước mắm An Dương", "category": "culture", "label": "Văn hóa", "icon": "🧂", "desc": "Làng nghề truyền thống gắn với hoạt động sản xuất và chế biến nước mắm; địa phương có nhiều cơ sở sản xuất, chế biến nước mắm."},
 {"code": "TG022", "name": "Âu thuyền Phú Hải", "category": "community", "label": "Cộng đồng", "icon": "⛵", "desc": "Khu neo đậu tàu thuyền phục vụ ngư dân, đặc biệt trong hoạt động neo đậu và tránh trú thời tiết bất lợi; không mặc nhiên là điểm du lịch có tổ chức."},
 {"code": "TG023", "name": "Làng nghề nước mắm Làng Trài – Cự Lại", "category": "culture", "label": "Văn hóa", "icon": "🧂", "desc": "Khu vực Cự Lại gắn với nghề chế biến mắm và nước mắm truyền thống; có cơ sở sản xuất nước mắm, ruốc Phú An tại địa phương."},
 {"code": "TG024", "name": "Bãi biển Phú Hải", "category": "nature", "label": "Thiên nhiên", "icon": "🏖️", "desc": "Đoạn bờ biển thuộc khu vực Phú Hải, gắn với cảnh quan ven biển và sinh hoạt của cư dân địa phương; cần khảo sát điểm tiếp cận cụ thể và hiện trạng bờ biển."}
];
const grid=document.getElementById("placeGrid"), search=document.getElementById("searchInput");
let active="all";
function render(){
 const q=search.value.trim().toLocaleLowerCase();
 const shown=places.filter(p=>(active==="all"||p.category===active)&&(`${p.name} ${placeName(p)}`).toLocaleLowerCase().includes(q));
 grid.innerHTML=shown.length?shown.map(p=>`<article class="place-card" tabindex="0" role="button" data-code="${p.code}"><div class="place-image" style="background-image:url('${placeImages[p.code]}')"><span class="place-code">${p.code}</span><span class="place-icon">${p.icon}</span><span class="place-image-title">${placeName(p)}</span></div><div class="place-card-content"><p>${placeDesc(p)}</p><span class="place-category">${placeLabel(p)}</span></div></article>`).join(""):`<p>${tr("Không tìm thấy địa điểm phù hợp.","No matching destinations found.")}</p>`;
 grid.querySelectorAll(".place-card").forEach(card=>{card.addEventListener("click",()=>openPlace(card.dataset.code));card.addEventListener("keydown",e=>{if(e.key==="Enter")openPlace(card.dataset.code)})});
}
function openPlace(code){
 const p=places.find(x=>x.code===code);if(!p)return;
 document.getElementById("modalCode").textContent=p.code;
 document.getElementById("modalTitle").textContent=placeName(p);
 document.getElementById("modalDescription").textContent=placeDesc(p);
 const m=document.getElementById("placeModal");m.classList.add("show");m.setAttribute("aria-hidden","false");
}
function closeModal(){const m=document.getElementById("placeModal");m.classList.remove("show");m.setAttribute("aria-hidden","true")}
search.addEventListener("input",render);
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");b.classList.add("active");active=b.dataset.filter;render()}));
document.getElementById("modalClose").addEventListener("click",closeModal);
document.getElementById("placeModal").addEventListener("click",e=>{if(e.target.id==="placeModal")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
render();

// ================================
// KHOI TAO BAN DO TAM GIANG AI
// ================================

const leafletMap = L.map('leafletMap').setView([16.55, 107.55], 10);

// Ban do nen du lieu OpenStreetMap + CARTO Voyager (khong dung ten tinh cu).
// Ban do nen OpenStreetMap
const baseMap = L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }
).addTo(leafletMap);

// Ranh gioi 34 tinh/thanh cap tinh sau sap xep 2025.
// Du lieu GeoJSON cong khai; neu nguon khong tai duoc, ban do nen van hoat dong binh thuong.
const PROVINCE_GEOJSON_URL =
    'https://raw.githubusercontent.com/truongdinh018/GeoVN/main/data/provinces.geojson';
let provinceBoundaryLayer = null;

async function taiRanhGioi34TinhThanh() {
    try {
        const response = await fetch(PROVINCE_GEOJSON_URL);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const geojson = await response.json();

        provinceBoundaryLayer = L.geoJSON(geojson, {
            style: {
                color: '#087f68',
                weight: 1.5,
                opacity: 0.85,
                fillColor: '#65bca5',
                fillOpacity: 0.06
            },
            onEachFeature: (feature, layer) => {
                const props = feature.properties || {};
                const tenTinh = props.fullName || props.name || props.NAME_1 || props.ten || 'Tỉnh/thành phố';
                layer.bindTooltip(tenTinh, {
                    sticky: true,
                    direction: 'center',
                    className: 'province-boundary-label'
                });
                layer.bindPopup(`<strong>${tenTinh}</strong><br>Đơn vị hành chính cấp tỉnh theo dữ liệu mới.`);
            }
        });

        provinceBoundaryLayer.addTo(leafletMap);
        L.control.layers({ 'Bản đồ giao thông': baseMap }, {
            'Ranh giới 34 tỉnh/thành': provinceBoundaryLayer
        }, { collapsed: true }).addTo(leafletMap);

        // Nút xem toàn quốc; không tự zoom ra khỏi khu vực du lịch Tam Giang.
        const VietnamViewControl = L.Control.extend({
            options: { position: 'topleft' },
            onAdd: function () {
                const container = L.DomUtil.create('div', 'leaflet-bar');
                const button = L.DomUtil.create('a', '', container);
                button.href = '#';
                button.title = 'Xem toàn bộ Việt Nam';
                button.setAttribute('aria-label', 'Xem toàn bộ Việt Nam');
                button.textContent = 'VN';
                button.style.width = '34px';
                button.style.fontWeight = '700';
                button.style.textAlign = 'center';
                button.style.fontSize = '12px';
                L.DomEvent.disableClickPropagation(container);
                L.DomEvent.on(button, 'click', function (event) {
                    L.DomEvent.preventDefault(event);
                    leafletMap.fitBounds(provinceBoundaryLayer.getBounds(), { padding: [20, 20] });
                });
                return container;
            }
        });
        new VietnamViewControl().addTo(leafletMap);
    } catch (error) {
        console.error('Không tải được ranh giới 34 tỉnh/thành:', error);
        console.warn('Bản đồ vẫn hoạt động với lớp nền OpenStreetMap/CARTO.');
    }
}

taiRanhGioi34TinhThanh();

// DU LIEU GOOGLE SHEETS
const GOOGLE_SHEET_CSV =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vTqvbfCY31yrlkgxZg68y_T0PKlds5I0a_MsxTQDYdL8odeh1Gw7nrjuV56y70nGsHhPNaWWUuGDV1G/pub?gid=1827304340&single=true&output=csv";
// DU LIEU 9 DIA DIEM THAM KHAO
const diaDiemThamKhao = [
    { id:"TG001", ten:"Rú Chá", lat:16.5576434792532, lng:107.611407935788, trangThai:"Tọa độ đã xác thực trong dữ liệu dự án. Khả năng đón khách cần xác minh." },

    { id:"TG002", ten:"Đầm Chuồn", lat:16.5175256060128, lng:107.646731266475, trangThai:"Tọa độ tham khảo – cần xác minh." },

    { id:"TG003", ten:"Phá Tam Giang", lat:16.6153925652321, lng:107.5032578199, trangThai:"Khu vực rộng – cần xác định điểm tham quan cụ thể." },

    { id:"TG004", ten:"Khu vực Hải Dương cũ", lat:16.5884988308145, lng:107.603806546996, trangThai:"Tọa độ tham khảo – cần xác minh." },

    { id:"TG005", ten:"Thuận An", lat:16.5695670298764, lng:107.622524555409, trangThai:"Tọa độ tham khảo – cần xác minh." },

    { id:"TG006", ten:"Ngư Mỹ Thạnh", lat:16.5992510735094, lng:107.496486379970, trangThai:"Tọa độ tham khảo – cần xác minh." },

    { id:"TG007", ten:"Cồn Tộc", lat:16.6028397384936, lng:107.509888054071, trangThai:"Tọa độ tham khảo – cần xác minh." },

    { id:"TG008", ten:"Đình làng An Truyền", lat:16.5073793569098, lng:107.633035164623, trangThai:"Tọa độ tham khảo – cần xác minh." },

    { id:"TG009", ten:"Làng nghề bánh làng Chuồn", lat:16.5072124593343, lng:107.631316772297, trangThai:"Tọa độ tham khảo – cần xác minh." },
    {"id": "TG010", "ten": "Khu chợ nổi Ngư Mỹ Thạnh", "lat": 16.5993863637761, "lng": 107.496383377854, "trangThai": "Tọa độ tham khảo từ bảng dữ liệu dự án; cần xác minh thực địa.", "moTa": "Điểm giao thương thủy sản trên mặt nước; thuộc cụm du lịch cộng đồng Ngư Mỹ Thạnh (TG006).", "sinhThai": "", "vanHoa": "", "hoatDong": "Quan sát chợ nổi; tìm hiểu giao thương thủy sản và đời sống ngư dân. Thường được giới thiệu hoạt động buổi sáng sớm; cần xác minh lịch thực tế.", "baoTon": "Không cản trở mua bán; chỉ quan sát tại nơi được phép; xin phép trước khi chụp ảnh/phỏng vấn."},
    {"id": "TG011", "ten": "Tuyến đường bích họa Cư Lạc – Ngư Mỹ Thạnh", "lat": 16.5978927948795, "lng": 107.497088008255, "trangThai": "Tọa độ tham khảo từ bảng dữ liệu dự án; cần xác minh thực địa.", "moTa": "Tuyến tranh bích họa ngoài trời phản ánh đời sống ngư dân, cảnh quan sinh thái và thông điệp bảo vệ môi trường; thuộc không gian du lịch cộng đồng Ngư Mỹ Thạnh.", "sinhThai": "", "vanHoa": "Thể hiện đời sống, văn hóa cộng đồng và thông điệp giảm rác thải nhựa.", "hoatDong": "", "baoTon": "Không vẽ, viết hoặc tác động lên tranh; không xả rác; tôn trọng không gian sinh hoạt của người dân."},
    {"id": "TG012", "ten": "Nhà trưng bày sinh vật Phá Tam Giang", "lat": 16.5990847738737, "lng": 107.496451652919, "trangThai": "Tọa độ tham khảo từ bảng dữ liệu dự án; cần xác minh thực địa.", "moTa": "Địa điểm được giới thiệu trong sản phẩm du lịch cộng đồng Ngư Mỹ Thạnh, phục vụ tìm hiểu sinh vật và hệ sinh thái Phá Tam Giang; cần xác minh vị trí, tình trạng hoạt động và điều kiện tham quan.", "sinhThai": "Giúp tìm hiểu đa dạng sinh học và sinh vật vùng đầm phá.", "vanHoa": "", "hoatDong": "Tìm hiểu, quan sát nội dung trưng bày khi được phép.", "baoTon": "Không tự ý chạm vào mẫu vật; tuân thủ nội quy; không thu bắt sinh vật ngoài tự nhiên."},
    {"id": "TG013", "ten": "Đầm Quảng Lợi", "lat": 16.6194931357384, "lng": 107.470056922031, "trangThai": "Tọa độ tham khảo từ bảng dữ liệu dự án; cần xác minh thực địa.", "moTa": "Khu vực cảnh quan đầm phá có tiềm năng tìm hiểu hệ sinh thái nước lợ và sinh kế thủy sản; là vùng rộng, chưa xác định điểm tiếp cận tham quan cụ thể.", "sinhThai": "Có giá trị cảnh quan và tiềm năng tìm hiểu hệ sinh thái nước lợ; cần khảo sát tại điểm cụ thể.", "vanHoa": "", "hoatDong": "Quan sát cảnh quan và tìm hiểu sinh kế thủy sản tại điểm tiếp cận được phép; chưa xác nhận dịch vụ.", "baoTon": "Không tự ý xuống nước hoặc lên phương tiện; chỉ tiếp cận nơi được phép; cần đánh giá an toàn bờ nước và thời tiết."},
    {"id": "TG014", "ten": "Điểm dừng chân Hương Vị Tam Giang", "lat": 16.5995773904203, "lng": 107.496484097844, "trangThai": "Tọa độ tham khảo từ bảng dữ liệu dự án; cần xác minh thực địa.", "moTa": "Cơ sở/điểm dừng chân được giới thiệu với tên Hương Vị Tam Giang tại khu vực Ngư Mỹ Thạnh; cần xác minh chủ thể vận hành, dịch vụ và khả năng tiếp nhận khách.", "sinhThai": "Gắn với không gian sinh thái đầm phá; chưa xác minh hoạt động giáo dục sinh thái cụ thể.", "vanHoa": "", "hoatDong": "Chỉ ghi nhận trải nghiệm ẩm thực/sản vật sau khi xác minh đơn vị cung cấp và điều kiện phục vụ.", "baoTon": "Liên hệ trước; xác minh giá, dịch vụ, vệ sinh an toàn thực phẩm và khả năng tiếp nhận đoàn."},
    {"id": "TG015", "ten": "Hợp tác xã Mây tre đan Bao La", "lat": 16.5346376174106, "lng": 107.487502550864, "trangThai": "Tọa độ tham khảo từ bảng dữ liệu dự án; cần xác minh thực địa.", "moTa": "Cơ sở hợp tác xã gắn với nghề mây tre đan Bao La; có giá trị tìm hiểu nghề thủ công truyền thống. Chưa xác minh việc tổ chức trải nghiệm cho khách.", "sinhThai": "", "vanHoa": "", "hoatDong": "Tìm hiểu quy trình, sản phẩm mây tre đan; chỉ tổ chức trải nghiệm thực hành khi hợp tác xã xác nhận và cho phép.", "baoTon": "Tôn trọng quy trình sản xuất; không tự ý sử dụng dụng cụ; hỏi trước khi chụp ảnh; xác minh khả năng tiếp nhận đoàn và chi phí."},
    {"id": "TG016", "ten": "Đình làng Bao La", "lat": 16.5345450508085, "lng": 107.486697888215, "trangThai": "Tọa độ tham khảo từ bảng dữ liệu dự án; cần xác minh thực địa.", "moTa": "Địa điểm văn hóa làng tại Bao La, có tiềm năng tìm hiểu lịch sử và không gian sinh hoạt cộng đồng; cần xác minh hồ sơ di tích, thời gian mở cửa và quy định tham quan.", "sinhThai": "", "vanHoa": "", "hoatDong": "Tìm hiểu kiến trúc và văn hóa làng khi được phép; chưa xác nhận hoạt động thuyết minh hoặc đón khách thường xuyên.", "baoTon": "Giữ trật tự, trang phục phù hợp; không tự ý vào khu vực thờ tự hoặc chạm vào đồ thờ; xin phép trước khi chụp ảnh."},
    {"id": "TG017", "ten": "Đình làng Thái Dương", "lat": 16.5578455717207, "lng": 107.646634037371, "trangThai": "Tọa độ tham khảo từ bảng dữ liệu dự án; cần xác minh thực địa.", "moTa": "Đình làng gắn với đời sống tín ngưỡng và sinh hoạt cộng đồng của cư dân làng biển Thái Dương Hạ.", "sinhThai": "", "vanHoa": "Gắn với lịch sử làng biển, tín ngưỡng dân gian và lễ hội Cầu Ngư của cư dân địa phương.", "hoatDong": "Tôn trọng không gian thờ tự; giữ trật tự; không tự ý chạm vào đồ thờ hoặc tổ chức hoạt động khi chưa được đồng ý.", "baoTon": "Cổng thông tin thành phố Huế; thông tin địa điểm Đình làng Thái Dương Hạ; cần khảo sát và xác minh với đại diện làng."},
    {"id": "TG018", "ten": "Miếu Bà Giàng (Thái Dương Phu Nhân)", "lat": 16.5560816274267, "lng": 107.648606946568, "trangThai": "Tọa độ tham khảo từ bảng dữ liệu dự án; cần xác minh thực địa.", "moTa": "Địa điểm tín ngưỡng dân gian được nhắc đến trong không gian văn hóa cư dân vùng cửa biển Thuận An; cần xác minh chính xác tên gọi, vị trí và đơn vị quản lý.", "sinhThai": "", "vanHoa": "Gắn với tín ngưỡng dân gian và đời sống tinh thần của cư dân vùng biển.", "hoatDong": "Không tự ý vào khu vực thờ tự; giữ thái độ trang nghiêm; xin phép trước khi chụp ảnh hoặc ghi hình.", "baoTon": "Thông tin địa phương về tín ngưỡng Thái Dương; cần xác minh trực tiếp với đại diện làng và cơ quan văn hóa."},
    {"id": "TG019", "ten": "Cảng cá Thuận An", "lat": 16.5516848959464, "lng": 107.638350074849, "trangThai": "Tọa độ tham khảo từ bảng dữ liệu dự án; cần xác minh thực địa.", "moTa": "Khu vực cảng cá phục vụ tàu thuyền và hoạt động nghề cá, có giá trị tìm hiểu chuỗi khai thác, bốc dỡ và tiêu thụ thủy sản.", "sinhThai": "", "vanHoa": "", "hoatDong": "Quan sát hoạt động tàu cá, tìm hiểu quy trình bốc dỡ và phân loại thủy sản tại khu vực được phép; cần liên hệ đơn vị quản lý trước khi tổ chức đoàn.", "baoTon": "Chỉ quan sát tại vị trí an toàn; không đi vào khu vực hạn chế; không cản trở tàu thuyền, xe vận chuyển và hoạt động lao động."},
    {"id": "TG020", "ten": "Chợ Thuận An", "lat": 16.5556453450353, "lng": 107.648643650865, "trangThai": "Tọa độ tham khảo từ bảng dữ liệu dự án; cần xác minh thực địa.", "moTa": "Chợ dân sinh phục vụ cư dân địa phương và khách đến khu vực biển Thuận An; có thể tìm hiểu hoạt động mua bán thủy sản và sản vật địa phương.", "sinhThai": "", "vanHoa": "", "hoatDong": "Quan sát hoạt động chợ; tìm hiểu các loại thủy sản tươi, khô và sản vật địa phương; có thể trải nghiệm lựa chọn thực phẩm cùng người dân khi được đồng ý.", "baoTon": "Không cản trở hoạt động mua bán; giữ vệ sinh; hỏi giá trước khi mua; xin phép trước khi chụp ảnh người bán."},
    {"id": "TG021", "ten": "Làng nghề nước mắm An Dương", "lat": 16.5361519187028, "lng": 107.687321159716, "trangThai": "Tọa độ tham khảo từ bảng dữ liệu dự án; cần xác minh thực địa.", "moTa": "Làng nghề truyền thống gắn với hoạt động sản xuất và chế biến nước mắm; địa phương có nhiều cơ sở sản xuất, chế biến nước mắm.", "sinhThai": "", "vanHoa": "", "hoatDong": "Tìm hiểu quy trình sản xuất nước mắm tại cơ sở đồng ý đón khách; quan sát nguyên liệu, dụng cụ, quy trình ủ chượp và sản phẩm.", "baoTon": "Liên hệ cơ sở trước; tuân thủ quy định vệ sinh và an toàn; không tự ý mở nắp chum, bể ủ hoặc chạm vào nguyên liệu."},
    {"id": "TG022", "ten": "Âu thuyền Phú Hải", "lat": 16.522627200589, "lng": 107.700091393193, "trangThai": "Tọa độ tham khảo từ bảng dữ liệu dự án; cần xác minh thực địa.", "moTa": "Khu neo đậu tàu thuyền phục vụ ngư dân, đặc biệt trong hoạt động neo đậu và tránh trú thời tiết bất lợi; không mặc nhiên là điểm du lịch có tổ chức.", "sinhThai": "", "vanHoa": "", "hoatDong": "Quan sát tàu thuyền neo đậu từ vị trí được phép; tìm hiểu vai trò của âu thuyền trong đời sống ngư dân thông qua người địa phương.", "baoTon": "Không xuống tàu khi chưa được phép; tránh mép nước và khu vực vận hành; không cản trở hoạt động neo đậu, cứu hộ hoặc phòng chống thiên tai."},
    {"id": "TG023", "ten": "Làng nghề nước mắm Làng Trài – Cự Lại", "lat": 16.5276377689313, "lng": 107.701347131956, "trangThai": "Tọa độ tham khảo từ bảng dữ liệu dự án; cần xác minh thực địa.", "moTa": "Khu vực Cự Lại gắn với nghề chế biến mắm và nước mắm truyền thống; có cơ sở sản xuất nước mắm, ruốc Phú An tại địa phương.", "sinhThai": "", "vanHoa": "", "hoatDong": "Tìm hiểu quy trình chế biến mắm, nước mắm tại cơ sở đồng ý tiếp nhận; tìm hiểu sản phẩm và cách sử dụng trong ẩm thực địa phương.", "baoTon": "Liên hệ cơ sở trước; tuân thủ vệ sinh, an toàn và quy định tại nơi sản xuất; không tự ý chạm vào nguyên liệu hoặc dụng cụ."},
    {"id": "TG024", "ten": "Bãi biển Phú Hải", "lat": 16.5286330796926, "lng": 107.704200922029, "trangThai": "Tọa độ tham khảo từ bảng dữ liệu dự án; cần xác minh thực địa.", "moTa": "Đoạn bờ biển thuộc khu vực Phú Hải, gắn với cảnh quan ven biển và sinh hoạt của cư dân địa phương; cần khảo sát điểm tiếp cận cụ thể và hiện trạng bờ biển.", "sinhThai": "Có giá trị cảnh quan biển và tiềm năng tìm hiểu môi trường ven bờ.", "vanHoa": "Gắn với sinh hoạt, nghề đánh bắt gần bờ và đời sống cộng đồng ven biển.", "hoatDong": "Kiểm tra xâm thực, thời tiết, sóng và dòng chảy; không xuống nước khi không có điều kiện an toàn; không xả rác.", "baoTon": "Dữ liệu địa điểm Bãi biển Phú Hải; cần khảo sát thực địa, xác định ranh giới và điểm tiếp cận phù hợp."}
];

// DU LIEU GOOGLE SHEETS

// DOC DU LIEU TU GOOGLE SHEETS
async function taiDuLieuGoogleSheets() {
    try {
        const response = await fetch(GOOGLE_SHEET_CSV);

        if (!response.ok) {
            throw new Error("Không thể tải dữ liệu Google Sheets");
        }

        const csvText = await response.text();

        const ketQua = Papa.parse(csvText, {
            header: true,
            skipEmptyLines: true
        });

        console.log("Du lieu Google Sheets:", ketQua.data);

        return ketQua.data;

    } catch (error) {
        console.error("Loi doc Google Sheets:", error);
        return [];
    }
}
// HIEN THI CAC GHIM VA THONG TIN TU GOOGLE SHEETS
async function hienThiGhim() {
    const duLieuSheet = await taiDuLieuGoogleSheets();
    const tatCaGhim = [];

    diaDiemThamKhao.forEach(diaDiem => {
        const thongTin = duLieuSheet.find(row =>
    (row.ID || "").trim() === diaDiem.id
);

        const diaDiemLocal = places.find(place => place.code === diaDiem.id);
        const ten = thongTin?.TEN_DIA_DIEM || diaDiem.ten;
        const moTa = thongTin?.MO_TA || diaDiem.moTa || diaDiemLocal?.desc || diaDiem.trangThai;
        const sinhThai = thongTin?.GIA_TRI_SINH_THAI || diaDiem.sinhThai || "";
        const vanHoa = thongTin?.GIA_TRI_VAN_HOA || diaDiem.vanHoa || "";
        const hoatDong = thongTin?.HOAT_DONG_TRAI_NGHIEM || diaDiem.hoatDong || "";
        const baoTon = thongTin?.KHUYEN_NGHI_BAO_TON || diaDiem.baoTon || "";
        const anh = (thongTin?.URL_ANH || "").trim();

        const popup = `
            <div style="width:250px">
                <h3>${ten}</h3>
                ${anh ? `
                    <img src="${anh}"
                         alt="${ten}"
                         style="width:100%; border-radius:8px; margin:8px 0;">
                ` : ""}
                <p>${moTa}</p>
                ${sinhThai
                    ? `<p><b>${tr("Giá trị sinh thái:","Ecological value:")}</b> ${sinhThai}</p>` : ""}
                ${vanHoa
                    ? `<p><b>${tr("Giá trị văn hóa:","Cultural value:")}</b> ${vanHoa}</p>` : ""}
                ${hoatDong
                    ? `<p><b>${tr("Hoạt động trải nghiệm:","Activities:")}</b> ${hoatDong}</p>` : ""}
                ${baoTon
                    ? `<p><b>${tr("Khuyến nghị bảo tồn:","Conservation recommendations:")}</b> ${baoTon}</p>` : ""}
            </div>
        `;

        const ghim = L.marker([diaDiem.lat, diaDiem.lng])
            .addTo(leafletMap)
            .bindPopup(popup);

        tatCaGhim.push(ghim);
    });

    const nhomGhim = L.featureGroup(tatCaGhim);

    leafletMap.fitBounds(nhomGhim.getBounds(), {
        padding: [35, 35]
    });
}

hienThiGhim();

// CHUYỂN ĐỔI CHẾ ĐỘ AI SMART ROUTE
const routeModeButtons = document.querySelectorAll(".route-mode-btn");
const manualSelection = document.getElementById("manualPlaceSelection");

routeModeButtons.forEach(button => {
    button.addEventListener("click", function () {
        // Xóa trạng thái active của cả hai nút
        routeModeButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Đánh dấu nút đang được chọn
        this.classList.add("active");

        // Hiện hoặc ẩn phần chọn địa điểm thủ công
        const mode = this.dataset.mode;

        if (manualSelection) {
            manualSelection.hidden = mode !== "manual";
        }
    });
});
// HIỂN THỊ DANH SÁCH ĐỊA ĐIỂM ĐỂ TỰ CHỌN
const routePlaceOptions = document.getElementById("routePlaceOptions");

if (routePlaceOptions) {
    routePlaceOptions.innerHTML = places.map(place => `
        <label class="route-place-option">
            <input type="checkbox" value="${place.code}">
            <span>${place.icon} ${placeName(place)}</span>
        </label>
    `).join("");
}

// ========================================
// CHUC NANG TAO HANH TRINH AI SMART ROUTE
// ========================================

const createRouteBtn = document.getElementById("createRouteBtn");
const routeResult = document.getElementById("routeResult");

let routeLine = null;
let routeNumberMarkers = null;

// CSS cho marker danh so tren tuyen.
(function addRouteMarkerStyles() {
    if (document.getElementById('route-marker-styles')) return;
    const style = document.createElement('style');
    style.id = 'route-marker-styles';
    style.textContent = `
        .route-number-marker {
            background: transparent;
            border: 0;
        }
        .route-number-marker span {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            border: 3px solid #fff;
            border-radius: 50%;
            background: #087f68;
            color: #fff;
            font-size: 14px;
            font-weight: 800;
            box-shadow: 0 2px 8px rgba(0,0,0,.35);
        }
        .province-boundary-label {
            color: #174b40;
            background: rgba(255,255,255,.88);
            border: 1px solid rgba(8,127,104,.35);
            border-radius: 5px;
            font-weight: 700;
            box-shadow: 0 1px 4px rgba(0,0,0,.12);
        }
    `;
    document.head.appendChild(style);
})();

// Goi OSRM Trip de toi uu thu tu cac diem theo mang duong bo.
// Hinh hoc tra ve la tuyen duong thuc te, khong phai duong noi toa do.
async function toiUuVaLayTuyenDuong(danhSach) {
    const coordinates = danhSach.map(p => `${p.lng},${p.lat}`).join(';');
    const url = `https://router.project-osrm.org/trip/v1/driving/${coordinates}` +
        '?source=first&destination=last&roundtrip=false&overview=full&geometries=geojson&steps=false';

    const response = await fetch(url);
    if (!response.ok) throw new Error(`OSRM HTTP ${response.status}`);
    const data = await response.json();

    if (data.code !== 'Ok' || !data.trips?.length || !data.waypoints?.length) {
        throw new Error(data.message || 'Không tìm được tuyến đường phù hợp.');
    }

    // waypoint_index la thu tu moi sau khi OSRM toi uu hanh trinh.
    const orderedStops = [...danhSach];
    data.waypoints.forEach((waypoint, originalIndex) => {
        orderedStops[waypoint.waypoint_index] = danhSach[originalIndex];
    });

    return {
        stops: orderedStops.filter(Boolean),
        geometry: data.trips[0].geometry,
        distanceKm: data.trips[0].distance / 1000,
        durationMin: data.trips[0].duration / 60
    };
}

function xoaTuyenDuongCu() {
    if (routeLine) {
        leafletMap.removeLayer(routeLine);
        routeLine = null;
    }
    if (routeNumberMarkers) {
        leafletMap.removeLayer(routeNumberMarkers);
        routeNumberMarkers = null;
    }
}

// TAO HANH TRINH
createRouteBtn.addEventListener("click", async function () {

    const mode = document.querySelector(".route-mode-btn.active")?.dataset.mode;
    const interest = document.getElementById("routeInterest").value;
    const time = document.getElementById("routeTime").value;

    let soDiemToiDa = 3;
    if (time === "one") soDiemToiDa = 5;
    if (time === "two") soDiemToiDa = 7;

    let danhSach = [];

    // CHE DO TU CHON DIA DIEM
    if (mode === "manual") {
        const selectedCodes = [
            ...document.querySelectorAll("#routePlaceOptions input:checked")
        ].map(input => input.value);

        if (selectedCodes.length < 2) {
            routeResult.innerHTML = `<p>⚠️ ${tr("Bạn hãy chọn ít nhất 2 địa điểm để tạo hành trình.","Please select at least two destinations to create an itinerary.")}</p>`;
            return;
        }
        danhSach = places.filter(place => selectedCodes.includes(place.code));
    } else {
        let diaDiemPhuHop = places;
        if (interest !== "all") {
            diaDiemPhuHop = places.filter(place => place.category === interest);
        }
        danhSach = diaDiemPhuHop.slice(0, soDiemToiDa);
        if (danhSach.length < 2) {
            routeResult.innerHTML = `<p>⚠️ ${tr("Chưa đủ địa điểm phù hợp để tạo hành trình.","There are not enough matching destinations to create an itinerary.")}</p>`;
            return;
        }
    }

    // GAN TOA DO CHO CAC DIA DIEM
    let hanhTrinh = danhSach.map(place => {
        const toaDo = diaDiemThamKhao.find(item => item.id === place.code);
        if (!toaDo) return null;
        return { ...place, lat: toaDo.lat, lng: toaDo.lng };
    }).filter(Boolean);

    if (hanhTrinh.length < 2) {
        routeResult.innerHTML = `<p>⚠️ ${tr("Không đủ tọa độ để tạo hành trình.","There are not enough coordinates to create this itinerary.")}</p>`;
        return;
    }

    createRouteBtn.disabled = true;
    const oldButtonText = createRouteBtn.textContent;
    createRouteBtn.textContent = tr('Đang tính đường đi...', 'Calculating route...');
    routeResult.innerHTML = `<p>${tr('Đang tìm tuyến đường theo mạng lưới giao thông...', 'Finding a route along the road network...')}</p>`;

    try {
        const ketQuaTuyen = await toiUuVaLayTuyenDuong(hanhTrinh);
        hanhTrinh = ketQuaTuyen.stops;

        // HIEN THI KET QUA VA THU TU DIEM DUNG
        routeResult.innerHTML = `
            <div class="route-result-content">
                <h3>🧭 ${tr("Hành trình khám phá Tam Giang","Your Tam Giang itinerary")}</h3>
                <p>${mode === "manual"
                    ? tr("Các địa điểm bạn chọn đã được tối ưu thứ tự theo đường bộ.","Your selected destinations have been reordered for road travel.")
                    : tr("Hành trình được đề xuất theo sở thích, thời gian và tuyến đường bộ.","The itinerary is suggested based on your interests, time and road routes.")}
                </p>
                <p><strong>${tr('Tổng quãng đường ước tính:', 'Estimated road distance:')}</strong> ${ketQuaTuyen.distanceKm.toFixed(1)} km
                &nbsp;|&nbsp; <strong>${tr('Thời gian lái xe:', 'Driving time:')}</strong> ${Math.round(ketQuaTuyen.durationMin)} ${tr('phút','minutes')}</p>
                <div class="route-stop-list">
                    ${hanhTrinh.map((place, index) => `
                        <article class="route-stop">
                            <span class="route-stop-number">${index + 1}</span>
                            <div>
                                <h4>${place.icon} ${placeName(place)}</h4>
                                <p>${placeDesc(place)}</p>
                            </div>
                        </article>
                    `).join("")}
                </div>
                <p class="data-note">
                    ${tr("Đường màu xanh bám theo mạng lưới đường bộ trên dữ liệu OpenStreetMap/OSRM. Thời gian và khả năng lưu thông thực tế có thể thay đổi; tọa độ điểm đến vẫn cần được xác minh.","The green line follows the road network using OpenStreetMap/OSRM data. Actual travel time and road access may vary; destination coordinates still need verification.")}
                </p>
            </div>
        `;

        // VE DUONG THUC TE TU GEOJSON OSRM
        xoaTuyenDuongCu();
        routeLine = L.geoJSON(ketQuaTuyen.geometry, {
            style: {
                color: '#087f68',
                weight: 6,
                opacity: 0.9,
                lineCap: 'round',
                lineJoin: 'round'
            }
        }).addTo(leafletMap);

        // MARKER CO SO THU TU 1, 2, 3...
        routeNumberMarkers = L.layerGroup();
        hanhTrinh.forEach((place, index) => {
            const numberIcon = L.divIcon({
                className: 'route-number-marker',
                html: `<span>${index + 1}</span>`,
                iconSize: [32, 32],
                iconAnchor: [16, 16]
            });
            L.marker([place.lat, place.lng], { icon: numberIcon, zIndexOffset: 1000 })
                .bindPopup(`<strong>${index + 1}. ${placeName(place)}</strong>`)
                .addTo(routeNumberMarkers);
        });
        routeNumberMarkers.addTo(leafletMap);

        leafletMap.fitBounds(routeLine.getBounds(), { padding: [50, 50] });
        routeResult.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (error) {
        console.error('Lỗi tính tuyến đường OSRM:', error);
        xoaTuyenDuongCu();
        routeResult.innerHTML = `
            <p>⚠️ ${tr("Không lấy được tuyến đường thực tế lúc này. Vui lòng thử lại sau hoặc kiểm tra kết nối Internet. Bản đồ sẽ không vẽ đường thẳng thay thế để tránh chỉ đường sai.","The road route could not be loaded. Please try again later or check your Internet connection. A straight-line route will not be drawn as a misleading substitute.")}</p>
        `;
    } finally {
        createRouteBtn.disabled = false;
        createRouteBtn.textContent = oldButtonText;
    }
});


// =====================================
// KET NOI AI ECOGUIDE VOI FLASK
// =====================================

const chatInput = document.getElementById("chatInput");
const sendChatBtn = document.getElementById("sendChatBtn");
const chatMessages = document.getElementById("chatMessages");

// ===== AI VOICE FEATURES =====
const voiceBtn = document.getElementById("voiceBtn");
const voiceToggleBtn = document.getElementById("voiceToggleBtn");
const voiceStatus = document.getElementById("voiceStatus");

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = null;
let isListening = false;
let voiceEnabled = true;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "vi-VN";

    recognition.onstart = function () {
        isListening = true;
        voiceBtn.classList.add("listening");
        voiceStatus.textContent = "Đang nghe... Bạn hãy nói nhé.";
    };

    recognition.onresult = function (event) {
        chatInput.value = event.results[0][0].transcript;
        guiTinNhan();
    };

    recognition.onerror = function (event) {
        console.error("Speech recognition error:", event.error);
        voiceStatus.textContent =
            "Không nhận diện được giọng nói. Bạn hãy thử lại nhé.";
    };

    recognition.onend = function () {
        isListening = false;
        voiceBtn.classList.remove("listening");
    };
}

function getSpeechLanguage(question) {
    const vietnamesePattern =
        /[ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểệíìịóòỏõọốồổỗộớờởợúùủũụứừữựýỳỷỹỵ]/i;

    return vietnamesePattern.test(question) ? "vi-VN" : "en-US";
}

function speakReply(text, question) {
    if (!voiceEnabled || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = getSpeechLanguage(question);
    utterance.rate = 1;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
}

if (voiceBtn) {
    voiceBtn.addEventListener("click", function () {
        if (!recognition) {
            voiceStatus.textContent =
                "Trình duyệt chưa hỗ trợ nhận diện giọng nói. Hãy dùng Chrome nhé.";
            return;
        }

        if (isListening) {
            recognition.stop();
        } else {
            try {
                recognition.lang = "vi-VN";
                recognition.start();
            } catch (error) {
                console.error(error);
            }
        }
    });
}

if (voiceToggleBtn) {
    voiceToggleBtn.addEventListener("click", function () {
        voiceEnabled = !voiceEnabled;

        voiceToggleBtn.textContent = voiceEnabled ? "🔊" : "🔇";
        voiceToggleBtn.classList.toggle("muted", !voiceEnabled);

        if (!voiceEnabled) {
            window.speechSynthesis.cancel();
        }

        voiceStatus.textContent = voiceEnabled
            ? "Đã bật giọng đọc."
            : "Đã tắt giọng đọc.";
    });
}
// ===== END AI VOICE FEATURES =====
async function guiTinNhan() {
    const question = chatInput.value.trim();

    if (!question) return;

    // Hien thi cau hoi cua nguoi dung
    const userMessage = document.createElement("div");
    userMessage.className = "chat-message user-message";
    userMessage.textContent = question;
    chatMessages.appendChild(userMessage);

    chatInput.value = "";

    // Hien thi thong bao dang xu ly
    const loadingMessage = document.createElement("div");
    loadingMessage.className = "chat-message ai-message";
    loadingMessage.textContent = "Đang xử lý câu hỏi...";
    chatMessages.appendChild(loadingMessage);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: question
            })
        });

        const data = await response.json();

        const reply = data.reply || tr("Chưa có câu trả lời.", "No answer is available yet.");

loadingMessage.textContent = reply;
speakReply(reply, question);

if (voiceStatus) {
    voiceStatus.textContent = currentLang === "en"
        ? "AI has replied."
        : "AI đã trả lời.";
}

    } catch (error) {
        loadingMessage.textContent = tr("Không thể kết nối máy chủ. Hãy kiểm tra Flask nhé.", "Cannot connect to the server. Please check that the Flask server is running.");

        console.error("Lỗi kết nối AI:", error);
    }

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Nut Gui
if (sendChatBtn) {
    sendChatBtn.addEventListener("click", guiTinNhan);
}

// Nhan Enter de gui
if (chatInput) {
    chatInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            guiTinNhan();
        }
    });
}

// Cac cau hoi goi y
document.querySelectorAll(".chat-suggestions button").forEach(button => {
    button.addEventListener("click", function() {
        chatInput.value = currentLang === "en" ? (this.dataset.questionEn || this.dataset.question) : this.dataset.question;
        guiTinNhan();
    });
});


// =====================================
// APPLY LANGUAGE AND LIGHT/DARK THEME
// =====================================
function applyLanguage(){
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-en]").forEach(el => {
    if (el.dataset.vi === undefined) el.dataset.vi = el.innerHTML;
    el.innerHTML = currentLang === "en" ? el.dataset.en : el.dataset.vi;
  });
  document.querySelectorAll("[data-en-placeholder]").forEach(el => {
    if (el.dataset.viPlaceholder === undefined) el.dataset.viPlaceholder = el.placeholder;
    el.placeholder = currentLang === "en" ? el.dataset.enPlaceholder : el.dataset.viPlaceholder;
  });
  const langButton = document.getElementById("languageToggle");
  if (langButton) langButton.textContent = currentLang === "vi" ? "EN" : "VI";
  render();
  if (routePlaceOptions) {
    routePlaceOptions.innerHTML = places.map(place => `
      <label class="route-place-option"><input type="checkbox" value="${place.code}"><span>${place.icon} ${placeName(place)}</span></label>
    `).join("");
  }
}
function applyTheme(){
  const theme = localStorage.getItem("tg-theme") || "light";
  document.body.classList.toggle("dark-theme", theme === "dark");
  const themeButton = document.getElementById("themeToggle");
  if (themeButton) themeButton.textContent = theme === "dark" ? "☀" : "☾";
}
const languageToggle = document.getElementById("languageToggle");
if (languageToggle) languageToggle.addEventListener("click", () => {
  currentLang = currentLang === "vi" ? "en" : "vi";
  localStorage.setItem("tg-language", currentLang);
  applyLanguage();
});
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) themeToggle.addEventListener("click", () => {
  const next = document.body.classList.contains("dark-theme") ? "light" : "dark";
  localStorage.setItem("tg-theme", next);
  applyTheme();
});
applyLanguage();
applyTheme();


// =====================================
// TAM GIANG AI - WEATHER SYSTEM
// =====================================

async function loadTamGiangWeather() {
    const temperature = document.getElementById("weatherTemperature");
    const description = document.getElementById("weatherDescription");
    const icon = document.getElementById("weatherIcon");
    const feels = document.getElementById("weatherFeels");
    const humidity = document.getElementById("weatherHumidity");
    const wind = document.getElementById("weatherWind");
    const rain = document.getElementById("weatherRain");
    const update = document.getElementById("weatherUpdate");
    const forecast = document.getElementById("weatherForecast");

    if (!temperature || !forecast) return;

    const weatherDescriptions = {
        0: ["Trời quang đãng", "☀️"],
        1: ["Trời khá quang", "🌤️"],
        2: ["Có mây từng đợt", "⛅"],
        3: ["Nhiều mây", "☁️"],
        45: ["Có sương mù", "🌫️"],
        48: ["Sương mù dày", "🌫️"],
        51: ["Mưa phùn nhẹ", "🌦️"],
        53: ["Mưa phùn", "🌦️"],
        55: ["Mưa phùn dày", "🌧️"],
        61: ["Mưa nhẹ", "🌦️"],
        63: ["Mưa vừa", "🌧️"],
        65: ["Mưa lớn", "🌧️"],
        80: ["Mưa rào nhẹ", "🌦️"],
        81: ["Mưa rào", "🌧️"],
        82: ["Mưa rào mạnh", "⛈️"],
        95: ["Có dông", "⛈️"],
        96: ["Dông kèm mưa đá", "⛈️"],
        99: ["Dông mạnh", "⛈️"]
    };

    try {
       const response = await fetch("/api/weather");

        if (!response.ok) {
            throw new Error("Không thể lấy dữ liệu thời tiết");
        }

        const data = await response.json();

        if (data.error || !data.current || !data.daily) {
            throw new Error("Dữ liệu thời tiết không hợp lệ");
        }

        const current = data.current;
        const currentWeather = weatherDescriptions[current.weather_code] 
            || ["Chưa xác định", "🌤️"];

        temperature.textContent =
            `${Math.round(current.temperature_2m)}°C`;

        description.textContent = currentWeather[0];
        icon.textContent = currentWeather[1];

        feels.textContent =
            `${Math.round(current.apparent_temperature)}°C`;

        humidity.textContent =
            `${current.relative_humidity_2m}%`;

        wind.textContent =
            `${current.wind_speed_10m} km/h`;

        rain.textContent =
            `${current.precipitation} mm`;

        update.textContent = "✓ Đã cập nhật dữ liệu";

        const daily = data.daily;

        forecast.innerHTML = daily.time.map((date, index) => {
            const day = new Date(date + "T00:00:00");

            const dayName = day.toLocaleDateString("vi-VN", {
                weekday: "long"
            });

            const weatherCode = daily.weather_code
                ? daily.weather_code[index]
                : 1;

            const dayWeather = weatherDescriptions[weatherCode]
                || ["Thời tiết thay đổi", "🌤️"];

            return `
                <div class="forecast-card">
                    <strong>${dayName}</strong>
                    <div class="forecast-icon">${dayWeather[1]}</div>
                    <div>${dayWeather[0]}</div>
                    <div class="forecast-temperature">
                        ${Math.round(daily.temperature_2m_min[index])}°
                        –
                        ${Math.round(daily.temperature_2m_max[index])}°C
                    </div>
                    <p>🌧️ Khả năng mưa:
                        ${daily.precipitation_probability_max[index]}%
                    </p>
                    <p>💨 Gió tối đa:
                        ${daily.wind_speed_10m_max[index]} km/h
                    </p>
                </div>
            `;
        }).slice(1, 4).join("");

    } catch (error) {
        console.error("Lỗi thời tiết:", error);

        description.textContent = "Không thể tải dữ liệu thời tiết";
        update.textContent = "Dữ liệu tạm thời không khả dụng";
        forecast.textContent = "Vui lòng thử tải lại trang.";
    }
}

loadTamGiangWeather();


// =====================================
// AI GREEN MISSION
// =====================================

const greenMissions = [
  {
    id: 1,
    icon: "🚰",
    title: "Sử dụng bình nước cá nhân",
    description: "Mang theo bình nước cá nhân thay vì mua nhiều chai nhựa dùng một lần."
  },
  {
    id: 2,
    icon: "🛍️",
    title: "Hạn chế túi nilon",
    description: "Sử dụng túi vải hoặc túi tái sử dụng khi mua sắm tại địa phương."
  },
  {
    id: 3,
    icon: "🗑️",
    title: "Không xả rác bừa bãi",
    description: "Bỏ rác đúng nơi quy định và giữ gìn vệ sinh tại các điểm tham quan."
  },
  {
    id: 4,
    icon: "🌳",
    title: "Bảo vệ cây xanh",
    description: "Không bẻ cành, hái hoa hoặc làm ảnh hưởng đến thảm thực vật."
  },
  {
    id: 5,
    icon: "🐟",
    title: "Tôn trọng hệ sinh thái",
    description: "Không làm phiền động vật và không gây tổn hại đến môi trường sống tự nhiên."
  },
  {
    id: 6,
    icon: "💧",
    title: "Tiết kiệm tài nguyên",
    description: "Sử dụng nước và điện hợp lý trong suốt chuyến tham quan."
  }
];

const GREEN_MISSION_STORAGE = "tamGiangGreenMissions";

function getCompletedMissions() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(GREEN_MISSION_STORAGE) || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function renderGreenMissions() {
  const grid = document.getElementById("missionGrid");

  if (!grid) return;

  const completed = getCompletedMissions();

  grid.innerHTML = greenMissions.map(mission => {
    const isCompleted = completed.includes(mission.id);

    return `
      <div class="mission-card ${isCompleted ? "completed" : ""}">
        <div class="mission-icon">${mission.icon}</div>
        <h3>${mission.title}</h3>
        <p>${mission.description}</p>
        <button type="button" data-mission-id="${mission.id}">
          ${isCompleted ? "✓ Đã hoàn thành" : "Đánh dấu hoàn thành"}
        </button>
      </div>
    `;
  }).join("");

  updateGreenMissionProgress();
}

function updateGreenMissionProgress() {
  const completed = getCompletedMissions();
  const total = greenMissions.length;
  const count = completed.length;
  const percentage = Math.round((count / total) * 100);

  document.getElementById("missionCompleted").textContent = count;
  document.getElementById("missionTotal").textContent = total;
  document.getElementById("missionProgress").textContent =
    percentage + "%";

  document.getElementById("missionProgressBar").style.width =
    percentage + "%";
}

function toggleGreenMission(missionId) {
  let completed = getCompletedMissions();

  if (completed.includes(missionId)) {
    completed = completed.filter(id => id !== missionId);
  } else {
    completed.push(missionId);
  }

  localStorage.setItem(
    GREEN_MISSION_STORAGE,
    JSON.stringify(completed)
  );

  renderGreenMissions();
}

function initGreenMission() {
  const grid = document.getElementById("missionGrid");

  if (!grid) return;

  grid.addEventListener("click", function(event) {
    const button = event.target.closest("[data-mission-id]");

    if (!button) return;

    const missionId = Number(button.dataset.missionId);
    toggleGreenMission(missionId);
  });

  renderGreenMissions();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initGreenMission);
} else {
  initGreenMission();
}

// =====================================
// FEEDBACK - LOAD DESTINATIONS
// =====================================

function loadFeedbackPlaces() {
    const select = document.getElementById("feedbackPlace");

    if (!select || !Array.isArray(places)) return;

    select.innerHTML = '<option value="">-- Chọn địa điểm muốn đánh giá --</option>';

    places.forEach(place => {
        const option = document.createElement("option");
        option.value = place.code;
        option.textContent = place.name;
        select.appendChild(option);
    });
}

loadFeedbackPlaces();
// =====================================
// FEEDBACK STAR CLICK
// =====================================

window.selectedFeedbackRating = 0;

const starBox = document.getElementById("feedbackStars");

if (starBox) {
    starBox.querySelectorAll("button[data-star]").forEach(button => {
        button.addEventListener("click", () => {
            window.selectedFeedbackRating = Number(button.dataset.star);

            starBox.querySelectorAll("button[data-star]").forEach(star => {
                const selected = Number(star.dataset.star);

                star.classList.toggle(
                    "active",
                    selected <= window.selectedFeedbackRating
                );
            });

            console.log("Số sao đã chọn:", window.selectedFeedbackRating);
        });
    });
}

// =====================================
// FEEDBACK - SUBMIT AND DISPLAY
// =====================================

const FEEDBACK_STORAGE = "tamGiangFeedbacks";

const feedbackPlace = document.getElementById("feedbackPlace");
const feedbackName = document.getElementById("feedbackName");
const feedbackAnonymous = document.getElementById("feedbackAnonymous");
const feedbackComment = document.getElementById("feedbackComment");
const submitFeedback = document.getElementById("submitFeedback");
const feedbackMessage = document.getElementById("feedbackMessage");
const feedbackSummary = document.getElementById("feedbackSummary");
const feedbackComments = document.getElementById("feedbackComments");

function getFeedbacks() {
    try {
        const data = JSON.parse(
            localStorage.getItem(FEEDBACK_STORAGE) || "[]"
        );
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

function renderFeedback() {
    if (!feedbackPlace || !feedbackSummary || !feedbackComments) return;

    const code = feedbackPlace.value;

    if (!code) {
        feedbackSummary.textContent = "";
        feedbackComments.textContent = "Hãy chọn địa điểm để xem bình luận.";
        return;
    }

    const feedbacks = getFeedbacks().filter(
        item => item.placeCode === code
    );

    if (feedbacks.length === 0) {
        feedbackSummary.textContent = "Chưa có đánh giá nào cho địa điểm này.";
        feedbackComments.textContent = "Hãy là người đầu tiên chia sẻ trải nghiệm!";
        return;
    }

    const average = feedbacks.reduce(
        (sum, item) => sum + item.rating, 0
    ) / feedbacks.length;

    feedbackSummary.textContent =
        `⭐ ${average.toFixed(1)}/5 · ${feedbacks.length} lượt đánh giá`;

    feedbackComments.innerHTML = "";

    feedbacks.slice().reverse().forEach(item => {
        const card = document.createElement("div");
        card.className = "feedback-comment-card";

        const author = document.createElement("strong");
        author.textContent = item.name;

        const stars = document.createElement("div");
        stars.textContent = "★".repeat(item.rating) +
            "☆".repeat(5 - item.rating);

        const content = document.createElement("p");
        content.textContent = item.comment;

        const date = document.createElement("small");
        date.textContent = new Date(item.date).toLocaleString("vi-VN");

        card.append(author, stars, content, date);
        feedbackComments.appendChild(card);
    });
}

// GỬI ĐÁNH GIÁ
if (submitFeedback) {
    submitFeedback.addEventListener("click", function() {
        const placeCode = feedbackPlace.value;
        const place = places.find(item => item.code === placeCode);
        const anonymous = feedbackAnonymous.checked;
        const name = anonymous
            ? "Khách ẩn danh"
            : feedbackName.value.trim();
        const comment = feedbackComment.value.trim();
        const rating = window.selectedFeedbackRating || 0;

        if (!placeCode || !place) {
            feedbackMessage.textContent = "Vui lòng chọn địa điểm.";
            return;
        }

        if (!anonymous && !name) {
            feedbackMessage.textContent = "Vui lòng nhập tên hiển thị hoặc chọn ẩn danh.";
            return;
        }

        if (rating < 1 || rating > 5) {
            feedbackMessage.textContent = "Vui lòng chọn số sao đánh giá.";
            return;
        }

        if (!comment) {
            feedbackMessage.textContent = "Vui lòng nhập nội dung bình luận.";
            return;
        }

        const feedbacks = getFeedbacks();

        feedbacks.push({
            placeCode: place.code,
            placeName: place.name,
            name: name,
            rating: rating,
            comment: comment,
            date: new Date().toISOString()
        });

        localStorage.setItem(
            FEEDBACK_STORAGE,
            JSON.stringify(feedbacks)
        );

        feedbackMessage.textContent = "✓ Gửi đánh giá thành công!";

        feedbackName.value = "";
        feedbackComment.value = "";
        feedbackAnonymous.checked = false;

        window.selectedFeedbackRating = 0;

        document.querySelectorAll("#feedbackStars button").forEach(button => {
            button.classList.remove("active");
        });

        renderFeedback();
    });
}

// HIỂN THỊ ĐÁNH GIÁ THEO ĐỊA ĐIỂM
if (feedbackPlace) {
    feedbackPlace.addEventListener("change", renderFeedback);
}

renderFeedback();

// =====================================
// TAM GIANG AI - AUTOMATIC WEATHER ALERTS
// =====================================

async function checkRouteAlerts() {
    const alertBox = document.getElementById("routeAlerts");

    if (!alertBox) return;

    try {
       const response = await fetch("/api/route-alerts");

        if (!response.ok) {
            throw new Error("Không thể lấy dữ liệu cảnh báo");
        }

        const data = await response.json();

        if (data.status === "unavailable") {
            alertBox.innerHTML = `
                <div class="route-alert-warning">
                    ⚠️ Chưa thể kiểm tra dữ liệu thời tiết.
                    Vui lòng thử lại sau.
                </div>
            `;
            return;
        }

        if (!data.alerts || data.alerts.length === 0) {
            alertBox.innerHTML = `
                <div class="route-alert-safe">
                    🌤️ ${data.message}
                    <small>Nguồn: ${data.source || "Open-Meteo"}</small>
                </div>
            `;
            return;
        }

        alertBox.innerHTML = data.alerts.map(alert => `
            <div class="route-alert-warning">
                <strong>⚠️ ${alert.title}</strong>
                <p>${alert.message}</p>
            </div>
        `).join("");

    } catch (error) {
        console.error("Lỗi cảnh báo thời tiết:", error);

        alertBox.innerHTML = `
            <div class="route-alert-warning">
                ⚠️ Không thể kết nối hệ thống cảnh báo thời tiết.
            </div>
        `;
    }
}

// Kiểm tra ngay khi mở trang
document.addEventListener("DOMContentLoaded", () => {
    checkRouteAlerts();

    // Tự động kiểm tra lại mỗi 10 phút
    setInterval(checkRouteAlerts, 10 * 60 * 1000);
});
