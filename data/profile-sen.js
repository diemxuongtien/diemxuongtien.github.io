/* Hồ sơ riêng The Senique Hanoi (id "sen", Vinhomes Ocean Park 1), cập nhật 31/12/2026.
   CĐT CapitaLand Development (cùng Nomura Real Estate, Mitsubishi Estate), lô B6-CT02 trong Ocean Park 1. 3 tòa 37 tầng: The Senique I, The Senique II, The Senique Premier; khoảng 2.150 căn.
   - Quy mô, tiến độ: trang chính thức CapitaLand (capitaland.com/sites/theseniquehanoi, tiến độ tới 10/2026), Báo Đầu tư 10/2024.
     Khởi công 10/2024, cất nóc cả 3 tòa 5/2026; CĐT dự kiến bàn giao quý 2/2027 (tòa I, theo trang phân phối), nguồn khác ghi 8/2027.
   - Giá: tin rao chuyển nhượng HĐMB Batdongsan (xem 31/12/2026, 43 tin bán không trùng), khoảng giữa bỏ 15% tin rẻ nhất và 15% tin đắt nhất.
     Chia theo tòa: đọc nội dung từng tin, 21/35 tin ghi rõ tòa; tòa Premier rao cao nhất, tòa I thấp nhất. Giá mở bán theo trang phân phối: từ khoảng 68 tr/m² (chưa VAT).
   - Loại căn theo diện tích CĐT (tòa I): 1PN 42 m², 2PN 54–81 m², 3PN 83–108 m², duplex 118–190 m², 4PN (tầng 37) 154–188 m².
   - Giá thuê: chưa bàn giao, chưa có tin cho thuê căn hộ: không ghi (trang hiện "Chưa có dữ liệu"). Không tự ước theo công thức.
     rentNear: ví dụ giá thuê thật căn hộ lân cận cùng phân khúc (Masteri Waterfront, Masteri Lakeside, The Zurich; Batdongsan 28/12/2026), chỉ để tham khảo.
   - Phí quản lý: trang tổng hợp phí Ocean Park (nhavin.vn, khoảng 10/2025): trong tòa 23.000 đ/m²/tháng (miễn 2 năm), ngoài tòa 4.700 đ/m²/tháng (chưa VAT).
     Chưa có nguồn chính thức nêu đơn vị vận hành tòa; phần ngoài tòa là phí khu đô thị Ocean Park (như Masteri Waterfront).
     Đơn vị vận hành: CapitaLand thường thuê đơn vị chuyên nghiệp vận hành trong tòa (Mulberry Lane: PMC từ 2013; Seasons Avenue: Savills từ 2019; Feliz en Vista: Savills/Visaho, căn hộ dịch vụ Ascott).
     Dự án không phải Vinhomes trong Ocean Park (Masteri Waterfront): trong tòa do đơn vị của CĐT (Masterise Property Management), ngoài tòa đóng phí khu đô thị Ocean Park.
   Giá là giá rao, không phải giá giao dịch. */
(function(){
const D = window.DXT_DATA, DEEP = window.DXT_DEEP;
if(!D||!D.projects||D.projects.some(p=>p.id==="sen")) return;
const OP1 = D.projects.find(p=>p.id==="op1");

D.projects.push({id:"sen",parent:"op1",tag:"OP1",name:"The Senique Hanoi",place:"Vinhomes Ocean Park 1, Gia Lâm, Hà Nội",conf:"Trung bình",
 alias:["the senique","senique","the senique hanoi","senique hanoi","the senique ha noi","capitaland","capitaland ocean park","capitaland gia lam","senique premier","sen 1","sen 2","the senique 1","the senique 2"],
 s:{gia:[62,"Giá rao chuyển nhượng 12/2026 khoảng 60–74 tr/m², nhiều tin ghi thấp hơn giá HĐMB 400 triệu – 1,5 tỷ. Ngang Masteri Lakeside, cao hơn căn Vinhomes đã bàn giao cùng khu.",[["Giá rao chuyển nhượng","khoảng 60–74 tr/m²"],["Giá mở bán (trang phân phối)","từ khoảng 68 tr/m², chưa VAT"],["2PN 54 m² (rao)","khoảng 3,55–4 tỷ"]]],
    khan:[58,"Khoảng 2.150 căn, 3 tòa 37 tầng, cạnh Masteri Lakeside và hàng chục tòa Vinhomes: nguồn cung cùng loại trong khu lớn.",[["Quy mô","khoảng 2.150 căn, 3 tòa"],["Tin rao bán","khoảng 35 tin"]]],
    tk:[52,"Chưa bàn giao, bán lại bằng chuyển nhượng HĐMB; 2PN nhỏ có nhiều tin cắt lỗ cạnh tranh trực tiếp.",[["Tin rao bán","khoảng 35 tin"],["Tin ghi cắt lỗ","khoảng 12/35 tin"]]],
    tang:[62,"Có cửa mua dưới giá HĐMB. Dư địa tăng theo bàn giao 2027, cầu Ngọc Hồi, cầu Trần Hưng Đạo.",[["Bàn giao","dự kiến quý 2/2027"]]],
    sp:[66,"2PN 54–64 m² tổng tiền khoảng 3,3–4,75 tỷ; 3PN khoảng 5,2–7,1 tỷ.",[["2PN","khoảng 3,3–4,75 tỷ"],["3PN","khoảng 5,2–7,1 tỷ"]]],
    phap:[78,"Mua chuyển nhượng HĐMB, CĐT xác nhận; 3 tòa đã cất nóc 5/2026, dự kiến bàn giao quý 2/2027.",[["Hình thức","chuyển nhượng HĐMB"],["Bàn giao","dự kiến quý 2/2027"]]],
    dong:[40,"Chưa có tiền thuê tới khi bàn giao; chưa có tin cho thuê để biết giá thuê thật.",[["Lãi vay thả nổi","khoảng 13–16%/năm"]]]},
 big:"CÂN NHẮC, chọn đúng căn: CĐT nước ngoài, đã cất nóc, có cửa mua dưới giá HĐMB; 2PN nhỏ đang nhiều tin cắt lỗ.",
 text:"Dự án đầu tiên của CapitaLand ở phía Đông Hà Nội, nằm trong Ocean Park 1, 3 tòa đã cất nóc, dự kiến bàn giao 2027. Thị trường chuyển nhượng đang yếu: nhiều chủ bán dưới giá HĐMB, người mua có cửa trả giá nhưng giá bán lại ngắn hạn chưa ổn định.",
 fit:{"Đầu tư tăng giá":"Mua dưới giá HĐMB là có biên nếu giá hồi về giá gốc sau bàn giao; cần giữ qua 2027, không hợp lướt sóng.","Mua cho thuê":"Chỉ có tiền thuê sau bàn giao; chưa có tin cho thuê để biết giá thuê thật.","Mua để ở":"Hợp nếu cần nhà khoảng 2027: căn mới, CĐT nước ngoài, nhiều tiện ích, giá chuyển nhượng mềm hơn giá gốc."},
 buy:[["ok","3PN 83–108 m²: căn để ở, ít tin cắt lỗ hơn."],["ok","Tòa Premier: thoáng, view biển hồ, giá rao cao nhất."],["warn","2PN 54 m²: nhiều tin cắt lỗ 400–700 triệu."]],
 risk:["Mua chuyển nhượng HĐMB: kiểm tra HĐMB gốc, số tiền bên bán đã đóng, khoản vay đang có, xác nhận của CĐT.","Khi nhận nhà còn đóng CĐT khoảng 45% cộng VAT, bảo trì.","Nhiều tin cắt lỗ: giá bán lại ngắn hạn chưa ổn định."],
 comp:[["Masteri Lakeside","Chung cư chuyển nhượng","63–80 tr/m²","ngang","Cùng khu, cùng chưa bàn giao, thương hiệu Masteri.","Gia Lâm, Hà Nội"],
  ["Vinhomes Ocean Park 1 (các tòa Vinhomes)","Chung cư bán lại","45–80 tr/m²","thap","Đã bàn giao, cư dân đông, giá mềm hơn.","Gia Lâm, Hà Nội"]],
 src:[["CapitaLand – trang chính thức The Senique Hanoi","https://www.capitaland.com/sites/theseniquehanoi/vn/index.html"],["Batdongsan – bán căn hộ The Senique Hanoi","https://batdongsan.com.vn/ban-can-ho-chung-cu-chung-cu-the-senique-hanoi"]],
 q15:Object.assign({},(OP1&&OP1.q15)||{}),
 u:{sale:43,rentN:0,units:{"2PN":{p:[3.55,4.75],k:"warn"},"3PN":{p:[5.2,7.1],k:"ok"}}}
});

if(DEEP){
 if(DEEP.cl) DEEP.cl.sen=DEEP.cl.op1||"Hà Nội phía Đông";
 if(DEEP.city&&DEEP.city.hn&&!DEEP.city.hn.includes("sen")) DEEP.city.hn.push("sen");
 if(DEEP.infra&&DEEP.infra.op1) DEEP.infra.sen=DEEP.infra.op1;
 if(DEEP.views&&DEEP.views.op1) DEEP.views.sen=DEEP.views.op1;
}

window.DXT_PROFILE = window.DXT_PROFILE || {};
window.DXT_PROFILE.sen = {
 kinds: ["hi"],
 updated: "31/12/2026",
 short: "SEN",
 devWord: "của CapitaLand",
 handed: false,
 handover: "dự kiến quý 2/2027",
 handoverShort: "3 tòa đã cất nóc 5/2026; dự kiến quý 2/2027",
 handoverNote: "Theo trang tiến độ CapitaLand: khởi công 10/2024, cất nóc cả 3 tòa 5/2026, tháng 10/2026 đang hoàn thiện căn hộ, sơn ngoài, cảnh quan; nhà để xe dự kiến hoạt động 2027. Trang phân phối ghi tòa The Senique I bàn giao dự kiến quý 2/2027; một số nguồn ghi 8/2027. CapitaLand công bố khi khởi công: hoàn thành năm 2027. CĐT chưa công bố ngày bàn giao chính thức từng tòa.",
 priceDate: "12/2026",
 priceLbl: "tin rao chuyển nhượng Batdongsan 12/2026",
 payNames: {cn: "giá chuyển nhượng"},
 baseKey: "cn",
 cashKey: "cn",
 resale: "Giá chuyển nhượng là giá trọn gói: bạn trả bên bán phần họ đã đóng CĐT (khoảng 50% HĐMB, trừ phần họ chịu lỗ), rồi tự đóng CĐT khoảng 45% cộng VAT, bảo trì khi nhận nhà và 5% khi nhận sổ. Hỏi xem HĐMB gốc để biết mức giảm thật.",
 buyWord: "Mua chuyển nhượng",
 priceWord: "giá rao chuyển nhượng",
 altTxt: "Masteri Lakeside cùng khu, cùng chưa bàn giao",
 pay: {
  plans: {
   tts: {name: "Mua chuyển nhượng, trả thẳng", price: "cn", note: "Trả bên bán phần họ đã đóng (khoảng một nửa giá), phần còn lại đóng thẳng CĐT theo HĐMB khi nhận nhà và khi nhận sổ.",
    steps: [[0.10, "Đặt cọc khi ký thỏa thuận chuyển nhượng với bên bán: khoảng 10%"], [0.35, "Ký văn bản chuyển nhượng HĐMB có CĐT xác nhận: trả bên bán phần còn lại, khoảng 35% (khoảng 1 tháng sau cọc)"], [0.50, "Nhận nhà (dự kiến quý 2/2027): đóng CĐT khoảng 45% HĐMB cộng VAT, kinh phí bảo trì 2%"], [0.05, "Nhận sổ: đóng CĐT 5% cuối"]]},
   v70: {name: "Mua chuyển nhượng, vay ngân hàng 70% (tự thu xếp)", price: "cn", loan: 0.7, note: "Gói hỗ trợ lãi của CĐT gắn với HĐMB bên bán, chỉ chuyển sang bạn nếu CĐT và ngân hàng đồng ý. Hỏi rõ bên bán đang vay bao nhiêu và có tất toán trước khi ký không.",
    steps: [[0.10, "Đặt cọc khi ký thỏa thuận chuyển nhượng: bạn đóng 10%"], [0.20, "Ký văn bản chuyển nhượng HĐMB: bạn đóng thêm 20%"], [0.70, "Ngân hàng giải ngân 70% (thế chấp HĐMB nhận chuyển nhượng), gồm phần đóng CĐT khi nhận nhà", 1]]}
  },
  steps: [[0.10, "Đặt cọc: khoảng 10%"], [0.35, "Ký chuyển nhượng HĐMB: khoảng 35%"], [0.50, "Nhận nhà: đóng CĐT khoảng 45% cộng VAT, bảo trì"], [0.05, "Nhận sổ: 5%"]],
  perks: ["Ưu đãi gốc (hỗ trợ lãi, chiết khấu, quà) đi theo HĐMB của bên bán: hỏi rõ phần nào còn được hưởng"],
  /* ký khoảng 01/2027; nhận nhà khoảng tháng 5 sau khi ký (quý 2/2027, theo trang phân phối); sổ tính tạm tháng 12 */
  mo: {tts: [0, 1, 5, 12], v70: [0, 1, 1]},
  hand: 5,
  free: {v70: 1},
  cap: 0.085,
  self: [9, 12], after: 10, yrs: 25,
  selfName: "Mua chuyển nhượng, tự vay ngân hàng phần còn thiếu",
  selfTxt: "Bạn tự vay ngân hàng phần còn thiếu. Hỏi trước ngân hàng có nhận thế chấp HĐMB nhận chuyển nhượng không; bên bán đang vay thì phải tất toán hoặc chuyển khoản vay trước khi ký.",
  ttsNeed: "khoảng một nửa trong 1 tháng, phần còn lại khi nhận nhà",
  ttsCK: "giá trọn gói, không có chiết khấu của CĐT",
  noCK: true,
  cashName: "mua chuyển nhượng trả thẳng",
  maxTxt: "theo mức ngân hàng thường cho vay",
  ttsDays: "Khoảng 1 tháng cho phần trả bên bán",
  foot: "Giá căn là giá rao chuyển nhượng (Batdongsan 12/2026), chưa phải giá giao dịch; nhiều tin cắt lỗ nên trả giá thấp hơn. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân. Nhận nhà tính tạm khoảng tháng {H} sau khi ký (quý 2/2027 theo trang phân phối).",
  src: "Tin rao chuyển nhượng The Senique Hanoi trên Batdongsan 12/2026 (giá rao); tiến độ thanh toán HĐMB theo trang phân phối tòa The Senique I; lãi ưu đãi thị trường 12/2026"
 },
 fin: {loan: 0.7, years: 25, rates: [8.5, 10, 13], zeroTxt: "không có lãi 0% của CĐT (gói hỗ trợ đi theo HĐMB bên bán)", note: "Mua chuyển nhượng The Senique: ngân hàng có thể cho vay tới khoảng 70% giá trị, thế chấp HĐMB nhận chuyển nhượng; sau khi nhận nhà, có sổ thì thế chấp sổ."},
 nearbyArea: "căn hộ trong Vinhomes Ocean Park 1, cách The Senique dưới 1,5 km",
 nearby: [
  {n: "Masteri Lakeside", at: "Vinhomes Ocean Park 1, Gia Lâm", km: 1, st: "Chưa bàn giao, chuyển nhượng HĐMB", m: [63, 80], p2: [4.2, 5.55], tip: "Cùng khu, cùng đang bán chuyển nhượng, nhiều tin cắt lỗ."},
  {n: "Masteri Waterfront", at: "Vinhomes Ocean Park 1, Gia Lâm", km: 1.5, st: "Đã bàn giao 2023–2024", m: [60, 68], p2: [3.3, 4.5], r2: [10, 13], tip: "Đã có cư dân, giá rao thấp hơn."},
  {n: "Vinhomes Ocean Park 1 (các tòa Vinhomes)", at: "Gia Lâm, Hà Nội", km: 1, st: "Đã bàn giao từ 2020", m: [45, 80], p2: [2.5, 4.95], r2: [6, 12], tip: "Cùng đại đô thị, giá mềm hơn."}
 ],
 nearbyNote: "Giá là giá rao trên Batdongsan (12/2026), đơn giá theo diện tích ghi trên tin rao.",
 nbRead: "Đơn giá rao chuyển nhượng The Senique so với mặt bằng rao bán quanh khu (bình quân khoảng {avg} tr/m²): từ {lo} tới {hi}. Ngang dự án mới cùng khu, cao hơn căn đã bàn giao.",
 twWord: "tòa",
 zone: "The Senique Hanoi có 3 tòa 37 tầng, khoảng 2.150 căn: The Senique I (726 căn), The Senique II, The Senique Premier (thoáng nhất, tầng 20 có bể bơi bốn mùa, giá rao cao nhất). Lô B6-CT02, giữa đường Đại Tây Dương và Biển Hồ 6, gần Vincom Mega Mall. Mua bằng chuyển nhượng HĐMB",
 pm: [60, 74],
 pmCmp: [60, 74],
 pmNote: "đơn giá rao chuyển nhượng The Senique khoảng 60–74 triệu/m² (Batdongsan 12/2026), tùy tòa, tầng, căn góc; penthouse khoảng 90–99 triệu/m²",
 pmTxt: "khoảng 60–74 tr/m²",
 giaMets: [["The Senique chuyển nhượng (rao)", "khoảng 60–74 tr/m², nhiều tin cắt lỗ"], ["Giá mở bán (trang phân phối)", "từ khoảng 68 tr/m², chưa VAT"], ["Masteri Lakeside chuyển nhượng", "khoảng 63–80 tr/m²"], ["Vinhomes OP1 bán lại", "khoảng 45–80 tr/m²"]],
 /* chia theo tòa: đọc nội dung từng tin rao (35 tin, 21/12/2026), 21 tin ghi rõ tòa (Sen 1 / Senique I, Sen 2 / Senique II, SP / Premier).
    Dòng chưa có tin ghi đúng tòa thì dùng khoảng giá cả dự án và ghi rõ trong note. */
 towers: {
  SI: {name: "Tòa The Senique I", per: 0, short: "37 tầng, 726 căn, giá rao thấp nhất 3 tòa",
   info: "37 tầng, 726 căn, 8–24 căn/sàn, 12 thang máy chia 2 cánh; tòa duy nhất có 1PN 42 m² (tầng 2–19). Giáp đường Đại Tây Dương (40 m) phía Đông Bắc. Tin rao 12/2026: giá thấp nhất 3 tòa, nhiều tin 2PN 54 m² cắt lỗ.",
   nice2: "2PN 54 m² hướng Đông Nam, tầng trung",
   units: {
    "1BR+": {a: [42, 42], k: "warn", t: "1PN", kh: [70, "1PN 42 m² chỉ có ở tòa I, tầng 2–19; tin rao 12/2026 chưa có căn 1PN có giá.", "0 tin rao 12/2026"], note: "Trang CĐT có 1PN 42 m² (tầng 2–19 tòa I). Chưa có tin chuyển nhượng 1PN có giá trong đợt xem 12/2026."},
    "2BR": {a: [54, 55], k: "warn", t: "2PN 54 m²", g: {cn: [3.55, 4]}, cut: 2, note: "Tin ghi tòa I: 2 tin 54 m² 3,55 tỷ (có tin trục 10 Tây Bắc tầng trung), đều ghi cắt lỗ khoảng 700 triệu, 54 m² Đông Nam tầng trung 4 tỷ. Cả dự án 11 tin 2PN 54–55 m², 8 tin ghi cắt lỗ; thấp nhất 3,28 tỷ (tin không ghi tòa)."},
    "2BR+": {a: [64, 81], k: "ok", t: "2PN 64–81 m²", g: {cn: [4.3, 4.75]}, note: "Chưa có tin 2PN 64–81 m² ghi rõ tòa I; khoảng giá cả dự án (64 m² khoảng 4,29–4,75 tỷ; ngày 31/12 có 4 tin 4,29, 4,49, 4,55 (65 m², ghi cắt lỗ 500 triệu) và 4,75 tỷ (lô góc))."},
    "3BR": {a: [83, 108], k: "ok", g: {cn: [5.8, 6.3]}, cut: 1, note: "Tin ghi tòa I: 96,8 m² tầng 9 view công viên 5,81 tỷ (ghi cắt lỗ), 101,5 m² tầng thấp ban công Tây Bắc 6,2 tỷ, thêm 1 tin 101,5 m² 6,3 tỷ (25/12). Thấp hơn tòa II và Premier cùng diện tích."},
    "Duplex": {a: [117, 190], k: "warn", t: "Duplex", g: {cn: [10.2, 11.2]}, cut: 1, note: "Tin ghi tòa I: 133,7 m² ban công Đông Nam view biển hồ 10,2 tỷ (ghi cắt lỗ 1,5 tỷ), 147 m² tầng 2x 11,2 tỷ. Ít tin, tệp mua hẹp."},
    "Penthouse": {a: [153, 188], k: "warn", t: "Penthouse 4PN", kh: [80, "4PN chỉ ở tầng 37, rất ít căn; chưa có tin rao 4PN tòa I có giá.", "0 tin rao tòa I"], note: "Chưa có tin chuyển nhượng 4PN tòa I; tòa II có 2 tin 13,8–17,5 tỷ."}
   },
   faces: [
    ["Ban công Đông Nam", 84, "Theo tin rao: hướng mát, nhìn biển hồ, công viên."],
    ["Ban công Tây Bắc", 72, "Nắng chiều; giá rao thấp hơn."],
    ["View nội khu, bể bơi", 78, "Yên tĩnh, nhìn bể bơi 50 m và vườn nội khu."],
    ["Mặt đường Đại Tây Dương", 66, "Đường 40 m: thoáng nhưng ồn, bụi."]
   ]},
  SII: {name: "Tòa The Senique II", per: 0, short: "37 tầng, giá rao giữa tòa I và Premier",
   info: "37 tầng, cạnh tòa I (phía Đông Nam). Tin rao 12/2026: 3PN ban công Đông Nam view biển hồ, hồ Đảo Cọ rao cao hơn tòa I; có tin 4PN tầng 37.",
   nice2: "2PN 64 m² hoặc 3PN ban công Đông Nam view biển hồ",
   units: {
    "2BR": {a: [54, 55], k: "warn", t: "2PN 54 m²", g: {cn: [3.3, 4]}, cut: 2, note: "Tin tòa II: 54 m² tầng 5 view bể bơi 50 m, giá thỏa thuận, ghi giảm 20% giá gốc; tin mới 29/12: 55 m² Đông Nam 3,72 tỷ, ghi cắt lỗ. Tin mới 22/12/2026: 54,4 m² tòa Sen 2 view bể bơi 3,4 tỷ, ngày 31/12 hạ còn 3,3 tỷ (khoảng 61 tr/m²). Mới 2 tin có giá: dùng khoảng cả dự án (3,3–4 tỷ)."},
    "2BR+": {a: [64, 81], k: "ok", t: "2PN 64–81 m²", g: {cn: [4.3, 4.75]}, note: "Chưa có tin 2PN 64–81 m² ghi rõ tòa II; khoảng giá cả dự án (64 m² khoảng 4,29–4,75 tỷ; ngày 31/12 có 4 tin 4,29, 4,49, 4,55 (65 m², ghi cắt lỗ 500 triệu) và 4,75 tỷ (lô góc))."},
    "3BR": {a: [83, 108], k: "ok", g: {cn: [4.9, 8.5]}, cut: 1, note: "Tin ghi tòa II: 83,2 m² Tây Bắc tầng trung 4,9 tỷ (hôm trước 4,99); 96,8 m² Đông Nam view hồ Đảo Cọ 7,1 tỷ (ghi cắt lỗ 10%); 101,5 m² Đông Nam tầng trung view biển hồ 7,55 tỷ; 101 m² view hồ điều hòa 8,5 tỷ."},
    "Duplex": {a: [117, 190], k: "warn", t: "Duplex", g: {cn: [10.2, 13.5]}, note: "Chưa có tin duplex ghi rõ tòa II; khoảng giá cả dự án 10,2–13,5 tỷ (3 tin, 134–148 m²; tin 117 m² 7,6 tỷ đã gỡ)."},
    "Penthouse": {a: [153, 188], k: "warn", t: "Penthouse 4PN", g: {cn: [13.8, 17.5]}, note: "Tin ghi tòa II: 153,6 m² ban công Tây Bắc view đảo Ngọc Trai 13,8 tỷ, 177,5 m² ban công Đông Nam 17,5 tỷ (90–99 tr/m²). Chỉ tầng 37, tệp mua rất hẹp."}
   },
   faces: [
    ["Ban công Đông Nam, view biển hồ", 88, "Theo tin rao: hướng mát, nhìn biển hồ, hồ Đảo Cọ; giá rao cao hơn."],
    ["Ban công Tây Bắc, view đảo Ngọc Trai", 74, "Thoáng nhưng nắng chiều."],
    ["View nội khu, bể bơi", 78, "Yên tĩnh, nhìn bể bơi 50 m."]
   ]},
  SP: {name: "Tòa The Senique Premier", per: 0, short: "37 tầng, thoáng, view đẹp, giá rao cao nhất",
   info: "37 tầng, tòa cao cấp nhất, tầng 20 có bể bơi bốn mùa, gym trên mái, vườn BBQ. Thoáng, view biển hồ: tin rao 12/2026 cùng diện tích cao hơn tòa I khoảng 0,5–2 tỷ (3PN 101,5 m²: Premier 8,2 tỷ, tòa I 6,2 tỷ).",
   nice2: "2PN 64–81 m² hoặc 3PN ban công Đông Nam view biển hồ, tầng cao",
   units: {
    "2BR": {a: [54, 55], k: "warn", t: "2PN 54 m²", g: {cn: [4.49, 4.49]}, cut: 1, note: "Tin ghi tòa Premier: 54 m² hướng Đông Nam 4,49 tỷ, ghi cắt lỗ 700 triệu. 1 tin, cần so thêm."},
    "2BR+": {a: [64, 81], k: "ok", t: "2PN 64–81 m²", g: {cn: [4.49, 6.5]}, cut: 1, note: "Tin ghi tòa Premier: 64 m² Đông Nam 4,49 tỷ (ghi cắt lỗ 700 triệu so với giá gốc), 81,3 m² 6,5 tỷ (bao phí)."},
    "3BR": {a: [83, 108], k: "ok", g: {cn: [6, 8.2]}, cut: 1, note: "Tin ghi tòa Premier: 84,9 m² trần 3,3 m 6 tỷ (ghi cắt lỗ 1 tỷ), 84 m² 6,27 tỷ (bán gấp), 101,5 m² ban công Đông Nam view biển hồ 8,2 tỷ (tin này đã gỡ ngày 26/12, giữ giá cũ)."},
    "Duplex": {a: null, k: "warn", t: "Duplex", kh: [84, "Duplex Premier rất ít căn; tin rao 12/2026 chưa có duplex Premier có giá.", "0 tin rao Premier"], note: "Chưa có tin chuyển nhượng duplex tòa Premier."},
    "Penthouse": {a: null, k: "warn", t: "Penthouse 4PN", kh: [84, "4PN chỉ ở tầng 37, rất ít căn; chưa có tin 4PN Premier có giá.", "0 tin rao Premier"], note: "Chưa có tin chuyển nhượng 4PN tòa Premier."}
   },
   faces: [
    ["Ban công Đông Nam, view biển hồ", 90, "Theo tin rao: thoáng nhất dự án, nhìn biển hồ; giá rao cao nhất."],
    ["Ban công Tây Bắc", 76, "Thoáng nhưng nắng chiều."],
    ["View nội khu", 78, "Nhìn vườn nội khu, bể bơi."]
   ]}
 },
 facesNote: "Hướng, view theo tin rao và trang phân phối (chưa có mặt bằng tầng chính thức có số căn); xem bản vẽ trong HĐMB và hỏi CĐT.",
 floors: {
  "Tầng thấp (dưới tầng 8)": [72, "gần sân vườn, tiện đi lại nhưng nhìn gần, ồn hơn"],
  "Tầng trung (8–20)": [84, "view thoáng, giá vừa"],
  "Tầng cao (trên tầng 20)": [88, "nhìn xa ra biển hồ và khu đô thị"]
 },
 phap: [78, "Mua bằng chuyển nhượng HĐMB (bên bán đã ký HĐMB với CĐT, CĐT xác nhận chuyển nhượng). Sở hữu lâu dài cho người Việt theo tin rao, trang phân phối. Pháp nhân dự án thuộc CapitaLand: xem tên trên HĐMB. Chưa bàn giao, chưa có sổ.",
  [["Hình thức", "chuyển nhượng HĐMB"], ["Thời hạn sở hữu", "lâu dài (người Việt)"]]],
 gate: "Pháp lý: nhận chuyển nhượng HĐMB; kiểm tra HĐMB gốc, khoản vay của bên bán và xác nhận của CĐT",
 phapBadge: "Pháp lý: chuyển nhượng HĐMB",
 cdt: [88, "CapitaLand Development (Singapore) cùng Nomura Real Estate, Mitsubishi Estate (Nhật Bản). CapitaLand đã bàn giao nhiều dự án ở TP.HCM và Hà Nội; đây là dự án đầu tiên ở phía Đông Hà Nội. Tiến độ công bố hằng tháng, cất nóc sau 20 tháng.",
  [["Phát triển", "CapitaLand, Nomura, Mitsubishi Estate"], ["Tiến độ", "cất nóc 5/2026"]]],
 xd: [82, "Thiết kế đạt chứng nhận công trình xanh EDGE (12/2025). Trần cao khoảng 3,3 m theo tin rao. Xem căn mẫu, danh mục bàn giao trong HĐMB.",
  [["Chứng nhận", "EDGE (12/2025)"], ["Tiến độ", "hoàn thiện căn hộ (10/2026)"]]],
 vitri: [72, "Lô B6-CT02 trong Ocean Park 1, giữa đường Đại Tây Dương (40 m) và Biển Hồ 6, gần Vincom Mega Mall và biển hồ Crystal Lagoon. Tới Hồ Gươm khoảng 15 km, khoảng 35 phút lái xe (cùng khu Masteri, Google Maps 12/2026).",
  [["Tới Hồ Gươm", "khoảng 15 km, 35 phút"], ["Vị trí", "Đại Tây Dương x Biển Hồ 6"]]],
 center: {v: "Hồ Gươm khoảng 35 phút", s: "khoảng 15 km lái xe; giờ cao điểm lâu hơn"},
 infra: [
  ["Cầu", "Cầu Ngọc Hồi (Vành đai 3,5) nối Thanh Trì – Gia Lâm", 6, "build:2027", "khoảng 25,5% (10/2026), mục tiêu 7/2027"],
  ["Cầu", "Cầu Trần Hưng Đạo (Hoàn Kiếm – Long Biên)", 10, "build:2027", "đang thi công"],
  ["Cầu", "Cầu Vĩnh Tuy 2", 6, "run", "thông xe 2023"],
  ["Cao tốc", "Cao tốc Hà Nội – Hải Phòng", 1, "run", "đang khai thác"],
  ["Đại học", "Đại học VinUni, Học viện Nông nghiệp Việt Nam", 1.5, "run", "đang hoạt động"],
  ["Thương mại", "Vincom Mega Mall Ocean Park, bệnh viện Vinmec", 0.5, "run", "trong khu"],
  ["Trường học", "Trường Vinschool và trường học trong khu", 1, "run", "trong khu"],
  ["Khu công nghiệp", "Các KCN Phố Nối, Như Quỳnh (Hưng Yên)", 15, "run", "nguồn người thuê là chuyên gia, kỹ sư"]
 ],
 ngoai: [84, "Đại đô thị Ocean Park 1 đã vận hành đủ: Vincom Mega Mall, Vinmec, Vinschool, VinUni, biển hồ, phố thương mại trong bán kính 1–2 km."],
 qh: [74, "Hạ tầng lớn quanh khu đã chạy (cao tốc Hà Nội – Hải Phòng, cầu Vĩnh Tuy 2). Sắp tới: cầu Ngọc Hồi, cầu Trần Hưng Đạo (dự kiến 2027)."],
 noi: [86, "Hơn 100 tiện ích trong nhà và ngoài trời theo CĐT: bể bơi 50 m, bể bơi bốn mùa tầng 20 tòa Premier, gym, phòng chiếu phim, phòng golf 3D, sân chơi trẻ em, vườn BBQ, vườn trên cao, không gian làm việc chung; khu nội khu có kiểm soát ra vào.",
  [["Tiện ích riêng", "hơn 100 tiện ích (CĐT)"], ["Diện tích đất", "khoảng 2,1 ha"]]],
 cd: [78, "Người sẽ ở: gia đình trẻ phía Đông, người từ nội đô chuyển sang, chuyên gia, người nước ngoài làm ở KCN Hưng Yên. Tổng tiền khoảng 3,5–17,5 tỷ nên cộng đồng thu nhập khá; chưa có cư dân."],
 lapnay: [50, "Chưa bàn giao: dự kiến nhận nhà quý 2/2027; chưa ở hay cho thuê được ngay."],
 laptl: [74, "Ocean Park 1 đã đông dân: khi bàn giao, The Senique lấp đầy nhanh hơn dự án ở khu mới. Cạnh tranh người ở và người thuê với Masteri Lakeside bàn giao cùng thời gian."],
 cpshFee: [27700, 27700],
 cpsh: [62, "Phí 2 lớp như các dự án không phải Vinhomes trong Ocean Park: phí quản lý trong tòa khoảng 23.000 đ/m²/tháng (miễn 2 năm đầu theo chính sách bán hàng), cộng phí khu đô thị ngoài tòa khoảng 4.700 đ/m²/tháng (chưa VAT). Đắt hơn căn Vinhomes cùng khu (Sapphire thực đóng khoảng 8.000, Zurich 16.000, Beverly, London, Paris 20.000), ngang Masteri Waterfront (22.700–23.200 cộng 4.700). Tính thêm gửi xe, bảo trì 2% khi nhận nhà."],
 cpshNote: "Mức phí theo trang tổng hợp phí Ocean Park (khoảng 10/2025), chưa VAT. Đơn vị vận hành: CapitaLand chưa công bố. Các dự án CapitaLand ở Hà Nội trước đây đều thuê đơn vị chuyên nghiệp vận hành trong tòa (Mulberry Lane: PMC; Seasons Avenue: Savills), không giao Vinhomes. Dự án không phải Vinhomes trong Ocean Park như Masteri Waterfront cũng vậy: trong tòa do đơn vị của CĐT vận hành, cư dân đóng thêm phí khu đô thị Ocean Park ngoài tòa. Nên The Senique nhiều khả năng: trong tòa do đơn vị CapitaLand chọn, ngoài tòa theo khu đô thị Ocean Park (chưa có văn bản xác nhận). Liên hệ Nguyễn Tâm để được báo biểu phí và đơn vị vận hành chính thức.",
 gia: [62, "Giá rao chuyển nhượng 12/2026 khoảng 60–74 triệu/m², ngang Masteri Lakeside, cao hơn căn Vinhomes đã bàn giao cùng khu. Trả giá được vì nhiều chủ đang cắt lỗ, nhất là 2PN 54 m²."],
 giaBig: "Dòng căn lớn (3PN): ít tin cắt lỗ hơn dòng 2PN nhỏ.",
 tk: [52, "Trước bàn giao chỉ bán lại được bằng chuyển nhượng HĐMB (có thủ tục, phí). Khoảng 43 tin rao bán 12/2026, khoảng 1/3 ghi cắt lỗ: bán lại ngắn hạn phải cạnh tranh giá."],
 who: {
  small: "Người mua lại 1PN: người trẻ, nhà đầu tư cho thuê chuyên gia, sinh viên VinUni.",
  mid: "Người mua lại 2PN: gia đình trẻ phía Đông Hà Nội, người từ nội đô chuyển sang cần không gian xanh.",
  big: "Người mua lại 3PN: gia đình có con, nhiều thế hệ, mua để ở lâu dài. Tệp hẹp hơn nhưng ít người bán."
 },
 whoLive: {
  small: "Người mua lại 1PN: người trẻ, người độc thân làm ở phía Đông Hà Nội.",
  mid: "Người mua lại 2PN: gia đình trẻ, người từ nội đô chuyển sang cần tiện ích đủ.",
  big: "Người mua lại 3PN: gia đình có con, nhiều thế hệ, mua để ở lâu dài."
 },
 whoU: {
  "Duplex": "Người mua lại Duplex: gia đình tài chính mạnh muốn căn rộng 2 tầng. Tệp hẹp, ít tin mua bán: bán lại có thể lâu. Người thuê: rất ít, người đủ tiền thường mua luôn hoặc ở biệt thự trong Ocean Park nếu thích rộng.",
  "Penthouse": "Người mua lại Penthouse: gia đình tài chính mạnh muốn căn đặc biệt trên cao. Tệp rất hẹp: bán lại có thể lâu. Người thuê: rất ít, người đủ tiền thường mua luôn hoặc ở biệt thự trong Ocean Park nếu thích rộng."
 },
 khanTxt: [56, "Khoảng 2.150 căn, 3 tòa, cạnh Masteri Lakeside và hàng chục tòa Vinhomes: nhiều căn cùng loại; 12/2026 nhiều tin cắt lỗ cạnh tranh."],
 bigHold: [6, "Căn lớn (3PN) giữ giá tốt hơn: đa phần người mua để ở nên ít người bán cắt lỗ."],
 nice2: "2PN 64 m² góc, ban công Đông Nam, tầng trung trở lên; tránh 2PN nhìn đường lớn",
 chuky: [70, "Thị trường 12/2026: lãi vay thả nổi khoảng 13–16%/năm. Chủ mua đợt đầu sắp phải đóng khoảng 45% khi nhận nhà nên nhiều tin bán dưới giá HĐMB: thời điểm có lợi cho người mua có tiền sẵn."],
 vonNote: "Mua chuyển nhượng: không có chính sách vay của CĐT cho người mua lại; ngân hàng thường cho vay tới khoảng 70%, thế chấp HĐMB nhận chuyển nhượng.",
 tang: [64, "Nhìn 3–5 năm tới. (1) Mua dưới giá HĐMB: nếu giá hồi về giá gốc khi đã bàn giao, có cư dân thì có biên. (2) Hạ tầng: cầu Ngọc Hồi, cầu Trần Hưng Đạo (dự kiến 2027). (3) Rủi ro: nhiều chủ cùng bán, giá chưa ổn định ngắn hạn.",
  [["Bàn giao", "dự kiến quý 2/2027"], ["Cầu Ngọc Hồi", "mục tiêu 7/2027"]]],
 rentNear: {
  "1BR+": "Masteri Waterfront 1PN+ 43–48 m² 7,5–9 triệu/tháng (10 tin); The Zurich 1PN+ 43–48 m² 6–7,5 triệu/tháng (4 tin) (Batdongsan 28/12/2026)",
  "2BR": "Masteri Waterfront 2PN 55–62 m² 10–13 triệu/tháng (6 tin, Batdongsan 28/12/2026)",
  "2BR+": "Masteri Waterfront 2PN+ 63–65 m² 10–12 triệu/tháng (8 tin); Masteri Lakeside 2PN 63,3 m² 12 triệu/tháng (tin cho thuê đầu tiên); The Zurich 2PN 63–73 m² 9–10 triệu/tháng (3 tin) (Batdongsan 28/12/2026)",
  "3BR": "Masteri Waterfront 3PN 75–80 m² 15–18 triệu/tháng (5 tin); The Zurich 3PN 80–104 m² 14–19 triệu/tháng (4 tin) (Batdongsan 28/12/2026)"
 },
 rr: [80, "Đánh giá tại thời điểm nhận nhà (dự kiến quý 2/2027). Tiến độ: đã cất nóc 5/2026, CĐT công bố tiến độ hằng tháng nên rủi ro chậm thấp. Rủi ro chính: giấy tờ của bên bán (HĐMB, số tiền đã đóng, khoản vay) và khoản phải đóng CĐT khoảng 45% khi nhận nhà."],
 rrRate: "Khoản vay ngân hàng tự thu xếp: lãi ưu đãi cố định khoảng 5,8–10%/năm trong 12–36 tháng đầu (thị trường 12/2026), sau đó thả nổi khoảng 13–16%/năm.",
 giugia: [70, "CĐT nước ngoài, căn mới trong Ocean Park 1 đã đông dân. Nhưng 12/2026 khoảng 1/3 tin rao ghi cắt lỗ: giá ngắn hạn chưa giữ được, chỉ nên kỳ vọng giữ giá dài hạn sau bàn giao."],
 buy: [
  ["ok", "3BR khoảng 5,2–7,1 tỷ (tòa I khoảng 5,8–6,3, tòa II 4,9–8,5, Premier 6–8,2): căn để ở, ít tin cắt lỗ hơn; chọn ban công Đông Nam view biển hồ."],
  ["ok", "2BR+ 64 m² khoảng 4,3–4,75 tỷ: 2 phòng ngủ rộng hơn, căn góc."],
  ["warn", "2BR 54 m² khoảng 3,3–4 tỷ: 8/11 tin ghi cắt lỗ 400–700 triệu; chỉ mua khi trả được giá thấp."],
  ["warn", "1BR+ (1PN 42 m²): chưa có tin rao có giá."],
  ["warn", "Duplex khoảng 10,2–13,5 tỷ: ít tin, tệp mua hẹp."],
  ["warn", "Penthouse khoảng 13,8–17,5 tỷ: rất ít căn, tệp mua rất hẹp."]
 ],
 risk: [
  "Mua chuyển nhượng HĐMB: kiểm tra HĐMB gốc, số tiền bên bán đã đóng CĐT, khoản vay đang có, xác nhận chuyển nhượng của CĐT; đặt cọc có điều khoản hoàn cọc nếu CĐT không xác nhận.",
  {cash: "Trả thẳng: chỉ thanh toán phần lớn cho bên bán khi đã ký văn bản chuyển nhượng có xác nhận của CĐT; chuẩn bị khoảng 45% cộng VAT để đóng CĐT khi nhận nhà.", loan: "Không có lãi 0% của CĐT: bạn chịu lãi ngân hàng ngay từ khi giải ngân. Hỏi ngân hàng có cho vay HĐMB nhận chuyển nhượng không, hoặc CĐT có cho chuyển gói hỗ trợ lãi của bên bán không."},
  "Nhiều tin cắt lỗ: giá bán lại ngắn hạn chưa ổn định; so ít nhất 3–5 căn cùng loại và đòi xem HĐMB gốc.",
  "Hỏi CĐT mốc bàn giao đúng tòa (trang phân phối ghi quý 2/2027 cho tòa I, nguồn khác ghi 8/2027).",
  "Hỏi ai chịu thuế TNCN 2%, phí công chứng, phí chuyển nhượng; kinh phí bảo trì 2% đóng khi nhận nhà."
 ],
 pick: "Đẹp nhất là 3PN hoặc 2PN 64 m² góc, ban công Đông Nam nhìn biển hồ, từ tầng trung trở lên. Tránh căn sát đường Đại Tây Dương và 2PN 54 m² đang bị cắt lỗ nhiều nếu không trả được giá thấp.",
 src: [["CapitaLand – khởi công The Senique Hanoi (17/10/2024)","https://www.capitaland.com/vn/vi/about-capitaland/newsroom/2024/capitaland-development-khi-cong-the-senique-hanoi--d-an-th-ba-c-.html"],
  ["CapitaLand – trang chính thức The Senique Hanoi", "https://www.capitaland.com/sites/theseniquehanoi/vn/index.html"],
  ["CapitaLand – tiến độ xây dựng The Senique Hanoi (tới 10/2026)", "https://www.capitaland.com/sites/theseniquehanoi/vn/progress.html"],
  ["Báo Đầu tư – CapitaLand khởi công dự án 2.150 căn hộ tại Gia Lâm (10/2024)", "https://baodautu.vn/capitaland-khoi-cong-du-an-2150-can-ho-tai-gia-lam-d227696.html"],
  ["Batdongsan – bán căn hộ The Senique Hanoi (xem 21/12/2026)", "https://batdongsan.com.vn/ban-can-ho-chung-cu-chung-cu-the-senique-hanoi"]
 ]
};

/* phí tham khảo trong khu: data/cpsh-ref.js */
})();
