/* Hồ sơ riêng 3 đại đô thị Vinhomes, cập nhật 23/12/2026. Nạp sau profile-ocp23.js, trước cpsh-ref.js.
   - vgpd  Vinhomes Green Paradise (Cần Giờ): thấp tầng Vịnh Tiên, Vịnh Ngọc; dự án con igp Imperia Green Paradise (MIK, đang nhận booking).
   - hlx   Vinhomes Hạ Long Xanh: thấp tầng Thiên Đường Nhiệt Đới 1, Vịnh Bình Minh 1; dự án con srb The Sunrise Bay (căn hộ Vinhomes, chưa thấy văn bản đủ điều kiện bán).
   - oly   Vinhomes Global Centre (tên cũ Olympic, Global Sportia): 4 phân khu A, B, C, D, chưa mở bán; olc là phiếu ẩn cho căn hộ.
   Giá: tin rao Batdongsan (đọc 22–23/12/2026: Green Paradise 148 tin bán, Hạ Long Xanh 122 tin bán) và bảng giá đại lý đăng 11–12/2026.
   Nhiều tin ghi giá đã trừ voucher tới 30%: tách riêng trong note. Không có bảng giá, không có tin thì để trống, không tự ước. Chưa khu nào có cư dân nên không ghi giá thuê. */
(function(){
const D = window.DXT_DATA, DEEP = window.DXT_DEEP, PR = window.DXT_PROFILE;
if(!D||!D.projects||!DEEP||!PR||!PR.lop||!PR.op1||!PR.op1c) return;
const P = D.projects, get = id => P.find(p=>p.id===id), clone = o => JSON.parse(JSON.stringify(o));
const TEL = "liên hệ Nguyễn Tâm để được báo giá thật", BDS = s => "https://batdongsan.com.vn/"+s;
const U = (a,cn,k,note,o) => Object.assign({a, g:{cn}, k, note}, o||{});
/* dòng chưa có giá: s là điểm khan hiếm (nguồn cung lớn thì thấp) */
const NO = (t,why,s) => ({a:null, k:"warn", t, na:"chưa có giá", kh:[s||60, why, "chưa có giá để so"], note:`${why} ${TEL[0].toUpperCase()+TEL.slice(1)}.`});
const fit = (a,b,c,d) => ({"Đầu tư tăng giá":a,"Mua cho thuê":b,"Mua để ở":c,"Tích lũy dài hạn":d});
const LAI = ["Lãi vay thả nổi","khoảng 13–16%/năm"];
const FLO = {"Căn góc":[86,"hai mặt thoáng, giá cao hơn"],"Căn giữa dãy":[74,"giá mềm hơn, ít thoáng hơn"],"Gần mặt nước, công viên":[88,"view đẹp, giữ giá tốt"]};
const WHO = kv => ({small:`Người mua lại liền kề, nhà phố: ${kv}`,mid:"Người mua lại song lập: gia đình khá giả, nhà đầu tư vốn lớn. Tệp hẹp.",big:"Người mua lại đơn lập: chủ doanh nghiệp, người tài chính rất mạnh. Tệp rất hẹp."});

/* ---------- cách trả tiền: hàng CĐT bán qua đại lý, chính sách từ 19/11/2026 ---------- */
function payCdt(c){
 const pay = clone(PR.lop.pay);
 pay.plans.tts = {name:"Mua hàng CĐT, trả thẳng", price:"cn", note:c.ttsNote, steps:[[0.05,`Đặt cọc: ${c.coc}, tạm tính khoảng 5%`],[0.95,"Ký HĐMB và đóng đủ trong khoảng 30 ngày: 95%"]]};
 pay.plans.v70 = {name:"Mua hàng CĐT, vay ngân hàng 70%", price:"cn", loan:0.7, note:c.vNote, steps:[[0.05,`Đặt cọc: ${c.coc}, tạm tính khoảng 5%`],[0.25,"Ký HĐMB: bạn đóng đủ phần vốn tự có, thêm khoảng 25%"],[0.70,"Ngân hàng giải ngân 70%",1]]};
 pay.steps = clone(pay.plans.tts.steps);
 pay.mo = {tts:[0,1], v70:[0,1,1]}; pay.hand = c.hand; pay.free = {v70:1}; pay.cap = 0.045;
 pay.perks = c.perks; pay.ttsNeed = "đủ tiền trong khoảng 30 ngày"; pay.ttsDays = "Khoảng 30 ngày"; pay.cashName = "trả thẳng"; pay.noCK = true; pay.ttsCK = "trả đủ sớm giảm 7,5%, chưa trừ trong giá này";
 pay.selfName = "Tự vay ngân hàng phần còn thiếu"; pay.selfTxt = "Bạn tự vay ngân hàng phần còn thiếu: hỏi trước ngân hàng có nhận thế chấp HĐMB không.";
 pay.maxTxt = "theo mức CĐT hỗ trợ";
 pay.foot = `Giá căn là giá rao và bảng giá đại lý 11–12/2026, chưa phải giá giao dịch. Gói vay 70% tính theo lãi cố định 4,5%/năm trong 24 tháng của chính sách từ 19/11/2026, sau đó thả nổi. Nhận nhà tính tạm khoảng tháng ${c.hand} sau khi ký.`;
 pay.src = c.src;
 return pay;
}

/* ---------- khung hồ sơ thấp tầng ---------- */
const lo = c => Object.assign({
 kinds:["lo"], updated:"23/12/2026", devWord:"của Vinhomes", twWord:"phân khu", handed:false,
 priceDate:"12/2026", priceLbl:"tin rao Batdongsan và bảng giá đại lý 12/2026", payNames:{cn:"giá rao"}, baseKey:"cn", cashKey:"cn", buyWord:"Mua", priceWord:"giá rao",
 nearbyNote:"Giá là giá rao trên Batdongsan (12/2026), đơn giá theo m² đất. Quãng đường lái xe theo Google Maps 24/12/2026.", rentNote:"Batdongsan 12/2026", floors:FLO,
 cdt:PR.op1c.cdt, rrRate:PR.op1c.rrRate, cpshFee:null, cpshNote:"",
 cpsh:[60,"Thấp tầng: phí dịch vụ tính theo m² đất, CĐT chưa công bố biểu phí; chi phí lớn là tự hoàn thiện, bảo trì nhà."],
 bigHold:[0,"Căn lớn ở khu mới ít người mua lại, không giữ giá tốt hơn liền kề."],
 chuky:[60,"Thị trường 12/2026: lãi vay thả nổi khoảng 13–16%/năm, CĐT phải chiết khấu, hỗ trợ lãi để bán: người có tiền sẵn được chọn căn. Không mặc định giá giảm là đáy."]
}, c);

/* ========== 1. VINHOMES GREEN PARADISE (CẦN GIỜ) ========== */
const S_GP = [["NDH – Vinhomes Green Paradise (11/2026)","http://ndh.vn/du-an/vinhomes-green-paradise/"],["Vinhomes Market – Vinhomes Green Paradise Cần Giờ","https://market.vinhomes.vn/du-an/vinhomes-green-paradise-can-gio"],
 ["Batdongsan – nhà đất bán Vinhomes Green Paradise (xem 23/12/2026)",BDS("nha-dat-ban-vinhomes-green-paradise")],
 ["Batdongsan – cho thuê Vinhomes Green Paradise",BDS("nha-dat-cho-thue-vinhomes-green-paradise")],
 ["Trang phân phối – Vinhomes Green Paradise, phân khu, giá dự kiến","https://vinhome.com.vn/vinhomes-green-paradise-can-gio/"],
 ["Trang đại lý – bảng giá Vịnh Tiên 11/2026","https://dothibiencangio.com"],
 ["Trang đại lý – giá bán, cách trả tiền","https://vinhomesgreen-paradise.com.vn/gia-ban-va-thanh-toan-vinhomes-green-paradise-can-gio/"],
 ["Nhà Bè Quận 7 – tiến độ cầu Cần Giờ (28/10/2026)","https://nhabanquan7.vn/tien-do-cau-can-gio-thay-pha-binh-khanh-cap-nhat-moi.html"]];
const GP_INFRA = [
 ["Cầu","Cầu Cần Giờ thay phà Bình Khánh",null,"plan","động thổ 15/1/2026; Sở Xây dựng (8/2026) dự kiến khởi công 9/2027, xong 2029"],
 ["Đường lớn","Đường Rừng Sác, phà Bình Khánh",null,"run","lối đi hiện tại từ trung tâm TP.HCM"],
 ["Đường sắt","Đường sắt Bến Thành – Cần Giờ",null,"plan","dự kiến quý IV/2028–2029"],
 ["Đường biển","Đường vượt biển Cần Giờ – Vũng Tàu",null,"plan","dự kiến khoảng 2029"],
 ["Cao tốc","Cao tốc Bến Lức – Long Thành",null,"run","thông toàn tuyến 1/10/2026 theo trang phân phối"],
 ["Cảng","Cảng trung chuyển quốc tế Cần Giờ",null,"plan","đang chuẩn bị"]];
const GP_NGOAI = [44,"Đang có quanh khu: biển Cần Thạnh, bãi 30/4 (biển thật, nước nhiều phù sa, hợp dạo biển hơn là tắm), rừng ngập mặn Cần Giờ, 4 trường học trong bán kính 2 km (gần nhất Mầm non Long Hòa 1,15 km). "
 +"CĐT đang làm, chưa dùng được: biển hồ Paradise Lagoon khoảng 800 ha, VinWonders 122 ha, nhà hát Sóng Xanh 7 ha (5.000 chỗ), 2 sân golf 18 lỗ khoảng 155 ha, Vinmec 7,4 ha (500 giường), bến du thuyền: đều ghi mốc 2027; Vinschool 2028. Bệnh viện lớn, trung tâm thương mại hiện phải về phía Nhà Bè, Quận 7.",
 [["Biển Cần Thạnh, bãi 30/4","có sẵn, nước nhiều phù sa"],["Paradise Lagoon","khoảng 800 ha, đang làm"],["VinWonders","122 ha, dự kiến 2027"],["Vinmec","7,4 ha, 500 giường, dự kiến cuối 2027"],["Trường học trong 2 km","4 trường"]]];
const GP_FACES = [["Mặt biển, biển hồ",90,"view đẹp nhất, giá cao hơn nhiều"],["Mặt đường trục lớn",78,"dễ kinh doanh khi khu có khách, hiện chưa có"],["Đường nội khu",72,"yên tĩnh, giá mềm nhất"]];
const GP_VC = "Tin ghi giá thấp hơn hẳn thường là giá đã trừ voucher, chiết khấu 30–39%: hỏi rõ điều kiện nhận voucher.";
const GP_DL = "Tin ít ghi phân khu nên dùng tin cả khu: 248–471 m² khoảng 22,8–37,5 tỷ, đa phần là giá sau voucher; căn góc, view biển 65–91 tỷ. Trang phân phối ghi giá dự kiến từ 40 tỷ.";
const GP_SH = "Tin rao gọi chung là nhà phố, không tách được shophouse nên chưa có khoảng giá riêng.";

PR.vgpd = lo({
 short:"VGP Cần Giờ", handover:"dự kiến phần lớn trong 2027", handoverShort:"ndh.vn ghi những căn nhà phố đầu tiên đã giao quý III/2026",
 handoverNote:"Trang Vinhomes ghi nhà phố đầu tiên giao từ 8/2026; ndh.vn (11/2026) ghi đã giao những căn đầu trong quý III/2026, CĐT chưa có thông cáo riêng. Trang đại lý ghi khoảng 7.000 căn hoàn thành trong 3–8/2027. CĐT chưa công bố ngày bàn giao từng phân khu; căn mua giãn xây thì lâu hơn.",
 resale:"Tin rao phần lớn là hàng CĐT bán qua đại lý: hỏi rõ giá đã gồm VAT, kinh phí bảo trì, đã trừ voucher nào.",
 altTxt:"căn hộ Imperia Green Paradise cùng khu khi mở bán, hoặc liền kề Vịnh Tiên thay cho Vịnh Ngọc",
 pay:payCdt({coc:"300 triệu", hand:8, ttsNote:"Chính sách từ 19/11/2026: đóng đủ 100% trong 30 ngày được giảm 7,5%; đóng sớm từng đợt hưởng 11%/năm. Giá trong bảng là giá rao, chưa trừ khoản này.",
  vNote:"Vay tới 70% khi mua trực tiếp CĐT: lãi cố định 3%/năm (18 tháng), 4,5% (24 tháng), 6% (30 tháng), 7,5% (36 tháng); hoặc lãi 0% nhưng giá cộng thêm 3,5–19,5% tùy 18–36 tháng.",
  perks:["Trả đủ sớm giảm 7,5%","Căn giãn xây: phần đất đóng trong 270 ngày, phần xây từ ngày 540","Một số căn xây sẵn có cam kết khai thác 6%/năm (Vịnh Ngọc 60 tháng, Vịnh Tiên 36 tháng) theo trang đại lý: đọc kỹ phụ lục hợp đồng"],
  src:"Tin rao Vinhomes Green Paradise trên Batdongsan 12/2026; chính sách từ 19/11/2026 theo trang đại lý"}),
 fin:{loan:0.7, years:25, rates:[4.5,10,13], zeroTxt:"lãi cố định 3–9%/năm theo thời gian chọn, hoặc lãi 0% nhưng cộng vào giá (chỉ khi mua trực tiếp CĐT)", note:"Hết thời gian lãi cố định thì thả nổi: tính trước khoản trả hằng tháng."},
 nearbyArea:"thấp tầng Vinhomes phía Nam", nearby:[
  {n:"The Global City", at:"Thủ Đức, TP.HCM", km:64.2, st:"Nhà phố đã bàn giao từ 2024", m:[317,495], p2:null, tip:"Gần trung tâm hơn nhiều, đơn giá cao hơn."},
  {n:"Vinhomes Green City", at:"Hậu Nghĩa, Tây Ninh (Long An cũ)", km:112, st:"Chưa bàn giao", m:[50,113], p2:null, tip:"Giá mềm hơn, không có biển."}],
 nbRead:"Đơn giá rao liền kề Green Paradise khoảng 150–200 tr/m² đất (12/2026), thấp hơn The Global City, cao hơn Green City.",
 zone:"Vinhomes Green Paradise rộng 2.870 ha lấn biển, chia 4 khu: Vịnh Tiên (771 ha), Vịnh Ngọc (587 ha), Mũi Danh Vọng (304 ha) và Đảo Mặt Trời (450 ha). Hiện chỉ Vịnh Tiên, Vịnh Ngọc có hàng thấp tầng; Mũi Danh Vọng, Đảo Mặt Trời chưa bán. Tổng quy mô trên 63.600 căn, trong đó khoảng 48.000 căn thấp tầng",
 pm:[150,200], pmCmp:[150,200], pmNote:"đơn giá rao liền kề Green Paradise khoảng 150–200 triệu/m² đất (Batdongsan 12/2026), chưa trừ voucher", pmTxt:"khoảng 150–200 tr/m² đất",
 giaMets:[["Liền kề Vịnh Tiên 75–90 m² (rao)","khoảng 11,6–18 tỷ"],["Liền kề Vịnh Ngọc 75–100 m² (rao)","khoảng 14–18,1 tỷ"],["Bảng giá đại lý 11/2026, liền kề 75 m²","khoảng 13,1–14,2 tỷ"],["Tin sau voucher, liền kề 72–80 m²","khoảng 7,7–9,9 tỷ"]],
 towers:{
  VT:{name:"Phân khu Vịnh Tiên (The Haven Bay)", alias:["vinh tien","haven bay"], lo:true, per:0, short:"771 ha, gần VinWonders, sân golf, nhiều hàng nhất",
   info:"Khu A, 771 ha, theo hướng giải trí: VinWonders, sân golf, nhà hát Sóng Xanh. Mã căn thường ghi VT. Phân khu có nhiều tin rao ghi rõ nhất (khoảng 18 tin).", nice2:"liền kề 75–90 m² gần biển hồ, đường nội khu",
   units:{
    "Liền kề":U([75,90],[11.6,18],"warn","Tin ghi Vịnh Tiên: 75 m² khoảng 11,6–13,95 tỷ, 80 m² 14,3 tỷ, 90 m² 16,1–18 tỷ; 100–135 m² 14,9–25 tỷ. Bảng giá đại lý 11/2026: 75 m² 13,1–14,2 tỷ. "+GP_VC),
    "Song lập":U([189,292],[22,38.2],"warn","4 tin: 189 m² 24,1 tỷ, 225 m² 22 tỷ, 270 m² 32,5 tỷ, 292 m² 38,2 tỷ. Bảng giá đại lý 11/2026: 189 m² 24,8–26,1 tỷ, 239 m² 31,2–31,7 tỷ."),
    "Đơn lập":U([248,471],[22.8,37.5],"warn",GP_DL),
    "Shophouse":NO("Shophouse",GP_SH)}, faces:GP_FACES},
  VN:{name:"Phân khu Vịnh Ngọc (The Green Bay)", alias:["vinh ngoc"], lo:true, per:0, short:"587 ha, sinh thái, có quỹ căn hộ Imperia",
   info:"Khu B, 587 ha, theo hướng sinh thái; có quỹ đất căn hộ khoảng 103 ha của MIK (Imperia Green Paradise). Mã căn thường ghi VN, AS. Ít tin ghi rõ phân khu (khoảng 7 tin).", nice2:"liền kề 75–100 m² gần biển hồ",
   units:{
    "Liền kề":U([75,100],[14,18.1],"warn","3 tin ghi Vịnh Ngọc: 75 m² 14 tỷ, 100 m² 15 tỷ (giãn xây, chưa VAT) và 18,1 tỷ. Trang đại lý ghi từ 15,25 tỷ gồm VAT. "+GP_VC),
    "Song lập":U([189,196],[19.6,31],"warn","3 tin: 189 m² khoảng 19,6–19,8 tỷ, 196 m² 31 tỷ. Giá lệch nhiều, so đúng mã căn và cách trả."),
    "Đơn lập":U([248,471],[22.8,37.5],"warn","1 tin biệt thự Vịnh Ngọc 270 m² 30 tỷ. "+GP_DL),
    "Shophouse":NO("Shophouse",GP_SH)}, faces:GP_FACES}},
 facesNote:"Mặt nhà theo tin rao và quy hoạch phân khu; xem mặt bằng đúng mã căn.",
 phap:[70,"Đã khởi công 19/4/2025, có quy hoạch 1/500 (QĐ 340, 24/1/2025). Trang phân phối ghi sở hữu lâu dài cho người Việt, 50 năm cho người nước ngoài. Chưa bàn giao, chưa có sổ: xem văn bản đủ điều kiện bán của đúng lô.",[["Hình thức","HĐMB với CĐT"],["Quy hoạch 1/500","QĐ 340, 24/1/2025"]]],
 gate:"Pháp lý: xem văn bản đủ điều kiện bán của đúng lô, bảo lãnh ngân hàng, HĐMB mẫu trước khi trả tiền", phapBadge:"Pháp lý: HĐMB với CĐT, chưa bàn giao",
 xd:[68,"Có 2 kiểu: căn xây sẵn và căn giãn xây (mua đất trước, xây sau). San nền xong trong 2026. Đất lấn biển: hỏi kỹ giải pháp nền móng, bảo hành lún nứt.",[["Kiểu bán","xây sẵn hoặc giãn xây"]]],
 vitri:[32,"Long Hòa, Cần Giờ, phía biển TP.HCM. Từ Dinh Độc Lập tới bãi biển Cần Giờ 63,5 km, khoảng 2 giờ 8 phút lái xe, phải qua phà Bình Khánh (Google Maps 23/12/2026).",[["Tới trung tâm TP.HCM","63,5 km, khoảng 2 giờ 8 phút"],["Đường đi","phà Bình Khánh, đường Rừng Sác"]]],
 center:{v:"Trung tâm TP.HCM khoảng 2 giờ", s:"63,5 km, qua phà, theo Google Maps 23/12/2026"},
 infra:GP_INFRA, ngoai:GP_NGOAI,
 qh:[56,"Cầu Cần Giờ, đường sắt Bến Thành – Cần Giờ, đường vượt biển đi Vũng Tàu đều nhắm mốc 2028–2029, phần lớn mới là kế hoạch. Cầu Cần Giờ đã động thổ 1/2026 nhưng mốc khởi công dời tới 9/2027."],
 noi:[58,"Tiện ích nội khu lớn (biển hồ, VinWonders, golf, nhà hát, bến du thuyền) nhưng đều đang làm, mốc 2027–2028 do CĐT, trang đại lý đưa ra."],
 cd:[42,"Chưa có cư dân. Người mua hiện nay chủ yếu là nhà đầu tư, người mua nhà nghỉ cuối tuần."], lapnay:[28,"Chưa bàn giao nên chưa ở được."],
 laptl:[44,"Phụ thuộc cầu Cần Giờ và đường sắt (2028–2029). Trước mốc này đi làm hằng ngày ở trung tâm rất khó."],
 gia:[44,"Giá rao liền kề khoảng 150–200 tr/m² đất dù khu chưa hình thành. Voucher, chiết khấu lớn nên giá thật thấp hơn giá niêm yết nhiều: luôn so bằng giá sau cùng."], giaBig:"Song lập, đơn lập: tổng tiền lớn, ít người mua lại.",
 tk:[36,"Khoảng 148 tin rao, phần lớn là hàng CĐT: bán lại sớm phải cạnh tranh với chính CĐT."],
 who:WHO("nhà đầu tư TP.HCM, Hà Nội, người mua nhà nghỉ gần biển."), whoLive:WHO("gia đình muốn nhà gần biển, làm việc linh hoạt."),
 khanTxt:[24,"Khoảng 48.000 căn thấp tầng theo quy hoạch, ra hàng nhiều năm: nguồn cung cùng loại rất lớn."],
 nice2:"liền kề 75–90 m² gần biển hồ, giá sau chiết khấu thấp nhất dãy", vonNote:"Mua CĐT được vay tới 70%; mua lại thì tự vay ngân hàng.",
 tang:[60,"Nhìn 3–5 năm: tăng giá trông vào cầu Cần Giờ, đường sắt và tiện ích mở đúng hẹn. Cầu dự kiến 2029 nên cần giữ dài.",[["Cầu Cần Giờ","dự kiến xong 2029"]]],
 rr:[44,"Dự án lấn biển, có phản biện môi trường về xói lở, sụt lún; kết nối phụ thuộc phà tới khi có cầu."],
 giugia:[46,"Khu chưa hình thành, giá rao lệch lớn vì voucher: chưa có cơ sở nói giữ giá. Vài tin ghi cần bán gấp."],
 buy:[["warn","Liền kề Vịnh Tiên 75–90 m² khoảng 11,6–18 tỷ: nhiều hàng để so nhất, chỉ mua bằng vốn tự có, giữ qua 2029."],["warn","Liền kề Vịnh Ngọc 75–100 m² khoảng 14–18,1 tỷ: ít tin, so với Vịnh Tiên trước khi chọn."],["warn","Song lập khoảng 19,6–38,2 tỷ, đơn lập từ khoảng 22,8 tỷ: vốn lớn, khó bán lại sớm."]],
 risk:["Xin phiếu tính giá sau cùng của đúng mã căn: VAT, bảo trì, voucher, chiết khấu trả sớm.",{cash:"Trả thẳng: chỉ đóng đủ khi đã ký HĐMB và có bảo lãnh ngân hàng.",loan:"Gói lãi 0% cộng thêm 3,5–19,5% vào giá: so tổng chi với gói lãi cố định."},"Cầu Cần Giờ dự kiến 2029 và có thể dời tiếp: đừng tính lời theo mốc cầu xong sớm.","Đất lấn biển: hỏi giải pháp chống lún, chống ngập, bảo hành kết cấu.","Căn có cam kết khai thác: đọc ai trả, trả khi nào, phạt thế nào nếu dừng."],
 pick:"Liền kề Vịnh Tiên 75–90 m², đường nội khu gần biển hồ, giá sau chiết khấu thấp nhất dãy.", src:S_GP});
DEEP.infra.vgpd = GP_INFRA;

/* ========== 2. VINHOMES HẠ LONG XANH ========== */
const S_HL = [["Người Quan Sát – Vịnh Bình Minh 1 cất nóc (22/12/2026)","https://nguoiquansat.vn/nha-thap-tang-vinh-binh-minh-1-dong-loat-cat-noc-san-sang-don-cu-dan-tu-dau-nam-2027-334668.html"],
 ["Batdongsan – nhà đất bán Vinhomes Global Gate Hạ Long (xem 23/12/2026)",BDS("nha-dat-ban-vinhomes-global-gate-ha-long")],
 ["Trang đại lý – bảng giá Vinhomes Hạ Long Xanh 4/12/2026","https://vinhomehalongxanh.com.vn/gia-ban-vinhomes-ha-long-xanh/"],
 ["Trang đại lý – mặt bằng các phân khu","https://vinhomehalongxanh.com.vn/mat-bang-vinhomes-ha-long-xanh/"],
 ["VnExpress – hơn 2.300 căn đủ điều kiện mở bán","https://vnexpress.net/hon-2-300-can-nha-cua-vingroup-tai-du-an-ha-long-xanh-du-dieu-kien-mo-ban-5063524.html"],
 ["VnExpress – thêm 3.200 căn thấp tầng được mở bán","https://vnexpress.net/vingroup-duoc-mo-ban-them-3-200-can-thap-tang-tai-du-an-ha-long-xanh-5115476.html"],
 ["CafeF – AEON Mall Hạ Long khai trương 11/2026","https://cafef.vn/quang-ninh-khai-truong-aeon-mall-ha-long-188261114153012438.chn"],
 ["VTC News – vé Công viên Rồng Sun World Hạ Long (3/2026)","https://vtcnews.vn/cong-vien-rong-sun-world-ha-long-mo-cua-tro-lai-gia-ve-chi-150-000-dong-ar1007257.html"]];
const HL_INFRA = [
 ["Cao tốc","Cao tốc Hà Nội – Hải Phòng – Hạ Long",null,"run","đang khai thác"],
 ["Đường lớn","Quốc lộ 18, cầu vượt và đại lộ 51 m vào dự án",null,"build:2027","cầu vượt đã thông xe kỹ thuật, đại lộ đang thi công"],
 ["Đường sắt","Đường sắt tốc độ cao Hà Nội – Quảng Ninh",null,"build:2028","khởi công 12/4/2026, mục tiêu 2028"],
 ["Sân bay","Sân bay quốc tế Vân Đồn",60,"run","đang khai thác"],
 ["Khu công nghiệp","Các khu công nghiệp ở Quảng Yên (Sông Khoai, Bắc Tiền Phong)",10,"run","đang lấp đầy"]];
const HL_NGOAI = [66,"Đang có quanh khu: bãi tắm Bãi Cháy (biển thật, tắm được), vịnh Hạ Long, AEON Mall Hạ Long (khai trương 11/2026), Sun World Hạ Long (Công viên Rồng có đợt 150.000 đồng/người, cáp treo Nữ Hoàng khoảng 380.000 đồng/người lớn, giá đổi theo mùa). "
 +"CĐT đang làm, chưa dùng được: VinWonders 81 ha (12/2027), biển hồ khoảng 680 ha, công viên 662 ha, sân golf (cụm 3 sân đầu 12/2027), ga và outlet 73 ha (2028), Vinmec 14 ha.",
 [["Bãi tắm Bãi Cháy","có sẵn, tắm được"],["AEON Mall Hạ Long","khai trương 11/2026"],["Sun World Hạ Long","có vé, giá đổi theo mùa"],["Biển hồ trong khu","khoảng 680 ha, đang làm"],["VinWonders","81 ha, dự kiến 12/2027"]]];
const HL_FACES = [["Mặt biển, mặt sông, biển hồ",90,"view đẹp nhất, giá cao hơn nhiều"],["Mặt đại lộ, đường trục",76,"dễ thấy, dễ kinh doanh sau này, ồn hơn"],["Đường nội khu",74,"yên tĩnh, giá mềm nhất"]];
const HL_VC = "Tin thấp hơn hẳn là giá đã trừ voucher 30% hoặc chỉ là phần tiền đất đã đóng: hỏi rõ.";
const HL_SH = "Shophouse chưa mở bán ở phân khu này nên chưa có giá.";

PR.hlx = lo({
 short:"Hạ Long Xanh", handover:"dự kiến đợt đầu quý I/2027", handoverShort:"Vịnh Bình Minh 1, theo Người Quan Sát 12/2026",
 handoverNote:"Người Quan Sát 22/12/2026: Vịnh Bình Minh 1 nhiều dãy đã cất nóc, đợt đầu bàn giao quý I/2027. Trang môi giới ghi các căn khác quý I–III/2027; Thiên Đường Nhiệt Đới 1 bán kiểu giãn xây khoảng 24 tháng nên có nhà muộn hơn. CĐT chưa công bố ngày bàn giao.",
 resale:"Tin rao phần lớn là hàng CĐT bán qua đại lý: hỏi rõ giá đã gồm VAT, kinh phí bảo trì, đã trừ voucher nào.",
 altTxt:"liền kề Thiên Đường Nhiệt Đới 1 thay cho Vịnh Bình Minh 1",
 pay:payCdt({coc:"200 triệu (căn hoàn thiện 300 triệu)", hand:8, ttsNote:"Chính sách từ 19/11/2026: trả đủ sớm được giảm 7,5%. Voucher tới 30% chỉ cho khách đủ điều kiện, cọc trước 15/12 và ký HĐMB trước 31/12/2026. Giá trong bảng chưa trừ các khoản này.",
  vNote:"Vay tới 70% khi mua trực tiếp CĐT (căn giãn xây vay tới 80% phần đất): lãi cố định 3–9%/năm tùy 18–60 tháng, hoặc lãi 0% nhưng giá cộng thêm 3,5–25%.",
  perks:["Trả đủ sớm giảm 7,5%","Căn hoàn thiện trả theo tiến độ: 10% khi ký, 4 đợt 15%, 25% khi nhận nhà, 5% khi có sổ"],
  src:"Tin rao Vinhomes Global Gate Hạ Long trên Batdongsan 12/2026; bảng giá, chính sách từ 19/11/2026 theo trang đại lý"}),
 fin:{loan:0.7, years:25, rates:[4.5,10,13], zeroTxt:"lãi cố định 3–9%/năm theo thời gian chọn, hoặc lãi 0% nhưng cộng vào giá (chỉ khi mua trực tiếp CĐT)", note:"Hết thời gian lãi cố định thì thả nổi: tính trước khoản trả hằng tháng."},
 nearbyArea:"thấp tầng Vinhomes phía Bắc", nearby:[
  {n:"Vinhomes Ocean Park 2", at:"Văn Giang, Hưng Yên", km:124, st:"Đã bàn giao", m:[110,185], p2:null, tip:"Gần Hà Nội, đã có cư dân."},
  {n:"Vinhomes Wonder City", at:"Đan Phượng, Hà Nội", km:160, st:"Đã bàn giao từ 3/2026", m:[130,230], p2:null, tip:"Trong Hà Nội, tổng tiền cao hơn."}],
 nbRead:"Đơn giá liền kề Hạ Long Xanh khoảng 102–149 tr/m² đất (bảng giá đại lý 12/2026), thấp hơn Ocean Park 2 và Wonder City.",
 zone:"Vinhomes Hạ Long Xanh rộng trên 6.200 ha, quy hoạch 3 vịnh, 6 đảo. Đang bán 2 phân khu thuộc Vịnh Thiên Đường: Thiên Đường Nhiệt Đới 1 (486 căn) và Vịnh Bình Minh 1 (658 căn). Thiên Đường Nhiệt Đới 2–3, Bình Minh 2 (thấp tầng), Hoàng Hôn, Vịnh Lễ Hội, Vịnh Năng Lượng Xanh và 6 đảo chưa bán",
 pm:[102,149], pmCmp:[102,149], pmNote:"đơn giá liền kề Hạ Long Xanh khoảng 102–149 triệu/m² đất (bảng giá đại lý 4/12/2026, gồm VAT)", pmTxt:"khoảng 102–149 tr/m² đất",
 giaMets:[["Liền kề Thiên Đường Nhiệt Đới 1","khoảng 102–110 tr/m² đất"],["Liền kề Vịnh Bình Minh 1","khoảng 137–149 tr/m² đất"],["Song lập 162 m² sau voucher (rao)","khoảng 7,8–12 tỷ"]],
 towers:{
  ND:{name:"Phân khu Thiên Đường Nhiệt Đới 1", alias:["thien duong nhiet doi","nhiet doi 1","nhiet doi"], lo:true, per:0, short:"ven sông phía Tây, giãn xây, giá mềm nhất",
   info:"113,8 ha phía Tây ven sông, 486 căn: 360 liền kề, 113 song lập, 13 đơn lập. Bán kiểu giãn xây khoảng 24 tháng. Mã căn ghi TĐ, NĐ.", nice2:"liền kề 60–70 m² đường nội khu gần sông",
   units:{
    "Liền kề":U([50,80],[5.3,8.1],"ok","Bảng giá đại lý 4/12/2026: 50 m² 5,4–5,5 tỷ, 59–60 m² 6–6,85 tỷ. Tin rao mã TĐ, NĐ: 60 m² 6,2–6,65 tỷ, 70 m² 5,3–8,1 tỷ, 80 m² 6,6 tỷ; căn 98–112 m² 8,9–9,5 tỷ. "+HL_VC),
    "Song lập":U([162,230],[11,15.1],"warn","Bảng giá đại lý: 162–230 m² 11,6–15,1 tỷ. Tin rao mã TĐ 162–164 m²: 11–11,9 tỷ."),
    "Đơn lập":U([200,324],[19.3,44.9],"warn","Chỉ 13 căn. Bảng giá đại lý: 200–324 m² 19,3–44,9 tỷ. 1 tin mã TĐ 276 m² 47,9 tỷ."),
    "Shophouse":NO("Shophouse",HL_SH)}, faces:HL_FACES},
  BM:{name:"Phân khu Vịnh Bình Minh 1", alias:["vinh binh minh","binh minh 1"], lo:true, per:0, short:"gần bãi biển, đại lộ Apollo, xây sẵn, nhận nhà trước",
   info:"84,4 ha phía Đông, dọc đại lộ Apollo và bãi biển, 658 căn: 384 liền kề, 242 song lập, 32 đơn lập. Bán căn xây thô hoặc hoàn thiện. Mã căn ghi BM.", nice2:"liền kề 60–70 m² xây sẵn, gần bãi biển",
   units:{
    "Liền kề":U([60,89],[7.2,12.3],"warn","Bảng giá đại lý 4/12/2026: 60 m² xây thô 8,2–8,3 tỷ, hoàn thiện 60–70 m² 8,7–12,3 tỷ. Tin rao mã BM: 60 m² 7,2–10,2 tỷ, 70 m² 10 tỷ, 89 m² 10,15–10,95 tỷ. "+HL_VC),
    "Song lập":U([162,239],[14.2,26.1],"warn","Bảng giá đại lý: 162 m² 14,2–26,1 tỷ. Tin rao: 162 m² 14,2–17,8 tỷ, 193 m² 16 tỷ, 239 m² 24 tỷ."),
    "Đơn lập":U([234,289],[27.9,30.5],"warn","Bảng giá đại lý từ 27,9 tỷ, 1 tin 289 m² 30,5 tỷ. Căn lớn, view biển lên tới 115 tỷ."),
    "Shophouse":NO("Shophouse",HL_SH)}, faces:HL_FACES}},
 facesNote:"Mặt nhà theo mặt bằng phân khu và tin rao; xem đúng mã căn.",
 phap:[74,"Sở Xây dựng Quảng Ninh xác nhận 2.343 căn đủ điều kiện bán (Thông báo 214, 14/4/2026), tới 9/2026 thêm hơn 3.200 căn thấp tầng. Chưa bàn giao, chưa có sổ: hỏi lô định mua nằm trong văn bản nào.",[["Đủ điều kiện bán đợt đầu","2.343 căn"],["Đợt sau","hơn 3.200 căn"]]],
 gate:"Pháp lý: hỏi lô nằm trong văn bản đủ điều kiện bán nào, bảo lãnh ngân hàng, HĐMB mẫu", phapBadge:"Pháp lý: HĐMB với CĐT, chưa bàn giao",
 xd:[70,"Thiên Đường Nhiệt Đới 1 giãn xây, Vịnh Bình Minh 1 xây thô hoặc hoàn thiện. San nền giai đoạn 1 xong 8/2026.",[["Bàn giao","giãn xây, thô hoặc hoàn thiện tùy phân khu"]]],
 vitri:[40,"Phía Tây Hạ Long, giáp Quảng Yên, sát quốc lộ 18. Tới Quảng trường 30-10 Hạ Long 16,6 km, khoảng 22 phút lái xe; từ Hồ Gươm khoảng 2 giờ 6 phút (Google Maps 12/2026).",[["Tới trung tâm Hạ Long","16,6 km, khoảng 22 phút"],["Từ Hồ Gươm","khoảng 2 giờ 6 phút"]]],
 center:{v:"Trung tâm Hạ Long khoảng 22 phút", s:"16,6 km; từ Hồ Gươm khoảng 2 giờ 6 phút, theo Google Maps 12/2026"},
 infra:HL_INFRA, ngoai:HL_NGOAI,
 qh:[70,"Đường sắt tốc độ cao Hà Nội – Quảng Ninh đã khởi công 4/2026, mục tiêu 2028; cao tốc, quốc lộ 18 đã có sẵn. Đại lộ vào khu đang làm."],
 noi:[60,"Tiện ích nội khu lớn (biển hồ, VinWonders, golf, công viên) nhưng đều đang làm, mốc đầu là cuối 2027."],
 cd:[46,"Chưa có cư dân; người mua chủ yếu là nhà đầu tư Hà Nội."], lapnay:[30,"Chưa bàn giao nên chưa ở được."],
 laptl:[46,"Khu hình thành dần sau 2027; phần lớn chủ nhà ở nơi khác nên những năm đầu còn vắng."],
 gia:[60,"Liền kề từ khoảng 5,3 tỷ, tổng tiền thấp nhất trong các đại đô thị Vinhomes phía Bắc. Voucher lớn làm giá rao lệch nhau: so bằng giá sau cùng."], giaBig:"Song lập, đơn lập: ít người mua lại, view biển giá lệch rất xa.",
 tk:[42,"Khoảng 122 tin rao cùng lúc, CĐT còn bán tiếp nhiều phân khu: bán lại sớm phải cạnh tranh với CĐT."],
 who:WHO("nhà đầu tư Hà Nội, người Quảng Ninh, Hải Phòng mua nhà mới."), whoLive:WHO("gia đình làm việc ở Hạ Long, Quảng Yên, Hải Phòng."),
 khanTxt:[24,"Riêng Vịnh Thiên Đường quy hoạch khoảng 13.300 liền kề, 1.300 song lập: nguồn cung cùng loại rất lớn."],
 nice2:"liền kề 60–70 m² Thiên Đường Nhiệt Đới 1, đường nội khu", vonNote:"Mua CĐT được vay tới 70%; mua lại thì tự vay ngân hàng.",
 tang:[60,"Nhìn 3–5 năm: đường sắt tốc độ cao (mục tiêu 2028), VinWonders (12/2027) là động lực chính; nguồn cung nhiều phân khu kìm giá.",[["Đường sắt tốc độ cao","mục tiêu 2028"]]],
 rr:[60,"Đang xây: rủi ro chính là tiến độ tiện ích, nguồn cung ra liên tục, giá rao lẫn giá sau voucher."],
 giugia:[50,"Giá rao 12 tháng qua giảm khoảng 1,7%, có tin bán dưới giá CĐT nhờ voucher: chưa giữ giá."],
 buy:[["ok","Liền kề Thiên Đường Nhiệt Đới 1 50–80 m² khoảng 5,3–8,1 tỷ: tổng tiền thấp nhất, dễ bán lại nhất khu; dùng vốn tự có."],["warn","Liền kề Vịnh Bình Minh 1 khoảng 7,2–12,3 tỷ: gần bãi biển, xây sẵn, đơn giá cao hơn khoảng 1/3."],["warn","Song lập khoảng 11–26,1 tỷ, đơn lập từ khoảng 19,3 tỷ: vốn lớn, khó bán lại sớm."]],
 risk:["Xin phiếu tính giá sau cùng của đúng mã căn; voucher 30% hết hạn ký HĐMB 31/12/2026 và chỉ cho khách đủ điều kiện.",{cash:"Trả thẳng: chỉ đóng đủ khi đã ký HĐMB và có bảo lãnh ngân hàng.",loan:"Gói lãi 0% cộng thêm 3,5–25% vào giá: so tổng chi với gói lãi cố định."},"Căn giãn xây: hỏi hạn phải xây xong, tiền xây, mức phạt nếu chậm.","CĐT còn mở bán nhiều phân khu: đừng tính bán lại trong 1–2 năm."],
 pick:"Liền kề 60–70 m² Thiên Đường Nhiệt Đới 1 khoảng 6–8 tỷ, đường nội khu gần sông, vốn tự có là chính.", src:S_HL});
DEEP.infra.hlx = HL_INFRA;

/* ========== 3. VINHOMES GLOBAL CENTRE ========== */
const S_GC = [
 ["VietTimes – đổi tên Vinhomes Global Centre, tiến độ tới 2036","https://viettimes.vn/vinhomes-doi-ten-dai-do-thi-12-trieu-ty-dong-lui-tien-do-den-nam-2036-post208862.html"],
 ["Dân trí – chuyển động mới tại siêu dự án (13/12/2026)","https://dantri.com.vn/bat-dong-san/chuyen-dong-moi-tai-sieu-du-an-hon-12-trieu-ty-dong-cua-vingroup-20261213080919945.htm"],
 ["Trang môi giới – quy hoạch 4 phân khu","https://vinhomesglobal.vn/quy-hoach/"],
 ["Batdongsan – khu đô thị thể thao Olympic (xem 23/12/2026)",BDS("nha-dat-ban-khu-do-thi-the-thao-olympic")]];
const GC_INFRA = [
 ["Thể thao","Sân vận động VinFast – Trống Đồng 135.000 chỗ",null,"build:2027","dự kiến khánh thành 31/7/2027, có nguồn ghi 8/2028"],
 ["Đại lộ","Đại lộ 120 m qua dự án, khoảng 8 km",null,"build:2027","dự kiến 2027"],
 ["Cầu","Cầu Ngọc Hồi",3,"build:2027","khoảng 25,5% (10/2026), mục tiêu 7/2027"],
 ["Vành đai","Vành đai 4, cầu Mễ Sở",10,"build:2027","khoảng 50% (10/2026)"],
 ["Đường sắt","Metro số 1, tổ hợp ga Ngọc Hồi",null,"plan","quy hoạch"],
 ["Cao tốc","Pháp Vân – Cầu Giẽ, quốc lộ 1A",3,"run","đang khai thác"]];
const GC_NGOAI = [54,"Đang có quanh khu: công viên Yên Sở, Bệnh viện Nội tiết Trung ương cơ sở 2, Bệnh viện Nông nghiệp, Bệnh viện K Tân Triều, trường học của Thanh Trì, Thường Tín, làng nghề ven quốc lộ 1A. "
 +"Mới có trên quy hoạch hoặc đang làm: sân vận động Trống Đồng 73,3 ha, khu liên hợp thể thao khoảng 411 ha, công viên Bách Thảo – Bách Thú khoảng 419,5 ha, 2 sân golf 18 lỗ. Chưa có biển hồ, công viên nước đang mở.",
 [["Công viên Yên Sở","đang mở"],["Bệnh viện","Nội tiết TW cơ sở 2, Nông nghiệp, K Tân Triều"],["Sân vận động Trống Đồng","73,3 ha, đang xây"],["Công viên Bách Thảo – Bách Thú","khoảng 419,5 ha, quy hoạch"]]];
const GC_NS = "dự án chưa mở bán, CĐT chưa có bảng giá nên chưa có căn để ký; giá đang lan truyền đều là môi giới ước";
const GC_W = t => `${t} chưa mở bán, CĐT chưa công bố giá, diện tích.`;
const GC_KH = [
 ["A","Phân khu A (ga Ngọc Hồi)",["ga ngoc hoi"],"1.858 ha, gần nội đô nhất, nhiều cao tầng nhất","1.858 ha giữa Phan Trọng Tuệ và Vành đai 4, quanh ga Ngọc Hồi, khoảng 310.000 dân, khoảng 379 tòa cao tầng. Khu này cách Hồ Gươm khoảng 11,2 km, 38 phút lái xe."],
 ["B","Phân khu B (lõi thể thao)",["trong dong"],"3.009 ha, có sân vận động Trống Đồng","3.009 ha, có sân vận động Trống Đồng và khu liên hợp thể thao, khoảng 285.000 dân. Từ Hồ Gươm tới UBND xã Thượng Phúc khoảng 55 phút lái xe."],
 ["C","Phân khu C (ven sông Hồng)",[],"1.626 ha, dịch vụ, nghỉ dưỡng ven sông","1.626 ha ven sông Hồng, thiên về dịch vụ, nghỉ dưỡng, khoảng 280.000 dân. Từ Hồ Gươm tới xã Hồng Vân khoảng 47 phút lái xe."],
 ["D","Phân khu D (phía sông Đáy)",[],"2.645 ha, mật độ thấp, nhiều biệt thự, liền kề","2.645 ha về phía sông Đáy, mật độ thấp, nhiều biệt thự, liền kề, khoảng 275.000 dân; có công viên Bách Thảo – Bách Thú. Từ Hồ Gươm tới UBND xã Thanh Oai khoảng 1 giờ 7 phút lái xe."]];
const gcTowers = (isLo,units,faces) => Object.fromEntries(GC_KH.map(([k,n,al,sh,info])=>[k,{name:n, ...(isLo?{lo:true,alias:al}:{}), per:0, short:sh, info:info+" CĐT chưa đặt tên thương mại.", nice2:"căn gần công viên, xa sân vận động và đường lớn", units:units(), faces}]));
const GC_FACES = [["Hồ, công viên",86,"yên, thoáng"],["Gần sân vận động",70,"điểm nhấn nhưng ồn, kẹt xe ngày có sự kiện"],["Đường lớn, Vành đai 4, quốc lộ 1A",60,"thoáng nhưng ồn, bụi"],["Đường nội khu",74,"yên tĩnh"]];
const gc = lo({
 short:"Global Centre", handover:"chưa công bố", handoverShort:"CĐT chưa mở bán", hoTxt:"Chưa mở bán, CĐT chưa công bố ngày nhận nhà",
 handoverNote:"Khởi công 19/12/2025, giai đoạn 1 tới quý IV/2030, toàn khu tới 2036. CĐT chưa mở bán, chưa có ngày nhận nhà.",
 notSale:GC_NS, priceWord:"giá", priceLbl:"chưa có bảng giá CĐT", payNames:{cn:"giá CĐT"},
 resale:"CĐT chưa mở bán nên chưa có hợp đồng để mua hay chuyển nhượng.", altTxt:"dự án Vinhomes đang bán hoặc đã bàn giao",
 pay:Object.assign(payCdt({coc:"theo luật không quá 5%", hand:36, ttsNote:"CĐT chưa công bố cách trả tiền.", vNote:"CĐT chưa công bố gói vay.", perks:["CĐT chưa công bố chính sách bán hàng"], src:"Chưa có chính sách bán hàng của CĐT (12/2026)"}),{foot:"CĐT chưa mở bán, chưa có giá và lịch đóng tiền."}),
 fin:{loan:0.7, years:25, rates:[8.5,10,13], zeroTxt:"CĐT chưa công bố gói vay", note:"Chờ chính sách chính thức rồi mới tính khoản vay."},
 nearbyArea:"thấp tầng Vinhomes quanh Hà Nội", nearby:[
  {n:"Thấp tầng Vinhomes Global Gate", at:"Đông Anh, Hà Nội", km:26.6, st:"Đang bàn giao từ 2025", m:[235,380], p2:null, tip:"Gần trung tâm, đang có hàng."},
  {n:"Vinhomes Ocean Park 2", at:"Văn Giang, Hưng Yên", km:24.7, st:"Đã bàn giao", m:[110,185], p2:null, tip:"Bên kia sông Hồng, đã có cư dân."},
  {n:"Vinhomes Wonder City", at:"Đan Phượng, Hà Nội", km:29.8, st:"Đã bàn giao từ 3/2026", m:[130,230], p2:null, tip:"Khu mới phía Tây."}],
 nearbyNote:"Giá là giá rao trên Batdongsan (12/2026), đơn giá theo m² đất. Quãng đường lái xe theo Google Maps 24/12/2026, đo từ khu ga Văn Điển, sát phía Bắc phân khu A; các phân khu khác xa hơn.",
 nbRead:"Global Centre chưa có giá CĐT để so. Các khu Vinhomes quanh Hà Nội đang rao thấp tầng bình quân khoảng 211 tr/m² đất: dùng làm mốc khi CĐT ra giá.",
 zone:"Vinhomes Global Centre (tên cũ Vinhomes Olympic, Global Sportia) rộng khoảng 9.139 ha ở phía Nam Hà Nội, chia 4 phân khu A, B, C, D, quy mô khoảng 1,15 triệu dân. Khởi công 12/2025, toàn khu tới 2036. CĐT chưa mở bán, chưa có bảng giá",
 pm:[0,0], pmCmp:null, pmNote:"chưa có giá CĐT", pmTxt:"chưa có giá CĐT",
 giaMets:[["Giá CĐT","chưa công bố"],["Thấp tầng Global Gate (rao)","khoảng 235–380 tr/m² đất"],["Thấp tầng Ocean Park 2 (rao)","khoảng 110–185 tr/m² đất"]],
 towers:gcTowers(true,()=>({"Liền kề":NO("Liền kề",GC_W("Liền kề"),20),"Shophouse":NO("Shophouse",GC_W("Shophouse"),24),"Song lập":NO("Song lập",GC_W("Song lập"),36),"Đơn lập":NO("Đơn lập",GC_W("Đơn lập"),44)}),GC_FACES),
 facesNote:"Chưa có mặt bằng chi tiết; mức điểm theo vị trí thường gặp.",
 phap:[38,"Đã có chủ trương, khởi công 12/2025; giải phóng mặt bằng phê duyệt khoảng 84,7% (15/10/2026). Tháng 10/2026 mới đủ điều kiện huy động vốn, chưa phải đủ điều kiện bán nhà. Theo luật, tiền cọc trước khi ký không quá 5%.",[["Mở bán","chưa có lịch"],["Giải phóng mặt bằng","khoảng 84,7%"]]],
 gate:"Pháp lý: chưa đủ điều kiện bán, chưa ký được HĐMB; không đặt cọc cho cá nhân", phapBadge:"Chưa mở bán",
 xd:[66,"Chưa có mẫu nhà, chuẩn bàn giao. Vinhomes có kinh nghiệm ở các khu trước, nhưng dự án này chưa kiểm chứng được."],
 vitri:[60,"Phía Nam Hà Nội, dọc quốc lộ 1A và cao tốc Pháp Vân – Cầu Giẽ. Đầu gần nhất (Ngọc Hồi) tới Hồ Gươm 11,2 km, khoảng 38 phút; các phân khu xa mất khoảng 47–67 phút lái xe (Google Maps 12/2026).",[["Phân khu A","11,2 km, khoảng 38 phút"],["Phân khu C, B, D","khoảng 47, 55, 67 phút"]]],
 center:{v:"Hồ Gươm khoảng 38–67 phút", s:"tùy phân khu, gần nhất là A; theo Google Maps 12/2026"},
 infra:GC_INFRA, ngoai:GC_NGOAI,
 qh:[80,"Động lực hạ tầng mạnh: sân vận động Trống Đồng, đại lộ 120 m, cầu Ngọc Hồi, Vành đai 4 cùng nhắm mốc 2027; ga Ngọc Hồi, metro số 1 mới là quy hoạch."],
 noi:[52,"Tiện ích mới có trên quy hoạch: khu liên hợp thể thao, công viên lớn, sân golf. Chưa kiểm chứng được."],
 cd:[45,"Chưa có cư dân của dự án; quanh khu là dân cư Thanh Trì, Thường Tín, Thanh Oai."], lapnay:[20,"Chưa mở bán nên chưa ở được."],
 laptl:[42,"Toàn khu kéo dài tới 2036: người về ở theo từng giai đoạn, phân khu A gần nội đô có thể nhanh hơn."],
 gia:[40,"CĐT chưa công bố giá. Giá môi giới đang đưa ra chỉ là ước nên trang không dùng để tính."], giaBig:"",
 tk:[30,"Chưa có hàng, chưa có giao dịch. Khoảng 30 tin rao gần như đều ghi giá thỏa thuận, chờ mở bán."],
 who:WHO("chưa có giao dịch để xác định."), whoLive:WHO("gia đình phía Nam Hà Nội."),
 khanTxt:[15,"Quy mô khoảng 1,15 triệu dân, ra hàng tới 2036: nguồn cung cùng loại rất lớn."],
 nice2:"liền kề phân khu A gần ga Ngọc Hồi", vonNote:"CĐT chưa công bố gói vay.",
 chuky:[50,"Chưa mở bán nên chưa có giá để biết rẻ hay đắt; chấm trung tính."],
 tang:[70,"Hạ tầng quanh khu mạnh nhất nhóm, nhưng giá vào chưa biết nên chưa tính được biên tăng.",[["Cầu Ngọc Hồi","mục tiêu 7/2027"]]],
 rr:[50,"Rủi ro chính: chưa đủ điều kiện bán, tiến độ kéo tới 2036, nhận cọc sớm ngoài CĐT."],
 giugia:[50,"Chưa có giá để theo dõi. Các khu Vinhomes ven đô đều có giai đoạn giá rao giảm sau mở bán."],
 buy:[["warn","Liền kề phân khu A gần ga Ngọc Hồi: gần nội đô nhất, chờ bảng giá CĐT."],["warn","Liền kề phân khu B gần khu thể thao: có điểm nhấn nhưng ồn ngày sự kiện, chờ bảng giá CĐT."],["warn","Song lập, đơn lập: vốn lớn, không nên vào đợt đầu khi chưa có giá để so."]],
 risk:["Chưa đủ điều kiện bán: không chuyển tiền giữ chỗ cho cá nhân; phiếu đăng ký phải ghi rõ hoàn tiền khi nào.",{cash:"Chuẩn bị vốn nhưng chỉ đóng tiền khi có HĐMB và bảo lãnh ngân hàng.",loan:"Chờ gói vay chính thức, đừng tính theo gói của dự án khác."},"Mọi giá đang lan truyền là môi giới ước: chỉ so khi có bảng giá CĐT.","Tiến độ toàn khu tới 2036: chọn phân khu làm trước, sát hạ tầng xong 2027."],
 pick:"Chưa có hàng để chọn. Khi mở bán, xem trước liền kề phân khu A gần ga Ngọc Hồi.", src:S_GC});
PR.oly = gc; DEEP.infra.oly = GC_INFRA;

/* ---------- thông tin chung của 3 đại đô thị trong danh sách ---------- */
const up = (id,o,s) => { const p = get(id); if(!p) return; Object.assign(p,o); if(s) p.s = Object.assign({},p.s,s); };
up("vgpd",{conf:"Trung bình", alias:["green paradise","can gio","vinhomes can gio","vinhomes green paradise","vin can gio","vgpd"],
 big:"CÂN NHẮC, chọn đúng căn: liền kề Vịnh Tiên 75–90 m², vốn tự có, giữ qua 2029.",
 text:"Đô thị lấn biển 2.870 ha, đang bán thấp tầng ở Vịnh Tiên và Vịnh Ngọc. Hiện vẫn đi phà, cầu Cần Giờ dự kiến 2029 nên phải giữ dài hạn.",
 fit:fit("Chỉ với tiền nhàn rỗi, giữ qua 2029.","Chưa phù hợp: chưa có cư dân, mới có vài tin cho thuê mặt bằng.","Chưa phù hợp nếu đi làm hằng ngày ở trung tâm.","Có thể xem nếu chịu được việc chờ hạ tầng tới 2029."),
 buy:PR.vgpd.buy, risk:["Cầu Cần Giờ dự kiến 2029, có thể dời.","Đất lấn biển, có phản biện môi trường.","Giá rao lẫn giá sau voucher."], src:S_GP,
 u:{sale:148, rentN:3, units:{"Liền kề":{p:[11.6,18.1],k:"warn"},"Song lập":{p:[19.6,38.2],k:"warn"},"Đơn lập":{p:[22.8,37.5],k:"warn"}}}},
 {gia:[44,"Giá rao liền kề khoảng 150–200 tr/m² đất dù khu chưa hình thành.",[["Liền kề","khoảng 11,6–18,1 tỷ"],["Song lập","khoảng 19,6–38,2 tỷ"]]],
  tk:[36,"Phần lớn tin là hàng CĐT, bán lại phải cạnh tranh.",[["Tin rao bán","148 tin"]]],
  tang:[60,"Trông vào cầu Cần Giờ, đường sắt 2028–2029.",[["Cầu Cần Giờ","dự kiến xong 2029"]]]});
up("hlx",{conf:"Trung bình", place:"Hạ Long, Quảng Yên, Quảng Ninh", alias:["ha long xanh","halong xanh","global gate ha long","vin ha long","vinhomes ha long","ha long","vin ha long xanh","hlx"],
 big:"CÂN NHẮC, chọn đúng căn: liền kề Thiên Đường Nhiệt Đới 1 khoảng 5,3–8,1 tỷ, ưu tiên vốn tự có.",
 text:"Đại đô thị trên 6.200 ha, đang bán Thiên Đường Nhiệt Đới 1 và Vịnh Bình Minh 1. Tổng tiền thấp nhất trong các đại đô thị Vinhomes phía Bắc, nhưng nguồn cung rất lớn và người mua chủ yếu là nhà đầu tư.",
 fit:fit("Chỉ với tiền nhàn rỗi, giữ 3–5 năm.","Chưa phù hợp: chưa bàn giao, chưa có tin cho thuê.","Chỉ hợp nếu sống, làm việc tại Quảng Ninh, Hải Phòng.","Hợp nếu dùng vốn tự có, chờ đường sắt và VinWonders."),
 buy:PR.hlx.buy, risk:["Nguồn cung rất lớn trong nhiều năm.","Giá rao lẫn giá sau voucher.","CĐT chưa công bố ngày bàn giao."], src:S_HL,
 u:{sale:122, rentN:0, units:{"Liền kề":{p:[5.3,12.3],k:"ok"},"Song lập":{p:[11,26.1],k:"warn"},"Đơn lập":{p:[19.3,44.9],k:"warn"}}}},
 {gia:[60,"Liền kề từ khoảng 5,3 tỷ, giá rao lẫn giá sau voucher.",[["Liền kề","khoảng 5,3–12,3 tỷ"],["Song lập","khoảng 11–26,1 tỷ"]]]});
up("oly",{tag:"GlobalCentre", name:"Vinhomes Global Centre (Vinhomes Olympic cũ)", place:"Thanh Trì, Thường Tín, Thanh Oai, Hà Nội", conf:"Thấp – chưa mở bán",
 alias:["olympic","global sportia","sportia","vin olympic","vinhomes olympic","ngoc hoi","thuong tin","thanh oai","global centre","global center","vinhomes global center","vgct","khu do thi the thao"],
 big:"CÂN NHẮC: chưa mở bán, chưa có giá CĐT; chuẩn bị vốn, theo dõi liền kề phân khu A.",
 text:"Đại đô thị thể thao khoảng 9.139 ha phía Nam Hà Nội, vừa đổi tên từ Vinhomes Olympic. Hạ tầng quanh khu mạnh nhưng CĐT chưa mở bán, chưa có bảng giá, tiến độ toàn khu tới 2036.",
 fit:fit("Đáng theo dõi, chỉ vào khi có bảng giá và hợp đồng rõ.","Chưa phù hợp.","Chưa phù hợp trong 3–5 năm tới.","Theo dõi, chờ giá CĐT của giai đoạn 1."),
 buy:gc.buy, risk:["Chưa đủ điều kiện bán.","Giá đang lan truyền là môi giới ước.","Tiến độ toàn khu tới 2036."], src:S_GC,
 comp:[["Vinhomes Ocean Park 2","Liền kề","110–185 tr/m² đất","tk","Bên kia sông Hồng, cùng hưởng cầu Ngọc Hồi, đã có cư dân.","Văn Giang, Hưng Yên"],["Vinhomes Global Gate","Liền kề","235–380 tr/m² đất","tk","Gần trung tâm hơn, đang bàn giao.","Đông Anh, Hà Nội"]],
 u:{sale:0, rentN:0, units:{"Liền kề":{k:"warn"},"Song lập":{k:"warn"},"Đơn lập":{k:"warn"}}}},
 {gia:[40,"CĐT chưa công bố giá; giá đang lan truyền là môi giới ước.",[["Giá CĐT","chưa công bố"]]],
  khan:[15,"Quy mô khoảng 1,15 triệu dân, ra hàng tới 2036.",[["Quy mô","khoảng 9.139 ha"],["Tổng vốn","khoảng 1.225.011 tỷ"]]],
  sp:[50,"Chưa có bảng hàng để chọn dòng.",[["Mở bán","chưa có lịch"]]]});

/* ========== CĂN HỘ TRONG 3 KHU ========== */
function hi(c){
 const pa = get(c.parent), PA = PR[c.parent];
 let p = get(c.id);
 const base = {id:c.id, parent:c.parent, name:c.name, tag:c.short, place:c.place, conf:"Thấp – chưa mở bán", alias:c.alias, s:c.s, big:c.big, text:c.text, fit:c.fit, buy:c.buy, risk:c.prisk, comp:c.comp, src:c.src, u:c.u, ...(c.hide?{hide:true}:{})};
 const q15 = Object.assign({}, pa.q15, {cdt:[c.cdt[0],c.cdt[1]]});
 if(p) Object.assign(p,base,{q15}); else P.push(Object.assign({},base,{q15}));
 for(const k of ["cl","views","infra","adj"]) if(DEEP[k]&&DEEP[k][c.parent]) DEEP[k][c.id] = DEEP[k][c.parent];
 for(const a of Object.values(DEEP.city||{})) if(a.includes(c.parent)&&!a.includes(c.id)) a.push(c.id);
 const pay = clone((PR[c.payFrom]||PA).pay);
 pay.plans.tts.name = "Trả thẳng (dự kiến)"; pay.plans.v70.name = "Vay ngân hàng 70% (dự kiến)";
 pay.plans.tts.steps = [[0.05,"Đặt cọc theo luật không quá 5%"],[0.95,"Ký HĐMB và đóng theo tiến độ CĐT công bố"]]; pay.plans.v70.steps = [[0.05,"Đặt cọc theo luật không quá 5%"],[0.25,"Ký HĐMB: bạn đóng thêm khoảng 25%"],[0.70,"Ngân hàng giải ngân 70%",1]];
 pay.steps = clone(pay.plans.tts.steps); pay.hand = c.hand; pay.cap = 0.085;
 pay.plans.tts.note = pay.plans.v70.note = "CĐT chưa công bố cách trả tiền; lịch này chỉ là tạm tính.";
 pay.perks = ["CĐT chưa công bố chính sách bán hàng chính thức"]; pay.ttsNeed = "đủ tiền theo tiến độ CĐT công bố"; pay.ttsDays = "Theo tiến độ CĐT công bố"; pay.ttsCK = "chưa có chiết khấu CĐT";
 pay.foot = "Giá là giá dự kiến môi giới đưa ra, có thể đổi khi mở bán. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu, sau đó thả nổi.";
 pay.src = `Tin rao và trang môi giới ${c.name} (12/2026)`;
 const pr = Object.assign(clone(PA), {
  kinds:["hi"], handed:false, short:c.short, devWord:c.dev, twWord:c.tw, handover:c.ho, handoverShort:c.hoShort, handoverNote:c.hoNote, hoTxt:c.hoTxt, notSale:c.notSale, priceLbl:"giá dự kiến theo tin rao, trang môi giới 12/2026", priceWord:"giá dự kiến", nsLbl:"Giá dự kiến môi giới đưa ra", payNames:{cn:"giá dự kiến"},
  resale:c.resale, altTxt:c.alt, pay, fin:{loan:0.7, years:25, rates:[8.5,10,13], zeroTxt:"CĐT chưa công bố gói hỗ trợ lãi", note:"Chờ chính sách chính thức rồi mới tính khoản vay."},
  nearbyArea:c.nbArea, nearby:c.nearby, nearbyNote:"Giá là giá rao trên Batdongsan (12/2026)."+(c.kmNote||(c.nearby.some(x=>x.km!=null)?" Quãng đường lái xe theo Google Maps 24/12/2026.":"")), nbRead:c.nbRead, zone:c.zone, pm:c.pm, pmCmp:c.pm[1]?c.pm:null, pmNote:c.pmNote, pmTxt:c.pm[1]?`khoảng ${c.pm[0]}–${c.pm[1]} tr/m²`:"chưa có giá CĐT", giaMets:c.giaMets,
  towers:c.towers, facesNote:"Chưa có mặt bằng căn chính thức; xem bản vẽ khi CĐT mở bán.", floors:PR.lsb?PR.lsb.floors:PR.lop.floors,
  phap:c.phap, gate:c.gate, phapBadge:c.badge, cdt:c.cdt, xd:c.xd, noi:c.noi, cd:c.cd, lapnay:[24,"Chưa mở bán, chưa bàn giao nên chưa ở được."],
  cpsh:[60,"Căn hộ: phí quản lý tính theo m² thông thủy, CĐT chưa công bố biểu phí."], gia:c.gia, giaBig:"", tk:c.tk,
  who:{small:"Người mua lại Studio, 1PN: nhà đầu tư nhỏ, người trẻ.",mid:"Người mua lại 2PN: gia đình trẻ.",big:"Người mua lại 3PN: gia đình có con. Tệp hẹp."}, whoLive:{small:"Người mua lại Studio, 1PN: người trẻ, người độc thân.",mid:"Người mua lại 2PN: gia đình trẻ.",big:"Người mua lại 3PN: gia đình có con."},
  khanTxt:c.khan, nice2:c.nice2, tang:c.tang, rr:c.rr, giugia:[48,"Chưa có giao dịch nên chưa biết giữ giá thế nào."], buy:c.buy, risk:c.risk, pick:c.pick, src:c.src});
 PR[c.id] = pr;
}
const S7 = (g,k,l,t,sp,ph) => ({gia:g,khan:k,tk:l,tang:t,sp,phap:ph,dong:[20,"Chưa có dòng tiền tới khi nhận nhà.",[LAI]]});
const HF = [["Mặt nước, biển, vịnh",88,"view đẹp nhất, thường giá cao nhất"],["Nội khu, công viên",78,"yên tĩnh"],["Đường lớn",62,"thoáng nhưng ồn, bụi"]];
const HOI = ["Chưa mở bán: phiếu giữ chỗ phải ghi rõ hoàn tiền khi nào, không chuyển tiền cho cá nhân.",{cash:"Chỉ đóng tiền lớn khi có HĐMB và bảo lãnh ngân hàng.",loan:"Chờ gói vay chính thức, thử tính với lãi thả nổi 13–16%/năm."},"Xem văn bản đủ điều kiện bán của Sở Xây dựng cho đúng tòa."];

/* Imperia Green Paradise (MIK) */
hi({id:"igp", parent:"vgpd", name:"Imperia Green Paradise", short:"IGP", place:"Vịnh Ngọc, Cần Giờ, TP.HCM", dev:"của MIK Group", tw:"đợt", alias:["imperia green paradise","imperia can gio","mik can gio","igp"], hand:30,
 ho:"chưa công bố", hoShort:"đang nhận booking", hoTxt:"Đang nhận booking, chưa mở bán", hoNote:"MIK đang nhận booking, chưa mở bán, chưa công bố ngày bàn giao.", notSale:"MIK đang nhận booking, chưa mở bán nên chưa có căn để ký; giá là dự kiến",
 resale:"Dự án chưa mở bán: giá đang rao là giá dự kiến, chưa có HĐMB để ký.", alt:"liền kề Vịnh Ngọc cùng khu nếu đủ vốn, hoặc căn hộ Vinhomes Grand Park đã có cư dân",
 nbArea:"căn hộ khu Đông, Nam TP.HCM", nearby:[{n:"Vinhomes Grand Park", at:"Thủ Đức, TP.HCM", km:71.1, st:"Đã bàn giao", m:[40,80], p2:null, tip:"Ở được ngay, đã đông dân."}], nbRead:"Giá dự kiến Imperia Green Paradise 48–64 tr/m² ngang khoảng giá rao Vinhomes Grand Park (40–80 tr/m²) dù ở xa trung tâm hơn nhiều.",
 zone:"Imperia Green Paradise (MIK Group) nằm ở Vịnh Ngọc, Vinhomes Green Paradise: quỹ đất khoảng 103 ha, 50 ha làm cao tầng, khoảng 25.000 căn, giai đoạn 1 khoảng 5.000 căn. Đang nhận booking, chưa mở bán",
 pm:[48,64], pmNote:"giá dự kiến khoảng 48–64 triệu/m² theo trang môi giới", giaMets:[["Giá dự kiến","khoảng 48–64 tr/m²"],["Batdongsan tham khảo (9/2026)","khoảng 57,6–73,9 tr/m²"],["Vinhomes Grand Park (rao)","khoảng 40–80 tr/m²"]],
 towers:{G1:{name:"Giai đoạn 1", per:0, short:"khoảng 5.000 căn, đang nhận booking", info:"Giai đoạn 1 khoảng 5.000 căn, chưa công bố tên tòa, mặt bằng.", nice2:"2PN 51–60 m² nhìn biển hồ, tầng trung", faces:HF, units:{
  "Studio":U([33,33],[1.9,2.1],"warn","Giá dự kiến theo tin rao: 33 m² khoảng 1,9–2,1 tỷ."),
  "1BR":U([45,50],[2.3,2.7],"warn","Giá dự kiến theo tin rao: 45–50 m² khoảng 2,3–2,7 tỷ."),
  "2BR":U([51,81],[3.5,4.8],"warn","Giá dự kiến theo tin rao: 51–60 m² từ 3,5 tỷ, 81 m² khoảng 4,8 tỷ."),
  "3BR":NO("3PN","3PN chưa có giá dự kiến.",40)}}},
 phap:[42,"Đang nhận booking, chưa mở bán, chưa thấy văn bản đủ điều kiện bán.",[["Tình trạng","nhận booking"]]], gate:"Pháp lý: chưa mở bán, chưa ký được HĐMB; chờ văn bản đủ điều kiện bán", badge:"Đang nhận booking, chưa mở bán",
 cdt:[74,"MIK Group: đã bàn giao Imperia Garden, Imperia Smart City ở Hà Nội. Quy mô, thương hiệu nhỏ hơn Vinhomes, Masterise.",[["Phát triển","MIK Group"],["Đã bàn giao","Imperia Garden, Imperia Smart City"]]],
 xd:[66,"Chưa công bố chuẩn bàn giao, nội thất."], noi:[60,"Tiện ích trong khối căn hộ chưa công bố chi tiết; dùng chung tiện ích Green Paradise, đang làm tới 2027–2028."], cd:[44,"Chưa có cư dân; nhóm quan tâm chính là nhà đầu tư nhỏ, người mua căn nghỉ cuối tuần."],
 gia:[52,"Tổng tiền thấp nhất để vào Green Paradise, nhưng giá mới là dự kiến."], tk:[36,"Chưa mở bán; giai đoạn 1 đã khoảng 5.000 căn nên bán lại sẽ cạnh tranh nhiều."], khan:[20,"Quy hoạch khoảng 25.000 căn hộ: nguồn cung cùng loại rất lớn."],
 nice2:"2PN 51–60 m² nhìn biển hồ, tầng trung", tang:[54,"Phụ thuộc cầu Cần Giờ (dự kiến 2029) và nguồn cung khoảng 25.000 căn."], rr:[46,"Rủi ro chính: chưa đủ điều kiện bán, chưa có ngày bàn giao, kết nối phụ thuộc phà."],
 buy:[["warn","2BR 51–81 m² khoảng 3,5–4,8 tỷ (dự kiến): dòng dễ dùng nhất, chờ bảng giá và mặt bằng."],["warn","Studio, 1BR khoảng 1,9–2,7 tỷ (dự kiến): vốn thấp nhưng rất nhiều căn cùng loại."]],
 risk:[...HOI,"Cầu Cần Giờ dự kiến 2029: hỏi ngày nhận nhà so với mốc này."], pick:"Chờ mở bán, xem 2PN 51–60 m² nhìn biển hồ, tầng trung.", prisk:["Chưa mở bán, chưa có ngày bàn giao.","Khoảng 25.000 căn theo quy hoạch."],
 src:[["Batdongsan – căn hộ Vinhomes Green Paradise (xem 23/12/2026)",BDS("ban-can-ho-chung-cu-vinhomes-green-paradise")],["Trang môi giới – căn hộ trong Green Paradise","https://vinhomehanoi.vn/vinhomes-tp-hcm/vinhomes-can-gio-vinhomes-green-paradise/can-ho-chung-cu-vinhomes-green-paradise-can-gio/"]],
 s:S7([52,"Giá dự kiến 48–64 tr/m².",[["2PN","khoảng 3,5–4,8 tỷ (dự kiến)"]]],[20,"Khoảng 25.000 căn theo quy hoạch.",[["Giai đoạn 1","khoảng 5.000 căn"]]],[36,"Chưa mở bán.",[["Tin rao","khoảng 20 tin"]]],[54,"Phụ thuộc cầu Cần Giờ.",[["Cầu Cần Giờ","dự kiến 2029"]]],[54,"2PN dễ dùng nhất.",[["2PN","51–60 m²"]]],[42,"Đang nhận booking.",[["Tình trạng","chưa mở bán"]]]),
 big:"CÂN NHẮC: MIK chưa mở bán, theo dõi 2PN 51–60 m², chưa vội giữ chỗ.", text:"Khối căn hộ của MIK Group ở Vịnh Ngọc, Vinhomes Green Paradise, đang nhận booking. Tổng tiền thấp nhưng chưa có giá chính thức, chưa có ngày bàn giao.",
 fit:fit("Chờ giá chính thức; cần giữ qua 2029.","Chưa phù hợp: khu chưa có cư dân.","Chưa phù hợp nếu làm việc ở trung tâm.","Theo dõi, chờ giá và mốc cầu Cần Giờ."),
 comp:[["Vinhomes Grand Park","Chung cư","40–80 tr/m² sàn","tk","Đã đông dân, gần trung tâm hơn.","Thủ Đức, TP.HCM"]],
 u:{sale:20,rentN:0,units:{"Studio":{p:[1.9,2.1],k:"warn"},"1PN":{p:[2.3,2.7],k:"warn"},"2PN":{p:[3.5,4.8],k:"warn"}}}});

/* The Sunrise Bay (Hạ Long Xanh) */
const SB_U = () => ({
 "Studio":U([30,33],[1.6,3],"warn","Tin rao 7–12/2026 ghi 1,6–2,6 tỷ, trang môi giới ghi 2,6–3 tỷ: lệch xa vì chưa có bảng giá CĐT."),
 "1BR":U([45,49],[3.3,4.4],"warn","2 tin: 45 m² 3,42 tỷ, 48,6 m² 3,36 tỷ. Trang môi giới ghi 3,3–4,4 tỷ."),
 "1BR+":NO("1PN+","Trang môi giới ghi khoảng 3,7–4,8 tỷ nhưng chưa có tin rao, chưa rõ diện tích.",40),
 "2BR":U([65,70],[5.2,8.1],"warn","1 tin 70 m² 5,18 tỷ. Trang môi giới ghi căn góc khoảng 70 m² 5,5–8,1 tỷ."),
 "3BR":NO("3PN","Mới có tin căn ghép khoảng 100 m², chưa có giá.",70)});
const SBT = [["G1","Tòa Golf Bay 1"],["G2","Tòa Golf Bay 2"],["F1","Tòa Forest Bay 1"],["F2","Tòa Forest Bay 2"],["F3","Tòa Forest Bay 3"]];
hi({id:"srb", parent:"hlx", name:"The Sunrise Bay", short:"SRB", place:"Vịnh Bình Minh 2, Hạ Long, Quảng Ninh", dev:"của Vinhomes", tw:"tòa", alias:["the sunrise bay","sunrise bay","sunrise bay ha long","can ho ha long xanh","chung cu ha long xanh","golf bay","forest bay","srb"], hand:20,
 ho:"dự kiến quý III/2028", hoShort:"theo trang môi giới", hoTxt:"Đang nhận đặt chỗ, chưa có giá CĐT; dự kiến nhận nhà quý III/2028", hoNote:"Đã giới thiệu 7/2026, khoan cọc 7/2026. Trang môi giới ghi nhận nhà quý III/2028; CĐT chưa công bố.",
 notSale:"chưa thấy bảng giá CĐT và văn bản đủ điều kiện bán căn hộ; giá đang rao là dự kiến",
 resale:"Chưa có bảng giá CĐT: giá đang rao là giá dự kiến của môi giới. Hỏi văn bản đủ điều kiện bán trước khi đặt cọc.", alt:"liền kề Thiên Đường Nhiệt Đới 1 cùng khu từ khoảng 5,3 tỷ",
 nbArea:"nhà đất cùng khu Hạ Long Xanh", nearby:[{n:"Liền kề Thiên Đường Nhiệt Đới 1", at:"Vinhomes Hạ Long Xanh", km:null, st:"Đang bán, giãn xây", m:[102,110], p2:null, tip:"Tổng tiền từ khoảng 5,3 tỷ, sở hữu nhà đất."}], nbRead:"2PN Sunrise Bay (dự kiến 5,2–8,1 tỷ) ngang tổng tiền liền kề Thiên Đường Nhiệt Đới 1 (khoảng 5,3–8,1 tỷ): so kỹ trước khi chọn căn hộ.",
 zone:"The Sunrise Bay gồm 5 tòa 25 tầng trên 4,3 ha ở Vịnh Bình Minh 2: Golf Bay G1, G2 và Forest Bay F1, F2, F3; khoảng 21 căn, 6 thang máy mỗi sàn. Sát quốc lộ 18, đại lộ Apollo và ga theo quy hoạch. Số căn các nguồn ghi lệch nhau (770 hoặc khoảng 2.300)",
 pm:[53,116], pmNote:"giá dự kiến theo tin rao, trang môi giới", giaMets:[["2PN dự kiến","khoảng 5,2–8,1 tỷ"],["1PN dự kiến","khoảng 3,3–4,4 tỷ"],["Liền kề cùng khu","từ khoảng 5,3 tỷ"]],
 towers:Object.fromEntries(SBT.map(([k,n])=>[k,{name:n, per:0, short:k[0]==="G"?"cụm Golf Bay, 25 tầng":"cụm Forest Bay, 25 tầng", info:`${n.replace("Tòa ","")}: 25 tầng, khoảng 21 căn mỗi sàn. Giá dự kiến chưa tách theo tòa.`, nice2:"2PN góc khoảng 70 m² nhìn vịnh, tầng trung", units:SB_U(), faces:HF}])),
 phap:[46,"Các đợt xác nhận đủ điều kiện bán đã tìm thấy đều là nhà thấp tầng, chưa thấy văn bản nào cho The Sunrise Bay. Trang môi giới ghi sở hữu lâu dài: chờ văn bản chính thức.",[["Văn bản cho căn hộ","chưa tìm thấy"]]], gate:"Pháp lý: chưa thấy văn bản đủ điều kiện bán căn hộ; hỏi CĐT trước khi đặt cọc", badge:"Chưa thấy văn bản đủ điều kiện bán",
 cdt:PR.op1c.cdt, xd:[76,"Trang môi giới ghi hạng Diamond, nội thất liền tường: sàn gỗ, bếp Bosch hoặc Smeg, thiết bị Grohe, điều hòa. Đối chiếu phụ lục HĐMB.",[["Bàn giao","nội thất liền tường (trang môi giới)"]]],
 noi:[62,"Dùng chung biển hồ, công viên, bãi biển Vịnh Bình Minh khi hoàn thành; tiện ích riêng của 5 tòa chưa công bố chi tiết."], cd:[46,"Chưa có cư dân; nhóm quan tâm chính là nhà đầu tư, người mua căn nghỉ dưỡng."],
 gia:[46,"Giá dự kiến lệch rất xa giữa các nguồn, 2PN ngang tổng tiền liền kề cùng khu."], tk:[36,"Chưa có giao dịch; Hạ Long mở bán gần 11.000 căn hộ trong nửa đầu 2026 nên cạnh tranh lớn."], khan:[34,"5 tòa đầu tiên trong khu nhưng thị trường căn hộ Hạ Long nhiều hàng."],
 nice2:"2PN góc khoảng 70 m² nhìn vịnh, tầng trung", tang:[54,"Hưởng đường sắt tốc độ cao, VinWonders, nhưng căn hộ Hạ Long cạnh tranh lớn."], rr:[56,"Rủi ro chính: chưa có giá CĐT, chưa thấy văn bản đủ điều kiện bán, nguồn tin lệch nhau."],
 buy:[["warn","2BR 65–70 m² khoảng 5,2–8,1 tỷ (dự kiến): so với liền kề cùng khu, cùng tổng tiền."],["warn","Studio, 1BR khoảng 1,6–4,4 tỷ (dự kiến): giá các nguồn lệch xa, chờ bảng giá CĐT."]],
 risk:[...HOI,"Quảng cáo dòng tiền 20–49 triệu/tháng là lời môi giới, chưa có căn nào vận hành để kiểm chứng."], pick:"Chờ bảng giá CĐT, xem 2PN góc nhìn vịnh, tầng trung.", prisk:["Chưa có giá CĐT.","Căn hộ Hạ Long nhiều hàng cạnh tranh."],
 src:[["Batdongsan – căn hộ Vinhomes Global Gate Hạ Long (xem 23/12/2026)",BDS("ban-can-ho-chung-cu-vinhomes-global-gate-ha-long")],["CafeLand – The Sunrise Bay","https://cafeland.vn/du-an/the-sunrise-bay-phan-khu-can-ho-thuoc-vinhomes-global-gate-ha-long-5785.html"],["Trang môi giới – The Sunrise Bay","https://vinhomes-halongxanh.com.vn/chung-cu-vinhomes-ha-long-xanh-the-sunrise-bay/"],S_HL[3],S_HL[4]],
 s:S7([46,"Giá dự kiến lệch xa giữa các nguồn.",[["2PN","khoảng 5,2–8,1 tỷ (dự kiến)"]]],[34,"Căn hộ Hạ Long nhiều hàng.",[["Số tòa","5"]]],[36,"Chưa có giao dịch.",[["Tin rao","khoảng 20 tin"]]],[54,"Trông vào đường sắt, VinWonders.",[["Đường sắt tốc độ cao","mục tiêu 2028"]]],[52,"2PN góc nhìn vịnh.",[["2PN","khoảng 65–70 m²"]]],[46,"Chưa thấy văn bản đủ điều kiện bán.",[["Bàn giao","dự kiến quý III/2028"]]]),
 big:"CÂN NHẮC: chưa có bảng giá CĐT, theo dõi 2PN góc nhìn vịnh.", text:"Cụm căn hộ đầu tiên của Vinhomes Hạ Long Xanh, 5 tòa 25 tầng sát quốc lộ 18. Giá mới là dự kiến và lệch nhau nhiều, chưa thấy văn bản đủ điều kiện bán.",
 fit:fit("Chờ giá CĐT; 2PN đang ngang tổng tiền liền kề cùng khu.","Chưa phù hợp: chưa có căn vận hành để biết giá thật.","Chỉ hợp nếu làm việc ở Hạ Long, chờ được tới 2028.","Theo dõi, so với liền kề cùng khu."),
 comp:[["Căn hộ, condotel Hạ Long mở bán 2026","Chung cư, condotel","khoảng 11.000 căn nửa đầu năm","tk","Nguồn cạnh tranh trực tiếp.","Hạ Long, Quảng Ninh"]],
 u:{sale:20,rentN:0,units:{"Studio":{p:[1.6,3],k:"warn"},"1PN":{p:[3.3,4.4],k:"warn"},"2PN":{p:[5.2,8.1],k:"warn"}}}});

/* Căn hộ Vinhomes Global Centre: phiếu ẩn, câu 1 liệt kê thẳng 4 phân khu */
hi({id:"olc", parent:"oly", hide:true, name:"Căn hộ Vinhomes Global Centre", short:"Global Centre", place:"Thanh Trì, Thường Tín, Thanh Oai, Hà Nội", dev:"của Vinhomes", tw:"phân khu", alias:["can ho global centre","can ho olympic","chung cu olympic","chung cu global centre"], hand:36,
 ho:"chưa công bố", hoShort:"CĐT chưa mở bán", hoTxt:gc.hoTxt, hoNote:gc.handoverNote, notSale:GC_NS, resale:gc.resale, alt:"căn hộ Vinhomes, Masterise đang bán ở khu khác",
 nbArea:"căn hộ trong các đại đô thị quanh Hà Nội", nearby:[{n:"Vinhomes Ocean Park 1", at:"Gia Lâm, Hà Nội", km:18.7, st:"Đã bàn giao", m:[47,73], p2:null, tip:"Đã đông dân, ở được ngay."},{n:"Masteri Grand Avenue", at:"Đông Anh, Hà Nội", km:26.6, st:"Chưa bàn giao", m:[92,122], p2:[5.5,6.9], tip:"Gần trung tâm hơn."}],
 kmNote:" Quãng đường lái xe theo Google Maps 24/12/2026, đo từ khu ga Văn Điển, sát phía Bắc phân khu A; các phân khu khác xa hơn.", nbRead:"Global Centre chưa có giá CĐT để so. Dùng giá rao các khu trên làm mốc khi CĐT ra giá.", zone:gc.zone, pm:[0,0], pmNote:"chưa có giá CĐT", giaMets:[["Giá CĐT","chưa công bố"],["Căn hộ Ocean Park 1 (rao)","khoảng 47–73 tr/m²"]],
 towers:gcTowers(false,()=>Object.fromEntries([["Studio","Studio"],["1BR","1PN"],["1BR+","1PN+"],["2BR","2PN"],["3BR","3PN"]].map(([k,t])=>[k,NO(t,GC_W(t),24)])),GC_FACES),
 phap:gc.phap, gate:gc.gate, badge:gc.phapBadge, cdt:PR.op1c.cdt, xd:gc.xd, noi:gc.noi, cd:gc.cd, gia:gc.gia, tk:gc.tk, khan:gc.khanTxt, nice2:"2PN phân khu A gần ga Ngọc Hồi, tầng trung", tang:gc.tang, rr:gc.rr,
 buy:[["warn","2BR phân khu A gần ga Ngọc Hồi: gần nội đô nhất, chờ bảng giá CĐT."],["warn","Studio, 1BR: căn nhỏ thường ra rất nhiều hàng, chờ bảng giá CĐT."]],
 risk:gc.risk, pick:"Chưa có hàng để chọn. Khi mở bán, xem trước 2PN phân khu A gần ga Ngọc Hồi, tầng trung.", prisk:["Chưa đủ điều kiện bán.","Tiến độ toàn khu tới 2036."], src:S_GC,
 s:get("oly").s, big:"CÂN NHẮC: chưa mở bán, chưa có giá CĐT; theo dõi 2PN phân khu A.", text:"Căn hộ trong đại đô thị thể thao phía Nam Hà Nội, tập trung nhiều nhất ở phân khu A quanh ga Ngọc Hồi. CĐT chưa mở bán, chưa có bảng giá.",
 fit:get("oly").fit, comp:[["Vinhomes Ocean Park 1","Chung cư","47–73 tr/m² sàn","tk","Đã đông dân, ở được ngay.","Gia Lâm, Hà Nội"]],
 u:{sale:0,rentN:0,units:{"Studio":{k:"warn"},"1PN":{k:"warn"},"2PN":{k:"warn"}}}});
window.DXT_VIN3 = {U,NO,fit,lo,hi,S7,HOI,BDS,FLO};   /* dùng chung cho profile-vri.js */
})();
