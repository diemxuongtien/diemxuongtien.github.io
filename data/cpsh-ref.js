/* Phí quản lý vận hành: dự án nào chưa có biểu phí chính thức thì ghi "Chưa công bố", kèm phí tham khảo các dự án trong cùng khu đô thị.
   Cập nhật 21/12/2026. Nạp SAU mọi file profile-*.js.
   Nguồn bảng phí Ocean Park 1, 2, 3: trang tổng hợp phí dịch vụ Vinhomes Ocean Park (nhavin.vn, khoảng 10/2025), chưa VAT, CĐT có thể đổi theo thời điểm.
   Các khu khác: mức theo trang môi giới đã có trong dữ liệu (chưa phải biểu phí chính thức).
   Không tự ước phí cho dự án chưa công bố. */
(function(){
const D = window.DXT_DATA, PR = window.DXT_PROFILE || {};
if(!D||!D.projects) return;
const SRC_OP = "trang tổng hợp phí Ocean Park, khoảng 10/2025, chưa VAT";
const ASK = "Liên hệ Nguyễn Tâm để được báo biểu phí đang áp dụng hoặc khi CĐT công bố.";

/* phí tham khảo trong từng khu đô thị */
const REF = {
 op1: {name: "Vinhomes Ocean Park 1", src: SRC_OP, rows: [
  ["The Sapphire 1, 2 và The Pavilion P2, P4", "niêm yết 13.000, thực đóng 8.000 đ/m²/tháng (hỗ trợ 5 năm đầu)"],
  ["The Pavilion P1, P3", "13.000 – 17.000 đ/m²/tháng"],
  ["The Zenpark", "niêm yết 18.000, thực đóng 16.000 đ/m²/tháng"],
  ["The Zurich", "16.000 đ/m²/tháng"],
  ["The Beverly, The London, The Paris", "20.000 đ/m²/tháng"],
  ["Masteri Waterfront", "22.700 (Miami) – 23.200 (Hawaii) đ/m²/tháng trong tòa cộng 4.700 ngoài tòa"],
  ["The Senique", "23.000 đ/m²/tháng trong tòa (miễn 2 năm) cộng 4.700 ngoài tòa"],
  ["Biệt thự Ngọc Trai", "16.000 đ/m² đất/tháng"],
  ["Biệt thự Sao Biển, San Hô, Hải Âu, Hải Đăng, Biển Hồ", "14.000 đ/m² đất/tháng"]]},
 op2: {name: "Vinhomes Ocean Park 2", src: SRC_OP, rows: [
  ["Thấp tầng phân khu đóng Ngọc Trai, Đảo Dừa", "16.000 đ/m² đất/tháng"],
  ["Thấp tầng phân khu mở (Cọ Xanh, Hải Âu, Kinh Đô, Sao Biển, Chà Là, San Hô, Center Point)", "14.000 đ/m² đất/tháng"],
  ["Khu K-Town (thương mại)", "30.000 đ/m²/tháng"],
  ["Căn hộ trong khu", "chưa có biểu phí công bố; gần nhất là Masteri Waterfront (Ocean Park 1) 22.700–23.200 cộng 4.700 ngoài tòa"]]},
 op3: {name: "Vinhomes Ocean Park 3", src: SRC_OP, rows: [
  ["Thấp tầng phân khu đóng Vịnh Xanh, Đảo Ngọc", "16.000 đ/m² đất/tháng"],
  ["Thấp tầng phân khu mở (Thời Đại, Phố Biển, Vịnh Tây, Vịnh Thiên Đường, Ánh Dương, Hải Đăng)", "14.000 đ/m² đất/tháng"],
  ["Khu Venice (thương mại)", "30.000 đ/m²/tháng"]]},
 smc: {name: "Vinhomes Smart City", src: "trang cư dân Smart City Tây Mỗ, bảng T11/2026, đã gồm VAT, chưa phải biểu phí chính thức", rows: [
  ["The Sapphire, The Miami GS1–GS3", "khoảng 8.800 đ/m²/tháng khi còn hỗ trợ, 14.300 khi hết 5 năm hỗ trợ"],
  ["The Miami GS5, GS6", "khoảng 14.300 đ/m²/tháng"],
  ["The Sakura", "khoảng 17.600 đ/m²/tháng, đang miễn phí tới 2027–2029 tùy tòa"],
  ["The Tonkin", "khoảng 17.600 (TK1) – 19.250 (TK2) đ/m²/tháng"],
  ["The Canopy", "khoảng 17.600 đ/m²/tháng, miễn phí 2 năm từ bàn giao"],
  ["Masteri West Heights", "khoảng 25.520 đ/m²/tháng, miễn phí tới 9/2026 – 9/2027 tùy tòa"],
  ["Lumière Evergreen", "khoảng 25.520 đ/m²/tháng, miễn phí 3 năm đầu"],
  ["Imperia Smart City", "khoảng 17.600 đ/m²/tháng, miễn phí tới 2027–2029 tùy tòa"],
  ["The Sola Park, The Victoria", "khoảng 17.600 đ/m²/tháng, miễn phí 2 năm từ bàn giao"]]},
 vgp: {name: "Vinhomes Grand Park", src: "trang môi giới, chưa phải biểu phí chính thức, chưa VAT", rows: [
  ["Tòa Sapphire", "khoảng 8.000 đ/m²/tháng"], ["The Beverly, Masteri Centre Point", "khoảng 15.000–20.000 đ/m²/tháng"]]},
 gg: {name: "Vinhomes Global Gate (Cổ Loa)", src: "trang môi giới, chưa phải biểu phí chính thức, chưa VAT", rows: [
  ["Masteri Grand Avenue", "khoảng 20.000 đ/m²/tháng"]]},
 vgpd: {name: "Vinhomes Green Paradise", none: "Khu đô thị mới, chưa có dự án nào đang vận hành để tham khảo phí."},
 hlx: {name: "Vinhomes Hạ Long Xanh", none: "Khu đô thị mới, chưa có dự án nào đang vận hành để tham khảo phí."},
 oly: {name: "Vinhomes Global Centre", none: "Khu đô thị chưa mở bán, chưa có phí để tham khảo."},
 vwc: {name: "Vinhomes Wonder City", none: "Khu đô thị mới, chưa có dự án nào đang vận hành để tham khảo phí."},
 vri: {name: "Vinhomes Royal Island", src: "trang Vinhomes Market của Vinhomes, chưa VAT", rows: [["Thấp tầng Royal Island", "16.000 đ/m²/tháng với chủ nhà, 30.000 đ/m²/tháng với khách thuê shophouse"]]},
 tgc: {name: "The Global City", none: "Trong khu mới có tòa căn hộ đầu tiên nhận nhà, chưa có biểu phí để tham khảo."}
};
/* dự án nào thuộc khu nào */
const GRP = {op1:"op1", op1c:"op1", mwf:"op1", mls:"op1", sen:"op1", lop:"op1", op2:"op2", lsb:"op2", mgc:"op2", mtq:"op2", loc:"op2", ioc:"op2", op3:"op3", mel:"op3", cto:"op3",
 smc:"smc", mwh:"smc", lev:"smc", isc:"smc", isp:"smc", vic:"smc", vgp:"vgp", mcp:"vgp", lbv:"vgp", ggcl:"gg", mga:"gg", lph:"gg", lep:"gg", tcn:"gg", cos:"gg", vwc:"vwc", msq:"vwc", vgpd:"vgpd", igp:"vgpd", hlx:"hlx", srb:"hlx", oly:"oly", olc:"oly", vri:"vri", iri:"vri", smcl:"smc", tgc:"tgc", mpp:"tgc", lmt:"tgc", mgv:"tgc", mcc:"tgc", ct2:"tgc"};
const refTxt = id => { const g = REF[GRP[id]]; if(!g) return "";
  if(g.none) return ` ${g.none}`;
  const rows = g.rows.filter(([n]) => !(D.projects.find(p=>p.id===id)||{name:"-"}).name.startsWith(n));
  return ` Phí tham khảo các dự án trong khu đô thị ${g.name} (${g.src}): ${rows.map(([n,v])=>`${n} ${v}`).join("; ")}.`; };

/* phần đầu câu là phí ước (không phải biểu phí công bố): thay bằng "Chưa công bố" */
const EST = [
 [/^Phí quản lý khoảng [\d.–]+ đ\/m², mức thường gặp ở dự án Masterise \(trang môi giới\), chưa có biểu phí riêng \(chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức\)\./, "Phí quản lý: chưa công bố biểu phí chính thức."],
 [/^Phí quản lý khoảng [\d.–]+ đ\/m², chưa có biểu phí công bố(; tham chiếu các tòa Vinhomes cùng thời ở Hà Nội)? \(chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức\)\./, "Phí quản lý: chưa công bố biểu phí chính thức."],
 [/^Phí quản lý khoảng [\d.–]+ đ\/m², theo mức [^(]+ cùng khu \(chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức\)\./, "Phí quản lý: chưa công bố biểu phí chính thức."],
 [/^Thấp tầng: phí quản lý tính theo m² đất \(tham khảo Green Bay khoảng 12\.000 đ\/m² đất\),/, "Thấp tầng: phí quản lý tính theo m² đất, chưa công bố biểu phí riêng cho dự án này;"]
];
const LOWREAL = {
 op2: "Thấp tầng: phí quản lý tính theo m² đất, khoảng 14.000 đ/m² đất/tháng ở phân khu mở, 16.000 ở phân khu đóng Ngọc Trai, Đảo Dừa (" + SRC_OP + "); chi phí lớn là tự bảo trì, sửa chữa nhà.",
 op3: "Thấp tầng: phí quản lý tính theo m² đất, khoảng 14.000 đ/m² đất/tháng ở phân khu mở, 16.000 ở phân khu đóng Vịnh Xanh, Đảo Ngọc (" + SRC_OP + "); chi phí lớn là tự bảo trì, sửa chữa nhà."
};
for(const p of D.projects){
  const c = p.q15 && p.q15.cpsh; if(!c || PR[p.id]) continue;
  let t = c[1], hit = false;
  if(LOWREAL[p.id]) { t = t.replace(/^Thấp tầng: phí quản lý tính theo m² đất \(tham khảo Green Bay khoảng 12\.000 đ\/m² đất\), chi phí lớn là tự bảo trì, sửa chữa nhà\./, LOWREAL[p.id]); }
  else for(const [re, rp] of EST) if(re.test(t)) { t = t.replace(re, rp); hit = true; break; }
  if(hit) t += " " + ASK;
  if(!LOWREAL[p.id]) t += refTxt(p.id);
  p.q15 = Object.assign({}, p.q15, {cpsh: [c[0], t].concat(c.slice(2))});
}

/* hồ sơ riêng */
const set = (id, o) => { if(PR[id]) Object.assign(PR[id], o); };
const near = id => { const g = REF[GRP[id]]; return g&&g.rows ? g.rows : null; };
set("msq", {cpshFee: null,
 cpshNote: "Phí quản lý: chưa công bố biểu phí chính thức (dự án chưa bàn giao). Được hỗ trợ 24 tháng phí quản lý đầu theo chính sách bán hàng; kinh phí bảo trì 2% nộp khi nhận nhà. " + ASK + refTxt("msq")});
set("cxl", {cpshFee: null,
 cpshNote: "Phí quản lý: chưa công bố biểu phí chính thức (dự án chưa bàn giao); kinh phí bảo trì 2% nộp khi nhận nhà. " + ASK + " Dự án không nằm trong khu đô thị có dự án khác để tham khảo phí."});
set("mls", {cpshFee: null,
 cpsh: [62, "Phí quản lý: chưa công bố biểu phí chính thức (dự án chưa bàn giao). Dự án không phải Vinhomes trong Ocean Park thường đóng 2 lớp: phí trong tòa do đơn vị của CĐT vận hành, cộng phí khu đô thị ngoài tòa. Thêm gửi xe, bảo trì 2% khi nhận nhà, nội thất."],
 cpshNote: ASK});
for(const id of ["mga","lph","lep","tcn","cos"]) set(id, {cpshFee: null,
 cpshNote: "Phí quản lý: CĐT chưa công bố biểu phí chính thức (dự án chưa bàn giao). " + ASK + refTxt(id)});
set("ggcl", {cpshFee: null,
 cpshNote: "Phí quản lý thấp tầng: chưa thấy biểu phí chính thức. " + ASK + refTxt("ggcl")});
set("vwc", {cpshFee: null,
 cpshNote: "Phí quản lý thấp tầng: chưa công bố biểu phí chính thức. " + ASK + " Wonder City chưa có dự án nào vận hành đủ lâu để tham khảo phí."});
for(const id of ["vgpd","igp","hlx","srb","oly","olc"]) set(id, {cpshFee: null, cpshNote: ASK + refTxt(id)});
set("lop", {cpshFee: null,
 cpshNote: "Phí quản lý: chưa công bố biểu phí chính thức (dự án chưa bàn giao). Trang phân phối ghi vận hành bởi Masterise Property Management, miễn phí quản lý 36 tháng đầu theo chính sách bán hàng (đi theo HĐMB). " + ASK + refTxt("lop")});
set("mwf", {cpshFee: [27400, 27900],
 cpsh: [60, "Phí 2 lớp: trong tòa do Masterise Property Management vận hành, khoảng 22.700 đ/m²/tháng (Miami) – 23.200 (Hawaii), cộng phí khu đô thị Ocean Park ngoài tòa 4.700 (chưa VAT). Đắt hơn căn Vinhomes cùng khu (Sapphire thực đóng 8.000, Zurich 16.000). Thêm gửi xe, bảo trì, nội thất nếu mua căn trống."],
 cpshNote: "Mức phí theo " + SRC_OP + "; hỏi ban quản lý tòa để biết mức đang thu."});
set("op1c", {cpshFee: [8000, 20000],
 cpsh: [72, "Phí quản lý Vinhomes theo phân khu: Sapphire và Pavilion P2, P4 thực đóng 8.000 đ/m²/tháng (hỗ trợ 5 năm đầu), Zenpark 16.000, Zurich 16.000, Beverly, London, Paris 20.000 (chưa VAT); thêm gửi xe, nội thất, sửa chữa."],
 cpshNote: "Mức phí theo " + SRC_OP + "; hỏi ban quản lý từng tòa."});
const op1c = PR.op1c;
if(op1c&&op1c.towers){
  const F = {S1:[8000,8000], S2:[8000,8000], ZP:[16000,16000], PV:[8000,17000], ZR:[16000,16000], BE:[20000,20000], LD:[20000,20000], PR:[20000,20000]};
  for(const [k,f] of Object.entries(F)) if(op1c.towers[k]) op1c.towers[k].cpshFee = f;
}
set("op1", {cpshFee: [14000, 16000],
 cpsh: [70, "Phí dịch vụ thấp tầng tính theo m² đất: biệt thự Ngọc Trai 16.000 đ/m² đất/tháng (gồm bể bơi bốn mùa, sân thể thao, BBQ), các khu Sao Biển, San Hô, Hải Âu 14.000 (chưa VAT); thêm hoàn thiện, sửa chữa."],
 cpshNote: "Mức phí theo " + SRC_OP + "; liền kề, shophouse chưa có dòng giá riêng, hỏi ban quản lý."});
const op1 = PR.op1;
if(op1&&op1.towers){
  for(const [k,f] of Object.entries({NT:[16000,16000], SH:[14000,14000], HA:[14000,14000], SB:[14000,14000]})) if(op1.towers[k]) op1.towers[k].cpshFee = f;
}
/* Ocean Park 2, 3: thấp tầng theo phân khu đóng / mở; căn hộ chưa có biểu phí */
for(const [id, closed, txt] of [["op2",["NT","DD"],"Ngọc Trai, Đảo Dừa"],["op3",["VX","DN"],"Vịnh Xanh, Đảo Ngọc"]]){
  set(id, {cpshFee: [14000, 16000], cpsh: [68, `Phí dịch vụ thấp tầng tính theo m² đất: phân khu mở 14.000 đ/m² đất/tháng, phân khu đóng ${txt} 16.000 (chưa VAT); thêm hoàn thiện, bảo trì, sửa chữa nhà.`],
   cpshNote: "Mức phí theo " + SRC_OP + ", khớp trang Vinhomes Market của Vinhomes; hỏi ban quản lý mức đang thu."});
  if(PR[id]&&PR[id].towers) for(const [k,t] of Object.entries(PR[id].towers)) if(k!=="FUL") t.cpshFee = closed.includes(k) ? [16000,16000] : [14000,14000];
}
if(PR.op3&&PR.op3.towers&&PR.op3.towers.FUL&&PR.op3.towers.FUL.ov) Object.assign(PR.op3.towers.FUL.ov, {cpshFee: null, cpsh: [58, "The Fullton do CapitaLand vận hành riêng: chưa công bố biểu phí."], cpshNote: ASK});
for(const id of ["lsb","mtq","mgc","loc","ioc","mel","cto"]) set(id, {cpshFee: null, cpshNote: "Phí quản lý: chưa công bố biểu phí chính thức. " + ASK + refTxt(id)});
/* Royal Island: phí theo trang Vinhomes Market */
set("vri", {cpshFee: [16000, 16000], cpsh: [66, "Phí dịch vụ thấp tầng 16.000 đ/m²/tháng với chủ nhà, 30.000 đ/m²/tháng với khách thuê shophouse (chưa VAT); thêm hoàn thiện, bảo trì, sửa chữa nhà."],
 cpshNote: "Mức phí theo trang Vinhomes Market của Vinhomes, có thể đổi theo thời điểm; hỏi ban quản lý mức đang thu."});
set("vtl", {cpsh: [62, "Một cư dân nhà song lập 130 m² đất kể phí dịch vụ 1,7 triệu/tháng, tức khoảng 13.000 đ/m² đất (Afamily 4/2024). Khách mua đợt đầu năm 2016 từng được tặng 10 năm phí quản lý: hỏi căn đó còn ưu đãi không. Chi phí lớn là bảo trì, sửa nhà."],
 cpshNote: "Mức của năm 2024, chưa phải biểu phí chính thức. " + ASK});
set("vmar", {cpsh: [62, "Chưa tìm được đơn giá phí quản lý riêng của Marina; tin cho thuê thường ghi giá đã gồm phí quản lý. Tham khảo thấp tầng Vinhomes khác ở Hải Phòng: Royal Island 16.000 đ/m²/tháng (trang Vinhomes), Imperia 11.500–13.500 đ/m²/tháng (trang môi giới). Chi phí lớn là bảo trì, sửa nhà."],
 cpshNote: ASK});
set("rvs", {cpsh: [62, "Trang môi giới (12/2026) ghi phí dịch vụ khoảng 14.000 đ/m² đất/tháng; bài cũ 2022 ghi 12.300. Chi phí lớn là bảo trì, sửa nhà."],
 cpshNote: "Chưa phải biểu phí chính thức. " + ASK});
set("imhp", {cpsh: [62, "Một trang môi giới ghi phí quản lý biệt thự 13.500, liền kề 12.500, shophouse 11.500 đ/m²/tháng; gửi ô tô 800.000, xe máy 120.000 đ/tháng. Thêm bảo trì, sửa nhà."],
 cpshNote: "Bài không ghi ngày, chưa phải biểu phí chính thức. " + ASK});
/* Smart City: mức phí theo trang cư dân (T11/2026), đã gồm VAT; riêng The Sapphire một nguồn khác ghi thực đóng 8.000–8.800 */
const SM = "Mức phí theo " + REF.smc.src + ". Trang Vinhomes Market 9/2024 ghi (cộng trong và ngoài nhà, có vẻ chưa VAT): Sapphire S1–S4, Miami GS1–GS3 13.000; GS5, GS6 18.000; Sakura SA2, SA3, SA5 16.000, SA1 18.500; Tonkin TK1 18.000, TK2 19.500 đ/m²/tháng. Các nguồn lệch nhau, liên hệ Nguyễn Tâm để được báo mức đang thu.";
const smF = (id, f, v, t) => set(id, {cpshFee: f, cpsh: [v, t + " Thêm gửi xe (ô tô khoảng 1,25 triệu/tháng theo nguồn 10/2024), nội thất, sửa chữa."], cpshNote: SM});
smF("smc", [8800, 19250], 72, "Phí quản lý theo phân khu, đã gồm VAT: Sapphire, Miami khoảng 8.800 khi còn hỗ trợ, 14.300 khi hết 5 năm; Sakura, Canopy 17.600 (đang có thời gian miễn phí); Tonkin 17.600–19.250 đ/m²/tháng.");
smF("mwh", [25520, 25520], 58, "Phí quản lý khoảng 25.520 đ/m²/tháng (Masterise Property Management), miễn phí tới 9/2026 – 9/2027 tùy tòa.");
smF("lev", [25520, 25520], 58, "Phí quản lý khoảng 25.520 đ/m²/tháng, miễn phí khoảng 3 năm đầu (một nguồn ghi 1 năm: hỏi HĐMB).");
smF("isc", [17600, 17600], 72, "Phí quản lý khoảng 17.600 đ/m²/tháng, nhưng còn miễn phí: I4, I5 tới 6/2027; I2, I3 tới 9/2028; I1 tới 6/2029.");
smF("isp", [17600, 17600], 72, "Phí quản lý khoảng 17.600 đ/m²/tháng, miễn phí khoảng 2 năm từ bàn giao (có tin rao ghi 24–36 tháng).");
smF("vic", [17600, 17600], 70, "Phí quản lý khoảng 17.600 đ/m²/tháng, miễn phí khoảng 2 năm từ bàn giao: dự kiến, dự án chưa bàn giao.");
if(PR.smc&&PR.smc.towers) for(const [k,f] of Object.entries({SP:[8800,14300], MI:[8800,14300], SK:[17600,17600], TK:[17600,19250], CP:[17600,17600]})) if(PR.smc.towers[k]) PR.smc.towers[k].cpshFee = f;
/* bảng phí tham khảo trong khu cho mọi hồ sơ thuộc khu có số liệu */
for(const id of Object.keys(PR)){ const r = near(id); if(r&&id!=="vri") PR[id].cpshNear = r; }
})();
