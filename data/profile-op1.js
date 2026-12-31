/* Hồ sơ riêng thấp tầng Vinhomes Ocean Park 1 (id "op1"), cập nhật 31/12/2026: chia theo phân khu Ngọc Trai, San Hô, Hải Âu, Sao Biển.
   Căn hộ chấm ở phiếu riêng op1c (profile-op1c.js, nạp trước file này).
   - Giá bán, giá thuê: tin rao Batdongsan (biệt thự, liền kề và shophouse Vinhomes Ocean Park; giá bán xem 31/12/2026, giá thuê xem 28/12/2026), đã bỏ tin shop chân đế tòa căn hộ và tin OP2, OP3;
     lấy khoảng giữa (bỏ 15% tin rẻ nhất, 15% tin đắt nhất). Phân khu lấy theo tên ghi trong tin; loại nhà theo tin, không ghi thì theo diện tích đất.
   - Diện tích là diện tích đất ghi trên tin.
   - Không tự ước giá thuê: phân khu, loại nhà nào không có tin cho thuê thì để trống.
   Giá là giá rao, không phải giá giao dịch. */
(function(){
const OC = window.DXT_PROFILE && window.DXT_PROFILE.op1c;
if(!OC) return;
const U = (a,cn,o) => Object.assign({a, g:{cn}}, o||{});
const pay = JSON.parse(JSON.stringify(OC.pay));
pay.perks = ["Không có ưu đãi CĐT: hỏi bên bán phần hoàn thiện, nội thất. Căn đang có khách: xem hợp đồng thuê"];
pay.foot = "Giá là giá rao bán lại (Batdongsan 12/2026), chưa phải giá giao dịch. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân, sau đó thả nổi; nhận nhà ngay.";
pay.src = "Tin rao bán lại biệt thự, liền kề, shophouse Vinhomes Ocean Park 1 trên Batdongsan 12/2026 (giá rao); lãi ưu đãi thị trường 12/2026 theo Dân Việt";
pay.selfTxt = "Bạn tự vay ngân hàng phần còn thiếu, ngân hàng giải ngân khi công chứng sang tên, thế chấp sổ đỏ. Bên bán đang vay thì phải tất toán trước.";
const faces = [["Mặt hồ, công viên", 88, "view đẹp, giữ giá tốt nhất"], ["Mặt đường lớn, trục kinh doanh", 80, "kinh doanh được, ồn hơn"], ["Đường nội khu", 74, "yên tĩnh, hợp để ở"]];

window.DXT_PROFILE.op1 = {
 kinds: ["lo"],
 updated: "31/12/2026",
 short: "OP1",
 twWord: "phân khu",
 handed: true,
 handover: "đã bàn giao từ 2020",
 handoverShort: "thấp tầng đã bàn giao, có sổ đỏ",
 priceDate: "12/2026",
 priceLbl: "tin rao bán lại Batdongsan 12/2026",
 payNames: {cn: "giá rao bán lại"},
 baseKey: "cn",
 cashKey: "cn",
 resale: OC.resale,
 buyWord: "Mua lại",
 priceWord: "giá rao bán lại",
 altTxt: "liền kề thay cho song lập, hoặc căn hộ Vinhomes OP1",
 pay,
 fin: {loan: 0.7, years: 25, rates: [8.5, 10, 13], zeroTxt: "không có lãi 0% của CĐT", note: "Mua lại nhà đất đã có sổ: ngân hàng có thể cho vay tới khoảng 70% giá định giá, thế chấp sổ đỏ; giá định giá có thể thấp hơn giá mua."},
 nearbyArea: "thấp tầng phía Đông Hà Nội",
 nearby: [
  {n: "Vinhomes Ocean Park 2", at: "Văn Giang, Hưng Yên", km: 5, st: "Đã bàn giao phần lớn", m: [110, 185], p2: null, r2: null, tip: "Thấp tầng mới hơn, cư dân còn thưa."},
  {n: "Vinhomes Ocean Park 3", at: "Văn Giang, Hưng Yên", km: 8, st: "Đã bàn giao một phần", m: [106, 130], p2: null, r2: null, tip: "Giá thấp hơn, khu mới."}
 ],
 nearbyNote: "Giá là giá rao trên Batdongsan (12/2026), đơn giá theo m² đất.",
 nbRead: "Đơn giá rao thấp tầng OP1 so với thấp tầng quanh khu (bình quân khoảng {avg} tr/m² đất): từ {lo} tới {hi}. Cao hơn OP2, OP3 vì khu đã đông dân, đủ tiện ích.",
 zone: "Thấp tầng OP1 gồm các phân khu Ngọc Trai, San Hô, Hải Âu, Sao Biển (liền kề, song lập, đơn lập, shophouse), đã bàn giao, có sổ đỏ. CĐT đã bán hết, chỉ còn mua lại",
 pm: [150, 400],
 pmCmp: [150, 400],
 pmNote: "đơn giá rao thấp tầng OP1 khoảng 150–400 triệu/m² đất (Batdongsan 12/2026), tùy phân khu, loại nhà",
 pmTxt: "khoảng 150–400 tr/m² đất",
 giaMets: [["Liền kề OP1 (rao)", "khoảng 15–22 tỷ"], ["Song lập OP1 (rao)", "khoảng 23–47 tỷ"], ["Đơn lập OP1 (rao)", "khoảng 62–120 tỷ"], ["Liền kề OP2 (rao)", "khoảng 110–185 tr/m² đất"]],
 rentNote: "Batdongsan 12/2026",
 towers: {
  NT: {name: "Phân khu Ngọc Trai", lo: true, per: 0, short: "quanh hồ Ngọc Trai, đắt nhất",
   info: "Quanh hồ Ngọc Trai, nhiều biệt thự đơn lập, song lập view hồ; giá cao nhất thấp tầng OP1. Tin rao 12/2026: khoảng 64 tin bán.",
   nice2: "song lập, đơn lập mặt hồ Ngọc Trai",
   units: {
    "Liền kề": U([70, 71], [18, 21], {k: "ok", note: "8 tin bán 18–21 tỷ (khoảng 71 m² đất). Tin cho thuê liền kề Ngọc Trai chỉ có 2 tin căn 100 m², chưa đủ để dùng."}),
    "Shophouse": U([70, 82], [19.5, 20], {k: "warn", note: "3 tin bán, căn 71 m² khoảng 19,5–20 tỷ, căn 90 m² 27,5 tỷ; chưa đủ tin cho thuê (dưới 3 tin, xem 28/12/2026)."}),
    "Song lập": U([142, 167], [30, 47], {k: "warn", r: [30, 45], rn: 7, note: "32 tin bán 30–47 tỷ; 7 tin cho thuê 30–45 triệu."}),
    "Đơn lập": U([288, 309], [62, 120], {k: "bad", cut: 0, r: [70, 75], rn: 5, note: "21 tin bán 62–120 tỷ; 5 tin cho thuê 70–75 triệu."})
   },
   faces},
  SH: {name: "Phân khu San Hô", lo: true, per: 0, short: "song lập nhiều, giá mềm hơn Ngọc Trai",
   info: "Chủ yếu song lập 135–150 m², giá mềm hơn Ngọc Trai. Tin rao 12/2026: khoảng 35 tin bán, chưa có tin cho thuê ghi rõ San Hô.",
   nice2: "song lập mặt hồ, góc",
   units: {
    "Liền kề": U([60, 60], [15, 15], {k: "warn", note: "Chỉ 1 tin bán 15 tỷ (60 m²). Ít tin, cần so thêm."}),
    "Shophouse": U([82.5, 135], [12.5, 23], {k: "warn", note: "3 tin bán 12,5–23 tỷ (82,5–135 m²). Ít tin."}),
    "Song lập": U([135, 150], [23, 36], {k: "ok", note: "23 tin bán 23–36 tỷ. Chưa có tin cho thuê song lập San Hô."}),
    "Đơn lập": U([285, 285], [90, 90], {cut: 1, k: "bad", note: "2 tin bán khoảng 90 tỷ. 1 tin 285 m² ghi cắt lỗ sâu, giá thỏa thuận. Ít tin."})
   },
   faces},
  HA: {name: "Phân khu Hải Âu", lo: true, per: 0, short: "phố đi bộ, chợ đêm, kinh doanh được",
   info: "Có phố đi bộ, chợ đêm Hải Âu, trục kinh doanh; có cả liền kề TMDV (giá thấp hơn, hỏi rõ thời hạn sở hữu). Tin rao 12/2026: khoảng 35 tin bán.",
   nice2: "liền kề, shophouse trục phố đi bộ Hải Âu",
   units: {
    "Liền kề": U([70, 100], [7, 21.6], {k: "ok", cut: 0, r: [20, 30], rn: 5, note: "6 tin bán 7–21,6 tỷ: căn TMDV từ 7 tỷ (hỏi rõ thời hạn sở hữu), nhà phố ở 19–22 tỷ; 5 tin cho thuê 20–30 triệu."}),
    "Shophouse": U([66, 105], [7.5, 19], {k: "warn", cut: 1, r: [13, 35], rn: 4, note: "9 tin bán 7,5–19 tỷ, 1 tin cắt lỗ (shop TMDV 82 m² rao 6,9 tỷ, giảm 600 triệu so với giá gốc); 4 tin cho thuê 13–35 triệu."}),
    "Song lập": U([150, 150], [22.5, 30], {k: "ok", r: [9, 32], rn: 3, note: "15 tin bán 22,5–30 tỷ. 3 tin cho thuê 9–32 triệu (căn hoàn thiện đẹp 28–32 triệu, 1 tin 9 triệu)."}),
    "Đơn lập": U([276, 373], [70, 95], {k: "bad", r: [50, 70], rn: 4, note: "4 tin bán 70–95 tỷ (có căn view hồ 24,5 ha); 4 tin cho thuê 50–70 triệu."})
   },
   faces},
  SB: {name: "Phân khu Sao Biển", lo: true, per: 0, short: "liền kề, song lập, giá vừa",
   info: "Nhiều liền kề, song lập giá vừa. Tin rao 12/2026: khoảng 40 tin bán, 15 tin cho thuê.",
   nice2: "liền kề, song lập góc, gần hồ",
   units: {
    "Liền kề": U([70, 112], [14.8, 21.9], {k: "ok", cut: 1, r: [12, 30], rn: 6, note: "22 tin bán 14,8–21,9 tỷ, 1 tin cắt lỗ; 6 tin cho thuê 12–30 triệu."}),
    "Shophouse": U([67.5, 67.5], [14, 15], {k: "warn", r: [15, 40], rn: 3, note: "3 tin bán 14–15 tỷ; 3 tin cho thuê 15–40 triệu."}),
    "Song lập": U([150, 150], [27, 34], {k: "ok", r: [15, 30], rn: 7, note: "15 tin bán 27–34 tỷ; 7 tin cho thuê 15–30 triệu."})
   },
   faces}
 },
 facesNote: "Mặt nhà theo tin rao và bản đồ khu; xem thực tế căn.",
 floors: {
  "Căn góc": [86, "hai mặt thoáng, giá cao hơn"],
  "Căn giữa dãy": [74, "giá mềm hơn, ít thoáng hơn"],
  "Gần hồ, công viên": [88, "view đẹp, giữ giá tốt"]
 },
 phap: [92, "Đã bàn giao, có sổ đỏ lâu dài (trừ liền kề TMDV có thời hạn: hỏi rõ); mua lại bằng công chứng sang tên.",
  [["Hình thức", "công chứng sang tên sổ đỏ"], ["Chủ đầu tư", "Vinhomes"]]],
 gate: "Pháp lý: nhà đất đã có sổ; kiểm tra sổ, thời hạn sở hữu (căn TMDV) và khoản vay của bên bán",
 phapBadge: "Pháp lý: sổ đỏ, mua lại",
 cdt: OC.cdt,
 xd: [74, "Thô hoặc hoàn thiện mặt ngoài theo chuẩn Vinhomes; phần lớn chủ đã tự hoàn thiện. Xem thực tế, hỏi giấy phép sửa chữa.", [["Bàn giao", "thô, hoàn thiện mặt ngoài"]]],
 vitri: OC.vitri,
 center: OC.center,
 infra: OC.infra,
 ngoai: OC.ngoai,
 qh: OC.qh,
 noi: [80, "Tiện ích chung đại đô thị: hồ Ngọc Trai, hồ trung tâm 24,5 ha, biển hồ nước mặn, phố đi bộ Hải Âu, công viên."],
 cd: [82, "Cư dân thấp tầng: gia đình khá giả, chủ doanh nghiệp, người kinh doanh trên trục Hải Âu, Sao Biển."],
 lapnay: [86, "Đã bàn giao từ 2020, nhiều căn đã ở thực hoặc kinh doanh."],
 laptl: [82, "Đã đông dân; trục kinh doanh Hải Âu, Sao Biển sôi động hơn khu nội bộ."],
 cpshFee: [8000, 12000],
 cpsh: [70, "Phí dịch vụ thấp tầng khoảng 8.000–12.000 đ/m² đất/tháng (mức thường gặp, hỏi ban quản lý); thêm hoàn thiện, sửa chữa."],
 cpshNote: "Phí dịch vụ theo mức thường gặp trong tin rao, hỏi ban quản lý.",
 gia: [64, "Thấp tầng bán lại 12/2026: liền kề khoảng 15–22 tỷ, song lập khoảng 23–47 tỷ, đơn lập khoảng 62–120 tỷ. Ngọc Trai đắt nhất; San Hô, Hải Âu, Sao Biển mềm hơn. Cao hơn OP2, OP3 vì đã đông dân."],
 giaBig: "Đơn lập: ít người đủ tiền mua, bán lâu.",
 tk: [64, "Đã đông dân nên có người mua lại, nhưng tổng tiền từ 15 tỷ trở lên: ít người đủ tiền mua, bán lâu hơn căn hộ. OP2, OP3 gần đó có nhiều hàng cùng loại."],
 who: {
  small: "Người mua lại liền kề, shophouse: gia đình muốn nhà đất có sổ, người kinh doanh trên trục Hải Âu, Sao Biển.",
  mid: "Người mua lại song lập: gia đình khá giả, nhiều thế hệ.",
  big: "Người mua lại đơn lập: chủ doanh nghiệp, gia đình tài chính rất mạnh. Tệp rất hẹp."
 },
 whoLive: {
  small: "Người mua lại liền kề: gia đình muốn nhà đất có sổ trong khu đông dân.",
  mid: "Người mua lại song lập: gia đình khá giả, nhiều thế hệ.",
  big: "Người mua lại đơn lập: chủ doanh nghiệp, gia đình tài chính rất mạnh. Tệp rất hẹp."
 },
 khanTxt: [55, "CĐT đã bán hết; nhưng OP2, OP3 cách vài km có hàng nghìn căn thấp tầng cùng loại."],
 bigHold: [4, "Nhà đất có sổ trong khu đông dân giữ giá tốt hơn căn hộ khi thị trường chững."],
 nice2: "căn góc, gần hồ hoặc trục kinh doanh",
 chuky: [64, "Thị trường 12/2026: lãi vay thả nổi khoảng 13–16%/năm; thấp tầng tổng tiền lớn nên ít người mua, có cửa trả giá."],
 vonNote: "Mua lại nhà đất: ngân hàng thường cho vay tới khoảng 70%, thế chấp sổ đỏ.",
 tang: [60, "Nhìn 3–5 năm: đã hình thành nên khó tăng mạnh; tăng theo hạ tầng phía Đông (cầu Ngọc Hồi, cầu Trần Hưng Đạo 2027). OP2, OP3 nhiều hàng cùng loại kìm giá.", [["Cầu Ngọc Hồi", "mục tiêu 7/2027"]]],
 rr: [86, "Đã bàn giao, có sổ: rủi ro chính là giấy tờ của bên bán, phần xây sửa sai phép, căn TMDV có thời hạn sở hữu."],
 rrRate: OC.rrRate,
 giugia: [72, "Nhà đất có sổ trong khu đông dân giữ giá ổn; khó tăng nhanh vì OP2, OP3 nhiều hàng."],
 buy: [
  ["ok", "Liền kề Sao Biển, Ngọc Trai khoảng 14,5–22 tỷ: dòng dễ mua bán nhất thấp tầng."],
  ["ok", "Song lập San Hô, Hải Âu, Sao Biển khoảng 22,5–36 tỷ: mềm hơn Ngọc Trai, hợp ở thực."],
  ["warn", "Shophouse: chỉ mua khi đã thấy khách thuê thật và tiền thuê."],
  ["bad", "Đơn lập 62–120 tỷ: vốn rất lớn, ít người mua lại, lợi suất thuê rất thấp."]
 ],
 risk: [
  "Kiểm tra sổ đỏ, thời hạn sở hữu (liền kề TMDV có thời hạn), phần xây sửa có phép không.",
  {cash: "Trả thẳng: chỉ thanh toán phần lớn khi công chứng sang tên.", loan: "Không có lãi 0% của CĐT: bạn chịu lãi ngân hàng ngay; giá định giá có thể thấp hơn giá mua."},
  "Giá rao lệch nhiều giữa các phân khu: so ít nhất 3–5 căn cùng loại, cùng phân khu.",
  "Lợi suất thuê thấp (khoảng 1–2%/năm): không mua thấp tầng để lấy dòng tiền."
 ],
 pick: "Để ở: liền kề hoặc song lập góc, gần hồ ở Sao Biển, San Hô. Kinh doanh: trục phố đi bộ Hải Âu. Ngọc Trai đẹp nhưng giá cao nhất.",
 src: [
  ["Batdongsan – bán biệt thự, liền kề Vinhomes Ocean Park (xem 31/12/2026)", "https://batdongsan.com.vn/ban-nha-biet-thu-lien-ke-vinhomes-ocean-park-gia-lam"],
  ["Batdongsan – bán shophouse Vinhomes Ocean Park", "https://batdongsan.com.vn/ban-shophouse-nha-pho-thuong-mai-vinhomes-ocean-park-gia-lam"],
  ["Batdongsan – cho thuê biệt thự, liền kề Vinhomes Ocean Park", "https://batdongsan.com.vn/cho-thue-nha-biet-thu-lien-ke-vinhomes-ocean-park-gia-lam"],
  ["Batdongsan – cho thuê shophouse Vinhomes Ocean Park", "https://batdongsan.com.vn/cho-thue-shophouse-nha-pho-thuong-mai-vinhomes-ocean-park-gia-lam"]
 ]
};
})();
