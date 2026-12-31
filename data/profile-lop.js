/* Hồ sơ riêng Lumière Orient Pearl (id "lop", Vinhomes Ocean Park 1), cập nhật 31/12/2026.
   Tên trước khi mở bán: Lumière Bayfront (phân khu The Bayfront, cụm The Ocean View cạnh Zenpark, Pavilion). CĐT Masterise Homes.
   - Quy mô: trang Masterise phân phối (masterisehomesland.vn, masteriseland.vn): đất khoảng 3,66 ha, mật độ khoảng 18,7%, 2 hầm thông nhau.
     4 tòa 30 tầng; đợt đang bán là The Palma gồm tòa Palma 1, Palma 2; phân khu còn lại (1 tòa căn hộ, 1 tòa thương mại) chưa ra mắt; tòa tiện ích Royal Sail.
     Khoảng 1.600 căn (nguồn khác ghi tới 2.570). Khởi công 2025, dự kiến bàn giao quý 3/2027 (mọi nguồn).
   - Giá: tin rao Batdongsan (xem 31/12/2026, 19 tin bán không trùng, gồm chuyển nhượng HĐMB và vài tin ghi mua trực tiếp CĐT).
     Bảng giá CĐT tham khảo (trang phân phối, 27/10/2025): studio 3–3,9 tỷ, 1PN 4–4,9, 1PN+ 4,3–5,8, 2PN 5,7–7,2, 2PN+ 6,5–7,9, 3PN 8,7–11,2, 3PN thang máy riêng 10,4–12,3 (90–125 tr/m²).
     Tin rao 12/2026 thấp hơn bảng giá CĐT, khoảng 7/18 tin ghi cắt lỗ, giảm giá 350 triệu – 1,1 tỷ.
     Chia theo tòa: chỉ 3/18 tin ghi rõ tòa (đều Palma 1), chưa đủ để tách giá Palma 1 và Palma 2: 2 tòa dùng chung khoảng giá cả dự án.
   - Thanh toán HĐMB gốc (trang phân phối): tiến độ 15% ký HĐMB, 6 đợt x 10% (1/2026–4/2027), 25% khi nhận nhà cộng bảo trì (giá đã gồm VAT);
     trả sớm chiết khấu 13%; vay 70% hỗ trợ lãi 0% tới khoảng 30/4/2028; vay 50% tới khoảng 31/7/2028; miễn phí quản lý 36 tháng.
   - Giá thuê: chưa bàn giao, chưa có tin cho thuê: không ghi. rentNear: giá thuê thật căn hộ lân cận cùng phân khúc (Batdongsan 28/12/2026).
   - Phí quản lý: CĐT chưa công bố mức phí; trang phân phối ghi vận hành bởi Masterise Property Management, miễn phí quản lý 36 tháng.
   Giá là giá rao, không phải giá giao dịch. */
(function(){
const D = window.DXT_DATA, DEEP = window.DXT_DEEP;
if(!D||!D.projects||D.projects.some(p=>p.id==="lop")) return;
const OP1 = D.projects.find(p=>p.id==="op1");

D.projects.push({id:"lop",parent:"op1",tag:"OP1",name:"Lumière Orient Pearl",place:"Vinhomes Ocean Park 1, Gia Lâm, Hà Nội",conf:"Trung bình",
 alias:["lumiere orient pearl","orient pearl","lumiere bayfront","the bayfront","bayfront","lumiere ocean park 1","the palma","palma 1","palma 2","lop","lbf","masterise orient pearl"],
 s:{gia:[52,"Giá rao 12/2026 khoảng 85–105 tr/m², cao nhất Ocean Park 1; thấp hơn bảng giá CĐT 10/2025 (90–125 tr/m²), nhiều tin cắt lỗ.",[["Giá rao 12/2026","khoảng 85–105 tr/m²"],["Bảng giá CĐT (10/2025)","khoảng 90–125 tr/m²"],["2PN 59 m² (rao)","khoảng 4,9–5,4 tỷ"]]],
    khan:[56,"Khoảng 1.600 căn đợt The Palma, còn 1 tòa căn hộ chưa ra mắt; cạnh Masteri Lakeside, The Senique cùng chưa bàn giao.",[["Quy mô","4 tòa 30 tầng, khoảng 1.600 căn"],["Tin rao bán","khoảng 18 tin"]]],
    tk:[48,"Chưa bàn giao, bán lại bằng chuyển nhượng HĐMB; khoảng 7/18 tin ghi cắt lỗ, giá cao nhất khu nên tệp mua hẹp hơn.",[["Tin rao bán","khoảng 18 tin"],["Tin ghi cắt lỗ","khoảng 7/18 tin"]]],
    tang:[56,"Có cửa mua dưới giá HĐMB; nhưng đơn giá đã cao nhất Ocean Park 1, dư địa tăng phụ thuộc bàn giao 2027 và các cầu mới.",[["Bàn giao","dự kiến quý 3/2027"]]],
    sp:[62,"Studio khoảng 2,6–3,1 tỷ; 2PN 59 m² khoảng 4,9–5,4 tỷ; 3PN thang máy riêng khoảng 8,7–9,9 tỷ.",[["2PN","khoảng 4,9–6,5 tỷ"],["3PN","khoảng 8,7–9,9 tỷ"]]],
    phap:[76,"Mua chuyển nhượng HĐMB, CĐT xác nhận; dự kiến bàn giao quý 3/2027, sở hữu lâu dài cho người Việt.",[["Hình thức","chuyển nhượng HĐMB"],["Bàn giao","dự kiến quý 3/2027"]]],
    dong:[38,"Chưa có tiền thuê tới khi bàn giao; chưa có tin cho thuê để biết giá thuê thật.",[["Lãi vay thả nổi","khoảng 13–16%/năm"]]]},
 big:"CÂN NHẮC, chọn đúng căn: dòng cao cấp nhất Ocean Park 1 của Masterise, nhiều tin bán dưới giá HĐMB; đơn giá cao, bàn giao 2027.",
 text:"Dự án căn hộ cao cấp nhất Ocean Park 1 của Masterise Homes (tên cũ Lumière Bayfront), cạnh hồ Ngọc Trai và công viên Foresta. Đợt The Palma (tòa Palma 1, Palma 2) đang xây, dự kiến bàn giao quý 3/2027. Tin rao chuyển nhượng 12/2026 thấp hơn bảng giá CĐT, nhiều tin cắt lỗ.",
 fit:{"Đầu tư tăng giá":"Mua dưới giá HĐMB là có biên nếu giá hồi sau bàn giao; đơn giá đã cao nhất khu nên cần giữ qua 2027.","Mua cho thuê":"Chỉ có tiền thuê sau bàn giao; chưa có tin cho thuê để biết giá thuê thật.","Mua để ở":"Hợp nếu cần nhà từ cuối 2027 và muốn căn cao cấp nhất khu: bàn giao đủ nội thất, compound khép kín.","Tích lũy dài hạn":"Thương hiệu Lumière, vị trí hồ Ngọc Trai: giữ giá dài hạn tốt hơn căn thường nếu mua được giá thấp."},
 buy:[["ok","3PN thang máy riêng 93–103 m²: căn để ở, hiếm trong khu."],["ok","2PN 59–64 m² view hồ, công viên Foresta."],["warn","Studio, 1PN+: nhiều tin cắt lỗ."]],
 risk:["Mua chuyển nhượng HĐMB: kiểm tra HĐMB gốc, số tiền bên bán đã đóng, khoản vay đang có, xác nhận của CĐT.","Khi nhận nhà còn đóng CĐT khoảng 25% cộng bảo trì (gói tiến độ).","Đơn giá cao nhất khu, nhiều tin cắt lỗ: giá bán lại ngắn hạn chưa ổn định."],
 comp:[["Masteri Lakeside","Chung cư chuyển nhượng","63–80 tr/m²","thap","Cùng khu, cùng chưa bàn giao, giá thấp hơn.","Gia Lâm, Hà Nội"],
  ["The Senique Hanoi","Chung cư chuyển nhượng","60–74 tr/m²","thap","CĐT CapitaLand, đã cất nóc, bàn giao sớm hơn.","Gia Lâm, Hà Nội"]],
 src:[["Masterise phân phối – Lumière Orient Pearl","https://masterisehomesland.vn/lumiere-orient-pearl/"],["Batdongsan – bán căn hộ Lumière Orient Pearl","https://batdongsan.com.vn/ban-can-ho-chung-cu-lumiere-orient-pearl"]],
 q15:Object.assign({},(OP1&&OP1.q15)||{}),
 u:{sale:18,rentN:0,units:{"2PN":{p:[4.88,6.45],k:"ok"},"3PN":{p:[8.7,9.9],k:"ok"}}}
});

if(DEEP){
 if(DEEP.cl) DEEP.cl.lop=DEEP.cl.op1||"Hà Nội phía Đông";
 if(DEEP.city&&DEEP.city.hn&&!DEEP.city.hn.includes("lop")) DEEP.city.hn.push("lop");
 if(DEEP.infra&&DEEP.infra.op1) DEEP.infra.lop=DEEP.infra.op1;
 if(DEEP.views&&DEEP.views.op1) DEEP.views.lop=DEEP.views.op1;
}

/* dòng căn dùng chung cho 2 tòa (tin rao chưa đủ để tách giá theo tòa) */
const U = () => ({
 "Studio": {a: [28.6, 31.6], k: "warn", t: "Studio", g: {cn: [2.59, 3.1]}, cut: 1, note: "Tin rao 12/2026: 28,6 m² tầng trung 2,59 tỷ (2 tin), 29,2 m² tầng trung 3,1 tỷ (ghi cắt lỗ 500 triệu). Bảng giá CĐT 10/2025: 3–3,9 tỷ."},
 "1BR": {a: [39.3, 41.4], k: "warn", t: "1PN", g: {cn: [4.18, 4.87]}, cut: 1, note: "Tin rao 12/2026: 41 m² tòa Palma 1 view biển hồ 4,18 tỷ (ghi cắt lỗ 350 triệu), 40,1 m² 4,87 tỷ. Bảng giá CĐT 10/2025: 4–4,9 tỷ."},
 "1BR+": {a: [45.6, 47.2], k: "warn", t: "1PN+", g: {cn: [3.92, 4.95]}, cut: 1, note: "Tin rao 12/2026: 46,2 m² view nội khu 3,92 tỷ (ghi giảm 1,1 tỷ), 47 m² tầng 1x 4 tỷ (ghi chủ nhà tặng 1 tỷ), 47 m² tòa Palma 1 view biệt thự đảo 4,95 tỷ (tặng chủ mới 600 triệu). Bảng giá CĐT 10/2025: 4,3–5,8 tỷ."},
 "2BR": {a: [58.8, 63.8], k: "ok", t: "2PN", g: {cn: [4.88, 5.44]}, cut: 1, note: "Tin rao 12/2026: 59,1 m² 4,88 tỷ, 59,8 m² 5,44 tỷ (đóng theo tiến độ); thêm 3 tin 59 m² giá thỏa thuận, view công viên Foresta, 1 tin ghi cắt lỗ 350 triệu. Bảng giá CĐT 10/2025: 5,7–7,2 tỷ."},
 "2BR+": {a: [63.5, 70], k: "ok", t: "2PN+", g: {cn: [6.45, 6.45]}, cut: 1, note: "Tin rao 12/2026: 64,8 m² tầng trung view nội khu 6,45 tỷ (ghi mua trực tiếp CĐT); 70 m² tầng 8 giá thỏa thuận, ghi giảm 1,4 tỷ (hôm trước ghi 1 tỷ). Mới 1 tin có giá. Bảng giá CĐT 10/2025: 6,5–7,9 tỷ."},
 "3BR": {a: [78.5, 89.2], k: "ok", t: "3PN", g: {cn: [8.87, 8.87]}, note: "Tin rao 12/2026: 86,6 m² 3PN 2WC 8,87 tỷ. Mới 1 tin có giá. Bảng giá CĐT 10/2025: 8,7–11,2 tỷ."},
 "3BR+": {a: [92.5, 103], k: "ok", t: "3PN thang máy riêng", g: {cn: [8.7, 9.9]}, note: "Tin rao 12/2026: 93,2 m² view biệt thự biển hồ 8,7 tỷ; 102 m² view hồ Ngọc Trai 9,9 tỷ; 103 m² tòa Palma 1 9,2 tỷ (chính chủ). Bảng giá CĐT 10/2025: 10,4–12,3 tỷ."},
 "Duplex": {a: [171, 186.1], k: "warn", t: "Duplex", kh: [84, "Duplex rất ít căn; bảng giá CĐT ghi đang cập nhật, chưa có tin rao có giá.", "0 tin rao 12/2026"], note: "Chưa có tin chuyển nhượng duplex; CĐT chưa công bố giá."},
 "Penthouse": {a: null, k: "warn", t: "Penthouse", kh: [86, "Penthouse rất ít căn; bảng giá CĐT ghi đang cập nhật, chưa có tin rao có giá.", "0 tin rao 12/2026"], note: "Chưa có tin chuyển nhượng penthouse; CĐT chưa công bố giá."}
});
const FACES = [
 ["View hồ Ngọc Trai, biệt thự đảo", 90, "Theo tin rao và trang phân phối: view đẹp nhất, giá cao nhất."],
 ["View công viên Foresta", 84, "Thoáng, nhìn công viên."],
 ["View nội khu", 78, "Yên tĩnh, nhìn sân vườn nội khu; giá mềm hơn."],
 ["View phố, dãy shop", 70, "Nhìn khu thương mại: ồn hơn, giá thấp nhất."]
];

window.DXT_PROFILE = window.DXT_PROFILE || {};
window.DXT_PROFILE.lop = {
 kinds: ["hi"],
 updated: "31/12/2026",
 short: "LOP",
 devWord: "của Masterise Homes",
 handed: false,
 handover: "dự kiến quý 3/2027",
 handoverShort: "đang xây; dự kiến quý 3/2027",
 handoverNote: "Theo trang Masterise phân phối: khởi công 2025, đầu 2026 đã xong 2 tầng hầm, thân tòa Palma 1, Palma 2 lên khoảng tầng 4–5; mọi nguồn ghi dự kiến bàn giao quý 3/2027. CĐT chưa công bố ngày bàn giao chính thức; phân khu còn lại chưa ra mắt.",
 priceDate: "12/2026",
 priceLbl: "tin rao Batdongsan 12/2026",
 payNames: {cn: "giá chuyển nhượng"},
 baseKey: "cn",
 cashKey: "cn",
 resale: "Giá chuyển nhượng là giá trọn gói: bạn trả bên bán phần họ đã đóng CĐT (gói tiến độ tới 4/2027 là khoảng 75% HĐMB, trừ phần họ chịu lỗ), rồi tự đóng CĐT khoảng 25% cộng bảo trì khi nhận nhà. Hỏi xem HĐMB gốc để biết mức giảm thật.",
 buyWord: "Mua chuyển nhượng",
 priceWord: "giá rao chuyển nhượng",
 altTxt: "Masteri Lakeside, The Senique cùng khu, giá thấp hơn",
 pay: {
  plans: {
   tts: {name: "Mua chuyển nhượng, trả thẳng", price: "cn", note: "Trả bên bán phần họ đã đóng (khoảng 3/4 giá nếu HĐMB theo tiến độ), phần còn lại đóng thẳng CĐT khi nhận nhà.",
    steps: [[0.10, "Đặt cọc khi ký thỏa thuận chuyển nhượng với bên bán: khoảng 10%"], [0.65, "Ký văn bản chuyển nhượng HĐMB có CĐT xác nhận: trả bên bán phần còn lại, khoảng 65% (khoảng 1 tháng sau cọc)"], [0.25, "Nhận nhà (dự kiến quý 3/2027): đóng CĐT khoảng 25% cộng kinh phí bảo trì"]]},
   v70: {name: "Mua chuyển nhượng, vay ngân hàng 70% (tự thu xếp)", price: "cn", loan: 0.7, note: "Gói hỗ trợ lãi 0% của CĐT (tới khoảng 4/2028 với gói vay 70%) gắn với HĐMB bên bán, chỉ chuyển sang bạn nếu CĐT và ngân hàng đồng ý. Hỏi rõ bên bán đang vay bao nhiêu.",
    steps: [[0.10, "Đặt cọc khi ký thỏa thuận chuyển nhượng: bạn đóng 10%"], [0.20, "Ký văn bản chuyển nhượng HĐMB: bạn đóng thêm 20%"], [0.70, "Ngân hàng giải ngân 70% (thế chấp HĐMB nhận chuyển nhượng), gồm phần đóng CĐT khi nhận nhà", 1]]}
  },
  steps: [[0.10, "Đặt cọc: khoảng 10%"], [0.65, "Ký chuyển nhượng HĐMB: khoảng 65%"], [0.25, "Nhận nhà: đóng CĐT khoảng 25% cộng bảo trì"]],
  perks: ["Ưu đãi gốc (hỗ trợ lãi 0%, miễn phí quản lý 36 tháng, chiết khấu) đi theo HĐMB của bên bán: hỏi rõ phần nào còn được hưởng"],
  /* ký khoảng 01/2027; nhận nhà khoảng tháng 8 sau khi ký (quý 3/2027) */
  mo: {tts: [0, 1, 8], v70: [0, 1, 1]},
  hand: 8,
  free: {v70: 1},
  cap: 0.085,
  self: [9, 12], after: 10, yrs: 25,
  selfName: "Mua chuyển nhượng, tự vay ngân hàng phần còn thiếu",
  selfTxt: "Bạn tự vay ngân hàng phần còn thiếu. Hỏi trước ngân hàng có nhận thế chấp HĐMB nhận chuyển nhượng không; bên bán đang vay thì phải tất toán hoặc chuyển khoản vay trước khi ký.",
  ttsNeed: "khoảng 3/4 trong 1 tháng, phần còn lại khi nhận nhà",
  ttsCK: "giá trọn gói, không có chiết khấu của CĐT",
  noCK: true,
  cashName: "mua chuyển nhượng trả thẳng",
  maxTxt: "theo mức ngân hàng thường cho vay",
  ttsDays: "Khoảng 1 tháng cho phần trả bên bán",
  foot: "Giá căn là giá rao chuyển nhượng (Batdongsan 12/2026), chưa phải giá giao dịch; nhiều tin cắt lỗ nên trả giá thấp hơn. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân. Nhận nhà tính tạm khoảng tháng {H} sau khi ký (quý 3/2027).",
  src: "Tin rao Lumière Orient Pearl trên Batdongsan 12/2026 (giá rao); tiến độ thanh toán HĐMB theo trang Masterise phân phối; lãi ưu đãi thị trường 12/2026"
 },
 fin: {loan: 0.7, years: 25, rates: [8.5, 10, 13], zeroTxt: "không có lãi 0% của CĐT cho người mua lại (gói hỗ trợ đi theo HĐMB bên bán)", note: "Mua chuyển nhượng Lumière Orient Pearl: ngân hàng có thể cho vay tới khoảng 70% giá trị, thế chấp HĐMB nhận chuyển nhượng; sau khi nhận nhà, có sổ thì thế chấp căn hộ."},
 nearbyArea: "căn hộ trong Vinhomes Ocean Park 1, cách Lumière Orient Pearl dưới 1,5 km",
 nearby: [
  {n: "Masteri Lakeside", at: "Vinhomes Ocean Park 1, Gia Lâm", km: 1, st: "Chưa bàn giao, chuyển nhượng HĐMB", m: [63, 80], p2: [4.2, 5.55], tip: "Cùng Masterise, cùng chưa bàn giao, giá thấp hơn."},
  {n: "The Senique Hanoi", at: "Vinhomes Ocean Park 1, Gia Lâm", km: 1, st: "Đã cất nóc, dự kiến bàn giao quý 2/2027", m: [60, 74], p2: [3.55, 4.75], tip: "CĐT CapitaLand, bàn giao sớm hơn, giá thấp hơn."},
  {n: "Masteri Waterfront", at: "Vinhomes Ocean Park 1, Gia Lâm", km: 1, st: "Đã bàn giao 2023–2024", m: [60, 68], p2: [3.3, 4.5], r2: [10, 13], tip: "Đã có cư dân, giá rao thấp hơn nhiều."}
 ],
 nearbyNote: "Giá là giá rao trên Batdongsan (12/2026), đơn giá theo diện tích ghi trên tin rao.",
 nbRead: "Đơn giá rao Lumière Orient Pearl so với mặt bằng rao bán quanh khu (bình quân khoảng {avg} tr/m²): từ {lo} tới {hi}. Cao nhất Ocean Park 1.",
 twWord: "tòa",
 zone: "Lumière Orient Pearl (tên cũ Lumière Bayfront) có 4 tòa 30 tầng trên khoảng 3,66 ha, mật độ khoảng 18,7%, cạnh hồ Ngọc Trai và công viên Foresta. Đợt đang bán là The Palma: tòa Palma 1 (có phòng chiếu phim), Palma 2 (có bể bơi bốn mùa); phân khu còn lại chưa ra mắt. Mua bằng chuyển nhượng HĐMB",
 pm: [85, 105],
 pmCmp: [85, 105],
 pmNote: "đơn giá rao Lumière Orient Pearl khoảng 85–105 triệu/m² (Batdongsan 12/2026), tùy dòng căn, view; bảng giá CĐT 10/2025 khoảng 90–125 triệu/m²",
 pmTxt: "khoảng 85–105 tr/m²",
 giaMets: [["Lumière Orient Pearl (rao 12/2026)", "khoảng 85–105 tr/m², nhiều tin cắt lỗ"], ["Bảng giá CĐT (10/2025)", "khoảng 90–125 tr/m²"], ["Masteri Lakeside chuyển nhượng", "khoảng 63–80 tr/m²"], ["The Senique chuyển nhượng", "khoảng 60–74 tr/m²"]],
 /* 2 tòa đợt The Palma; tin rao chỉ 3/18 tin ghi rõ tòa (Palma 1) nên dùng chung khoảng giá cả dự án */
 towers: {
  P1: {name: "Tòa Palma 1", per: 0, short: "30 tầng, có phòng chiếu phim",
   info: "30 tầng, đợt The Palma; tòa có phòng chiếu phim. Tin rao 12/2026 ghi tòa Palma 1: 1PN 41 m² 4,18 tỷ, 1PN+ 47 m² 4,95 tỷ, 3PN 103 m² 9,2 tỷ. Chưa đủ tin để so giá với Palma 2: dùng chung khoảng giá cả dự án.",
   nice2: "2PN 59–64 m² view hồ hoặc công viên Foresta, tầng trung",
   units: U(), faces: FACES},
  P2: {name: "Tòa Palma 2", per: 0, short: "30 tầng, có bể bơi bốn mùa",
   info: "30 tầng, đợt The Palma; tòa có bể bơi bốn mùa trong nhà. Tin rao 12/2026 chưa có tin ghi rõ tòa Palma 2: dùng chung khoảng giá cả dự án.",
   nice2: "2PN 59–64 m² view hồ hoặc công viên Foresta, tầng trung",
   units: U(), faces: FACES}
 },
 facesNote: "View theo tin rao và trang phân phối (chưa có mặt bằng tầng chính thức có số căn); xem bản vẽ trong HĐMB và hỏi CĐT.",
 floors: {
  "Tầng thấp (dưới tầng 8)": [72, "gần sân vườn, tiện đi lại nhưng nhìn gần, ồn hơn"],
  "Tầng trung (8–20)": [84, "view thoáng, giá vừa"],
  "Tầng cao (trên tầng 20)": [88, "nhìn xa ra hồ Ngọc Trai và khu đô thị"]
 },
 phap: [76, "Mua bằng chuyển nhượng HĐMB (bên bán đã ký HĐMB với CĐT, CĐT xác nhận chuyển nhượng). Sở hữu lâu dài cho người Việt, người nước ngoài 50 năm (trang phân phối). Chưa bàn giao, chưa có sổ.",
  [["Hình thức", "chuyển nhượng HĐMB"], ["Thời hạn sở hữu", "lâu dài (người Việt)"]]],
 gate: "Pháp lý: nhận chuyển nhượng HĐMB; kiểm tra HĐMB gốc, khoản vay của bên bán và xác nhận của CĐT",
 phapBadge: "Pháp lý: chuyển nhượng HĐMB",
 cdt: [84, "Masterise Homes đã bàn giao Masteri Waterfront (Ocean Park 1) 2023–2024 và nhiều dự án ở TP.HCM, Hà Nội. Dòng Lumière là dòng cao cấp hơn Masteri.",
  [["Phát triển", "Masterise Homes"], ["Dự án trước trong khu", "Masteri Waterfront (đã bàn giao)"]]],
 xd: [80, "Bàn giao đủ nội thất theo trang phân phối: sàn gỗ, đá tự nhiên phòng tắm, bếp, kính Low-E, khóa thông minh, thiết bị bếp, điều hòa âm trần. Xem danh mục bàn giao trong HĐMB.",
  [["Bàn giao", "đủ nội thất cơ bản"], ["Tiến độ", "thân tòa đang lên (đầu 2026)"]]],
 vitri: [74, "Trong Ocean Park 1, cạnh hồ Ngọc Trai, biệt thự đảo và công viên Foresta, gần Vincom Mega Mall. Tới Hồ Gươm khoảng 15 km, khoảng 35 phút lái xe (cùng khu Masteri, Google Maps 12/2026).",
  [["Tới Hồ Gươm", "khoảng 15 km, 35 phút"], ["Vị trí", "cạnh hồ Ngọc Trai, công viên Foresta"]]],
 center: {v: "Hồ Gươm khoảng 35 phút", s: "khoảng 15 km lái xe; giờ cao điểm lâu hơn"},
 infra: [
  ["Cầu", "Cầu Ngọc Hồi (Vành đai 3,5) nối Thanh Trì – Gia Lâm", 6, "build:2027", "khoảng 25,5% (10/2026), mục tiêu 7/2027"],
  ["Cầu", "Cầu Trần Hưng Đạo (Hoàn Kiếm – Long Biên)", 10, "build:2027", "đang thi công"],
  ["Cầu", "Cầu Vĩnh Tuy 2", 6, "run", "thông xe 2023"],
  ["Cao tốc", "Cao tốc Hà Nội – Hải Phòng", 1, "run", "đang khai thác"],
  ["Đại học", "Đại học VinUni, Học viện Nông nghiệp Việt Nam", 1.5, "run", "đang hoạt động"],
  ["Thương mại", "Vincom Mega Mall Ocean Park, bệnh viện Vinmec", 1, "run", "trong khu"],
  ["Trường học", "Trường Vinschool và trường học trong khu", 1, "run", "trong khu"],
  ["Khu công nghiệp", "Các KCN Phố Nối, Như Quỳnh (Hưng Yên)", 15, "run", "nguồn người thuê là chuyên gia, kỹ sư"]
 ],
 ngoai: [84, "Đại đô thị Ocean Park 1 đã vận hành đủ: Vincom Mega Mall, Vinmec, Vinschool, VinUni, biển hồ, phố thương mại trong bán kính 1–2 km."],
 qh: [74, "Hạ tầng lớn quanh khu đã chạy (cao tốc Hà Nội – Hải Phòng, cầu Vĩnh Tuy 2). Sắp tới: cầu Ngọc Hồi, cầu Trần Hưng Đạo (dự kiến 2027)."],
 noi: [86, "Compound khép kín, mật độ khoảng 18,7%: tòa tiện ích Royal Sail (sảnh, gym, rạp phim, khu trẻ em), bể bơi bốn mùa tòa Palma 2, phòng chiếu phim tòa Palma 1, 2 tầng hầm thông nhau khoảng 56.000 m².",
  [["Mật độ", "khoảng 18,7%"], ["Diện tích đất", "khoảng 3,66 ha"]]],
 cd: [80, "Người sẽ ở: gia đình khá giả phía Đông, người từ nội đô chuyển sang, chuyên gia, người nước ngoài làm ở KCN Hưng Yên. Tổng tiền khoảng 2,6–10 tỷ, đơn giá cao nhất khu; chưa có cư dân."],
 lapnay: [46, "Chưa bàn giao: dự kiến nhận nhà quý 3/2027; chưa ở hay cho thuê được ngay."],
 laptl: [72, "Ocean Park 1 đã đông dân: khi bàn giao lấp đầy nhanh hơn dự án ở khu mới. Cạnh tranh người ở và người thuê với Masteri Lakeside, The Senique bàn giao gần cùng thời gian."],
 cpshFee: null,
 cpsh: [60, "Như Masteri Waterfront, dự án không phải Vinhomes trong Ocean Park thường đóng 2 lớp: phí trong tòa cộng phí khu đô thị ngoài tòa."],
 cpshNote: "Liên hệ Nguyễn Tâm để được báo biểu phí đang áp dụng hoặc khi CĐT công bố.",
 gia: [52, "Giá rao 12/2026 khoảng 85–105 triệu/m², cao nhất Ocean Park 1, thấp hơn bảng giá CĐT 10/2025 (90–125 triệu/m²). Trả giá được vì nhiều chủ đang cắt lỗ."],
 giaBig: "Dòng căn lớn (3PN thang máy riêng): ít tin cắt lỗ hơn dòng nhỏ.",
 tk: [48, "Trước bàn giao chỉ bán lại được bằng chuyển nhượng HĐMB (có thủ tục, phí). Khoảng 18 tin rao bán 12/2026, khoảng 7/18 ghi cắt lỗ; đơn giá cao nên ít người đủ tiền mua hơn các dự án cùng khu."],
 who: {
  small: "Người mua lại studio, 1PN: người trẻ, nhà đầu tư cho thuê chuyên gia, sinh viên VinUni.",
  mid: "Người mua lại 1PN+, 2PN: gia đình trẻ khá giả phía Đông Hà Nội.",
  big: "Người mua lại 3PN: gia đình có con, nhiều thế hệ, mua để ở lâu dài. Tệp hẹp hơn nhưng ít người bán."
 },
 whoLive: {
  small: "Người mua lại studio, 1PN: người trẻ, người độc thân làm ở phía Đông Hà Nội.",
  mid: "Người mua lại 2PN: gia đình trẻ muốn căn cao cấp, đủ tiện ích.",
  big: "Người mua lại 3PN: gia đình có con, nhiều thế hệ, mua để ở lâu dài."
 },
 whoU: {
  "3BR+": "Người mua lại 3PN thang máy riêng: gia đình tài chính mạnh muốn căn riêng tư. Tệp hẹp, căn hiếm trong khu.",
  "Duplex": "Người mua lại Duplex: gia đình tài chính mạnh muốn căn rộng 2 tầng. Tệp hẹp, ít tin mua bán: bán lại có thể lâu. Người thuê: rất ít, người đủ tiền thường mua luôn hoặc ở biệt thự trong Ocean Park nếu thích rộng.",
  "Penthouse": "Người mua lại Penthouse: gia đình tài chính mạnh muốn căn đặc biệt trên cao. Tệp rất hẹp: bán lại có thể lâu. Người thuê: rất ít, người đủ tiền thường mua luôn hoặc ở biệt thự trong Ocean Park nếu thích rộng."
 },
 khanTxt: [54, "Khoảng 1.600 căn đợt The Palma, còn 1 tòa căn hộ chưa ra mắt, cạnh Masteri Lakeside và The Senique cùng chưa bàn giao; 12/2026 nhiều tin cắt lỗ cạnh tranh."],
 bigHold: [6, "Căn lớn (3PN) giữ giá tốt hơn: đa phần người mua để ở nên ít người bán cắt lỗ."],
 nice2: "2PN 59–64 m² view hồ Ngọc Trai hoặc công viên Foresta, tầng trung trở lên; tránh căn nhìn dãy shop",
 chuky: [68, "Thị trường 12/2026: lãi vay thả nổi khoảng 13–16%/năm. Chủ mua đợt đầu đang đóng tiến độ 10%/quý nên nhiều tin bán dưới giá HĐMB: thời điểm có lợi cho người mua có tiền sẵn."],
 vonNote: "Mua chuyển nhượng: không có chính sách vay của CĐT cho người mua lại; ngân hàng thường cho vay tới khoảng 70%, thế chấp HĐMB nhận chuyển nhượng.",
 tang: [58, "Nhìn 3–5 năm tới. (1) Mua dưới giá HĐMB: nếu giá hồi về giá gốc khi đã bàn giao thì có biên. (2) Hạ tầng: cầu Ngọc Hồi, cầu Trần Hưng Đạo (dự kiến 2027). (3) Rủi ro: đơn giá đã cao nhất khu, nhiều chủ cùng bán.",
  [["Bàn giao", "dự kiến quý 3/2027"], ["Cầu Ngọc Hồi", "mục tiêu 7/2027"]]],
 rentNear: {
  "1BR": "Masteri Waterfront 1PN+ 43–48 m² 7,5–9 triệu/tháng (10 tin); The Zurich 1PN+ 43–48 m² 6–7,5 triệu/tháng (4 tin) (Batdongsan 28/12/2026)",
  "1BR+": "Masteri Waterfront 1PN+ 43–48 m² 7,5–9 triệu/tháng (10 tin); The Zurich 1PN+ 43–48 m² 6–7,5 triệu/tháng (4 tin) (Batdongsan 28/12/2026)",
  "2BR": "Masteri Waterfront 2PN 55–62 m² 10–13 triệu/tháng (6 tin, Batdongsan 28/12/2026)",
  "2BR+": "Masteri Waterfront 2PN+ 63–65 m² 10–12 triệu/tháng (8 tin); Masteri Lakeside 2PN 63,3 m² 12 triệu/tháng; The Zurich 2PN 63–73 m² 9–10 triệu/tháng (3 tin) (Batdongsan 28/12/2026)",
  "3BR": "Masteri Waterfront 3PN 75–80 m² 15–18 triệu/tháng (5 tin); The Zurich 3PN 80–104 m² 14–19 triệu/tháng (4 tin) (Batdongsan 28/12/2026)",
  "3BR+": "Masteri Waterfront 3PN 75–80 m² 15–18 triệu/tháng (5 tin); The Zurich 3PN 80–104 m² 14–19 triệu/tháng (4 tin) (Batdongsan 28/12/2026)"
 },
 rr: [74, "Đánh giá tại thời điểm nhận nhà (dự kiến quý 3/2027). Tiến độ: đầu 2026 thân tòa mới lên khoảng tầng 4–5, còn khá xa ngày bàn giao. Rủi ro chính: giấy tờ của bên bán (HĐMB, số tiền đã đóng, khoản vay) và khoản phải đóng CĐT khoảng 25% khi nhận nhà."],
 rrRate: "Khoản vay ngân hàng tự thu xếp: lãi ưu đãi cố định khoảng 5,8–10%/năm trong 12–36 tháng đầu (thị trường 12/2026), sau đó thả nổi khoảng 13–16%/năm.",
 giugia: [66, "Thương hiệu Lumière, vị trí hồ Ngọc Trai. Nhưng 12/2026 khoảng 7/18 tin rao ghi cắt lỗ: giá ngắn hạn chưa giữ được, chỉ nên kỳ vọng giữ giá dài hạn sau bàn giao."],
 buy: [
  ["ok", "3BR+ (3PN thang máy riêng 93–103 m²) khoảng 8,7–9,9 tỷ: căn hiếm, để ở; thấp hơn bảng giá CĐT 10/2025 (10,4–12,3 tỷ)."],
  ["ok", "2BR (2PN 59–64 m²) khoảng 4,9–5,4 tỷ: thấp hơn bảng giá CĐT (5,7–7,2 tỷ); chọn view hồ, công viên Foresta."],
  ["ok", "2BR+ khoảng 6,45 tỷ, 3BR khoảng 8,87 tỷ: mới 1 tin có giá mỗi dòng, cần so thêm."],
  ["warn", "Studio khoảng 2,6–3,1 tỷ, 1BR khoảng 4,2–4,9 tỷ, 1BR+ khoảng 3,9–5 tỷ: nhiều tin cắt lỗ, giảm 350 triệu – 1,1 tỷ; chỉ mua khi trả được giá thấp."],
  ["warn", "Duplex, Penthouse: CĐT chưa công bố giá, chưa có tin rao."]
 ],
 risk: [
  "Mua chuyển nhượng HĐMB: kiểm tra HĐMB gốc, số tiền bên bán đã đóng CĐT, khoản vay đang có, xác nhận chuyển nhượng của CĐT; đặt cọc có điều khoản hoàn cọc nếu CĐT không xác nhận.",
  {cash: "Trả thẳng: chỉ thanh toán phần lớn cho bên bán khi đã ký văn bản chuyển nhượng có xác nhận của CĐT; chuẩn bị khoảng 25% cộng bảo trì để đóng CĐT khi nhận nhà.", loan: "Không có lãi 0% của CĐT cho người mua lại: bạn chịu lãi ngân hàng ngay từ khi giải ngân. Hỏi ngân hàng có nhận thế chấp HĐMB nhận chuyển nhượng không."},
  "Nhiều tin cắt lỗ: giá bán lại ngắn hạn chưa ổn định; so ít nhất 3–5 căn cùng loại và đòi xem HĐMB gốc.",
  "Hỏi CĐT mốc bàn giao đúng tòa (mọi nguồn ghi quý 3/2027, CĐT chưa công bố chính thức).",
  "Hỏi ai chịu thuế TNCN 2%, phí công chứng, phí chuyển nhượng; kinh phí bảo trì 2% đóng khi nhận nhà."
 ],
 pick: "Đẹp nhất là 2PN hoặc 3PN view hồ Ngọc Trai, biệt thự đảo hoặc công viên Foresta, từ tầng trung trở lên. Tránh căn nhìn dãy shop, khu thương mại.",
 src: [
  ["Masterise phân phối – Lumière Orient Pearl (tên cũ Lumière Bayfront)", "https://masterisehomesland.vn/lumiere-orient-pearl/"],
  ["Masterise phân phối – bảng giá Lumière Orient Pearl (27/10/2025)", "https://masterisehomesland.vn/tin-tuc/bang-gia-lumiere-orient-pearl/"],
  ["Masteriseland – Lumière Orient Pearl", "https://masteriseland.vn/lumiere-orient-pearl/"],
  ["Batdongsan – dự án Vinhomes Ocean Park Gia Lâm (phân khu The Bayfront)", "https://batdongsan.com.vn/du-an-can-ho-chung-cu-gia-lam/vinhomes-ocean-park-gia-lam-pj2766"],
  ["Batdongsan – bán căn hộ Lumière Orient Pearl (xem 31/12/2026)", "https://batdongsan.com.vn/ban-can-ho-chung-cu-lumiere-orient-pearl"]
 ]
};
})();
