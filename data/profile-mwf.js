/* Hồ sơ riêng Masteri Waterfront (id "mwf", Vinhomes Ocean Park 1), cập nhật 27/12/2026.
   Dự án đã bàn giao (Miami 2023, Hawaii 2024), CĐT đã bán hết: chỉ còn mua lại (căn đã có sổ, hoặc chuyển nhượng HĐMB nếu chưa có sổ).
   - Quy mô, diện tích thông thủy từng loại căn: factsheet Masterise Homes (26/10/2022) và trang chính thức masterisehomes.com/masteri-waterfront.
   - Giá: tin rao bán lại trên Batdongsan (xem 27/12/2026, khoảng 82 tin không trùng), lấy khoảng giữa phần lớn tin, bỏ tin quá cao hoặc quá thấp.
   - Giá thuê: tin rao cho thuê trên Batdongsan (xem 21/12/2026, 38 tin).
   Số liệu chưa xác thực ghi "khoảng" hoặc "cần xác nhận". Giá là giá rao, không phải giá giao dịch.
   File này sửa mục "mwf" có sẵn trong projects-2.js (không thêm dự án mới). */
(function(){
const D = window.DXT_DATA, DEEP = window.DXT_DEEP;
const P = D&&D.projects&&D.projects.find(p=>p.id==="mwf");
if(!P) return;

/* ===== mục dự án (phần chấm chung) ===== */
Object.assign(P,{
 parent:"op1", conf:"Trung bình",
 alias:["masteri waterfront","waterfront","masteri ocean park","masteri op1","masteri vin 1","masteri gia lam","miami","hawaii","m1 masteri","m2 masteri","m3 masteri","h1 masteri","h2 masteri","h3 masteri","the nomad","the envy","the collection"],
 s:{gia:[70,"Giá rao bán lại 12/2026 phần lớn khoảng 60–68 tr/m² thông thủy, cao hơn giá mở bán 2020–2021 (khoảng 47–58 tr/m²) khoảng 15–25% sau 5 năm. Ngang hoặc thấp hơn Masteri Lakeside cùng khu, cao hơn căn Vinhomes OP1 vì chuẩn bàn giao tốt hơn.",[["Giá rao bán lại","khoảng 60–68 tr/m²"],["Giá mở bán 2020–2021","khoảng 47–58 tr/m²"],["2PN (giá rao)","khoảng 3,3–4,5 tỷ"]]],
    khan:[56,"3.837 căn, 6 tòa: nguồn hàng bán lại nhiều (khoảng 96 tin rao 12/2026).",[["Tin rao bán","khoảng 96 tin"],["Quy mô","3.837 căn"]]],
    tk:[74,"Đã có cư dân đông, tin mua bán và cho thuê nhiều; 2PN tổng tiền khoảng 3,3–4,5 tỷ vừa túi số đông.",[["Tin cho thuê","khoảng 38 tin"],["Thuê 2PN","khoảng 10–13 tr/tháng"]]],
    tang:[62,"Đã tăng khoảng 15–25% từ lúc mở bán. Dư địa tiếp theo dựa vào cầu Ngọc Hồi, cầu Trần Hưng Đạo (dự kiến 2027).",[["Cầu Ngọc Hồi","mục tiêu 7/2027"]]],
    sp:[74,"1PN+, 2PN tổng tiền khoảng 2,7–4,5 tỷ, dễ ở, dễ cho thuê.",[["1PN+","khoảng 2,7–3,4 tỷ"],["2PN","khoảng 3,3–4,5 tỷ"]]],
    phap:[84,"Đã bàn giao; nhiều tin rao ghi đã có sổ. Căn chưa có sổ thì mua bằng chuyển nhượng HĐMB.",[["Tình trạng","đã bàn giao 2023–2024"],["Sở hữu","lâu dài (người Việt Nam)"]]],
    dong:[48,"Có tiền thuê ngay. Lợi suất gộp khoảng 3,2–3,8%/năm, thấp hơn lãi vay thả nổi.",[["Lợi suất gộp 2PN","khoảng 3,2–3,8%/năm"],LV0()]]},
 big:"NÊN MUA CHỌN LỌC: 2PN đẹp, 2PN+ và 3PN để ở; dòng nhỏ chỉ mua khi giá tốt, vay ít.",
 text:"Căn hộ Masteri đã bàn giao, cư dân đông, nằm giữa Vinhomes Ocean Park 1 (hồ trung tâm 24,5 ha, VinUni, Vinmec, Vincom). Giá đã tăng từ lúc mở bán, dư địa tiếp theo vừa phải; lợi thế là ở ngay, cho thuê ngay, không rủi ro tiến độ.",
 fit:{"Đầu tư tăng giá":"Đã qua giai đoạn tăng mạnh; dư địa còn ở cầu Ngọc Hồi, cầu Trần Hưng Đạo (2027). Hợp giữ trung hạn, không hợp lướt sóng.","Mua cho thuê":"Cho thuê được ngay, cư dân đông, sát VinUni và các khu công nghiệp Hưng Yên; lợi suất khoảng 3–4%/năm.","Mua để ở":"Hợp: ở ngay, tiện ích nội khu riêng của Masteri cộng tiện ích đại đô thị đã vận hành."},
 buy:[["ok","2PN đẹp (view hồ, tầng trung, cao) và 2PN+."],["ok","3PN, 3PN góc: ít căn, chủ đa phần ở thực."],["warn","Studio, 1PN+, 2PN thường: nhiều căn, nhiều người mua đầu tư."]],
 risk:["Mua lại: kiểm tra sổ hoặc HĐMB gốc, khoản vay đang thế chấp của bên bán.","Nhiều căn cùng loại: thị trường xuống thì dòng nhỏ và 2PN thường cạnh tranh giá."],
 comp:[["Masteri Lakeside","Chung cư","67–83 tr/m²","cao","Cùng OP1, cùng thương hiệu, mới hơn.","Gia Lâm, Hà Nội"],
  ["Vinhomes Ocean Park 1","Chung cư","47–73 tr/m²","thap","Cùng khu, chuẩn bàn giao Vinhomes thấp hơn, giá mềm hơn.","Gia Lâm, Hà Nội"]],
 src:[["Masterise Homes – trang chính thức Masteri Waterfront","https://masterisehomes.com/masteri-waterfront/"],["Masterise Homes – factsheet Masteri Waterfront (10/2022)","https://masterisehomes.com/masteri-waterfront/wp-content/uploads/2023/08/Masteri-Waterfront-Factsheet-VIE-26.10.2022-.pdf"],["Batdongsan – bán căn hộ Masteri Waterfront","https://batdongsan.com.vn/ban-can-ho-chung-cu-masteri-waterfront"],["Batdongsan – cho thuê căn hộ Masteri Waterfront","https://batdongsan.com.vn/cho-thue-can-ho-chung-cu-masteri-waterfront"]],
 u:{sale:96,rentN:38,units:{"Studio":{p:[1.75,2.2],r:[7,8],k:"warn"},"1PN":{p:[2.75,3.4],r:[7.5,9.5],k:"warn"},"2PN":{p:[3.3,4.6],r:[10,14],k:"ok"},"3PN":{p:[4.6,5.6],r:[15,18],k:"ok"}}}
});
function LV0(){ return ["Lãi vay thả nổi","khoảng 13–16%/năm"]; }

/* ===== hồ sơ riêng ===== */
window.DXT_PROFILE = window.DXT_PROFILE || {};
window.DXT_PROFILE.mwf = {
 kinds: ["hi"],
 updated: "27/12/2026",
 short: "MWF",
 /* gom theo phân khu thay cho tòa: trang ghi "phân khu" ở nút chọn */
 twWord: "phân khu",
 handed: true,
 handover: "đã bàn giao 2023–2024",
 handoverShort: "Miami 2023, Hawaii 2024",
 handoverNote: "Masterise bàn giao phân khu Miami từ quý II/2023, phân khu Hawaii năm 2024; dự án đã có cư dân ở.",
 priceDate: "12/2026",
 priceLbl: "tin rao bán lại Batdongsan 12/2026",
 payNames: {cn: "giá rao bán lại"},
 baseKey: "cn",
 cashKey: "cn",
 /* mua lại căn đã bàn giao: không có chính sách CĐT; resale = giá trọn gói trả cho bên bán */
 resale: "Giá rao là giá trọn gói trả cho bên bán, chưa gồm thuế, phí sang tên (hỏi rõ ai chịu); nên trả giá vì giá giao dịch thường thấp hơn giá rao.",
 buyWord: "Mua lại",
 priceWord: "giá rao bán lại",
 altTxt: "dòng căn nhỏ hơn, căn Vinhomes Ocean Park 1",
 pay: {
  plans: {
   tts: {name: "Mua lại, trả thẳng", price: "cn", note: "Đặt cọc khi ký thỏa thuận, phần còn lại khi công chứng sang tên (căn có sổ) hoặc ký chuyển nhượng HĐMB có xác nhận CĐT (căn chưa có sổ), thường khoảng 1 tháng.",
    steps: [[0.10, "Đặt cọc khi ký thỏa thuận mua bán với bên bán: khoảng 10%"], [0.90, "Công chứng sang tên hoặc ký chuyển nhượng HĐMB: phần còn lại (khoảng 1 tháng sau cọc)"]]},
   v70: {name: "Mua lại, vay ngân hàng 70% (tự thu xếp)", price: "cn", loan: 0.7, note: "Không có gói hỗ trợ lãi của CĐT. Ngân hàng thường cho vay tới khoảng 70% giá định giá, thế chấp chính căn hộ (căn có sổ dễ vay hơn).",
    steps: [[0.10, "Đặt cọc khi ký thỏa thuận: bạn đóng 10%"], [0.20, "Công chứng sang tên: bạn đóng thêm 20%"], [0.70, "Cùng lúc: ngân hàng giải ngân 70% cho bên bán", 1]]}
  },
  steps: [[0.10, "Đặt cọc: khoảng 10%"], [0.90, "Công chứng sang tên: phần còn lại"]],
  perks: ["Không có ưu đãi CĐT: hỏi bên bán phần nội thất, chỗ đỗ xe, phí quản lý đã đóng trước"],
  /* ký khoảng 01/2027, nhận nhà ngay (tháng 1); vay ngân hàng giải ngân tháng 1, lãi ưu đãi cố định khoảng 8,5% 24 tháng đầu */
  mo: {tts: [0, 1], v70: [0, 1, 1]},
  hand: 1,
  free: {v70: 1},
  cap: 0.085,
  self: [9, 12], after: 10, yrs: 25,
  selfName: "Mua lại, tự vay ngân hàng phần còn thiếu",
  selfTxt: "Bạn tự vay ngân hàng phần còn thiếu, ngân hàng giải ngân khi công chứng sang tên. Căn có sổ: thế chấp sổ, thủ tục nhanh. Căn chưa có sổ: hỏi trước ngân hàng có nhận thế chấp HĐMB không. Bên bán đang vay thì phải tất toán trước.",
  ttsNeed: "đủ tiền trong khoảng 1 tháng",
  ttsCK: "giá trọn gói, không có chiết khấu của CĐT",
  noCK: true,
  cashName: "mua lại trả thẳng",
  maxTxt: "theo mức ngân hàng thường cho vay",
  ttsDays: "Khoảng 1 tháng",
  foot: "Giá căn là giá rao bán lại (Batdongsan 12/2026), chưa phải giá giao dịch. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân, sau đó thả nổi; nhận nhà ngay nên không có thời gian chờ.",
  src: "Tin rao bán lại Masteri Waterfront trên Batdongsan 12/2026 (giá rao); lãi ưu đãi thị trường 12/2026 theo Dân Việt"
 },
 fin: {loan: 0.7, years: 25, rates: [8.5, 10, 13], zeroTxt: "không có lãi 0% của CĐT", note: "Mua lại căn đã bàn giao: ngân hàng có thể cho vay tới khoảng 70% giá định giá, thế chấp chính căn hộ; giá định giá có thể thấp hơn giá mua."},
 nearbyArea: "căn hộ đã bàn giao trong Vinhomes Ocean Park 1, cách Masteri Waterfront dưới 1,5 km",
 nearby: [
  {n: "Vinhomes Ocean Park 1 (các tòa Vinhomes)", at: "Gia Lâm, Hà Nội", km: 1, st: "Đã bàn giao từ 2020", m: [47, 73], p2: [2.6, 4.7], r2: [7, 14], tip: "Cùng đại đô thị, chuẩn bàn giao Vinhomes, giá mềm hơn."},
  {n: "Masteri Lakeside", at: "Vinhomes Ocean Park 1, Gia Lâm", km: 1, st: "Bàn giao từ 2026", m: [67, 83], p2: [4.1, 4.7], r2: null, tip: "Cùng thương hiệu Masteri, mới hơn, ít tin rao."}
 ],
 nearbyNote: "Giá là giá rao bán lại trên Batdongsan (12/2026), đơn giá theo diện tích ghi trên tin rao. Khoảng cách ước theo bản đồ OP1.",
 nbRead: "Đơn giá rao Masteri Waterfront so với mặt bằng rao bán quanh khu (bình quân khoảng {avg} tr/m²): từ {lo} tới {hi}. Cao hơn căn Vinhomes cùng khu vì chuẩn bàn giao và tiện ích riêng của Masteri.",
 zone: "Masteri Waterfront có 2 phân khu, 6 tòa, 3.837 căn. Miami: M1, M2, M3 (26–30 tầng, khoảng 1.666 căn, bàn giao 2023). Hawaii: H1 The Nomad, H2 The Envy, H3 The Collection (26–38 tầng, 2.171 căn, bàn giao 2024). CĐT đã bán hết, chỉ còn mua lại",
 pm: [60, 68],
 pmCmp: [60, 68],
 pmNote: "đơn giá rao bán lại Masteri Waterfront khoảng 60–68 triệu/m² thông thủy (Batdongsan 12/2026), tùy tòa, tầng, view",
 pmTxt: "khoảng 60–68 tr/m²",
 giaMets: [["Masteri Waterfront bán lại (rao)", "khoảng 60–68 tr/m²"], ["Giá mở bán 2020–2021", "khoảng 47–58 tr/m²"], ["Vinhomes OP1 bán lại", "khoảng 47–73 tr/m²"], ["Masteri Lakeside bán lại", "khoảng 67–83 tr/m²"]],
 /* gom theo phân khu; tòa riêng ghi trong note. a = diện tích thông thủy theo factsheet CĐT, g.cn = khoảng giá rao bán lại (tỷ) */
 towers: {
  MI: {name: "Phân khu Miami (M1, M2, M3)", per: 0, short: "M1, M2, M3: 26–30 tầng, bàn giao 2023",
   info: "3 tòa: M1 26 tầng (khoảng 517 căn), M2 30 tầng (khoảng 632 căn), M3 26 tầng (khoảng 517 căn). Bàn giao từ quý II/2023. Nằm cạnh The Sapphire, VinUni, hồ Ngọc Trai. Tiện ích riêng: bể bơi trong nhà, vườn trên không, gym, Business Lounge.",
   nice2: "2PN view hồ Ngọc Trai hoặc Malibu, tầng trung trở lên",
   units: {
    "Studio": {a: [25.4, 35.1], k: "warn", g: {cn: [1.75, 2.2]}, note: "Tin rao 12/2026 (cả dự án, 12 tin): khoảng 1,75–2,2 tỷ, phần lớn ở M2 và Hawaii. Diện tích theo factsheet CĐT."},
    "1BR+": {a: [41.2, 48.2], k: "warn", g: {cn: [2.75, 3.4]}, note: "Tin rao 12/2026 (cả dự án, 15 tin): phần lớn khoảng 2,75–3,05 tỷ; M3 có tin 2,82 tỷ view Malibu."},
    "2BR": {a: [54.2, 62.8], k: "warn", g: {cn: [3.3, 4.5]}, cut: 3, note: "Tin rao 12/2026 (cả dự án, 24 tin): phần lớn khoảng 3,6–3,9 tỷ; M2 view hồ Ngọc Trai rao cao hơn. 3 tin ghi cắt lỗ hoặc bán thấp hơn giá mua (cả dự án): 60 m² 3,6 tỷ ghi cắt lỗ, 62 m² ghi mua hơn 6 tỷ nay bán 3,9 tỷ, 55 m² ghi mua 5 tỷ nay bán 3,75 tỷ."},
    "2BR+": {a: [63.3, 65], k: "ok", g: {cn: [3.5, 4.6]}, cut: 2, note: "Tin rao 12/2026 (cả dự án, 17 tin): phần lớn khoảng 3,7–4,45 tỷ. 2 tin ghi cắt lỗ (cả dự án), tin mới 65 m² view VinUni 4,18 tỷ ghi lỗ 800 triệu."},
    "3BR": {a: [74.6, 79.8], k: "ok", g: {cn: [4.6, 8.0]}, cut: 1, note: "Tin rao 12/2026 (cả dự án, khoảng 14 tin): phần lớn khoảng 4,6–5,4 tỷ; căn góc, H2 view hồ khoảng 7,35–8 tỷ. 1 tin ghi cắt lỗ (cả dự án)."},
    "3BR+": {a: [97, 106.8], k: "ok", kh: [78, "3PN đặc biệt (căn góc lớn 97–107 m²) chỉ có ở một số trục mỗi tòa, ít hơn hẳn 3PN thường; Batdongsan 12/2026 không có tin rao bán hay cho thuê dòng này. Ít hàng cạnh tranh nhưng tệp mua cũng hẹp.", "ít căn, 0 tin rao 12/2026"], t: "3PN đặc biệt (căn góc lớn)", note: "Factsheet CĐT: 3PN đặc biệt 97–106,8 m². Chưa thấy tin rao 12/2026; giá ước theo đơn giá bán lại của dự án."},
    "Duplex": {a: [129.6, 153.3], k: "warn", kh: [86, "Duplex rất ít căn trong cả dự án (OneHousing ghi khu Hawaii chỉ có 2 căn, ở tòa H2 tầng 36–37; trang khác ghi cả dự án 3 căn hoặc 8 căn); 12/2026 không có tin rao bán hay cho thuê duplex. Căn 129–140 m² đang rao là căn đập thông, không phải duplex. Rất hiếm, nhưng tổng tiền lớn nên tệp mua hẹp.", "khoảng 2–8 căn tùy nguồn, 0 tin rao 12/2026"], t: "Duplex", note: "Factsheet CĐT: Duplex 129,6–153,3 m². Chưa thấy tin rao 12/2026; rất ít căn, tệp mua hẹp."}
   },
   faces: [
    ["Mặt hồ Ngọc Trai, VinUni", 88, "Theo tin rao: view hồ, thoáng, giá rao cao hơn mặt trong."],
    ["Mặt Malibu, biệt thự", 84, "Nhìn khu thấp tầng nên thoáng, ít bị che."],
    ["Mặt cao tốc Hà Nội – Hải Phòng", 62, "Cách cao tốc khoảng 100 m (factsheet): thoáng nhưng ồn."],
    ["Mặt nội khu, nhìn tòa đối diện", 66, "Ít riêng tư, giá mềm hơn."]
   ]},
  HA: {name: "Phân khu Hawaii (H1, H2, H3)", per: 0, short: "H1, H2, H3: 26–38 tầng, bàn giao 2024",
   info: "3 tòa: H1 The Nomad 26 tầng (563 căn), H2 The Envy 38 tầng (1.045 căn), H3 The Collection 26 tầng (563 căn). Bàn giao năm 2024. Tiện ích riêng: bể bơi 4 mùa trên mái, vườn trên không, gym, sân chơi thú cưng, golf 3D. H2 là tòa cao nhất, giá rao nhỉnh hơn.",
   nice2: "2PN view hồ Lagoon hoặc công viên, tầng trung trở lên; H2 tầng cao",
   units: {
    "Studio": {a: [25.4, 35.1], k: "warn", g: {cn: [1.75, 2.2]}, note: "Tin rao 12/2026 (cả dự án, 12 tin): khoảng 1,75–2,2 tỷ, nhiều tin ở H2."},
    "1BR+": {a: [41.2, 48.2], k: "warn", g: {cn: [2.75, 3.4]}, cut: 1, note: "Tin rao 12/2026 (cả dự án, 15 tin): phần lớn khoảng 2,75–3,05 tỷ. 1 tin H1 ghi cắt lỗ, 2,74 tỷ."},
    "2BR": {a: [54.2, 62.8], k: "warn", g: {cn: [3.3, 4.5]}, cut: 1, note: "Tin rao 12/2026 (cả dự án, 24 tin): phần lớn khoảng 3,6–3,9 tỷ; H2 rao cao hơn mặt bằng. 1 tin H1 55 m² view công viên 3,6 tỷ ghi cắt lỗ (27/12)."},
    "2BR+": {a: [63.3, 65], k: "ok", g: {cn: [3.5, 4.6]}, note: "Tin rao 12/2026 (cả dự án, 17 tin): phần lớn khoảng 3,7–4,45 tỷ."},
    "3BR": {a: [74.6, 79.8], k: "ok", g: {cn: [4.6, 8.0]}, note: "Tin rao 12/2026 (cả dự án, khoảng 14 tin): phần lớn khoảng 4,6–5,4 tỷ; căn góc H2 view hồ khoảng 7,35–8 tỷ, H1 tầng trung view công viên khoảng 5,8 tỷ."},
    "3BR+": {a: [97, 106.8], k: "ok", kh: [78, "3PN đặc biệt (căn góc lớn 97–107 m²) chỉ có ở một số trục mỗi tòa, ít hơn hẳn 3PN thường; Batdongsan 12/2026 không có tin rao bán hay cho thuê dòng này. Ít hàng cạnh tranh nhưng tệp mua cũng hẹp.", "ít căn, 0 tin rao 12/2026"], t: "3PN đặc biệt (căn góc lớn)", note: "Factsheet CĐT: 3PN đặc biệt 97–106,8 m². Chưa thấy tin rao 12/2026; giá ước theo đơn giá bán lại của dự án."},
    "Duplex": {a: [129.6, 153.3], k: "warn", kh: [86, "Duplex rất ít căn trong cả dự án (OneHousing ghi khu Hawaii chỉ có 2 căn, ở tòa H2 tầng 36–37; trang khác ghi cả dự án 3 căn hoặc 8 căn); 12/2026 không có tin rao bán hay cho thuê duplex. Căn 129–140 m² đang rao là căn đập thông, không phải duplex. Rất hiếm, nhưng tổng tiền lớn nên tệp mua hẹp.", "khoảng 2–8 căn tùy nguồn, 0 tin rao 12/2026"], t: "Duplex", note: "Factsheet CĐT: Duplex 129,6–153,3 m². Chưa thấy tin rao 12/2026."}
   },
   faces: [
    ["Mặt hồ Lagoon, hồ trung tâm", 88, "Theo tin rao: view hồ, thoáng."],
    ["Mặt công viên nội khu", 84, "Xanh, yên tĩnh."],
    ["H2 tầng cao, nhìn xa", 86, "Tòa 38 tầng, tầng cao nhìn rộng ra hồ và khu đô thị."],
    ["Mặt nội khu, nhìn tòa đối diện", 66, "Ít riêng tư, giá mềm hơn."]
   ]}
 },
 facesNote: "Hướng, view theo tin rao và bản đồ CĐT (chưa có mặt bằng tầng chính thức); xem tại chỗ trước khi đặt cọc.",
 floors: {
  "Tầng thấp (dưới tầng 8)": [72, "gần sân vườn, tiện đi lại nhưng nhìn gần, ồn hơn"],
  "Tầng trung (8–18)": [84, "view thoáng, giá vừa"],
  "Tầng cao (từ tầng 19)": [88, "nhìn xa ra hồ và khu đô thị; H2 cao tới 38 tầng"]
 },
 phap: [84, "Căn hộ sở hữu lâu dài cho người Việt Nam (factsheet CĐT). Dự án đã bàn giao; khoảng 19/96 tin rao 12/2026 ghi đã có sổ. Căn có sổ: công chứng sang tên, rõ ràng nhất. Căn chưa có sổ: chuyển nhượng HĐMB qua CĐT, kiểm tra kỹ hơn.",
  [["Sở hữu", "lâu dài (người Việt Nam)"], ["Tình trạng", "đã bàn giao, nhiều căn có sổ"]]],
 gate: "Pháp lý: mua lại căn đã bàn giao; ưu tiên căn đã có sổ, kiểm tra thế chấp của bên bán",
 phapBadge: "Pháp lý: mua lại, ưu tiên căn có sổ",
 cdt: [90, "Masterise Homes phát triển, Masterise Property Management vận hành. Masteri Waterfront là dự án Masterise đầu tiên bàn giao ở Hà Nội (2023), bàn giao đúng chuẩn Masteri Collection.",
  [["Bàn giao", "Miami 2023, Hawaii 2024"], ["Vận hành", "Masterise Property Management"]]],
 xd: [84, "Thiết kế kiến trúc Tange Associates (Nhật), nội thất Studio HBA (Mỹ), cảnh quan Belt Collins (Mỹ) theo factsheet CĐT. Mặt ngoài kính Low-E. Đã vận hành 2–3 năm: xem thực tế căn và hành lang trước khi mua.",
  [["Kiến trúc", "Tange Associates"], ["Đã vận hành", "khoảng 2–3 năm"]]],
 vitri: [72, "Giữa Vinhomes Ocean Park 1, sát hồ trung tâm 24,5 ha và biển hồ nước mặn 6,1 ha. Tới Hồ Gươm khoảng 14,7 km, khoảng 34 phút lái xe (Google Maps, 12/2026); cách cao tốc Hà Nội – Hải Phòng khoảng 100 m.",
  [["Tới Hồ Gươm", "khoảng 14,7 km, 34 phút"], ["Cao tốc HN – HP", "khoảng 100 m"]]],
 center: {v: "Hồ Gươm khoảng 34 phút", s: "14,7 km lái xe (Google Maps 12/2026); giờ cao điểm lâu hơn"},
 infra: [
  ["Cầu", "Cầu Ngọc Hồi (Vành đai 3,5) nối Thanh Trì – Gia Lâm", 6, "build:2027", "khoảng 25,5% (10/2026), mục tiêu 7/2027"],
  ["Cầu", "Cầu Trần Hưng Đạo (Hoàn Kiếm – Long Biên)", 10, "build:2027", "đang thi công"],
  ["Cầu", "Cầu Vĩnh Tuy 2", 6, "run", "thông xe 2023"],
  ["Cao tốc", "Cao tốc Hà Nội – Hải Phòng", 0.1, "run", "đang khai thác"],
  ["Đại học", "Đại học VinUni, Học viện Nông nghiệp Việt Nam", 1, "run", "đang hoạt động"],
  ["Thương mại", "Vincom Mega Mall Ocean Park, bệnh viện Vinmec", 1, "run", "trong khu, 3–5 phút (factsheet)"],
  ["Trường học", "Trường liên cấp Vinschool", 0.5, "run", "trong khu, 1–2 phút (factsheet)"],
  ["Khu công nghiệp", "Các KCN Phố Nối, Như Quỳnh (Hưng Yên)", 15, "run", "nguồn người thuê là chuyên gia, kỹ sư"]
 ],
 ngoai: [84, "Đại đô thị đã vận hành đủ: Vincom Mega Mall, Vinmec, Vinschool, VinUni, hồ trung tâm, phố thương mại trong bán kính 1–2 km. Ít phải ra ngoài khu cho nhu cầu hằng ngày."],
 qh: [74, "Hạ tầng lớn quanh khu đã chạy (cao tốc Hà Nội – Hải Phòng, cầu Vĩnh Tuy 2). Sắp tới: cầu Ngọc Hồi, cầu Trần Hưng Đạo (dự kiến 2027) rút ngắn đường vào trung tâm."],
 noi: [84, "24 tiện ích riêng cho cư dân Masteri (factsheet CĐT): bể bơi trong nhà, vườn trên không, gym, Business Lounge, sân chơi trẻ em; Hawaii thêm sân chơi thú cưng, golf 3D. Cộng thêm tiện ích chung Ocean Park 1.",
  [["Tiện ích riêng", "24 tiện ích (CĐT)"], ["Tiện ích chung", "hồ 24,5 ha, Vincom, Vinmec"]]],
 cd: [82, "Cư dân đã ở từ 2023: gia đình trẻ, giảng viên, sinh viên VinUni (thuê), chuyên gia làm ở các KCN Hưng Yên, gia đình chuyển từ nội đô sang. Tổng tiền khoảng 1,9–5,6 tỷ nên cộng đồng thu nhập khá."],
 lapnay: [86, "Đã bàn giao, có cư dân ở thực từ 2023 (Miami) và 2024 (Hawaii); mua xong ở ngay hoặc cho thuê ngay."],
 laptl: [72, "Ocean Park 1 đã hình thành đủ. Giá trị tăng thêm phụ thuộc cầu Ngọc Hồi, cầu Trần Hưng Đạo và sự lan tỏa của Ocean Park 2, 3; dư địa vừa phải vì khu đã định hình."],
 cpshFee: [19000, 21000],
 cpsh: [62, "Phí quản lý cao hơn căn Vinhomes cùng khu: phí Masteri cộng phí tiện ích Vinhomes. Thêm gửi xe, bảo trì, nội thất nếu mua căn trống."],
 cpshNote: "Phí quản lý khoảng 16.000 đ/m² (Masteri) cộng khoảng 4.700 đ/m² (tiện ích Vinhomes), khoảng 20.700 đ/m²/tháng chưa VAT (trang môi giới, chưa có biểu phí chính thức).",
 gia: [70, "Giá rao bán lại 12/2026 phần lớn khoảng 60–68 triệu/m² thông thủy; mở bán 2020–2021 khoảng 47–58 triệu/m². Ngang hoặc thấp hơn Masteri Lakeside, cao hơn căn Vinhomes cùng khu. Giá đã phản ánh việc đã bàn giao, cư dân đông."],
 giaBig: "Dòng căn lớn (3PN, 3PN đặc biệt): ít căn, chủ đa phần ở thực nên ít bán cắt lỗ.",
 tk: [74, "Đã có sổ hoặc đã bàn giao nên mua bán, vay ngân hàng dễ hơn căn chưa bàn giao. Khoảng 96 tin bán, 38 tin thuê (12/2026): thanh khoản tốt nhưng cũng nhiều hàng cạnh tranh, nhất là 2PN thường."],
 who: {
  small: "Người mua lại dòng nhỏ (Studio, 1PN+): nhà đầu tư cho thuê (sinh viên VinUni, chuyên gia KCN Hưng Yên), người trẻ mua căn đầu tiên.",
  mid: "Người mua lại 1PN+, 2PN: gia đình trẻ, người làm ở phía Đông Hà Nội, người từ nội đô chuyển sang cần không gian xanh.",
  big: "Người mua lại 2PN+, 3PN: gia đình có con, nhiều thế hệ, mua để ở lâu dài. Tệp hẹp hơn nhưng ít người bán."
 },
 whoLive: {
  small: "Người mua lại dòng nhỏ (Studio, 1PN+): người trẻ, người độc thân làm ở phía Đông Hà Nội, sinh viên, giảng viên VinUni.",
  mid: "Người mua lại 1PN+, 2PN: gia đình trẻ, người từ nội đô chuyển sang cần không gian xanh, tiện ích đủ.",
  big: "Người mua lại 2PN+, 3PN: gia đình có con, nhiều thế hệ, mua để ở lâu dài."
 },
 whoU: {
  "3BR+": "Người mua lại 3PN đặc biệt (căn góc lớn): gia đình đông người, nhiều thế hệ, tài chính khá, mua để ở lâu dài. Ít người bán, nhưng cũng ít người đủ tiền mua.",
  "Duplex": "Người mua lại Duplex: gia đình tài chính mạnh muốn không gian như nhà riêng trong khu căn hộ, chủ doanh nghiệp. Tệp rất hẹp: dự án gần như không có tin mua bán duplex nên bán lại có thể lâu. Người thuê: rất ít, người đủ tiền thường mua luôn hoặc ở biệt thự liền kề trong Ocean Park nếu thích rộng."
 },
 khanTxt: [58, "Dự án lớn (3.837 căn, 6 tòa), khoảng 96 tin rao bán 12/2026: nguồn hàng bán lại nhiều, khi thị trường xuống phải cạnh tranh giá với nhiều căn cùng loại."],
 bigHold: [6, "Căn lớn (3PN, 3PN đặc biệt, căn góc) giữ giá tốt hơn: ít căn trong tòa, đa phần người mua để ở nên ít người bán."],
 nice2: "2PN view hồ (Ngọc Trai, Lagoon) hoặc công viên, tầng trung trở lên; tránh 2PN nhìn tòa đối diện hoặc sát cao tốc",
 chuky: [66, "Thị trường 12/2026: lãi vay thả nổi phổ biến khoảng 13–16%/năm; gói ưu đãi cố định khoảng 5,8–10%/năm trong 12–36 tháng đầu. Căn đã bàn giao, giá đã điều chỉnh từ đỉnh ở một số tin, có cửa trả giá."],
 vonNote: "Mua lại căn đã bàn giao: không có chính sách vay của CĐT; ngân hàng thường cho vay tới khoảng 70% giá định giá, thế chấp chính căn hộ.",
 tang: [62, "Nhìn 3–5 năm tới. (1) Hạ tầng: cầu Ngọc Hồi, cầu Trần Hưng Đạo (dự kiến 2027) rút ngắn đường vào trung tâm. (2) Ocean Park 2, 3 hình thành, OP1 thành lõi tiện ích phía Đông. (3) Giá đã tăng khoảng 15–25% từ mở bán nên dư địa còn lại vừa phải.",
  [["Giá rao so với mở bán", "cao hơn khoảng 15–25%"], ["Cầu Ngọc Hồi", "mục tiêu 7/2027"], ["Cầu Trần Hưng Đạo", "dự kiến 2027"]]],
 rent: {"Studio": [7, 8], "1BR+": [7.5, 9.5], "2BR": [10, 13], "2BR+": [11, 14], "3BR": [15, 22]},
 rentRef: {
  "Studio": "giá rao cho thuê Studio Masteri Waterfront 12/2026 (khoảng 6 tin, đủ đồ)",
  "1BR+": "giá rao cho thuê 1PN+ Masteri Waterfront 12/2026 (khoảng 24 tin, phần lớn 7,8–8,5 triệu)",
  "2BR": "giá rao cho thuê 2PN Masteri Waterfront 12/2026 (khoảng 35 tin, phần lớn 10–12 triệu)",
  "2BR+": "giá rao cho thuê 2PN, 2PN+ Masteri Waterfront 12/2026 (2PN+ ước cao hơn 2PN khoảng 1 triệu)",
  "3BR": "giá rao cho thuê 3PN Masteri Waterfront 12/2026 (khoảng 15 tin, phần lớn 15–18 triệu; căn góc H1, H3 đủ đồ 22–25 triệu)"
 },
 rentNote: "giá rao cho thuê đúng loại căn tại Masteri Waterfront (Batdongsan 12/2026)",
 rr: [86, "Đã bàn giao nên không có rủi ro tiến độ, chất lượng nhìn được tận nơi. Rủi ro chính khi mua lại: giấy tờ của bên bán (sổ, HĐMB, khoản vay đang thế chấp), nội thất và hiện trạng căn."],
 rrRate: "Khoản vay ngân hàng tự thu xếp: lãi ưu đãi cố định khoảng 5,8–10%/năm trong 12–36 tháng đầu (thị trường 12/2026), sau đó thả nổi khoảng 13–16%/năm.",
 giugia: [78, "Thương hiệu Masteri, đã bàn giao, cư dân đông, nằm ở lõi Ocean Park 1: giữ giá tốt hơn căn Vinhomes cùng khu. Tin cắt lỗ ít (khoảng 6/82 tin 12/2026)."],
 buy: [
  ["ok", "2BR+ khoảng 3,5–4,6 tỷ: thêm phòng đa năng, giá nhỉnh hơn 2PN thường không nhiều; hợp gia đình trẻ ở lâu dài."],
  ["ok", "3BR phần lớn khoảng 4,6–5,4 tỷ (căn góc view hồ tới khoảng 8 tỷ): ít căn, chủ đa phần ở thực, ít bán cắt lỗ; tổng tiền vẫn vừa túi người mua ở phía Đông."],
  ["ok", "3BR+ (3PN đặc biệt, căn góc lớn): hiếm, giữ giá tốt; chưa có tin rao bán, cho thuê nên giá trên trang là ước, cần hỏi giá thật."],
  ["warn", "2BR khoảng 3,3–4,5 tỷ: nhiều căn nhất dự án (khoảng 31 tin rao), chỉ nên chọn căn view hồ, tầng trung trở lên."],
  ["warn", "1BR+ khoảng 2,75–3,4 tỷ: dễ cho thuê (khoảng 7,5–9,5 triệu/tháng) nhưng nhiều người mua đầu tư, thị trường xuống dễ bị bán cắt lỗ."],
  ["warn", "Studio khoảng 1,75–2,2 tỷ: tổng tiền thấp, cho thuê khoảng 7–8 triệu/tháng; dòng nhỏ dễ bị cắt lỗ khi thị trường xuống."],
  ["warn", "Duplex: rất ít căn, chưa có tin rao bán, cho thuê để so; giá trên trang là ước theo đơn giá dự án, tệp mua hẹp."]
 ],
 risk: [
  "Mua lại: ưu tiên căn đã có sổ; căn chưa có sổ thì kiểm tra HĐMB gốc, số tiền đã đóng CĐT và xác nhận chuyển nhượng của CĐT.",
  {cash: "Trả thẳng: chuẩn bị đủ tiền trong khoảng 1 tháng; chỉ trả tiền khi đã công chứng hoặc có xác nhận chuyển nhượng của CĐT.", loan: "Không có lãi 0% của CĐT: chịu lãi ngân hàng ngay từ khi giải ngân. Ngân hàng định giá có thể thấp hơn giá mua, nên chuẩn bị thêm vốn tự có."},
  "Bên bán đang vay ngân hàng: phải tất toán hoặc làm thủ tục chuyển khoản vay trước khi sang tên.",
  "Giá là giá rao: trả giá, so ít nhất 3–5 căn cùng loại, cùng tòa.",
  "Hỏi ai chịu thuế TNCN 2%, lệ phí trước bạ, phí công chứng; phí quản lý, phí gửi xe còn nợ không."
 ],
 pick: "Đẹp nhất là căn view hồ (Ngọc Trai ở Miami, Lagoon và hồ trung tâm ở Hawaii) từ tầng trung trở lên; H2 tầng cao nhìn xa nhất. Tránh căn sát cao tốc Hà Nội – Hải Phòng (ồn) và căn nhìn thẳng tòa đối diện.",
 src: [
  ["Masterise Homes – trang chính thức Masteri Waterfront", "https://masterisehomes.com/masteri-waterfront/"],
  ["Masterise Homes – factsheet Masteri Waterfront (26/10/2022)", "https://masterisehomes.com/masteri-waterfront/wp-content/uploads/2023/08/Masteri-Waterfront-Factsheet-VIE-26.10.2022-.pdf"],
  ["Batdongsan – bán căn hộ Masteri Waterfront (xem 21/12/2026)", "https://batdongsan.com.vn/ban-can-ho-chung-cu-masteri-waterfront"],
  ["Batdongsan – cho thuê căn hộ Masteri Waterfront (xem 21/12/2026)", "https://batdongsan.com.vn/cho-thue-can-ho-chung-cu-masteri-waterfront"]
 ]
};
})();
