/* Hồ sơ riêng thấp tầng Vinhomes Wonder City (id "vwc", Đan Phượng, Hà Nội), cập nhật 31/12/2026: chia theo phân khu Hừng Đông, Bình Minh.
   Căn hộ trong Wonder City là Masteri Sky Quarter (Masterise, phiếu riêng msq). Vinhomes chưa ra mắt cao tầng ở dự án này.
   - Phân khu: trang dự án Batdongsan (2 phân khu Hừng Đông, Bình Minh); Hừng Đông (Wonder Avenue) khu mở, mở bán 10/3/2025, bàn giao theo đợt từ cuối 3/2026;
     Bình Minh (Wonder Bay) khu đóng, mở bán cuối 3/2025, bàn giao theo đợt trong 2026 (duanvinhomes.vn, 10/2026). Sở Xây dựng xác nhận 2.279 căn thấp tầng đủ điều kiện bán.
     Bàn giao thô, hoàn thiện mặt ngoài.
   - Giá bán, giá thuê: tin rao Batdongsan (giá bán xem 31/12/2026, giá thuê xem 28/12/2026: 183 tin bán, 20 tin cho thuê của dự án). Gồm cả tin môi giới bán hàng CĐT (ghi chiết khấu thanh toán sớm 7,5%–13%, hỗ trợ vay)
     và tin chuyển nhượng cắt lỗ. Phân khu lấy theo tên ghi trong tin (khoảng 60/165 tin thấp tầng ghi rõ); loại nhà theo tin, không ghi thì theo diện tích đất.
     Lấy khoảng giữa (bỏ 15% tin rẻ nhất, 15% tin đắt nhất).
   - Giá thuê: tin cho thuê hầu hết không ghi phân khu: dùng tin cả khu cùng loại nhà, ghi rõ trong note. Không tự ước theo công thức.
   - Diện tích là diện tích đất ghi trên tin. Giá là giá rao, không phải giá giao dịch. */
(function(){
const PR = window.DXT_PROFILE, MSQ = PR && PR.msq, OP1 = PR && PR.op1, OC = PR && PR.op1c;
if(!MSQ||!OP1||!OC) return;
const U = (a,cn,o) => Object.assign({a, g:{cn}}, o||{});
const pay = JSON.parse(JSON.stringify(OP1.pay));
pay.perks = ["CĐT vẫn đang bán 2 phân khu (chính sách V21 từ 1/8/2026 theo trang môi giới: chiết khấu thanh toán sớm 7,5%, hỗ trợ lãi suất khoản vay): so giá CĐT sau chiết khấu với giá mua lại trước khi chọn"];
pay.foot = "Giá là giá rao (Batdongsan 12/2026), gồm tin bán hàng CĐT và tin chuyển nhượng, chưa phải giá giao dịch. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân, sau đó thả nổi.";
pay.src = "Tin rao biệt thự, liền kề, shophouse Vinhomes Wonder City trên Batdongsan 12/2026 (giá rao); lãi ưu đãi thị trường 12/2026";
pay.selfTxt = "Bạn tự vay ngân hàng phần còn thiếu. Căn chưa có sổ: hỏi ngân hàng có nhận thế chấp HĐMB không; bên bán đang vay thì phải tất toán hoặc chuyển khoản vay trước khi ký.";
const faces = [["Mặt công viên, hồ, ven sông", 86, "view đẹp, giá cao hơn"], ["Mặt đại lộ 24–30 m, trục kinh doanh", 80, "kinh doanh được, ồn hơn"], ["Đường nội khu", 74, "yên tĩnh, hợp để ở, giá mềm hơn"]];
const LK_R = {r: [7, 18], rn: 8}, SH_R = {r: [8, 20], rn: 6};

PR.vwc = {
 kinds: ["lo"],
 updated: "31/12/2026",
 short: "VWC",
 devWord: "của Vinhomes",
 twWord: "phân khu",
 handed: true,
 handover: "đang bàn giao theo đợt từ 3/2026",
 handoverShort: "Hừng Đông bàn giao từ cuối 3/2026, Bình Minh theo đợt 2026",
 handoverNote: "Hừng Đông bàn giao theo đợt từ cuối 3/2026; Bình Minh theo đợt trong 2026 (trang môi giới, 10/2026). Bàn giao thô, hoàn thiện mặt ngoài. Hỏi CĐT tình trạng sổ của từng căn.",
 priceDate: "12/2026",
 priceLbl: "tin rao Batdongsan 12/2026",
 payNames: {cn: "giá rao"},
 baseKey: "cn",
 cashKey: "cn",
 resale: "Giá rao gồm tin bán hàng CĐT (giá trước chiết khấu) và tin chuyển nhượng cắt lỗ. Mua lại căn chưa có sổ là nhận chuyển nhượng HĐMB, phải có CĐT xác nhận; hỏi xem HĐMB gốc và số tiền bên bán đã đóng.",
 buyWord: "Mua",
 priceWord: "giá rao",
 altTxt: "liền kề thay cho song lập, hoặc căn hộ Masteri Sky Quarter cùng khu",
 pay,
 fin: {loan: 0.7, years: 25, rates: [8.5, 10, 13], zeroTxt: "hỗ trợ lãi của CĐT chỉ áp dụng khi mua trực tiếp CĐT", note: "Nhà đất Wonder City: ngân hàng có thể cho vay tới khoảng 70% giá trị; căn chưa có sổ thì thế chấp HĐMB. Mua trực tiếp CĐT có gói hỗ trợ lãi theo chính sách từng đợt."},
 nearbyArea: "Wonder City và khu Tây Bắc Hà Nội",
 nearby: [
  {n: "Masteri Sky Quarter (căn hộ trong Wonder City)", at: "Vinhomes Wonder City, Đan Phượng", km: 0.5, st: "Đang xây", m: [61.5, 80], p2: null, r2: null, tip: "Căn hộ Masterise cùng khu, tổng tiền thấp hơn nhiều."}
 ],
 nearbyNote: "Giá là giá rao trên Batdongsan (12/2026).",
 nbRead: "Đơn giá rao thấp tầng Wonder City khoảng 130–230 tr/m² đất (Batdongsan 12/2026).",
 zone: "Thấp tầng Wonder City gồm 2 phân khu: Hừng Đông (Wonder Avenue, khu mở, gần Vincom Plaza) và Bình Minh (Wonder Bay, khu đóng, có dãy song lập ven sông, view công viên). Liền kề, song lập, đơn lập, shophouse; đang bàn giao theo đợt từ 3/2026, CĐT vẫn đang bán",
 pm: [130, 230],
 pmCmp: [130, 230],
 pmNote: "đơn giá rao thấp tầng Wonder City khoảng 130–230 triệu/m² đất (Batdongsan 12/2026), tùy phân khu, loại nhà, mặt đường",
 pmTxt: "khoảng 130–230 tr/m² đất",
 giaMets: [["Liền kề (rao)", "khoảng 14,5–28,7 tỷ"], ["Song lập Bình Minh (rao)", "khoảng 26–51 tỷ"], ["Shophouse Hừng Đông (rao)", "khoảng 13,7–27 tỷ"], ["Tin ghi cắt lỗ, giảm giá", "khoảng 1/3 tin thấp tầng"]],
 rentNote: "Batdongsan 12/2026",
 towers: {
  HD: {name: "Phân khu Hừng Đông", lo: true, per: 0, short: "khu mở, gần Vincom, trục đại lộ 30 m",
   info: "Wonder Avenue, khu mở, gần Vincom Plaza Đan Phượng; trục Đại lộ Hừng Đông 30 m kinh doanh được. Mở bán 3/2025, bàn giao theo đợt từ cuối 3/2026. Tin rao 12/2026: khoảng 40 tin ghi rõ Hừng Đông, nhiều tin cắt lỗ 3–5,6 tỷ.",
   nice2: "liền kề góc gần Vincom hoặc mặt Đại lộ Hừng Đông 30 m",
   units: {
    "Liền kề": U([94.6, 136], [14.5, 24], Object.assign({k: "ok", cut: 2, note: "Khoảng 25 tin ghi Hừng Đông: 94,6–136 m² khoảng 14,5–24 tỷ (137–203 tr/m²); có tin 96 m² 12,7 tỷ ghi cắt lỗ 5,6 tỷ, tin mới 29/12 dãy HĐ11 100 m² 14,6 tỷ ghi cắt lỗ sâu; 104 m² 15 tỷ (giá gốc 20,5 tỷ). Giá thuê: tin cho thuê không ghi phân khu, dùng tin cả khu: nhà liền kề 88–136 m² thuê nguyên căn 7–18 triệu/tháng (8 tin), thuê từng tầng khoảng 6 triệu."}, LK_R)),
    "Shophouse": U([88, 128], [13.7, 27], Object.assign({k: "warn", cut: 1, note: "6 tin: 88–128 m² khoảng 13,7–27 tỷ; căn trục Đại lộ Hừng Đông 30 m rao 27 tỷ (tin bán hàng CĐT, ghi chiết khấu tới 13%), nhiều tin cắt lỗ. Giá thuê shophouse cả khu 8–20 triệu/tháng (6 tin); 1 tin Hừng Đông mặt đường 30 m chỉ 5 triệu."}, SH_R)),
    "Song lập": {a: null, k: "warn", t: "Song lập", kh: [80, "Chưa có tin song lập ghi rõ Hừng Đông có giá.", "0 tin rao 12/2026"], note: "Chưa có tin song lập ghi rõ phân khu Hừng Đông."},
    "Đơn lập": {a: null, k: "warn", t: "Đơn lập", kh: [84, "Chưa có tin đơn lập Hừng Đông đáng tin (chỉ 1 tin quảng cáo chiết khấu 51%).", "0 tin rao đáng tin"], note: "Chưa có tin đơn lập Hừng Đông đáng tin."}
   },
   faces},
  BM: {name: "Phân khu Bình Minh", lo: true, per: 0, short: "khu đóng, ven sông, view công viên",
   info: "Wonder Bay, khu đóng, riêng tư hơn; có dãy song lập, biệt thự ven sông và liền kề view công viên, bể bơi. Mở bán cuối 3/2025, bàn giao theo đợt 2026. Tin rao 12/2026: khoảng 25 tin ghi rõ Bình Minh.",
   nice2: "liền kề view công viên hoặc song lập ven sông",
   units: {
    "Liền kề": U([96, 136], [15, 28.7], Object.assign({k: "ok", cut: 4, note: "Khoảng 15 tin ghi Bình Minh: 96–136 m² khoảng 15–28,7 tỷ (125–239 tr/m²); căn view công viên, bể bơi rao tới 32,7 tỷ; thấp nhất đợt xem 31/12 là 96 m² 13 tỷ và 120 m² 13 tỷ (đều ghi bán gấp); có tin 129 m² 17 tỷ ghi cắt lỗ 7,3 tỷ, 120 m² 15 tỷ (mua 22 tỷ), căn góc 120 m² 20,2 tỷ ghi cắt lỗ, tin mới 31/12: 120 m² mua 27 tỷ bán gấp 19 tỷ: 4 tin cắt lỗ trong 30 ngày. Giá thuê: dùng tin cả khu, liền kề thuê nguyên căn 7–18 triệu/tháng (8 tin)."}, LK_R)),
    "Song lập": U([228, 228], [26, 51], {k: "warn", cut: 1, note: "6 tin song lập, biệt thự 228 m²: khoảng 26–51 tỷ (tin bán hàng CĐT căn mặt sông 51 tỷ, ghi chiết khấu tới 13%); 1 tin view sông rao 84 tỷ. Chưa có tin cho thuê song lập."}),
    "Đơn lập": {a: null, k: "warn", t: "Đơn lập", kh: [86, "Đơn lập Bình Minh rất ít tin (1 tin căn góc 265 m² view hồ, giá thỏa thuận).", "0 tin có giá"], note: "Chưa có tin đơn lập Bình Minh có giá."},
    "Shophouse": {a: null, k: "warn", t: "Shophouse", kh: [80, "Chưa có tin shophouse ghi rõ Bình Minh có giá.", "0 tin rao 12/2026"], note: "Chưa có tin shophouse ghi rõ phân khu Bình Minh."}
   },
   faces}
 },
 facesNote: "Mặt nhà theo tin rao và mặt bằng phân khu; xem thực tế căn.",
 floors: {
  "Căn góc": [86, "hai mặt thoáng, giá cao hơn"],
  "Căn giữa dãy": [74, "giá mềm hơn, ít thoáng hơn"],
  "Gần công viên, ven sông": [86, "view đẹp, giữ giá tốt hơn"]
 },
 phap: [78, "Vinhomes là CĐT, quyết định chủ trương đầu tư 3832/QĐ-UBND (6/2017); đang bàn giao theo đợt, hỏi tình trạng sổ từng căn. Mua trực tiếp CĐT hoặc nhận chuyển nhượng HĐMB có CĐT xác nhận.",
  [["Hình thức", "mua CĐT hoặc chuyển nhượng HĐMB"], ["Chủ đầu tư", "Vinhomes"]]],
 gate: "Pháp lý: căn mới bàn giao, có thể chưa có sổ; kiểm tra HĐMB, xác nhận của CĐT và khoản vay của bên bán",
 phapBadge: "Pháp lý: HĐMB, đang bàn giao",
 cdt: OC.cdt,
 xd: [72, "Bàn giao thô, hoàn thiện mặt ngoài (3 phong cách kiến trúc Đông Dương, Pháp cổ điển, Manhattan); tự hoàn thiện bên trong.", [["Bàn giao", "thô, hoàn thiện mặt ngoài"]]],
 vitri: [50, "Đan Phượng, cửa ngõ Tây Bắc, sát Đại lộ Tây Thăng Long và Quốc lộ 32. Tới Tây Hồ khoảng 12 km, Mỹ Đình khoảng 15 km; tới Hồ Gươm 22,8 km, khoảng 53 phút lái xe (Google Maps 08/12/2026).",
  [["Tới Hồ Gươm", "22,8 km, khoảng 53 phút"], ["Tới Tây Hồ", "khoảng 12 km"]]],
 center: MSQ.center,
 infra: MSQ.infra,
 ngoai: null,
 qh: MSQ.qh,
 noi: [74, "Tiện ích chung đại đô thị theo CĐT, đang hoàn thiện theo khu: bộ 4 công viên Wellness, Adventure, Athletic, Spring Park, công viên BBQ ven sông khoảng 4,7 ha, công viên trẻ em khoảng 4,6 ha, công viên ven hồ, quảng trường. Bình Minh là khu đóng."],
 cd: [66, "Cư dân thấp tầng: gia đình khá giả, người kinh doanh trên trục đại lộ; khu mới, cư dân về từ 3/2026 nên còn thưa."],
 lapnay: [52, "Mới bàn giao từ 3/2026, phần lớn căn còn trống hoặc đang hoàn thiện."],
 laptl: [64, "Khi Vành đai 4, cầu Hồng Hà, Đại lộ Tây Thăng Long hoàn thành (dự kiến 2027) và Vincom đã mở, cư dân sẽ về đông hơn; 2.279 căn thấp tầng nên cần vài năm để lấp đầy."],
 cpshFee: null,
 cpsh: [60, "Thấp tầng: phí dịch vụ tính theo m² đất; chi phí lớn là tự hoàn thiện, bảo trì nhà."],
 cpshNote: "",
 gia: [50, "Thấp tầng 12/2026: liền kề khoảng 14,5–28,7 tỷ (130–230 tr/m² đất), song lập Bình Minh khoảng 26–51 tỷ. Khoảng 1/3 tin ghi cắt lỗ hoặc chiết khấu: giá thứ cấp đang thấp hơn giá CĐT."],
 giaBig: "Song lập, đơn lập: ít người đủ tiền mua, bán lâu.",
 tk: [44, "Khu mới, 2.279 căn thấp tầng, CĐT vẫn đang bán cạnh tranh với người bán lại; khoảng 210 tin rao bán, nhiều tin cắt lỗ 3–7 tỷ: bán lại ngắn hạn khó."],
 who: {
  small: "Người mua liền kề, shophouse: gia đình phía Tây Bắc Hà Nội muốn nhà đất, người kinh doanh trên trục đại lộ.",
  mid: "Người mua song lập: gia đình khá giả, nhiều thế hệ.",
  big: "Người mua đơn lập: chủ doanh nghiệp, gia đình tài chính rất mạnh. Tệp rất hẹp."
 },
 whoLive: {
  small: "Người mua liền kề: gia đình muốn nhà đất trong khu mới, có Vincom.",
  mid: "Người mua song lập: gia đình khá giả, nhiều thế hệ.",
  big: "Người mua đơn lập: chủ doanh nghiệp, gia đình tài chính rất mạnh. Tệp rất hẹp."
 },
 khanTxt: [44, "2.279 căn thấp tầng, CĐT vẫn đang bán, khoảng 210 tin rao bán lại: nguồn cung cùng loại nhiều."],
 bigHold: [3, "Nhà đất giữ giá tốt hơn căn hộ khi khu đã đông dân; Wonder City còn thưa nên chưa rõ."],
 nice2: "liền kề góc gần công viên hoặc Vincom",
 chuky: [62, "Thị trường 12/2026: lãi vay thả nổi khoảng 13–16%/năm; nhiều chủ cắt lỗ 3–7 tỷ, CĐT chiết khấu: người có tiền sẵn trả giá được."],
 vonNote: "Mua CĐT có gói hỗ trợ lãi; mua lại thì tự vay ngân hàng, thường tới khoảng 70%.",
 tang: [62, "Nhìn 3–5 năm: Vành đai 4, cầu Hồng Hà, Đại lộ Tây Thăng Long (dự kiến 2027) rút ngắn đường vào nội đô. Rủi ro: nguồn cung lớn, nhiều tin cắt lỗ kìm giá.", [["Cầu Hồng Hà", "mục tiêu 2027"], ["Đại lộ Tây Thăng Long", "dự kiến thông toàn tuyến 2027"]]],
 rr: [74, "Đang bàn giao: rủi ro chính là giấy tờ HĐMB của bên bán, tiến độ cấp sổ, hoàn thiện tiện ích chung theo quy hoạch."],
 rrRate: OC.rrRate,
 giugia: [56, "Khu mới, giá thứ cấp đang thấp hơn giá CĐT, nhiều tin cắt lỗ: chưa giữ giá; kỳ vọng sau khi hạ tầng 2027 hoàn thành và cư dân về đông."],
 buy: [
  ["ok", "Liền kề Hừng Đông, Bình Minh khoảng 14,5–28,7 tỷ: dòng nhiều tin nhất, trả giá được (nhiều tin cắt lỗ 3–7 tỷ)."],
  ["warn", "Shophouse Hừng Đông khoảng 13,7–27 tỷ: khu còn thưa, tiền thuê shophouse cả khu chỉ 8–20 triệu/tháng."],
  ["warn", "Song lập Bình Minh khoảng 26–51 tỷ: vốn lớn, ít tin cho thuê."],
  ["warn", "Đơn lập: rất ít tin có giá, tệp mua hẹp; liên hệ Nguyễn Tâm để được báo giá thật."]
 ],
 risk: [
  "Kiểm tra HĐMB, số tiền bên bán đã đóng CĐT, khoản vay đang có, xác nhận chuyển nhượng của CĐT; hỏi tiến độ cấp sổ.",
  {cash: "Trả thẳng: so giá CĐT sau chiết khấu thanh toán sớm với giá mua lại; chỉ trả phần lớn khi đã ký chuyển nhượng có CĐT xác nhận.", loan: "Mua lại không có hỗ trợ lãi của CĐT: bạn chịu lãi ngân hàng ngay."},
  "Giá rao lệch nhiều (tin CĐT trước chiết khấu và tin cắt lỗ lẫn nhau): so ít nhất 3–5 căn cùng loại, cùng phân khu.",
  "Lợi suất thuê rất thấp (liền kề khoảng 0,5–1%/năm): không mua thấp tầng Wonder City để lấy dòng tiền lúc này."
 ],
 pick: "Để ở: liền kề góc gần công viên ở Bình Minh (khu đóng) hoặc gần Vincom ở Hừng Đông. Kinh doanh: trục Đại lộ Hừng Đông 30 m, nhưng khu còn thưa. Song lập ven sông Bình Minh đẹp nhưng vốn lớn.",
 src: [
  ["Batdongsan – dự án Vinhomes Wonder City (xem 22/12/2026)", "https://batdongsan.com.vn/du-an-khu-phuc-hop-dan-phuong/vinhomes-wonder-city-pj2764"],
  ["Batdongsan – nhà đất bán Vinhomes Wonder City", "https://batdongsan.com.vn/nha-dat-ban-vinhomes-wonder-city"],
  ["Batdongsan – nhà đất cho thuê Vinhomes Wonder City", "https://batdongsan.com.vn/nha-dat-cho-thue-vinhomes-wonder-city"],
  ["Duanvinhomes – tiện ích Vinhomes Wonder City (10/2026)", "https://duanvinhomes.vn/tin-tuc/tien-ich-vinhomes-wonder-city/"],
  ["Duanvinhomes – Vinhomes Wonder City bàn giao theo giai đoạn (10/2026)", "https://duanvinhomes.vn/tin-tuc/khi-nao-vinhomes-wonder-city-moi-o-duoc/"]
 ]
};

/* tiện ích ngoại khu dùng chung cho thấp tầng Wonder City và Masteri Sky Quarter */
const NG = [56, "Đã vận hành: Vincom Plaza Đan Phượng khoảng 27.000 m², có siêu thị GO! (khai trương 8/2026). Đang hoàn thiện theo quy hoạch (CĐT công bố): bộ 4 công viên Wellness, Adventure, Athletic, Spring Park, công viên BBQ ven sông khoảng 4,7 ha, công viên trẻ em khoảng 4,6 ha, công viên ven hồ. "
 + "Chưa có: biển hồ tắm được như Ocean Park; bệnh viện Vinmec (quy hoạch chỉ ghi trung tâm y tế); trường Vinschool chưa thấy tuyển sinh (10/2026). Ngoài khu: khoảng 20 trường học địa phương trong bán kính 2 km (gần nhất Green City Academy khoảng 0,6 km); tới Tây Hồ khoảng 12 km, Mỹ Đình khoảng 15 km.",
 [["Vincom Plaza Đan Phượng", "khoảng 27.000 m², mở 8/2026"], ["Công viên BBQ ven sông", "khoảng 4,7 ha (đang hoàn thiện)"], ["Biển hồ, công viên nước", "chưa có trong khu"], ["Bệnh viện, Vinschool", "chưa có (10/2026)"]]];
PR.vwc.ngoai = NG;
MSQ.ngoai = [Math.min((MSQ.ngoai&&MSQ.ngoai[0])||58, 58), NG[1], NG[2]];
})();
