/* Hồ sơ riêng các dự án căn hộ trong Vinhomes Global Gate (Cổ Loa, Đông Anh), cập nhật 31/12/2026.
   Dự án: Masteri Grand Avenue (mga, Masterise, tòa S1 The Sunrise, S2 The Sunset), Lumière Prime Hills (lph, Masterise, tòa A1 Cityline, B1 Skyline),
   Lumière Essence Peak (lep, Masterise, tòa Peak 1, Peak 2, 45 tầng), The Continental – Imperia Signature (tcn, MIK Group, tòa Y4 Atlantic, Y5 Pacific),
   The Cosmopolitan (cos, MIK Group, tòa M1 Mayfair, M2 Monaco, M3 Madison). Danh sách theo trang môi giới (duanvinhomecoloa.com) và tên tòa ghi trong tin rao.
   - Giá: tin rao Batdongsan (xem 22/12/2026): trang bán căn hộ từng dự án và trang căn hộ Vinhomes Global Gate; dự án lấy theo tên dự án, tên tòa ghi trong tin
     (tin chỉ ghi "MIK Cổ Loa" không rõ tòa thì bỏ). Phần lớn là chuyển nhượng HĐMB, nhiều tin ghi cắt lỗ, tặng voucher, giảm vào HĐMB.
     Tin ít nên lấy cả khoảng (thấp nhất – cao nhất) của tin có giá, ghi số tin trong note.
   - Giá thuê: chưa dự án nào bàn giao, chưa có tin cho thuê thật: không ghi. rentNear: tin thuê thật Eurowindow River Park (Đông Hội, sát Global Gate, phân khúc thấp hơn).
   - Bàn giao: CĐT chưa công bố ngày chính thức; mốc dự kiến theo trang môi giới, báo: Masteri Grand Avenue 2027, Lumière Prime Hills 2028,
     Lumière Essence Peak quý 3/2028, The Cosmopolitan quý 1/2028, The Continental khoảng 2027 (nguồn cũ).
   Giá là giá rao, không phải giá giao dịch. */
(function(){
const D = window.DXT_DATA, DEEP = window.DXT_DEEP, PR = window.DXT_PROFILE;
if(!D||!D.projects||!PR||!PR.lop||!PR.ggcl) return;
const GG = PR.ggcl, LOP = PR.lop, P = D.projects;
const MGA = P.find(p=>p.id==="mga"), LOPP = P.find(p=>p.id==="lop");
const clone = o => JSON.parse(JSON.stringify(o));
const ASKT = "liên hệ Nguyễn Tâm để được báo giá thật";
const NO = (t, why) => ({a: null, k: "warn", t, kh: [84, why + "; " + ASKT + ".", "0 tin rao có giá 12/2026"], note: why + "."});
const RN = "Eurowindow River Park (Đông Hội, sát Global Gate, phân khúc thấp hơn, đã bàn giao)";
const rentNear = {
 "Studio": RN + " 1PN 46,6–50 m² khoảng 6 triệu/tháng (Batdongsan 22/12/2026)",
 "1BR": RN + " 1PN 46,6–50 m² khoảng 6 triệu/tháng (Batdongsan 22/12/2026)",
 "1BR+": RN + " 1PN 46,6–50 m² khoảng 6 triệu/tháng (Batdongsan 22/12/2026)",
 "2BR": RN + " 2PN 68–77 m² 6,3–8,5 triệu/tháng (6 tin, Batdongsan 28/12/2026)",
 "2BR+": RN + " 2PN 68–77 m² 6,3–8,5 triệu/tháng (6 tin, Batdongsan 28/12/2026)",
 "3BR": RN + " 3PN 82–98 m² 7–9,5 triệu/tháng (13 tin, Batdongsan 28/12/2026)",
 "3BR+": RN + " 3PN 82–98 m² 7–9,5 triệu/tháng (13 tin, Batdongsan 28/12/2026)",
 "4BR": RN + " 3PN 82–98 m² 7–9,5 triệu/tháng (13 tin, Batdongsan 28/12/2026)"
};
const FACES = [
 ["View hồ trung tâm, Trung tâm Triển lãm", 88, "Theo tin rao: view đẹp nhất, giá cao nhất."],
 ["View sông Hồng, Hồ Tây (tầng cao)", 86, "Nhìn xa về phía nội đô, cầu Tứ Liên."],
 ["View nội khu, bể bơi, vườn hoa", 78, "Yên tĩnh; giá mềm hơn."],
 ["View phố, khu thấp tầng", 70, "Nhìn mái nhà thấp tầng, đường: giá thấp nhất."]
];
const FLOORS = {
 "Tầng thấp (dưới tầng 10)": [72, "gần sân vườn, nhìn gần, ồn hơn"],
 "Tầng trung (10–25)": [84, "view thoáng, giá vừa"],
 "Tầng cao (trên tầng 25)": [88, "nhìn xa ra hồ, sông Hồng, Hồ Tây"]
};
const CDT = {
 ms: [82, "Masterise Homes đã bàn giao Masteri Waterfront (Ocean Park 1) 2023–2024, Masteri West Heights và nhiều dự án ở TP.HCM. Dòng Lumière cao cấp hơn Masteri.", [["Phát triển", "Masterise Homes"], ["Dự án đã bàn giao ở Hà Nội", "Masteri West Heights, Masteri Waterfront"]]],
 mik: [74, "MIK Group phát triển dòng Imperia ở Hà Nội (Imperia Garden, Imperia Smart City, Imperia Sky Garden đã bàn giao). Quy mô, thương hiệu nhỏ hơn Masterise; trong Global Gate MIK làm 5 tòa (The Continental, The Cosmopolitan).", [["Phát triển", "MIK Group"], ["Dự án đã bàn giao ở Hà Nội", "Imperia Garden, Imperia Smart City"]]]
};
const comp = [["Masteri Grand Avenue","Chung cư chuyển nhượng","92–122 tr/m²","ngang","Masterise, cùng khu, bàn giao sớm nhất (2027).","Đông Anh, Hà Nội"],
 ["The Continental (MIK)","Chung cư chuyển nhượng","76–93 tr/m²","thap","MIK, cùng khu, giá thấp nhất, nhiều tin cắt lỗ.","Đông Anh, Hà Nội"],
 ["Lumière Essence Peak","Chung cư chuyển nhượng","111–172 tr/m²","cao","Masterise, dòng cao nhất khu, 45 tầng.","Đông Anh, Hà Nội"]];

function build(c){
 /* dự án trong danh sách */
 let p = P.find(x=>x.id===c.id);
 const base = {id: c.id, parent: "ggcl", tag: "VGG", name: c.name, place: "Vinhomes Global Gate, Đông Anh, Hà Nội", conf: "Trung bình", alias: c.alias,
  s: c.s, big: c.big, text: c.text, fit: c.fit, buy: c.pbuy, risk: c.prisk, comp: comp.filter(r=>r[0].indexOf(c.short0)<0),
  src: c.src, u: {sale: c.sale, rentN: 0, units: c.u}};
 if(p) Object.assign(p, base, {q15: Object.assign({}, p.q15||{})});
 else { p = Object.assign(base, {q15: Object.assign({}, (MGA&&MGA.q15)||(LOPP&&LOPP.q15)||{})}); P.push(p); }
 if(DEEP){
  if(DEEP.cl) DEEP.cl[c.id] = DEEP.cl.ggcl || DEEP.cl.mga || "Hà Nội phía Bắc";
  if(DEEP.city&&DEEP.city.hn&&!DEEP.city.hn.includes(c.id)) DEEP.city.hn.push(c.id);
  if(DEEP.infra&&(DEEP.infra.ggcl||DEEP.infra.mga)) DEEP.infra[c.id] = DEEP.infra.ggcl || DEEP.infra.mga;
  if(DEEP.views&&(DEEP.views.ggcl||DEEP.views.mga)) DEEP.views[c.id] = DEEP.views.ggcl || DEEP.views.mga;
 }
 /* hồ sơ riêng: dựng từ khung Lumière Orient Pearl (chuyển nhượng HĐMB), thay toàn bộ phần nội dung */
 const pay = clone(LOP.pay), paid = c.paid;
 pay.plans.tts.note = `Trả bên bán phần họ đã đóng CĐT (khoảng ${Math.round(paid*100)}% HĐMB tới 12/2026, hỏi xem HĐMB gốc), phần còn lại đóng CĐT theo tiến độ và khi nhận nhà.`;
 pay.plans.tts.steps = [[0.10, "Đặt cọc khi ký thỏa thuận chuyển nhượng với bên bán: khoảng 10%"], [paid-0.10, `Ký văn bản chuyển nhượng HĐMB có CĐT xác nhận: trả bên bán phần còn lại, khoảng ${Math.round((paid-0.10)*100)}%`], [1-paid, `Đóng CĐT các đợt còn lại tới khi nhận nhà: khoảng ${Math.round((1-paid)*100)}% cộng bảo trì`]];
 pay.steps = [[0.10, "Đặt cọc: khoảng 10%"], [paid-0.10, `Ký chuyển nhượng HĐMB: khoảng ${Math.round((paid-0.10)*100)}%`], [1-paid, `Tới khi nhận nhà: đóng CĐT khoảng ${Math.round((1-paid)*100)}% cộng bảo trì`]];
 pay.plans.v70.note = "Gói hỗ trợ lãi của CĐT gắn với HĐMB bên bán, chỉ chuyển sang bạn nếu CĐT và ngân hàng đồng ý: hỏi rõ. Tự vay: bạn chịu lãi ngay.";
 pay.mo = {tts: [0, 1, c.hand], v70: [0, 1, 1]}; pay.hand = c.hand;
 pay.perks = ["Ưu đãi gốc (hỗ trợ lãi, chiết khấu, voucher, miễn phí quản lý) đi theo HĐMB của bên bán: hỏi rõ phần nào còn được hưởng"];
 pay.ttsNeed = `khoảng ${Math.round(paid*100)}% trong 1 tháng, phần còn lại đóng CĐT tới khi nhận nhà`;
 pay.foot = "Giá căn là giá rao chuyển nhượng (Batdongsan 12/2026), chưa phải giá giao dịch; nhiều tin cắt lỗ nên trả giá thấp hơn. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân, sau đó thả nổi.";
 pay.src = `Tin rao ${c.name} trên Batdongsan 12/2026 (giá rao); phần đã đóng theo tiến độ HĐMB thường gặp, hỏi HĐMB gốc; lãi ưu đãi thị trường 12/2026`;
 const pr = Object.assign(clone(LOP), {
  updated: "31/12/2026", short: c.short, devWord: c.dev==="mik"?"của MIK Group":"của Masterise Homes", handed: false,
  handover: c.ho, handoverShort: c.hoS || "đang xây; " + c.ho, handoverNote: c.hoNote,
  priceLbl: "tin rao Batdongsan 12/2026",
  resale: `Giá chuyển nhượng là giá trọn gói: bạn trả bên bán phần họ đã đóng CĐT (khoảng ${Math.round(paid*100)}% HĐMB, trừ phần họ chịu lỗ), rồi tự đóng CĐT các đợt còn lại cộng bảo trì. Hỏi xem HĐMB gốc để biết mức giảm thật.`,
  altTxt: c.alt, pay,
  fin: {loan: 0.7, years: 25, rates: [8.5, 10, 13], zeroTxt: "không có lãi 0% của CĐT cho người mua lại (gói hỗ trợ đi theo HĐMB bên bán)", note: `Mua chuyển nhượng ${c.name}: ngân hàng có thể cho vay tới khoảng 70%, thế chấp HĐMB nhận chuyển nhượng; hỏi trước ngân hàng có nhận không.`},
  nearbyArea: "căn hộ trong Vinhomes Global Gate",
  nearby: c.nearby, nearbyNote: "Giá là giá rao trên Batdongsan (12/2026), đơn giá theo diện tích ghi trên tin rao.",
  nbRead: `Đơn giá rao ${c.name} so với các dự án căn hộ khác trong Global Gate (bình quân khoảng {avg} tr/m²): từ {lo} tới {hi}.`,
  twWord: "tòa", zone: c.zone, pm: c.pm, pmCmp: c.pm,
  pmNote: `đơn giá rao ${c.name} khoảng ${c.pm[0]}–${c.pm[1]} triệu/m² (Batdongsan 12/2026), tùy dòng căn, view`,
  pmTxt: `khoảng ${c.pm[0]}–${c.pm[1]} tr/m²`,
  giaMets: [[`${c.name} (rao 12/2026)`, `khoảng ${c.pm[0]}–${c.pm[1]} tr/m²`], ["Masteri Grand Avenue (rao)", "khoảng 92–122 tr/m²"], ["The Continental (rao)", "khoảng 76–93 tr/m²"], ["Lumière Essence Peak (rao)", "khoảng 111–172 tr/m²"]].filter((r,i)=>i===0||r[0].indexOf(c.short0)<0),
  towers: {}, facesNote: "View theo tin rao (chưa có mặt bằng tầng chính thức có số căn); xem bản vẽ trong HĐMB và hỏi CĐT.", floors: FLOORS,
  phap: [74, `Mua bằng chuyển nhượng HĐMB (bên bán đã ký HĐMB với CĐT, CĐT xác nhận chuyển nhượng). Sở hữu lâu dài cho người Việt. Chưa bàn giao, chưa có sổ.`, [["Hình thức", "chuyển nhượng HĐMB"], ["Bàn giao", c.ho]]],
  cdt: CDT[c.dev], xd: c.xd,
  vitri: [74, "Trong Vinhomes Global Gate, Cổ Loa, Đông Anh, gần hồ trung tâm và Trung tâm Triển lãm Việt Nam. Tới Hồ Gươm khoảng 8,9 km, khoảng 28 phút lái xe (Google Maps 08/12/2026, tâm khu).", [["Tới Hồ Gươm", "khoảng 8,9 km, 28 phút"], ["Kế bên", "Trung tâm Triển lãm Việt Nam"]]],
  center: GG.center, infra: GG.infra, ngoai: GG.ngoai, qh: GG.qh,
  noi: c.noi,
  cd: [70, `Người sẽ ở: gia đình trẻ phía Bắc Hà Nội, người làm ở Đông Anh, Mê Linh, sân bay Nội Bài, người từ nội đô chuyển sang. Tổng tiền khoảng ${c.tot}; chưa có cư dân.`],
  lapnay: [44, `Chưa bàn giao: ${c.ho}; chưa ở hay cho thuê được ngay.`],
  laptl: [66, "Global Gate đang về dân ở thấp tầng; khoảng 11 tòa căn hộ bàn giao gần nhau 2027–2028 nên cạnh tranh người ở, người thuê lớn."],
  cpshFee: null,
  cpsh: [60, "Dự án căn hộ trong đại đô thị Vinhomes thường đóng 2 lớp: phí trong tòa cộng phí khu đô thị ngoài tòa."],
  cpshNote: "Liên hệ Nguyễn Tâm để được báo biểu phí đang áp dụng hoặc khi CĐT công bố.",
  gia: c.gia, giaBig: "Dòng căn lớn (3PN, 4PN): ít tin cắt lỗ hơn dòng nhỏ, tệp mua hẹp.",
  tk: c.tk,
  who: {small: "Người mua lại studio, 1PN: người trẻ, nhà đầu tư cho thuê người làm ở Đông Anh, Nội Bài.", mid: "Người mua lại 2PN: gia đình trẻ phía Bắc Hà Nội.", big: "Người mua lại 3PN, 4PN: gia đình có con, nhiều thế hệ, mua để ở. Tệp hẹp hơn."},
  whoLive: {small: "Người mua lại studio, 1PN: người trẻ, người độc thân làm ở phía Bắc Hà Nội.", mid: "Người mua lại 2PN: gia đình trẻ muốn căn hộ trong đại đô thị đủ tiện ích.", big: "Người mua lại 3PN, 4PN: gia đình có con, nhiều thế hệ, mua để ở lâu dài."},
  khanTxt: [48, "Global Gate có khoảng 11 tòa căn hộ của 2 CĐT (Masterise, MIK), bàn giao gần nhau 2027–2028; 12/2026 nhiều tin cắt lỗ cạnh tranh."],
  bigHold: [5, "Căn lớn giữ giá tốt hơn: đa phần người mua để ở nên ít người bán cắt lỗ."],
  nice2: c.nice2,
  chuky: [66, "Thị trường 12/2026: lãi vay thả nổi khoảng 13–16%/năm. Nhiều chủ mua đợt đầu đang đóng tiến độ nên bán dưới giá HĐMB, tặng voucher: có lợi cho người mua có tiền sẵn."],
  vonNote: "Mua chuyển nhượng: không có chính sách vay của CĐT cho người mua lại; ngân hàng thường cho vay tới khoảng 70%, thế chấp HĐMB nhận chuyển nhượng.",
  tang: [58, `Nhìn 3–5 năm tới: gần trung tâm nhất trong các đại đô thị Vinhomes ven đô, Trung tâm Triển lãm đã vận hành, cầu Tứ Liên đang làm. Rủi ro: khoảng 11 tòa căn hộ bàn giao gần nhau, nhiều tin cắt lỗ kìm giá.`, [["Bàn giao", c.ho], ["Cầu Tứ Liên", "đang thi công"]]],
  rentNear,
  rr: [72, `Đánh giá tại thời điểm nhận nhà (${c.ho}). Rủi ro chính: giấy tờ của bên bán (HĐMB, số tiền đã đóng, khoản vay), khoản còn phải đóng CĐT, tiến độ thật của tòa (CĐT chưa công bố ngày bàn giao chính thức).`],
  giugia: c.giugia, buy: c.buy,
  risk: [
   "Mua chuyển nhượng HĐMB: kiểm tra HĐMB gốc, số tiền bên bán đã đóng CĐT, khoản vay đang có, xác nhận chuyển nhượng của CĐT; đặt cọc có điều khoản hoàn cọc nếu CĐT không xác nhận.",
   {cash: "Trả thẳng: chỉ thanh toán phần lớn cho bên bán khi đã ký văn bản chuyển nhượng có xác nhận của CĐT; chuẩn bị tiền đóng CĐT các đợt còn lại tới khi nhận nhà.", loan: "Không có hỗ trợ lãi của CĐT cho người mua lại (trừ khi CĐT, ngân hàng đồng ý chuyển): bạn chịu lãi ngân hàng ngay."},
   "Nhiều tin cắt lỗ, tặng voucher: giá bán lại ngắn hạn chưa ổn định; so ít nhất 3–5 căn cùng loại và đòi xem HĐMB gốc.",
   `Hỏi CĐT mốc bàn giao đúng tòa (${c.ho}, CĐT chưa công bố chính thức).`,
   "Hỏi ai chịu thuế TNCN 2%, phí công chứng, phí chuyển nhượng; kinh phí bảo trì 2% đóng khi nhận nhà."
  ],
  pick: c.pick, src: c.src
 });
 delete pr.whoU;
 for(const [k, t] of Object.entries(c.towers)) pr.towers[k] = {name: t[0], per: 0, short: t[1], info: t[2], nice2: c.nice2, units: c.units(), faces: FACES};
 PR[c.id] = pr;
}

const SRC_GG = ["Batdongsan – bán căn hộ Vinhomes Global Gate (xem 31/12/2026)", "https://batdongsan.com.vn/ban-can-ho-chung-cu-vinhomes-global-gate"];
const SRC_EW = ["Batdongsan – cho thuê căn hộ (Eurowindow River Park, Đông Hội)", "https://batdongsan.com.vn/cho-thue-can-ho-chung-cu-masteri-grand-avenue"];
const S = (gia, khan, tk, tang, sp, phap, dong) => ({gia, khan, tk, tang, sp, phap, dong});
const fit = (a,b,c2,d) => ({"Đầu tư tăng giá": a, "Mua cho thuê": b, "Mua để ở": c2, "Tích lũy dài hạn": d});
const NBO = (except) => [
 {n: "Masteri Grand Avenue", at: "Vinhomes Global Gate", km: 0.5, st: "Chưa bàn giao, dự kiến 2027", m: [92, 122], p2: [5.5, 6.6], tip: "Masterise, bàn giao sớm nhất khu."},
 {n: "The Continental (MIK)", at: "Vinhomes Global Gate", km: 0.5, st: "Chưa bàn giao", m: [76, 93], p2: [5, 6.8], tip: "Giá thấp nhất khu, nhiều tin cắt lỗ."},
 {n: "Lumière Prime Hills", at: "Vinhomes Global Gate", km: 0.5, st: "Chưa bàn giao, dự kiến 2028", m: [92, 124], p2: [5.7, 6.9], tip: "Masterise, dòng Lumière."},
 {n: "Lumière Essence Peak", at: "Vinhomes Global Gate", km: 0.5, st: "Chưa bàn giao, dự kiến quý 3/2028", m: [111, 172], p2: [7.2, 12.5], tip: "Dòng cao nhất khu, 45 tầng."}
].filter(x=>x.n.indexOf(except)<0);

/* ===== Masteri Grand Avenue ===== */
build({id: "mga", name: "Masteri Grand Avenue", short: "MGA", short0: "Masteri Grand", dev: "ms", paid: 0.65, hand: 8,
 alias: ["masteri grand avenue","grand avenue","masteri co loa","masterise co loa","mga","the sunrise","the sunset","toa mas co loa"],
 ho: "dự kiến quý 3/2027", hoS: "đã cất nóc 16/12/2026, CĐT chưa công bố ngày", hoNote: "Đã cất nóc 16/12/2026 (Người Quan Sát). Trang tổng hợp 11/2026 ghi bàn giao quý 3/2027, một trang khác ghi quý 2/2027. CĐT chưa công bố ngày bàn giao chính thức.",
 alt: "The Continental (MIK) cùng khu giá thấp hơn, hoặc Lumière Prime Hills cùng Masterise",
 nearby: NBO("Masteri Grand"),
 zone: "Masteri Grand Avenue (Masterise Homes) nằm ở phân khu Thịnh Vượng, Vinhomes Global Gate: 2 tòa S1 The Sunrise, S2 The Sunset, khoảng 1.640 căn (trang môi giới). Dự kiến bàn giao 2027, sớm nhất các dự án căn hộ trong khu",
 pm: [92, 122], tot: "2,4–9,9 tỷ", nice2: "2PN 56–60 m² view hồ hoặc Trung tâm Triển lãm, tầng trung",
 xd: [80, "Bàn giao nội thất cơ bản theo chuẩn Masteri (sàn gỗ, bếp, thiết bị vệ sinh, điều hòa): xem danh mục bàn giao trong HĐMB.", [["Bàn giao", "nội thất cơ bản chuẩn Masteri"]]],
 noi: [82, "Compound 2 tòa của Masterise: bể bơi, gym, sân chơi trẻ em, sảnh đón; dùng chung tiện ích đại đô thị (hồ trung tâm, công viên, Vincom theo quy hoạch).", [["Số tòa", "2 (S1, S2)"]]],
 gia: [54, "Giá rao 12/2026 khoảng 92–122 triệu/m²: studio khoảng 2,4–3,75 tỷ, 2PN khoảng 5,5–6,6 tỷ; khoảng 1/3 tin ghi cắt lỗ, giảm vào HĐMB."],
 tk: [50, "Trước bàn giao chỉ bán lại bằng chuyển nhượng HĐMB. Khoảng 20 tin rao 12/2026, khoảng 1/3 ghi cắt lỗ; bàn giao sớm nhất khu nên dễ bán hơn các dự án 2028."],
 giugia: [64, "Thương hiệu Masteri, bàn giao sớm nhất khu. Nhưng nhiều tin cắt lỗ: giá ngắn hạn chưa giữ được."],
 buy: [["ok", "2BR (2PN 56–60 m²) khoảng 5,5–6,6 tỷ: dòng nhiều tin, chọn view hồ, Triển lãm."], ["ok", "Studio 27–28 m² khoảng 2,4–3,75 tỷ, 1BR 34 m² khoảng 3,2–3,6 tỷ: tổng tiền thấp."], ["warn", "1BR+ khoảng 4,2–5,6 tỷ, 3BR 81–82 m² khoảng 7–9,9 tỷ: ít tin, giá lệch nhiều."]],
 pick: "Đẹp nhất là 2PN view hồ trung tâm hoặc Trung tâm Triển lãm, tầng trung trở lên. Tránh căn nhìn thẳng khu thấp tầng, đường lớn.",
 src: [["Batdongsan – bán căn hộ Masteri Grand Avenue (xem 31/12/2026)", "https://batdongsan.com.vn/ban-can-ho-chung-cu-masteri-grand-avenue"], ["Người Quan Sát – cất nóc 5 tòa 45 tầng (16/12/2026)", "https://nguoiquansat.vn/dong-loat-cat-noc-5-toa-thap-45-tang-tai-cua-ngo-thu-do-333942.html"], SRC_GG, SRC_EW, ["Trang môi giới – các dự án căn hộ Vinhomes Global Gate", "https://duanvinhomecoloa.com/"]],
 s: S([54,"Giá rao 92–122 tr/m², nhiều tin cắt lỗ.",[["Giá rao 12/2026","khoảng 92–122 tr/m²"]]],[48,"Khoảng 11 tòa căn hộ trong khu.",[["Tin rao bán","khoảng 20 tin"]]],[50,"Bàn giao sớm nhất khu.",[["Bàn giao","dự kiến 2027"]]],[58,"Hạ tầng phía Bắc đang làm.",[["Cầu Tứ Liên","đang thi công"]]],[62,"Studio, 1PN tổng tiền thấp.",[["2PN","khoảng 5,5–6,6 tỷ"]]],[74,"Chuyển nhượng HĐMB, chưa bàn giao.",[["Hình thức","chuyển nhượng HĐMB"]]],[36,"Chưa có tiền thuê tới khi bàn giao.",[["Lãi vay thả nổi","khoảng 13–16%/năm"]]]),
 big: "CÂN NHẮC, chọn đúng căn: Masteri cùng khu bàn giao sớm nhất (2027), nhiều tin bán dưới giá HĐMB.",
 text: "Dự án căn hộ Masterise trong Vinhomes Global Gate (phân khu Thịnh Vượng), 2 tòa S1 The Sunrise, S2 The Sunset, dự kiến bàn giao 2027. Tin rao chuyển nhượng 12/2026 nhiều tin cắt lỗ.",
 fit: fit("Có biên nếu mua dưới giá HĐMB và giá hồi sau bàn giao; cần giữ qua 2027.", "Chỉ có tiền thuê sau bàn giao; chưa có tin cho thuê thật.", "Hợp nếu cần nhà từ 2027 ở phía Bắc Hà Nội.", "Thương hiệu Masteri trong đại đô thị gần trung tâm: giữ giá dài hạn nếu mua được giá thấp."),
 pbuy: [["ok","2PN 56–60 m² view hồ, Triển lãm."],["warn","Studio, 1PN+: nhiều tin cắt lỗ."]],
 prisk: ["Mua chuyển nhượng HĐMB: kiểm tra HĐMB gốc, số tiền đã đóng, khoản vay, xác nhận của CĐT.","Khoảng 11 tòa căn hộ bàn giao gần nhau."],
 sale: 20, u: {"Studio": {p: [2.4, 3.75], k: "ok"}, "2PN": {p: [5.5, 6.6], k: "ok"}, "3PN": {p: [7, 8.07], k: "ok"}},
 towers: {S1: ["Tòa S1 The Sunrise", "Masterise, dự kiến 2027", "Tòa S1 The Sunrise. Tin rao ít ghi rõ tòa: dùng chung khoảng giá cả dự án."], S2: ["Tòa S2 The Sunset", "Masterise, dự kiến 2027", "Tòa S2 The Sunset. Tin rao ít ghi rõ tòa: dùng chung khoảng giá cả dự án."]},
 units: () => ({
  "Studio": {a: [27, 28], k: "ok", t: "Studio", g: {cn: [2.4, 3.75]}, cut: 1, note: "5 tin rao 12/2026: 27–28 m² khoảng 2,4–3,75 tỷ (89–134 tr/m²); thấp nhất 27,1 m² 2,4 tỷ là tin mới, ghi đã thanh toán sớm, các tin khác từ 2,9 tỷ; 1 tin 27,5 m² 3 tỷ ghi cắt lỗ, đăng lại 29/12."},
  "1BR": {a: [34, 34], k: "ok", t: "1PN", g: {cn: [3.2, 3.62]}, cut: 1, note: "3 tin: 34 m² khoảng 3,2–3,62 tỷ; 1 tin ghi giảm thẳng vào HĐMB."},
  "1BR+": {a: [47, 47.5], k: "warn", t: "1PN+", g: {cn: [4.18, 5.6]}, cut: 0, note: "2 tin: 47–47,5 m² khoảng 4,18–5,6 tỷ. Ít tin, cần so thêm."},
  "2BR": {a: [52.4, 62.5], k: "ok", t: "2PN", g: {cn: [5.5, 6.6]}, cut: 3, note: "8 tin: 52–62,5 m² khoảng 5,5–6,6 tỷ, thấp nhất 55,7 m² 4,97 tỷ (tin mới, ghi đã thanh toán sớm); 3 tin ghi cắt lỗ (giảm 600–800 triệu)."},
  "3BR": {a: [75, 82.1], k: "ok", t: "3PN", g: {cn: [7, 8.07]}, cut: 1, note: "4 tin: 75–82 m² khoảng 7–8,1 tỷ, 1 tin cắt lỗ. Giá lệch nhiều, cần so thêm."}
 })
});

/* ===== Lumière Prime Hills ===== */
build({id: "lph", name: "Lumière Prime Hills", short: "LPH", short0: "Prime Hills", dev: "ms", paid: 0.4, hand: 20,
 alias: ["lumiere prime hills","prime hills","lumiere prime hill","lumiere co loa","cityline","skyline","toa a1","lph"],
 ho: "dự kiến quý 3/2028", hoS: "đã cất nóc 16/12/2026, CĐT chưa công bố ngày", hoNote: "Đã cất nóc 16/12/2026 (Người Quan Sát). Trang tổng hợp 11/2026 ghi bàn giao quý 3/2028. CĐT chưa công bố ngày bàn giao chính thức.",
 alt: "Masteri Grand Avenue cùng Masterise bàn giao sớm hơn, hoặc The Continental giá thấp hơn",
 nearby: NBO("Prime Hills"),
 zone: "Lumière Prime Hills (Masterise Homes) nằm ở phân khu Tinh Hoa, Vinhomes Global Gate: 2 tòa A1 Cityline, B1 Skyline (trang môi giới). Tin rao ghi view sông Hồng, bể bơi resort nội khu. Dự kiến bàn giao 2028",
 pm: [92, 124], tot: "2,5–10 tỷ", nice2: "2PN 60–64 m² hoặc 3PN view sông Hồng, hồ, tầng trung trở lên",
 xd: [82, "Bàn giao nội thất theo chuẩn Lumière (cao hơn Masteri): xem danh mục bàn giao trong HĐMB.", [["Bàn giao", "nội thất chuẩn Lumière"]]],
 noi: [84, "Compound 2 tòa dòng Lumière: bể bơi resort, gym, khu trẻ em (theo tin rao, trang môi giới); dùng chung tiện ích đại đô thị.", [["Số tòa", "2 (A1, B1)"]]],
 gia: [52, "Giá rao 12/2026 khoảng 92–124 triệu/m²: studio khoảng 2,5–3 tỷ, 2PN khoảng 5,7–6,9 tỷ; hầu hết tin 1PN+ ghi chiết khấu 1 tỷ, tặng voucher."],
 tk: [46, "Bàn giao 2028 nên bán lại lâu bằng chuyển nhượng HĐMB; khoảng 20 tin rao 12/2026, nhiều tin tặng voucher 1–2,3 tỷ."],
 giugia: [62, "Thương hiệu Lumière; nhưng nhiều tin tặng voucher, chiết khấu: giá ngắn hạn chưa giữ được."],
 buy: [["ok", "Studio 25,5–29,6 m² khoảng 2,5–3 tỷ: tổng tiền thấp nhất khu, có tin ghi hỗ trợ lãi 0% tới 3/2028."], ["ok", "2BR 57–61 m² khoảng 5,7–6,9 tỷ: chọn view sông Hồng, hồ."], ["warn", "1BR+ khoảng 4,5–5,6 tỷ: tin ghi tặng voucher 1 tỷ, so giá sau voucher."], ["warn", "3BR 78–90 m² khoảng 8,65–10 tỷ: ít tin; Duplex, Penthouse chưa có giá đáng tin."]],
 pick: "Đẹp nhất là căn tầng trung trở lên view sông Hồng hoặc hồ trung tâm; tránh căn nhìn thẳng khu thấp tầng.",
 src: [["Batdongsan – bán căn hộ Lumière Prime Hills (xem 31/12/2026)", "https://batdongsan.com.vn/ban-can-ho-chung-cu-lumiere-prime-hills"], ["Người Quan Sát – cất nóc 5 tòa 45 tầng (16/12/2026)", "https://nguoiquansat.vn/dong-loat-cat-noc-5-toa-thap-45-tang-tai-cua-ngo-thu-do-333942.html"], SRC_GG, SRC_EW, ["Trang môi giới – các dự án căn hộ Vinhomes Global Gate", "https://duanvinhomecoloa.com/"]],
 s: S([52,"Giá rao 92–124 tr/m², nhiều tin tặng voucher.",[["Giá rao 12/2026","khoảng 92–124 tr/m²"]]],[48,"Khoảng 11 tòa căn hộ trong khu.",[["Tin rao bán","khoảng 20 tin"]]],[46,"Bàn giao 2028.",[["Bàn giao","dự kiến 2028"]]],[58,"Hạ tầng phía Bắc đang làm.",[["Cầu Tứ Liên","đang thi công"]]],[62,"Studio tổng tiền thấp.",[["Studio","khoảng 2,5–3 tỷ"]]],[72,"Chuyển nhượng HĐMB, bàn giao 2028.",[["Hình thức","chuyển nhượng HĐMB"]]],[32,"Chưa có tiền thuê tới 2028.",[["Lãi vay thả nổi","khoảng 13–16%/năm"]]]),
 big: "CÂN NHẮC, chọn đúng căn: dòng Lumière, bàn giao 2028, nhiều tin tặng voucher.",
 text: "Dự án căn hộ dòng Lumière của Masterise trong Vinhomes Global Gate (phân khu Tinh Hoa), 2 tòa A1 Cityline, B1 Skyline, dự kiến bàn giao 2028.",
 fit: fit("Có biên nếu mua dưới giá HĐMB, nhưng phải giữ qua 2028.", "Chỉ có tiền thuê từ 2028; chưa có tin cho thuê thật.", "Hợp nếu chờ được tới 2028 và muốn dòng Lumière.", "Thương hiệu Lumière: giữ giá dài hạn nếu mua được giá thấp."),
 pbuy: [["ok","Studio tổng tiền thấp."],["warn","1PN+: so giá sau voucher."]],
 prisk: ["Mua chuyển nhượng HĐMB: kiểm tra HĐMB gốc, khoản vay, xác nhận của CĐT.","Bàn giao 2028, còn đóng CĐT nhiều đợt."],
 sale: 20, u: {"Studio": {p: [2.48, 2.97], k: "ok"}, "2PN": {p: [5.7, 6.9], k: "ok"}, "3PN": {p: [8.65, 10], k: "ok"}},
 towers: {A1: ["Tòa A1 Cityline", "Masterise, dự kiến 2028", "Tòa A1 Cityline; tin rao ghi studio view sông Hồng. Ít tin ghi rõ tòa: dùng chung khoảng giá cả dự án."], B1: ["Tòa B1 Skyline", "Masterise, dự kiến 2028", "Tòa B1 Skyline. Ít tin ghi rõ tòa: dùng chung khoảng giá cả dự án."]},
 units: () => ({
  "Studio": {a: [25.5, 29.6], k: "ok", t: "Studio", g: {cn: [2.48, 2.97]}, cut: 2, note: "6 tin rao 12/2026 (4 tin có giá): 25,5–29,6 m² khoảng 2,48–2,97 tỷ; có tin ghi hỗ trợ lãi 0% tới 3/2028, tin ghi cắt lỗ."},
  "1BR": {a: [44.6, 47.4], k: "warn", t: "1PN", g: {cn: [4.84, 5.39]}, cut: 2, note: "3 tin rao 12/2026: 44,6–47,4 m² khoảng 4,84–5,39 tỷ (107–121 tr/m²), 2 tin ghi giảm 900 triệu – 1 tỷ. Thấp hơn tin 5,8 tỷ đợt trước. Ít tin, cần so thêm."},
  "1BR+": {a: [45.2, 52], k: "warn", t: "1PN+", g: {cn: [4.5, 5.6]}, cut: 2, note: "4 tin: 45–52 m² khoảng 4,5–5,6 tỷ; đều ghi chiết khấu, tặng voucher 1 tỷ: so giá sau voucher."},
  "2BR": {a: [56.7, 61], k: "ok", t: "2PN", g: {cn: [5.7, 6.9]}, cut: 1, note: "2 tin: 57–61 m² khoảng 5,7–6,9 tỷ (93–122 tr/m²), 1 tin 61 m² 5,7 tỷ ghi cắt lỗ. Ít tin."},
  "3BR": {a: [78.4, 90], k: "ok", t: "3PN", g: {cn: [8.65, 10]}, cut: 1, note: "4 tin: 78–90 m² khoảng 8,65–10 tỷ (1 tin 79,2 m² 2PN+1 căn góc 10 tỷ); tin ghi cắt lỗ 2,5 tỷ, tặng voucher 2,3 tỷ."},
  "Duplex": NO("Duplex", "Duplex rất ít căn; chỉ 1 tin 515 m² giá 65 tỷ, chưa đủ để dùng"),
  "Penthouse": NO("Penthouse", "Penthouse chưa có tin rao có giá")
 })
});

/* ===== Lumière Essence Peak ===== */
build({id: "lep", name: "Lumière Essence Peak", short: "LEP", short0: "Essence Peak", dev: "ms", paid: 0.35, hand: 20,
 alias: ["lumiere essence peak","essence peak","lumiere essen peak","lumiere peak","peak 1","peak 2","y2","y3","lep","lek"],
 ho: "dự kiến quý 3/2028", hoNote: "Theo báo, trang môi giới: 2 tòa Peak 1, Peak 2 cao 45 tầng, 3 tầng hầm; dự kiến bàn giao quý 3/2028. CĐT chưa công bố ngày bàn giao chính thức.",
 alt: "Lumière Prime Hills, Masteri Grand Avenue cùng Masterise giá thấp hơn",
 nearby: NBO("Essence Peak"),
 zone: "Lumière Essence Peak (Masterise Homes) gồm 2 tòa Peak 1, Peak 2 cao 45 tầng, 3 tầng hầm, khoảng 1.300–1.640 căn (nguồn lệch nhau), view hồ trung tâm, Trung tâm Triển lãm, sông Hồng, Hồ Tây. Dòng cao nhất các dự án căn hộ trong Global Gate. Dự kiến bàn giao quý 3/2028",
 pm: [111, 172], tot: "4,5–34 tỷ", nice2: "2PN, 3PN tầng cao view hồ trung tâm, Trung tâm Triển lãm, Hồ Tây",
 xd: [84, "Bàn giao nội thất theo chuẩn Lumière cao cấp: xem danh mục bàn giao trong HĐMB.", [["Bàn giao", "nội thất chuẩn Lumière"], ["Chiều cao", "45 tầng, 3 hầm"]]],
 noi: [86, "2 tòa 45 tầng dòng Lumière, kiến trúc hoa sen (theo báo): tiện ích nội khu cao cấp, tầm view xa; dùng chung tiện ích đại đô thị.", [["Số tòa", "2 (Peak 1, Peak 2)"], ["Chiều cao", "45 tầng"]]],
 gia: [44, "Giá rao 12/2026 khoảng 111–172 triệu/m², cao nhất Global Gate, ngang căn hộ cao cấp nội đô: 1PN khoảng 4,5–6,9 tỷ, 2PN khoảng 7,2–12,5 tỷ, 3PN khoảng 12,5–25 tỷ. Ít tin cắt lỗ hơn các dự án khác."],
 tk: [44, "Đơn giá cao nhất khu, bàn giao 2028: ít người đủ tiền mua lại; khoảng 45 tin rao 12/2026, ít tin cắt lỗ."],
 giugia: [66, "Dòng cao nhất khu, ít tin cắt lỗ nhất; nhưng đơn giá đã ngang nội đô nên dư địa tăng hẹp."],
 buy: [["ok", "1BR 36–51 m² khoảng 4,5–6,9 tỷ: 8 tin rao 12/2026."], ["warn", "2BR 57–112 m² khoảng 7,2–12,5 tỷ: đơn giá 111–145 tr/m², ngang căn hộ cao cấp nội đô."], ["warn", "3BR khoảng 12,5–25 tỷ, 4BR 181,6–199 m² khoảng 32,5–33,7 tỷ: vốn lớn, tệp mua hẹp."], ["warn", "Duplex, Penthouse: rất ít tin (1 tin 332 m² 49,8 tỷ)."]],
 pick: "Đẹp nhất là căn tầng cao view hồ trung tâm, Trung tâm Triển lãm, nhìn xa Hồ Tây; tránh căn tầng thấp nhìn khu thấp tầng.",
 src: [["Batdongsan – bán căn hộ Lumière Essence Peak (xem 31/12/2026)", "https://batdongsan.com.vn/ban-can-ho-chung-cu-lumiere-essence-peak"], ["Batdongsan – dự án Lumière Essence Peak", "https://batdongsan.com.vn/du-an-can-ho-chung-cu-dong-anh/lumiere-essence-peak-pj6544"], ["Báo Hà Tĩnh – Lumière Essence Peak, kiến trúc hoa sen", "https://baohatinh.vn/lumiere-essence-peak-kien-truc-hoa-sen-giua-long-dai-do-thi-co-loa-post307691.html"], SRC_EW],
 s: S([44,"Giá rao 111–172 tr/m², cao nhất khu.",[["Giá rao 12/2026","khoảng 111–172 tr/m²"]]],[48,"Khoảng 11 tòa căn hộ trong khu.",[["Tin rao bán","khoảng 45 tin"]]],[44,"Đơn giá cao, bàn giao 2028.",[["Bàn giao","dự kiến quý 3/2028"]]],[54,"Dư địa tăng hẹp vì giá đã cao.",[["Cầu Tứ Liên","đang thi công"]]],[56,"1PN có 8 tin rao.",[["1PN","khoảng 4,5–6,9 tỷ"]]],[72,"Chuyển nhượng HĐMB, bàn giao 2028.",[["Hình thức","chuyển nhượng HĐMB"]]],[30,"Chưa có tiền thuê tới 2028.",[["Lãi vay thả nổi","khoảng 13–16%/năm"]]]),
 big: "CÂN NHẮC: dòng cao nhất Global Gate, đơn giá ngang nội đô, bàn giao quý 3/2028.",
 text: "Dự án căn hộ cao nhất Vinhomes Global Gate của Masterise: 2 tòa Peak 1, Peak 2 cao 45 tầng, dự kiến bàn giao quý 3/2028. Giá rao 12/2026 khoảng 111–172 triệu/m².",
 fit: fit("Đơn giá đã cao, phải giữ qua 2028: dư địa tăng hẹp.", "Chỉ có tiền thuê từ 2028; lợi suất sẽ thấp vì giá cao.", "Hợp nếu muốn căn cao cấp view xa và chờ được tới 2028.", "Dòng Lumière cao nhất khu: giữ giá dài hạn tốt hơn căn thường."),
 pbuy: [["ok","1PN: 8 tin rao."],["warn","3PN, 4PN vốn lớn."]],
 prisk: ["Mua chuyển nhượng HĐMB: kiểm tra HĐMB gốc, khoản vay, xác nhận của CĐT.","Đơn giá ngang nội đô, bàn giao 2028."],
 sale: 45, u: {"1PN": {p: [4.47, 6.9], k: "ok"}, "2PN": {p: [7.2, 12.5], k: "warn"}, "3PN": {p: [12.49, 25], k: "warn"}},
 towers: {P1: ["Tòa Peak 1", "45 tầng, dự kiến quý 3/2028", "Tòa Peak 1 (bảng hàng ghi mã Y2), 45 tầng, khoảng 21 căn mỗi sàn. Ít tin ghi rõ tòa: dùng chung khoảng giá cả dự án."], P2: ["Tòa Peak 2", "45 tầng, dự kiến quý 3/2028", "Tòa Peak 2 (bảng hàng ghi mã Y3), 45 tầng, khoảng 14–16 căn mỗi sàn. Ít tin ghi rõ tòa: dùng chung khoảng giá cả dự án."]},
 units: () => ({
  "1BR": {a: [36.3, 51], k: "ok", t: "1PN", g: {cn: [4.47, 6.9]}, note: "8 tin rao 12/2026 (hôm trước 16 tin), phần lớn là hàng CĐT: 36–51 m² khoảng 4,5–6,9 tỷ (102–135 tr/m²); giá dưới 5 tỷ là tin ghi chiết khấu lớn (36,3 m² 3,5 tỷ; 41,3 m² tòa Peak 1 4,47 tỷ, ghi chiết khấu 38%), hỏi rõ điều kiện."},
  "2BR": {a: [57.1, 112], k: "warn", t: "2PN", g: {cn: [7.2, 12.5]}, cut: 1, note: "16 tin, phần lớn là hàng CĐT: 57–112 m² khoảng 7,2–12,5 tỷ (111–145 tr/m²), 1 tin ghi cắt lỗ; giá dưới 7 tỷ (61–66 m² 6,55–6,83 tỷ) là tin ghi ưu đãi hoặc bảng hàng CĐT, hỏi rõ điều kiện."},
  "3BR": {a: [79.3, 147], k: "warn", t: "3PN", g: {cn: [12.49, 25]}, note: "14 tin, nhiều tin là hàng CĐT: 79–147 m² khoảng 12,5–25 tỷ (124–171 tr/m²); thấp nhất 79,3 m² 10,38 tỷ, 92,4 m² 11,46 tỷ (ghi ưu đãi tri ân), hỏi rõ điều kiện."},
  "Studio": ((o) => { o.kh[2] = "2 tin có giá, đều là hàng CĐT"; return o; })(NO("Studio", "Studio chưa có tin rao bán lại; CĐT còn bán 11 căn 34 m², giá niêm yết 5,2–5,8 tỷ (bảng hàng 25/12/2026). Đợt xem 31/12/2026 có 3 tin môi giới bán hàng CĐT 34–35 m² khoảng 3,4–4,2 tỷ, ghi ưu đãi 20–38%: hỏi rõ điều kiện, giá đã trừ gì")),
  "4BR": {a: [181.6, 199], k: "warn", t: "4PN", g: {cn: [32.5, 33.72]}, note: "3 tin: 181,6–199 m² khoảng 32,5–33,7 tỷ. Ít tin, tệp mua rất hẹp."},
  "Duplex": NO("Duplex", "Căn thông tầng, dinh thự trên không rất ít; chỉ 1 tin 332 m² 49,8 tỷ, chưa đủ để dùng"),
  "Penthouse": NO("Penthouse", "Penthouse chưa có tin rao có giá")
 })
});

/* ===== The Continental – Imperia Signature (MIK) ===== */
build({id: "tcn", name: "The Continental (Imperia Signature)", short: "TCN", short0: "Continental", dev: "mik", paid: 0.5, hand: 12,
 alias: ["the continental","continental","imperia signature","imperia signature co loa","imperia co loa","mik co loa","atlantic","pacific","toa y4","toa y5","tcn"],
 ho: "dự kiến cuối 2027 – đầu 2028", hoNote: "Trang môi giới ghi cuối 2027 – đầu 2028; cuối 9/2026 công trường lên khoảng tầng 22. CĐT MIK Group chưa công bố ngày bàn giao chính thức. Hỏi CĐT mốc đúng tòa.",
 alt: "Masteri Grand Avenue (Masterise) bàn giao 2027, giá cao hơn",
 nearby: NBO("Continental"),
 zone: "The Continental (dòng Imperia Signature, MIK Group) nằm ở phân khu Thịnh Vượng, Vinhomes Global Gate: 2 tòa Y4 Atlantic, Y5 Pacific, khoảng 1.706 căn (trang môi giới). Tin rao ghi view hồ trung tâm, Trung tâm Triển lãm, bể bơi nội khu. Giá thấp nhất các dự án căn hộ trong khu",
 pm: [76, 93], tot: "5–11,5 tỷ", nice2: "3PN góc 90–91 m² view hồ trung tâm, Trung tâm Triển lãm",
 xd: [74, "Bàn giao theo chuẩn Imperia của MIK; nhiều tin rao ghi tặng gói hoàn thiện nội thất khoảng 300 triệu: xem danh mục bàn giao trong HĐMB.", [["Bàn giao", "theo HĐMB (hỏi danh mục)"]]],
 noi: [78, "Compound 2 tòa của MIK: bể bơi nội khu, vườn hoa, sân chơi (theo tin rao); dùng chung tiện ích đại đô thị.", [["Số tòa", "2 (Y4, Y5)"]]],
 gia: [58, "Giá rao 12/2026 khoảng 76–93 triệu/m², thấp nhất các dự án căn hộ trong Global Gate: 2PN khoảng 5–6,8 tỷ, 3PN 90 m² khoảng 7,2–8,2 tỷ. Phần lớn tin ghi cắt lỗ khoảng 0,5–1,6 tỷ."],
 tk: [44, "Khoảng 33 tin rao 12/2026, phần lớn ghi cắt lỗ: nhiều người bán cùng lúc, bán lại ngắn hạn khó."],
 giugia: [54, "Phần lớn tin cắt lỗ 0,5–1,6 tỷ: giá chưa giữ được; thương hiệu MIK yếu hơn Masterise."],
 buy: [["ok", "3BR 90–91 m² khoảng 7,2–8,2 tỷ: nhiều tin nhất, trả giá được (cắt lỗ khoảng 1 tỷ), đơn giá thấp nhất khu."], ["ok", "2BR 61–73 m² khoảng 5–6,8 tỷ: căn góc view vườn hoa nhiều tin."], ["warn", "4BR, cặp căn 134–135 m² khoảng 11–11,5 tỷ: tệp mua hẹp."]],
 pick: "Đẹp nhất là 3PN góc hướng Đông Nam view hồ trung tâm, Trung tâm Triển lãm; tránh căn tầng thấp nhìn đường.",
 src: [["Batdongsan – bán căn hộ Imperia Signature Cổ Loa (xem 31/12/2026)", "https://batdongsan.com.vn/ban-can-ho-chung-cu-imperia-signature-co-loa"], SRC_GG, SRC_EW, ["Trang môi giới – các dự án căn hộ Vinhomes Global Gate", "https://duanvinhomecoloa.com/"]],
 s: S([58,"Giá rao 76–93 tr/m², thấp nhất khu.",[["Giá rao 12/2026","khoảng 76–93 tr/m²"]]],[46,"Khoảng 11 tòa căn hộ trong khu, nhiều tin cắt lỗ.",[["Tin rao bán","khoảng 33 tin"]]],[44,"Nhiều người bán cùng lúc.",[["Tin ghi cắt lỗ","phần lớn"]]],[56,"Hạ tầng phía Bắc đang làm.",[["Cầu Tứ Liên","đang thi công"]]],[62,"3PN tổng tiền vừa.",[["3PN","khoảng 7,2–8,2 tỷ"]]],[70,"Chuyển nhượng HĐMB, CĐT chưa công bố ngày bàn giao.",[["Hình thức","chuyển nhượng HĐMB"]]],[34,"Chưa có tiền thuê tới khi bàn giao.",[["Lãi vay thả nổi","khoảng 13–16%/năm"]]]),
 big: "CÂN NHẮC, chọn đúng căn: giá thấp nhất khu, nhiều tin cắt lỗ; CĐT MIK chưa công bố ngày bàn giao.",
 text: "Dự án căn hộ của MIK Group (dòng Imperia Signature) trong Vinhomes Global Gate, 2 tòa Y4 Atlantic, Y5 Pacific. Giá rao 12/2026 thấp nhất khu, phần lớn tin cắt lỗ.",
 fit: fit("Có biên nếu mua dưới giá HĐMB; thương hiệu MIK yếu hơn nên giá hồi chậm hơn.", "Chỉ có tiền thuê sau bàn giao; chưa có tin cho thuê thật.", "Hợp nếu cần căn 3PN tổng tiền vừa trong đại đô thị.", "Giữ giá dài hạn kém hơn dự án Masterise cùng khu."),
 pbuy: [["ok","3PN 90 m² cắt lỗ."],["warn","Căn 135 m² tệp hẹp."]],
 prisk: ["Mua chuyển nhượng HĐMB: kiểm tra HĐMB gốc, khoản vay, xác nhận của CĐT.","CĐT chưa công bố ngày bàn giao."],
 sale: 33, u: {"2PN": {p: [5, 6.79], k: "ok"}, "3PN": {p: [7.2, 8.23], k: "ok"}},
 towers: {Y4: ["Tòa Y4 Atlantic", "MIK, chưa công bố ngày bàn giao", "Tòa Y4 Atlantic; tin rao có căn góc 2PN view vườn hoa. Ít tin ghi rõ tòa: dùng chung khoảng giá cả dự án."], Y5: ["Tòa Y5 Pacific", "MIK, chưa công bố ngày bàn giao", "Tòa Y5 Pacific; tin rao có căn góc 3PN 90 m². Ít tin ghi rõ tòa: dùng chung khoảng giá cả dự án."]},
 units: () => ({
  "2BR": {a: [61, 73], k: "ok", t: "2PN", g: {cn: [5, 6.79]}, cut: 1, note: "8 tin rao 12/2026: 61–73 m² khoảng 5–6,8 tỷ (76–93 tr/m²), 1 tin ghi cắt lỗ (có căn góc view vườn hoa)."},
  "3BR": {a: [89.9, 91], k: "ok", t: "3PN", g: {cn: [7.2, 8.23]}, cut: 7, note: "Khoảng 10 tin 3PN 90–101 m²: phần lớn khoảng 7,2–8,2 tỷ (thấp nhất 7 tỷ), 7 tin ghi cắt lỗ khoảng 1 tỷ hoặc tặng gói nội thất khoảng 300 triệu."},
  "4BR": {a: [133.7, 135.5], k: "warn", t: "4PN, cặp căn", g: {cn: [10.97, 11.5]}, cut: 3, note: "Khoảng 6 tin 134–135 m² (4PN hoặc cặp căn ghép): khoảng 11–11,5 tỷ, 3 tin ghi cắt lỗ 1,6–2 tỷ. Tệp mua hẹp."},
  "1BR": NO("1PN", "Chưa có tin 1PN ghi rõ The Continental có giá")
 })
});

/* ===== The Cosmopolitan (MIK) ===== */
build({id: "cos", name: "The Cosmopolitan", short: "COS", short0: "Cosmopolitan", dev: "mik", paid: 0.4, hand: 14,
 alias: ["the cosmopolitan","cosmopolitan","cosmopolitan co loa","cosmopolitan global residences","mayfair","monaco","madison","toa m1","toa m2","toa m3","cos"],
 ho: "dự kiến quý 1/2028", hoNote: "Lịch thanh toán trên trang môi giới ghi bàn giao quý 1/2028, một trang khác ghi quý 2/2028. CĐT MIK Group chưa công bố ngày bàn giao chính thức.",
 alt: "The Continental cùng MIK nhiều tin hơn, hoặc Masteri Grand Avenue bàn giao 2027",
 nearby: NBO("Cosmopolitan"),
 zone: "The Cosmopolitan (MIK Group) nằm ở phân khu Cát Tường, Vinhomes Global Gate: 3 tòa M1 Mayfair, M2 Monaco, M3 Madison, khoảng 2.184 căn (trang môi giới), gần Vincom theo quy hoạch, view cầu Tứ Liên, Trung tâm Triển lãm. Dự kiến bàn giao quý 1/2028",
 pm: [80, 95], tot: "4,7–7 tỷ", nice2: "2PN góc 72–76 m² view Trung tâm Triển lãm, cầu Tứ Liên",
 xd: [74, "Bàn giao theo chuẩn của MIK: xem danh mục bàn giao trong HĐMB.", [["Bàn giao", "theo HĐMB (hỏi danh mục)"]]],
 noi: [78, "Compound 3 tòa của MIK ở phân khu Cát Tường, gần Vincom, trường học theo quy hoạch; dùng chung tiện ích đại đô thị.", [["Số tòa", "3 (M1, M2, M3)"]]],
 gia: [56, "Tin rao 12/2026 rất ít (khoảng 7 tin có giá): 1PN+ 51–56 m² khoảng 4,7–4,85 tỷ, 2PN góc 72–76 m² khoảng 5,8–7 tỷ (80–95 tr/m²), đều ghi cắt lỗ hoặc tặng người mua 0,8–1 tỷ. Giá CĐT tham khảo khoảng 89 triệu/m² chưa VAT (trang môi giới)."],
 tk: [44, "Rất ít tin rao riêng, bàn giao 2028; cùng MIK với The Continental đang nhiều tin cắt lỗ."],
 giugia: [54, "Tin rao đều ghi cắt lỗ hoặc tặng tiền: giá chưa giữ được; thương hiệu MIK yếu hơn Masterise."],
 buy: [["ok", "2BR góc 72–76 m² khoảng 5,8–7 tỷ: tin ghi cắt lỗ, trả giá được."], ["warn", "1BR+ 51–56 m² khoảng 4,7–4,85 tỷ: mới 2 tin."], ["warn", "Studio, 3PN: mỗi dòng mới 1–2 tin có giá, chưa đủ để so."]],
 pick: "Đẹp nhất là căn góc hướng Đông Nam view Trung tâm Triển lãm, cầu Tứ Liên; tránh căn tầng thấp nhìn khu thấp tầng.",
 src: [SRC_GG, ["Batdongsan – bán căn hộ Imperia Signature Cổ Loa (tin MIK)", "https://batdongsan.com.vn/ban-can-ho-chung-cu-imperia-signature-co-loa"], SRC_EW, ["Trang môi giới – các dự án căn hộ Vinhomes Global Gate", "https://duanvinhomecoloa.com/"]],
 s: S([56,"Ít tin, khoảng 80–95 tr/m².",[["Giá rao 12/2026","khoảng 80–95 tr/m²"]]],[46,"Khoảng 11 tòa căn hộ trong khu.",[["Tin rao bán","khoảng 7 tin có giá"]]],[44,"Ít tin, bàn giao 2028.",[["Bàn giao","dự kiến quý 1/2028"]]],[56,"Hạ tầng phía Bắc đang làm.",[["Cầu Tứ Liên","đang thi công"]]],[58,"2PN góc tổng tiền vừa.",[["2PN","khoảng 5,8–7 tỷ"]]],[70,"Chuyển nhượng HĐMB, bàn giao 2028.",[["Hình thức","chuyển nhượng HĐMB"]]],[32,"Chưa có tiền thuê tới 2028.",[["Lãi vay thả nổi","khoảng 13–16%/năm"]]]),
 big: "CÂN NHẮC: 2PN góc 72–76 m² khoảng 5,8–7 tỷ, trả giá được vì các tin đều ghi cắt lỗ hoặc tặng tiền; rất ít tin rao để so giá.",
 text: "Dự án căn hộ của MIK Group trong Vinhomes Global Gate (phân khu Cát Tường), 3 tòa M1 Mayfair, M2 Monaco, M3 Madison, dự kiến bàn giao quý 1/2028. Tin rao 12/2026 rất ít.",
 fit: fit("Phải giữ qua 2028; ít tin để biết giá thật.", "Chỉ có tiền thuê từ 2028; chưa có tin cho thuê thật.", "Hợp nếu chờ được tới 2028 và muốn gần Vincom, trường học theo quy hoạch.", "Giữ giá dài hạn kém hơn dự án Masterise cùng khu."),
 pbuy: [["ok","2PN góc cắt lỗ."],["warn","Ít tin để so."]],
 prisk: ["Mua chuyển nhượng HĐMB: kiểm tra HĐMB gốc, khoản vay, xác nhận của CĐT.","Rất ít tin rao để so giá."],
 sale: 7, u: {"2PN": {p: [5.8, 7], k: "ok"}},
 towers: {M1: ["Tòa M1 Mayfair", "MIK, dự kiến quý 1/2028", "Tòa M1 Mayfair. Tin rao rất ít, chưa tách giá theo tòa: dùng chung khoảng giá cả dự án."], M2: ["Tòa M2 Monaco", "MIK, dự kiến quý 1/2028", "Tòa M2 Monaco. Tin rao rất ít: dùng chung khoảng giá cả dự án."], M3: ["Tòa M3 Madison", "MIK, dự kiến quý 1/2028", "Tòa M3 Madison; tin rao có 2PN góc 76 m² 7 tỷ. Dùng chung khoảng giá cả dự án."]},
 units: () => ({
  "1BR+": {a: [51.3, 55.9], k: "warn", t: "1PN+", g: {cn: [4.7, 4.85]}, cut: 1, note: "2 tin tòa M: 55,9 m² khoảng 4,7 tỷ, ghi cắt lỗ 1 tỷ; 51,3 m² view hồ 4,85 tỷ, ghi tặng người mua 1 tỷ (29/12). Ít tin."},
  "2BR": {a: [72, 76], k: "ok", t: "2PN", g: {cn: [5.8, 7]}, cut: 1, note: "2 tin căn góc: 76 m² tòa M3 khoảng 7 tỷ, ghi cắt lỗ; 71,6 m² 6,5 tỷ, ghi tặng người mua 800 triệu (29/12). Tin 72 m² 5,8 tỷ đã gỡ, giữ khoảng giá cũ. Ít tin, cần so thêm."},
  "Studio": ((o) => { o.kh[2] = "2 tin có giá 12/2026"; return o; })(NO("Studio", "Mới có 2 tin, đều ghi cắt lỗ: tòa M2 37,6 m² 3,47 tỷ (lỗ 350 triệu), tòa M1 31,1 m² 3,42 tỷ (tin mới 31/12); chưa đủ làm khoảng giá")),
  "3BR": ((o) => { o.kh[2] = "1 tin có giá 12/2026"; return o; })(NO("3PN", "Mới có 1 tin 3PN có giá: 93,7 m² tòa M 8,9 tỷ, ghi tặng người mua 800 triệu (29/12); 1 tin chưa đủ làm khoảng giá"))
 })
});
})();
