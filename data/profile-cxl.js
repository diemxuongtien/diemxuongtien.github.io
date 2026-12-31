/* Hồ sơ riêng Lumière Hanoi Seasons Garden (id "cxl"), cập nhật 17/12/2026 (thêm giá rao chuyển nhượng L1, L2 để so với giá CĐT).
   Dự án có hồ sơ riêng thì trang web dùng hồ sơ này thay cho cách chấm chung:
   - chỉ hỏi loại sản phẩm dự án có (HSG chỉ có căn hộ), chọn tòa rồi chọn dòng căn của tòa đó;
   - hướng, view theo đúng mặt tòa trên mặt bằng chủ đầu tư;
   - các tiêu chí viết riêng cho dự án.
   Số liệu chưa xác thực ghi "khoảng" hoặc "cần xác nhận với CĐT". Giá là giá rao / dự kiến. */
window.DXT_PROFILE = window.DXT_PROFILE || {};
window.DXT_PROFILE.cxl = {
 kinds: ["hi"],
 updated: "31/12/2026",
 handover: "quý II/2029",
 /* mốc bàn giao theo phân khu (trang dự án, trang phân phối; chưa có văn bản chính thức của CĐT) */
 handoverNote: "Tòa L1, L2 (phân khu The Bloom, đang bán) dự kiến bàn giao quý II/2029. Phân khu The Winter (2 tòa, chưa mở bán) dự kiến quý II/2030. Các phân khu còn lại chưa công bố mốc. Mốc nói \"2030\" ở một số trang là của The Winter, không phải L1, L2.",
 /* giá từng dòng căn: tổng hợp bảng giá CĐT 12/2026 tòa L1, L2 (khoảng 590 căn), tỷ đồng.
    tts = thanh toán sớm, ttc = tiến độ chuẩn, htls = vay hỗ trợ lãi suất. Trang chỉ hiện khoảng giá theo dòng, không hiện mã căn. */
 priceDate: "12/2026",
 handoverShort: "L1, L2 dự kiến; The Winter Q2/2030",
 payNames: {tts: "thanh toán sớm", ttc: "tiến độ chuẩn", htls: "vay hỗ trợ lãi suất"},
 /* phương án thanh toán theo chính sách bán hàng 12/2026 đăng ở mục CSBH Salepro (xem 21/12/2026; lịch ký HĐMB khoảng 12/2026, đợt 2 hạn 09/01/2027).
    Thay bản 01/08–30/09/2026 (bản đó có cọc 5% lãi 9% và gói vay 50%; bản 12/2026 không còn thấy hai mục này).
    Mỗi đợt: [tỷ lệ giá bán, mô tả, 1 nếu ngân hàng giải ngân]. Giá gốc = giá tiến độ chuẩn. */
 pay: {
  plans: {
   ttc: {name: "Tiến độ chuẩn (vốn tự có)", price: "ttc", note: "Giá gốc. Đóng 15% khi ký HĐMB, 7 đợt 5% rải tới 20/01/2029, 50% còn lại khi có thông báo bàn giao và cấp sổ (đã gồm kinh phí bảo trì).",
    steps: [[0.15, "Đợt 1, ký HĐMB trong 7 ngày kể từ ký xác nhận đặt chỗ: 15% (đã gồm 50 triệu đặt chỗ)"], [0.05, "Đợt 2, 20/02/2027"], [0.05, "Đợt 3, 20/05/2027"], [0.05, "Đợt 4, 20/09/2027"], [0.05, "Đợt 5, 20/01/2028"], [0.05, "Đợt 6, 20/05/2028"], [0.05, "Đợt 7, 20/09/2028"], [0.05, "Đợt 8, 20/01/2029"], [0.50, "Đợt 9, theo thông báo bàn giao và cấp sổ (dự kiến 30/04/2029): 50% giá bán, đã gồm kinh phí bảo trì"]]},
   tts: {name: "Thanh toán sớm (vốn tự có)", price: "tts", note: "Chiết khấu 13% trên giá gốc. Đóng đủ 100% trong khoảng 60 ngày kể từ ký HĐMB.",
    steps: [[0.15, "Đợt 1, ký HĐMB trong 7 ngày kể từ ký xác nhận đặt chỗ: 15% (đã gồm 50 triệu đặt chỗ)"], [0.15, "Đợt 2, trong 30 ngày kể từ đợt 1: 15%"], [0.70, "Đợt 3, trong 60 ngày kể từ đợt 1: 70%. Khi có thông báo bàn giao và cấp sổ đóng thêm kinh phí bảo trì"]]},
   v70: {name: "Vay 70% hỗ trợ lãi suất", price: "htls", loan: 0.7, note: "Giá vay hỗ trợ lãi suất theo bảng giá CĐT (bản 08–09/2026 cao hơn giá gốc 8,8%, bản 12/2026 chưa thấy ghi tỷ lệ). Ngân hàng cho vay 70%, lãi 0% tới 30/04/2029, sau đó cố định lãi 7,5%/năm trong 24 tháng tiếp theo. Bản 12/2026 chưa thấy ghi ân hạn gốc cho gói này: hỏi CĐT.",
    steps: [[0.15, "Đợt 1, ký HĐMB trong 7 ngày kể từ ký xác nhận đặt chỗ: 15% (đã gồm 50 triệu đặt chỗ)"], [0.15, "Đợt 2, trong 30 ngày kể từ đợt 1: bạn đóng 15%"], [0.70, "Cùng đợt 2: ngân hàng giải ngân 70%. Khi có thông báo bàn giao và cấp sổ đóng thêm kinh phí bảo trì", 1]]},
   /* chỉ để so: mua lại suất của khách trước (đã cọc hoặc đã ký HĐMB) theo giá rao chuyển nhượng; không chọn làm phương án đề xuất */
   rs: {name: "Mua lại suất chuyển nhượng, trả thẳng (giá rao)", price: "rs", note: "Giá rao trọn gói của bên bán, phần lớn tính theo giá thanh toán sớm đã trừ phần bên bán chịu giảm. Suất chưa ký HĐMB thì bạn ký HĐMB trực tiếp với CĐT và đóng tiếp theo chính sách; suất đã ký HĐMB thì làm thủ tục chuyển nhượng HĐMB qua CĐT. Giá rao, chưa phải giá giao dịch.",
    steps: [[0.25, "Trả bên bán phần họ đã đóng (cọc, đợt 1), đã trừ phần bên bán chịu giảm; ký văn bản chuyển nhượng có CĐT xác nhận"], [0.75, "Đóng tiếp cho CĐT phần còn lại theo lịch thanh toán sớm, trong khoảng 60 ngày. Khi nhận bàn giao đóng thêm 2% kinh phí bảo trì"]]}
  },
  /* lịch cũ dùng khi trang chưa hỗ trợ plans */
  steps: [[0.15, "Ký HĐMB: 15% giá bán (đã gồm 50 triệu đặt chỗ)"], [0.35, "7 đợt 5%, 20/02/2027 – 20/01/2029"], [0.50, "Thông báo bàn giao và cấp sổ (dự kiến 30/04/2029): 50%, đã gồm kinh phí bảo trì"]],
  perks: ["Miễn phí quản lý 24 tháng (48 tháng nếu là cư dân Masterise Homes)", "Khách thanh toán sớm hoặc tiến độ được vay tới 70% với lãi bảo đảm 7,5%/năm trong 24 tháng kể từ ngày giải ngân từng khoản, ân hạn lãi 6 tháng, ân hạn gốc 24 tháng (tự đóng tối thiểu 30%, giải ngân chậm nhất 31/03/2027)"],
  /* mốc tháng của từng đợt, tính từ lúc ký HĐMB (khoảng 12/2026); thông báo bàn giao và hết lãi 0% gói vay 30/04/2029, khoảng tháng 28. Dùng để tính lãi khi khách tự vay */
  mo: {ttc: [0, 2, 5, 9, 13, 17, 21, 25, 28], tts: [0, 1, 2], v70: [0, 1, 1], rs: [0, 2]},
  hand: 28,
  /* giả định cho bài toán dòng tiền: lãi khách tự vay ngân hàng bình quân (%/năm), lãi sau thời gian CĐT hỗ trợ, số năm trả góp còn lại */
  self: [9, 12], after: 10, yrs: 23,
  /* chính sách 12/2026: khách thanh toán sớm, tiến độ vay tới 70%, lãi bảo đảm 7,5%/năm trong 24 tháng kể từ giải ngân từng khoản */
  selfCap: {rate: 7.5, mo: 24},
  selfTxt: "Chính sách 12/2026 cho khách thanh toán sớm hoặc tiến độ vay tới 70% giá bán sau khi tự đóng tối thiểu 30%: lãi bảo đảm 7,5%/năm trong 24 tháng kể từ ngày giải ngân từng khoản, ân hạn lãi 6 tháng kể từ lần giải ngân đầu, ân hạn gốc 24 tháng; giải ngân chậm nhất 31/03/2027. Hết 24 tháng lãi theo ngân hàng. ",
  ttsNeed: "đủ 100% giá bán trong khoảng 60 ngày",
  ttsCK: "chiết khấu 13% trên giá gốc",
  src: "Chính sách bán hàng Lumière Hanoi Seasons Garden đăng ở mục CSBH Salepro (xem 21/12/2026): lịch ký HĐMB khoảng 12/2026, đợt 2 hạn 09/01/2027, gói vay giải ngân chậm nhất 31/03/2027; chưa thấy ghi ngày hết hạn. Thay bản 01/08–30/09/2026. Lịch đóng tiền cụ thể ghi trong HĐMB. Hỏi bản chính sách đang áp dụng khi đặt chỗ"
 },
 /* dự án lân cận cùng phân khúc (cao cấp, hạng sang) quanh khu Cao Xà Lá, cho tab Lựa chọn khác.
    km: đường chim bay từ khu Cao Xà Lá (OpenStreetMap, 16/12/2026). m: giá rao tr/m², p2: giá rao 2PN tỷ, r2: thuê 2PN tr/tháng (null = chưa đủ tin rao).
    Giá rao thứ cấp, diện tích theo tin rao (thường là tim tường); HSG tính m² thông thủy. */
 nearby: [
  {n: "Vinhomes Royal City", at: "72A Nguyễn Trãi", km: 0.9, st: "Đã bàn giao từ 2013", m: [100, 120], p2: [9, 12], r2: [17, 22], tip: "Đối diện bên kia Nguyễn Trãi. Khu đô thị cao cấp có sẵn trung tâm thương mại ngầm, trường Vinschool, cộng đồng đông đủ; nhà hơn 10 năm tuổi, thiết kế cũ hơn."},
  {n: "King Palace", at: "108 Nguyễn Trãi", km: 0.8, st: "Tòa A đã bàn giao; tòa B đang xây, dự kiến xong quý IV/2027", m: [92, 109], p2: [8.5, 10], r2: null, tip: "2 tòa 36 tầng, khoảng 410 căn, CĐT Hoa Anh Đào. Quy mô nhỏ, ít tiện ích nội khu; tòa B chưa công bố giá."},
  {n: "Imperia Garden", at: "203 Nguyễn Huy Tưởng", km: 0.8, st: "Đã bàn giao", m: [86, 114], p2: [6, 8.5], r2: [15, 16], tip: "Cùng khu Thanh Xuân, căn 2PN diện tích nhỏ hơn (khoảng 70–86 m²) nên tổng tiền thấp hơn; tiện ích nội khu ở mức khá."},
  {n: "Vinhomes D'Capitale", at: "119 Trần Duy Hưng", km: 2, st: "Đã bàn giao từ 2019", m: [100, 143], p2: [5.5, 9], r2: [17, 23], tip: "Cạnh Vành đai 3, gần Big C Thăng Long. 2PN thiết kế nhỏ (khoảng 53–72 m²), mật độ cư dân cao; dễ cho thuê."},
  {n: "Lancaster Luminaire", at: "1152 Láng, Đống Đa", km: 3.7, st: "Đã bàn giao", m: [99, 178], p2: null, r2: null, tip: "Hạng sang, một tòa khoảng 300 căn; ít tin rao 2PN nên chưa có khoảng giá riêng."}
 ],
 nearbyNote: "Giá là giá rao thứ cấp trên Batdongsan và báo chí (7–12/2026), đơn giá theo diện tích ghi trên tin rao (thường là tim tường, lớn hơn thông thủy khoảng 5–10%); HSG tính theo m² thông thủy và là giá CĐT. Khoảng cách đo đường chim bay từ khu Cao Xà Lá. Hỏi giá giao dịch thật trước khi so.",
 zone: "Phân khu The Bloom: tòa L1 và L2 (một số tài liệu bán hàng gọi là The Petal, P1 và P2)",
 pm: [132, 207],
 /* đơn giá dùng khi so với dự án lân cận: thanh toán sớm thấp nhất – tiến độ chuẩn cao nhất (không tính giá vay hỗ trợ) */
 pmCmp: [132, 190],
 pmNote: "đơn giá khoảng 132–207 triệu/m² thông thủy theo bảng giá CĐT 12/2026 (thanh toán sớm khoảng 132–165, tiến độ chuẩn khoảng 151–190, vay hỗ trợ lãi suất khoảng 165–207), tùy tầng, hướng",
 pmTxt: "khoảng 132–207 tr/m²",
 /* tòa còn hàng CĐT nhưng đã có tin chuyển nhượng: giá chính vẫn là giá CĐT (còn mua mới được); dòng căn có tin chuyển nhượng thì kèm giá rao để so
    và trừ rsAdj điểm giá vì giá CĐT đang cao hơn giá người mua trước chấp nhận bán lại. Khảo sát Batdongsan 01–17/12/2026, khoảng 12 tin ghi rõ cắt lỗ / giảm so với hợp đồng;
    bỏ tin môi giới bán hàng CĐT (ghi giá CĐT, "quỹ căn") và tin lệch xa (4PN 131 m² rao 13,4 tỷ). */
 rsAdj: -3,
 rsRead: "Tin chuyển nhượng phần lớn là suất đã cọc hoặc mới ký HĐMB của người mua trước bị thiếu dòng tiền; giá rao thấp hơn giá thanh toán sớm CĐT của căn tương đương khoảng 5–18%. Người mua mới thường ký HĐMB trực tiếp với CĐT và vẫn dùng được chính sách thanh toán, vay của CĐT. Đây là giá rao, chưa có số giao dịch thành công: dùng làm mốc mặc cả, kiểm tra suất trước khi đặt cọc.",
 /* L1, L2: số căn mỗi sàn điển hình theo mặt bằng tầng CĐT công bố (nhavin.vn đăng lại, đối chiếu mặt bằng tổng thể) */
 towers: {
  L1: {name: "Tòa L1", per: 23, lifts: 14, nice2: "2BR trục 10 quay sân trong hướng Đông Nam (mát, yên tĩnh), hoặc 2BR mặt Nguyễn Trãi (trục 02, 03, 05A) từ tầng trung trở lên view thành phố; 2BR kính cong vị trí đẹp. Tránh 2BR mặt đường tầng thấp.", short: "46 tầng, có studio và căn lớn",
   info: "46 tầng: tầng 1–2 shophouse, tầng 3–4 tiện ích cư dân, căn hộ từ tầng 5 đến 46. Sàn điển hình khoảng 23 căn, 14 thang máy, 3 thang bộ. Tầng 23 là tầng lánh nạn, ít căn hơn.",
   units: {
    "Studio": {a: [27, 28.5], n: 1, k: "warn", t: "Studio", note: "Chỉ 1 căn mỗi sàn (trục 12), quay vào sân trong. Hợp người độc thân hoặc cho thuê; tệp mua lại hẹp vì người ở lâu dài thường cần phòng ngủ riêng. Có 1 tin rao 27,2 m² 3,9 tỷ theo giá thanh toán sớm (28/12/2026). Bảng hàng Salepro 31/12/2026: đã bán hết (0/35)."},
    "1BR": {a: [46, 60], n: 5, k: "warn", cut: 3, g: {tts: [7.6, 9.3], ttc: [8.8, 10.7], htls: [9.6, 11.7]}, rs: [6, 7], rsTxt: "3 tin chính chủ 54,6–56 m², trục 05 và 19, giảm 1–1,5 tỷ so với giá hợp đồng", note: "5 căn mỗi sàn (trục 05, 09, 11, 15, 19). Diện tích rộng hơn 1BR tòa L2. Bảng hàng Salepro 31/12/2026: còn khoảng 15/203 căn, giá gốc khoảng 8,7–10,6 tỷ."},
    "1BR+": {a: [77, 85], n: 7, k: "warn", g: {tts: [11, 13.2], ttc: [12.7, 15.2], htls: [13.8, 16.5]}, note: "7 căn mỗi sàn, là dòng nhiều nhất tòa L1. Bản 1BR+ ở L1 có 2 WC và phòng đa năng, diện tích 77–85 m², gần bằng một căn 2BR; dùng được như 2 phòng ngủ cho gia đình trẻ. Bảng hàng Salepro 31/12/2026: còn khoảng 35/292 căn, giá gốc khoảng 12,7–15,3 tỷ."},
    "2BR": {a: [77, 88], n: 4, k: "ok", cut: 0, g: {tts: [10.1, 12.5], ttc: [11.6, 14.4], htls: [12.6, 15.7]}, rs: [8.7, 9.9], rsTxt: "2 tin: 84,3 m² trục 16 tầng thấp, cắt 1 tỷ, giá theo thanh toán sớm; 85 m² tầng 1x rao 8,7 tỷ, ghi cắt lỗ 2 tỷ so với giá mua (tin không ghi tòa, xếp theo diện tích); đợt xem 31/12/2026 không còn thấy 2 tin này, giữ để tham khảo", note: "4 căn mỗi sàn (trục 02, 03, 05A, 10), 2 WC. Nhóm khách ở thực đông nhất, dễ bán lại. Bảng hàng Salepro 31/12/2026: còn khoảng 15/174 căn (giá gốc khoảng 11,7–14,1 tỷ), phần lớn ở trục 05A, 03 mặt Nguyễn Trãi; trục 10 quay sân trong Đông Nam chỉ còn khoảng 2 căn."},
    "2BR+": {a: [100, 120], n: 3, k: "ok", g: {tts: [14.1, 18.5], ttc: [16.2, 21.3], htls: [17.6, 23.2]}, note: "3 căn mỗi sàn (trục 01, 08A, 18A), có phòng đa năng làm phòng thứ 3 khi con lớn. Bảng hàng Salepro 31/12/2026: còn khoảng 8/126 căn, giá gốc khoảng 16,2–21,3 tỷ."},
    "3BR+": {a: [131, 142], n: 3, k: "ok", cut: 2, g: {tts: [19.1, 22], ttc: [21.9, 25.3], htls: [23.9, 27.5]}, rs: [19.2, 21.6], rsTxt: "3 tin 138,3–142,5 m² trục 06, 18, 23; căn trục 23 rao 21,6 tỷ, giảm 1 tỷ so với giá thanh toán sớm 22,6 tỷ; thêm 1 tin 131 m² không ghi tòa rao 13,4 tỷ, ghi cắt lỗ 1,9 tỷ, thấp bất thường, cần kiểm tra", note: "3 căn mỗi sàn (trục 06, 18, 23; căn 23 là căn góc bo cong). Hợp gia đình đa thế hệ; tổng tiền lớn nên tệp mua lại hẹp. Bảng hàng Salepro 31/12/2026: còn khoảng 13/126 căn (trục 06, 23, 18, 18A, 22), giá gốc khoảng 20–25,3 tỷ."},
    "Penthouse": {a: null, n: 0, k: "warn", t: "Duplex / Penthouse", kh: [88, "Duplex, penthouse chỉ ở các tầng trên cùng tòa L1, rất ít căn; chưa có bảng giá riêng, chưa có tin chuyển nhượng. Rất hiếm, nhưng tổng tiền lớn nên tệp mua rất hẹp.", "rất ít căn (tầng trên cùng L1)"], note: "Chỉ ở các tầng trên cùng, số lượng rất ít; trang phân phối ghi khoảng 124–377 m². Chưa có bảng giá riêng, cần xác nhận với CĐT."}
   },
   faces: [
    ["Mặt đường Nguyễn Trãi – hướng Tây Bắc", 76, "Nhìn ra phố, Royal City và tuyến metro 2A; thoáng, view thành phố đẹp nhất về đêm. Tầng thấp nghe ồn xe và tàu; từ tầng trung trở lên ồn, bụi giảm rõ, kính Low-E cản nắng chiều. Trục 01, 02, 03, 05A, 05."],
    ["Sân trong – hướng Đông Nam", 88, "Nhìn xuống sân nội khu (bể bơi, vườn) giữa L1 và L2; hướng mát, yên tĩnh. Bên kia sân là tòa L2. Trục 08, 08A, 09, 10, 11, 12."],
    ["Mặt Tây Nam – vườn, quảng trường của dự án", 74, "Nhìn ra vườn và quảng trường phía Tây Nam; xanh nhưng nắng chiều. Trục 18, 19, 20, 21, 22."],
    ["Sân trong – hướng Đông Bắc", 80, "Nhìn vào sân nội khu; nắng sáng, ít nắng chiều. Trục 12A, 15, 15A, 16, 18A."],
    ["Căn góc 23 – Tây Bắc và Tây Nam (phố và vườn)", 90, "Căn 3BR+ bo cong kính ở góc tòa, hai mặt view: phố Nguyễn Trãi, Royal City và vườn phía Tây Nam. Từ tầng trung trở lên nhìn được toàn cảnh phía Tây thành phố; nắng chiều hai mặt nên cần rèm, kính Low-E."],
    ["Căn góc 18 – Tây Nam và Đông Nam (vườn, mảng xanh)", 92, "Căn 3BR+ cuối dãy, hai mặt nhìn vườn, quảng trường và mảng xanh của dự án, xa mặt đường nên yên tĩnh."],
    ["Căn góc 06 – Tây Bắc và Đông Bắc (phố, hướng Ngã Tư Sở)", 88, "Căn 3BR+ đầu dãy, hai mặt view phố và phía trung tâm; tầng cao nhìn về hướng nội đô cũ."]
   ]},
  L2: {name: "Tòa L2", per: 26, lifts: 15, nice2: "2BR dãy ngoài mặt Đông Nam (trục 09, 10, 12A; nhìn trường học, mảng xanh trung tâm) từ tầng trung trở lên, hướng mát; 2BR mặt Đông Bắc (trục 03, 05A) mát chiều. 2BR dãy trong hướng Tây Bắc nhìn sân (trục 16, 18A, 18, 19; tin cắt lỗ 12/2026 ở trục 18, 19) nắng chiều, nhiều căn cạnh tranh (theo bảng hàng tòa L2).", short: "43 tầng, nhiều 1BR, không có studio",
   info: "43 tầng: tầng 1 shophouse, tầng 2–3 tiện ích cư dân, căn hộ từ tầng 4 đến 43. Sàn điển hình khoảng 26 căn, 15 thang máy, 3 thang bộ. Tầng 20 và 32 có gian lánh nạn, ít căn hơn. Không có studio.",
   units: {
    "1BR": {a: [46, 57], n: 10, k: "warn", g: {tts: [6.3, 8.7], ttc: [7.3, 10.1], htls: [7.9, 10.9]}, note: "10 căn mỗi sàn, là dòng nhiều nhất tòa L2. Tổng tiền thấp nhất dự án nên dễ tìm người mua, người thuê; (số căn cạnh tranh tính ở mục khan hiếm dòng căn). Bảng hàng Salepro 31/12/2026: còn khoảng 66/396 căn, giá gốc khoảng 7,5–9,9 tỷ."},
    "1BR+": {a: [67, 83], n: 2, k: "warn", g: {tts: [9.5, 12.5], ttc: [10.9, 14.4], htls: [11.8, 15.7]}, note: "Chỉ 2 căn mỗi sàn (trục 11, 20), 2 WC và phòng đa năng. Hiếm hơn 1BR+ tòa L1 nhưng nhỏ hơn khoảng 10 m². Bảng hàng Salepro 31/12/2026: còn khoảng 21/78 căn (trục 11, 20)."},
    "2BR": {a: [74, 86], n: 9, k: "ok", cut: 3, g: {tts: [9.1, 13.6], ttc: [10.5, 15.7], htls: [11.4, 17.1]}, rs: [8.1, 10.4], rsTxt: "3 tin 77–80 m², trục 18, 19, giảm 0,6–1,9 tỷ so với giá hợp đồng", note: "9 căn mỗi sàn, 2 WC. Nhóm khách ở thực đông nhất. Bảng hàng Salepro 31/12/2026: còn khoảng 65/354 căn, giá gốc khoảng 10,5–15,7 tỷ, rải đều các trục."},
    "2BR+": {a: [96.5, 112], n: 4, k: "ok", cut: 3, g: {tts: [13.1, 17.2], ttc: [15.1, 19.8], htls: [16.5, 21.5]}, rs: [13.9, 14.7], rsTxt: "3 tin 107–108 m² (trục 26), giảm 2–2,8 tỷ so với giá hợp đồng", note: "4 căn mỗi sàn (trục 01, 08, 15, 26), có phòng đa năng. Bảng hàng Salepro 31/12/2026: còn khoảng 35/160 căn, giá gốc khoảng 15,2–19,7 tỷ."},
    "3BR+": {a: [126.7, 137], n: 1, k: "ok", g: {tts: [19.4, 21.6], ttc: [22.3, 24.9], htls: [24.3, 27.1]}, note: "Chỉ 1 căn mỗi sàn (trục 15A), 126,7 m². Rất hiếm trong tòa; tổng tiền lớn nên tệp mua lại hẹp. Bảng hàng Salepro 31/12/2026: còn khoảng 14/40 căn, giá gốc khoảng 20,6–25 tỷ."}
   },
   faces: [
    ["Mặt Đông Nam – trường học, mảng xanh trung tâm", 88, "Nhìn về trường học và mảng xanh giữa dự án; hướng mát. Gần trường thì tiện cho con nhưng giờ tan học đông. Dãy ngoài phía Đông Nam (trục 09, 10, 11, 12A, 15A)."],
    ["Sân trong – hướng Tây Bắc", 74, "Nhìn vào sân nội khu và sang tòa L1; nắng chiều nhẹ vì L1 che một phần. Dãy trong (trục 15, 16, 18, 18A, 19, 20)."],
    ["Mặt Đông Bắc – phía Ngã Tư Sở", 78, "Nhìn ra khu dân cư phía Đông Bắc; nắng sáng, mát chiều. Căn đầu tòa sát đường Nguyễn Trãi nhìn được một phần phố, ồn hơn. Dãy ngoài phía Đông Bắc (trục 01, 02, 03, 05A, 06, 08A, 08)."],
    ["Sân trong – hướng Tây Nam", 72, "Nhìn vào sân nội khu; nắng chiều. Dãy trong (trục 21–26)."],
    ["Căn góc hai mặt thoáng (đầu, cuối dãy)", 92, "Hai mặt kính đón sáng và view; căn 3BR+ trục 15A ở góc Đông Nam – Tây Nam nhìn mảng xanh trung tâm. Trục góc khác theo mặt bằng tổng thể (08, 01, 26), cần đối chiếu bảng hàng."]
   ]}
 },
 facesNote: "Hướng, view theo mặt bằng tầng và mặt bằng tổng thể CĐT công bố (mũi tên Bắc trên mặt bằng tầng chỉ chéo lên phải, mặt đường Nguyễn Trãi quay về Tây Bắc). Trục căn ghi theo mặt bằng tầng điển hình; khi chọn căn cần đối chiếu bảng hàng và xem tại chỗ có bị tòa khác che không.",
 floors: {
  "Tầng thấp (dưới tầng 12)": [72, "lợi về giá (thường rẻ hơn tầng cao), gần khối đế và tiện ích, đi lại nhanh; view hạn chế, mặt đường ồn hơn"],
  "Tầng 12–25": [86, "đã vượt tầng bụi và ồn của mặt đường, view thoáng, chờ thang không lâu"],
  "Tầng 26–37": [92, "vượt hẳn các công trình thấp quanh khu, view rộng ra thành phố, yên tĩnh"],
  "Tầng 38 trở lên": [95, "view toàn thành phố, đẹp nhất tòa; giá cao hơn, chờ thang lâu hơn giờ cao điểm"],
  "Tầng có gian lánh nạn (L1 tầng 23; L2 tầng 20, 32)": [86, "ít căn mỗi sàn nên riêng tư hơn; hỏi rõ vị trí căn so với gian lánh nạn"]
 },
 /* Nguyễn Tâm tự chấm pháp lý theo hồ sơ dự án, khách không phải chọn */
 phap: [86, "Trang chính thức Masterise ghi chủ đầu tư là CTCP Đầu tư và Phát triển BĐS Minh An (GCNĐKDN 0110716251), Masterise Homes phát triển và công bố dự án theo thỏa thuận với Minh An. Hồ sơ dự án đủ các bước chính: quy hoạch 1/500 đã duyệt (3638/QĐ-UBND, 30/07/2015), quyết định giao đất (4998/QĐ-UBND, 06/10/2025), Sở Xây dựng Hà Nội chấp thuận chuyển nhượng dự án ngày 31/03/2026 (QĐ 515/QĐ-SXD theo trang phân phối). Theo lộ trình CĐT, HĐMB ký sau khi nghiệm thu phần móng, dự kiến từ 10/2026; đến 5/2026 phần lớn các tòa đã xong móng và 3 tầng hầm. Chủ đầu tư uy tín ký HĐMB đúng hẹn, nên điểm cao. Lưu ý duy nhất khi xuống tiền: căn phải ký HĐMB đứng tên pháp nhân Minh An kèm thư bảo lãnh ngân hàng; nếu chỉ còn là thỏa thuận ký quỹ, đặt cọc thì cân nhắc và kiểm tra thêm.",
  [["Chủ đầu tư (pháp nhân)", "CTCP Minh An, 0110716251"], ["Quy hoạch 1/500", "3638/QĐ-UBND (30/07/2015)"], ["Giao đất", "4998/QĐ-UBND (06/10/2025)"], ["Chuyển nhượng dự án", "31/03/2026"], ["HĐMB", "từ 10/2026 theo lộ trình CĐT"], ["Thời hạn sở hữu", "lâu dài (căn hộ để ở; Luật Đất đai 2024 Điều 171, NĐ 102/2024)"], ["Sổ hồng", "cấp sau bàn giao; Masterise đã cấp đúng hẹn ở dự án trước"], ["Phí chuyển nhượng HĐMB trước bàn giao", "chưa công bố; hỏi CĐT"]]],
 gate: "Pháp lý: hồ sơ dự án đủ; ký HĐMB đứng tên CTCP Minh An kèm bảo lãnh ngân hàng",
 cdt: [92, "Masterise Homes thuộc nhóm uy tín cao nhất theo bộ tiêu chí của Nguyễn Tâm: làm dự án chuyên nghiệp từ Bắc vào Nam, các dự án trước bàn giao đúng hoặc sớm hơn kế hoạch, chuẩn bàn giao cao, ký HĐMB đúng hẹn, dự án có quy hoạch 1/500 đầy đủ, nộp tiền sử dụng đất, được chấp thuận nhà đầu tư, tầm nhìn dài hạn. Riêng dự án này: nhận chuyển nhượng 31/03/2026, khởi công khoảng 20/04/2026, đến 5/2026 phần lớn các tòa đã xong móng và 3 tầng hầm.",
  [["Chuyển nhượng dự án", "31/03/2026"], ["Khởi công", "khoảng 20/04/2026"], ["Tiến độ 5/2026", "xong móng, 3 tầng hầm phần lớn các tòa"], ["Tổng thầu", "Coteccons (theo trang dự án)"]]],
 xd: [84, "Tổng thầu Coteccons theo trang dự án và trang phân phối (một số trang nhắc thêm Delta, Ecoba; cần xác nhận với CĐT). Coteccons là tổng thầu hàng đầu Việt Nam, đã thi công nhiều dự án cao tầng lớn. Masterise có hồ sơ bàn giao đúng hẹn và cấp sổ đúng cam kết ở các dự án trước (Lumière Riverside, Masteri Centre Point, Lumière Evergreen). Chuẩn bàn giao theo trang phân phối: kính Low-E, thiết bị vệ sinh Kohler, bếp Bosch. Vận hành: hệ Masterise, clubhouse do Masterise Hospitality & Entertainment vận hành. Tiến độ: móng, 3 tầng hầm xong từ 5/2026; L1, L2 dự kiến bàn giao quý II/2029.",
  [["Tổng thầu", "Coteccons, cần xác nhận"], ["Tiến độ 5/2026", "xong cốt 0.00, móng, 3 hầm phần lớn các tòa"], ["Bàn giao L1, L2", "dự kiến quý II/2029"]]],
 vitri: [85, "233–235 Nguyễn Trãi, phường Khương Đình (Thanh Xuân cũ). Sát ga Thượng Đình tuyến metro 2A Cát Linh – Hà Đông, khoảng 1–1,5 km tới Ngã Tư Sở và Vành đai 2 trên cao, khoảng 1,5–2 km tới Vành đai 3 trên cao (Khuất Duy Tiến). Cách Hồ Gươm khoảng 6 km đường chim bay, cách quảng trường Ba Đình khoảng 5,5 km: dự án nằm trong nội đô, giữa Vành đai 2 và Vành đai 3. Lái xe tới Hồ Gươm khoảng 8 km theo tuyến ngắn nhất, khoảng 20–30 phút tùy giờ; Google Maps (08/12/2026) gợi ý tuyến tránh tắc khoảng 10,9 km, 31 phút. Nguyễn Trãi hay tắc giờ cao điểm; metro 2A sát dự án là phương án thay thế tốt.",
  [["Ga metro 2A Thượng Đình", "sát dự án"], ["Ngã Tư Sở (Vành đai 2)", "khoảng 1,5 km"], ["Hồ Gươm", "khoảng 6 km đường chim bay, 8–11 km đường đi"]]],
 /* ô "Về trung tâm" ở đầu báo cáo: đo đường chim bay (OpenStreetMap, 16/12/2026) */
 center: {v: "Nội đô", s: "cách Hồ Gươm khoảng 6 km, Ngã Tư Sở 1,5 km"},
 /* hạ tầng và tiện ích quanh dự án: [loại, tên, km, "run" | "build:năm" | "plan", ghi chú]. Khoảng cách đo trên bản đồ, cần đi thử giờ cao điểm */
 infra: [
  ["Metro", "Ga Thượng Đình, tuyến 2A Cát Linh – Hà Đông", 0.3, "run", "đang chạy; đi bộ vài phút"],
  ["Thương mại", "Vincom Mega Mall Royal City, đối diện bên kia đường Nguyễn Trãi", 0.5, "run", "mua sắm, ăn uống, rạp phim"],
  ["Đại học", "ĐHQG Hà Nội cơ sở Nguyễn Trãi (ĐH Khoa học Tự nhiên, ĐH Khoa học Xã hội và Nhân văn)", 1, "run", "nguồn người thuê: giảng viên, chuyên gia"],
  ["Đại học", "ĐH Hà Nội, Học viện Công nghệ Bưu chính Viễn thông, ĐH Kiến trúc (trục Nguyễn Trãi)", 2.5, "run", "đang hoạt động"],
  ["Bệnh viện", "Bệnh viện Đại học Y Hà Nội (Tôn Thất Tùng)", 2, "run", "bệnh viện đầu ngành"],
  ["Bệnh viện", "Bệnh viện Bạch Mai (Giải Phóng)", 3.5, "run", "bệnh viện tuyến trung ương"],
  ["Bệnh viện", "Bệnh viện Quân y 103, Viện Bỏng Lê Hữu Trác (Hà Đông)", 5, "run", "bệnh viện tuyến trung ương"],
  ["Trường học", "Trường học trong dự án, cạnh tòa L2 (theo mặt bằng tổng thể)", null, "plan", "theo thiết kế, chưa xây"],
  ["Hành chính", "UBND phường Khương Đình (phường mới sau sắp xếp 7/2025)", null, "run", "làm giấy tờ, hộ khẩu trong phường"],
  ["Vành đai", "Vành đai 2 trên cao qua Ngã Tư Sở – Trường Chinh", 1.2, "run", "đang khai thác"],
  ["Vành đai", "Vành đai 3 trên cao (Khuất Duy Tiến – Nguyễn Xiển)", 1.8, "run", "đi sân bay Nội Bài, cao tốc Pháp Vân"],
  ["Metro", "Tuyến metro số 2 giai đoạn 2, kéo dài Trần Hưng Đạo – Thượng Đình", 0.3, "plan", "quy hoạch, chưa có mốc khởi công chắc chắn"],
  ["Đô thị", "Tái thiết cụm nhà máy cũ Cao Xà Lá – Cao su – Thuốc lá Thăng Long thành khu đô thị", 0.5, "plan", "khu vực đang chuyển đổi dần, mỗi dự án một tiến độ"]
 ],
 ngoai: [86, "Đang có quanh dự án, dùng được ngay: ga metro Thượng Đình đi bộ 400 m, Vincom Mega Mall Royal City khoảng 230.000 m² sàn cách 2,2 km, công viên Thanh Xuân khoảng 13,2 ha có hồ điều hòa khoảng 8 ha cách 1,7 km (hồ cảnh quan, không phải hồ tắm). "
  + "Trường và bệnh viện: ĐH Khoa học Xã hội và Nhân văn ngay gần, THPT chuyên Hà Nội - Amsterdam 2,3 km, Bệnh viện Đại học Y 3 km, Bệnh viện Bạch Mai 4,6 km. "
  + "Quãng đường theo Google Maps 24/12/2026, đo từ khu đất 235 Nguyễn Trãi; giờ cao điểm đường Nguyễn Trãi đi lâu hơn nhiều.",
  [["Ga metro Thượng Đình (tuyến 2A)", "đi bộ 400 m, khoảng 6 phút"], ["ĐH Khoa học Xã hội và Nhân văn", "khoảng 160 m"], ["Công viên Thanh Xuân", "1,7 km, 8 phút; 13,2 ha, hồ khoảng 8 ha"], ["Vincom Mega Mall Royal City", "2,2 km, 6 phút; khoảng 230.000 m² sàn"], ["THPT chuyên Hà Nội - Amsterdam", "2,3 km, 9 phút"], ["Bệnh viện Đại học Y Hà Nội", "3 km, 10 phút"], ["Bệnh viện Bạch Mai", "4,6 km, 16 phút"], ["Hồ Gươm", "9,4 km, 31 phút"]]],
 qh: [80, "Hạ tầng lớn quanh dự án đã chạy: metro 2A, Vành đai 2 và 3 trên cao. Với người mua hôm nay, đây là điểm cộng chắc chắn vì không phải chờ dự án hạ tầng nào. Phần sẽ hoàn thiện tới lúc bàn giao (2029) là trong khu: các phân khu, trường học, công viên của dự án, cụm nhà máy cũ quanh khu chuyển đổi theo chủ trương giãn dân, đất trống ưu tiên công viên, tiện ích công cộng. Quy hoạch chưa có mốc chắc: metro số 2 kéo dài về Thượng Đình. Không thấy quy hoạch bất lợi (cầu cạn sát nhà, bãi rác) quanh dự án."],
 noi: [86, "Chuẩn tiện ích hạng sang theo công bố của CĐT: clubhouse khoảng 4.500 m² thuộc sở hữu, quản lý và vận hành bởi Masterise Hospitality & Entertainment; bể bơi khoảng 4.000 m² dưới mái vòm; trang chính thức liệt kê khoảng 25 tiện ích ngoài trời (quảng trường sự kiện, khu skating, vườn đọc sách, gym ngoài trời, sân chơi trẻ em…); tiện ích trong nhà (gym, yoga, business lounge, thư viện, phòng làm việc chung); trường học trong dự án; 3 tầng hầm liên thông nối 10 tòa. Đến lúc bàn giao, tiện ích sân trong L1, L2 vận hành cùng tòa; các khu chung của cả dự án hoàn thiện theo từng phân khu. L1 khoảng 23 căn/sàn với 14 thang máy, L2 khoảng 26 căn/sàn với 15 thang.",
  [["Quy mô", "khoảng 8,28 ha, 10 tòa"], ["Thang máy", "L1: 14 / khoảng 23 căn mỗi sàn; L2: 15 / khoảng 26 căn"]]],
 cd: [80, "Với tổng tiền khoảng 6–25 tỷ/căn, người ở chủ yếu là gia đình thu nhập cao nội đô, chủ doanh nghiệp, chuyên gia, giảng viên, bác sĩ; một phần căn nhỏ do nhà đầu tư mua cho thuê. Lợi ích: cộng đồng có điều kiện, quan tâm quản lý tòa nhà và nếp sống; mở rộng quan hệ, con cái học cùng môi trường. Lưu ý: tòa L2 nhiều 1BR nên tỷ lệ người thuê, người ra vào sẽ cao hơn L1."],
 /* chưa bàn giao: không chấm tỷ lệ lấp đầy hiện tại */
 handed: false,
 laptl: [82, "Nội đô phía Tây Nam đông dân, nhiều việc làm, quỹ đất mới gần như hết: nhu cầu ở thực và thuê có sẵn. Rủi ro: 10 tòa bàn giao nhiều đợt nên tổng thể dự án cần vài năm mới đông đủ."],
 cpshFee: [18000, 22000],
 cpsh: [82, "Khách chọn dòng Lumière thường không đặt nặng phí quản lý; điều đáng quan tâm ở nội đô là chỗ đỗ ô tô. HSG có 3 tầng hầm liên thông khoảng 227.539 m² nối cả 10 tòa (Báo Đầu Tư 29/05/2026), tức khoảng 50 m² hầm cho mỗi căn nếu dự án khoảng 4.500 căn; nhiều chung cư nội đô cũ chỉ có 1–2 hầm, thiếu chỗ ô tô thường xuyên. Hầm liên thông cũng giúp xe ra vào không phải vòng ra phố Nguyễn Trãi. Chưa có số chỗ ô tô trên mỗi căn và chính sách chỗ đỗ cố định: hỏi CĐT tỷ lệ chỗ ô tô / căn, phí gửi tháng, có mua hoặc thuê dài hạn chỗ cố định được không, trạm sạc xe điện."],
 cpshNote: "Phí quản lý khoảng 18.000–22.000 đ/m²/tháng, mức thường gặp ở dự án Masterise (trang môi giới, chưa có biểu phí chính thức, chưa VAT), cùng quỹ bảo trì 2% nộp khi nhận nhà.",
 gia: [66, "Theo bảng giá CĐT 12/2026 tòa L1, L2: khoảng 132–165 triệu/m² thông thủy nếu thanh toán sớm, khoảng 151–190 theo tiến độ chuẩn, khoảng 165–207 nếu vay hỗ trợ lãi suất. Mức này cao hơn trung bình căn hộ mới nội đô (khoảng 102 triệu/m², CBRE Q3/2026) và Royal City bán lại (giá rao 2026 khoảng 100–120 triệu/m², nhà hơn 10 năm tuổi). Nhưng so đúng phân khúc hạng sang nội đô thì hợp lý: Vinhomes Metropolis (Liễu Giai, đã bàn giao) đang rao 1PN khoảng 8,9–9,4 tỷ, 2PN khoảng 12,1–15,6 tỷ. Hà Nội gần như không còn dự án hạng sang mới, quy mô lớn trong Vành đai 3, nên mức giá này phản ánh độ hiếm. Lưu ý khi so: đơn giá HSG tính trên m² thông thủy; giá rao Royal City, Metropolis thường theo diện tích ghi trên tin rao (có thể là tim tường, lớn hơn thông thủy khoảng 5–10%), nên chênh thực tế nhỏ hơn con số trên một chút. Cùng một căn, giá thanh toán sớm thấp hơn giá tiến độ chuẩn khoảng 13% và thấp hơn giá vay hỗ trợ lãi suất khoảng 20%; chọn phương án theo dòng tiền thực tế của bạn. Thị trường thứ cấp: 12/2026 đã có khoảng 12 tin chuyển nhượng L1, L2 ghi rõ cắt lỗ 0,6–2,8 tỷ so với giá hợp đồng (đơn giá rao khoảng 107–152 tr/m²), thấp hơn giá thanh toán sớm CĐT khoảng 5–18%; giá CĐT đang cao hơn mức người mua trước chấp nhận bán lại, nên mặc cả hoặc so với suất chuyển nhượng trước khi chọn căn CĐT."],
 tk: [68, "Trước bàn giao chỉ bán lại được bằng chuyển nhượng suất / HĐMB qua CĐT (có phí, có thủ tục). Batdongsan 12/2026 có khoảng 12 tin chuyển nhượng L1, L2 cắt lỗ 0,6–2,8 tỷ so với giá hợp đồng, lý do thường gặp là gãy dòng tiền, không thu xếp được tiền ký HĐMB: người cần bán trước bàn giao phải giảm giá dưới giá CĐT mới tìm được người mua, vì người mua vẫn mua mới được từ CĐT. Đây là giá rao, chưa có số giao dịch thành công."],
 whoU: {
  "Penthouse": "Người mua lại duplex, penthouse: chủ doanh nghiệp, gia đình tài chính rất mạnh muốn căn đặc biệt ở nội đô. Tệp rất hẹp, chưa có tin mua bán dòng này để so: bán lại có thể lâu. Người thuê: rất ít, người đủ tiền thường mua luôn hoặc ở biệt thự nếu thích rộng."
 },
 who: {
  small: "Người mua lại, người thuê dòng nhỏ (Studio, 1BR): nhà đầu tư cho thuê, người trẻ thu nhập cao làm việc trung tâm, giảng viên ĐHQG, bác sĩ, chuyên gia. Tổng tiền thấp nhất dự án nên tệp mua đông nhất, nhưng cạnh tranh với nhiều căn cùng loại, nhất là 1BR tòa L2 (10 căn mỗi sàn).",
  mid: "Người mua lại dòng 1BR+, 2BR: gia đình trẻ nội đô, người nâng cấp từ nhà cũ ở Thanh Xuân, Đống Đa, Cầu Giấy, Hà Đông. Nhóm đông nhất, dễ bán lại nhất.",
  big: "Người mua lại dòng 2BR+, 3BR+, căn lớn: gia đình đa thế hệ, chủ doanh nghiệp tài chính mạnh. Tệp hẹp hơn nhưng ít hàng cạnh tranh (L2 chỉ 1 căn 3BR+ mỗi sàn); chủ căn lớn đa phần mua để ở nên ít bán cắt lỗ, giá giữ tốt."
 },
 /* mua để ở: không nói tới người thuê */
 whoLive: {
  small: "Người mua lại dòng nhỏ (Studio, 1BR): người trẻ thu nhập cao làm việc trung tâm, giảng viên ĐHQG, bác sĩ, chuyên gia. Tổng tiền thấp nhất dự án nên tệp mua đông nhất, nhưng cạnh tranh với nhiều căn cùng loại, nhất là 1BR tòa L2 (10 căn mỗi sàn).",
  mid: "Người mua lại dòng 1BR+, 2BR: gia đình trẻ nội đô, người nâng cấp từ nhà cũ ở Thanh Xuân, Đống Đa, Cầu Giấy, Hà Đông. Nhóm đông nhất, dễ bán lại nhất.",
  big: "Người mua lại dòng 2BR+, 3BR+, căn lớn: gia đình đa thế hệ, chủ doanh nghiệp tài chính mạnh. Tệp hẹp hơn nhưng ít hàng cạnh tranh (L2 chỉ 1 căn 3BR+ mỗi sàn); chủ căn lớn đa phần mua để ở nên ít bán cắt lỗ, giá giữ tốt."
 },
 chuky: [66, "Thị trường 12/2026: lãi vay thả nổi phổ biến khoảng 13–16%/năm, có nơi 18–19% (Dân Việt, Dân trí 12/2026); gói ưu đãi cố định khoảng 5,8–10%/năm trong 12–36 tháng đầu (CafeF, Dân Việt 12/2026). Lãi cao làm sức mua yếu, giao dịch chậm, người mua có lợi thế đàm phán chiết khấu. Căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026); 12/2026 đã có khoảng 12 tin rao chuyển nhượng HSG cắt lỗ 0,6–2,8 tỷ so với giá hợp đồng, nhưng chưa có số giao dịch thành công. Mua lúc thị trường chậm thì đàm phán được giá, nhưng không mặc định đây là đáy.",
  [["Lãi thả nổi thị trường", "khoảng 13–16%/năm"], ["Lãi ưu đãi cố định", "khoảng 5,8–10%/năm"], ["Thứ cấp căn hộ HN", "giảm khoảng 8% so với cùng kỳ"]]],
 vonNote: "Theo chính sách bán hàng 12/2026 (Salepro): gói vay 70% giá bán, lãi 0% tới 30/04/2029, sau đó cố định 7,5%/năm trong 24 tháng. Khách thanh toán sớm hoặc tiến độ cũng vay được tới 70%, lãi bảo đảm 7,5%/năm 24 tháng, ân hạn gốc 24 tháng, giải ngân chậm nhất 31/03/2027. Bản 12/2026 không còn gói vay 50%.",
 /* phương án dòng tiền theo chính sách CĐT: vốn tự có 30%, ngân hàng 70% ân hạn tới bàn giao */
 fin: {loan: 0.7, packs: [0.7], years: 25, rates: [7.5, 10, 13], note: "Nguồn: chính sách bán hàng 12/2026 đăng ở mục CSBH Salepro (xem 21/12/2026): ngân hàng cho vay 70% giá bán, lãi 0% tới 30/04/2029, sau đó cố định 7,5%/năm trong 24 tháng tiếp theo, rồi thả nổi. Bản 12/2026 không còn gói vay 50% như bản 01/08–30/09/2026. Chính sách đổi theo đợt mở bán; đối chiếu bản đang áp dụng khi đặt chỗ."},
 /* tiềm năng tăng giá: nhìn tới thời điểm bàn giao */
 tang: [86, "Nhìn tới lúc bàn giao (2029), không chỉ hôm nay. (1) Chủ trương giãn dân: Hà Nội dự kiến dời khoảng 860.000 dân trong Vành đai 3 giai đoạn 2026–2045 (quy hoạch tổng thể Thủ đô, QĐ 2512/QĐ-UBND ngày 13/05/2026); đất trống ưu tiên làm công viên, tiện ích công cộng, hạn chế nhà ở mới, nên nguồn cung căn hộ mới trong Vành đai 3 sẽ còn ít đi (độ hiếm hiện tại chấm riêng ở mục Khan hiếm dự án). (2) Hạ tầng và tiện ích: metro 2A, Vành đai 2 và 3 trên cao đã chạy; đến 2029 nội khu 10 tòa, trường học, clubhouse, công viên hoàn thiện. (3) Nhu cầu: người ở nội đô có tiền thật muốn đổi nhà tốt hơn. Tham chiếu Hà Nội: Vinhomes Metropolis (Liễu Giai) mở bán năm 2016 từ khoảng 70 triệu/m² (VnEconomy 06/08/2016, theo đại lý phân phối), giá rao bán lại 2026 khoảng 170–235 triệu/m² (Batdongsan, Lao Động); đây là giá rao, sau khoảng 10 năm. Nếu thuận lợi: giá thứ cấp sau bàn giao vượt rõ giá mua hôm nay. Nhiều khả năng nhất: tăng theo mặt bằng hạng sang nội đô. Nếu bất lợi: lãi suất cao kéo dài làm giá đi ngang 1–2 năm đầu sau bàn giao. Mức tăng cụ thể không cam kết.",
  [["Giãn dân trong Vành đai 3", "khoảng 860.000 người, 2026–2045"], ["Vinhomes Metropolis", "khoảng 70 tr/m² (2016) → rao khoảng 170–235 tr/m² (2026)"], ["Bàn giao HSG", "dự kiến quý II/2029"]]],
 /* giá thuê ước theo căn cùng phân khúc trong bán kính khoảng 5 km (giá rao 2026); HSG là hàng mới nên lấy nửa trên khoảng */
 /* giá thuê theo từng loại căn, khảo sát tin rao cho thuê đúng loại căn đó ở dự án cùng phân khúc quanh khu (12/2026); không quy đổi từ đơn giá m² của loại căn khác.
    Duplex, Penthouse: không có căn tương tự cho thuê quanh khu nên để trống. */
 rent: {"Studio": [8, 11], "1BR": [14, 17], "1BR+": [15, 18], "2BR": [17, 22], "2BR+": [19, 24], "3BR+": [22, 28]},
 rentRef: {
  "Studio": "khảo sát 12/2026: quanh khu không có studio hạng sang khoảng 28 m² cho thuê để so; studio, căn mini 25–45 m² khu Thanh Xuân rao khoảng 4,5–8,5 triệu (Nhà Tốt, Muaban), studio 45 m² Lancaster Luminaire (Đường Láng) khoảng 13–15 triệu. Lấy khoảng giữa cho hàng mới hạng sang, độ tin cậy thấp",
  "1BR": "khảo sát 12/2026, căn 1 phòng ngủ: Royal City 1PN khoảng 55 m² rao khoảng 13,5–16 triệu (tổng hợp Batdongsan T11/2026 khoảng 15–18 triệu); Lancaster Luminaire 1PN 50 m² khoảng 13–15 triệu",
  "1BR+": "khảo sát 12/2026, căn 1 ngủ + 1 đa năng chưa có nhiều tin riêng nên so với căn cùng diện tích 67–86 m²: Imperia Garden 2PN 67–86 m² rao khoảng 14–17 triệu; Royal City 1PN đủ đồ khoảng 15–18 triệu",
  "2BR": "khảo sát 12/2026, căn 2 phòng ngủ: Imperia Garden 2PN rao khoảng 14–17 triệu (Homedy, Alonhadat T10–11/2026); Royal City 2PN khoảng 16–19 triệu (Batdongsan T12/2026); D'Capitale 2PN khoảng 15–20 triệu (26 tin), The Matrix One (Mễ Trì) 2PN 80–90 m² khoảng 17–22 triệu (21 tin, Batdongsan 28/12/2026). HSG là hàng mới hạng sang nên lấy nửa trên",
  "2BR+": "khảo sát 12/2026, căn 2 ngủ lớn 100–124 m²: Royal City 2PN 109 m² khoảng 17–22 triệu, 124 m² đủ đồ khoảng 19 triệu (Batdongsan T12/2026); D'Capitale 2PN khoảng 15–20 triệu (Batdongsan 28/12/2026)",
  "3BR+": "khảo sát 12/2026, căn 3 phòng ngủ: Royal City 3PN 136–145 m² rao khoảng 19–24 triệu (tổng hợp khoảng 20–29 triệu); Imperia Garden 3PN 85–122 m² khoảng 18–21,5 triệu (Homedy, Thuecanho123)"
 },
 rentNote: "giá rao cho thuê đúng loại căn ở dự án cùng phân khúc quanh khu (Royal City, Imperia Garden, D'Capitale, Lancaster Luminaire, The Matrix One), khảo sát 12/2026",
 /* rủi ro: phần chung (nhìn tại lúc nhận nhà), phần lãi suất chỉ nêu khi khách vay hoặc cần vay thêm */
 rr: [80, "Đánh giá tại thời điểm nhận nhà (dự kiến quý II/2029), không phải hôm nay. Tiến độ và chất lượng: rủi ro thấp, CĐT Masterise, tổng thầu Coteccons, móng và 3 tầng hầm đã xong; chuẩn bàn giao và vận hành theo hệ Masterise (clubhouse do Masterise Hospitality & Entertainment vận hành). Quy hoạch: không thấy quy hoạch bất lợi quanh dự án; Hà Nội đang giãn dân trong Vành đai 3, đất trống ưu tiên làm công viên, tiện ích công cộng. Tranh chấp: chưa thấy báo chí nêu. Môi trường: đến 2029 hạ tầng quanh khu cơ bản xong, bụi và ồn công trường giảm. Điểm còn phải kiểm tra: đoạn Nguyễn Trãi gần ĐH KHXH&NV (cách khoảng 1 km) từng ngập cục bộ khi mưa lớn (7/2023, 9/2024); hỏi CĐT cao độ sàn và giải pháp chống ngập 3 tầng hầm."],
 rrRate: "Khoản vay: lãi 0% tới 30/04/2029; 24 tháng tiếp theo lãi cố định 7,5%/năm (bản 12/2026 chưa thấy ghi ân hạn gốc cho gói này); sau đó thả nổi (hiện khoảng 13–16%/năm). Lãi có thể hạ vào 2031 nhưng không chắc; khoản trả góp tính ở phần nhận định đầu báo cáo.",
 /* căn lớn: giữ giá tốt hơn, không so với tin cắt lỗ của dòng nhỏ (nhận định của Nguyễn Tâm từ thị trường 12/2026) */
 bigHold: [5, "Căn lớn (2BR+, 3BR+, căn góc) giữ giá tốt hơn dòng nhỏ: số lượng ít, đa phần người mua để ở nên ít bán cắt lỗ khi thị trường đi xuống; dòng nhỏ (Studio, 1BR, 2BR thường) nhiều người mua đầu tư nên dễ bị bán cắt lỗ hơn."],
 giaBig: "Dòng căn lớn: ít căn, chủ căn lớn đa phần mua để ở nên ít bán cắt lỗ; tin chuyển nhượng giảm giá chủ yếu ở dòng nhỏ (Studio, 1BR, 2BR thường); so giá căn lớn với căn lớn cùng hạng, không trông vào mức giảm của 1BR.",
 nice2: "2BR quay sân trong hướng Đông Nam, 2BR mặt Nguyễn Trãi từ tầng trung trở lên, 2BR kính cong vị trí đẹp; tránh 2BR dãy trong nắng chiều, tầng thấp mặt đường.",
 giugia: [82, "Đất nội đô hiếm, thương hiệu Masterise, dự án Masterise đã bàn giao ở TP.HCM giữ giá tốt qua chu kỳ. Rủi ro giữ giá nằm ở giá vào đã cao: mua đúng căn đẹp, giá tốt thì giữ giá tốt hơn căn mua đắt."],
 buy: [
  ["ok", "2BR đẹp: L1 trục 10 quay sân trong Đông Nam, hoặc mặt Nguyễn Trãi từ tầng trung trở lên; L2 dãy ngoài mặt Đông Nam; 2BR kính cong vị trí đẹp. Chọn đúng căn đẹp thì giữ giá như căn lớn."],
  ["ok", "2BR+ (L1 100–120 m², L2 96,5–112 m²): phòng đa năng làm phòng thứ 3 khi con lớn; ít căn hơn 2BR."],
  ["ok", "Căn quay sân trong hướng Đông Nam (L1) hoặc mặt Đông Nam (L2): mát, yên tĩnh, dễ bán lại."],
  ["warn", "2BR thường (dãy trong, tầng thấp, mặt đường): L2 có 9 căn 2BR mỗi sàn; 12/2026 đã có tin chuyển nhượng 2BR L2 trục 18, 19 giảm 0,6–1,9 tỷ. Thị trường xuống phải cạnh tranh giá."],
  ["warn", "1BR, 1BR+ (khoảng 6,3–13 tỷ nếu thanh toán sớm): tổng tiền dễ mua nhưng nhiều người mua đầu tư (L2 có 10 căn 1BR mỗi sàn), thị trường xuống dễ bị bán cắt lỗ; 1BR+ L1 77–85 m² dùng như 2 phòng ngủ, hợp mua để ở hơn tích lũy."],
  ["ok", "3BR+ và căn lớn, 2BR kính cong vị trí đẹp: ít căn, đa phần người mua để ở nên ít bán cắt lỗ khi thị trường đi xuống, giữ giá rất tốt; hợp ở thực và tích lũy, không hợp mua để bán nhanh."],
  ["ok", "Căn góc hai mặt view (L1 trục 06, 18, 23; L2 góc đầu, cuối dãy) từ tầng trung trở lên: đẹp nhất tòa, hiếm, giữ giá tốt."],
  ["warn", "Căn mặt đường Nguyễn Trãi tầng thấp: lợi về giá nhưng ồn hơn; từ tầng trung trở lên view thành phố đẹp."]
 ],
 risk: [
  "Ký HĐMB đứng tên CTCP Minh An (pháp nhân chủ đầu tư) kèm thư bảo lãnh ngân hàng; nếu chỉ còn thỏa thuận ký quỹ, đặt cọc thì hỏi rõ hạn ký HĐMB và điều kiện hoàn tiền.",
  {loan: "Hỏi bản chính sách đang áp dụng: bản 12/2026 chỉ còn gói vay 70%, lãi 0% tới 30/04/2029, sau đó 7,5%/năm trong 24 tháng. Hỏi giá vay cao hơn giá gốc bao nhiêu, có ân hạn gốc không, phí trả nợ trước hạn nếu chuyển sang ngân hàng khác.", cash: "Hỏi bản chính sách đang áp dụng: bản 12/2026 chiết khấu 13% nếu đóng đủ 100% trong khoảng 60 ngày; nếu thiếu tiền vẫn vay được tới 70% với lãi bảo đảm 7,5%/năm 24 tháng, giải ngân chậm nhất 31/03/2027."},
  "Hỏi CĐT cao độ sàn và giải pháp chống ngập 3 tầng hầm (đoạn Nguyễn Trãi gần ĐH KHXH&NV từng ngập khi mưa lớn).",
  "Hỏi CĐT phí chuyển nhượng HĐMB nếu bán lại trước bàn giao; khi ký HĐMB xem mục thời hạn sở hữu ghi \"lâu dài\".",
  "Thời gian chờ nhận nhà khoảng 2,5 năm: L1, L2 (The Bloom) dự kiến quý II/2029; phân khu The Winter dự kiến quý II/2030. Mốc 2030 ở một số trang là của The Winter, không phải L1, L2. Khi ký HĐMB đọc kỹ điều khoản ngày bàn giao và mức phạt chậm bàn giao.",
  "So giá căn cùng dòng giữa các phương án thanh toán và với suất chuyển nhượng đang rao (12/2026 rao thấp hơn giá thanh toán sớm CĐT khoảng 5–18%). Mua suất chuyển nhượng: xem văn bản cọc / HĐMB gốc, xác nhận với CĐT suất còn hiệu lực và được chuyển nhượng, ai chịu phí chuyển nhượng, không chuyển tiền chênh ngoài văn bản."
 ],
 pick: "Đẹp nhất là căn góc hai mặt view từ tầng trung trở lên; tầng càng cao càng nhìn rộng ra thành phố. Căn quay sân trong hướng Đông Nam (L1) hoặc mặt Đông Nam (L2) mát, yên tĩnh. Tầng thấp lợi về giá. Tránh căn sát phòng rác, sát lõi thang, căn tầng thấp mặt đường. Xem mặt bằng tầng để biết căn nhìn thẳng sang tòa bên kia sân ở khoảng cách bao xa.",
 src: [
  ["Báo Hà Tĩnh – chính sách bán hàng, tiến độ thanh toán Hanoi Seasons Garden (01/06/2026)", "https://baohatinh.vn/tim-hieu-chinh-sach-ban-hang-va-tien-do-thanh-toan-hanoi-seasons-garden-chi-tiet-post311562.html"],
  ["VnEconomy – mở bán Vinhomes Metropolis (06/08/2016)", "https://vneconomy.vn/mo-ban-thanh-cong-vinhomes-metropolis.htm"],
  ["Báo Đầu Tư – tiện ích, 3 tầng hầm Hanoi Seasons Garden (29/05/2026)", "https://baodautu.vn/batdongsan/he-tien-ich-uu-quyen-dinh-hinh-dau-an-bieu-tuong-cua-hanoi-seasons-garden-va-phan-khu-bloom-thuoc-lumiere-series-d607125.html"],
  ["Masterise Homes – trang chính thức Hanoi Seasons Garden (chủ đầu tư CTCP Minh An)", "https://masterisehomes.com/Hanoi-Seasons-Garden"],
  ["Tuổi Trẻ – Hà Nội dự kiến dời hơn 860.000 dân trong Vành đai 3", "https://tuoitre.vn/ha-noi-du-kien-doi-hon-860-000-dan-trong-vanh-dai-3-theo-2-giai-doan-20260130085256778.htm"],
  ["VTC News – ngập đường Nguyễn Trãi sau mưa lớn 9/2024", "https://vtcnews.vn/ha-noi-ngap-lut-tac-duong-khap-noi-sau-tran-mua-lon-trong-dem-ar896209.html"],
  ["Batdongsan – giá thuê Royal City", "https://batdongsan.com.vn/nha-dat-cho-thue-royal-city"],
  ["Batdongsan – giá thuê Vinhomes D'Capitale", "https://batdongsan.com.vn/cho-thue-can-ho-chung-cu-vinhomes-d-capitale"],
  ["Nhavin – mặt bằng tầng tòa L1, L2 phân khu Bloom", "https://nhavin.vn/du-an/mat-bang-layout-toa-l1-l2-phan-khu-bloom-masterise-lumiere-hanoi-seasons-garden/"],
  ["Jade Square – hướng, trục view Lumière Hanoi Seasons Garden", "https://jade-square.com.vn/mua-lumiere-hanoi-seasons-garden-nen-chon-can-nao/"],
  ["Hanoi Seasons Garden – tổng thầu, phân khu The Bloom", "https://hanoiseasons.com.vn/phan-khu-the-bloom/"],
  ["Địa ốc Việt – chính sách bán hàng, tiến độ thanh toán The Bloom", "https://diaocviet.org/chinh-sach-ban-hang-tien-do-thanh-toan-phan-khu-the-bloom-2026"],
  ["Dân Việt – lãi suất vay mua nhà 12/2026", "https://danviet.vn/vay-mua-nha-thang-12-2026-ngan-hang-nao-dang-dua-ra-lai-suat-thap-nhat-d1480656.html"],
  ["Dân trí – lãi suất thả nổi mua nhà 16–18%/năm", "https://dantri.com.vn/bat-dong-san/canh-bao-lai-suat-tha-noi-mua-nha-16-18nam-horea-kien-nghi-giam-lai-20261209080247625.htm"],
  ["CafeF – lãi suất cho vay mua nhà cuối năm (02/12/2026)", "https://cafef.vn/lai-suat-cho-vay-mua-nha-cuoi-nam-the-nao-188261202121137204.chn"],
  ["Salepro – mục CSBH Lumière Hanoi Seasons Garden (xem 21/12/2026)", "https://salepro.com/project-detail/lumiere-hanoi-seasons-garden-4c8f58"],
  ["Nhân Dân – vị trí 233–235 Nguyễn Trãi, phường Khương Đình", "https://nhandan.vn/giai-ma-suc-hut-bat-dong-san-noi-do-giua-vong-sat-hach-cua-thi-truong-can-ho-ha-noi-post978376.html"],
  ["Batdongsan – tin rao bán Hanoi Seasons Garden (chuyển nhượng, 12/2026)", "https://batdongsan.com.vn/ban-can-ho-chung-cu-hanoi-seasons-garden"]
 ]
};
