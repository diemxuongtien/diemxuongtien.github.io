/* Hồ sơ riêng Masteri Lakeside (id "mls", Vinhomes Ocean Park 1), cập nhật 31/12/2026.
   Chưa bàn giao: tòa L1 The Liberty theo tin rao dự kiến nhận nhà cuối 2026 (một tin ghi tháng 10/2026), L2, L3 chưa có mốc.
   Mua bằng chuyển nhượng HĐMB từ người mua đợt trước (trang không có bảng hàng CĐT cho dự án này; Salepro 12/2026 không phân phối).
   - Quy mô, tiện ích, mật độ: trang chính thức masterisehomes.com/masteri-lakeside; tổng căn 2.461 theo tổng hợp báo chí (chưa có trên trang CĐT).
   - Giá: tin rao chuyển nhượng Batdongsan (xem 31/12/2026, 38 tin không trùng). Nhiều tin ghi giá gốc HĐMB, dùng để tính mức cắt lỗ.
   - Diện tích: theo tin rao (CĐT chưa công bố bảng diện tích trên trang).
   - Giá thuê: dự án chưa bàn giao, chưa có tin cho thuê; dùng giá rao thuê đúng loại căn ở Masteri Waterfront cùng khu (dự án so sánh).
   Số liệu chưa xác thực ghi "khoảng" hoặc "cần xác nhận". Giá là giá rao, không phải giá giao dịch.
   File này sửa mục "mls" có sẵn trong projects-2.js (không thêm dự án mới). */
(function(){
const D = window.DXT_DATA, DEEP = window.DXT_DEEP;
const P = D&&D.projects&&D.projects.find(p=>p.id==="mls");
if(!P) return;

Object.assign(P,{
 parent:"op1", conf:"Trung bình",
 alias:["masteri lakeside","lakeside","masteri the lakeside","masterise lakeside","the liberty","the harmony","the majesty","masteri l1","masteri l2","masteri l3"],
 s:{gia:[60,"Giá rao chuyển nhượng 12/2026 khoảng 63–80 tr/m², thấp hơn giá HĐMB gốc khoảng 8–17% (nhiều tin cắt lỗ 100–900 triệu). Vẫn cao hơn Masteri Waterfront đã bàn giao cùng khu (khoảng 60–68 tr/m²).",[["Giá rao chuyển nhượng","khoảng 63–80 tr/m²"],["Giá HĐMB gốc (theo tin rao)","khoảng 78–89 tr/m²"],["2PN (giá rao)","khoảng 4,2–4,65 tỷ"]]],
    khan:[58,"2.461 căn, 3 tòa 34–38 tầng, cạnh Masteri Waterfront (3.837 căn) cùng thương hiệu: nguồn cung cùng loại trong khu lớn.",[["Quy mô","khoảng 2.461 căn, 3 tòa"],["Tin rao bán","khoảng 40 tin"]]],
    tk:[54,"Chưa bàn giao, bán lại bằng chuyển nhượng HĐMB; nhiều tin cắt lỗ cạnh tranh trực tiếp.",[["Tin rao bán","khoảng 40 tin"],["Tin cắt lỗ","khoảng 25/40 tin"]]],
    tang:[62,"Có cửa mua dưới giá HĐMB. Dư địa tăng theo bàn giao, cầu Ngọc Hồi, cầu Trần Hưng Đạo (2027).",[["Giá rao so với HĐMB","thấp hơn khoảng 8–17%"]]],
    sp:[70,"1PN+, 2PN tổng tiền khoảng 3–4,7 tỷ, vừa túi số đông.",[["1PN+","khoảng 3–3,5 tỷ"],["2PN","khoảng 4,2–4,7 tỷ"]]],
    phap:[78,"Mua chuyển nhượng HĐMB, CĐT xác nhận; L1 dự kiến nhận nhà cuối 2026.",[["Hình thức","chuyển nhượng HĐMB"],["Bàn giao L1","dự kiến cuối 2026 (tin rao)"]]],
    dong:[44,"Chưa có tiền thuê tới khi bàn giao. Lợi suất dự kiến khoảng 2,5–3,3%/năm theo giá thuê Masteri Waterfront.",[["Lãi vay thả nổi","khoảng 13–16%/năm"]]]},
 big:"CÂN NHẮC, chọn đúng căn: có cửa mua dưới giá HĐMB, hợp người ở thực sắp nhận nhà; dòng nhỏ và 2PN thường nhiều tin cắt lỗ.",
 text:"Căn hộ Masteri mới trong Ocean Park 1, 48 tiện ích nội khu, tòa L1 sắp bàn giao. Thị trường chuyển nhượng đang yếu: nhiều chủ bán dưới giá HĐMB 100–900 triệu, nên người mua có cửa trả giá, nhưng giá bán lại ngắn hạn chưa ổn định.",
 fit:{"Đầu tư tăng giá":"Mua dưới giá HĐMB là có biên nếu giá hồi về giá gốc; cần giữ qua bàn giao và hạ tầng 2027, không hợp lướt sóng.","Mua cho thuê":"Chỉ có tiền thuê sau bàn giao; cạnh tranh nguồn cho thuê với Masteri Waterfront và Vinhomes OP1.","Mua để ở":"Hợp nếu cần nhà khoảng 2027: căn mới, tiện ích nội khu nhiều, giá chuyển nhượng mềm hơn giá gốc."},
 buy:[["ok","2PN+ góc, view hồ Ngọc Trai."],["ok","3PN: ít căn, chủ đa phần ở thực."],["warn","Studio, 1PN+, 2PN thường: nhiều tin cắt lỗ, nhiều người mua đầu tư."]],
 risk:["Mua chuyển nhượng HĐMB: kiểm tra HĐMB gốc, số tiền bên bán đã đóng, khoản vay đang có, xác nhận của CĐT.","Nhiều tin cắt lỗ: giá bán lại ngắn hạn chưa ổn định.","Mốc bàn giao từng tòa chưa có văn bản CĐT."],
 comp:[["Masteri Waterfront","Chung cư bán lại","60–68 tr/m²","thap","Cùng thương hiệu, đã bàn giao, cư dân đông.","Gia Lâm, Hà Nội"],
  ["Vinhomes Ocean Park 1","Chung cư bán lại","47–73 tr/m²","thap","Cùng khu, chuẩn bàn giao Vinhomes, giá mềm hơn.","Gia Lâm, Hà Nội"]],
 src:[["Masterise Homes – trang chính thức Masteri Lakeside","https://masterisehomes.com/masteri-lakeside/"],["Batdongsan – bán căn hộ Masteri Lakeside","https://batdongsan.com.vn/ban-can-ho-chung-cu-masteri-lakeside"],["Batdongsan – cho thuê căn hộ Masteri Waterfront (giá thuê so sánh)","https://batdongsan.com.vn/cho-thue-can-ho-chung-cu-masteri-waterfront"]],
 u:{sale:40,rentN:0,units:{"Studio":{p:[1.9,2.3],r:[7,8],k:"warn"},"1PN":{p:[3,3.5],r:[7.5,9.5],k:"warn"},"2PN":{p:[4.2,5.55],r:[10,14],k:"ok"},"3PN":{p:[5.8,7.2],r:[15,22],k:"ok"}}}
});

window.DXT_PROFILE = window.DXT_PROFILE || {};
window.DXT_PROFILE.mls = {
 kinds: ["hi"],
 updated: "31/12/2026",
 short: "MLS",
 handed: false,
 handover: "cuối 2026 – đầu 2027 (L1)",
 handoverShort: "L1 mốc quý IV/2026, chưa có tin bàn giao chính thức; L2, L3 chưa có mốc",
 handoverNote: "Chưa có văn bản CĐT về mốc bàn giao. Tin rao 12/2026 ghi tòa L1 (The Liberty) chuẩn bị bàn giao, các trang bán hàng ghi quý IV/2026, một trang ghi 2027. Tới 24/12/2026 chưa có thông tin bàn giao chính thức, có thể sang quý I/2027. Tháng 9/2025 tòa L1 mới thi công tới tầng 16. L2, L3 chưa có mốc.",
 priceDate: "12/2026",
 priceLbl: "tin rao chuyển nhượng Batdongsan 12/2026",
 payNames: {cn: "giá chuyển nhượng"},
 baseKey: "cn",
 cashKey: "cn",
 resale: "Giá chuyển nhượng là giá trọn gói trả cho bên bán (đã gồm phần bên bán đóng CĐT, trừ phần bên bán chịu lỗ); nếu bên bán chưa đóng đủ HĐMB thì phần còn lại bạn đóng tiếp cho CĐT theo tiến độ. Nhiều tin ghi giá gốc HĐMB: hỏi xem HĐMB gốc để biết mức giảm thật.",
 buyWord: "Mua chuyển nhượng",
 priceWord: "giá rao chuyển nhượng",
 altTxt: "Masteri Waterfront đã bàn giao cùng khu",
 pay: {
  plans: {
   tts: {name: "Mua chuyển nhượng, trả thẳng", price: "cn", note: "Trả cho bên bán theo thỏa thuận: đặt cọc khi ký thỏa thuận, phần còn lại khi ký văn bản chuyển nhượng HĐMB có xác nhận của CĐT (thường khoảng 1 tháng).",
    steps: [[0.10, "Đặt cọc khi ký thỏa thuận chuyển nhượng với bên bán: khoảng 10%"], [0.90, "Ký văn bản chuyển nhượng HĐMB, CĐT xác nhận: phần còn lại (khoảng 1 tháng sau cọc). Khi nhận bàn giao đóng kinh phí bảo trì 2%."]]},
   v70: {name: "Mua chuyển nhượng, vay ngân hàng 70% (tự thu xếp)", price: "cn", loan: 0.7, note: "Gói hỗ trợ lãi của CĐT gắn với HĐMB bên bán, chỉ chuyển sang bạn nếu CĐT và ngân hàng đồng ý. Có tin ghi bên bán đang vay 50%, ân hạn: hỏi rõ có nhận chuyển khoản vay không.",
    steps: [[0.10, "Đặt cọc khi ký thỏa thuận chuyển nhượng: bạn đóng 10%"], [0.20, "Ký văn bản chuyển nhượng HĐMB: bạn đóng thêm 20%"], [0.70, "Cùng lúc: ngân hàng giải ngân 70% (thế chấp HĐMB nhận chuyển nhượng)", 1]]}
  },
  steps: [[0.10, "Đặt cọc: khoảng 10%"], [0.90, "Ký văn bản chuyển nhượng HĐMB: phần còn lại"]],
  perks: ["Ưu đãi gốc (hỗ trợ lãi, phí quản lý, quà) đi theo HĐMB của bên bán: hỏi rõ phần nào còn được hưởng"],
  /* ký khoảng 01/2027; L1 nhận nhà khoảng tháng 3 sau khi ký (giả định); vay ngân hàng giải ngân tháng 1, lãi ưu đãi 8,5% 24 tháng */
  mo: {tts: [0, 1], v70: [0, 1, 1]},
  hand: 3,
  free: {v70: 1},
  cap: 0.085,
  self: [9, 12], after: 10, yrs: 25,
  selfName: "Mua chuyển nhượng, tự vay ngân hàng phần còn thiếu",
  selfTxt: "Bạn tự vay ngân hàng phần còn thiếu, ngân hàng giải ngân khi ký chuyển nhượng HĐMB. Hỏi trước ngân hàng có nhận thế chấp HĐMB nhận chuyển nhượng không; bên bán đang vay thì phải tất toán hoặc chuyển khoản vay trước khi ký.",
  ttsNeed: "đủ tiền trong khoảng 1 tháng",
  ttsCK: "giá trọn gói, không có chiết khấu của CĐT",
  noCK: true,
  cashName: "mua chuyển nhượng trả thẳng",
  maxTxt: "theo mức ngân hàng thường cho vay",
  ttsDays: "Khoảng 1 tháng",
  foot: "Giá căn là giá rao chuyển nhượng (Batdongsan 12/2026), chưa phải giá giao dịch; nhiều tin cắt lỗ nên trả giá thấp hơn. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân. Nhận nhà tính tạm khoảng tháng {H} sau khi ký (tòa L1, theo tin rao).",
  src: "Tin rao chuyển nhượng Masteri Lakeside trên Batdongsan 12/2026 (giá rao); lãi ưu đãi thị trường 12/2026 theo Dân Việt"
 },
 fin: {loan: 0.7, years: 25, rates: [8.5, 10, 13], zeroTxt: "không có lãi 0% của CĐT (gói hỗ trợ đi theo HĐMB bên bán)", note: "Mua chuyển nhượng Masteri Lakeside: ngân hàng có thể cho vay tới khoảng 70% giá trị, thế chấp HĐMB nhận chuyển nhượng; sau khi nhận nhà, có sổ thì thế chấp sổ."},
 nearbyArea: "căn hộ trong Vinhomes Ocean Park 1, cách Masteri Lakeside dưới 1,5 km",
 nearby: [
  {n: "Masteri Waterfront", at: "Vinhomes Ocean Park 1, Gia Lâm", km: 1, st: "Đã bàn giao 2023–2024", m: [60, 68], p2: [3.3, 4.5], r2: [10, 13], tip: "Cùng thương hiệu, đã có cư dân, giá rao thấp hơn."},
  {n: "Vinhomes Ocean Park 1 (các tòa Vinhomes)", at: "Gia Lâm, Hà Nội", km: 1, st: "Đã bàn giao từ 2020", m: [47, 73], p2: [2.6, 4.7], r2: [7, 14], tip: "Cùng đại đô thị, chuẩn bàn giao Vinhomes, giá mềm hơn."}
 ],
 nearbyNote: "Giá là giá rao trên Batdongsan (12/2026), đơn giá theo diện tích ghi trên tin rao.",
 nbRead: "Đơn giá rao chuyển nhượng Masteri Lakeside so với mặt bằng rao bán quanh khu (bình quân khoảng {avg} tr/m²): từ {lo} tới {hi}. Cao hơn căn đã bàn giao cùng khu vì căn mới, nhưng đang bị cắt lỗ so với giá HĐMB.",
 zone: "Masteri Lakeside có 3 tòa 34–38 tầng, khoảng 2.461 căn: L1 The Liberty (34 tầng, tòa đầu tiên), L2 The Harmony, L3 The Majesty. Mua bằng chuyển nhượng HĐMB",
 pm: [63, 80],
 pmCmp: [63, 80],
 pmNote: "đơn giá rao chuyển nhượng Masteri Lakeside khoảng 63–80 triệu/m² (Batdongsan 12/2026), tùy tòa, tầng, căn góc",
 pmTxt: "khoảng 63–80 tr/m²",
 giaMets: [["Masteri Lakeside chuyển nhượng (rao)", "khoảng 63–80 tr/m², nhiều tin cắt lỗ"], ["Giá HĐMB gốc (theo tin rao)", "khoảng 78–89 tr/m²"], ["Masteri Waterfront bán lại", "khoảng 60–68 tr/m²"], ["Vinhomes OP1 bán lại", "khoảng 47–73 tr/m²"]],
 /* L1 sắp bàn giao; L2, L3 gộp vì tin rao ít, chưa có mốc bàn giao */
 towers: {
  L1: {name: "Tòa L1 The Liberty", per: 0, short: "34 tầng, tòa đầu tiên, dự kiến nhận nhà cuối 2026",
   info: "34 tầng, tòa đầu tiên của dự án (tin rao còn ghi mã Z34). Tháng 9/2025 thi công tới tầng 16; tin rao 12/2026 ghi chuẩn bị bàn giao. Tầng 1 và tầng 20 có tiện ích trong nhà (gym, yoga, thư viện, coworking, vườn thiên văn).",
   nice2: "2PN góc hướng Đông Bắc – Đông Nam, tầng trung trở lên",
   units: {
    "Studio": {a: [25, 30], k: "warn", g: {cn: [1.9, 2.2]}, cut: 3, note: "4 tin rao có giá 12/2026: studio 25–27 m² khoảng 1,9–2,2 tỷ, 3 tin cắt lỗ; một tin giá gốc 2,22 tỷ nay bán 1,9 tỷ (lỗ khoảng 300 triệu). Tin tòa Z34 (L1) 27 m² rao 2,2 tỷ, tầng cao, chuẩn bị bàn giao."},
    "1BR+": {a: [45, 47], k: "warn", g: {cn: [3, 3.5]}, cut: 3, note: "Tin rao 12/2026 (cả dự án): 7 tin 1PN+ 41–48 m², phần lớn khoảng 3–3,5 tỷ; 3 tin 47 m² 3 tỷ ghi lỗ khoảng 480–500 triệu (1 tin ghi tòa L1, có thể là cùng một căn); tin giảm 300 triệu đã gỡ."},
    "2BR": {a: [62, 66], k: "warn", g: {cn: [4.2, 4.68]}, cut: 3, note: "Tin rao 12/2026 (cả dự án): 23 tin 2PN 62–66 m² khoảng 4,2–4,7 tỷ, 15 tin cắt lỗ (3 tin 66 m² 4,3–4,4 tỷ không ghi tòa). Căn góc L1 66 m² giá gốc 5,235 tỷ rao 4,35 tỷ (lỗ khoảng 900 triệu); nhiều tin khác ghi lỗ 400–700 triệu."},
    "2BR+": {a: [66, 69], k: "ok", g: {cn: [4.9, 5.55]}, cut: 1, note: "Tin rao 12/2026 (cả dự án): 2PN+, 2PN góc 66–69 m² khoảng 4,9–5,5 tỷ; tin 67 m² 4,9 tỷ ghi cắt lỗ (đợt trước ghi tòa L1) gỡ 28/12, đăng lại 31/12."},
    "3BR": {a: [86, 90], k: "ok", g: {cn: [5.8, 7.2]}, note: "Tin rao (cả dự án, ít tin): 3PN 86–90 m² khoảng 5,8–7,2 tỷ (69–83 tr/m²); ngày 31/12 chỉ có 1 tin 82,3 m² 5,4 tỷ (66 tr/m²), giữ giá cũ. Ít tin, cần thêm căn để so."},
    "Penthouse": {a: null, k: "warn", t: "Penthouse", kh: [86, "Penthouse chỉ ở tầng trên cùng, rất ít căn; chưa có tin chuyển nhượng, chưa có giá. Rất hiếm, nhưng tệp mua rất hẹp.", "rất ít căn, 0 tin rao"], note: "Trang CĐT có liệt kê Penthouse; chưa có diện tích, giá, tin chuyển nhượng."}
   },
   faces: [
    ["Mặt hồ Ngọc Trai", 88, "Theo tin rao: view hồ, thoáng, giá rao cao hơn."],
    ["Góc Đông Bắc – Đông Nam", 86, "Hai hướng mát, căn góc."],
    ["Mặt trường học, nội khu", 74, "Theo tin rao: view trường học, thoáng nhưng ồn giờ đưa đón."],
    ["Mặt đường Lý Thánh Tông", 66, "Đường lớn: thoáng nhưng ồn, bụi."]
   ]},
  LH: {name: "Tòa L2, L3 (The Harmony, The Majesty)", per: 0, short: "34–38 tầng, chưa có mốc bàn giao",
   info: "2 tòa còn lại, cao tới 38 tầng (tin rao có mã U38a). Chưa có mốc bàn giao; hỏi CĐT tiến độ từng tòa trước khi mua.",
   nice2: "2PN góc view hồ Ngọc Trai (L2), tầng trung trở lên",
   units: {
    "Studio": {a: [25, 30], k: "warn", g: {cn: [1.9, 2.2]}, note: "Tin rao 12/2026 (cả dự án): studio khoảng 1,9–2,2 tỷ."},
    "1BR+": {a: [45, 47], k: "warn", g: {cn: [3, 3.5]}, cut: 1, note: "Tin rao 12/2026 (cả dự án): 1PN+ phần lớn khoảng 3–3,5 tỷ (7 tin); 1 tin tòa L2 44 m² 3,08 tỷ ghi cắt lỗ 400 triệu."},
    "2BR": {a: [62, 66], k: "warn", g: {cn: [4.2, 4.68]}, cut: 3, note: "Tin rao 12/2026: L3 căn góc 62 m² khoảng 4,25 tỷ; L3 65 m² rao 4,43 tỷ ghi lỗ 700 triệu; tòa U38a 63 m² 4,25 tỷ ghi cắt lỗ sâu; L3 66 m² 4,9 tỷ ghi lỗ 700 triệu."},
    "2BR+": {a: [66, 69], k: "ok", g: {cn: [4.9, 5.55]}, cut: 1, note: "Tin rao 12/2026: L2 căn góc 69 m² view hồ Ngọc Trai khoảng 5,53 tỷ, ghi lỗ 400 triệu."},
    "3BR": {a: [86, 90], k: "ok", g: {cn: [5.8, 7.2]}, note: "Tin rao (cả dự án, ít tin): 3PN 86–90 m² khoảng 5,8–7,2 tỷ; ngày 31/12 chỉ có 1 tin 82,3 m² 5,4 tỷ (66 tr/m²), giữ giá cũ."}
   },
   faces: [
    ["Mặt hồ Ngọc Trai", 88, "Theo tin rao L2: view hồ đẹp."],
    ["Góc Đông Bắc – Đông Nam", 86, "Hai hướng mát, căn góc."],
    ["Mặt trường học, nội khu", 74, "Thoáng nhưng ồn giờ đưa đón."],
    ["Mặt đường Lý Thánh Tông", 66, "Đường lớn: thoáng nhưng ồn, bụi."]
   ]}
 },
 facesNote: "Hướng, view theo tin rao (chưa có mặt bằng tầng chính thức có số căn); xem bản vẽ trong HĐMB và hỏi CĐT.",
 floors: {
  "Tầng thấp (dưới tầng 8)": [72, "gần sân vườn, tiện đi lại nhưng nhìn gần, ồn hơn"],
  "Tầng trung (8–20)": [84, "view thoáng, giá vừa; tầng 20 là tầng tiện ích"],
  "Tầng cao (trên tầng 20)": [88, "nhìn xa ra hồ và khu đô thị"]
 },
 phap: [78, "Mua bằng chuyển nhượng HĐMB (bên bán đã ký HĐMB với CĐT, CĐT xác nhận chuyển nhượng). Chủ đầu tư ghi trên trang dự án: Công ty TNHH Đầu tư Kinh doanh và Phát triển Thương mại Việt An; Masterise phát triển. Chưa bàn giao, chưa có sổ.",
  [["Hình thức", "chuyển nhượng HĐMB"], ["Chủ đầu tư", "Công ty TNHH Việt An (Masterise)"]]],
 gate: "Pháp lý: nhận chuyển nhượng HĐMB; kiểm tra HĐMB gốc, khoản vay của bên bán và xác nhận của CĐT",
 phapBadge: "Pháp lý: chuyển nhượng HĐMB",
 cdt: [90, "Masterise Homes phát triển; đã bàn giao Masteri Waterfront cạnh bên (2023–2024) đúng chuẩn Masteri Collection.",
  [["Dự án Masterise cùng khu", "Masteri Waterfront đã bàn giao"]]],
 xd: [80, "Chuẩn bàn giao Masteri Collection theo trang CĐT; chưa công bố đơn vị thiết kế, nhà thầu trên trang. Xem căn mẫu, danh mục bàn giao trong HĐMB.",
  [["Chuẩn bàn giao", "Masteri Collection"]]],
 vitri: [72, "Giao lộ Lý Thánh Tông và Đại Tây Dương trong Ocean Park 1, gần hồ Ngọc Trai. Tới Hồ Gươm khoảng 15 km, khoảng 35 phút lái xe (cùng khu Masteri Waterfront, Google Maps 12/2026).",
  [["Tới Hồ Gươm", "khoảng 15 km, 35 phút"], ["Vị trí", "Lý Thánh Tông x Đại Tây Dương"]]],
 center: {v: "Hồ Gươm khoảng 35 phút", s: "khoảng 15 km lái xe; giờ cao điểm lâu hơn"},
 infra: [
  ["Cầu", "Cầu Ngọc Hồi (Vành đai 3,5) nối Thanh Trì – Gia Lâm", 6, "build:2027", "khoảng 25,5% (10/2026), mục tiêu 7/2027"],
  ["Cầu", "Cầu Trần Hưng Đạo (Hoàn Kiếm – Long Biên)", 10, "build:2027", "đang thi công"],
  ["Cầu", "Cầu Vĩnh Tuy 2", 6, "run", "thông xe 2023"],
  ["Cao tốc", "Cao tốc Hà Nội – Hải Phòng", 1, "run", "đang khai thác"],
  ["Đại học", "Đại học VinUni, Học viện Nông nghiệp Việt Nam", 1, "run", "đang hoạt động"],
  ["Thương mại", "Vincom Mega Mall Ocean Park, bệnh viện Vinmec", 1.5, "run", "trong khu"],
  ["Trường học", "Trường Vinschool và trường học trong khu", 0.5, "run", "trong khu"],
  ["Khu công nghiệp", "Các KCN Phố Nối, Như Quỳnh (Hưng Yên)", 15, "run", "nguồn người thuê là chuyên gia, kỹ sư"]
 ],
 ngoai: [84, "Đại đô thị Ocean Park 1 đã vận hành đủ: Vincom Mega Mall, Vinmec, Vinschool, VinUni, hồ trung tâm, phố thương mại trong bán kính 1–2 km."],
 qh: [74, "Hạ tầng lớn quanh khu đã chạy (cao tốc Hà Nội – Hải Phòng, cầu Vĩnh Tuy 2). Sắp tới: cầu Ngọc Hồi, cầu Trần Hưng Đạo (dự kiến 2027)."],
 noi: [86, "48 tiện ích theo trang CĐT: 27 tiện ích ngoài trời (bể bơi chuẩn thi đấu, bể spa, sân pickleball, bóng rổ, leo núi, BBQ, sân chơi thú cưng), 7 tiện ích tầng 1 (gym, yoga, thư viện, Business Lounge), 14 tiện ích tầng 20 (vườn thiên văn, coworking, chiếu phim ngoài trời). Mật độ xây dựng khoảng 32%.",
  [["Tiện ích riêng", "48 tiện ích (CĐT)"], ["Mật độ xây dựng", "khoảng 32%"]]],
 cd: [78, "Người sẽ ở: gia đình trẻ phía Đông, người từ nội đô chuyển sang, giảng viên, chuyên gia làm ở VinUni và các KCN Hưng Yên. Tổng tiền khoảng 1,9–7,2 tỷ nên cộng đồng thu nhập khá; chưa có cư dân."],
 lapnay: [52, "Chưa bàn giao: L1 mốc quý IV/2026, có thể sang quý I/2027, L2, L3 chưa có mốc; chưa ở hay cho thuê được ngay."],
 laptl: [74, "Ocean Park 1 đã đông dân, Masteri Waterfront bên cạnh đã có cư dân: khi bàn giao, Lakeside lấp đầy nhanh hơn dự án ở khu mới. Cạnh tranh nguồn người ở và người thuê với Waterfront."],
 cpshFee: [19000, 21000],
 cpsh: [62, "Phí quản lý dự kiến tương tự Masteri Waterfront: phí Masteri cộng phí tiện ích Vinhomes. Thêm gửi xe, bảo trì 2% khi nhận nhà, nội thất."],
 cpshNote: "Phí quản lý ước khoảng 19.000–21.000 đ/m²/tháng theo mức Masteri Waterfront cùng khu (chưa có biểu phí chính thức Lakeside).",
 gia: [60, "Giá rao chuyển nhượng 12/2026 khoảng 63–80 triệu/m², thấp hơn giá HĐMB gốc khoảng 8–17% nhưng vẫn cao hơn Masteri Waterfront đã bàn giao cùng khu (khoảng 60–68). Trả giá được vì nhiều chủ đang cắt lỗ."],
 giaBig: "Dòng căn lớn (3PN): ít căn, ít tin cắt lỗ hơn dòng nhỏ.",
 tk: [52, "Trước bàn giao chỉ bán lại được bằng chuyển nhượng HĐMB (có thủ tục, phí). Khoảng 40 tin rao bán 12/2026, khoảng 25 tin ghi cắt lỗ so với HĐMB: bán lại ngắn hạn phải cạnh tranh giá. Sau bàn giao còn cạnh tranh với Masteri Waterfront cùng khu."],
 who: {
  small: "Người mua lại dòng nhỏ (Studio, 1PN+): nhà đầu tư cho thuê (sinh viên VinUni, chuyên gia KCN Hưng Yên), người trẻ mua căn đầu tiên.",
  mid: "Người mua lại 1PN+, 2PN: gia đình trẻ phía Đông Hà Nội, người từ nội đô chuyển sang cần không gian xanh.",
  big: "Người mua lại 2PN+, 3PN: gia đình có con, nhiều thế hệ, mua để ở lâu dài. Tệp hẹp hơn nhưng ít người bán."
 },
 whoLive: {
  small: "Người mua lại dòng nhỏ (Studio, 1PN+): người trẻ, người độc thân làm ở phía Đông Hà Nội, giảng viên VinUni.",
  mid: "Người mua lại 1PN+, 2PN: gia đình trẻ, người từ nội đô chuyển sang cần không gian xanh, tiện ích đủ.",
  big: "Người mua lại 2PN+, 3PN: gia đình có con, nhiều thế hệ, mua để ở lâu dài."
 },
 whoU: {
  "Penthouse": "Người mua lại Penthouse: gia đình tài chính mạnh muốn căn đặc biệt trên cao. Tệp rất hẹp, chưa có tin mua bán để so: bán lại có thể lâu. Người thuê: rất ít, người đủ tiền thường mua luôn hoặc ở biệt thự trong Ocean Park nếu thích rộng."
 },
 khanTxt: [56, "Khoảng 2.461 căn, 3 tòa, cạnh Masteri Waterfront 3.837 căn cùng thương hiệu: nhiều căn cùng loại; 12/2026 nhiều tin cắt lỗ cạnh tranh."],
 bigHold: [6, "Căn lớn (2PN+ góc, 3PN) giữ giá tốt hơn: ít căn, đa phần người mua để ở nên ít người bán cắt lỗ."],
 nice2: "2PN góc hướng Đông Bắc – Đông Nam hoặc view hồ Ngọc Trai, tầng trung trở lên; tránh 2PN nhìn đường lớn, nhìn tòa đối diện",
 chuky: [70, "Thị trường 12/2026: lãi vay thả nổi khoảng 13–16%/năm. Chủ mua đợt đầu đang chịu áp lực (hết ân hạn, sắp phải đóng tiền nhận nhà) nên nhiều tin bán dưới giá HĐMB: thời điểm có lợi cho người mua có tiền sẵn."],
 vonNote: "Mua chuyển nhượng: không có chính sách vay của CĐT cho người mua lại; ngân hàng thường cho vay tới khoảng 70%, thế chấp HĐMB nhận chuyển nhượng.",
 tang: [64, "Nhìn 3–5 năm tới. (1) Mua dưới giá HĐMB khoảng 8–17%: nếu giá hồi về giá gốc khi đã bàn giao, có cư dân thì có biên. (2) Hạ tầng: cầu Ngọc Hồi, cầu Trần Hưng Đạo (dự kiến 2027). (3) Rủi ro: nhiều chủ cùng bán, giá chưa ổn định ngắn hạn.",
  [["Giá rao so với HĐMB", "thấp hơn khoảng 8–17%"], ["Cầu Ngọc Hồi", "mục tiêu 7/2027"], ["Bàn giao L1", "dự kiến cuối 2026 (tin rao)"]]],
 rent: {"1BR+": [7.5, 9], "2BR": [10, 13], "2BR+": [10, 12], "3BR": [15, 18]},
 rentRef: {
  "1BR+": "chưa đủ tin cho thuê Lakeside; giá rao thuê 1PN+ Masteri Waterfront cùng khu (10 tin, căn 43–48 m², phần lớn 7,8–9 triệu, Batdongsan 28/12/2026)",
  "2BR": "chưa đủ tin cho thuê Lakeside; giá rao thuê 2PN Masteri Waterfront cùng khu (6 tin, căn 55–62 m², Batdongsan 28/12/2026)",
  "2BR+": "chưa đủ tin cho thuê Lakeside; giá rao thuê 2PN+ Masteri Waterfront cùng khu (8 tin, căn 63–65 m², Batdongsan 28/12/2026)",
  "3BR": "chưa đủ tin cho thuê Lakeside; giá rao thuê 3PN Masteri Waterfront cùng khu (5 tin, căn 75–80 m², Batdongsan 28/12/2026)"
 },
 rentNote: "giá rao cho thuê đúng loại căn ở Masteri Waterfront cùng khu (Lakeside chưa bàn giao, mới có 1 tin cho thuê)",
 rr: [78, "Đánh giá tại thời điểm nhận nhà (L1 dự kiến cuối 2026, L2, L3 chưa có mốc). Tiến độ và chất lượng: Masterise đã bàn giao Waterfront bên cạnh nên rủi ro thấp. Rủi ro chính: giấy tờ của bên bán (HĐMB, số tiền đã đóng, khoản vay), mốc bàn giao L2, L3 chưa rõ."],
 rrRate: "Khoản vay ngân hàng tự thu xếp: lãi ưu đãi cố định khoảng 5,8–10%/năm trong 12–36 tháng đầu (thị trường 12/2026), sau đó thả nổi khoảng 13–16%/năm.",
 giugia: [70, "Thương hiệu Masteri, căn mới trong Ocean Park 1 đã đông dân. Nhưng 12/2026 gần một nửa tin rao bán dưới giá HĐMB: giá ngắn hạn chưa giữ được, chỉ nên kỳ vọng giữ giá dài hạn sau bàn giao."],
 buy: [
  ["ok", "2BR+ góc khoảng 4,9–5,5 tỷ: view hồ Ngọc Trai hoặc hai hướng mát, nhiều chủ đang bán dưới giá HĐMB 400 triệu trở lên."],
  ["ok", "3BR khoảng 5,8–7,2 tỷ: ít căn, chủ đa phần ở thực; ít tin, cần so thêm."],
  ["warn", "2BR khoảng 4,2–4,7 tỷ: nhiều tin cắt lỗ 400–900 triệu; chỉ chọn căn góc, hướng mát, tầng trung trở lên và trả giá."],
  ["warn", "1BR+ khoảng 3–3,5 tỷ: nhiều người mua đầu tư, đã có tin giảm 100–300 triệu so với HĐMB."],
  ["warn", "Studio khoảng 1,9–2,3 tỷ: dòng nhỏ dễ bị cắt lỗ (có tin lỗ khoảng 300 triệu)."],
  ["warn", "Penthouse: rất ít căn, chưa có giá, chưa có tin chuyển nhượng."]
 ],
 risk: [
  "Mua chuyển nhượng HĐMB: kiểm tra HĐMB gốc, số tiền bên bán đã đóng CĐT, khoản vay đang có, xác nhận chuyển nhượng của CĐT; đặt cọc có điều khoản hoàn cọc nếu CĐT không xác nhận.",
  {cash: "Trả thẳng cho bên bán: chỉ thanh toán phần lớn khi đã ký văn bản chuyển nhượng có xác nhận của CĐT.", loan: "Không có lãi 0% của CĐT: bạn chịu lãi ngân hàng ngay từ khi giải ngân. Hỏi ngân hàng có cho vay HĐMB nhận chuyển nhượng không, hoặc CĐT có cho chuyển gói hỗ trợ lãi của bên bán không."},
  "Nhiều tin cắt lỗ: giá bán lại ngắn hạn chưa ổn định; so ít nhất 3–5 căn cùng loại và đòi xem HĐMB gốc.",
  "Hỏi CĐT mốc bàn giao từng tòa (L1 theo tin rao cuối 2026, L2, L3 chưa có mốc).",
  "Hỏi ai chịu thuế TNCN 2%, phí công chứng, phí chuyển nhượng; kinh phí bảo trì 2% đã đóng chưa."
 ],
 pick: "Đẹp nhất là căn góc view hồ Ngọc Trai hoặc góc Đông Bắc – Đông Nam từ tầng trung trở lên; tòa L1 sắp nhận nhà nên ít chờ hơn. Tránh căn sát đường Lý Thánh Tông và căn nhìn thẳng tòa đối diện.",
 src: [
  ["Masterise Homes – trang chính thức Masteri Lakeside", "https://masterisehomes.com/masteri-lakeside/"],
  ["Batdongsan – bán căn hộ Masteri Lakeside (xem 21/12/2026)", "https://batdongsan.com.vn/ban-can-ho-chung-cu-masteri-lakeside"],
  ["Batdongsan – cho thuê căn hộ Masteri Waterfront (giá thuê so sánh)", "https://batdongsan.com.vn/cho-thue-can-ho-chung-cu-masteri-waterfront"],
  ["PLO – Masteri Lakeside, dấu ấn hoàn thiện Masteri Collection tại Ocean Park 1", "https://plo.vn/masteri-lakeside-dau-an-hoan-thien-masteri-collection-tai-ocean-park-1-post822000.html"]
 ]
};
})();
