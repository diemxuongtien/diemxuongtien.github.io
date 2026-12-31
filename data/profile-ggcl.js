/* Hồ sơ riêng thấp tầng Vinhomes Global Gate (id "ggcl", Cổ Loa, Đông Anh, Hà Nội), cập nhật 31/12/2026: chia theo 3 phân khu Tinh Hoa, Thịnh Vượng, Cát Tường.
   - Phân khu: Tinh Hoa (Thiên Nga, Hoàng Gia: đơn lập, song lập, tứ lập, liền kề), Thịnh Vượng (Ngôi Sao, Thời Đại), Cát Tường (Viễn Đông, Nhật Nguyệt, Ánh Dương: liền kề, shophouse)
     theo trang giới thiệu dự án của môi giới (vinhomescoloadonganh.com.vn 6/2025, duanvinhomecoloa.com). Tổng khoảng 4.147 căn thấp tầng.
   - Cao tầng trong khu: Masteri Grand Avenue (Masterise, phiếu riêng mga); các dự án căn hộ khác (Lumière Prime Hills, The Continental, The Cosmopolitan của MIK) chưa có phiếu.
   - Giá bán, giá thuê: tin rao Batdongsan (giá bán xem 31/12/2026, giá thuê xem 28/12/2026: khoảng 280 tin bán, 30 tin cho thuê thấp tầng). Phân khu lấy theo tên khu, mã căn ghi trong tin
     (TN, HG = Tinh Hoa; NS, TĐ = Thịnh Vượng; VĐ, NN, AD = Cát Tường); loại nhà theo tin, không ghi thì theo diện tích đất. Lấy khoảng giữa (bỏ 15% rẻ nhất, 15% đắt nhất).
   - Giá thuê: tin cho thuê ít ghi phân khu: dùng tin cả khu cùng loại nhà, ghi rõ trong note; bỏ tin thuê từng tầng, 1 phòng. Không tự ước theo công thức.
   - Diện tích là diện tích đất ghi trên tin. Giá là giá rao, không phải giá giao dịch. */
(function(){
const PR = window.DXT_PROFILE, OP1 = PR && PR.op1, OC = PR && PR.op1c;
if(!OP1||!OC) return;
const P = window.DXT_DATA && window.DXT_DATA.projects;
/* Masteri Grand Avenue nằm trong Global Gate: gắn làm dự án con để câu 1 chọn được cao tầng/thấp tầng */
const mga = P && P.find(p=>p.id==="mga"); if(mga && !mga.parent) mga.parent = "ggcl";
const U = (a,cn,o) => Object.assign({a, g:{cn}}, o||{});
const pay = JSON.parse(JSON.stringify(OP1.pay));
pay.perks = ["Một số tin môi giới bán hàng CĐT ghi chiết khấu, hỗ trợ vay: hỏi chính sách CĐT hiện hành và so với giá mua lại trước khi chọn"];
pay.foot = "Giá là giá rao (Batdongsan 12/2026), gồm tin bán hàng CĐT và tin chuyển nhượng, chưa phải giá giao dịch. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân, sau đó thả nổi.";
pay.src = "Tin rao biệt thự, liền kề, shophouse Vinhomes Global Gate trên Batdongsan 12/2026 (giá rao); lãi ưu đãi thị trường 12/2026";
pay.selfTxt = "Bạn tự vay ngân hàng phần còn thiếu. Căn chưa có sổ: hỏi ngân hàng có nhận thế chấp HĐMB không; bên bán đang vay thì phải tất toán hoặc chuyển khoản vay trước khi ký.";
const faces = [["Mặt hồ, công viên", 88, "view đẹp, giữ giá tốt nhất"], ["Mặt đường lớn, trục kinh doanh (đường Thành Phố 40 m, đối diện chung cư)", 82, "kinh doanh được, ồn hơn"], ["Đường nội khu", 74, "yên tĩnh, hợp để ở, giá mềm hơn"]];
const LK_R = {r: [10, 25], rn: 12}, SH_R = {r: [10, 40], rn: 6};
const RNOTE_LK = " Giá thuê: tin cho thuê ít ghi phân khu, dùng tin cả khu: liền kề 63–80 m² thuê nguyên căn 10–25 triệu/tháng (12 tin; bỏ tin thuê từng tầng, 1 phòng 5–6 triệu); căn góc lớn 30–50 triệu.";
const NO = (t,k,why) => ({a: null, k: k||"warn", t, kh: [80, why, "0 tin có giá"], note: why});

PR.ggcl = {
 kinds: ["lo"],
 updated: "31/12/2026",
 short: "VGG",
 devWord: "của Vinhomes",
 twWord: "phân khu",
 handed: true,
 handover: "đang bàn giao theo phân khu từ 2025",
 handoverShort: "thấp tầng bàn giao theo đợt từ 2025",
 handoverNote: "Thấp tầng bàn giao theo đợt từ 2025 (trang môi giới); đã có cư dân, tin cho thuê. Hỏi CĐT tình trạng sổ của từng căn.",
 priceDate: "12/2026",
 priceLbl: "tin rao Batdongsan 12/2026",
 payNames: {cn: "giá rao"},
 baseKey: "cn",
 cashKey: "cn",
 resale: "Giá rao gồm tin bán hàng CĐT và tin chuyển nhượng cắt lỗ. Mua lại căn chưa có sổ là nhận chuyển nhượng HĐMB, phải có CĐT xác nhận; hỏi xem HĐMB gốc và số tiền bên bán đã đóng.",
 buyWord: "Mua",
 priceWord: "giá rao",
 altTxt: "liền kề Cát Tường thay cho Tinh Hoa, hoặc căn hộ Masteri Grand Avenue cùng khu",
 pay,
 fin: {loan: 0.7, years: 25, rates: [8.5, 10, 13], zeroTxt: "hỗ trợ lãi của CĐT chỉ áp dụng khi mua trực tiếp CĐT", note: "Nhà đất Global Gate: ngân hàng có thể cho vay tới khoảng 70% giá trị; căn chưa có sổ thì thế chấp HĐMB."},
 nearbyArea: "thấp tầng Vinhomes quanh Hà Nội",
 nearby: [
  {n: "Thấp tầng Vinhomes Ocean Park 1", at: "Gia Lâm, Hà Nội", km: 20, st: "Đã bàn giao, có sổ", m: [150, 400], p2: null, r2: null, tip: "Khu đã đông dân, đủ tiện ích."},
  {n: "Thấp tầng Vinhomes Wonder City", at: "Đan Phượng, Hà Nội", km: 30, st: "Đang bàn giao từ 3/2026", m: [130, 230], p2: null, r2: null, tip: "Khu mới phía Tây, giá thấp hơn."}
 ],
 nearbyNote: "Giá là giá rao trên Batdongsan (12/2026), đơn giá theo m² đất.",
 nbRead: "Đơn giá rao liền kề Global Gate khoảng 220–300 tr/m² đất (Batdongsan 12/2026), cao hơn Wonder City, ngang phần mềm của OP1.",
 zone: "Thấp tầng Global Gate gồm 3 phân khu: Tinh Hoa (Thiên Nga, Hoàng Gia; biệt thự, liền kề quanh hồ, đắt nhất), Thịnh Vượng (Ngôi Sao, Thời Đại), Cát Tường (Viễn Đông, Nhật Nguyệt, Ánh Dương; liền kề, shophouse, gần Vincom). Đang bàn giao theo đợt",
 pm: [220, 300],
 pmCmp: [220, 300],
 pmNote: "đơn giá rao liền kề Global Gate khoảng 220–300 triệu/m² đất (Batdongsan 12/2026), tùy phân khu, mặt đường",
 pmTxt: "khoảng 220–300 tr/m² đất",
 giaMets: [["Liền kề Tinh Hoa (rao)", "khoảng 17,3–23,9 tỷ"], ["Liền kề Cát Tường (rao)", "khoảng 13,9–19 tỷ"], ["Song lập (rao)", "khoảng 29–55 tỷ"], ["Tin ghi cắt lỗ, giảm giá", "khoảng 1/5 tin liền kề"]],
 rentNote: "Batdongsan 12/2026",
 towers: {
  TH: {name: "Phân khu Tinh Hoa", alias: ["thien nga", "hoang gia"], lo: true, per: 0, short: "Thiên Nga, Hoàng Gia, quanh hồ, đắt nhất",
   info: "Gồm Thiên Nga (TN) và Hoàng Gia (HG): biệt thự đơn lập, song lập, tứ lập, liền kề, cạnh hồ và công viên Xứ Sở Thần Tiên. Giá cao nhất khu. Tin rao 12/2026: khoảng 75 tin ghi rõ Tinh Hoa, khoảng 1/5 tin liền kề ghi cắt lỗ.",
   nice2: "liền kề, tứ lập sát hồ, công viên Thiên Nga",
   units: {
    "Liền kề": U([63, 85], [17.3, 23.9], Object.assign({k: "ok", cut: 12, note: "58 tin ghi Tinh Hoa, Thiên Nga, Hoàng Gia (đọc 31/12/2026, đủ tin liền kề của khu): 63–85 m² phần lớn khoảng 17,3–23,9 tỷ (251–300 tr/m²), căn lớn hoặc vị trí đẹp rao tới 31,8 tỷ; 12 tin cắt lỗ trong 30 ngày gần nhất (đã bỏ tin trùng)." + RNOTE_LK + " Tin Thiên Nga riêng: 15–25 triệu."}, LK_R)),
    "Tứ lập": U([127, 127.5], [39, 40], {k: "warn", cut: 2, note: "6 tin tứ lập 127–128 m²: khoảng 39–40 tỷ; 2 tin ghi cắt lỗ (31/12). Chưa có tin cho thuê."}),
    "Song lập": U([150, 165], [42, 55], {k: "warn", cut: 2, note: "8 tin song lập: khoảng 42–55 tỷ; 2 tin ghi cắt lỗ: Thiên Nga 143 m² 45 tỷ ghi lỗ 20 tỷ, 145 m² 55 tỷ. Tin cho thuê song lập cả khu 19–80 triệu (3 tin, căn góc kinh doanh), chưa đủ để dùng."}),
    "Đơn lập": NO("Đơn lập", "warn", "Đơn lập Tinh Hoa rất ít tin có giá (1 tin 115 tỷ, các tin khác giá thỏa thuận); liên hệ Nguyễn Tâm để được báo giá thật."),
    "Shophouse": U([75, 85], [25, 33], {k: "warn", note: "Chỉ 2 tin shophouse ghi Tinh Hoa: 25–33 tỷ (75–85 m²). Ít tin, cần so thêm. Giá thuê shophouse cả khu 10–40 triệu/tháng (6 tin)."})
   },
   faces},
  TV: {name: "Phân khu Thịnh Vượng", alias: ["ngoi sao", "thoi dai"], lo: true, per: 0, short: "Ngôi Sao, Thời Đại, liền kề giá vừa",
   info: "Gồm Ngôi Sao (NS) và Thời Đại (TĐ): chủ yếu liền kề, ít song lập, đơn lập ven hồ; có Masteri Grand Avenue và The Continental trong phân khu. Tin rao 12/2026: khoảng 30 tin ghi rõ Thịnh Vượng, gần 30% ghi cắt lỗ.",
   nice2: "liền kề đối diện chung cư hoặc mặt đường lớn",
   units: {
    "Liền kề": U([63, 85], [15, 21], Object.assign({k: "ok", cut: 8, note: "28 tin ghi rõ Thịnh Vượng (đọc 31/12/2026): 63–85 m² phần lớn khoảng 15–21 tỷ (240–267 tr/m²), 8 tin cắt lỗ trong 30 ngày gần nhất." + RNOTE_LK + " Tin Thịnh Vượng riêng: 1 tin thuê tầng 1 TP1 15 triệu."}, LK_R)),
    "Shophouse": U([93, 108], [12.8, 12.8], {k: "warn", cut: 0, note: "Tin duy nhất ghi Thịnh Vượng (108 m² 12,8 tỷ, cắt lỗ) đã gỡ, giữ giá cũ để tham khảo. Ít tin. Có 1 tin cho thuê shophouse Thời Đại đối diện chung cư 93 m² 15 triệu/tháng."}),
    "Song lập": NO("Song lập", "warn", "Chưa có tin song lập ghi rõ Thịnh Vượng có giá; liên hệ Nguyễn Tâm để được báo giá thật."),
    "Đơn lập": NO("Đơn lập", "warn", "Đơn lập Thịnh Vượng rất ít (khoảng 4 căn ven hồ), chưa có tin có giá; liên hệ Nguyễn Tâm để được báo giá thật.")
   },
   faces},
  CT: {name: "Phân khu Cát Tường", alias: ["vien dong", "nhat nguyet", "anh duong"], lo: true, per: 0, short: "Viễn Đông, Nhật Nguyệt, Ánh Dương, gần Vincom, giá mềm nhất",
   info: "Gồm Viễn Đông (VĐ), Nhật Nguyệt (NN), Ánh Dương (AD): chủ yếu liền kề, shophouse; khu mở, có Vincom và trường học theo quy hoạch, đối diện Trung tâm Triển lãm. Tin rao 12/2026: khoảng 47 tin ghi rõ Cát Tường.",
   nice2: "liền kề, shophouse gần Vincom hoặc mặt trục đối diện Trung tâm Triển lãm",
   units: {
    "Liền kề": U([62.5, 80], [13.9, 19], Object.assign({k: "ok", cut: 6, note: "41 tin ghi rõ Cát Tường (đọc 31/12/2026): 62,5–80 m² phần lớn khoảng 13,9–19 tỷ (222–266 tr/m²), thấp nhất 62,5 m² 12,5 tỷ (tin mới 31/12), căn lớn tới 28 tỷ; 6 tin cắt lỗ trong 30 ngày gần nhất." + RNOTE_LK + " Tin Cát Tường riêng: 1 tin Viễn Đông 135 m² làm văn phòng 50 triệu."}, LK_R)),
    "Shophouse": U([85, 156], [14.4, 30], Object.assign({k: "warn", cut: 1, note: "Tin shophouse hầu hết không ghi phân khu: dùng tin cả khu, 39 tin 85–156 m² khoảng 14,4–30 tỷ, 3 tin cắt lỗ. Tin ghi rõ Cát Tường chỉ 2 tin (141–240 m², khoảng 40 tỷ). Giá thuê shophouse cả khu 10–40 triệu/tháng (6 tin)."}, SH_R)),
    "Song lập": U([125, 125], [30.2, 32], {k: "warn", note: "Chỉ 2 tin song lập ghi Cát Tường: 125 m² khoảng 30,2–32 tỷ. Ít tin. Chưa có tin cho thuê."})
   },
   faces}
 },
 facesNote: "Mặt nhà theo tin rao và mặt bằng phân khu; xem thực tế căn.",
 floors: {
  "Căn góc": [86, "hai mặt thoáng, giá cao hơn"],
  "Căn giữa dãy": [74, "giá mềm hơn, ít thoáng hơn"],
  "Gần hồ, công viên": [88, "view đẹp, giữ giá tốt"]
 },
 phap: [78, "Vinhomes là CĐT (cùng CTCP Trung tâm Hội chợ Triển lãm Việt Nam, công ty thuộc Vingroup); đang bàn giao theo đợt, hỏi tình trạng sổ từng căn. Mua trực tiếp CĐT hoặc nhận chuyển nhượng HĐMB có CĐT xác nhận.",
  [["Hình thức", "mua CĐT hoặc chuyển nhượng HĐMB"], ["Chủ đầu tư", "Vinhomes, Vingroup"]]],
 gate: "Pháp lý: căn mới bàn giao, có thể chưa có sổ; kiểm tra HĐMB, xác nhận của CĐT và khoản vay của bên bán",
 phapBadge: "Pháp lý: HĐMB, đang bàn giao",
 cdt: OC.cdt,
 xd: [74, "Bàn giao thô, hoàn thiện mặt ngoài; tự hoàn thiện bên trong. Xem thực tế, hỏi giấy phép sửa chữa.", [["Bàn giao", "thô, hoàn thiện mặt ngoài"]]],
 vitri: [75, "Cổ Loa, Đông Anh, phía Bắc sông Hồng, sát Trung tâm Triển lãm Việt Nam; tới Hồ Gươm 8,9 km, khoảng 28 phút lái xe (Google Maps 08/12/2026). Đi Hồ Tây qua cầu Nhật Tân, đi Nội Bài theo Võ Nguyên Giáp.",
  [["Tới Hồ Gươm", "8,9 km, khoảng 28 phút"], ["Kế bên", "Trung tâm Triển lãm Việt Nam"]]],
 center: {v: "Hồ Gươm khoảng 28 phút", s: "8,9 km theo Google Maps 08/12/2026; giờ cao điểm lâu hơn"},
 infra: [
  ["Cầu", "Cầu Tứ Liên nối Tây Hồ – Đông Anh", null, "build:2027", "đang thi công"],
  ["Cầu", "Cầu Nhật Tân, Võ Nguyên Giáp đi Nội Bài", null, "run", "đã vận hành"],
  ["Vành đai", "Vành đai 3 (ranh phía Đông Nam dự án)", null, "plan", "theo trang môi giới"],
  ["Trục chính", "Đường Trường Sa (Quốc lộ 5 kéo dài)", null, "run", "đã vận hành"],
  ["Triển lãm", "Trung tâm Triển lãm Việt Nam khoảng 90 ha", 0.5, "run", "khánh thành 19/8/2025"]
 ],
 ngoai: [64, "Đã vận hành: Trung tâm Triển lãm Việt Nam khoảng 90 ha (khánh thành 19/8/2025, nơi tổ chức Triển lãm thành tựu 80 năm Quốc khánh). Hồ trung tâm khoảng 22–32 ha và công viên Xứ Sở Thần Tiên khoảng 5,6 ha đã mở từ 30/4/2025 (trang tổng hợp 11/2026). Vincom Mega Mall khoảng 3 ha từng dự kiến khai trương 30/4/2026, tới 12/2026 chưa có công bố mở cửa. Theo quy hoạch, trang môi giới ghi: Vinschool, Brighton College, phòng khám đa khoa, khách sạn JW Marriott. "
  + "Chưa có: biển hồ tắm được, công viên nước như Ocean Park. Ngoài khu: 14 trường học địa phương trong bán kính 2 km (gần nhất Mầm non Thành Loa khoảng 160 m); di tích Cổ Loa; tới Hồ Tây qua cầu Nhật Tân.",
  [["Trung tâm Triển lãm Việt Nam", "khoảng 90 ha, khánh thành 8/2025"], ["Hồ trung tâm", "khoảng 22–32 ha (nguồn môi giới lệch nhau)"], ["Xứ Sở Thần Tiên", "khoảng 5,6 ha, mở 30/4/2025"], ["Vincom Mega Mall", "chưa có công bố mở cửa (12/2026)"], ["Biển hồ, công viên nước", "chưa có"]]],
 qh: [80, "Phía Bắc Hà Nội đang được đầu tư: Trung tâm Triển lãm đã vận hành, cầu Tứ Liên đang làm, Đông Anh lên quận. Rủi ro: tiện ích trong khu còn đang hoàn thiện theo phân khu."],
 noi: [78, "Tiện ích chung đại đô thị theo CĐT, đang hoàn thiện theo khu: hồ điều hòa, công viên Xứ Sở Thần Tiên, bể bơi, đường dạo ven hồ, trung tâm thương mại, trường học. Thấp tầng có tiểu khu biệt thự đóng ở Tinh Hoa."],
 cd: [70, "Cư dân thấp tầng: gia đình khá giả phía Bắc Hà Nội, người kinh doanh trên trục đối diện chung cư, Trung tâm Triển lãm; khu đang về dân."],
 lapnay: [58, "Bàn giao theo đợt từ 2025, đã có tin cho thuê liền kề, shophouse; phần lớn căn còn đang hoàn thiện."],
 laptl: [70, "Khi các tòa căn hộ (khoảng 11 tòa) bàn giao, Vincom, trường học mở, cư dân sẽ đông hơn nhiều; Trung tâm Triển lãm kéo khách tới khu."],
 cpshFee: null,
 cpsh: [60, "Thấp tầng: phí dịch vụ tính theo m² đất; chi phí lớn là tự hoàn thiện, bảo trì nhà."],
 cpshNote: "",
 gia: [48, "Thấp tầng 12/2026: liền kề Tinh Hoa khoảng 17,3–23,9 tỷ, Thịnh Vượng khoảng 15–21 tỷ, Cát Tường khoảng 13,9–19 tỷ (220–300 tr/m² đất); song lập khoảng 29–55 tỷ. Khoảng 1/5 tin liền kề ghi cắt lỗ; giá rao cả khu đã giảm khoảng 16,6% trong 12 tháng."],
 giaBig: "Song lập, đơn lập: ít người đủ tiền mua, bán lâu.",
 tk: [46, "Khoảng 4.147 căn thấp tầng, khoảng 280 tin rao bán lại cùng lúc, nhiều tin cắt lỗ: bán lại ngắn hạn khó."],
 who: {
  small: "Người mua liền kề, shophouse: gia đình phía Bắc Hà Nội muốn nhà đất, người kinh doanh trên trục đối diện chung cư, Trung tâm Triển lãm.",
  mid: "Người mua song lập, tứ lập: gia đình khá giả, nhiều thế hệ.",
  big: "Người mua đơn lập: chủ doanh nghiệp, gia đình tài chính rất mạnh. Tệp rất hẹp."
 },
 whoLive: {
  small: "Người mua liền kề: gia đình muốn nhà đất phía Bắc sông Hồng, gần Hồ Tây.",
  mid: "Người mua song lập, tứ lập: gia đình khá giả, nhiều thế hệ.",
  big: "Người mua đơn lập: chủ doanh nghiệp, gia đình tài chính rất mạnh. Tệp rất hẹp."
 },
 khanTxt: [42, "Khoảng 4.147 căn thấp tầng, 280 tin rao bán lại, CĐT vẫn có hàng: nguồn cung cùng loại nhiều."],
 bigHold: [3, "Nhà đất gần trung tâm (8,9 km) giữ giá tốt hơn khi khu đông dân; giá rao đang điều chỉnh."],
 nice2: "liền kề góc gần hồ, công viên hoặc trục kinh doanh",
 chuky: [62, "Thị trường 12/2026: lãi vay thả nổi khoảng 13–16%/năm; nhiều chủ cắt lỗ, giá rao đã giảm: người có tiền sẵn trả giá được."],
 vonNote: "Mua CĐT có thể có gói hỗ trợ lãi; mua lại thì tự vay ngân hàng, thường tới khoảng 70%.",
 tang: [64, "Nhìn 3–5 năm: gần trung tâm nhất trong các đại đô thị Vinhomes ven đô; cầu Tứ Liên, các tòa căn hộ và tiện ích hoàn thành sẽ đỡ giá. Rủi ro: giá vào đã cao, nguồn cung lớn.", [["Cầu Tứ Liên", "đang thi công"]]],
 rr: [74, "Đang bàn giao: rủi ro chính là giấy tờ HĐMB của bên bán, tiến độ cấp sổ, tiện ích chung hoàn thiện theo quy hoạch."],
 rrRate: OC.rrRate,
 giugia: [54, "Giá rao đã giảm khoảng 16,6% trong 12 tháng, nhiều tin cắt lỗ: chưa giữ giá; kỳ vọng khi khu đông dân."],
 buy: [
  ["ok", "Liền kề Cát Tường, Thịnh Vượng khoảng 13,9–21 tỷ: dòng nhiều tin, trả giá được (nhiều tin cắt lỗ)."],
  ["warn", "Liền kề Tinh Hoa khoảng 17,3–23,9 tỷ: đẹp nhất, gần hồ, nhưng đơn giá cao nhất khu."],
  ["warn", "Shophouse khoảng 14,4–30 tỷ: chỉ mua khi đã thấy khách thuê thật; tiền thuê 10–40 triệu/tháng."],
  ["warn", "Song lập, tứ lập khoảng 29–54 tỷ: vốn lớn, ít tin cho thuê; đơn lập rất ít tin có giá."]
 ],
 risk: [
  "Kiểm tra HĐMB, số tiền bên bán đã đóng CĐT, khoản vay đang có, xác nhận chuyển nhượng của CĐT; hỏi tiến độ cấp sổ.",
  {cash: "Trả thẳng: so giá CĐT sau chiết khấu với giá mua lại; chỉ trả phần lớn khi đã ký chuyển nhượng có CĐT xác nhận.", loan: "Mua lại không có hỗ trợ lãi của CĐT: bạn chịu lãi ngân hàng ngay."},
  "Giá rao lệch nhiều giữa các phân khu (Tinh Hoa đắt hơn Cát Tường khoảng 1/3): so ít nhất 3–5 căn cùng loại, cùng phân khu.",
  "Lợi suất thuê thấp (liền kề khoảng 1%/năm): không mua thấp tầng Global Gate để lấy dòng tiền."
 ],
 pick: "Để ở: liền kề gần hồ, công viên ở Tinh Hoa nếu đủ tiền, Cát Tường nếu cần giá mềm và gần Vincom, trường học. Kinh doanh: trục đối diện chung cư, Trung tâm Triển lãm, nhưng xem khách thuê thật trước.",
 src: [["Trang tổng hợp – tiện ích Vinhomes Global Gate (11/2026)","https://duanvinhomes.vn/tin-tuc/tien-ich-vinhomes-global-gate/"],
  ["Batdongsan – dự án Vinhomes Global Gate (xem 22/12/2026)", "https://batdongsan.com.vn/du-an-khu-do-thi-moi-dong-anh/vinhomes-global-gate-pj4826"],
  ["Batdongsan – bán biệt thự, liền kề Vinhomes Global Gate", "https://batdongsan.com.vn/ban-nha-biet-thu-lien-ke-vinhomes-global-gate"],
  ["Batdongsan – bán shophouse Vinhomes Global Gate", "https://batdongsan.com.vn/ban-shophouse-nha-pho-thuong-mai-vinhomes-global-gate"],
  ["Batdongsan – cho thuê biệt thự, liền kề Vinhomes Global Gate", "https://batdongsan.com.vn/cho-thue-nha-biet-thu-lien-ke-vinhomes-global-gate"],
  ["VCCI – Vingroup khánh thành Trung tâm Triển lãm (8/2025)", "https://www.vcci.com.vn/news/vingroup-khanh-thanh-trung-tam-trien-lam-lon-nhat-dong-nam-a"],
  ["Trang môi giới – giới thiệu Vinhomes Global Gate (6/2025)", "https://vinhomescoloadonganh.com.vn/gioi-thieu-vinhomes-global-gate"]
 ]
};
})();
