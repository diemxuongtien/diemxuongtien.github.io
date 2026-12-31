/* Hồ sơ riêng Masteri Sky Quarter (id "msq"), cập nhật 17/12/2026: Sky Tower B theo giá CĐT, Sky Tower A theo giá rao chuyển nhượng, khu thấp tầng River & Park Quarter (CĐT đã bán hết) theo giá rao chuyển nhượng.
   File này tự thêm dự án vào danh sách (không phải sửa projects.js) và khai báo hồ sơ riêng như Cao Xà Lá:
   - chỉ có căn hộ, chọn tòa rồi chọn dòng căn của tòa;
   - giá từng dòng căn: bảng phân tích layout Sky Tower B và quỹ căn độc quyền MSQ (12/2026), tỷ đồng;
   - phương án thanh toán: chính sách bán hàng quỹ căn Sky Tower B áp dụng 12/12/2026 – 31/03/2027.
   Số liệu chưa xác thực ghi "khoảng" hoặc "cần xác nhận". Giá là giá quỹ căn chuyển nhượng HĐMB, không phải giá giao dịch. */
(function(){
const D = window.DXT_DATA, DEEP = window.DXT_DEEP;
if(!D||!D.projects||D.projects.some(p=>p.id==="msq")) return;
/* đại đô thị Vinhomes Wonder City (vwc, phiếu chấm thấp tầng) có khu cao tầng là Masteri Sky Quarter:
   chọn Wonder City rồi chọn "Cao tầng" thì trang chuyển sang phiếu MSQ; ở MSQ có nút quay về thấp tầng Wonder City */
const VWC=D.projects.find(p=>p.id==="vwc"); if(VWC) VWC.subs=[["hi","msq"]];

/* ===== mục dự án (phần chấm chung, dùng khi không có hồ sơ riêng cho tiêu chí) ===== */
D.projects.push({id:"msq",parent:"vwc",tag:"SkyQuarter",name:"Masteri Sky Quarter (Vinhomes Wonder City)",place:"Vinhomes Wonder City, Ô Diên, Hà Nội",conf:"Trung bình",
 alias:["msq","masteri sky quarter","sky quarter","sky tower","sky tower b","sky tower a","masteri dan phuong","masteri wonder city","masterise wonder city","masteri o dien","wonder city can ho","river quarter","park quarter","masteri multilex","simplex masteri","duplex masteri dan phuong","triplex masteri"],
 s:{gia:[62,"Giá quỹ căn Sky Tower B 12/2026 khoảng 69–83 tr/m² thông thủy nếu thanh toán sớm, khoảng 79–96 tr/m² nếu vay hỗ trợ lãi suất. Ngang hoặc cao hơn căn hộ Masterise đã bàn giao ở Tây Mỗ (Masteri West Heights rao khoảng 72–88 tr/m²) dù vị trí xa trung tâm hơn; bù lại là hàng mới, chuẩn Masteri.",[["Sky Tower B thanh toán sớm","khoảng 69–83 tr/m²"],["Sky Tower B giá vay","khoảng 79–96 tr/m²"],["Masteri West Heights bán lại","khoảng 72–88 tr/m²"]]],
    khan:[82,"Masteri Sky Quarter là tổ hợp cao tầng duy nhất trong Vinhomes Wonder City (đại đô thị phần lớn là thấp tầng): chỉ 2 tòa Sky Tower (16 và 22 tầng) và 2 khu thấp tầng 5 tầng, tổng khoảng 668 căn theo trang dự án, trong khi tiện ích dùng chung là của cả đại đô thị (các công viên lớn, 69 tiện ích nội khu) cộng 3 tầng tiện ích trong tòa. Mật độ thấp: Sky Tower B khoảng 12 căn mỗi sàn, 4 thang máy theo trang phân phối (khoảng 3 căn mỗi thang mỗi sàn, cần xác nhận với CĐT), so với tòa West C Masteri West Heights 19 căn mỗi sàn, 5 thang (khoảng 3,8 căn mỗi thang): ít chờ thang, tiện ích ít người chia. Thị trường đã xác nhận tính hữu hạn: Sky Tower A, River Quarter, Park Quarter CĐT đều bán hết, mọi loại căn; Sky Tower B là tòa cuối. Phía Tây vẫn có nguồn cung căn hộ khác (Tây Mỗ, Bắc Từ Liêm) nhưng không có dự án Masteri mới trong Wonder City.",[["Cao tầng trong Wonder City","duy nhất: 2 tòa 16 và 22 tầng"],["Tổng quỹ căn MSQ","khoảng 668 căn (trang dự án)"],["Sky Tower B","12 căn/sàn, 4 thang (khoảng 3 căn/thang)"],["Masteri West Heights tòa West C","19 căn/sàn, 5 thang (khoảng 3,8 căn/thang)"],["CĐT đã bán hết","Sky Tower A, River Quarter, Park Quarter"]]],
    tk:[56,"Người mua lại: gia đình trẻ phía Tây, gia đình nội đô cần nhà rộng hơn khi đường Tây Thăng Long xong, người làm việc trục Tây Thăng Long – Bắc Từ Liêm. Sky Tower A và 2 khu thấp tầng CĐT bán hết. Tin chuyển nhượng Sky Tower A rao cắt lỗ chủ yếu ở dòng nhỏ (Batdongsan 12/2026).",[["Cư dân đầu tiên Wonder City","3/2026"],["Chuyển nhượng Sky Tower A","rao 65–85 tr/m², cắt lỗ chủ yếu dòng nhỏ"]]],
    tang:[70,"Động lực chính là hạ tầng xong khoảng 2027: Đại lộ Tây Thăng Long (tới Tây Hồ khoảng 15–20 phút), Vành đai 4 và cầu Hồng Hà; metro số 5 đã khởi công; Wonder City hoàn thiện dần. Ngắn hạn: tin chuyển nhượng dòng nhỏ Sky Tower A rao dưới giá HĐMB, căn lớn đa phần người mua để ở nên ít người bán.",[["Đại lộ Tây Thăng Long","dự kiến thông xe 2027"],["Cầu Hồng Hà","dự kiến 2027"],["Bàn giao Tower B","khoảng quý III/2028"]]],
    sp:[72,"1BR+ và 2BR tổng tiền khoảng 3,3–6 tỷ, vừa túi số đông; 2BR+ có thêm phòng đa năng.",[["1BR+","khoảng 3,3–4,8 tỷ"],["2BR","khoảng 4,5–6 tỷ"]]],
    phap:[78,"Mua bằng hợp đồng chuyển nhượng HĐMB (bên chuyển nhượng đã ký HĐMB với chủ đầu tư). Bàn giao Tower B dự kiến khoảng quý III/2028 theo tin rao, chưa có văn bản CĐT.",[["Hình thức","chuyển nhượng HĐMB"],["Chờ nhận nhà","khoảng 1,5–2 năm"]]],
    dong:[52,"Chưa có tiền thuê tới khi bàn giao. Gói vay 70% lãi 0% tới bàn giao hoặc 30/09/2028 nên không phải trả lãi trong thời gian chờ nếu bàn giao đúng hẹn. Lợi suất thuê dự kiến khoảng 2–3%/năm, thấp hơn lãi thả nổi.",[["Lãi vay thả nổi","12–14%/năm"]]]},
 big:"Cân nhắc, chọn đúng căn: hợp người ở thực phía Tây và người giữ dài hạn, vay theo gói 70% của chính sách.",
 text:"Điểm mạnh: căn hộ Masteri mới, tổng tiền vừa phải (khoảng 2,3–9,2 tỷ), nằm trong đại đô thị Wonder City cạnh Vành đai 4 và công viên lớn; chính sách vay 70% lãi 0% tới khi bàn giao hoặc 30/09/2028. Khi Đại lộ Tây Thăng Long, cầu Hồng Hà xong (dự kiến 2027) tới Tây Hồ khoảng 15–20 phút. Điều cần cân nhắc: hiện tại vào phố cổ còn khoảng 50 phút, khu còn thưa dân, mua bằng chuyển nhượng HĐMB nên phải kiểm tra kỹ bên chuyển nhượng.",
 fit:{"Đầu tư tăng giá":"Có cửa nếu giữ qua mốc cầu Hồng Hà, Vành đai 4 và tới khi Wonder City đông dân; không hợp lướt sóng.","Mua cho thuê":"Studio, 1BR+ cho thuê được nhưng khu còn thưa dân, giá thuê chưa cao; chỉ có tiền thuê sau bàn giao.","Mua để ở":"Hợp nếu làm việc hoặc sinh sống phía Tây, Tây Bắc Hà Nội và cần căn hộ mới chuẩn Masteri, tổng tiền vừa phải."},
 buy:[["ok","2BR đẹp (mặt Đông Bắc, từ tầng 10) và 2BR+ góc."],["ok","Căn góc view công viên, hướng Đông Nam."],["ok","3BR, căn góc lớn: ít căn, ít bị cắt lỗ, giữ giá tốt."],["warn","Studio, 1BR+ và 2BR thường: nhiều căn, nhiều người mua đầu tư; thị trường xuống dễ cạnh tranh giá, cắt lỗ."]],
 risk:["Mua bằng chuyển nhượng HĐMB: kiểm tra bên chuyển nhượng và xác nhận của CĐT.","Mốc bàn giao Tower B chưa có văn bản CĐT; gói 0% chỉ tới 30/09/2028.","Khu còn thưa dân; kết nối nhanh vào Tây Hồ phụ thuộc Đại lộ Tây Thăng Long, cầu Hồng Hà (dự kiến 2027)."],
 comp:[["Masteri West Heights","Chung cư bán lại","~72–88 tr/m²","ngang","Cùng thương hiệu Masteri, đã bàn giao 2023, gần trung tâm hơn (Tây Mỗ); 2PN rao khoảng 3,4–4,7 tỷ.","Smart City, Tây Mỗ, Hà Nội"],
  ["Lumière Evergreen","Chung cư bán lại","~76–105 tr/m²","cao","Dòng Lumière cao cấp hơn, đã bàn giao 2026, nằm trong Smart City.","Smart City, Tây Mỗ, Hà Nội"],
  ["Vinhomes Smart City","Chung cư bán lại","~58–93 tr/m²","thap","Đại đô thị đã đông dân, tiện ích đủ; chuẩn bàn giao thấp hơn Masteri.","Tây Mỗ, Nam Từ Liêm, Hà Nội"]],
 src:[["Masterise Homes – trang chính thức Masteri Sky Quarter","https://masterisehomes.com/masteri-sky-quarter"],["Batdongsan – bán căn hộ Masteri Sky Quarter","https://batdongsan.com.vn/ban-can-ho-chung-cu-masteri-sky-quarter"]],
 /* phần tự chấm bổ sung (giống projects-q15.js): devOf đọc dòng "cdt" để biết dự án của Masterise */
 q15:{cdt:[85,"Masterise Homes: thương hiệu Masteri, Lumière, nhiều dự án đã bàn giao đúng chuẩn."]},
 /* có số liệu căn hộ (để trang nhận đây là dự án chung cư); giá chi tiết lấy ở hồ sơ riêng bên dưới */
 u:{sale:0,rentN:0,units:{"Studio":{p:[2.3,2.7],k:"warn"},"1PN":{p:[3.3,4.8],k:"ok"},"2PN":{p:[4.5,7.3],k:"ok"},"3PN":{p:[6.3,9.2],k:"warn"}}}
});

/* nhóm so giá, thành phố, hạ tầng, view (như projects-deep.js) */
if(DEEP){
 if(DEEP.cl) DEEP.cl.msq="Hà Nội phía Tây";
 if(DEEP.city&&DEEP.city.hn&&!DEEP.city.hn.includes("msq")) DEEP.city.hn.push("msq");
 if(DEEP.adj) DEEP.adj.msq=[-3,"Chưa bàn giao (Sky Tower B dự kiến khoảng quý III/2028 theo tin rao, CĐT chưa công bố mốc); khu Wonder City còn thưa dân."];
}

/* ===== hồ sơ riêng ===== */
window.DXT_PROFILE = window.DXT_PROFILE || {};
window.DXT_PROFILE.msq = {
 kinds: ["hi"],
 updated: "31/12/2026",
 short: "MSQ",
 handover: "quý III/2028",
 handoverShort: "dự kiến, cần xác nhận với CĐT",
 handoverNote: "Chưa có văn bản CĐT về ngày bàn giao Sky Tower B. Tin rao 12/2026 ghi quý II–III/2028; chính sách bán hàng 12/2026 cho lãi 0% tới khi đủ điều kiện bàn giao hoặc 30/09/2028, khớp với mốc khoảng quý III/2028. Một số trang cũ ghi cao tầng xong cuối 2027.",
 priceDate: "12/2026",
 /* tts = thanh toán sớm (chiết khấu 13%), htls = giá vay hỗ trợ lãi suất (giá gốc). Không có giá tiến độ chuẩn */
 payNames: {tts: "thanh toán sớm", htls: "vay hỗ trợ lãi suất"},
 baseKey: "htls",
 /* trả thẳng không vay = thanh toán sớm */
 cashKey: "tts",
 /* phương án thanh toán theo chính sách bán hàng quỹ căn Sky Tower B áp dụng 12/12/2026 – 31/03/2027.
    Mỗi đợt: [tỷ lệ tổng giá trị giao dịch, mô tả, 1 nếu ngân hàng giải ngân]. Kinh phí bảo trì đóng khi nhận bàn giao, không tính vào 100%. */
 pay: {
  plans: {
   tts: {name: "Thanh toán sớm (vốn tự có)", price: "tts", note: "Chiết khấu 13% trên tổng giá trị giao dịch. Đóng đủ 100% trong khoảng 70 ngày kể từ ký xác nhận đăng ký, ký hợp đồng chuyển nhượng HĐMB (HĐCN) khi đóng đủ.",
    steps: [[0.10, "Đợt 1, trong 10 ngày kể từ ký xác nhận đăng ký: 10% (đã gồm 50 triệu đặt trước), ký văn bản thỏa thuận"], [0.20, "Đợt 2, trong 30 ngày kể từ đợt 1: 20%"], [0.70, "Đợt 3, ký HĐCN trong 60 ngày kể từ đợt 1: 70%. Khi nhận bàn giao đóng thêm kinh phí bảo trì"]]},
   v70: {name: "Vay 70% hỗ trợ lãi suất", price: "htls", loan: 0.7, note: "Giá vay (không chiết khấu 13%). Techcombank cho vay 70%, lãi 0% từ lần giải ngân đầu tới khi đủ điều kiện bàn giao hoặc 30/09/2028 (mốc nào đến trước), ân hạn gốc tới 24 tháng sau đó; 24 tháng tiếp theo lãi trần 7,5%/năm, phần vượt bên chuyển nhượng trả. Không mất phí trả nợ trước hạn tới 30/09/2028 (trừ khi trả bằng tiền vay ngân hàng khác).",
    steps: [[0.10, "Đợt 1, trong 10 ngày kể từ ký xác nhận đăng ký: 10% (đã gồm 50 triệu đặt trước)"], [0.20, "Đợt 2, trong 30 ngày kể từ đợt 1: bạn đóng 20%, ký HĐCN"], [0.70, "Cùng đợt 2: Techcombank giải ngân 70%. Khi nhận bàn giao chỉ đóng thêm kinh phí bảo trì", 1]]}
  },
  steps: [[0.10, "Đợt 1: 10% trong 10 ngày kể từ ký xác nhận đăng ký"], [0.20, "Đợt 2: 20% trong 30 ngày kể từ đợt 1"], [0.70, "Ký HĐCN: 70% (tự có, hoặc Techcombank giải ngân nếu vay)"]],
  perks: ["Hỗ trợ 24 tháng phí quản lý kể từ ngày CĐT thông báo bàn giao", "Hỗ trợ 24 tháng phí gửi 1 ô tô", "Chiết khấu quà tặng 1% tổng giá trị giao dịch (2% nếu là cư dân Vinhomes Wonder City hoặc bố mẹ, vợ chồng, con, anh chị em ruột của cư dân)"],
  /* tháng của từng đợt tính từ lúc ký (khoảng 01/2027); bàn giao khoảng quý III/2028 = tháng 20; lãi 0% của gói vay tới 30/09/2028 = tháng 20 */
  mo: {tts: [0, 1, 2], v70: [0, 1, 1]},
  hand: 20,
  free: {v70: 20},
  self: [9, 12], after: 10, yrs: 23,
  /* thanh toán sớm vẫn vay được Techcombank tới 70% (Giải pháp tài chính vượt trội): lãi bảo đảm 7,5%/năm trong 24 tháng từ lần giải ngân đầu */
  selfCap: {rate: 7.5, mo: 24},
  selfName: "Thanh toán sớm, tự vay Techcombank phần còn thiếu",
  selfTxt: "Chính sách cho phép khách thanh toán sớm vay Techcombank tới 70% (Giải pháp tài chính vượt trội) sau khi tự đóng tối thiểu 30%: lãi bảo đảm 7,5%/năm trong 24 tháng kể từ lần giải ngân đầu, ân hạn lãi tới 6 tháng, ân hạn gốc tới 24 tháng; khoản vay phải giải ngân trước 31/03/2027. Hết 24 tháng lãi theo Techcombank. ",
  ttsNeed: "đủ 100% giá bán trong khoảng 70 ngày",
  ttsCK: "chiết khấu 13% trên tổng giá trị giao dịch",
  cashName: "thanh toán sớm",
  ttsDays: "Trong khoảng 70 ngày",
  foot: "Gói vay 70%: lãi 0% tới khi đủ điều kiện bàn giao hoặc 30/09/2028 (mốc nào đến trước), sau đó 24 tháng lãi trần 7,5%/năm (chỉ trả lãi, chưa trả gốc). Bàn giao tính tạm khoảng tháng {H} sau khi ký (khoảng quý III/2028); nếu bàn giao chậm hơn 30/09/2028 thì từ 10/2028 bắt đầu tính lãi 7,5%/năm và cột lãi tới bàn giao sẽ tăng. Thanh toán sớm có vay Techcombank: 7,5%/năm trong 24 tháng đầu, sau đó tính {SR}%/năm. Trả góp sau đó: gốc + lãi {YR} năm, lãi {AR}%/năm. Giá đã gồm VAT; chưa gồm kinh phí bảo trì, chiết khấu quà tặng 1–2% và tiền lãi bạn mất đi khi rút tiết kiệm.",
  src: "Chính sách bán hàng quỹ căn hộ Masteri Sky Quarter – tòa Sky Tower B (khối tháp HH4-3), áp dụng 12/12/2026 – 31/03/2027 hoặc tới khi có chính sách thay thế; phiếu tính giá MSQ HH4 ngày 11–12/12/2026. Khách nhận chuyển nhượng HĐMB, phần còn lại của HĐMB thanh toán cho CĐT theo tiến độ HĐMB do bên chuyển nhượng thực hiện"
 },
 nearbyArea: "căn hộ đã bàn giao phía Tây, Tây Bắc Hà Nội, cách khu Wonder City khoảng 9–13 km",
 nearby: [
  {n: "Masteri West Heights", at: "Smart City, Tây Mỗ, Nam Từ Liêm", km: 12, st: "Đã bàn giao 2023", m: [72, 88], p2: [3.4, 4.7], r2: [10.5, 15], tip: "Cùng thương hiệu Masteri, gần trung tâm hơn, cư dân đông."},
  {n: "Lumière Evergreen", at: "Smart City, Tây Mỗ, Nam Từ Liêm", km: 12, st: "Đã bàn giao từ 5/2026", m: [76, 105], p2: [4.3, 7.3], r2: [10, 15], tip: "Dòng Lumière cao cấp hơn Masteri."},
  {n: "Vinhomes Smart City", at: "Tây Mỗ, Nam Từ Liêm", km: 12, st: "Đã bàn giao từ 2020", m: [58, 93], p2: [2.9, 5.2], r2: [8, 16], tip: "Đại đô thị đã đông dân, nhiều tòa, giá rao rộng."},
  {n: "Sunshine City", at: "Đông Ngạc, Bắc Từ Liêm", km: 9, st: "Đã bàn giao", m: null, p2: null, r2: [16, 20], tip: "Căn hộ cao cấp phía Tây Bắc; giá thuê 2PN đủ đồ khoảng 16–20 triệu."}
 ],
 nearbyNote: "Giá là giá rao thứ cấp trên Batdongsan, Homedy (10–12/2026), đơn giá theo diện tích ghi trên tin rao (thường là tim tường); MSQ tính m² thông thủy và là giá quỹ căn chuyển nhượng HĐMB. Khoảng cách ước trên bản đồ, đường chim bay, cần kiểm tra. Hỏi giá giao dịch thật trước khi so.",
 nbRead: "Đơn giá Sky Tower B so với mặt bằng rao bán của các dự án đã bàn giao ở trên (bình quân khoảng {avg} tr/m²): từ {lo} (thanh toán sớm) đến {hi} (giá vay). Các dự án này gần trung tâm hơn, đã đông dân, cho thuê được ngay; MSQ là hàng mới chuẩn Masteri nhưng xa hơn và phải chờ tới bàn giao.",
 zone: "Masteri Sky Quarter có 4 phân khu. Cao tầng: Sky Tower B (22 tầng) và Sky Tower A (16 tầng). Thấp tầng: River Quarter và Park Quarter (MultiLex 5 tầng: Simplex, Duplex, Triplex, shop). CĐT chỉ còn bán Sky Tower B, theo bảng giá 12/2026. Tower A, River Quarter, Park Quarter đã bán hết: chọn để xem giá chuyển nhượng theo tin rao",
 pm: [69, 96],
 pmCmp: [69, 96],
 pmNote: "đơn giá khoảng 69–96 triệu/m² thông thủy theo bảng giá quỹ căn Sky Tower B 12/2026 (thanh toán sớm khoảng 69–83, giá vay khoảng 79–96), tùy tầng, hướng",
 pmTxt: "khoảng 69–96 tr/m²",
 giaMets: [["Đơn giá Sky Tower B", "khoảng 69–96 tr/m²"], ["Sky Tower A chuyển nhượng (rao 12/2026)", "khoảng 65–85 tr/m², đa số cắt lỗ"], ["Masteri West Heights bán lại", "khoảng 72–88 tr/m²"], ["Vinhomes Smart City bán lại", "khoảng 58–93 tr/m²"]],
 /* Sky Tower B: mặt bằng theo bảng phân tích layout (tầng 3 – 21). Sàn điển hình tầng 10–17: 12 căn */
 towers: {
  B: {name: "Sky Tower B", per: 12, tot: 212, short: "22 tầng, tòa duy nhất CĐT còn bán (chính sách 12/2026)",
   info: "22 tầng (khối HH4-3), căn hộ từ tầng 3. Tầng 4–19: khoảng 12 căn mỗi sàn. Tầng 18–19 có duplex, tầng 20–21 chỉ vài căn 3BR lớn. Cả tòa khoảng 218 căn: 2BR 72, 2BR+ 61, 1BR+ 42, 3BR 29, Studio 12, duplex vài căn. 4 thang máy, khoảng 3 căn mỗi thang mỗi sàn (cần xác nhận với CĐT).",
   units: {
    "Studio": {a: [28.7, 28.7], n: 1, tot: 10, k: "warn", t: "Studio", g: {tts: [2.3, 2.4], htls: [2.7, 2.7]}, note: "Chỉ từ tầng 10 trở lên (trục 08), 28,7 m², hướng Đông Bắc. Hợp người độc thân hoặc cho thuê; tệp mua lại hẹp. Bảng hàng Salepro 31/12/2026: còn 1/10 căn (tầng 10, giá niêm yết khoảng 2,66 tỷ)."},
    "1BR+": {a: [46.7, 51.9], n: 2, tot: 39, k: "warn", g: {tts: [3.3, 4.2], htls: [3.8, 4.8]}, note: "Trục 05 (46,7 m², Đông Bắc, view Adventure Park, ga metro số 4 quy hoạch) và trục 11 (51,7–51,9 m², Tây Nam, view công viên và sông Spring Park; rộng hơn khoảng 5 m², phòng +1 rộng dùng đa năng). Tầng 4–9 có thêm trục 08. Tổng tiền thấp, dễ mua, dễ cho thuê. Bảng hàng Salepro 31/12/2026: còn khoảng 26/39 căn, giá niêm yết khoảng 3,85–4,86 tỷ; dòng bán chậm nhất tòa."},
    "2BR": {a: [63.4, 68.3], n: 4, tot: 74, k: "ok", g: {tts: [4.5, 5.1], htls: [5.3, 6.0]}, note: "4 căn mỗi sàn (trục 01, 12 hướng Tây Nam; 06, 08A hướng Đông Bắc), khoảng 64–68 m². Thiết kế phổ biến nhất, nhà bề ngang dài, view rộng. Nhóm khách ở thực đông nhất. Bảng hàng Salepro 31/12/2026: đã bán khoảng 46/74 căn (bán nhanh nhất tòa), còn 28, giá niêm yết khoảng 5,3–7,3 tỷ; mặt Đông Bắc (trục 06, 08A) còn khoảng 15 căn, mặt Tây Nam (trục 01, 12) còn khoảng 10. Salepro ghi căn 80,9 m² trục 09 tầng 4–9 là 2BR."},
    "2BR+": {a: [65.1, 80.9], n: 3, tot: 50, k: "ok", g: {tts: [4.6, 6.2], htls: [6.0, 7.3]}, note: "Trục 02 (67 m², Tây Nam), 03 (65–66 m², căn góc, bếp và phòng ăn riêng: 2BR+ góc rẻ nhất), 05A (80–80,5 m², bếp chữ I, phòng +1 tùy biến); tầng 3–9 có thêm trục 09 (80,9 m², Đông Bắc – Đông Nam). Phòng +1 dùng làm phòng làm việc hoặc phòng ngủ nhỏ. Bảng hàng Salepro 31/12/2026: còn khoảng 26/50 căn, giá niêm yết khoảng 5,6–7,3 tỷ."},
    "3BR": {a: [82.2, 101.1], n: 2, tot: 29, k: "ok", g: {tts: [6.3, 8.0], htls: [6.9, 9.2]}, note: "Trục 10 (85,6–86,3 m², Tây Nam – Đông Nam), từ tầng 10 có trục 09 (99,9 m², Đông Bắc – Đông Nam, phòng khách và 3 phòng ngủ cùng view công viên, sông Hồng); tầng 3 và tầng 20–21 có căn 3BR riêng (82–101 m²). Hợp gia đình đông người; tổng tiền cao hơn nên tệp mua lại hẹp hơn. Bảng hàng Salepro 31/12/2026: còn khoảng 20/29 căn, giá niêm yết khoảng 6,7–9,2 tỷ; tổng tiền cao nên CĐT bán chậm hơn 2BR, nhưng cả tòa chỉ khoảng 29 căn."},
    "Duplex": {a: null, n: 0, k: "warn", t: "Duplex", kh: [86, "Duplex Sky Tower B chỉ ở tầng 18–19 (trục 09), rất ít căn; chưa có giá trong bảng quỹ căn, chưa có tin chuyển nhượng. Rất hiếm, tệp mua hẹp.", "rất ít căn (tầng 18–19, trục 09)"], note: "Chỉ ở tầng 18–19 (trục 09), số lượng rất ít; chưa có giá trong bảng quỹ căn, cần hỏi riêng."}
   },
   faces: [
    ["Mặt Tây Nam – công viên, sông Spring Park", 80, "Trục 01, 02, 11, 12. View công viên và sông Spring Park, thoáng; nắng chiều nên cần rèm, kính chống nắng."],
    ["Mặt Đông Bắc – Adventure Park, ga metro số 4 (quy hoạch)", 82, "Trục 05, 06, 08, 08A. Nắng sáng, mát chiều; view công viên Adventure Park và phía ga metro số 4 theo quy hoạch."],
    ["Góc Tây Nam – Tây Bắc (trục 03)", 84, "Căn góc nhìn 5 công viên, mặt nước và bể bơi; nắng chiều hướng Tây nhiều nhất tòa."],
    ["Góc Đông Bắc – Tây Bắc (trục 05A)", 84, "Căn góc 2BR+ nhìn 2 công viên và bể bơi; nắng sáng."],
    ["Góc Đông Bắc – Đông Nam (trục 09)", 90, "Căn góc hướng mát nhất tòa; view Adventure Park, bể bơi, tầng cao thấy công viên và sông Hồng."],
    ["Góc Tây Nam – Đông Nam (trục 10)", 86, "Căn góc 3BR có hướng Nam; view theo mặt bằng chưa ghi rõ, cần xem tại chỗ."]
   ]},
  /* Sky Tower A: CĐT đã bán hết, chỉ còn mua lại (chuyển nhượng HĐMB) từ người mua đợt trước.
     Giá = giá rao chuyển nhượng trọn gói trên Batdongsan 6–12/2026 (đã gồm tiền chênh, nếu có); diện tích thông thủy theo tin rao.
     ov: phần hồ sơ thay thế khi khách xem tòa A (giá, cách trả, vay, rủi ro); các mục khác dùng chung cả dự án. */
  A: {name: "Sky Tower A", per: 0, short: "16 tầng, đã bán hết, mua lại chuyển nhượng HĐMB",
   info: "16 tầng. CĐT đã bán hết; mua lại bằng chuyển nhượng HĐMB từ người mua đợt trước. Theo tin rao: tầng 3 là tầng tiện ích (bể bơi, vườn treo), tầng 14 có 6 căn duplex và 2 căn 3PN góc. Chưa có mặt bằng tầng chính thức, số căn mỗi sàn chưa rõ.",
   units: {
    "1BR+": {a: [44, 45], k: "warn", cut: 2, g: {cn: [3.0, 3.0]}, note: "Tin rao 10–12/2026: 1PN+ 44–45 m² tầng trung, khoảng 3 tỷ; một tin ghi giá HĐMB khoảng 3,35 tỷ (thanh toán sớm) cộng 0,6 tỷ tiền chênh, rao lại 3 tỷ (lỗ khoảng 1 tỷ); một tin 44 m² ghi \"ngộp bank\", tức bên bán đang vay."},
    "2BR": {a: [62, 62], k: "warn", cut: 0, g: {cn: [4.0, 4.4]}, note: "Tin rao 12/2026: 2PN 62 m², hướng ban công Đông Bắc, khoảng 4–4,4 tỷ. Chỉ 1 tin, độ tin cậy thấp."},
    "3BR": {a: [86.9, 96.6], k: "ok", cut: 0, g: {cn: [7.2, 7.6]}, note: "Tin rao 6–12/2026: căn góc 3PN tầng 14 (trục 05A, 86,9 m² thông thủy, Đông Bắc – Đông Nam, cùng sàn duplex) rao 7,19–7,32 tỷ; căn góc 03.03 tầng 3 (tầng tiện ích, 96,6 m², ban công Đông Bắc) rao 7,63 tỷ. Các tin đều ghi \"cắt lỗ\"."},
    "Duplex": {a: null, k: "warn", t: "Duplex", kh: [86, "Duplex Sky Tower A: tầng 14 có 6 căn theo tin rao; chưa có tin chuyển nhượng duplex có giá. Rất hiếm, tệp mua hẹp.", "khoảng 6 căn (tầng 14, theo tin rao)"], note: "Tầng 14 có 6 căn duplex theo tin rao; chưa có tin chuyển nhượng duplex tòa A có giá."}
   },
   faces: [
    ["Góc Đông Bắc – Đông Nam (trục 05A, tầng 14)", 88, "Căn góc 3PN hai hướng mát, cùng sàn các căn duplex nên ít hộ trên sàn (theo tin rao)."],
    ["Mặt Đông Bắc", 82, "Nắng sáng, mát chiều; nhìn công viên. Theo tin rao 1PN, 2PN, chưa có mặt bằng chính thức."],
    ["Mặt Tây Nam", 76, "Nắng chiều; một tin 1PN ghi nhìn xa ra sông Hồng. Chưa có mặt bằng chính thức."]
   ],
   ov: {
    handover: "quý I/2028",
    handoverShort: "theo tin rao, cần xác nhận với CĐT",
    handoverNote: "Chưa có văn bản CĐT về ngày bàn giao Sky Tower A; một tin chuyển nhượng 10/2026 ghi nhận nhà quý I/2028, một tin khác ghi gói vay của bên bán miễn gốc lãi tới 31/08/2028.",
    priceLbl: "tin rao chuyển nhượng Batdongsan 6–12/2026",
    payNames: {cn: "giá chuyển nhượng"},
    baseKey: "cn",
    cashKey: "cn",
    pm: [65, 85], pmCmp: [65, 85],
    pmNote: "đơn giá rao chuyển nhượng Sky Tower A khoảng 65–85 triệu/m² thông thủy (Batdongsan 6–12/2026)",
    pmTxt: "khoảng 65–85 tr/m²",
    giaMets: [["Sky Tower A chuyển nhượng (rao)", "khoảng 65–85 tr/m², đa số cắt lỗ"], ["Sky Tower B giá CĐT thanh toán sớm", "khoảng 69–83 tr/m²"], ["Masteri West Heights bán lại", "khoảng 72–88 tr/m²"]],
    phapBadge: "Pháp lý: mua lại chuyển nhượng HĐMB",
    nbRead: "Đơn giá rao chuyển nhượng Sky Tower A so với mặt bằng rao bán của các dự án đã bàn giao ở trên (bình quân khoảng {avg} tr/m²): từ {lo} tới {hi}, tùy loại căn. Các dự án này gần trung tâm hơn, đã đông dân, cho thuê được ngay; tòa A phải chờ tới bàn giao (khoảng 2028) và xa trung tâm hơn.",
    resale: "Giá chuyển nhượng là giá trọn gói trả cho bên bán (gồm phần bên bán đã đóng CĐT và tiền chênh, nếu có); nếu bên bán chưa đóng đủ HĐMB thì phần còn lại bạn đóng tiếp cho CĐT theo tiến độ HĐMB, tổng tiền không đổi. Ưu đãi gốc của tòa A (gói vay hỗ trợ lãi, chiết khấu) gắn với HĐMB của bên bán: hỏi rõ phần nào còn chuyển sang bạn.",
    khanTxt: [82, "Sky Tower A 16 tầng CĐT bán hết nhanh, mọi loại căn từ 1PN+ tới 3PN góc và duplex: người mua đánh giá cao tính hữu hạn của quỹ căn Masteri trong Wonder City. Hàng còn lại chỉ là căn chuyển nhượng, tin rao ít (khoảng 7 tin 6–12/2026), phần lớn là 1PN, 1PN+, 2PN; căn lớn đa phần người mua để ở nên ít người bán. Chưa có số căn mỗi sàn chính thức."],
    pay: {
     plans: {
      tts: {name: "Mua chuyển nhượng, trả thẳng", price: "cn", note: "Trả cho bên bán theo thỏa thuận: đặt cọc khi ký thỏa thuận, phần còn lại khi ký văn bản chuyển nhượng HĐMB có xác nhận của CĐT (thường khoảng 1 tháng).",
       steps: [[0.10, "Đặt cọc khi ký thỏa thuận chuyển nhượng với bên bán: khoảng 10%"], [0.90, "Ký văn bản chuyển nhượng HĐMB, CĐT xác nhận: phần còn lại (khoảng 1 tháng sau cọc). Khi nhận bàn giao đóng kinh phí bảo trì nếu bên bán chưa đóng"]]},
      v70: {name: "Mua chuyển nhượng, vay ngân hàng 70% (tự thu xếp)", price: "cn", loan: 0.7, note: "Không có lãi 0% của CĐT: gói hỗ trợ lãi gắn với HĐMB của bên bán, chỉ chuyển sang bạn nếu CĐT và ngân hàng đồng ý. Tính theo lãi ưu đãi giả định 8,5%/năm 24 tháng đầu kể từ giải ngân (gói cố định thị trường 12/2026 khoảng 5,8–10%/năm), sau đó lãi thả nổi.",
       steps: [[0.10, "Đặt cọc khi ký thỏa thuận chuyển nhượng: bạn đóng 10%"], [0.20, "Ký văn bản chuyển nhượng HĐMB: bạn đóng thêm 20%"], [0.70, "Cùng lúc: ngân hàng giải ngân 70% (thế chấp HĐMB nhận chuyển nhượng; cần ngân hàng duyệt)", 1]]}
     },
     steps: [[0.10, "Đặt cọc: khoảng 10%"], [0.90, "Ký văn bản chuyển nhượng HĐMB: phần còn lại"]],
     perks: ["Ưu đãi gốc của tòa A (hỗ trợ lãi, phí quản lý) đi theo HĐMB của bên bán: hỏi rõ phần nào còn được hưởng"],
     /* ký khoảng 01/2027; bàn giao khoảng quý I/2028 = tháng 15; vay ngân hàng giải ngân tháng 1, lãi ưu đãi 8,5% tới tháng 25 */
     mo: {tts: [0, 1], v70: [0, 1, 1]},
     hand: 15,
     free: {v70: 1},
     cap: 0.085,
     self: [9, 12], after: 10, yrs: 23,
     selfName: "Mua chuyển nhượng, tự vay ngân hàng phần còn thiếu",
     selfTxt: "Bạn tự vay ngân hàng phần còn thiếu, ngân hàng giải ngân khi ký chuyển nhượng HĐMB. Hỏi trước ngân hàng có nhận thế chấp HĐMB nhận chuyển nhượng không; nếu bên bán đang vay (tin ghi \"ngộp bank\"), khoản vay đó phải được tất toán hoặc chuyển sang bạn trước khi ký. ",
     ttsNeed: "đủ tiền trong khoảng 1 tháng",
     ttsCK: "giá trọn gói, không có chiết khấu của CĐT",
     noCK: true,
     cashName: "mua chuyển nhượng trả thẳng",
     maxTxt: "theo mức ngân hàng thường cho vay",
     ttsDays: "Khoảng 1 tháng",
     foot: "Giá căn là giá rao chuyển nhượng trọn gói (Batdongsan 6–12/2026), chưa phải giá giao dịch; nên trả giá thấp hơn vì nhiều tin đang cắt lỗ. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân, sau đó {AR}%/năm. Tự vay phần còn thiếu: lãi bình quân {SR}%/năm. Bàn giao tính tạm khoảng tháng {H} kể từ khi ký (khoảng quý I/2028, theo tin rao). Trả góp sau đó: gốc + lãi {YR} năm, lãi {AR}%/năm. Chưa gồm phí công chứng, phí xác nhận chuyển nhượng của CĐT, thuế TNCN 2% (thường bên bán chịu, cần thỏa thuận) và kinh phí bảo trì nếu bên bán chưa đóng.",
     src: "Tin rao chuyển nhượng Sky Tower A trên Batdongsan 6–12/2026 (giá rao, chưa phải giá giao dịch); lãi ưu đãi thị trường 12/2026 theo Dân Việt"
    },
    fin: {loan: 0.7, years: 25, rates: [8.5, 10, 13], zeroTxt: "không có lãi 0% của CĐT (gói hỗ trợ đi theo HĐMB bên bán)", note: "Mua chuyển nhượng Sky Tower A: ngân hàng có thể cho vay tới khoảng 70% giá trị, thế chấp HĐMB nhận chuyển nhượng, cần duyệt hồ sơ. Lãi ưu đãi cố định thị trường 12/2026 khoảng 5,8–10%/năm trong 12–36 tháng đầu, thả nổi khoảng 13–16%/năm."},
    gia: [66, "Theo tin rao chuyển nhượng Sky Tower A (Batdongsan 6–12/2026): 1PN+ 44–45 m² khoảng 3 tỷ (khoảng 67 triệu/m²), 2PN 62 m² khoảng 4–4,4 tỷ (65–71), 3PN góc 87–97 m² khoảng 7,2–7,6 tỷ (79–84). Nhiều tin rao dưới giá HĐMB, nên căn nhỏ tòa A đang rẻ hơn giá CĐT tòa B cùng loại (thanh toán sớm khoảng 71–81 triệu/m²) chừng 5–15%. Đổi lại không có chiết khấu và gói vay 0% của CĐT. Giá rao, chưa phải giá giao dịch: trả giá thêm."],
    tk: [50, "Mua lại tòa A và sau này bán lại đều bằng chuyển nhượng HĐMB tới khi có sổ. Tin rao tòa A ít và đa số cắt lỗ, lại cạnh tranh trực tiếp với hàng CĐT tòa B đang bán có chiết khấu và gói vay 0%, nên bán lại trước bàn giao khó. Sau bàn giao (khoảng 2028) thanh khoản phụ thuộc tốc độ đông dân của Wonder City."],
    tang: [68, "Mua tòa A giá chuyển nhượng thấp hơn giá CĐT tòa B là lợi thế đầu vào: nếu thị trường hồi về mức giá CĐT tòa B thì đã có biên. Tin cắt lỗ chủ yếu ở dòng nhỏ (Studio, 1PN, 1PN+, 2PN, nhiều người mua đầu tư); căn lớn đa phần người mua để ở nên ít người bán. Tăng giá dựa vào hạ tầng xong khoảng 2027: Đại lộ Tây Thăng Long (tới Tây Hồ khoảng 15–20 phút), Vành đai 4, cầu Hồng Hà, và tốc độ đông dân của Wonder City. Mức tăng cụ thể không cam kết.",
     [["Giá rao tòa A so với giá CĐT tòa B", "thấp hơn khoảng 5–15% (1PN, 2PN)"], ["Cầu Hồng Hà, Vành đai 4", "dự kiến 2027"], ["Bàn giao tòa A", "khoảng quý I/2028, theo tin rao"]]],
    rr: [76, "Đánh giá tại thời điểm nhận nhà (khoảng quý I/2028 theo tin rao). Tiến độ và chất lượng: Masterise Homes làm, các dự án Masteri trước bàn giao đúng chuẩn Masteri Collection nên rủi ro thấp; đối chiếu mốc bàn giao trong HĐMB. Giao dịch: mua lại HĐMB từ người mua đợt trước, rủi ro nằm ở bên bán (đang vay, còn nợ CĐT, tranh chấp) nên phải kiểm tra kỹ. Lãi suất: không có gói 0% của CĐT, chịu lãi ngân hàng ngay từ khi giải ngân."],
    rrRate: "Khoản vay ngân hàng tự thu xếp: lãi ưu đãi cố định khoảng 5,8–10%/năm trong 12–36 tháng đầu (thị trường 12/2026), sau đó thả nổi khoảng 13–16%/năm. Khoản trả góp tính ở phần nhận định đầu báo cáo.",
    buy: [
     ["warn", "1PN+ 44–45 m² khoảng 3 tỷ: rẻ hơn 1BR+ tòa B cùng loại, nhiều chủ đang cắt lỗ nên có cửa trả giá; nhưng dòng nhỏ nhiều người mua đầu tư, thị trường xuống tiếp thì dễ bị cắt lỗ tiếp. Hợp mua để ở hơn tích lũy."],
     ["ok", "3PN góc tầng 14 (trục 05A, 86,9 m²): hai hướng mát, ít hộ trên sàn; giá rao 7,2–7,3 tỷ, so kỹ với 3BR tòa B thanh toán sớm."],
     ["warn", "2PN 62 m² khoảng 4–4,4 tỷ: mới thấy 1 tin, cần thêm căn để so."],
     ["warn", "Căn bên bán đang vay (tin ghi \"ngộp bank\"): phải tất toán hoặc chuyển khoản vay trước khi ký, thủ tục lâu hơn."],
     ["warn", "Căn tầng 3 (tầng tiện ích): gần bể bơi, sân tập nên ồn và ít riêng tư hơn."]
    ],
    risk: [
     "Mua lại HĐMB từ người mua đợt trước: kiểm tra HĐMB gốc, số tiền bên bán đã đóng CĐT, khoản vay đang có, xác nhận chuyển nhượng của CĐT; đặt cọc qua văn bản có điều khoản hoàn cọc nếu CĐT không xác nhận.",
     {loan: "Không có lãi 0% của CĐT: bạn chịu lãi ngân hàng ngay từ khi giải ngân. Hỏi ngân hàng có cho vay HĐMB nhận chuyển nhượng không, mức lãi cố định bao lâu; hoặc hỏi CĐT có cho chuyển gói hỗ trợ lãi của bên bán sang bạn không.", cash: "Trả thẳng cho bên bán: chỉ thanh toán phần lớn khi đã ký văn bản chuyển nhượng có xác nhận của CĐT; không chuyển tiền chênh ngoài hợp đồng."},
     "Giá là giá rao, nhiều tin cắt lỗ: trả giá thấp hơn, so với giá CĐT tòa B cùng loại (có chiết khấu 13% và gói vay 0%).",
     "Hỏi CĐT mốc bàn giao Sky Tower A ghi trong HĐMB (tin rao ghi quý I/2028, chưa có văn bản).",
     "Hỏi ai chịu thuế TNCN 2%, phí công chứng, phí chuyển nhượng; kinh phí bảo trì bên bán đã đóng chưa."
    ],
    pick: "Theo tin rao: căn góc 3PN tầng 14 (trục 05A, Đông Bắc – Đông Nam) mát và ít hộ trên sàn; 1PN+ mặt Đông Bắc mát chiều. Tầng 3 là tầng tiện ích, tiện nhưng ồn. Chưa có mặt bằng chính thức tòa A: xin bên bán bản vẽ căn trong HĐMB và xem tại chỗ.",
    floors: {
     "Tầng 3 (tầng tiện ích)": [72, "sát bể bơi, vườn treo: tiện cho trẻ nhỏ, người già nhưng ồn, ít riêng tư"],
     "Tầng 4–9": [80, "view công viên tầm thấp, giá mềm"],
     "Tầng 10–13": [86, "view rộng, thoáng"],
     "Tầng 14–16": [90, "cao nhất tòa, có sàn duplex nên ít hộ trên sàn"]
    },
    facesNote: "Hướng, view tòa A lấy theo tin rao chuyển nhượng (chưa có mặt bằng chính thức); đối chiếu bản vẽ trong HĐMB và xem tại chỗ."
   }
  },
  /* Khu thấp tầng River Quarter và Park Quarter: 2 khu căn hộ 5 tầng mô hình MultiLex (tầng 1–2 shop, tầng 3–5 Simplex, Duplex, Triplex).
     CĐT đã bán hết hàng mới cả 2 khu (xác nhận 17/12/2026): chỉ còn mua lại bằng chuyển nhượng HĐMB, như Sky Tower A.
     lo: true = khu thấp tầng (khách lọc "Thấp tầng" vẫn thấy MSQ, chọn sẵn khu này). Là căn hộ chung cư sở hữu lâu dài, không phải liền kề có sổ đất riêng.
     Giá "rao" = giá rao chuyển nhượng trên Batdongsan 8–12/2026; bảng giá lúc mở bán (trang phân phối nhavin.vn) chỉ dùng để so mức cắt lỗ.
     Triplex chưa có tin chuyển nhượng: không có g, trang ước theo đơn giá chuyển nhượng của khu (pm) và ghi "khoảng". */
  RP: {name: "River & Park Quarter (thấp tầng)", lo: true, per: 0, short: "căn hộ 5 tầng MultiLex, CĐT đã bán hết, mua lại chuyển nhượng HĐMB; bàn giao quý IV/2026",
   info: "2 khu căn hộ thấp tầng 5 tầng: River Quarter (ven sông, 64 căn theo trang dự án) và Park Quarter (cạnh công viên), mô hình MultiLex. Tầng 1–2 là shop thương mại (mặt tiền khoảng 5–6 m, trần cao, kính tràn viền); tầng 3–5 là căn hộ để ở Simplex (1 tầng), Duplex (2 tầng), Triplex (3 tầng), lối đi riêng tách khỏi khách mua sắm. Đây là căn hộ chung cư (sổ hồng căn hộ, sở hữu lâu dài), không phải nhà liền kề có sổ đất riêng. CĐT đã bán hết hàng mới cả 2 khu: chỉ còn mua lại bằng chuyển nhượng HĐMB. Theo trang dự án và tin rao: đã xây xong, bàn giao dự kiến quý IV/2026. Chưa có mặt bằng tầng chính thức.",
   units: {
    "Simplex": {a: [92.3, 94], k: "ok", t: "Simplex (2 ngủ, 1 tầng)", kh: [84, "Simplex chỉ có ở 2 khu thấp tầng 5 tầng River và Park Quarter (River Quarter khoảng 64 căn theo trang dự án), CĐT đã bán hết; nguồn bán lại chỉ là tin chuyển nhượng lẻ. Hiếm trong Wonder City, nơi phần lớn là liền kề, biệt thự.", "rất ít căn (2 khu 5 tầng)"], g: {rao: [5.7, 6.1]}, note: "2PN 2WC, 1 tầng, khoảng 92–98 m² thông thủy. Tin chuyển nhượng 10–12/2026: căn 92,3 m² River Quarter rao 5,72 tỷ (62 tr/m²), căn 94 m² tầng 3 (tầng có sân vườn, đã ký HĐMB, nhận nhà quý IV/2026) rao 6,1 tỷ (65 tr/m²). Bảng giá lúc mở bán khoảng 6,45–6,6 tỷ cho căn 97,9–98,1 m², nên tin rao thấp hơn khoảng 5–10%. Tổng tiền ngang 3BR Sky Tower B nhưng rộng hơn khoảng 10 m²."},
    "Duplex": {a: [161, 176], k: "ok", t: "Duplex (2 tầng)", kh: [84, "Duplex chỉ có ở 2 khu thấp tầng 5 tầng River và Park Quarter (River Quarter khoảng 64 căn theo trang dự án), CĐT đã bán hết; nguồn bán lại chỉ là tin chuyển nhượng lẻ. Hiếm trong Wonder City, nơi phần lớn là liền kề, biệt thự.", "rất ít căn (2 khu 5 tầng)"], g: {rao: [9.0, 10.15]}, note: "2–3PN, 2 tầng, khoảng 161–177,5 m². Tin rao 8–12/2026 căn 161–176 m² khoảng 9–10,15 tỷ (56–63 tr/m²), nhiều tin ghi giảm 1–1,4 tỷ, một tin 162 m² 9 tỷ. Bảng giá lúc mở bán căn 177,5 m² khoảng 10,98–11,38 tỷ, nên tin rao thấp hơn khoảng 10%."},
    "Triplex": {a: [237.3, 357.4], k: "warn", t: "Triplex (3 tầng)", kh: [84, "Triplex chỉ có ở 2 khu thấp tầng River và Park Quarter, rất ít căn; chưa thấy tin chuyển nhượng có giá. Hiếm, nhưng tổng tiền 15–25 tỷ nên tệp mua rất hẹp.", "rất ít căn, 0 tin chuyển nhượng có giá"], note: "2–5PN, 3 tầng, khoảng 237–357 m². Chưa thấy tin chuyển nhượng có giá: giá trên trang là ước theo đơn giá chuyển nhượng của khu (khoảng 56–65 tr/m²). Bảng giá lúc mở bán khoảng 15,6–24,6 tỷ. Tổng tiền lớn, tệp mua lại rất hẹp: hỏi giá thật từng căn."},
    "Shop": {a: null, k: "warn", t: "Shop thương mại (tầng 1–2)", note: "Tầng 1–2 mỗi khu là shop thương mại, mặt tiền khoảng 5–6 m, trần cao. CĐT đã bán hết; chưa thấy tin chuyển nhượng shop có giá."}
   },
   faces: [
    ["River Quarter – mặt sông, cảnh quan ven sông", 82, "Theo tên phân khu và trang CĐT (khu BBQ ven sông 4,73 ha): thoáng, mát. Chưa có mặt bằng chính thức, xem tại chỗ."],
    ["Park Quarter – mặt công viên", 82, "Cạnh các công viên lớn của Wonder City: xanh, yên tĩnh. Chưa có mặt bằng chính thức, xem tại chỗ."],
    ["Mặt đường nội khu, phố mua sắm", 70, "Tiện cho shop tầng 1–2 kinh doanh; căn ở tầng 3 nghe ồn hơn, ít riêng tư hơn."]
   ],
   ov: {
    handover: "quý IV/2026",
    handoverShort: "khu thấp tầng, đã xây xong",
    handoverNote: "Trang dự án ghi River Quarter bàn giao quý IV/2026; tin chuyển nhượng 10–12/2026 ghi căn đã hoàn thiện, nhận nhà quý IV/2026. Hỏi bên bán biên bản bàn giao hoặc thông báo nhận nhà của CĐT.",
    priceLbl: "tin rao chuyển nhượng Batdongsan 8–12/2026",
    payNames: {rao: "giá chuyển nhượng"},
    baseKey: "rao",
    cashKey: "rao",
    pm: [56, 65], pmCmp: [56, 65],
    pmNote: "đơn giá rao chuyển nhượng khu thấp tầng khoảng 56–65 triệu/m² thông thủy (Batdongsan 8–12/2026); Triplex chưa có tin nên ước theo mức này",
    pmTxt: "khoảng 56–65 tr/m²",
    giaMets: [["Thấp tầng MSQ chuyển nhượng (rao)", "khoảng 56–65 tr/m²"], ["Bảng giá lúc mở bán", "khoảng 56–68 tr/m², tin rao thấp hơn 5–10%"], ["Sky Tower B giá CĐT thanh toán sớm", "khoảng 69–83 tr/m²"], ["Liền kề, biệt thự Wonder City (rao)", "khoảng 131–245 tr/m² đất"]],
    phapBadge: "Pháp lý: mua lại chuyển nhượng HĐMB (căn hộ thấp tầng)",
    gate: "Pháp lý: nhận chuyển nhượng HĐMB căn hộ thấp tầng; kiểm tra bên bán và xác nhận của CĐT",
    phap: [78, "CĐT đã bán hết khu thấp tầng: mua lại bằng hợp đồng chuyển nhượng HĐMB, có xác nhận của CĐT. Căn hộ chung cư trong khu 5 tầng (River Quarter, Park Quarter) thuộc Dự án Khu chức năng đô thị xã Ô Diên – Green City (Vinhomes Wonder City), sở hữu lâu dài; sổ hồng là sổ căn hộ (không có sổ đất riêng như liền kề). Khu đã xây xong nên rủi ro tiến độ thấp. Lưu ý: kiểm tra HĐMB gốc, số tiền bên bán đã đóng CĐT, khoản vay đang thế chấp; nếu căn đã có sổ thì giao dịch bằng hợp đồng mua bán công chứng sang tên sổ.",
     [["Hình thức mua", "nhận chuyển nhượng HĐMB (hoặc sang tên sổ nếu đã có sổ)"], ["Loại sở hữu", "căn hộ chung cư, lâu dài"], ["Bàn giao", "dự kiến quý IV/2026"], ["Thuế, phí", "thuế TNCN 2%, phí công chứng, phí xác nhận của CĐT: thỏa thuận với bên bán"]]],
    nbRead: "Đơn giá rao chuyển nhượng căn hộ thấp tầng MSQ so với mặt bằng rao bán căn hộ đã bàn giao ở trên (bình quân khoảng {avg} tr/m²): từ {lo} tới {hi}. Đơn giá thấp vì căn rất rộng (92–357 m²) nên tổng tiền vẫn cao; so đúng nên so với căn hộ lớn, duplex, penthouse.",
    resale: "CĐT đã bán hết khu thấp tầng, giá là giá rao chuyển nhượng trọn gói trả cho bên bán (gồm phần bên bán đã đóng CĐT). Nếu bên bán chưa đóng đủ HĐMB thì phần còn lại bạn đóng tiếp cho CĐT, tổng tiền không đổi. Ưu đãi gốc (chiết khấu, gói vay) gắn với HĐMB của bên bán: hỏi rõ phần nào còn chuyển sang bạn.",
    buyWord: "Mua chuyển nhượng",
    priceWord: "giá rao chuyển nhượng",
    altTxt: "Sky Tower B (CĐT còn bán)",
    khanTxt: [64, "Chỉ có 2 khu 5 tầng, CĐT đã bán hết; căn nhiều tầng có lối đi riêng (Duplex, Triplex) hiếm trong khu vực. Nguồn hàng còn lại chỉ là căn chuyển nhượng, tin rao ít."],
    who: {small: "Người mua lại căn hộ thấp tầng: gia đình muốn ở rộng trong Wonder City.", mid: "Người mua lại Simplex: gia đình trẻ cần căn rộng khoảng 95 m², tổng tiền ngang 3BR cao tầng; tệp vừa phải.", big: "Người mua lại Duplex, Triplex: gia đình đa thế hệ, người muốn kết hợp ở và kinh doanh, chủ doanh nghiệp. Tổng tiền 9–25 tỷ ở khu ven đô nên tệp rất hẹp, bán lâu."},
    pay: {
     plans: {
      tts: {name: "Mua chuyển nhượng, trả thẳng", price: "rao", note: "Trả cho bên bán theo thỏa thuận: đặt cọc khi ký thỏa thuận, phần còn lại khi ký văn bản chuyển nhượng HĐMB có xác nhận của CĐT (thường khoảng 1 tháng).",
       steps: [[0.10, "Đặt cọc khi ký thỏa thuận chuyển nhượng với bên bán: khoảng 10%"], [0.90, "Ký văn bản chuyển nhượng HĐMB có CĐT xác nhận: phần còn lại (khoảng 1 tháng sau cọc). Khu đã xây xong nên nhận nhà gần như ngay; đóng 2% kinh phí bảo trì nếu bên bán chưa đóng"]]},
      v70: {name: "Mua chuyển nhượng, vay ngân hàng 70% (tự thu xếp)", price: "rao", loan: 0.7, note: "Không có lãi 0% của CĐT: gói hỗ trợ lãi (nếu có) gắn với HĐMB của bên bán. Tính theo lãi ưu đãi giả định 8,5%/năm 24 tháng đầu kể từ giải ngân (gói cố định thị trường 12/2026 khoảng 5,8–10%/năm), sau đó lãi thả nổi.",
       steps: [[0.10, "Đặt cọc khi ký thỏa thuận chuyển nhượng: bạn đóng 10%"], [0.20, "Ký văn bản chuyển nhượng HĐMB: bạn đóng thêm 20%"], [0.70, "Cùng lúc: ngân hàng giải ngân 70% (thế chấp HĐMB nhận chuyển nhượng hoặc căn hộ; cần ngân hàng duyệt)", 1]]}
     },
     steps: [[0.10, "Đặt cọc: khoảng 10%"], [0.90, "Ký văn bản chuyển nhượng HĐMB: phần còn lại"]],
     perks: ["Ưu đãi gốc của khu thấp tầng (phí quản lý, hỗ trợ lãi) đi theo HĐMB của bên bán: hỏi rõ phần nào còn được hưởng"],
     /* ký khoảng 01/2027; khu đã xây xong, nhận nhà khoảng tháng 2; vay ngân hàng giải ngân tháng 1, lãi ưu đãi 8,5% tới tháng 25 */
     mo: {tts: [0, 1], v70: [0, 1, 1]},
     hand: 2,
     free: {v70: 1},
     cap: 0.085,
     self: [9, 12], after: 10, yrs: 23,
     selfName: "Mua chuyển nhượng, tự vay ngân hàng phần còn thiếu",
     selfTxt: "Bạn tự vay ngân hàng phần còn thiếu, ngân hàng giải ngân khi ký chuyển nhượng HĐMB. Hỏi trước ngân hàng có nhận thế chấp HĐMB nhận chuyển nhượng (hoặc căn hộ nếu đã có sổ) không; nếu bên bán đang vay, khoản vay đó phải được tất toán hoặc chuyển sang bạn trước khi ký. ",
     ttsNeed: "đủ tiền trong khoảng 1 tháng",
     ttsCK: "giá trọn gói, không có chiết khấu của CĐT",
     noCK: true,
     cashName: "mua chuyển nhượng trả thẳng",
     maxTxt: "theo mức ngân hàng thường cho vay",
     ttsDays: "Khoảng 1 tháng",
     foot: "Giá căn là giá rao chuyển nhượng trọn gói (Batdongsan 8–12/2026), chưa phải giá giao dịch; tin rao thấp hơn bảng giá lúc mở bán khoảng 5–10%, nhiều tin ghi giảm 1–1,4 tỷ nên trả giá thêm. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân, sau đó {AR}%/năm. Tự vay phần còn thiếu: lãi bình quân {SR}%/năm. Khu đã xây xong, tính nhận nhà khoảng tháng {H} kể từ khi ký. Trả góp sau đó: gốc + lãi {YR} năm, lãi {AR}%/năm. Chưa gồm phí công chứng, phí xác nhận chuyển nhượng của CĐT, thuế TNCN 2% (thường bên bán chịu, cần thỏa thuận) và kinh phí bảo trì nếu bên bán chưa đóng.",
     src: "Tin rao chuyển nhượng Masteri Sky Quarter thấp tầng trên Batdongsan 8–12/2026 (giá rao, chưa phải giá giao dịch); bảng giá lúc mở bán trên nhavin.vn để so; lãi ưu đãi thị trường 12/2026 theo Dân Việt"
    },
    fin: {loan: 0.7, years: 25, rates: [8.5, 10, 13], zeroTxt: "không có lãi 0% của CĐT (gói hỗ trợ, nếu có, đi theo HĐMB bên bán)", note: "Mua chuyển nhượng căn hộ thấp tầng MSQ: ngân hàng có thể cho vay tới khoảng 70% giá trị, thế chấp HĐMB nhận chuyển nhượng hoặc căn hộ, cần duyệt hồ sơ. Lãi ưu đãi cố định thị trường 12/2026 khoảng 5,8–10%/năm trong 12–36 tháng đầu, thả nổi khoảng 13–16%/năm."},
    gia: [66, "CĐT đã bán hết khu thấp tầng; giá theo tin rao chuyển nhượng (Batdongsan 8–12/2026): Simplex 92–94 m² khoảng 5,7–6,1 tỷ (62–65 triệu/m²), Duplex 161–176 m² khoảng 9–10,15 tỷ (56–63). Thấp hơn bảng giá lúc mở bán khoảng 5–10% (Simplex 6,45–6,6 tỷ, Duplex 177,5 m² 10,98–11,38 tỷ): người mua đợt trước đang chấp nhận giảm. Triplex chưa có tin chuyển nhượng. Đơn giá thấp hơn Sky Tower B (thanh toán sớm khoảng 69–83 triệu/m²) vì căn rất rộng và nhà đã xong, nhưng tổng tiền cao. Giá rao, chưa phải giá giao dịch: trả giá thêm."],
    tk: [50, "Căn hộ thấp tầng diện tích lớn (92–357 m²), tổng tiền 5,7–25 tỷ ở khu ven đô mới có cư dân từ 3/2026: ít người đủ tiền mua lại, bán lâu hơn căn hộ nhỏ. Mua và bán lại đều bằng chuyển nhượng HĐMB tới khi có sổ. Tin rao đang thấp hơn giá mở bán 5–10%, nhiều tin ghi giảm 1–1,4 tỷ: người bán nhiều hơn người mua. Simplex dễ bán hơn Duplex, Triplex."],
    tang: [62, "Khu đã xây xong, nhận nhà sớm (quý IV/2026) nên ở hoặc cho thuê được ngay, không phải chờ như Sky Tower. Mua chuyển nhượng dưới giá mở bán là lợi thế đầu vào. Động lực tăng giá: Vành đai 4, cầu Hồng Hà (dự kiến 2027) và Wonder City đông dân dần; căn nhiều tầng có lối đi riêng hiếm trong khu vực. Kìm hãm: tổng tiền lớn ở vùng ven, người mua đợt trước đang giảm giá để bán. Mức tăng cụ thể không cam kết.",
     [["Bàn giao khu thấp tầng", "dự kiến quý IV/2026"], ["Giá rao so với giá mở bán", "thấp hơn khoảng 5–10%"], ["Cầu Hồng Hà, Vành đai 4", "dự kiến 2027"]]],
    rr: [78, "Đánh giá tại thời điểm nhận nhà (khu đã xây xong, bàn giao dự kiến quý IV/2026): Masterise Homes làm, rủi ro tiến độ thấp, chuẩn bàn giao Masteri Collection. Giao dịch: mua lại HĐMB từ người mua đợt trước, rủi ro nằm ở bên bán (đang vay, còn nợ CĐT, tranh chấp) nên phải kiểm tra kỹ. Giá và thanh khoản: tổng tiền lớn, khu còn thưa dân; shop tầng 1–2 kinh doanh được hay không phụ thuộc lượng cư dân Wonder City. Lãi suất: không có gói 0% của CĐT, chịu lãi ngân hàng ngay từ khi giải ngân."],
    rrRate: "Khoản vay ngân hàng tự thu xếp: lãi ưu đãi cố định khoảng 5,8–10%/năm trong 12–36 tháng đầu (thị trường 12/2026), sau đó thả nổi khoảng 13–16%/năm.",
    buy: [
     ["ok", "Simplex 92–94 m² khoảng 5,7–6,1 tỷ: căn 2PN rộng, nhận nhà sớm, tổng tiền ngang 3BR Sky Tower B; dễ bán lại nhất trong khu thấp tầng."],
     ["ok", "Duplex 161–176 m² rao khoảng 9–10,15 tỷ, nhiều tin giảm 1–1,4 tỷ so với giá mở bán: trả giá theo mốc này."],
     ["warn", "Triplex 237–357 m²: chưa có tin chuyển nhượng có giá, hợp ở thực gia đình đa thế hệ tài chính mạnh; không hợp mua để bán nhanh."],
     ["warn", "Shop tầng 1–2: CĐT đã bán hết, chưa thấy tin chuyển nhượng có giá; kinh doanh phụ thuộc lượng cư dân Wonder City."],
     ["warn", "Căn bên bán đang vay ngân hàng: phải tất toán hoặc chuyển khoản vay trước khi ký, thủ tục lâu hơn."]
    ],
    risk: [
     "Mua lại HĐMB từ người mua đợt trước: kiểm tra HĐMB gốc, số tiền bên bán đã đóng CĐT, khoản vay đang có, xác nhận chuyển nhượng của CĐT; đặt cọc qua văn bản có điều khoản hoàn cọc nếu CĐT không xác nhận.",
     {loan: "Không có lãi 0% của CĐT: bạn chịu lãi ngân hàng ngay từ khi giải ngân. Xin ngân hàng duyệt khoản vay (thế chấp HĐMB nhận chuyển nhượng hoặc căn hộ), mức lãi cố định bao lâu, trước khi đặt cọc.", cash: "Trả thẳng cho bên bán: chỉ thanh toán phần lớn khi đã ký văn bản chuyển nhượng có xác nhận của CĐT; không chuyển tiền chênh ngoài hợp đồng."},
     "Giá là giá rao, thấp hơn giá mở bán 5–10% và nhiều tin ghi giảm 1–1,4 tỷ: trả giá thêm, so nhiều căn cùng loại.",
     "Xem căn thực tế (khu đã xây xong): kiểm tra hoàn thiện, cầu thang trong căn duplex, triplex, lối đi riêng, chống thấm sân, mái; hỏi biên bản bàn giao và mốc cấp sổ hồng.",
     "Hỏi ai chịu thuế TNCN 2%, phí công chứng, phí chuyển nhượng; kinh phí bảo trì và phí quản lý bên bán đã đóng chưa."
    ],
    pick: "Chọn Simplex nếu cần căn rộng tổng tiền vừa; Duplex nếu cần không gian 2 tầng và trả giá được theo mức giảm đang rao. Ưu tiên căn mặt sông (River Quarter) hoặc mặt công viên (Park Quarter), tránh căn sát phố mua sắm, sát lối xe. Khu đã xây xong: đi xem căn thật và xin bên bán bản vẽ căn trong HĐMB trước khi đặt cọc.",
    floors: {
     "Tầng 3 (Simplex, có sân vườn)": [78, "có sân vườn, đi lại nhanh; gần shop tầng 1–2 nên ồn hơn"],
     "Tầng 3–4 (Duplex)": [82, "2 tầng riêng, không gian như nhà phố trên cao"],
     "Tầng 3–5 (Triplex)": [84, "3 tầng, rộng nhất, view cao nhất khu"],
     "Tầng 1–2 (shop)": [70, "kinh doanh, mặt tiền 5–6 m; không hợp để ở"]
    },
    facesNote: "Hướng, view khu thấp tầng theo tên phân khu và trang dự án (chưa có mặt bằng chính thức); xin bên bán bản vẽ căn và xem căn thực tế."
   }
  }
 },
 facesNote: "Hướng, view theo bảng phân tích layout Sky Tower B (12/2026) và trang CĐT (mặt Nam nhìn sông, Tây là trung tâm mua sắm, quảng trường; Bắc cạnh trường học và công viên trung tâm). Khi chọn căn cần đối chiếu bảng hàng và xem tại chỗ có bị công trình khác che không.",
 floors: {
  "Tầng 3 (sát khối đế)": [70, "rẻ nhất, gần tiện ích, nhưng view hạn chế, gần sân và đường nội khu"],
  "Tầng 4–9": [80, "view công viên ở tầm thấp, đi lại nhanh, giá mềm"],
  "Tầng 10–17": [88, "view rộng ra các công viên, thoáng, giá trung bình của tòa"],
  "Tầng 18–21": [92, "cao nhất tòa, view xa ra sông Hồng; có duplex và 3BR lớn, giá cao hơn"]
 },
 phap: [78, "Mua bằng hợp đồng chuyển nhượng HĐMB (HĐCN): bên chuyển nhượng đã ký HĐMB với chủ đầu tư, khách nhận chuyển nhượng và thanh toán phần còn lại của HĐMB cho CĐT theo tiến độ (bên chuyển nhượng được ủy quyền thanh toán). Sản phẩm thuộc khối tháp HH4-3, Dự án Khu chức năng đô thị tại xã Ô Diên – Green City (Vinhomes Wonder City), thành phố Hà Nội. Ưu điểm: HĐMB đã có nên không phải chờ tới mốc ký HĐMB; ngân hàng Techcombank cho vay theo chính sách. Lưu ý: kiểm tra tư cách pháp lý của bên chuyển nhượng, HĐMB gốc, tình trạng thanh toán và xác nhận chuyển nhượng của CĐT; hỏi rõ ai chịu thuế, phí chuyển nhượng.",
  [["Hình thức mua", "nhận chuyển nhượng HĐMB (HĐCN)"], ["Dự án", "Khu chức năng đô thị xã Ô Diên – Green City (Vinhomes Wonder City)"], ["Ký HĐCN", "trong 30–60 ngày kể từ đợt 1, theo phương án"], ["Thời hạn sở hữu", "lâu dài (căn hộ để ở)"], ["Sổ hồng", "cấp sau bàn giao; hỏi mốc dự kiến"], ["Thuế, phí chuyển nhượng", "hỏi bên chuyển nhượng"]]],
 gate: "Pháp lý: nhận chuyển nhượng HĐMB đã ký với CĐT; kiểm tra bên chuyển nhượng và xác nhận của CĐT",
 phapBadge: "Pháp lý: chuyển nhượng HĐMB",
 cdt: [90, "Masterise Homes phát triển và vận hành (Masterise Property Management), thuộc nhóm chủ đầu tư uy tín cao nhất theo bộ tiêu chí của Nguyễn Tâm: các dự án Masteri, Lumière trước đều bàn giao đúng chuẩn Masteri Collection, pháp lý minh bạch, vận hành bài bản. Dự án nằm trong đại đô thị Vinhomes Wonder City. Mốc bàn giao Sky Tower B cụ thể ghi trong HĐMB: hỏi khi ký.",
  [["Phát triển", "Masterise Homes"], ["Vận hành", "Masterise Property Management"], ["Bàn giao Tower B", "khoảng quý III/2028, theo HĐMB"]]],
 xd: [80, "Chuẩn bàn giao Masteri Collection: hệ cửa, sàn, tường hoàn thiện cao cấp theo trang CĐT; vận hành Masterise Property Management. Tổng thầu và tiến độ thi công Sky Tower B chưa có số liệu chính thức; một nguồn môi giới (4/2026) ghi dự án đạt hơn 45% khối lượng. Hỏi CĐT tổng thầu, tiến độ thực tế và mốc bàn giao trong HĐMB.",
  [["Chuẩn bàn giao", "Masteri Collection"], ["Tổng thầu", "chưa công bố, cần hỏi"]]],
 vitri: [80, "Nằm trong Vinhomes Wonder City, sát Đại lộ Tây Thăng Long 10 làn, trục nối thẳng khu Tây Hồ Tây, Ciputra, Phạm Văn Đồng. Khi đường thông xe toàn tuyến (dự kiến 2027, trước mốc nhận nhà Sky Tower B khoảng quý III/2028), tới Tây Hồ khoảng 15–20 phút; người làm việc ở Tây Hồ, Cầu Giấy, Bắc Từ Liêm đi về hằng ngày được. Cầu Hồng Hà và Vành đai 4 (dự kiến 2027) nối sang Đông Anh, Mê Linh, Nội Bài, Bắc Ninh, Hưng Yên. Ngay trong khu có 4 công viên lớn, ga metro số 4 theo quy hoạch cách khoảng 0,5 km. Chưa lên 90 như các dự án lõi nội đô vì kết nối tốt phụ thuộc các tuyến đường dự kiến xong 2027; hiện tại (12/2026) tới Tây Hồ còn khoảng 30 phút.",,
  [["Tây Hồ khi Tây Thăng Long thông xe", "khoảng 15–20 phút (dự kiến 2027)"], ["Tây Hồ hiện tại", "khoảng 30 phút"], ["Hồ Gươm hiện tại", "khoảng 23 km, 53 phút"], ["Vành đai 4, cầu Hồng Hà", "khoảng 3 km, dự kiến 2027"]]],
 center: {v: "Tây Hồ 15–20 phút", s: "khi Đại lộ Tây Thăng Long thông xe (dự kiến 2027); hiện khoảng 53 phút tới Hồ Gươm"},
 infra: [
  ["Vành đai", "Vành đai 4, cầu Hồng Hà qua sông Hồng", 3, "build:2027", "mục tiêu thông xe kỹ thuật 2027"],
  ["Vành đai", "Đường song hành Vành đai 4", null, "run", "đã thông xe kỹ thuật"],
  ["Trục chính", "Đại lộ Tây Thăng Long, Quốc lộ 32", 2, "run", "đi Bắc Từ Liêm, Cầu Giấy"],
  ["Metro", "Metro số 4 (ga gần dự án theo quy hoạch)", 0.5, "plan", "quy hoạch, chưa có mốc khởi công"],
  ["Metro", "Metro số 5 Văn Cao – Hòa Lạc (dọc Đại lộ Thăng Long)", 6, "build:2030", "khởi công 12/2025, mục tiêu hoàn thành 2030, chưa công bố ngày chạy tàu"],
  ["Cầu", "Cầu Thượng Cát", null, "plan", "theo CĐT: quy hoạch"],
  ["Vành đai", "Vành đai 3.5", null, "plan", "quy hoạch"],
  ["Công viên", "Bộ 4 công viên Wellness, Adventure, Athletic, Spring Park của Wonder City", 0.3, "run", "theo trang CĐT; hoàn thiện theo đại đô thị"],
  ["Trường học", "Trường học, bệnh viện quốc tế, phố mua sắm trong Wonder City", null, "plan", "theo quy hoạch đại đô thị, CĐT chưa nêu tên"]
 ],
 ngoai: [58, "Khu đại đô thị mới: tiện ích ngoài dự án còn mỏng, phần lớn trông vào tiện ích nội khu và các hạng mục Wonder City đang hoàn thiện (công viên lớn, trường, bệnh viện, phố mua sắm theo quy hoạch). Cư dân đầu tiên của Wonder City về ở từ 3/2026."],
 qh: [84, "Hạ tầng quanh khu đều là trục lớn đã có vốn và đang thi công: Đại lộ Tây Thăng Long 10 làn (dự kiến thông xe toàn tuyến 2027), Vành đai 4 và cầu Hồng Hà (dự kiến 2027), đường song hành Vành đai 4 đã thông xe kỹ thuật; metro số 5 Văn Cao – Hòa Lạc đã khởi công 12/2025. Metro số 4, cầu Thượng Cát, Vành đai 3.5 mới ở dạng quy hoạch nên chưa tính vào điểm. Chưa thấy quy hoạch bất lợi sát dự án. Trừ điểm chỉ vì các mốc 2027 còn phải hoàn thành đúng hẹn."],
 noi: [84, "CĐT công bố 69 tiện ích nội khu theo 3 nhóm (giải trí, thư giãn, nghệ thuật): BBQ ven sông 4,73 ha, bộ 3 quảng trường hơn 1.000 m², công viên ven hồ, sân chơi cát hồng, Adventure Park, Wellness Center, sân thể thao đa năng. Tòa Sky Tower có 3 tầng tiện ích (sky pool, đường chạy bộ trên không, gym, spa, yoga, vườn thiền, khu trẻ em). Nằm giữa 4 công viên lớn của Wonder City.",
  [["Tiện ích nội khu", "69 tiện ích (CĐT)"], ["Sky Tower", "3 tầng tiện ích, sky pool"]]],
 cd: [74, "Người sẽ ở Sky Tower, theo tổng tiền khoảng 4,5–9,2 tỷ/căn ở tòa B và vị trí trên trục Tây Thăng Long: (1) Gia đình trẻ 28–40 tuổi, 1–2 con nhỏ, thu nhập hộ khoảng 40–80 triệu/tháng: nhân viên văn phòng, kỹ sư, quản lý cấp trung làm việc ở Tây Hồ Tây, Cầu Giấy, Bắc Từ Liêm, Nam Thăng Long; mua 2PN, 2PN+ làm nhà đầu tiên hoặc đổi từ căn nhỏ. (2) Gia đình nội đô 35–50 tuổi từ Ba Đình, Tây Hồ, Cầu Giấy, Đống Đa đang ở nhà phố chật hoặc chung cư cũ, chuyển ra vì cần nhà rộng, xanh hơn mà vẫn vào phố khoảng 15–20 phút; chủ doanh nghiệp nhỏ, quản lý, mua 3PN, căn góc. (3) Người trẻ độc thân, vợ chồng mới cưới làm việc trục Tây Thăng Long và khu công nghiệp, sân bay phía Bắc (qua cầu Hồng Hà); ở 1PN+, studio. Mặt bằng thu nhập khá và tương đối đồng đều vì Sky Tower là cao tầng duy nhất trong khu, người mua chọn thương hiệu Masteri nên quan tâm quản lý tòa nhà và nếp sống chung. Trừ điểm: Wonder City có cư dân từ 3/2026, khu còn thưa, vài năm đầu hàng xóm chưa đông và các nhóm cư dân mới bắt đầu hình thành."],
 handed: false,
 laptl: [74, "Wonder City có cư dân từ 3/2026. Khi hạ tầng xong (khoảng 2027–2028): Tây Thăng Long, cầu Hồng Hà rút thời gian tới Tây Hồ còn khoảng 15–20 phút, nên các gia đình nội đô cần nhà rộng hơn, môi trường xanh hơn có thể chuyển ra ở mà vẫn đi làm trong phố được. Sky Tower là cao tầng duy nhất trong khu, quỹ căn nhỏ (khoảng 668 căn cả MSQ) nên lấp đầy nhanh hơn đại đô thị nhiều tòa. Rủi ro: nếu đường chậm, khu lấp đầy chậm hơn."],
 cpshFee: [16000, 20000],
 cpsh: [76, "Chính sách hỗ trợ 24 tháng phí quản lý và 24 tháng phí gửi 1 ô tô kể từ khi CĐT thông báo bàn giao, nên 2 năm đầu chi phí sở hữu thấp. Sau đó phí quản lý theo mức Masterise. Chưa có số chỗ ô tô trên mỗi căn: hỏi CĐT."],
 cpshNote: "Phí quản lý ước khoảng 16.000–20.000 đ/m²/tháng (mức thường gặp ở dự án Masteri, chưa có biểu phí chính thức), cùng kinh phí bảo trì nộp khi nhận nhà; được hỗ trợ 24 tháng đầu theo chính sách.",
 gia: [64, "Theo bảng giá quỹ căn Sky Tower B 12/2026: khoảng 69–83 triệu/m² thông thủy nếu thanh toán sớm, khoảng 79–96 nếu vay hỗ trợ lãi suất. So với căn hộ đã bàn giao phía Tây: Masteri West Heights rao khoảng 72–88 triệu/m², Vinhomes Smart City khoảng 58–93, Lumière Evergreen khoảng 76–105. MSQ là hàng mới chuẩn Masteri, có gói vay 0% tới bàn giao; khi Tây Thăng Long xong thì khoảng cách tới Tây Hồ không còn là điểm yếu lớn. Cùng một căn, giá thanh toán sớm thấp hơn giá vay khoảng 13%. Tham chiếu thứ cấp: tin chuyển nhượng 1PN, 2PN Sky Tower A rao khoảng 65–71 triệu/m², thấp hơn giá thanh toán sớm tòa B cùng loại chừng 5–15%: mặc cả dòng nhỏ tòa B theo mốc này."],
 tk: [56, "Trước bàn giao bán lại bằng chuyển nhượng HĐMB (có phí, có thủ tục). Sky Tower A và 2 khu thấp tầng CĐT bán hết, cho thấy nhu cầu mua có thật. Tin chuyển nhượng Sky Tower A 12/2026 ít; tin cắt lỗ chủ yếu ở dòng nhỏ (1PN 45 m² giá HĐMB khoảng 3,35 tỷ, đã trả thêm chênh 0,6 tỷ, rao 3 tỷ; 1PN+ 44 m² khoảng 3 tỷ; 2PN 62 m² khoảng 4–4,4 tỷ). Dòng nhỏ cạnh tranh trực tiếp với hàng CĐT tòa B nên bán lại trước bàn giao dễ phải giảm giá; sau bàn giao, khi hạ tầng xong, thanh khoản tốt hơn."],
 whoU: {
  "Duplex": "Người mua lại Duplex: gia đình đông người, tài chính mạnh, muốn không gian như nhà riêng. Tệp rất hẹp và chưa có tin mua bán duplex để so: bán lại có thể lâu. Người thuê: rất ít, người đủ tiền thường mua luôn hoặc ở liền kề, biệt thự Wonder City nếu thích rộng.",
  "Simplex": "Người mua lại Simplex (2 ngủ, 1 tầng, khoảng 92–98 m²): gia đình trẻ muốn căn rộng, thấp tầng, ít hộ chung; người lớn tuổi ngại thang máy cao tầng.",
  "Triplex": "Người mua lại Triplex (3 tầng, 237–357 m²): gia đình nhiều thế hệ, chủ doanh nghiệp tài chính rất mạnh. Tệp rất hẹp, bán lại có thể lâu. Người thuê: rất ít, khách đủ tiền thuê thường chọn biệt thự.",
  "Shop": "Người mua lại shop: người kinh doanh, nhà đầu tư cho thuê mặt bằng. Phụ thuộc lượng cư dân Wonder City nên cần thời gian để khu đông người."
 },
 who: {
  small: "Người mua lại, người thuê dòng nhỏ (Studio, 1BR+): người trẻ, nhân viên làm việc phía Tây và Tây Bắc, nhà đầu tư cho thuê. Tổng tiền thấp nhất tòa nên dễ tìm người mua.",
  mid: "Người mua lại dòng 2BR, 2BR+: gia đình trẻ phía Tây Hà Nội, người nâng cấp từ căn hộ cũ ở Bắc Từ Liêm, Nam Từ Liêm, Hoài Đức, gia đình nội đô cần nhà rộng hơn khi đường Tây Thăng Long xong. Nhóm đông nhất.",
  big: "Người mua lại dòng 3BR, duplex: gia đình đông người, đa thế hệ, người tài chính mạnh. Tệp hẹp hơn nhưng nguồn bán cũng ít; chủ căn lớn đa phần mua để ở nên ít bán cắt lỗ, giá giữ tốt."
 },
 /* mua để ở: không nói tới người thuê */
 whoLive: {
  small: "Người mua lại dòng nhỏ (Studio, 1BR+): người trẻ, nhân viên làm việc phía Tây và Tây Bắc, người mua căn đầu tiên. Tổng tiền thấp nhất tòa nên dễ tìm người mua.",
  mid: "Người mua lại dòng 2BR, 2BR+: gia đình trẻ phía Tây Hà Nội, người nâng cấp từ căn hộ cũ ở Bắc Từ Liêm, Nam Từ Liêm, Hoài Đức, gia đình nội đô cần nhà rộng hơn khi đường Tây Thăng Long xong. Nhóm đông nhất.",
  big: "Người mua lại dòng 3BR, duplex: gia đình đông người, đa thế hệ, người tài chính mạnh. Tệp hẹp hơn nhưng nguồn bán cũng ít; chủ căn lớn đa phần mua để ở nên ít bán cắt lỗ, giá giữ tốt."
 },
 /* căn lớn: giữ giá tốt hơn, không so với tin cắt lỗ của dòng nhỏ (nhận định của Nguyễn Tâm từ thị trường 12/2026) */
 bigHold: [6, "Căn lớn (3BR, căn góc, duplex) giữ giá tốt hơn dòng nhỏ: số lượng ít trong tòa, đa phần người mua để ở nên ít bán cắt lỗ khi thị trường đi xuống; dòng nhỏ (Studio, 1PN, 1PN+, 2PN) nhiều người mua đầu tư nên dễ bị bán cắt lỗ hơn."],
 giaBig: "Dòng căn lớn: ít căn trong tòa, chủ căn lớn đa phần mua để ở nên ít bán cắt lỗ; không nên trông vào mức giảm của tin chuyển nhượng Studio, 1PN, 2PN; so giá với căn lớn cùng hạng.",
 chuky: [66, "Thị trường 12/2026: lãi vay thả nổi phổ biến khoảng 13–16%/năm; gói ưu đãi cố định khoảng 5,8–10%/năm trong 12–36 tháng đầu. Lãi cao làm sức mua yếu, người mua có lợi thế đàm phán. Căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026); thấp tầng Wonder City giá rao giảm khoảng 13,9% trong 12 tháng. Không mặc định đây là đáy.",
  [["Lãi thả nổi thị trường", "khoảng 13–16%/năm"], ["Thấp tầng Wonder City", "giá rao giảm khoảng 13,9%/12 tháng"]]],
 vonNote: "Theo chính sách bán hàng Sky Tower B (12/12/2026 – 31/03/2027): gói vay Techcombank 70%, lãi 0% tới khi đủ điều kiện bàn giao hoặc 30/09/2028, ân hạn gốc tới 24 tháng, 24 tháng tiếp theo lãi trần 7,5%/năm. Giá theo gói vay cao hơn giá thanh toán sớm khoảng 15% (giá thanh toán sớm thấp hơn 13%).",
 fin: {loan: 0.7, packs: [0.7], years: 25, rates: [7.5, 10, 13], zeroTxt: "lãi 0% tới khi đủ điều kiện bàn giao hoặc 30/09/2028 (mốc nào đến trước)", note: "Nguồn: chính sách bán hàng Sky Tower B áp dụng 12/12/2026 – 31/03/2027: Techcombank cho vay 70% tổng giá trị giao dịch, lãi 0% tới khi đủ điều kiện bàn giao hoặc 30/09/2028 (mốc nào đến trước), ân hạn gốc tới 24 tháng; 24 tháng tiếp theo lãi tối đa 7,5%/năm, sau đó thả nổi. Khoản vay giải ngân không muộn hơn 31/03/2027. Chính sách đổi theo đợt; đối chiếu bản đang áp dụng khi đặt chỗ."},
 tang: [70, "Nhìn tới lúc bàn giao và hạ tầng xong (khoảng 2027–2028). (1) Hạ tầng: Đại lộ Tây Thăng Long thông xe toàn tuyến (dự kiến 2027) đưa thời gian tới Tây Hồ còn khoảng 15–20 phút; Vành đai 4, cầu Hồng Hà (dự kiến 2027) nối Mê Linh, Nội Bài, Hưng Yên, Bắc Ninh; metro số 5 đã khởi công. (2) Đại đô thị: công viên, trường, bệnh viện, phố mua sắm của Wonder City hoàn thiện dần, cư dân tăng. (3) Sản phẩm: cao tầng duy nhất trong Wonder City, chuẩn Masteri, quỹ căn nhỏ, Sky Tower A và 2 khu thấp tầng đã bán hết. Tham chiếu: Masteri West Heights (Tây Mỗ) bàn giao 2023, nay rao khoảng 72–88 tr/m². Tín hiệu ngắn hạn: tin chuyển nhượng dòng nhỏ Sky Tower A rao dưới giá HĐMB; căn lớn đa phần người mua để ở nên ít người bán. Nếu bất lợi: đường chậm, giá đi ngang vài năm sau bàn giao. Mức tăng cụ thể không cam kết.",
  [["Đại lộ Tây Thăng Long", "dự kiến thông xe toàn tuyến 2027"], ["Cầu Hồng Hà, Vành đai 4", "dự kiến 2027"], ["Bàn giao Tower B", "khoảng quý III/2028"]]],
 /* giá thuê theo từng loại căn: tin rao cho thuê đúng loại căn ở dự án căn hộ đã vận hành phía Tây (12/2026); không quy đổi từ đơn giá m² của loại căn khác.
    Wonder City còn thưa dân nên lấy nửa dưới khoảng của Masteri West Heights. Duplex chưa có căn tương tự nên để trống. */
 rent: {"Studio": [5, 7], "1BR+": [8, 11], "2BR": [10, 13], "2BR+": [11, 14], "3BR": [13, 17]},
 rentRef: {
  "Studio": "khảo sát 28/12/2026, căn Studio: Vinhomes Smart City 28–35 m² rao khoảng 5–7 triệu (29 tin, Batdongsan); Masteri West Heights 28 m² chỉ 1 tin 8,5 triệu. Wonder City còn thưa dân nên lấy theo Vinhomes Smart City",
  "1BR+": "khảo sát 28/12/2026, căn 1 ngủ + 1: Masteri West Heights 38–47 m² rao khoảng 8–10 triệu (9 tin); Lumière Evergreen khoảng 8–12,5 triệu (5 tin); Vinhomes Smart City khoảng 6–9,5 triệu (62 tin, Batdongsan)",
  "2BR": "khảo sát 12/2026, căn 2 phòng ngủ: Masteri West Heights 2PN rao khoảng 9–14 triệu (9 tin); Lumière Evergreen khoảng 10–15 triệu (9 tin); Vinhomes Smart City khoảng 8–13 triệu (Batdongsan 28/12/2026); Bắc Từ Liêm 2PN nội thất cơ bản khoảng 7,5–12 triệu (Batdongsan, Homedy 10–12/2026)",
  "2BR+": "khảo sát 12/2026, căn 2 ngủ + 1 (65–81 m²): so với 2PN lớn ở Masteri West Heights khoảng 12–15 triệu và Goldmark City 2PN 72–78 m² đủ đồ khoảng 13–15 triệu (Homedy 10–11/2026); lấy thấp hơn vì khu còn thưa dân",
  "3BR": "khảo sát 28/12/2026, căn 3 phòng ngủ: Masteri West Heights 3PN rao khoảng 11–17 triệu (5 tin); Vinhomes Smart City 3PN khoảng 9,5–17 triệu (36 tin); Lumière Evergreen 3PN khoảng 14–25 triệu (6 tin, Batdongsan)"
 },
 /* 2PN đẹp của Sky Tower B (theo mặt bằng tầng điển hình) */
 nice2: "2BR mặt Đông Bắc (trục 06, 08A) từ tầng 10 trở lên: mát chiều, view Adventure Park; mặt Tây Nam (trục 01, 12) view sông Spring Park nhưng nắng chiều. Đủ tiền thì nâng lên 2BR+ góc (trục 03, 05A, 09).",
 rentNote: "giá rao cho thuê đúng loại căn ở dự án căn hộ đã vận hành phía Tây Hà Nội (Masteri West Heights, Lumière Evergreen, Vinhomes Smart City, Bắc Từ Liêm), khảo sát 12/2026",
 rr: [80, "Đánh giá tại thời điểm nhận nhà (khoảng quý III/2028). Tiến độ và chất lượng: Masterise Homes làm, các dự án Masteri trước bàn giao đúng chuẩn Masteri Collection nên rủi ro tiến độ và chất lượng thấp. Lãi suất: gói 0% tới bàn giao hoặc 30/09/2028; nếu bàn giao chậm hơn thì trả lãi tối đa 7,5%/năm trong 24 tháng. Giao dịch: mua bằng chuyển nhượng HĐMB, kiểm tra bên chuyển nhượng theo hướng dẫn của CĐT. Môi trường: vài năm đầu còn bụi, ồn công trường của đại đô thị. Chưa thấy báo chí nêu tranh chấp."],
 rrRate: "Khoản vay: lãi 0% tới khi đủ điều kiện bàn giao hoặc 30/09/2028 (mốc nào đến trước), ân hạn gốc tới 24 tháng; 24 tháng tiếp theo lãi tối đa 7,5%/năm; sau đó thả nổi (hiện khoảng 13–16%/năm). Khoản trả góp tính ở phần nhận định đầu báo cáo.",
 giugia: [76, "Giữ giá dài hạn dựa trên hạ tầng khi xong: tới Tây Hồ khoảng 15–20 phút qua Đại lộ Tây Thăng Long, nối Vành đai 4, cầu Hồng Hà; với khoảng thời gian này người làm việc ở Tây Hồ, Cầu Giấy, Bắc Từ Liêm ở được hằng ngày, không phải đi xa hơn. Thương hiệu Masteri, cao tầng duy nhất trong Wonder City, quỹ căn nhỏ, thị trường đã hấp thụ hết Sky Tower A và 2 khu thấp tầng. Kìm hãm: khu mới, giá dòng nhỏ dễ bị cắt lỗ khi thị trường đi xuống (tin chuyển nhượng 1PN+ Sky Tower A 12/2026)."],
 buy: [
  ["ok", "2BR đẹp (64–68 m², khoảng 4,5–6 tỷ): mặt Đông Bắc trục 06, 08A từ tầng 10 trở lên, mát chiều, view Adventure Park. Chọn đúng căn đẹp thì giữ giá như căn lớn."],
  ["ok", "2BR+ góc trục 03 (65–66 m², bếp riêng): 2BR+ góc rẻ nhất tòa; 2BR+ trục 05A, 09 rộng 80 m² cho gia đình 4 người."],
  ["ok", "3BR (82–101 m²), nhất là căn góc trục 09, 10: chỉ khoảng 2/12 căn mỗi sàn; căn lớn đa phần do người mua để ở nên ít bán cắt lỗ, giữ giá tốt khi thị trường đi xuống. Hợp ở lâu dài và tích lũy."],
  ["ok", "Căn góc trục 09 (Đông Bắc – Đông Nam) từ tầng 10: hướng mát nhất tòa, view công viên và sông Hồng."],
  ["warn", "2BR thường (tầng thấp, mặt Tây Nam trục 01, 12 nắng chiều): 72 căn cả tòa, nhiều nhất Sky Tower B; thị trường xuống phải cạnh tranh giá với nhiều căn cùng loại."],
  ["warn", "1BR+ (47–52 m², khoảng 3,3–4,8 tỷ): tổng tiền dễ mua nhưng nhiều người mua đầu tư, thị trường xuống dễ bị bán cắt lỗ; hợp mua để ở căn đầu tiên hơn là tích lũy."],
  ["warn", "Studio (28,7 m²): tổng tiền thấp nhưng tệp mua lại hẹp; đa phần người mua để đầu tư nên dễ bị bán cắt lỗ khi thị trường đi xuống."],
  ["warn", "Duplex tầng 18–19: rất hiếm, giữ giá tốt nhưng chưa có giá trong bảng quỹ căn, tổng tiền cao; hỏi giá riêng."],
  ["warn", "Mặt Tây Nam, góc trục 03: view đẹp nhưng nắng chiều."]
 ],
 risk: [
  "Mua bằng chuyển nhượng HĐMB: kiểm tra tư cách bên chuyển nhượng, HĐMB gốc, tình trạng đã thanh toán, xác nhận chuyển nhượng của CĐT; hỏi rõ ai chịu thuế, phí chuyển nhượng.",
  {loan: "Gói vay 70% chỉ lãi 0% tới khi đủ điều kiện bàn giao hoặc 30/09/2028 (mốc nào đến trước): nếu bàn giao chậm hơn, bạn trả lãi tối đa 7,5%/năm từ 10/2028. Đối chiếu mốc bàn giao Sky Tower B ghi trong HĐMB.", cash: "Thanh toán sớm được chiết khấu 13% nếu đóng đủ 100% trong khoảng 70 ngày; có thể vay Techcombank tới 70% với lãi bảo đảm 7,5%/năm trong 24 tháng (giải ngân trước 31/03/2027)."},
  "Đối chiếu mốc bàn giao Sky Tower B và mức phạt chậm bàn giao trong HĐMB.",
  "Kết nối nhanh vào Tây Hồ (khoảng 15–20 phút) dựa vào Đại lộ Tây Thăng Long và cầu Hồng Hà (dự kiến 2027): theo dõi tiến độ; trước khi xong, đi vào trung tâm khoảng 50 phút.",
  "Chính sách áp dụng tới 31/03/2027 hoặc tới khi có chính sách mới; đối chiếu bản đang áp dụng khi đặt chỗ.",
  "Dòng nhỏ (Studio, 1PN, 1PN+, 2PN) đang có tin chuyển nhượng Sky Tower A rao dưới giá HĐMB: nếu mua dòng nhỏ để đầu tư, tính trường hợp phải giữ tới sau bàn giao mới bán được giá."
 ],
 pick: "Đẹp nhất là căn góc trục 09 (Đông Bắc – Đông Nam) từ tầng 10 trở lên: hướng mát, view công viên và sông Hồng. Mặt Đông Bắc mát chiều; mặt Tây Nam view sông Spring Park nhưng nắng chiều. Tầng 3–9 lợi về giá. Tránh căn sát phòng rác, sát lõi thang; xem mặt bằng tầng để biết căn nhìn ra đâu.",
 src: [
  ["Masterise Homes – trang chính thức Masteri Sky Quarter (vị trí, tiện ích, quy mô)", "https://masterisehomes.com/masteri-sky-quarter"],
  ["Masterise Homes – Sky Tower, tiện ích tòa cao tầng", "https://masterisehomes.com/masteri-sky-quarter/skytowerA"],
  ["Batdongsan – căn hộ Masteri Sky Quarter (12/2026)", "https://batdongsan.com.vn/ban-can-ho-chung-cu-masteri-sky-quarter"],
  ["Batdongsan – tin chuyển nhượng căn góc 3PN Sky Tower A (đã ký HĐMB)", "https://batdongsan.com.vn/ban-can-ho-chung-cu-xa-tan-hoi-7-masteri-sky-quarter/chinh-chu-cat-lo-goc-3-pn-a-gia-ay-tr-m2-a-ky-h-mb-pr46560170"],
  ["Batdongsan – tin chuyển nhượng 1PN 45 m² rao dưới giá HĐMB", "https://batdongsan.com.vn/ban-can-ho-chung-cu-xa-tan-hoi-7-masteri-sky-quarter/chinh-chu-ban-cat-lo-gan-1-ty-tinh-ca-chenh-1pn-mat-view-song-hong-pr46434995"],
  ["Batdongsan – giá thuê Masteri West Heights", "https://batdongsan.com.vn/cho-thue-can-ho-chung-cu-masteri-west-heights"],
  ["Batdongsan – giá thuê Vinhomes Smart City", "https://batdongsan.com.vn/cho-thue-can-ho-chung-cu-vinhomes-smart-city"],
  ["Homedy – cho thuê căn hộ Bắc Từ Liêm (10/2026)", "https://homedy.com/cho-thue-can-ho-quan-bac-tu-liem-ha-noi"],
  ["Lao Động – Wonder City bàn giao, hạ tầng phía Tây", "https://news.laodong.vn/thong-tin-doanh-nghiep/vinhomes-wonder-city-tang-toc-cung-cu-hich-ha-tang-va-ban-le-phia-tay-ha-noi-1705780.ldo"],
  ["Dân Việt – lãi suất vay mua nhà 12/2026", "https://danviet.vn/vay-mua-nha-thang-12-2026-ngan-hang-nao-dang-dua-ra-lai-suat-thap-nhat-d1480656.html"]
 ]
};
/* MSQ có 4 phân khu: Sky Tower B, Sky Tower A (cao tầng); River Quarter, Park Quarter (thấp tầng).
   2 khu thấp tầng cùng mô hình, cùng thời điểm bàn giao, tin rao không tách rõ khu nên dùng chung giá, phương án, tiêu chí (khối RP ở trên); chỉ khác tên, mô tả và hướng view. */
(function(T){
 const R=T.RP; if(!R) return; delete T.RP;
 const base="Căn hộ 5 tầng mô hình MultiLex: tầng 1–2 là shop thương mại (mặt tiền khoảng 5–6 m, trần cao), tầng 3–5 là căn hộ để ở Simplex (1 tầng), Duplex (2 tầng), Triplex (3 tầng), lối đi riêng tách khỏi khách mua sắm. Đây là căn hộ chung cư (sổ hồng căn hộ, sở hữu lâu dài), không phải nhà liền kề có sổ đất riêng. CĐT đã bán hết hàng mới: chỉ còn mua lại bằng chuyển nhượng HĐMB. Theo trang dự án và tin rao: đã xây xong, bàn giao dự kiến quý IV/2026. Chưa có mặt bằng tầng chính thức. Giá tính chung với khu còn lại (tin rao không tách rõ khu).";
 T.RQ=Object.assign({},R,{name:"River Quarter (thấp tầng)",
  short:"5 tầng MultiLex ven sông, 64 căn; CĐT đã bán hết, mua lại chuyển nhượng HĐMB; bàn giao quý IV/2026",
  info:"Khu thấp tầng ven sông, mở bán đầu tiên, 64 căn theo trang dự án. "+base,
  faces:[R.faces[0],R.faces[2]]});
 T.PQ=Object.assign({},R,{name:"Park Quarter (thấp tầng)",
  short:"5 tầng MultiLex cạnh công viên, mở bán sau River Quarter; CĐT đã bán hết, mua lại chuyển nhượng HĐMB",
  info:"Khu thấp tầng cạnh công viên, mở bán sau River Quarter; số căn chưa công bố. "+base,
  faces:[R.faces[1],R.faces[2]]});
})(window.DXT_PROFILE.msq.towers);
})();