/* Hồ sơ riêng Căn hộ Vinhomes Ocean Park 1 (id "op1c"), cập nhật 31/12/2026.
   Đại đô thị Vinhomes Ocean Park 1 (op1) giữ phiếu thấp tầng (liền kề, song lập, đơn lập, shophouse); căn hộ Vinhomes tách ra phiếu này,
   chia theo phân khu như trên Batdongsan: The Sapphire 1, The Sapphire 2, The Zenpark, The Pavilion, The Zurich, The Beverly, The London, The Paris.
   Masteri Waterfront, Masteri Lakeside có phiếu riêng (mwf, mls).
   - Giá bán, giá thuê: tin rao trên trang từng phân khu Batdongsan (giá bán xem 31/12/2026, giá thuê xem 28/12/2026), lấy khoảng giữa (bỏ 15% tin rẻ nhất và 15% tin đắt nhất).
     Loại căn chia theo diện tích ghi trên tin: Studio dưới 36 m², 1PN+ 36–50, 2PN 50–61 (1 WC), 2PN+ 61–75 (2 WC), 3PN từ 75 m².
   - Số tòa: trang dự án Vinhomes và Batdongsan. Mốc bàn giao Metropolitan (Zurich, Beverly, London, Paris) các nguồn không khớp: ghi "cần xác nhận".
   - Không tự ước giá thuê: dòng nào không có tin cho thuê thì để trống (trang ghi "Chưa có dữ liệu").
   Giá là giá rao, không phải giá giao dịch. */
(function(){
const D = window.DXT_DATA, DEEP = window.DXT_DEEP;
if(!D||!D.projects||D.projects.some(p=>p.id==="op1c")) return;
const OP1 = D.projects.find(p=>p.id==="op1");
if(!OP1) return;
/* chọn Ocean Park 1 rồi chọn "Cao tầng" thì trang chuyển sang phiếu căn hộ này; ở đây có nút quay về thấp tầng OP1 */
OP1.subs = [["hi","op1c"]];
/* phiếu OP1 giờ chỉ chấm thấp tầng (căn hộ chấm ở op1c): ghi đè phần chữ nói về căn hộ */
OP1.kinds = ["lo"];
Object.assign(OP1,{
 s:{gia:[66,"Thấp tầng bán lại 12/2026 (Batdongsan): liền kề khoảng 15–21 tỷ, song lập khoảng 22–45 tỷ, đơn lập khoảng 62–120 tỷ; Ngọc Trai đắt nhất, San Hô, Hải Âu mềm hơn.",[["Liền kề (rao)","khoảng 15–21 tỷ"],["Song lập (rao)","khoảng 22–45 tỷ"],["Đơn lập (rao)","khoảng 62–120 tỷ"]]],
    khan:[55,"CĐT đã bán hết, chỉ còn hàng bán lại; OP2, OP3 cách vài km có hàng nghìn căn thấp tầng cùng loại.",[["Tin rao bán thấp tầng OP1","khoảng 220 tin biệt thự, liền kề và 106 tin shophouse"],["Thấp tầng OP3 cạnh tranh","khoảng 8.458 căn"]]],
    tk:[66,"Đã đông dân nên có người mua lại, nhưng tổng tiền lớn (15 tỷ trở lên) nên ít người đủ tiền mua, bán lâu hơn căn hộ.",[["Tin cho thuê biệt thự, liền kề","khoảng 76 tin"],["Thuê liền kề (rao)","khoảng 15–22 tr/tháng"]]],
    tang:[60,"Đã hình thành nên khó tăng mạnh; tăng theo hạ tầng phía Đông (cầu Ngọc Hồi, cầu Trần Hưng Đạo 2027).",[["Cầu Ngọc Hồi","mục tiêu 7/2027"]]],
    sp:[62,"Liền kề là dòng dễ mua bán nhất; song lập, đơn lập tổng tiền rất lớn, ít người mua lại.",[["Liền kề","khoảng 15–21 tỷ"]]],
    phap:[90,"Đã bàn giao, có sổ đỏ lâu dài; mua lại là công chứng sang tên.",[["Tình trạng","đã bàn giao, có sổ"]]],
    dong:[48,"Thuê liền kề khoảng 15–22 tr/tháng trên giá 15–21 tỷ: lợi suất gộp khoảng 1–1,5%/năm, thấp hơn nhiều lãi vay.",[["Lãi vay thả nổi","khoảng 13–16%/năm"]]]},
 big:"CÂN NHẮC: thấp tầng hợp mua để ở hoặc giữ tài sản dài hạn, không hợp cho thuê lấy dòng tiền.",
 text:"Thấp tầng trong đại đô thị đã đông dân, đủ tiện ích, có sổ đỏ. Bù lại tổng tiền lớn, lợi suất thuê rất thấp, OP2 và OP3 gần đó có nhiều hàng cùng loại.",
 fit:{"Đầu tư tăng giá":"Tăng chậm, chỉ có biên khi mua dưới giá thị trường.","Mua cho thuê":"Lợi suất thuê khoảng 1–1,5%/năm: không hợp.","Mua để ở":"Hợp: nhà đất có sổ, tiện ích đủ, cư dân đông."},
 buy:[["ok","Liền kề Sao Biển, Ngọc Trai 70–95 m² khoảng 17–20 tỷ: dòng dễ mua bán nhất."],["warn","Song lập 135–167 m² khoảng 22–45 tỷ: ít người mua lại hơn."],["warn","Shophouse: chỉ mua khi đã thấy khách thuê thật và tiền thuê."],["bad","Đơn lập 62–120 tỷ: vốn rất lớn, ít người mua lại, lợi suất thuê rất thấp."]],
 risk:["Giá rao lệch nhiều giữa các phân khu (Ngọc Trai đắt nhất).","Lợi suất thuê thấp, không đủ trả lãi nếu vay.","OP2, OP3 gần đó có nhiều hàng thấp tầng cùng loại."],
 comp:[["Vinhomes Ocean Park 2","Liền kề","110–185 tr/m² đất","tk","Thấp tầng mới hơn, cư dân còn thưa hơn OP1.","Văn Giang, Hưng Yên"],["Vinhomes Ocean Park 3","Liền kề","106–130 tr/m² đất","tk","Khu mới, giá thấp hơn, cư dân ít.","Văn Giang, Hưng Yên"]],
 src:[["Batdongsan – bán biệt thự, liền kề Vinhomes Ocean Park (xem 31/12/2026)","https://batdongsan.com.vn/ban-nha-biet-thu-lien-ke-vinhomes-ocean-park-gia-lam"],["Batdongsan – bán shophouse Vinhomes Ocean Park","https://batdongsan.com.vn/ban-shophouse-nha-pho-thuong-mai-vinhomes-ocean-park-gia-lam"],["Batdongsan – cho thuê biệt thự, liền kề Vinhomes Ocean Park","https://batdongsan.com.vn/cho-thue-nha-biet-thu-lien-ke-vinhomes-ocean-park-gia-lam"]]
});

D.projects.push({id:"op1c",parent:"op1",hide:true,tag:"OP1",name:"Căn hộ Vinhomes Ocean Park 1",place:"Vinhomes Ocean Park 1, Gia Lâm, Hà Nội",conf:"Trung bình",
 alias:["can ho ocean park 1","chung cu ocean park 1","can ho op1","chung cu op1","sapphire","the sapphire","sapphire 1","sapphire 2","zenpark","the zenpark","pavilion","the pavilion","zurich","the zurich","beverly","the beverly","london","the london","paris","the paris","metropolitan","the metropolitan","ocean view","s1","s2","vinhomes ocean park can ho"],
 s:{gia:[72,"Giá rao bán lại 12/2026 khoảng 45–80 tr/m², thấp nhất ở Sapphire (45–54), cao nhất ở Zenpark và Zurich (55–80). Ngang mặt bằng căn hộ bán lại Hà Nội dù đã đông dân, đủ tiện ích.",[["Sapphire 1, 2 (rao)","khoảng 45–54 tr/m²"],["Zenpark, Zurich (rao)","khoảng 55–80 tr/m²"],["Thứ cấp Hà Nội","khoảng 60 tr/m²"]]],
    khan:[42,"Hàng chục tòa căn hộ cùng khu, hàng trăm tin rao bán cùng lúc: nguồn cung thay thế rất lớn.",[["Tin rao bán căn hộ OP1","khoảng 863 tin"],["Số tòa Vinhomes","khoảng 50 tòa"]]],
    tk:[84,"Đông cư dân, nhiều người mua lại và người thuê: sinh viên VinUni, chuyên gia KCN Hưng Yên, gia đình trẻ.",[["Tin cho thuê / tin bán","khoảng 209 / 863"]]],
    tang:[58,"Dự án đã hình thành, tăng giá chủ yếu theo hạ tầng phía Đông (cầu Ngọc Hồi, cầu Trần Hưng Đạo 2027).",[["Cầu Ngọc Hồi","mục tiêu 7/2027"]]],
    sp:[82,"Studio, 1PN+ tổng tiền khoảng 1,4–3 tỷ, vừa túi số đông; cho thuê được ngay.",[["Studio","khoảng 1,4–2,2 tỷ"],["1PN+","khoảng 2,05–3 tỷ"]]],
    phap:[88,"Đã bàn giao, Sapphire, Zenpark, Pavilion phần lớn đã có sổ; mua lại là nhận nhà ngay.",[["Tình trạng","đã bàn giao"]]],
    dong:[58,"Lợi suất gộp căn nhỏ khoảng 4–5%/năm, thấp hơn lãi vay thả nổi: dòng tiền chỉ dương khi vay ít.",[["Lãi vay thả nổi","khoảng 13–16%/năm"]]]},
 big:"NÊN MUA CHỌN LỌC: căn nhỏ để cho thuê và căn lớn để ở, chọn đúng phân khu, vay ít.",
 text:"Thanh khoản tốt nhất khu phía Đông: đông dân, đủ tiện ích, nhiều người thuê. Bù lại nguồn cung rất lớn nên giá tăng chậm, dòng nhỏ có tin cắt lỗ, lợi suất thuê không đủ trả lãi nếu vay nhiều.",
 fit:{"Đầu tư tăng giá":"Tăng giá chậm; chỉ có biên khi mua dưới giá thị trường.","Mua cho thuê":"Hợp nhất trong khu: có người thuê sẵn, cho thuê ngay; vay ít.","Mua để ở":"Hợp: trường học, bệnh viện, trung tâm thương mại, cư dân đã đủ."},
 buy:[["ok","Studio, 1PN+ để cho thuê ở Sapphire: điểm vào thấp, thuê nhanh."],["ok","2PN+, 3PN để ở ở Zenpark, Pavilion, Zurich."],["warn","2PN thường: nhiều căn, có tin cắt lỗ."]],
 risk:["Giá rao lệch nhiều giữa các phân khu: so đúng phân khu, đúng loại căn.","Nguồn căn hộ cho thuê lớn, giá thuê cạnh tranh.","Tính phí quản lý, nội thất vào lợi suất."],
 comp:[["Masteri Waterfront","Chung cư bán lại","60–68 tr/m²","cao","Cùng khu, chuẩn bàn giao Masteri, đắt hơn.","Gia Lâm, Hà Nội"],
  ["Chung cư bán lại Hà Nội (trung bình)","Chung cư","khoảng 60 tr/m²","ngang","Giá OP1 ngang mặt bằng chung dù đã đông dân.","Toàn Hà Nội"]],
 src:[["Batdongsan – bán căn hộ Vinhomes Ocean Park","https://batdongsan.com.vn/ban-can-ho-chung-cu-vinhomes-ocean-park-gia-lam"],["Batdongsan – cho thuê căn hộ Vinhomes Ocean Park","https://batdongsan.com.vn/cho-thue-can-ho-chung-cu-vinhomes-ocean-park-gia-lam"]],
 q15:Object.assign({},OP1.q15||{}),
 u:{sale:863,rentN:209,units:{"Studio":{p:[1.4,2.25],r:[4.5,7.5],k:"ok"},"1PN":{p:[2.05,3],r:[5.5,7.5],k:"ok"},"2PN":{p:[2.5,4.95],r:[6,12.5],k:"ok"},"3PN":{p:[3.4,6.8],r:[8,19],k:"warn"}}}
});

if(DEEP){
 if(DEEP.cl) DEEP.cl.op1c=DEEP.cl.op1||"Hà Nội phía Đông";
 if(DEEP.city&&DEEP.city.hn&&!DEEP.city.hn.includes("op1c")) DEEP.city.hn.push("op1c");
 if(DEEP.infra&&DEEP.infra.op1) DEEP.infra.op1c=DEEP.infra.op1;
 if(DEEP.views&&DEEP.views.op1) DEEP.views.op1c=DEEP.views.op1;
}

/* ===== hồ sơ riêng ===== */
window.DXT_PROFILE = window.DXT_PROFILE || {};
const U = (a,cn,o) => Object.assign({a, g:{cn}}, o||{});
window.DXT_PROFILE.op1c = {
 kinds: ["hi"],
 updated: "31/12/2026",
 short: "OP1",
 twWord: "phân khu",
 devWord: "của Vinhomes",
 handed: true,
 handover: "đã bàn giao từ 2020",
 handoverShort: "Sapphire 2020, Zenpark và Pavilion 2021, Zurich, Beverly, London đã có cư dân",
 handoverNote: "Sapphire 1, Sapphire 2 bàn giao từ 2020; Zenpark, Pavilion từ 2021. Cụm Metropolitan: chưa tìm thấy thông báo bàn giao của Vinhomes; theo tin rao 12/2026, Zurich (nhiều căn có sổ), Beverly, London đã nhận nhà; một số tin London, Zurich ghi tòa nhận nhà 2027; Paris chưa bàn giao, dự kiến 4/2027. Liên hệ Nguyễn Tâm để được cập nhật mốc từng tòa.",
 priceDate: "12/2026",
 priceLbl: "tin rao bán lại Batdongsan 12/2026",
 payNames: {cn: "giá rao bán lại"},
 baseKey: "cn",
 cashKey: "cn",
 resale: "Giá rao là giá trọn gói trả cho bên bán, chưa gồm thuế, phí sang tên (hỏi rõ ai chịu); nên trả giá vì giá giao dịch thường thấp hơn giá rao.",
 buyWord: "Mua lại",
 priceWord: "giá rao bán lại",
 altTxt: "phân khu Sapphire giá thấp hơn, hoặc Masteri Waterfront cùng khu",
 pay: {
  plans: {
   tts: {name: "Mua lại, trả thẳng", price: "cn", note: "Đặt cọc khi ký thỏa thuận, phần còn lại khi công chứng sang tên (căn có sổ) hoặc ký chuyển nhượng HĐMB có xác nhận CĐT (căn chưa có sổ), thường khoảng 1 tháng.",
    steps: [[0.10, "Đặt cọc khi ký thỏa thuận mua bán với bên bán: khoảng 10%"], [0.90, "Công chứng sang tên hoặc ký chuyển nhượng HĐMB: phần còn lại (khoảng 1 tháng sau cọc)"]]},
   v70: {name: "Mua lại, vay ngân hàng 70% (tự thu xếp)", price: "cn", loan: 0.7, note: "Không có gói hỗ trợ lãi của CĐT. Ngân hàng thường cho vay tới khoảng 70% giá định giá, thế chấp chính căn hộ (căn có sổ dễ vay hơn).",
    steps: [[0.10, "Đặt cọc khi ký thỏa thuận: bạn đóng 10%"], [0.20, "Công chứng sang tên: bạn đóng thêm 20%"], [0.70, "Cùng lúc: ngân hàng giải ngân 70% cho bên bán", 1]]}
  },
  steps: [[0.10, "Đặt cọc: khoảng 10%"], [0.90, "Công chứng sang tên: phần còn lại"]],
  perks: ["Không có ưu đãi CĐT: hỏi bên bán phần nội thất, hợp đồng thuê đang có, phí quản lý đã đóng trước"],
  /* ký khoảng 01/2027, nhận nhà ngay; vay ngân hàng giải ngân tháng 1, lãi ưu đãi 8,5% 24 tháng đầu */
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
  src: "Tin rao bán lại căn hộ Vinhomes Ocean Park 1 theo phân khu trên Batdongsan 12/2026 (giá rao); lãi ưu đãi thị trường 12/2026 theo Dân Việt"
 },
 fin: {loan: 0.7, years: 25, rates: [8.5, 10, 13], zeroTxt: "không có lãi 0% của CĐT", note: "Mua lại căn đã bàn giao: ngân hàng có thể cho vay tới khoảng 70% giá định giá, thế chấp chính căn hộ; giá định giá có thể thấp hơn giá mua."},
 nearbyArea: "căn hộ trong Vinhomes Ocean Park 1",
 nearby: [
  {n: "Masteri Waterfront", at: "Vinhomes Ocean Park 1, Gia Lâm", km: 1, st: "Đã bàn giao 2023–2024", m: [60, 68], p2: [3.3, 4.5], r2: [10, 13], tip: "Cùng khu, chuẩn bàn giao Masteri, giá rao cao hơn."},
  {n: "Masteri Lakeside", at: "Vinhomes Ocean Park 1, Gia Lâm", km: 1, st: "L1 dự kiến nhận nhà cuối 2026", m: [63, 80], p2: [4.2, 4.65], r2: null, tip: "Căn mới, nhiều tin bán dưới giá HĐMB."}
 ],
 nearbyNote: "Giá là giá rao trên Batdongsan (12/2026), đơn giá theo diện tích ghi trên tin rao.",
 nbRead: "Đơn giá rao căn hộ Vinhomes OP1 so với mặt bằng rao bán quanh khu (bình quân khoảng {avg} tr/m²): từ {lo} tới {hi}. Thấp hơn hai dự án Masteri cùng khu vì chuẩn bàn giao, tiện ích riêng khác nhau.",
 zone: "Căn hộ Vinhomes chia 3 cụm: The Sapphire (Sapphire 1: 11 tòa S1; Sapphire 2: 16 tòa S2), The Ocean View (Zenpark, Pavilion), The Metropolitan (Zurich, Beverly, London, Paris). CĐT đã bán hết, chỉ còn mua lại",
 pm: [45, 80],
 pmCmp: [45, 80],
 pmNote: "đơn giá rao bán lại căn hộ Vinhomes OP1 khoảng 45–80 triệu/m² (Batdongsan 12/2026), tùy phân khu",
 pmTxt: "khoảng 45–80 tr/m²",
 giaMets: [["Sapphire 1, 2 (rao)", "khoảng 45–54 tr/m²"], ["Zenpark, Pavilion (rao)", "khoảng 52–80 tr/m²"], ["Zurich, Beverly, London, Paris (rao)", "khoảng 50–80 tr/m²"], ["Masteri Waterfront bán lại", "khoảng 60–68 tr/m²"]],
 rentNote: "Batdongsan 12/2026",
 /* a = diện tích theo tin rao; g.cn = khoảng giá rao bán lại (tỷ); r = khoảng giá rao cho thuê (triệu/tháng), rn = số tin cho thuê; cut = số tin ghi cắt lỗ */
 towers: {
  S1: {name: "The Sapphire 1", per: 0, short: "11 tòa S1, bàn giao 2020",
   info: "11 tòa S1.01–S1.12, phân khu bàn giao đầu tiên (2020), gần trường Vinschool và hồ Ngọc Trai; giá thấp nhất khu. Tin rao 12/2026: khoảng 79 tin bán, 25 tin cho thuê.",
   nice2: "2PN góc S1 hướng Đông Nam, view hồ, tầng trung",
   units: {
    "Studio": U([27, 35], [1.44, 1.85], {k: "ok", r: [5.5, 6], rn: 7, note: "9 tin bán 1,44–1,85 tỷ (48–56 tr/m²); 7 tin cho thuê 5,5–6 triệu."}),
    "1BR+": U([43, 48], [2.09, 2.38], {k: "ok", r: [6.5, 7], rn: 5, note: "26 tin bán 2,09–2,38 tỷ (47–55 tr/m²); 5 tin cho thuê 6,5–7 triệu."}),
    "2BR": U([55, 60], [2.49, 2.85], {k: "warn", cut: 1, note: "17 tin bán 2,49–2,85 tỷ (45–52 tr/m²), 1 tin cắt lỗ; chưa đủ tin cho thuê (dưới 3 tin, xem 28/12/2026)."}),
    "2BR+": U([61, 70], [2.9, 3.4], {k: "ok", cut: 1, r: [8, 9.5], rn: 8, note: "20 tin bán 2,9–3,4 tỷ (46–51 tr/m²), 1 tin cắt lỗ; 8 tin cho thuê 8–9,5 triệu."}),
    "3BR": U([75, 82], [3.7, 4.65], {k: "ok", note: "7 tin bán 3,7–4,65 tỷ (48–50 tr/m²); chưa đủ tin cho thuê (dưới 3 tin, xem 28/12/2026). Ít tin."})
   },
   faces: [["Mặt hồ Ngọc Trai", 86, "view hồ, thoáng"], ["Mặt trường học, nội khu", 76, "thoáng, ồn giờ đưa đón"], ["Mặt tòa đối diện", 64, "khoảng cách giữa các tòa S hẹp"]]},
  S2: {name: "The Sapphire 2", per: 0, short: "16 tòa S2, bàn giao 2020",
   info: "16 tòa S2.01–S2.19, phân khu lớn nhất, gần hồ trung tâm và biển hồ nước mặn. Tin rao 12/2026: khoảng 191 tin bán, 52 tin cho thuê; nhiều tin cắt lỗ nhất khu.",
   nice2: "2PN góc S2 mặt hồ, tầng trung",
   units: {
    "Studio": U([27, 35], [1.4, 1.6], {k: "ok", cut: 1, note: "13 tin bán 1,4–1,6 tỷ (47–56 tr/m²), 1 tin cắt lỗ; chưa đủ tin cho thuê (dưới 3 tin, xem 28/12/2026)."}),
    "1BR+": U([43, 48], [1.93, 2.29], {k: "warn", cut: 5, r: [6.5, 7], rn: 21, note: "59 tin bán 1,93–2,29 tỷ (47–53 tr/m²), 5 tin cắt lỗ; 21 tin cho thuê 6,5–7 triệu."}),
    "2BR": U([55, 60], [2.53, 2.85], {k: "warn", cut: 2, r: [7.5, 8], rn: 23, note: "50 tin bán 2,53–2,85 tỷ (45–52 tr/m²), 2 tin cắt lỗ (3 tin cùng giá 2,65 tỷ, nhiều khả năng là một căn, tính 1); 23 tin cho thuê 7,5–8 triệu."}),
    "2BR+": U([61, 70], [3.05, 3.45], {k: "ok", cut: 3, r: [7, 8.5], rn: 12, note: "29 tin bán 3,05–3,45 tỷ (47–50 tr/m²), 3 tin cắt lỗ; 12 tin cho thuê 7–8,5 triệu."}),
    "3BR": U([75, 82], [3.45, 3.8], {k: "ok", cut: 2, r: [10, 13.5], rn: 6, note: "20 tin bán 3,45–3,8 tỷ (45–50 tr/m²), 2 tin cắt lỗ; 6 tin cho thuê 10–13,5 triệu."})
   },
   faces: [["Mặt hồ trung tâm, biển hồ", 88, "view mặt nước lớn, giữ giá tốt"], ["Mặt nội khu, công viên", 76, "xanh, thoáng"], ["Mặt tòa đối diện", 64, "khoảng cách giữa các tòa S hẹp"]]},
  ZP: {name: "The Zenpark", per: 0, short: "phong cách Nhật, bàn giao 2021",
   info: "Phân khu căn hộ phong cách Nhật Bản cạnh công viên Nhật, thuộc cụm The Ocean View, bàn giao từ 2021. Tin rao 12/2026: khoảng 65 tin bán, 22 tin cho thuê.",
   nice2: "2PN+ góc mặt công viên Nhật",
   units: {
    "Studio": U([27, 33], [1.65, 2.1], {k: "ok", r: [6, 6.5], rn: 4, note: "5 tin bán 1,65–2,1 tỷ (57–80 tr/m²); 4 tin cho thuê 6–6,5 triệu."}),
    "1BR+": U([40, 47], [2.16, 2.8], {k: "ok", r: [7, 7.5], rn: 13, note: "21 tin bán 2,16–2,8 tỷ (52–60 tr/m²); 13 tin cho thuê 7–7,5 triệu."}),
    "2BR+": U([63, 75], [3.78, 4.75], {k: "ok", cut: 1, r: [10, 12.5], rn: 6, note: "17 tin bán 3,78–4,75 tỷ (57–64 tr/m²), 1 tin cắt lỗ; 6 tin cho thuê 10–12,5 triệu."}),
    "3BR": U([75, 85], [3.98, 6.3], {k: "ok", note: "6 tin bán 3,98–6,3 tỷ (52–84 tr/m²); chưa đủ tin cho thuê (dưới 3 tin, xem 28/12/2026). Ít tin."})
   },
   faces: [["Mặt công viên Nhật", 88, "xanh, yên tĩnh"], ["Mặt hồ", 86, "thoáng"], ["Mặt đường nội khu", 70, "tiện đi lại, ồn hơn"]]},
  PV: {name: "The Pavilion", per: 0, short: "4 tòa P1–P4, bàn giao 2021",
   info: "4 tòa P1–P4 thuộc cụm The Ocean View, bàn giao từ 2021. Tin rao 12/2026: khoảng 66 tin bán, 20 tin cho thuê.",
   nice2: "2PN+ góc tầng trung",
   units: {
    "1BR+": U([43, 48], [2.45, 3], {k: "ok", note: "15 tin bán 2,45–3 tỷ (52–67 tr/m²); chưa đủ tin cho thuê (dưới 3 tin, xem 28/12/2026)."}),
    "2BR+": U([61, 70], [3.45, 4.15], {k: "ok", r: [9, 11], rn: 9, note: "17 tin bán 3,45–4,15 tỷ (54–62 tr/m²); 9 tin cho thuê 9–11 triệu (bỏ tin trùng 16 triệu)."}),
    "3BR": U([75, 100], [4.2, 5.4], {k: "ok", cut: 1, r: [12, 12], rn: 3, note: "17 tin bán 4,2–5,4 tỷ (52–60 tr/m²), 1 tin cắt lỗ. 3 tin cho thuê 12 triệu (bỏ 1 tin 26 triệu lệch hẳn)."})
   },
   faces: [["Mặt hồ, công viên", 84, "thoáng"], ["Mặt nội khu", 74, "yên tĩnh"], ["Mặt đường lớn", 66, "ồn, bụi"]]},
  ZR: {name: "The Zurich", per: 0, short: "3 tòa ZR1–ZR3, cụm Metropolitan",
   info: "3 tòa ZR1–ZR3 thuộc cụm The Metropolitan, bàn giao sau cùng (mốc từng tòa cần xác nhận). Đơn giá rao cao nhất khu. Tin rao 12/2026: khoảng 28 tin bán, 20 tin cho thuê.",
   nice2: "2PN+ góc tầng trung trở lên",
   units: {
    "Studio": U([27, 33], [1.65, 2], {k: "ok", r: [6.5, 7.5], rn: 5, note: "7 tin bán 1,65–2 tỷ (59–66 tr/m²); 5 tin cho thuê 6,5–7,5 triệu."}),
    "1BR+": U([43, 48], [2.2, 2.58], {k: "ok", cut: 1, r: [6, 7.5], rn: 4, note: "3 tin bán 2,2–2,58 tỷ (45–55 tr/m²), 1 tin cắt lỗ (tòa ZR1 49 m² 2,2 tỷ), ít tin; 4 tin cho thuê 6–7,5 triệu."}),
    "2BR+": U([61, 72], [3.9, 4.3], {k: "ok", cut: 2, r: [9, 10], rn: 3, note: "15 tin bán 3,9–4,3 tỷ (57–65 tr/m²), 2 tin cắt lỗ; 3 tin cho thuê 9–10 triệu."}),
    "3BR": U([80, 90], [5.7, 6.9], {k: "ok", cut: 1, r: [14, 19], rn: 4, note: "4 tin bán 5,7–6,9 tỷ (65–78 tr/m²), 1 tin cắt lỗ; 4 tin cho thuê 14–19 triệu."})
   },
   faces: [["Mặt công viên, Grand World", 84, "nhộn nhịp, view đẹp"], ["Mặt nội khu", 74, "yên tĩnh"], ["Mặt đường lớn", 66, "ồn, bụi"]]},
  BE: {name: "The Beverly", per: 0, short: "4 tòa BE1–BE4, cụm Metropolitan",
   info: "4 tòa BE1–BE4 thuộc cụm The Metropolitan, cạnh khu Grand World. Tin rao 12/2026: khoảng 41 tin bán, 25 tin cho thuê; 2PN+ có nhiều tin cắt lỗ (có tin ghi lỗ hơn 300 triệu).",
   nice2: "2PN+ góc view công viên Grand World, tầng trung",
   units: {
    "Studio": U([27, 33], [1.56, 1.9], {k: "warn", cut: 0, r: [4.5, 7], rn: 4, note: "4 tin bán 1,56–1,9 tỷ (52–66 tr/m²); 4 tin cho thuê 4,5–7 triệu."}),
    "1BR+": U([43, 48], [2.25, 2.85], {k: "ok", cut: 1, r: [5.5, 7], rn: 7, note: "10 tin bán 2,25–2,85 tỷ (52–61 tr/m²), 1 tin cắt lỗ; 7 tin cho thuê 5,5–7 triệu."}),
    "2BR+": U([61, 70], [3.35, 3.8], {k: "warn", cut: 4, r: [7, 12], rn: 19, note: "22 tin bán 3,35–3,8 tỷ (52–60 tr/m²), 4 tin cắt lỗ; 19 tin cho thuê 7–12 triệu."}),
    "3BR": U([75, 90], [4.19, 5.8], {k: "ok", cut: 0, note: "4 tin bán 4,19–5,8 tỷ (55–66 tr/m²); chưa đủ tin cho thuê (dưới 3 tin, xem 28/12/2026)."})
   },
   faces: [["Mặt công viên, Grand World", 84, "nhộn nhịp, view đẹp"], ["Mặt nội khu", 74, "yên tĩnh"], ["Mặt đường lớn", 66, "ồn, bụi"]]},
  LD: {name: "The London", per: 0, short: "3 tòa LD1–LD3, cụm Metropolitan",
   info: "3 tòa LD1–LD3 thuộc cụm The Metropolitan. Tin rao 12/2026: khoảng 75 tin bán, 45 tin cho thuê; có tin cắt lỗ ở nhiều dòng.",
   nice2: "2PN+ góc tầng trung",
   units: {
    "Studio": U([27, 33], [1.69, 1.89], {k: "warn", cut: 2, r: [4.5, 6], rn: 7, note: "16 tin bán 1,69–1,89 tỷ (63–67 tr/m²), 2 tin cắt lỗ; 7 tin cho thuê 4,5–6 triệu."}),
    "1BR+": U([43, 48], [2.4, 2.8], {k: "ok", cut: 1, r: [5, 7.5], rn: 17, note: "22 tin bán 2,4–2,8 tỷ (56–62 tr/m²), 1 tin cắt lỗ; 17 tin cho thuê 5–7,5 triệu."}),
    "2BR": U([55, 60], [3.05, 3.65], {k: "warn", cut: 0, note: "6 tin bán 3,05–3,65 tỷ (54–67 tr/m²); chưa đủ tin cho thuê (dưới 3 tin, xem 28/12/2026)."}),
    "2BR+": U([61, 72], [3.25, 3.75], {k: "warn", cut: 4, r: [6, 10], rn: 13, note: "13 tin bán 3,25–3,75 tỷ (50–58 tr/m²), 4 tin cắt lỗ; 13 tin cho thuê 6–10 triệu."}),
    "3BR": U([75, 95], [4.4, 5.3], {k: "ok", cut: 1, r: [8, 13], rn: 3, note: "9 tin bán 4,4–5,3 tỷ (52–57 tr/m²), 1 tin cắt lỗ; 3 tin cho thuê 8–13 triệu."})
   },
   faces: [["Mặt công viên", 82, "xanh, thoáng"], ["Mặt nội khu", 74, "yên tĩnh"], ["Mặt đường lớn", 66, "ồn, bụi"]]},
  PR: {name: "The Paris", per: 0, short: "5 tòa PR, cụm Metropolitan",
   info: "5 tòa PR1, PR2, PR3, PR5, PR6 thuộc cụm The Metropolitan, chưa bàn giao: tin rao 12/2026 ghi dự kiến nhận nhà 4/2027, đóng thêm khoảng 45% khi nhận nhà, 5% khi làm sổ. Khoảng 67 tin bán (31/12/2026), nhiều tin cắt lỗ. Giá và số tin từng dòng căn là đợt xem 30/12/2026, đợt 31/12 chỉ đọc được một phần tin.",
   ov: {
    handed: false,
    handover: "dự kiến 4/2027",
    priceWord: "giá rao chuyển nhượng",
    buyWord: "Mua chuyển nhượng",
    priceLbl: "tin rao chuyển nhượng HĐMB Batdongsan 12/2026",
    handoverShort: "theo tin rao; Vinhomes chưa công bố - liên hệ Nguyễn Tâm để được cập nhật",
    lapnay: [50, "Chưa bàn giao (dự kiến 4/2027 theo tin rao): chưa ở hay cho thuê được ngay."],
    phap: [78, "Chưa bàn giao, chưa có sổ: mua bằng chuyển nhượng HĐMB có xác nhận CĐT; phần tiền còn lại (khoảng 45% khi nhận nhà, 5% khi làm sổ theo tin rao) bạn đóng tiếp cho CĐT.", [["Hình thức", "chuyển nhượng HĐMB"], ["Nhận nhà", "dự kiến 4/2027 (tin rao)"]]],
    phapBadge: "Pháp lý: chuyển nhượng HĐMB, chưa bàn giao",
    gate: "Pháp lý: nhận chuyển nhượng HĐMB; kiểm tra HĐMB, số tiền bên bán đã đóng, phần còn phải đóng CĐT"
   },
   nice2: "2PN+ góc tầng trung",
   units: {
    "Studio": U([27, 30], [1.6, 1.85], {k: "warn", cut: 6, note: "20 tin bán 1,6–1,85 tỷ (57–67 tr/m²), 6 tin cắt lỗ. Chưa có tin cho thuê Studio Paris."}),
    "1BR+": U([43, 48], [2.25, 2.5], {k: "warn", cut: 1, note: "9 tin bán 2,25–2,5 tỷ (52–54 tr/m²), 1 tin cắt lỗ; chưa đủ tin cho thuê (dưới 3 tin, xem 28/12/2026)."}),
    "2BR": U([55, 60], [2.6, 3.5], {k: "warn", cut: 1, note: "9 tin bán 2,6–3,5 tỷ (48–58 tr/m²), 1 tin cắt lỗ. Chưa có tin cho thuê 2PN Paris."}),
    "2BR+": U([61, 72], [3.2, 4.1], {k: "warn", cut: 9, note: "18 tin bán 3,2–4,1 tỷ (51–60 tr/m²), 9 tin cắt lỗ; chưa đủ tin cho thuê (dưới 3 tin, xem 28/12/2026)."}),
    "3BR": U([75, 95], [4.5, 7.1], {k: "ok", cut: 0, note: "12 tin bán 4,5–7,1 tỷ (54–64 tr/m²). Chưa có tin cho thuê 3PN Paris."})
   },
   faces: [["Mặt công viên", 82, "xanh, thoáng"], ["Mặt nội khu", 74, "yên tĩnh"], ["Mặt đường lớn", 66, "ồn, bụi"]]}
 },
 facesNote: "Hướng, view theo tin rao và bản đồ khu (chưa có mặt bằng từng tòa có số căn); xem thực tế căn.",
 floors: {
  "Tầng thấp (dưới tầng 8)": [70, "gần sân vườn, tiện đi lại nhưng nhìn gần, ồn hơn"],
  "Tầng trung (8–20)": [84, "view thoáng, giá vừa"],
  "Tầng cao (trên tầng 20)": [86, "nhìn xa, mát; chờ thang máy lâu hơn giờ cao điểm"]
 },
 phap: [88, "Đã bàn giao; Sapphire, Zenpark, Pavilion phần lớn đã có sổ hồng, mua lại bằng công chứng sang tên. Cụm Metropolitan một số căn chưa có sổ: mua bằng chuyển nhượng HĐMB có xác nhận CĐT.",
  [["Hình thức", "sang tên sổ hoặc chuyển nhượng HĐMB"], ["Chủ đầu tư", "Vinhomes"]]],
 gate: "Pháp lý: mua lại căn đã bàn giao; kiểm tra sổ hoặc HĐMB của bên bán",
 phapBadge: "Pháp lý: căn đã bàn giao, mua lại",
 cdt: [90, "Vinhomes (Vingroup): đã bàn giao toàn bộ Ocean Park 1 và vận hành nhiều năm.",
  [["Đã bàn giao", "toàn bộ đại đô thị"]]],
 xd: [72, "Chuẩn bàn giao Vinhomes cơ bản; tòa đã ở nhiều năm (Sapphire từ 2020) có hao mòn thang máy, hành lang. Xem căn thực tế.",
  [["Bàn giao", "chuẩn Vinhomes cơ bản"]]],
 vitri: [70, "Trong đại đô thị Ocean Park 1, cạnh cao tốc Hà Nội – Hải Phòng. Tới Hồ Gươm khoảng 15 km, khoảng 33–35 phút lái xe (Google Maps 12/2026).",
  [["Tới Hồ Gươm", "khoảng 15 km, 35 phút"]]],
 center: {v: "Hồ Gươm khoảng 35 phút", s: "khoảng 15 km lái xe; giờ cao điểm lâu hơn"},
 infra: [
  ["Cầu", "Cầu Ngọc Hồi (Vành đai 3,5) nối Thanh Trì – Gia Lâm", 6, "build:2027", "khoảng 25,5% (10/2026), mục tiêu 7/2027"],
  ["Cầu", "Cầu Trần Hưng Đạo (Hoàn Kiếm – Long Biên)", 10, "build:2027", "đang thi công"],
  ["Cầu", "Cầu Vĩnh Tuy 2", 6, "run", "thông xe 2023"],
  ["Cao tốc", "Cao tốc Hà Nội – Hải Phòng", 1, "run", "đang khai thác"],
  ["Đại học", "Đại học VinUni, Học viện Nông nghiệp Việt Nam", 1, "run", "đang hoạt động"],
  ["Thương mại", "Vincom Mega Mall Ocean Park, Vinmec, Grand World", 1.5, "run", "trong khu"],
  ["Trường học", "Vinschool và trường học trong khu", 0.5, "run", "trong khu"],
  ["Khu công nghiệp", "Các KCN Phố Nối, Như Quỳnh (Hưng Yên)", 15, "run", "nguồn người thuê là chuyên gia, kỹ sư"]
 ],
 ngoai: [86, "Đại đô thị đã vận hành đủ: Vincom Mega Mall, Vinmec, Vinschool, VinUni, hồ trung tâm, biển hồ nước mặn, Grand World."],
 qh: [72, "Hạ tầng lớn quanh khu đã chạy (cao tốc Hà Nội – Hải Phòng, cầu Vĩnh Tuy 2). Sắp tới: cầu Ngọc Hồi, cầu Trần Hưng Đạo (dự kiến 2027)."],
 noi: [74, "Tiện ích dùng chung toàn đại đô thị (hồ, công viên, bể bơi, sân thể thao); tiện ích riêng từng tòa ít hơn hai dự án Masteri."],
 cd: [80, "Cư dân đông: gia đình trẻ phía Đông, người từ nội đô chuyển sang, sinh viên, giảng viên VinUni, chuyên gia KCN Hưng Yên."],
 lapnay: [88, "Đã bàn giao, cư dân ở thực đông từ 2020; mua xong ở ngay hoặc cho thuê ngay."],
 laptl: [84, "Đã đông dân. Nguồn căn cho thuê rất lớn nên phải cạnh tranh giá thuê."],
 cpshFee: [12000, 16500],
 cpsh: [70, "Phí quản lý Vinhomes khoảng 12.000–16.500 đ/m²/tháng tùy phân khu; thêm gửi xe, nội thất, sửa chữa."],
 cpshNote: "Phí quản lý theo mức thường gặp trong tin rao, hỏi ban quản lý từng tòa.",
 gia: [72, "Giá rao bán lại 12/2026 khoảng 45–80 triệu/m²: Sapphire thấp nhất (45–54), Zenpark, Zurich cao nhất (55–80). Ngang mặt bằng căn hộ bán lại Hà Nội."],
 giaBig: "Căn lớn (3PN): ít căn hơn, ít tin cắt lỗ hơn dòng nhỏ.",
 tk: [82, "Đông người mua lại và người thuê, nhưng nguồn tin rao rất lớn (khoảng 863 tin bán): bán lại phải cạnh tranh giá, nhất là dòng nhỏ ở Sapphire 2, Paris."],
 who: {
  small: "Người mua lại dòng nhỏ (Studio, 1PN+): nhà đầu tư cho thuê (sinh viên VinUni, chuyên gia KCN Hưng Yên), người trẻ mua căn đầu tiên.",
  mid: "Người mua lại 2PN: gia đình trẻ phía Đông, người từ nội đô chuyển sang.",
  big: "Người mua lại 2PN+, 3PN: gia đình có con, nhiều thế hệ, mua để ở lâu dài."
 },
 whoLive: {
  small: "Người mua lại dòng nhỏ (Studio, 1PN+): người trẻ, người độc thân làm ở phía Đông Hà Nội.",
  mid: "Người mua lại 2PN: gia đình trẻ, người từ nội đô chuyển sang.",
  big: "Người mua lại 2PN+, 3PN: gia đình có con, nhiều thế hệ."
 },
 khanTxt: [42, "Hàng chục tòa Vinhomes cùng khu, khoảng 863 tin rao bán căn hộ: nguồn cung thay thế rất lớn."],
 bigHold: [5, "Căn lớn (2PN+ góc, 3PN) giữ giá tốt hơn: đa phần người mua để ở nên ít người bán cắt lỗ."],
 nice2: "2PN góc, view hồ hoặc công viên, tầng trung; tránh căn nhìn thẳng tòa đối diện",
 chuky: [68, "Thị trường 12/2026: lãi vay thả nổi khoảng 13–16%/năm, nhiều chủ dòng nhỏ đang bán cắt lỗ: có lợi cho người mua có tiền sẵn."],
 vonNote: "Mua lại căn đã bàn giao: không có chính sách vay của CĐT; ngân hàng thường cho vay tới khoảng 70%, thế chấp chính căn hộ.",
 tang: [58, "Nhìn 3–5 năm tới: dự án đã hình thành, tăng chủ yếu theo hạ tầng phía Đông (cầu Ngọc Hồi, cầu Trần Hưng Đạo 2027). Nguồn cung lớn nên khó tăng mạnh.",
  [["Cầu Ngọc Hồi", "mục tiêu 7/2027"]]],
 rr: [84, "Đã bàn giao, vận hành nhiều năm: rủi ro tiến độ không còn. Rủi ro chính: giấy tờ của bên bán (sổ, HĐMB, khoản vay), tòa cũ hao mòn."],
 rrRate: "Khoản vay ngân hàng tự thu xếp: lãi ưu đãi cố định khoảng 5,8–10%/năm trong 12–36 tháng đầu (thị trường 12/2026), sau đó thả nổi khoảng 13–16%/năm.",
 giugia: [68, "Đông dân, thanh khoản tốt nên giữ giá ổn; nhưng nguồn cung lớn và nhiều tin cắt lỗ dòng nhỏ: khó tăng nhanh."],
 buy: [
  ["ok", "Studio, 1BR+ ở Sapphire 1 khoảng 1,44–2,3 tỷ: điểm vào thấp, nhiều tin cho thuê (5,5–7 triệu)."],
  ["ok", "2BR+ ở Zenpark khoảng 3,78–4,75 tỷ: 6 tin cho thuê 10–12,5 triệu, ở thực tốt."],
  ["ok", "3BR ở Zurich khoảng 5,7–6,9 tỷ: căn lớn, giá thuê 14–19 triệu."],
  ["warn", "2BR thường: nhiều căn, có tin cắt lỗ; chỉ chọn căn góc, view đẹp và trả giá."],
  ["warn", "Studio The Paris: 6/20 tin cắt lỗ, chưa đủ tin cho thuê."]
 ],
 risk: [
  "Mua lại: kiểm tra sổ hoặc HĐMB của bên bán, khoản vay đang có, phí quản lý còn nợ.",
  {cash: "Trả thẳng cho bên bán: chỉ thanh toán phần lớn khi công chứng sang tên (căn có sổ) hoặc có xác nhận chuyển nhượng của CĐT.", loan: "Không có lãi 0% của CĐT: bạn chịu lãi ngân hàng ngay từ khi giải ngân; giá định giá của ngân hàng có thể thấp hơn giá mua."},
  "Giá rao lệch nhiều giữa các phân khu: so ít nhất 3–5 căn cùng loại, cùng phân khu.",
  "Xem căn thực tế: tòa ở lâu năm có hao mòn; hỏi lịch bảo trì thang máy."
 ],
 pick: "Cho thuê: Studio, 1PN+ ở Sapphire 1 hoặc Zenpark (nhiều người thuê, giá thuê ổn). Để ở: 2PN+ góc ở Zenpark, Pavilion hoặc 3PN ở Zurich. Tránh căn nhìn thẳng tòa đối diện.",
 src: [
  ["Batdongsan – The Sapphire 1 (xem 22/12/2026)", "https://batdongsan.com.vn/ban-can-ho-chung-cu-the-sapphire-1-vinhomes-ocean-park"],
  ["Batdongsan – The Sapphire 2", "https://batdongsan.com.vn/ban-can-ho-chung-cu-the-sapphire-2-vinhomes-ocean-park"],
  ["Batdongsan – The Zenpark", "https://batdongsan.com.vn/ban-can-ho-chung-cu-the-zenpark"],
  ["Batdongsan – The Pavilion", "https://batdongsan.com.vn/ban-can-ho-chung-cu-the-pavilion-vinhomes-ocean-park"],
  ["Batdongsan – The Zurich", "https://batdongsan.com.vn/ban-can-ho-chung-cu-the-zurich-vinhomes-ocean-park"],
  ["Batdongsan – The Beverly", "https://batdongsan.com.vn/ban-can-ho-chung-cu-the-beverly-vinhomes-ocean-park"],
  ["Batdongsan – The London", "https://batdongsan.com.vn/ban-can-ho-chung-cu-the-london-vinhomes-ocean-park"],
  ["Batdongsan – The Paris", "https://batdongsan.com.vn/ban-can-ho-chung-cu-the-paris-vinhomes-ocean-park"]
 ]
};
})();
