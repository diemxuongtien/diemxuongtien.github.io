/* Hồ sơ riêng Vinhomes Ocean Park 2 (op2) và Ocean Park 3 (op3), Văn Giang, Hưng Yên, cập nhật 31/12/2026. Nạp sau profile-op1.js, profile-op1c.js, profile-lop.js.
   Thấp tầng: op2 = 8 phân khu CL, SH, CX, SB, HA, DD, KD, NT; op3 = TD, PB, VX, VT, TDG (Vịnh Thiên Đường), DN, AD, HD (Hải Đăng), FUL (The Fullton, CapitaLand).
   Căn hộ: trong op2 có lsb Lumière SpringBay, mtq Masteri Trinity Square, mgc Masteri Grand Coast, loc Lumière Ocean Crest (Masterise), ioc Imperia Ocean City (MIK);
           trong op3 có mel Masteri Era Landmark (Masterise), cto The CityOn (MIK).
   - Giá bán, giá thuê: tin rao Batdongsan (giá bán xem 31/12/2026, giá thuê xem 28/12/2026: OP2 289 tin bán, 67 tin cho thuê thấp tầng; OP3 134 tin bán, 40 tin cho thuê, chưa kể The Fullton khoảng 39 tin bán), bỏ tin trùng,
     lấy khoảng giữa (bỏ 15% rẻ nhất, 15% đắt nhất; nhóm dưới 6 tin thì lấy cả khoảng). Phân khu lấy theo tên khu ghi trong tin; khoảng 40% tin không ghi phân khu nên không đưa vào bảng từng phân khu.
   - LO: [diện tích đất], [giá tỷ], [tr/m² đất], số tin bán, số tin cắt lỗ, [thuê triệu/tháng] của chính phân khu, số tin thuê. Phân khu dưới 3 tin thuê thì dùng tin thuê cùng loại nhà của cả khu (RALL), ghi rõ trong note.
   - HI: [diện tích], [giá tỷ], [tr/m²], số tin bán, số tin cắt lỗ, [thuê], số tin thuê.
   - loc: giá, chính sách, mặt bằng, trục căn theo tài liệu bán hàng Thành Phát cung cấp 22/12/2026 (giá all-in dự kiến, trùng bảng giá đợt The Rise ở diaocviet.org; 3 hướng nhìn, 3 mức giá: tts thanh toán sớm, ttc tiến độ, htls vay hỗ trợ lãi), khớp 16 tin rao Batdongsan 22/12/2026.
   - Số căn, bàn giao: duanvinhomes.vn (10/2026), smartland.vn, nhavin.vn, masterisevietnam.com, trang bán hàng MIK; các nguồn lệch nhau thì ghi rõ.
   - Không tự ước giá thuê theo công thức. Giá là giá rao, không phải giá giao dịch. */
(function(){
const D = window.DXT_DATA, DEEP = window.DXT_DEEP||{}, PR = window.DXT_PROFILE;
if(!D||!D.projects||!PR||!PR.op1||!PR.op1c||!PR.lop) return;
const P = D.projects, get = id => P.find(p=>p.id===id), clone = o => JSON.parse(JSON.stringify(o));
const vn = x => String(x).replace(".", ","), rg = a => a[0]===a[1] ? vn(a[0]) : vn(a[0])+"–"+vn(a[1]);
const BDS = s => "https://batdongsan.com.vn/"+s;
const TEL = "liên hệ Nguyễn Tâm để được báo giá thật";
const fit = (a,b,c,d) => ({"Đầu tư tăng giá":a,"Mua cho thuê":b,"Mua để ở":c,"Tích lũy dài hạn":d});
const S = (gia,khan,tk,tang,sp,phap,dong) => ({gia,khan,tk,tang,sp,phap,dong});
const LAI = ["Lãi vay thả nổi","khoảng 13–16%/năm"];
/* nguồn */
const S_PK2 = ["duanvinhomes.vn – 8 phân khu Ocean Park 2 (24/10/2026)","https://duanvinhomes.vn/tin-tuc/phan-khu-vinhomes-ocean-park-2/"];
const S_PK3 = ["duanvinhomes.vn – tiến độ Ocean Park 3 (24/10/2026)","https://duanvinhomes.vn/tin-tuc/tien-do-vinhomes-ocean-park-3/"];
const S_TT = ["Tuổi Trẻ – Vinhomes chuyển nhượng công ty sở hữu Ocean Park 3 (15/12/2025)","https://tuoitre.vn/vinhomes-chuyen-nhuong-cong-ty-so-huu-du-an-ocean-park-3-20251215150902918.htm"];
const S_PL3 = ["duanvinhomes.vn – pháp lý Ocean Park 3 (24/10/2026)","https://duanvinhomes.vn/tin-tuc/phap-ly-vinhomes-ocean-park-3/"];
const S_VE = ["VinWonders – giá vé Wave Park, Water Park (17/12/2025)","https://vinwonders.com/vi/wonderpedia/news/cong-vien-nuoc-ocean-park-2-gia-ve/"];
const S_CH3 = ["duanvinhomes.vn – Ocean Park 3 có gì chơi (28/10/2026)","https://duanvinhomes.vn/tin-tuc/vinhomes-ocean-park-3-co-gi-choi/"];
const S_EMP = ["Smartland – cơ cấu sản phẩm, tiện ích The Empire","https://smartland.vn/the-empire-vinhomes-ocean-park-2/"];
const S_FUL = ["duanvinhomes.vn – The Fullton Ocean Park 3 (27/10/2026)","https://duanvinhomes.vn/tin-tuc/phan-khu-the-fullton-vinhomes-ocean-park-3/"];
const S_MAS = ["Masterise Ocean Park 2 – số tòa, tên tòa (trang môi giới)","https://masterisevietnam.com/masterise-ocean-park-2/"];

/* ===== tiện ích, hạ tầng dùng chung ===== */
const NGOAI2 = [80, "Trong khu: công viên sóng Royal Wave Park (tên vé VinWonders Wave Park) 18 ha, mở 30/4/2022, tắm được có mua vé: khu tạo sóng 5,4 ha, hồ Laguna 9,3 ha, bãi cát Sandy Park 1 ha. "
 + "Vé theo trang VinWonders (12/2025): người lớn 100.000 đ, trẻ dưới 1,4 m 70.000 đ; vé gộp cả công viên nước Ocean Park 3 150.000 đ, 100.000 đ (cùng trang có đoạn ghi 150.000–300.000 đ, nên hỏi giá trước khi đi); chèo kayak 100.000 đ/thuyền/giờ. "
 + "Công viên Silk Park dài khoảng 2,6 km, Empire Park 7,5 ha. Vincom Mega Mall Ocean City mở 10/2025, bệnh viện Vinmec Ocean Park 2 hoạt động từ 3/2026, Vinschool có học sinh từ năm học 2024–2025. "
 + "Khu bên cạnh: công viên nước và phố The Venice ở Ocean Park 3; biển hồ 6,1 ha, hồ Ngọc Trai 24,5 ha, VinUni ở Ocean Park 1.",
 [["Công viên sóng Royal Wave Park","18 ha, tắm được, có vé"],["Vé Wave Park","người lớn 100.000 đ, trẻ em 70.000 đ (12/2025)"],["Empire Park","7,5 ha"],["Vincom Mega Mall","mở 10/2025"],["Vinmec","từ 3/2026"]]];
const NGOAI3 = [72, "Trong khu: Paradise Bay 12,3 ha, mở 8/10/2022 (một nguồn 2026 ghi tên hiện nay là VinWonders Water Park): hồ nước mặn Tropical Lagoon 2,8 ha tắm được, bể bơi bốn mùa trong nhà, bể bơi chuẩn Olympic, chèo kayak. "
 + "Vé: giá cũ 6/2023 là 200.000 đ cho cư dân, 250.000 đ cho khách ngoài ngày thường; trang VinWonders (12/2025) ghi vé gộp Wave Park và Water Park 150.000 đ người lớn, 100.000 đ trẻ em. Giá đang áp dụng: liên hệ Nguyễn Tâm để được cập nhật. "
 + "Phố thương mại The Venice (Mega Grand World). Chưa có Vinschool trong khu. "
 + "Dùng chung với Ocean Park 2 bên kia Vành đai 3,5: công viên sóng 18 ha, Vincom Mega Mall (mở 10/2025), Vinmec (từ 3/2026), Vinschool.",
 [["Paradise Bay","12,3 ha, hồ nước mặn 2,8 ha tắm được"],["Vé","giá cũ 2023: cư dân 200.000 đ, khách 250.000 đ"],["Vincom, Vinmec, Vinschool","ở Ocean Park 2, kế bên"]]];
const INF = (extra) => [
 ["Cầu","Cầu Ngọc Hồi (Vành đai 3,5) nối Thanh Trì – Gia Lâm",8,"build:2027","khoảng 25,5% (10/2026), mục tiêu 7/2027"],
 ["Vành đai","Vành đai 4, cầu Mễ Sở qua sông Hồng",8,"build:2027","khoảng 50% (10/2026), dự kiến thông xe kỹ thuật 7–10/2027"],
 ["Cao tốc","Cao tốc Hà Nội – Hải Phòng",null,"run","đang khai thác"], ...extra,
 ["Đại học","Đại học VinUni (Ocean Park 1)",8,"run","đang hoạt động"],
 ["Khu công nghiệp","Các KCN Phố Nối, Như Quỳnh (Hưng Yên)",15,"run","đang hoạt động"]];
const INFRA2 = INF([["Thương mại","Vincom Mega Mall Ocean City",null,"run","trong khu, mở 10/2025"],["Y tế","Bệnh viện Vinmec Ocean Park 2",null,"run","trong khu, từ 3/2026"],["Giải trí","Công viên sóng Royal Wave Park 18 ha",null,"run","trong khu, mở 4/2022"]]);
const INFRA3 = INF([["Thương mại","Vincom Mega Mall Ocean City (Ocean Park 2)",null,"run","mở 10/2025"],["Y tế","Bệnh viện Vinmec Ocean Park 2",null,"run","từ 3/2026"],["Giải trí","Paradise Bay 12,3 ha",null,"run","trong khu, mở 10/2022"]]);
const VT = {op2:{km:"19,1 km",m:"36 phút",s:60}, op3:{km:"20 km",m:"37 phút",s:60}, lsb:{km:"20,3 km",m:"38 phút",s:55}};
const vitri = (v,t) => [v.s, `${t} Tới Hồ Gươm khoảng ${v.km}, khoảng ${v.m} lái xe (Google Maps 08/12/2026); giờ cao điểm lâu hơn.`, [["Tới Hồ Gươm",`khoảng ${v.km}, ${v.m}`],["Địa chỉ","Hưng Yên, giáp Hà Nội"]]];
const center = v => ({v:`Hồ Gươm khoảng ${v.m}`, s:`khoảng ${v.km} lái xe; giờ cao điểm lâu hơn`});
const QH = [80,"Hai mốc lớn cùng năm 2027: cầu Ngọc Hồi (Vành đai 3,5) khoảng 25,5%, cầu Mễ Sở và Vành đai 4 khoảng 50% (10/2026). Có thể trễ, không mua chỉ vì mốc này."];
const TANG = (s,t) => [s, t, [["Cầu Ngọc Hồi","mục tiêu 7/2027"],["Vành đai 4, cầu Mễ Sở","thông xe kỹ thuật 7–10/2027"]]];

/* ===== THẤP TẦNG ===== */
const LO = {
 op2:{
  CL:{"Liền kề":[[63,98],[6.3,9.1],[90,119],30,2,[7,15],4],"Shophouse":[[96,96],[8.6,8.6],[90,90],1,0],"Song lập":[[98,128],[8.6,14],[88,110],5,0]},
  SH:{"Liền kề":[[65,91],[7.25,9.8],[111,129],18,2,[9,30],6],"Shophouse":[[76,180],[13,28.46],[127,206],8,1],"Song lập":[[80,160],[12,20.8],[102,150],6,0]},
  CX:{"Liền kề":[[56,91],[6.6,10.5],[101,140],17,1,[7,17],9],"Shophouse":[[75,75],[8,8],[107,107],1,0],"Tứ lập":[[119,120],[13,13.6],[108,113],2,1],"Đơn lập":[[210,225],[35,48],[167,229],2,0]},
  SB:{"Liền kề":[[59,98],[7.1,10.5],[106,149],17,0,[8,14.5],3],"Shophouse":[[48,68],[5.95,8.7],[107,124],9,0,[6,15],4]},
  HA:{"Liền kề":[[48,78],[5.2,12],[106,160],14,3],"Đơn lập":[[195,195],[19.5,19.5],[100,100],2,0]},
  DD:{"Liền kề":[[56,80],[7,12],[121,150],6,0],"Shophouse":[[80,80],[10,10],[125,125],1,0],"Tứ lập":[[120,120],[13.9,15.8],[116,132],7,1],"Song lập":[[136,180],[21,22],[122,162],3,1],"Đơn lập":[[180,208],[23,25.5],[123,128],2,1]},
  KD:{"Liền kề":[[75,108],[9.3,12],[112,153],11,2],"Shophouse":[[75,150],[10.5,18.65],[114,176],15,0],"Song lập":[[150,150],[15.3,20],[102,133],21,6],"Đơn lập":[[332,332],[60,60],[181,181],0,0]},
  NT:{"Song lập":[[140,168],[21,33.81],[150,210],22,2],"Đơn lập":[[254,254],[53.34,53.34],[210,210],1,0]}
 },
 op3:{
  TD:{"Liền kề":[[60,80],[6,9.2],[100,125],5,1,[12,20],4],"Shophouse":[[60,60],[6.4,6.4],[107,107],1,0]},
  PB:{"Liền kề":[[56,85],[7.5,12.4],[124,148],8,1],"Shophouse":[[100,155],[11.5,36.32],[107,234],5,0,[20,35],3]},
  VX:{"Liền kề":[[90,90],[8.7,9.6],[97,107],6,0],"Shophouse":[[90,90],[15,15],[167,167],0,0],"Song lập":[[126,144],[13.5,16.9],[94,117],2,0],"Đơn lập":[[180,180],[22.4,22.4],[124,124],0,0]},
  VT:{"Liền kề":[[60,78],[7.5,11.7],[108,152],8,0],"Song lập":[[136,136],[16,16],[118,118],1,1]},
  TDG:{"Liền kề":[[70,98],[9.3,15.23],[133,203],3,0,[9,28],5],"Shophouse":[[75,100],[15.9,21.5],[182,215],1,0],"Song lập":[[153,153],[16.5,24],[108,157],3,0]},
  DN:{"Song lập":[[140,140],[15.6,15.6],[111,111],1,0],"Đơn lập":[[255,255],[28.56,28.56],[112,112],1,0]},
  AD:{"Liền kề":[[54,70],[6,10],[107,143],6,2],"Shophouse":[[140,140],[16.5,16.5],[118,118],1,0],"Tứ lập":[[120,120],[12.8,13.5],[107,113],5,1],"Đơn lập":[[182.56,182.56],[28.53,28.53],[156,156],1,0]},
  HD:{"Liền kề":null},
  FUL:{"Shophouse":[[115,136],[16.43,22],[142,184],8,0],"Tứ lập":[[154,156],[19,22],[123,141],1,1],"Song lập":[[150,218],[19.2,24.5],[115,147],13,0],"Đơn lập":[[255,380],[31.01,65.41],[124,214],17,0]}
 }};
const RALL = {op2:{"Liền kề":[[8,17],33],"Shophouse":[[10,30],8]}, op3:{"Liền kề":[[8,24],17],"Shophouse":[[10,35],19]}};
const NM = {op2:"Ocean Park 2", op3:"Ocean Park 3"};
const lowUnits = (id,k) => { const out = {}; for(const [u,x] of Object.entries(LO[id][k])){
  const ln = u.toLowerCase();
  if(!x){ out[u] = {a:null, k:"warn", t:u, kh:[80, `Chưa có tin ${ln} ghi rõ phân khu này có giá; ${TEL}.`, "0 tin có giá"], note:`Chưa có tin ${ln} ghi rõ phân khu này có giá; ${TEL}.`}; continue; }
  const [a,p,m,n,cut,r,rn] = x, all = RALL[id][u];
  const o = {a, g:{cn:p}, k: u==="Đơn lập" ? "bad" : n<4||u==="Shophouse"||cut>=Math.max(3,n*0.25) ? "warn" : "ok"};
  let t = `${n||"Không còn"} tin bán${n?"":", giá tin cũ"} ${rg(p)} tỷ (${rg(a)} m² đất, ${rg(m)} tr/m² đất)${cut?`, ${cut} tin cắt lỗ`:""}; `;
  if(k==="FUL") t += "chưa có tin cho thuê, phân khu chưa bàn giao xong.";
  else if(r){ o.r = r; o.rn = rn; t += `${rn} tin cho thuê ${rg(r)} triệu.`; }
  else if(all){ o.r = all[0]; o.rn = all[1]; o.rAll = "khu "+NM[id]; t += `ít tin cho thuê ghi rõ phân khu, dùng tin ${ln} cả ${NM[id]}: ${all[1]} tin ${rg(all[0])} triệu, tùy số tầng đã hoàn thiện, có thang máy hay không.`; }
  else t += `chưa có tin cho thuê ${ln}.`;
  if(n<4) t += " Ít tin, giá chỉ để tham khảo.";
  if(cut) o.cut = cut; o.note = t; out[u] = o;
 } return out; };
const FACES = [["Mặt hồ, công viên, ven sông",88,"view đẹp, giữ giá tốt nhất"],["Mặt đường lớn, trục kinh doanh",80,"kinh doanh được, ồn hơn"],["Đường nội khu",74,"yên tĩnh, hợp để ở"]];
const LT = (id,k,name,short,info,nice2,alias,o) => Object.assign({name, lo:true, per:0, short, info, nice2, alias, units:lowUnits(id,k), faces:FACES}, o||{});

function low(id, c){
 const B = clone(PR.op1), pay = B.pay;
 pay.perks = ["Mua trực tiếp CĐT: chính sách tháng 8–9/2026 ghi chiết khấu trả sớm 9%, hỗ trợ lãi 0% 18 tháng, vay 70%; hỏi chính sách hiện hành rồi so với giá mua lại"];
 pay.src = `Tin rao biệt thự, liền kề, shophouse Vinhomes ${NM[id]} trên Batdongsan 12/2026 (giá rao); lãi ưu đãi thị trường 12/2026`;
 pay.selfTxt = "Bạn tự vay ngân hàng phần còn thiếu. Căn chưa có sổ: hỏi ngân hàng có nhận thế chấp HĐMB không; bên bán đang vay thì phải tất toán trước.";
 PR[id] = Object.assign(B, {
  kinds:["lo"], updated:"31/12/2026", twWord:"phân khu", devWord:"của Vinhomes", handed:true, priceDate:"12/2026", priceLbl:"tin rao Batdongsan 12/2026", pay,
  fin:{loan:0.7, years:25, rates:[8.5,10,13], zeroTxt:"hỗ trợ lãi của CĐT chỉ áp dụng khi mua trực tiếp CĐT", note:"Mua lại nhà đất: ngân hàng có thể cho vay tới khoảng 70% giá định giá; căn chưa có sổ thì thế chấp HĐMB, hỏi ngân hàng trước."},
  nearbyArea:"thấp tầng Ocean City", nearbyNote:"Giá là giá rao trên Batdongsan (12/2026), đơn giá theo m² đất.", rentNote:"Batdongsan 12/2026",
  facesNote:"Mặt nhà theo tin rao và bản đồ khu; xem thực tế căn.",
  xd:[72,"Phần lớn bàn giao thô, hoàn thiện mặt ngoài: tính thêm tiền hoàn thiện bên trong (tin rao có căn đã làm 2 tầng, có căn đủ 5 tầng, thang máy).",[["Bàn giao","thô, hoàn thiện mặt ngoài"]]],
  qh:QH, chuky:[70,c.chuky], rr:c.rr, vonNote:"Mua lại nhà đất: ngân hàng thường cho vay tới khoảng 70%; căn chưa có sổ khó vay hơn.",
  gate:"Pháp lý: hỏi căn đã có sổ chưa; chưa có sổ thì mua bằng chuyển nhượng HĐMB có CĐT xác nhận", phapBadge:"Pháp lý: sổ hoặc HĐMB, tùy căn",
  bigHold:[2,"Biệt thự ít người bán gấp hơn, nhưng cả khu đang giảm giá rao."],
  who:{small:"Người mua lại liền kề, shophouse: gia đình muốn nhà đất tầm 7–14 tỷ, nhà đầu tư chờ hạ tầng 2027.", mid:"Người mua lại song lập, tứ lập: gia đình khá giả, nhiều thế hệ.", big:"Người mua lại đơn lập: chủ doanh nghiệp, gia đình tài chính rất mạnh. Tệp rất hẹp."},
  whoLive:{small:"Người mua lại liền kề: gia đình muốn nhà đất phía Đông Hà Nội với tổng tiền vừa.", mid:"Người mua lại song lập, tứ lập: gia đình khá giả, nhiều thế hệ.", big:"Người mua lại đơn lập: chủ doanh nghiệp, gia đình tài chính rất mạnh. Tệp rất hẹp."}
 }, c.pr);
 delete PR[id].linkTw;
 const p = get(id); if(!p) return;
 p.alias = (p.alias||[]).filter(a=>!/grand coast|eraland/.test(a));
 p.comp = c.comp; p.conf = "Trung bình"; p.s = c.s; p.big = c.big; p.text = c.text; p.fit = c.fit; p.risk = c.prisk; p.src = c.pr.src;
 p.u = {sale:c.sale, rentN:c.rentN, units:c.u};
}

const C1 = ["Vinhomes Ocean Park 1","Thấp tầng bán lại","150–400 tr/m² đất","cao","Khu đã đông dân nhất Ocean City, thuộc Hà Nội.","Gia Lâm, Hà Nội"];
const CF = ["The Fullton (CapitaLand)","Song lập, đơn lập","112–204 tr/m² đất","cao","Khu đóng của CapitaLand trong Ocean Park 3, cao cấp hơn, chưa xác nhận bàn giao.","Ocean Park 3, Hưng Yên"];
low("op2", {
 comp:[["Vinhomes Ocean Park 3","Liền kề","107–148 tr/m² đất","ngang","Sát bên, cư dân thưa hơn; công ty sở hữu dự án đổi chủ 12/2025.","Văn Giang, Hưng Yên"],["Vinhomes Ocean Park 3","Song lập 140–156 m²","14–23,8 tỷ/căn","ngang","Cùng tầm tiền song lập Ocean Park 2.","Văn Giang, Hưng Yên"],C1,CF],
 sale:289, rentN:67,
 u:{"Liền kề":{p:[6.65,12],r:[8,17],k:"ok"},"Shophouse":{p:[7.5,14.66],r:[10,30],k:"warn"},"Song lập":{p:[14.1,27.61],k:"warn"},"Tứ lập":{p:[13,16],k:"warn"},"Đơn lập":{p:[19.7,53.34],k:"bad"}},
 chuky:"Giá rao thấp tầng Ocean Park 2 giảm khoảng 22,7% trong 12 tháng, khoảng 1/9 tin ghi cắt lỗ: người có tiền sẵn trả giá được. Lãi vay thả nổi khoảng 13–16%/năm. Không mặc định giá giảm là đáy.",
 rr:[76,"Đã bàn giao phần lớn: rủi ro chính là căn chưa có sổ, khoản vay của bên bán, phần tự hoàn thiện; cư dân còn thưa ở một số phân khu."],
 pr:{
  short:"OP2", handover:"bàn giao từ 9/2022", handoverShort:"8 phân khu bàn giao 2022–2024 theo duanvinhomes.vn; Đảo Dừa có nguồn 2/2026 ghi đang bàn giao đợt cuối",
  altTxt:"liền kề Chà Là, Sao Biển thay cho Ngọc Trai, hoặc căn hộ Masterise trong khu",
  nearby:[{n:"Thấp tầng Vinhomes Ocean Park 1",at:"Gia Lâm, Hà Nội",km:5,st:"Đã bàn giao, đã đông dân",m:[150,400],p2:null,r2:null,tip:"Đông dân nhất Ocean City, giá cao hơn nhiều."},
   {n:"Thấp tầng Vinhomes Ocean Park 3",at:"Văn Giang, Hưng Yên",km:2,st:"Đã bàn giao phần lớn",m:[107,150],p2:null,r2:null,tip:"Sát bên, cùng tầm giá, cư dân thưa hơn."}],
  nbRead:"Đơn giá rao thấp tầng Ocean Park 2 so với thấp tầng trong Ocean City (bình quân khoảng {avg} tr/m² đất): từ {lo} tới {hi}. Rẻ hơn Ocean Park 1 vì cư dân còn thưa và thuộc Hưng Yên.",
  zone:"Thấp tầng Ocean Park 2 gồm 8 phân khu, khoảng 12.641 căn: Chà Là, San Hô, Cọ Xanh, Sao Biển, Hải Âu (khu mở), Kinh Đô Ánh Sáng (kinh doanh), Ngọc Trai, Đảo Dừa (khu đóng). Đã bàn giao phần lớn",
  pm:[105,210], pmCmp:[105,210], pmNote:"đơn giá rao thấp tầng Ocean Park 2 khoảng 105–210 triệu/m² đất (Batdongsan 12/2026), tùy phân khu, loại nhà", pmTxt:"khoảng 105–210 tr/m² đất",
  giaMets:[["Liền kề (rao)","khoảng 6,65–12 tỷ, 106–135 tr/m²"],["Shophouse (rao)","khoảng 7,5–14,7 tỷ"],["Song lập (rao)","khoảng 14–28 tỷ"],["Đơn lập (rao)","khoảng 20–53 tỷ"]],
  towers:{
   CL:LT("op2","CL","Phân khu Chà Là","khu mở phía Nam, liền kề rẻ nhất","Khoảng 1.801 căn trên 26,5 ha (có nguồn ghi 1.862), hầu hết liền kề, dọc đại lộ Ngọc Trai, đối diện chung cư MIK. Bàn giao sớm nhất khu, từ 9/2022. Tin rao 12/2026: khoảng 36 tin bán, 5 tin cho thuê, 2 tin cắt lỗ.","liền kề gần công viên hoặc đối diện khu căn hộ",["cha la"]),
   SH:LT("op2","SH","Phân khu San Hô","ôm công viên sóng Royal Wave Park","Khoảng 2.168 căn trên 39 ha, chủ yếu liền kề, shophouse, sát công viên sóng. Trục Đại lộ San Hô kinh doanh khách du lịch. Tin rao 12/2026: khoảng 34 tin bán, 3 tin cho thuê, 3 tin cắt lỗ.","liền kề gần công viên sóng nhưng không sát mặt đường lớn",[]),
   CX:LT("op2","CX","Phân khu Cọ Xanh","khu mở phía Tây, gần cao tốc","Khoảng 2.326 căn, dọc Silk Park và cao tốc Hà Nội – Hải Phòng, lối ra Hà Nội nhanh. Có đơn lập ven sông. Tin rao 12/2026: khoảng 23 tin bán, 4 tin cho thuê, 2 tin cắt lỗ.","liền kề nhìn Silk Park, xa cao tốc",["co xanh"]),
   SB:LT("op2","SB","Phân khu Sao Biển","khu mở, đông căn nhất, gần Empire Park","Khoảng 2.402 căn trên 35 ha, đông nhất khu, cạnh Empire Park và quảng trường Kinh Đô Ánh Sáng. Hầu hết liền kề, shophouse. Tin rao 12/2026: khoảng 27 tin bán, 8 tin cho thuê.","liền kề gần Empire Park, Vinschool",[]),
   HA:LT("op2","HA","Phân khu Hải Âu","khu mở phía Tây Nam, dọc Silk Park","Khoảng 1.372 căn trên 21,5 ha, dọc công viên Silk Park. Tin rao ghi rõ Hải Âu: 17 tin bán, 3 tin cắt lỗ, 1 tin cho thuê.","liền kề nhìn Silk Park",[]),
   DD:LT("op2","DD","Phân khu Đảo Dừa","khu đóng ven sông, nhiều tứ lập","Khoảng 1.461 căn trên 24,6 ha, 9 dãy Đảo Dừa 01–09, có cổng an ninh riêng, nhiều tứ lập nhất khu. Có nguồn 2/2026 ghi đang bàn giao đợt cuối: hỏi rõ căn đã nhận nhà chưa. Tin rao 12/2026: khoảng 17 tin bán, 1 tin cho thuê, 3 tin cắt lỗ.","tứ lập, liền kề trong khu đóng, ven sông",["dao dua"]),
   KD:LT("op2","KD","Phân khu Kinh Đô Ánh Sáng","trục quảng trường, kinh doanh","Khoảng 724 căn quanh quảng trường và Kingdom Avenue, nhiều shophouse, song lập 150 m². Tin rao 12/2026: khoảng 47 tin bán, 8 tin cắt lỗ. Song lập có tin ghi giá gốc 21 tỷ, bán 14,5 tỷ.","song lập 150 m² dưới 120 tr/m², shophouse sát quảng trường",["kinh do anh sang","kinh do"]),
   NT:LT("op2","NT","Phân khu Ngọc Trai","khu đóng ven sông, chỉ biệt thự, đắt nhất","Khoảng 387 biệt thự (312 song lập, 75 đơn lập), khu đóng, an ninh 24/7, ít căn nhất và đắt nhất Ocean Park 2. Tin rao 12/2026: khoảng 24 tin bán, 2 tin cho thuê, 2 tin cắt lỗ.","song lập ven sông, căn góc",[])
  },
  phap:[80,"Vinhomes làm CĐT, sở hữu lâu dài. Sổ cấp dần theo từng căn: có căn đã có sổ thì công chứng sang tên, căn chưa có thì chuyển nhượng HĐMB có CĐT xác nhận. Một nguồn ghi trong khu có 88,8 ha đất thuê tới 30/12/2070: hỏi rõ căn thương mại.",[["Hình thức","sang tên sổ hoặc chuyển nhượng HĐMB"],["Chủ đầu tư","Vinhomes"]]],
  vitri:vitri(VT.op2,"Văn Giang, Hưng Yên, cạnh cao tốc Hà Nội – Hải Phòng và Vành đai 3,5, cách Ocean Park 1 khoảng 5 km."), center:center(VT.op2), infra:INFRA2, ngoai:NGOAI2,
  noi:[80,"Tiện ích chung đã vận hành: công viên sóng 18 ha, Empire Park 7,5 ha, Silk Park, Vincom, Vinmec, Vinschool. Ngọc Trai, Đảo Dừa là khu đóng có cổng riêng."],
  cd:[66,"Cư dân đang hình thành sau khoảng 4 năm: gia đình trẻ, người làm ở Hưng Yên, phía Đông Hà Nội; cuối tuần đông khách du lịch quanh công viên sóng."],
  lapnay:[58,"Đã bàn giao từ 2022, một nguồn ghi hơn 5.500 căn đã có người ở hoặc khai thác trong khoảng 12.641 căn; còn nhiều căn để trống, chưa hoàn thiện bên trong."],
  laptl:[70,"Vincom, Vinmec, Vinschool đã mở, thêm 5 dự án căn hộ nhận nhà từ 12/2026 tới 2029: dân sẽ đông dần."],
  gia:[66,"Giá rao 12/2026: liền kề khoảng 6,65–12 tỷ (106–135 tr/m² đất), song lập khoảng 14–28 tỷ, đơn lập khoảng 20–53 tỷ. Chà Là rẻ nhất, Ngọc Trai đắt nhất. Giá rao cả khu giảm khoảng 22,7% trong 12 tháng."],
  giaBig:"Đơn lập: ít người đủ tiền mua, bán lâu.", tk:[52,"Khoảng 289 tin bán và 67 tin cho thuê thấp tầng cùng lúc, thêm Ocean Park 3 sát bên: bán lại phải cạnh tranh giá."],
  khanTxt:[36,"Khoảng 12.641 căn thấp tầng, Ocean Park 3 sát bên thêm khoảng 8.458 căn: nguồn cung cùng loại rất lớn. Riêng Ngọc Trai chỉ 387 căn."],
  nice2:"căn góc, gần công viên hoặc hồ", tang:TANG(66,"Nhìn 3–5 năm: hai cây cầu và Vành đai 4 dự kiến 2027 rút ngắn đường vào Hà Nội. Bù lại nguồn cung rất lớn, giá rao đang giảm."),
  giugia:[50,"Giá rao giảm khoảng 22,7% trong 12 tháng, khoảng 34 trong 289 tin ghi cắt lỗ: chưa giữ giá."],
  buy:[["ok","Liền kề Sao Biển 59–98 m² khoảng 7,1–10,5 tỷ: 17 tin bán, 30 ngày gần nhất chưa có tin cắt lỗ, gần Empire Park."],["ok","Liền kề Chà Là khoảng 6,3–9,1 tỷ: rẻ nhất khu, tổng tiền dễ mua bán nhất."],["warn","Song lập Kinh Đô 150 m² khoảng 15,3–20 tỷ: đơn giá 102–133 tr/m², 6/21 tin cắt lỗ, chỉ mua khi trả được giá thấp."],["warn","Shophouse: chỉ mua khi đã thấy khách thuê thật và tiền thuê."],["bad","Đơn lập khoảng 20–60 tỷ: ít người mua lại, khó bán nhanh."]],
  risk:["Hỏi căn đã có sổ chưa, bên bán còn nợ ngân hàng không; chưa có sổ thì phải có CĐT xác nhận chuyển nhượng.",{cash:"Trả thẳng: chỉ thanh toán phần lớn khi công chứng sang tên hoặc CĐT đã xác nhận chuyển nhượng.",loan:"Mua lại không có hỗ trợ lãi của CĐT: bạn chịu lãi ngân hàng ngay; giá định giá có thể thấp hơn giá mua."},"Tính thêm tiền hoàn thiện bên trong: nhà thô và nhà đã làm 5 tầng có thang máy chênh nhau nhiều.","Lợi suất thuê thấp (khoảng 1–2%/năm): không mua thấp tầng để lấy dòng tiền."],
  pick:"Để ở: liền kề Sao Biển gần Empire Park hoặc Đảo Dừa nếu thích khu đóng. Tầm tiền thấp: Chà Là. Cần biệt thự: song lập Kinh Đô 150 m², nhiều tin cắt lỗ, trả giá mạnh. Ngọc Trai đẹp nhất nhưng đắt nhất.",
  src:[["Batdongsan – bán biệt thự, liền kề Ocean Park 2 (xem 31/12/2026)",BDS("ban-nha-biet-thu-lien-ke-vinhomes-ocean-park-2")],["Batdongsan – bán shophouse Ocean Park 2",BDS("ban-shophouse-nha-pho-thuong-mai-vinhomes-ocean-park-2")],["Batdongsan – cho thuê biệt thự, liền kề Ocean Park 2",BDS("cho-thue-nha-biet-thu-lien-ke-vinhomes-ocean-park-2")],["Batdongsan – cho thuê shophouse Ocean Park 2",BDS("cho-thue-shophouse-nha-pho-thuong-mai-vinhomes-ocean-park-2")],S_PK2,S_EMP,S_VE]
 },
 s:S([66,"Liền kề khoảng 106–135 tr/m² đất, giá rao đã giảm khoảng 22,7% trong 12 tháng.",[["Liền kề (rao)","khoảng 6,65–12 tỷ"],["Song lập (rao)","khoảng 14–28 tỷ"]]],[36,"Khoảng 12.641 căn, Ocean Park 3 sát bên thêm khoảng 8.458 căn.",[["Tin rao bán thấp tầng","khoảng 289 tin (31/12/2026)"]]],[52,"Cư dân đang tăng nhưng chưa dày, người bán phải cạnh tranh giá.",[["Tin cho thuê / tin bán","66 / 289"],["Tin cắt lỗ","khoảng 34 tin"]]],TANG(68,"Hạ tầng có mốc rõ năm 2027, nguồn cung lớn kìm giá."),[66,"Liền kề dưới 10 tỷ nhiều căn để chọn.",[["Liền kề Chà Là","khoảng 6,3–9,1 tỷ"]]],[80,"Đã bàn giao phần lớn; kiểm tra sổ từng căn.",[["Tình trạng","bàn giao từ 9/2022"]]],[38,"Liền kề thuê khoảng 8–17 triệu/tháng, không bù được lãi vay.",[["Thuê liền kề","khoảng 7,5–20 triệu/tháng (35 tin)"],LAI]]),
 big:"CÂN NHẮC, chọn đúng căn: liền kề Sao Biển, Chà Là, song lập Kinh Đô giá dưới mặt bằng, vay ít.",
 text:"Vincom, Vinmec, Vinschool, công viên sóng đã mở nên sống được ngay, hạ tầng 2027 là câu chuyện thật. Bù lại nguồn cung quá lớn và giá rao đang giảm: chỉ mua khi trả được giá tốt và giữ được 3–5 năm.",
 fit:fit("Có cửa nếu mua dưới mặt bằng và giữ qua mốc hạ tầng 2027.","Không phù hợp: tiền thuê liền kề quá thấp so với giá mua.","Hợp nếu làm việc phía Đông Hà Nội hoặc Hưng Yên: tiện ích đã có đủ.","Giữ dài được, nhưng giá đang điều chỉnh."),
 prisk:["Giá rao thấp tầng giảm khoảng 22,7% trong 12 tháng.","Nguồn cung rất lớn, Ocean Park 3 sát bên.","Cầu Ngọc Hồi, Vành đai 4 có thể trễ mốc 2027."]
});

const OV_FUL = {devWord:"của CapitaLand", handed:false, handover:"đợt 1 quý IV/2026, đợt 2 quý IV/2027", handoverShort:"mốc công bố; chưa có tin bàn giao chính thức, đợt 1 có thể sang quý I/2027",
 buyWord:"Mua", priceWord:"giá rao", priceLbl:"tin rao Batdongsan 12/2026",
 lapnay:[46,"Tới 24/12/2026 chưa có thông tin bàn giao chính thức: đợt 1 The Fullton Edition mốc quý IV/2026, có thể sang quý I/2027; đợt 2 The Fullton Regal dự kiến quý IV/2027."],
 phap:[74,"CĐT riêng (CapitaLand và Far East Organization), không phải Vinhomes. Sở Xây dựng Hưng Yên xác nhận 349 căn đủ điều kiện bán (7/2026); đất đang thế chấp VietinBank, phải giải chấp từng căn trước khi ký HĐMB. Thời hạn sở hữu xem đúng trong HĐMB.",[["Hình thức","mua CĐT hoặc chuyển nhượng HĐMB"],["Đủ điều kiện bán","349 căn (7/2026)"]]],
 cdt:[84,"CapitaLand (Singapore) và Far East Organization: đã bàn giao nhiều dự án ở Hà Nội, TP.HCM.",[["Phát triển","CapitaLand, Far East Organization"]]],
 xd:[80,"Một số nguồn ghi bàn giao hoàn thiện mặt ngoài, thô bên trong, nguồn khác ghi bán hoàn thiện: xem danh mục trong HĐMB.",[["Bàn giao","theo HĐMB"]]],
 gate:"Pháp lý: xem thư giải chấp của ngân hàng cho đúng căn và HĐMB trước khi trả tiền", phapBadge:"Pháp lý: HĐMB, chưa bàn giao"};

low("op3", {
 comp:[["Vinhomes Ocean Park 2","Liền kề","106–135 tr/m² đất","ngang","Sát bên, có Vincom, Vinmec, Vinschool ngay trong khu.","Văn Giang, Hưng Yên"],["Vinhomes Ocean Park 2","Song lập 140–160 m²","14,1–27,6 tỷ/căn","ngang","Cùng tầm tiền, cư dân đông hơn.","Văn Giang, Hưng Yên"],C1],
 sale:134, rentN:40,
 u:{"Liền kề":{p:[7.4,13.5],r:[8,24],k:"ok"},"Shophouse":{p:[11.5,18.53],r:[10,35],k:"warn"},"Song lập":{p:[14,23.8],k:"warn"},"Tứ lập":{p:[12.8,13.5],k:"warn"},"Đơn lập":{p:[28.53,52.68],k:"bad"}},
 chuky:"Giá rao thấp tầng Ocean Park 3 giảm khoảng 17,9% trong 12 tháng: người có tiền sẵn trả giá được. Lãi vay thả nổi khoảng 13–16%/năm. Không mặc định giá giảm là đáy.",
 rr:[68,"Vinhomes đã chuyển nhượng toàn bộ vốn ở công ty sở hữu dự án (CTCP Đại An) tháng 12/2025, bên mua không công bố: hỏi văn bản ai chịu trách nhiệm cấp sổ, chính sách cho đúng căn. Một số phân khu cư dân còn thưa."],
 pr:{
  short:"OP3", handover:"bàn giao từ 10/2023", handoverShort:"Thời Đại từ 10/2023, các phân khu khác phần lớn 2023–2025; Đảo Ngọc bán đợt cuối; The Fullton đợt 1 dự kiến quý IV/2026",
  altTxt:"liền kề Thời Đại, Ánh Dương thay cho Phố Biển, hoặc Ocean Park 2 sát bên",
  nearby:[{n:"Thấp tầng Vinhomes Ocean Park 2",at:"Văn Giang, Hưng Yên",km:2,st:"Đã bàn giao phần lớn",m:[105,160],p2:null,r2:null,tip:"Sát bên, có Vincom, Vinmec, Vinschool ngay trong khu."},
   {n:"Thấp tầng Vinhomes Ocean Park 1",at:"Gia Lâm, Hà Nội",km:8,st:"Đã bàn giao, đã đông dân",m:[150,400],p2:null,r2:null,tip:"Đông dân nhất Ocean City, giá cao hơn nhiều."}],
  nbRead:"Đơn giá rao thấp tầng Ocean Park 3 so với thấp tầng trong Ocean City (bình quân khoảng {avg} tr/m² đất): từ {lo} tới {hi}. Ngang Ocean Park 2, rẻ hơn Ocean Park 1.",
  zone:"Thấp tầng Ocean Park 3 rộng khoảng 294 ha, khoảng 8.458 căn: Thời Đại, Phố Biển, Vịnh Tây, Vịnh Thiên Đường, Ánh Dương, Hải Đăng (khu mở), Vịnh Xanh, Đảo Ngọc (khu đóng), thêm The Fullton của CapitaLand",
  pm:[107,200], pmCmp:[107,200], pmNote:"đơn giá rao thấp tầng Ocean Park 3 khoảng 107–200 triệu/m² đất (Batdongsan 12/2026), tùy phân khu, loại nhà", pmTxt:"khoảng 107–200 tr/m² đất",
  giaMets:[["Liền kề (rao)","khoảng 7,4–13,5 tỷ, 107–148 tr/m²"],["Shophouse (rao)","khoảng 11,5–18,5 tỷ"],["Song lập (rao)","khoảng 14–24 tỷ"],["The Fullton (rao)","khoảng 16,4–65 tỷ"]],
  towers:{
   TD:LT("op3","TD","Phân khu Thời Đại","khu mở, bàn giao sớm nhất, tổng tiền thấp","Khoảng 1.313 căn trên 16,5 ha, phân khu mở bán đầu tiên, bàn giao từ 10/2023, gần Paradise Bay. Tin rao 12/2026: khoảng 6 tin bán, 4 tin cho thuê 12–20 triệu (nhà 5 tầng có thang máy 20 triệu).","liền kề đã hoàn thiện, gần Paradise Bay",[]),
   PB:LT("op3","PB","Phân khu Phố Biển","khu mở, trục shophouse gần Paradise Bay","Khoảng 1.226 căn (có nguồn ghi 1.100), nhà phố, shophouse gần Paradise Bay, phần lớn đã bàn giao. Tin rao 12/2026: khoảng 15 tin bán, 3 tin cho thuê shophouse 20–35 triệu.","liền kề gần Paradise Bay",["pho bien"]),
   VX:LT("op3","VX","Phân khu Vịnh Xanh","khu đóng ven hồ, kiểu Hy Lạp","Khu đóng ven hồ kiểu Hy Lạp, đã bàn giao, có người mua bán lại. Số căn: chưa có nguồn xác nhận. Tin rao 12/2026: khoảng 7 tin bán, chưa có tin cho thuê.","song lập nhìn hồ, công viên",["vinh xanh"]),
   VT:LT("op3","VT","Phân khu Vịnh Tây","khu mở, liền kề 60–78 m²","Khoảng 940 căn theo một nguồn (chưa kiểm chứng được), đã bàn giao. Tin rao 12/2026: khoảng 7 tin bán, 1 tin cho thuê.","liền kề gần công viên",["vinh tay"]),
   TDG:LT("op3","TDG","Phân khu Vịnh Thiên Đường","khu mở quanh Paradise Bay, nhiều tin cho thuê nhất","Quanh Paradise Bay, phần lớn đã bàn giao 2023–2025. Nhiều tin cho thuê nhất Ocean Park 3: 5 tin, nhà 5 tầng có thang máy khoảng 16–28 triệu. Tin bán khoảng 14 tin.","liền kề đã hoàn thiện, gần Paradise Bay",["vinh thien duong","thien duong"]),
   DN:LT("op3","DN","Phân khu Đảo Ngọc","khu đóng, biệt thự, bán đợt cuối","Khu đóng 26,37 ha, 547 căn: 99 đơn lập, 260 song lập, 188 shophouse. Đang bán đợt cuối, chưa có mốc bàn giao theo đợt: hỏi rõ từng căn. Tin rao ghi rõ Đảo Ngọc chỉ 2 tin.","song lập nhìn mặt nước",["dao ngoc"]),
   AD:LT("op3","AD","Phân khu Ánh Dương","khu mở, liền kề, tứ lập tổng tiền vừa","Quanh Paradise Bay, đã có căn nhận nhà và cho thuê; một nguồn ghi vài khối bàn giao quý III/2026 và quý I/2027: hỏi đúng căn. Tin rao 12/2026: khoảng 18 tin bán, 3 tin cắt lỗ, 3 tin cho thuê.","liền kề, tứ lập gần công viên",[]),
   HD:LT("op3","HD","Phân khu Hải Đăng","khu mở kiểu Hà Lan, ven sông Bắc Hưng Hải","Ven sông Bắc Hưng Hải, gần Như Quỳnh, kiến trúc kiểu Hà Lan, phần lớn đã bàn giao. Chưa có tin rao nào ghi rõ Hải Đăng có giá.","căn nhìn sông",[]),
   FUL:LT("op3","FUL","The Fullton (CapitaLand)","khu đóng 25 ha của CapitaLand, cao cấp nhất","Khu thấp tầng 25 ha của CapitaLand và Far East Organization trong Ocean Park 3: đợt 1 The Fullton Edition 342 căn trên 12 ha, đợt 2 The Fullton Regal khoảng 350 căn. Tin rao 12/2026: khoảng 39 tin bán, có tin cắt lỗ 1–5 tỷ ở đợt 1; đợt 2 có tin từ 110–119 tr/m² đất.","song lập đợt 2 dưới 120 tr/m² đất, gần công viên nội khu",["the fullton","fullton","capitaland","fullton regal","fullton edition"],{ov:OV_FUL,cpshFee:null,dev:"CapitaLand"})
  },
  phap:[74,"Thấp tầng được cấp sổ đỏ lâu dài, cấp dần theo từng căn. Lưu ý: tháng 12/2025 Vinhomes chuyển nhượng toàn bộ vốn ở CTCP Đại An (công ty sở hữu dự án), bên mua không công bố; dự án vẫn bán dưới tên Vinhomes. Hỏi văn bản xác nhận ai cấp sổ, ai xác nhận chuyển nhượng.",[["Hình thức","sang tên sổ hoặc chuyển nhượng HĐMB"],["Công ty sở hữu dự án","CTCP Đại An"]]],
  cdt:[80,"Vinhomes phát triển, đã bàn giao phần lớn. Từ 12/2025 Vinhomes không còn vốn ở công ty sở hữu dự án (CTCP Đại An), nên hỏi rõ trách nhiệm sau bán hàng.",[["Phát triển","Vinhomes"],["Công ty sở hữu dự án","CTCP Đại An, đổi chủ 12/2025"]]],
  vitri:vitri(VT.op3,"Văn Giang, Hưng Yên, đối diện Ocean Park 2 qua Vành đai 3,5."), center:center(VT.op3), infra:INFRA3, ngoai:NGOAI3,
  noi:[76,"Tiện ích trong khu: Paradise Bay 12,3 ha có hồ nước mặn 2,8 ha tắm được, bể bơi bốn mùa, bể chuẩn Olympic. Vịnh Xanh, Đảo Ngọc, The Fullton là khu đóng."],
  cd:[58,"Cư dân thưa hơn Ocean Park 2; người mua phần lớn là nhà đầu tư, gia đình về ở đang tăng dần."],
  lapnay:[50,"Bàn giao từ 10/2023, nhiều căn còn trống hoặc chưa hoàn thiện bên trong."],
  laptl:[64,"Dùng chung Vincom, Vinmec, Vinschool ở Ocean Park 2; thêm Masteri Era Landmark (2027), The CityOn (2030) sẽ kéo dân về."],
  gia:[64,"Giá rao 12/2026: liền kề khoảng 7,4–13,5 tỷ (107–148 tr/m² đất), song lập khoảng 14–24 tỷ; The Fullton khoảng 16,4–65 tỷ. Giá rao giảm khoảng 17,9% trong 12 tháng."],
  giaBig:"Đơn lập: ít người đủ tiền mua, bán lâu.", tk:[45,"Khoảng 134 tin bán, chưa kể khoảng 39 tin The Fullton; người mua tiếp theo chủ yếu là nhà đầu tư nên bán lại chậm."],
  khanTxt:[30,"Khoảng 8.458 căn, Ocean Park 2 sát bên thêm khoảng 12.641 căn: nguồn cung cùng loại rất lớn."],
  nice2:"căn đã hoàn thiện, gần Paradise Bay hoặc công viên", tang:TANG(64,"Nhìn 3–5 năm: cùng hưởng hạ tầng 2027 với Ocean Park 2. Bù lại cư dân thưa hơn, nguồn cung lớn."),
  giugia:[48,"Giá rao giảm khoảng 17,9% trong 12 tháng: chưa giữ giá."],
  buy:[["ok","Liền kề Vịnh Thiên Đường khoảng 9,3–15,2 tỷ: nhiều tin cho thuê nhất khu (9–28 triệu), gần Paradise Bay."],["ok","Liền kề Thời Đại khoảng 6–9,2 tỷ: bàn giao sớm nhất, tổng tiền thấp."],["ok","Tứ lập Ánh Dương 120 m² khoảng 12,8–13,5 tỷ: đơn giá khoảng 107–113 tr/m² đất."],["warn","Shophouse: 19 tin cho thuê khoảng 10–35 triệu, chỉ mua khi đã có khách thuê thật."],["warn","The Fullton: khu đóng cao cấp, nhưng có tin cắt lỗ đợt 1, chưa có tin bàn giao chính thức."],["bad","Đơn lập: ít người mua lại, khó bán nhanh."]],
  risk:["Hỏi văn bản: ai xác nhận chuyển nhượng, ai cấp sổ sau khi công ty sở hữu dự án đổi chủ 12/2025.",{cash:"Trả thẳng: chỉ thanh toán phần lớn khi công chứng sang tên hoặc CĐT đã xác nhận chuyển nhượng.",loan:"Mua lại không có hỗ trợ lãi của CĐT: bạn chịu lãi ngân hàng ngay; giá định giá có thể thấp hơn giá mua."},"Tính thêm tiền hoàn thiện bên trong: nhà thô và nhà đã làm 5 tầng có thang máy chênh nhau nhiều.","Lợi suất thuê thấp (khoảng 1–2%/năm): không mua thấp tầng để lấy dòng tiền."],
  pick:"Để ở: liền kề đã hoàn thiện ở Thời Đại hoặc Vịnh Thiên Đường, gần Paradise Bay. Thích khu đóng: song lập Vịnh Xanh. Trước khi cọc, so với căn cùng giá ở Ocean Park 2 vì bên đó tiện ích đủ hơn.",
  src:[["Batdongsan – bán biệt thự, liền kề Ocean Park 3 (xem 31/12/2026)",BDS("ban-nha-biet-thu-lien-ke-vinhomes-ocean-park-3")],["Batdongsan – bán shophouse Ocean Park 3",BDS("ban-shophouse-nha-pho-thuong-mai-vinhomes-ocean-park-3")],["Batdongsan – cho thuê biệt thự, liền kề Ocean Park 3",BDS("cho-thue-nha-biet-thu-lien-ke-vinhomes-ocean-park-3")],["Batdongsan – cho thuê shophouse Ocean Park 3",BDS("cho-thue-shophouse-nha-pho-thuong-mai-vinhomes-ocean-park-3")],["Batdongsan – bán The Fullton",BDS("ban-nha-biet-thu-lien-ke-the-fullton")],S_PK3,S_PL3,S_TT,S_FUL,S_CH3,S_VE]
 },
 s:S([64,"Liền kề khoảng 107–148 tr/m² đất, ngang Ocean Park 2; giá rao giảm khoảng 17,9% trong 12 tháng.",[["Liền kề (rao)","khoảng 7,4–13,5 tỷ"],["Song lập (rao)","khoảng 14–24 tỷ"]]],[30,"Nguồn cung thấp tầng rất lớn.",[["Thấp tầng","khoảng 8.458 căn"],["Tin rao bán","khoảng 134 tin, chưa kể The Fullton"]]],[45,"Cư dân thưa hơn Ocean Park 2, người mua tiếp theo chủ yếu là nhà đầu tư.",[["Tin cho thuê / tin bán","42 / 134"]]],TANG(65,"Hưởng cùng hạ tầng 2027 với Ocean Park 2."),[60,"Liền kề Thời Đại, Ánh Dương tổng tiền vừa.",[["Liền kề Thời Đại","khoảng 7,4–8 tỷ"]]],[74,"Sổ đỏ lâu dài, cấp dần; công ty sở hữu dự án đổi chủ 12/2025.",[["Tình trạng","bàn giao phần lớn"]]],[36,"Liền kề thuê khoảng 8–24 triệu/tháng, không bù được lãi vay.",[["Thuê liền kề","khoảng 8–20 triệu/tháng (15 tin)"],LAI]]),
 big:"CÂN NHẮC, chọn đúng căn: liền kề Thời Đại, Vịnh Thiên Đường đã hoàn thiện, giá dưới Ocean Park 2, vay ít.",
 text:"Có Paradise Bay tắm được, cùng hưởng hạ tầng 2027. Bù lại cư dân thưa hơn Ocean Park 2, nguồn cung lớn, và công ty sở hữu dự án đã đổi chủ 12/2025 nên phải hỏi kỹ giấy tờ.",
 fit:fit("Có cửa nếu mua rẻ hơn Ocean Park 2 và giữ qua 2027.","Không phù hợp: tiền thuê liền kề quá thấp so với giá mua.","Hợp nếu làm việc ở Hưng Yên, phía Đông Hà Nội và chọn khu đã có người ở.","Giữ dài được, nhưng giá đang điều chỉnh."),
 prisk:["Công ty sở hữu dự án đổi chủ 12/2025, bên mua không công bố.","Giá rao giảm khoảng 17,9% trong 12 tháng.","Cư dân thưa, nguồn cung rất lớn."]
});

/* The Fullton: lời khuyên, rủi ro, cách trả riêng, không dùng chính sách của Vinhomes */
Object.assign(OV_FUL, {
 pick:"Song lập đợt 2 (Fullton Regal) có tin từ 110–119 tr/m² đất, chờ tới quý IV/2027; đợt 1 (Fullton Edition) ưu tiên tin cắt lỗ thật, gần công viên nội khu. Luôn so với song lập Ngọc Trai, Vịnh Xanh trong Ocean City.",
 risk:["Đất đang thế chấp VietinBank: đòi thư giải chấp đúng căn trước khi ký HĐMB.","Căn bán lại: xem HĐMB gốc, số tiền bên bán đã đóng, xác nhận chuyển nhượng của CĐT.",{cash:"Trả thẳng: chỉ thanh toán phần lớn khi đã ký chuyển nhượng HĐMB có CĐT xác nhận.",loan:"Hỏi ngân hàng có nhận thế chấp HĐMB The Fullton không; tự vay thì chịu lãi ngay, chưa có tiền thuê."},"Mốc đợt 1 quý IV/2026, chưa có thông tin bàn giao chính thức: hỏi tiến độ đúng căn.","Tệp người mua lại hẹp vì tổng tiền từ khoảng 16 tỷ."],
 nice2:"song lập gần công viên nội khu", fin:Object.assign({}, PR.op3.fin, {zeroTxt:"hỗ trợ lãi (nếu có) theo chính sách CapitaLand, chỉ khi mua trực tiếp CĐT", note:"The Fullton chưa có sổ: vay thì thế chấp HĐMB, hỏi ngân hàng trước."}),
 rr:[66,"Chưa xác nhận đã bàn giao, đất đang thế chấp ngân hàng: rủi ro chính là tiến độ, giải chấp và phần tiền phải đóng trước khi nhận nhà."],
 pay:(() => { const y = clone(PR.op3.pay);
  y.perks = ["Mua trực tiếp CapitaLand: hỏi chính sách chiết khấu, tiến độ đóng tiền hiện hành rồi so với giá mua lại"];
  y.src = "Tin rao The Fullton trên Batdongsan 12/2026 (giá rao); lãi ưu đãi thị trường 12/2026";
  if(typeof y.foot==="string") y.foot = y.foot.replace("; nhận nhà ngay",". Chưa nhận nhà ngay; các đợt còn phải đóng CĐT xem trong HĐMB gốc");
  return y; })()
});

/* ===== CĂN HỘ ===== */
const TEN = {"Studio":"Studio","1BR+":"1PN, 1PN+","2BR":"2PN","2BR+":"2PN+","3BR":"3PN"};
const HI = {
 lsb:{"1BR+":[[39,51],[3,3.5],[69,77],5,1,[6.5,7.5],8],"2BR+":[[60.5,67],[4.3,5.5],[69,82],11,2,[7,11],5],"3BR":[[97,110],[8.2,8.39],[75,86],2,0]},
 mtq:{"Studio":[[30,35.9],[1.45,2.25],[48,70],3,0],"1BR+":[[40,47.4],[2.01,2.85],[49,60],8,1],"2BR":[[58,58],[3.2,3.2],[55,55],1,0],"2BR+":[[60,65],[2.9,4],[48,62],4,3],"3BR":[[89.5,112],[5.1,6.4],[57,57],2,1]},
 mgc:{"Studio":[[28.5,31.6],[1.95,2.14],[65,75],3,1],"1BR+":[[42.6,50.4],[2.76,3.85],[56,80],5,0],"2BR+":[[64.3,72],[3.87,4.9],[59,71],10,0],"3BR":[[92.8,131],[5.84,10.74],[63,82],2,0]},
 ioc:{"Studio":[[31.7,31.7],[2.06,2.06],[65,65],1,0],"1BR+":[[47,47.5],[2.5,3.25],[53,68],4,0],"2BR":[[58,58.2],[3.02,3.35],[52,58],2,0],"2BR+":[[66,68],[3.75,4.05],[55,60],3,0],"3BR":[[80.4,80.4],[4.75,5.35],[59,67],4,0]},
 mel:{"Studio":[[29.4,31.6],[1.8,2.3],[60,73],8,1],"1BR+":[[46.2,48.4],[2.5,3.2],[53,66],7,1],"2BR":[[53,53],[3.29,3.29],[62,62],1,0],"2BR+":[[60,68.4],[3.91,4.66],[61,68],2,0],"3BR":[[91.2,98],[6.1,6.3],[62,69],2,0]},
 loc:{},
 cto:{"Studio":[[31.4,34.6],[1.5,1.7],[45,53],17,0],"1BR+":[[46.8,47.5],[2.17,2.3],[46,49],11,0],"2BR":[[57.6,58.4],[2.67,3.08],[46,53],15,0],"2BR+":[[61.6,66.2],[2.75,3.32],[45,50],7,0],"3BR":[[81.5,81.6],[3.9,3.9],[48,50],9,0]}
};
const mk = rows => { const o = {}; for(const [k,[a,p,m,n,cut,r,rn]] of Object.entries(rows)){
  o[k] = {a, g:{cn:p}, k:n<4||cut>=Math.max(3,n*0.25)?"warn":"ok", note:`${n} tin bán cả dự án ${rg(p)} tỷ (${rg(m)} tr/m²)${cut?`, ${cut} tin cắt lỗ`:""}; `+(r?`${rn} tin cho thuê ${rg(r)} triệu.`:`chưa đủ tin cho thuê ${TEN[k]} (dưới 3 tin).`)+(n<4?" Ít tin, giá chỉ để tham khảo.":"")};
  if(cut) o[k].cut = cut; if(r){ o[k].r = r; o[k].rn = rn; }
 } return o; };
const NB = [
 {k:"lsb",n:"Lumière SpringBay",at:"Ocean Park 2",km:1,st:"Đang nhận nhà từ 12/2026 theo tin rao",m:[63,86],p2:[4.3,5.5],r2:[7,11],tip:"Sát công viên sóng, nhận nhà sớm nhất."},
 {k:"mtq",n:"Masteri Trinity Square",at:"Ocean Park 2",km:1,st:"Chưa bàn giao, dự kiến quý I–II/2027",m:[48,70],p2:[2.9,4],tip:"Rẻ nhất trong 3 dự án Masterise ở Ocean Park 2, nhiều tin cắt lỗ."},
 {k:"mgc",n:"Masteri Grand Coast",at:"Ocean Park 2",km:1,st:"Chưa bàn giao, dự kiến quý III/2028",m:[59,82],p2:[3.87,4.9],tip:"Sát công viên sóng, nhận nhà 2028."},
 {k:"loc",n:"Lumière Ocean Crest",at:"Ocean Park 2",km:1,st:"Đã kick off, CĐT chưa ra hàng; dự kiến quý I/2028",m:[63,92],p2:[4.14,6.37],tip:"Giữa công viên sóng và hồ Ngọc Trai, CĐT chưa ra hàng, giá dự kiến cao nhất nhóm."},
 {k:"ioc",n:"Imperia Ocean City (MIK)",at:"Ocean Park 2",km:1,st:"Chưa bàn giao, dự kiến quý I/2029",m:[52,68],p2:[3.02,4.05],tip:"MIK, giá mềm, chờ lâu."},
 {k:"mel",n:"Masteri Era Landmark",at:"Ocean Park 3",km:3,st:"Chưa bàn giao, dự kiến quý IV/2027",m:[57,73],p2:[3.29,4.66],tip:"Masterise trong Ocean Park 3."},
 {k:"cto",n:"The CityOn (MIK)",at:"Ocean Park 3",km:3,st:"Mới mở bán, dự kiến quý III/2030",m:[45,55],p2:[2.67,3.32],tip:"Đơn giá thấp nhất khu, chờ tới 2030."}];
const CMP = {lsb:["Lumière SpringBay","Chung cư","63–86 tr/m²","cao","Masterise, sát công viên sóng, đang nhận nhà.","Ocean Park 2, Hưng Yên"],
 mtq:["Masteri Trinity Square","Chung cư","48–70 tr/m²","ngang","Masterise, cạnh Empire Park, nhiều tin cắt lỗ.","Ocean Park 2, Hưng Yên"],
 mgc:["Masteri Grand Coast","Chung cư","59–82 tr/m²","ngang","Masterise, sát công viên sóng, nhận nhà 2028.","Ocean Park 2, Hưng Yên"],
 loc:["Lumière Ocean Crest","Chung cư","63–92 tr/m²","cao","Masterise, giữa công viên sóng và hồ Ngọc Trai, nhận nhà 2028.","Ocean Park 2, Hưng Yên"],
 ioc:["Imperia Ocean City","Chung cư","52–68 tr/m²","thap","MIK, giá mềm, nhận nhà 2029.","Ocean Park 2, Hưng Yên"],
 mel:["Masteri Era Landmark","Chung cư","57–73 tr/m²","ngang","Masterise, nhận nhà cuối 2027.","Ocean Park 3, Hưng Yên"],
 cto:["The CityOn","Chung cư","45–55 tr/m²","thap","MIK, đơn giá thấp nhất khu, nhận nhà 2030.","Ocean Park 3, Hưng Yên"]};
const OP1CMP = ["Vinhomes Ocean Park 1","Chung cư","47–73 tr/m²","thap","Khu đã đông dân, chuẩn Vinhomes, ở ngay được.","Gia Lâm, Hà Nội"];
const RN = "Lumière SpringBay trong Ocean Park 2, căn mới nhận nhà, ";
const RNEAR = {"Studio":RN+"Studio 29–32 m² 6–8 triệu/tháng (4 tin, Batdongsan 28/12/2026)","1BR+":RN+"1PN, 1PN+ 39–47 m² 6,5–7,5 triệu/tháng (8 tin, Batdongsan 28/12/2026)","2BR":RN+"2PN 60,5–65 m² 7–11 triệu/tháng (5 tin, Batdongsan 28/12/2026)","2BR+":RN+"2PN 60,5–65 m² 7–11 triệu/tháng (5 tin, Batdongsan 28/12/2026)"};
const MS = [82,"Masterise Homes: đã bàn giao Masteri Waterfront (Ocean Park 1), Masteri West Heights và nhiều dự án ở TP.HCM.",[["Phát triển","Masterise Homes"],["Đã bàn giao ở Hà Nội","Masteri Waterfront, Masteri West Heights"]]];
const MIK = [74,"MIK Group: đã bàn giao Imperia Garden, Imperia Smart City ở Hà Nội. Quy mô, thương hiệu nhỏ hơn Masterise, Vinhomes.",[["Phát triển","MIK Group"],["Đã bàn giao ở Hà Nội","Imperia Garden, Imperia Smart City"]]];
const FC = [["Công viên sóng, hồ, công viên lớn",88,"view mặt nước, cây xanh, giá cao nhất"],["Nội khu, bể bơi",78,"yên tĩnh, giá vừa"],["Khu thấp tầng, nhìn xa thoáng",76,"thoáng, ít bị che"],["Đường lớn, Vành đai 3,5",62,"thoáng nhưng ồn, bụi"],["Sát tòa đối diện",55,"ít riêng tư"]];
const FL = {"Tầng thấp (dưới tầng 10)":[72,"gần sân vườn, nhìn gần, ồn hơn"],"Tầng trung (10–20)":[84,"view thoáng, giá vừa"],"Tầng cao (trên tầng 20)":[87,"nhìn xa ra hồ, công viên; chờ thang máy lâu hơn giờ cao điểm"]};

function hi(c){
 const id = c.id, park = c.park, wait = c.handed===false, v = id==="lsb"||park==="op2" ? VT.lsb : VT.op3, pn = NM[park], rows = HI[id], pc = Math.round(c.paid*100), pct = `${pc}%`;
 let p = get(id);
 const base = {name:c.name, parent:park, tag:park==="op2"?"OP2":"OP3", place:`Vinhomes ${pn}, Văn Giang, Hưng Yên`, conf:"Trung bình", alias:c.alias, s:c.s, big:c.big, text:c.text, fit:c.fit, buy:c.pbuy, risk:c.prisk,
  comp:Object.entries(CMP).filter(([k])=>k!==id).slice(0,4).map(([,r])=>r).concat([OP1CMP]), src:c.src, u:{sale:c.sale, rentN:c.rentN||0, units:c.u}};
 const q15 = Object.assign({}, (p&&p.q15)||(get("lsb")||{}).q15||{}); q15.cdt = [c.cdt[0],c.cdt[1]];
 if(p) Object.assign(p, base, {q15}); else { p = Object.assign({id}, base, {q15}); P.push(p); }
 if(DEEP.cl&&!DEEP.cl[id]) DEEP.cl[id] = DEEP.cl.op2;
 if(DEEP.city&&DEEP.city.hn&&!DEEP.city.hn.includes(id)) DEEP.city.hn.push(id);
 if(DEEP.views&&!DEEP.views[id]) DEEP.views[id] = DEEP.views.op2;
 const B = clone(PR.lop), pay = B.pay;
 pay.plans.tts.note = c.fromCdt ? `Phần lớn tin là hàng CĐT đang bán: đóng trước khoảng ${pct} khi ký, còn lại theo tiến độ tới khi nhận nhà. Tỷ lệ từng đợt xem đúng trong HĐMB.` : `Trả bên bán phần họ đã đóng CĐT (tạm tính ${pct}, hỏi xem HĐMB gốc), phần còn lại đóng CĐT theo tiến độ và khi nhận nhà.`;
 pay.plans.tts.steps = c.fromCdt ? [[0.05,"Đặt cọc, ký thỏa thuận: khoảng 5%"],[c.paid-0.05,`Ký HĐMB hoặc nhận chuyển nhượng: thêm khoảng ${pc-5}%`],[1-c.paid,`Đóng CĐT theo tiến độ tới khi nhận nhà: khoảng ${100-pc}% cộng bảo trì`]]
  : [[0.10,"Đặt cọc khi ký thỏa thuận chuyển nhượng với bên bán: khoảng 10%"],[c.paid-0.10,`Ký văn bản chuyển nhượng HĐMB có CĐT xác nhận: trả bên bán phần còn lại, khoảng ${pc-10}%`],[1-c.paid,`Đóng CĐT các đợt còn lại tới khi nhận nhà: khoảng ${100-pc}% cộng bảo trì`]];
 pay.steps = clone(pay.plans.tts.steps);
 pay.plans.v70.note = c.fromCdt ? "Gói vay 70% có hỗ trợ lãi chỉ áp dụng khi mua trực tiếp CĐT: hỏi thời gian hỗ trợ và lãi suất sau đó." : "Gói hỗ trợ lãi của CĐT gắn với HĐMB bên bán, chỉ chuyển sang bạn nếu CĐT và ngân hàng đồng ý: hỏi rõ. Tự vay: bạn chịu lãi ngay.";
 pay.mo = {tts:[0,1,c.hand], v70:[0,1,1]}; pay.hand = c.hand;
 pay.perks = [c.fromCdt?"Mua trực tiếp CĐT: hỏi chiết khấu trả sớm, hỗ trợ lãi, quà tặng hiện hành và so với giá chuyển nhượng":"Ưu đãi gốc (hỗ trợ lãi, chiết khấu, miễn phí quản lý) đi theo HĐMB của bên bán: hỏi rõ phần nào còn được hưởng"];
 pay.ttsNeed = `khoảng ${pct} trong 1 tháng, phần còn lại đóng CĐT tới khi nhận nhà`;
 pay.foot = "Giá căn là giá rao (Batdongsan 12/2026), chưa phải giá giao dịch. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân, sau đó thả nổi.";
 pay.src = `Tin rao ${c.name} trên Batdongsan 12/2026 (giá rao); tỷ lệ đã đóng là tạm tính, xem HĐMB; lãi ưu đãi thị trường 12/2026`;
 const pr = Object.assign(B, {
  kinds:["hi"], updated:"31/12/2026", short:c.short, twWord:c.tw||"tòa", devWord:c.dev, handed:!wait, handover:c.ho, handoverShort:c.hoShort, handoverNote:c.hoNote, priceDate:"12/2026", priceLbl:"tin rao Batdongsan 12/2026", altTxt:c.alt, pay,
  priceWord:"giá rao", buyWord:"Mua",
  resale:c.fromCdt?"Tin rao phần lớn là hàng CĐT đang bán qua đại lý, giá có thể đã trừ chiết khấu trả sớm: hỏi rõ giá gồm VAT, bảo trì chưa và áp dụng cách trả nào.":"Giá chuyển nhượng là giá trọn gói: bạn trả bên bán phần họ đã đóng CĐT (trừ phần họ chịu lỗ), rồi tự đóng CĐT các đợt còn lại cộng bảo trì. Hỏi xem HĐMB gốc để biết mức giảm thật.",
  fin:{loan:0.7, years:25, rates:[8.5,10,13], zeroTxt:c.fromCdt?"hỗ trợ lãi chỉ có khi mua trực tiếp CĐT":"không có lãi 0% của CĐT cho người mua lại (gói hỗ trợ đi theo HĐMB bên bán)", note:`Mua ${c.name}: ngân hàng có thể cho vay tới khoảng 70%, thế chấp HĐMB; hỏi trước ngân hàng có nhận không.`},
  nearbyArea:"căn hộ trong Ocean Park 2, 3", nearby:NB.filter(x=>x.k!==id).map(({k,...x})=>x), nearbyNote:"Giá là giá rao trên Batdongsan (22/12/2026), đơn giá theo diện tích ghi trên tin rao.",
  nbRead:`Đơn giá rao ${c.name} so với các dự án căn hộ khác trong Ocean Park 2, 3 (bình quân khoảng {avg} tr/m²): từ {lo} tới {hi}.`,
  zone:c.zone, pm:c.pm, pmCmp:c.pm, pmNote:`đơn giá rao ${c.name} khoảng ${c.pm[0]}–${c.pm[1]} triệu/m² (Batdongsan 12/2026), tùy dòng căn, view`, pmTxt:`khoảng ${c.pm[0]}–${c.pm[1]} tr/m²`,
  giaMets:[[`${c.name} (rao 12/2026)`,`khoảng ${c.pm[0]}–${c.pm[1]} tr/m²`],...NB.filter(x=>x.k!==id).slice(0,3).map(x=>[x.n+" (rao)",`khoảng ${x.m[0]}–${x.m[1]} tr/m²`])],
  rentNote:"Batdongsan 12/2026", towers:{}, facesNote:"View theo tin rao và vị trí tòa (chưa có mặt bằng chính thức có số căn); xem bản vẽ trong HĐMB.", floors:FL,
  phap:c.phap, cdt:c.cdt, xd:c.xd, vitri:vitri(v,`Trong Vinhomes ${pn}. ${c.at}`), center:center(v), infra:park==="op2"?INFRA2:INFRA3, ngoai:park==="op2"?NGOAI2:NGOAI3, qh:QH, noi:c.noi,
  cd:[wait?62:66,"Người ở: gia đình trẻ, người làm ở Hưng Yên, phía Đông Hà Nội, người mua căn đầu tiên."+(wait?" Dự án chưa có cư dân.":" Dự án vừa nhận nhà, cư dân đang về.")],
  lapnay:c.lapnay, laptl:[60,"Vincom, Vinmec, Vinschool ở Ocean Park 2 đã mở. Nhưng 7 dự án căn hộ nhận nhà nối nhau từ 12/2026 tới 2030 nên cạnh tranh người ở, người thuê rất lớn."],
  cpshFee:null, cpsh:[60,"Căn hộ của CĐT khác trong Ocean Park thường đóng 2 lớp: phí trong tòa cộng phí khu đô thị ngoài tòa."], cpshNote:"",
  gia:c.gia, giaBig:"Căn 3PN: ít tin, ít người đủ tiền mua hơn.", tk:c.tk,
  who:{small:"Người mua lại Studio, 1PN+: nhà đầu tư cho thuê, người trẻ mua căn đầu tiên.",mid:"Người mua lại 2PN: gia đình trẻ phía Đông Hà Nội, Hưng Yên.",big:"Người mua lại 2PN+, 3PN: gia đình có con, mua để ở lâu dài."},
  whoLive:{small:"Người mua lại Studio, 1PN+: người trẻ, người độc thân làm phía Đông.",mid:"Người mua lại 2PN: gia đình trẻ phía Đông Hà Nội, Hưng Yên.",big:"Người mua lại 2PN+, 3PN: gia đình có con."},
  khanTxt:[34,"Riêng căn hộ trong Ocean Park 2, 3 có 7 dự án, quy hoạch hàng chục tòa (MIK 32 tòa ở Ocean Park 2, trên 20 tòa ở Ocean Park 3): nguồn cung thay thế rất lớn."],
  bigHold:[4,"Căn lớn đa phần mua để ở nên ít người bán gấp hơn."], nice2:c.nice2,
  chuky:[64,"Thị trường 12/2026: lãi vay thả nổi khoảng 13–16%/năm, nhiều dự án cùng khu mở bán: người mua có tiền sẵn được chọn căn, trả giá."],
  vonNote:c.fromCdt?"Mua trực tiếp CĐT thường được vay 70%; mua chuyển nhượng thì tự vay, thế chấp HĐMB.":"Mua chuyển nhượng: ngân hàng thường cho vay tới khoảng 70%, thế chấp HĐMB nhận chuyển nhượng.",
  tang:TANG(c.tang[0],c.tang[1]), rr:c.rr, giugia:c.giugia, buy:c.buy,
  risk:[c.fromCdt?"Xem văn bản đủ điều kiện bán nhà hình thành trong tương lai, thư bảo lãnh ngân hàng và HĐMB trước khi trả quá 5% giá căn.":"Mua chuyển nhượng HĐMB: kiểm tra HĐMB gốc, số tiền bên bán đã đóng CĐT, khoản vay đang có, xác nhận chuyển nhượng của CĐT.",
   {cash:"Trả thẳng: chia theo tiến độ, chỉ trả phần lớn khi đã có HĐMB hoặc văn bản chuyển nhượng có CĐT xác nhận.",loan:"Hết thời gian hỗ trợ lãi (nếu có) lãi thả nổi khoảng 13–16%/năm: tính trước khoản trả hằng tháng."},
   ...c.risk,"So ít nhất 3–5 căn cùng loại trong 7 dự án căn hộ cùng khu trước khi cọc.","Hỏi giá đã gồm VAT, kinh phí bảo trì 2% chưa."],
  pick:c.pick, src:c.src
 });
 delete pr.whoU; delete pr.rentNear; if(id!=="lsb") pr.rentNear = RNEAR; else pr.rentNear = {};
 if(!wait){ pr.gate = "Pháp lý: tòa đang nhận nhà, chưa có sổ; kiểm tra HĐMB, biên bản bàn giao, khoản vay của bên bán"; pr.phapBadge = "Pháp lý: HĐMB, đang nhận nhà"; }
 else if(c.fromCdt){ pr.gate = "Pháp lý: xem văn bản đủ điều kiện bán, thư bảo lãnh ngân hàng và HĐMB mẫu trước khi trả tiền"; pr.phapBadge = "Pháp lý: HĐMB với CĐT, chưa bàn giao"; }
 for(const [k,n,sh,info,al] of c.towers) pr.towers[k] = {name:n, per:0, short:sh, info:info+" Tin rao ít khi ghi rõ tòa: dùng chung khoảng giá cả dự án.", nice2:c.nice2, units:mk(rows), faces:FC, ...(al?{alias:al}:{})};
 PR[id] = pr;
}
const KHS = [34,"7 dự án căn hộ trong Ocean Park 2, 3 nhận nhà nối nhau tới 2030.",[["Dự án căn hộ cùng khu","7 dự án"]]];
const TS = TANG(66,"Hưởng cầu Ngọc Hồi, Vành đai 4 dự kiến 2027; nguồn cung lớn kìm giá.");
const PHW = t => [74,"Chưa bàn giao, chưa có sổ. "+t,[["Hình thức","HĐMB hoặc chuyển nhượng HĐMB"]]];
const SB = (n,s) => [`Batdongsan – bán ${n} (xem 31/12/2026)`,BDS("ban-can-ho-chung-cu-"+s)];
const S_THUE = ["Batdongsan – cho thuê Lumière SpringBay (giá thuê tham khảo)",BDS("cho-thue-can-ho-chung-cu-lumiere-springbay")];

hi({id:"lsb", park:"op2", name:"Lumière SpringBay", short:"LSB", dev:"của Masterise Homes", paid:0.7, hand:1, pm:[63,86],
 alias:["lumiere springbay","springbay","spring bay","lumiere ocean park 2","toa vida","toa feliz","toa fira","toa amor"],
 ho:"đang nhận nhà từ 12/2026", hoShort:"theo tin rao; tài liệu bán hàng ghi quý I/2027", hoNote:"Nhiều tin rao 12/2026 ghi nhận nhà ngay hoặc nhận tháng 12/2026 ở tòa L1, L2, Z2, đã có 18 tin cho thuê; mốc công bố quý I/2027, cất nóc 2/10/2025. Liên hệ Nguyễn Tâm để được xác nhận mốc đúng căn.",
 alt:"Masteri Trinity Square cùng Masterise, giá mềm hơn",
 zone:"Lumière SpringBay (Masterise Homes) gồm 4 tòa L1 Amor, L2 Vida, Z1 Fira, Z2 Feliz, 27 tầng, khoảng 1.800–1.900 căn, sát công viên sóng và K-Town. CĐT đã bán hết, chủ yếu mua lại",
 at:"Sát công viên sóng Royal Wave Park 18 ha và phố K-Town.",
 towers:[["L1","Tòa L1 (Amor)","nhìn K-Town, công viên sóng","Tòa L1 Amor; có tin cho thuê 2PN nhìn pháo hoa và The Venice.",["toa amor"]],["L2","Tòa L2 (Vida)","mở bán đợt đầu, nhìn K-Town","Tòa L2 Vida, mở bán đợt đầu; có tin cho thuê 1PN, 2PN nhận ở từ 12/2026.",["toa vida"]],["Z1","Tòa Z1 (Fira)","tòa sau công viên sóng","Tòa Z1 Fira.",["toa fira"]],["Z2","Tòa Z2 (Feliz)","mở bán đợt đầu","Tòa Z2 Feliz, mở bán đợt đầu; có tin cắt lỗ Studio 29,1 m² nhận nhà ngay.",["toa feliz"]]],
 nice2:"2PN+ góc nhìn công viên sóng, tầng trung",
 phap:[80,"Đang nhận nhà, chưa có sổ: mua bằng chuyển nhượng HĐMB có xác nhận CĐT. Trang môi giới ghi sở hữu lâu dài.",[["Hình thức","chuyển nhượng HĐMB"]]], cdt:MS,
 xd:[86,"Chuẩn Lumière, tin rao ghi bàn giao đồ liền tường cao cấp: kiểm tra kỹ khi nhận nhà.",[["Bàn giao","đồ liền tường, chuẩn Lumière"]]],
 noi:[84,"Khu riêng 4 tòa: bể bơi, gym, sảnh đón; ra công viên sóng, K-Town đi bộ được. Tin rao ghi miễn phí dịch vụ thời gian đầu: hỏi rõ mấy năm."],
 lapnay:[62,"Vừa nhận nhà từ 12/2026, cư dân mới về, đã có 18 tin cho thuê."],
 gia:[60,"Giá rao 12/2026 khoảng 63–86 triệu/m²: 2PN+ khoảng 4,3–5,5 tỷ. Thuộc nhóm cao ở Ocean Park 2, đổi lại nhận nhà sớm nhất."],
 tk:[56,"Khoảng 28 tin bán, 4 tin cắt lỗ; nhận nhà rồi nên dễ bán hơn các dự án còn chờ."], tang:[64,"Nhìn 3–5 năm: vị trí sát công viên sóng hiếm nhất khu; hạ tầng 2027 đỡ giá. Các dự án cùng khu giá mềm hơn là sức ép."],
 rr:[78,"Đang nhận nhà: kiểm tra căn đã bàn giao chưa, chất lượng hoàn thiện, HĐMB gốc, khoản vay của bên bán."], giugia:[60,"Khoảng 1/7 tin ghi cắt lỗ, có tin 2PN lỗ hơn 1 tỷ so với giá mua: giá chưa ổn định trong đợt nhận nhà."],
 buy:[["warn","2BR+ 60,5–67 m² khoảng 4,3–5,5 tỷ: 2/11 tin cắt lỗ, chọn căn nhìn công viên sóng, giá dưới HĐMB."],["warn","3BR 97–110 m² khoảng 8,2–8,39 tỷ: ít tin, tệp mua hẹp."],["warn","1BR+ khoảng 3–3,5 tỷ, 1/5 tin cắt lỗ: thuê 6,5–7,5 triệu/tháng (8 tin)."]],
 risk:["Hỏi biên bản bàn giao và thời gian miễn phí quản lý còn lại của căn."], pick:"2PN+ góc nhìn công viên sóng, tầng trung, đã nhận nhà, giá dưới HĐMB gốc.",
 src:[SB("Lumière SpringBay","lumiere-springbay"),["Batdongsan – cho thuê Lumière SpringBay",BDS("cho-thue-can-ho-chung-cu-lumiere-springbay")],S_MAS,S_PK2,S_VE],
 s:S([60,"Giá rao 63–86 tr/m², thuộc nhóm cao ở Ocean Park 2.",[["Giá rao 12/2026","khoảng 63–86 tr/m²"],["2PN+","khoảng 4,3–5,5 tỷ"]]],[42,"Vị trí sát công viên sóng ít dự án có, nhưng khu nhiều căn hộ.",[["Số tòa","4"]]],[56,"Đã nhận nhà nên dễ bán hơn dự án còn chờ.",[["Tin bán / cho thuê","khoảng 28 / 18"]]],TS,[66,"2PN+ nhiều tin nhất.",[["2PN+","khoảng 4,3–5,5 tỷ"]]],[80,"Đang nhận nhà, chưa có sổ.",[["Tình trạng","nhận nhà từ 12/2026 (tin rao)"]]],[40,"1PN thuê 6,5–7,5 triệu, 2PN 7–11 triệu/tháng.",[LAI]]),
 big:"CÂN NHẮC, chọn đúng căn: 2PN+ nhìn công viên sóng, giá dưới HĐMB, vay ít.", text:"Dự án căn hộ nhận nhà sớm nhất Ocean Park 2, sát công viên sóng. Giá cao và có tin cắt lỗ nên phải so từng căn.",
 fit:fit("Có cửa nếu mua dưới giá HĐMB, giữ qua 2027.","Tiền thuê còn thấp, ít tin.","Hợp: ở được sớm, tiện ích sát bên.","Vị trí tốt nhất nhóm căn hộ trong khu."),
 pbuy:[["warn","2PN+ dưới giá HĐMB."],["warn","1PN+: ít khách thuê."]], prisk:["Có tin cắt lỗ trong đợt nhận nhà.","Nhiều dự án căn hộ cùng khu giá mềm hơn."],
 sale:28, rentN:18, u:{"1PN":{p:[3,3.5],r:[6.5,7.5],k:"warn"},"2PN":{p:[4.3,5.5],r:[7,11],k:"ok"},"3PN":{p:[8.2,8.39],k:"warn"}}});

hi({id:"mtq", park:"op2", name:"Masteri Trinity Square", short:"Trinity", tw:"phân khu", dev:"của Masterise Homes", handed:false, paid:0.5, hand:6, pm:[48,70],
 alias:["masteri trinity square","trinity square","trinity","mas trinity","masteri trinity","masterise ocean park 2","southern square","central square","northern square"],
 ho:"dự kiến quý I–II/2027", hoShort:"trang môi giới, tin rao ghi đầu 2027; CĐT chưa công bố", hoNote:"Trang môi giới ghi quý I–II/2027, tin rao ghi nhận nhà đầu 2027. Liên hệ Nguyễn Tâm để được xác nhận mốc đúng tòa.",
 alt:"Lumière SpringBay cùng Masterise đã nhận nhà, hoặc Imperia Ocean City",
 zone:"Masteri Trinity Square (Masterise Homes) gồm 9 tòa 27 tầng chia 3 phân khu Southern Square, Central Square, Northern Square, khoảng 4.500 căn, cạnh Empire Park 7,5 ha. CĐT đã bán hết, chủ yếu mua chuyển nhượng HĐMB",
 at:"Sát công viên Empire Park 7,5 ha.",
 towers:[["S","Southern Square","3 tòa S1, S2, S3","Phân khu Southern Square, 3 tòa S1, S2, S3; có tin 1PN 40 m² tòa S1 khoảng 2,28 tỷ.",["southern square"]],["C","Central Square","3 tòa C1, C2, C3","Phân khu Central Square, 3 tòa C1, C2, C3.",["central square"]],["N","Northern Square","3 tòa N1, N2, N3","Phân khu Northern Square, 3 tòa N1, N2, N3.",["northern square"]]],
 nice2:"2PN+ góc nhìn Empire Park, tầng trung", phap:PHW("CĐT đã bán hết: mua bằng chuyển nhượng HĐMB có xác nhận CĐT. Trang môi giới ghi sở hữu không thời hạn."), cdt:MS,
 xd:[82,"Trang môi giới ghi bàn giao đồ liền tường, Duplex và Penthouse giao thô: xem danh mục trong HĐMB.",[["Bàn giao","đồ liền tường, chuẩn Masteri"]]],
 noi:[82,"3 phân khu có bể bơi, gym, sân chơi riêng; 2 tầng hầm nối ra công viên; Empire Park 7,5 ha sát bên."], lapnay:[46,"Chưa bàn giao (dự kiến quý I–II/2027): chưa ở ngay được."],
 gia:[72,"Giá rao chuyển nhượng 12/2026 khoảng 48–62 triệu/m² (Studio tới 70): 2PN+ khoảng 2,9–4 tỷ, thấp hơn giá bán ban đầu; nhiều tin ghi giảm 600–900 triệu."],
 tk:[46,"Khoảng 20 tin bán, 5 tin cắt lỗ trước khi nhận nhà: bán lại ngắn hạn khó."], tang:[64,"Nhìn 3–5 năm: giá vào đã giảm sâu, nhận nhà đúng năm hạ tầng 2027. Khoảng 4.500 căn nhận cùng lúc là sức ép."],
 rr:[72,"Đánh giá tại thời điểm nhận nhà (dự kiến quý I–II/2027). Rủi ro chính: tiến độ, HĐMB và khoản vay của bên bán."], giugia:[48,"Khoảng 5 trong 20 tin cắt lỗ, có tin giảm 600–900 triệu: chưa giữ giá."],
 buy:[["ok","2BR+ 60–65 m² khoảng 2,9–4 tỷ (48–62 tr/m²): rẻ nhất nhóm Masterise trong khu, nhận nhà đầu 2027."],["warn","1BR+ khoảng 2,01–2,85 tỷ: 1/8 tin cắt lỗ, trả giá được."],["warn","3BR 89,5–112 m² khoảng 5,1–6,4 tỷ: ít tin."]],
 risk:["Nhiều tin cắt lỗ: đòi xem HĐMB gốc để biết mức giảm thật."], pick:"2PN+ góc nhìn Empire Park, tầng trung, giá dưới HĐMB gốc ít nhất vài trăm triệu.",
 src:[SB("Masteri Trinity Square","masteri-trinity-square"),["nhavin.vn – mặt bằng, giá Masteri Trinity Square","https://nhavin.vn/masteri-trinity-square/"],S_MAS,S_THUE,S_PK2,S_VE],
 s:S([72,"Giá rao 48–62 tr/m², thấp nhất nhóm Masterise ở Ocean Park 2.",[["Giá rao 12/2026","khoảng 48–62 tr/m², Studio tới 70"],["2PN+","khoảng 2,9–4 tỷ"]]],KHS,[46,"Nhiều người bán trước khi nhận nhà.",[["Tin cắt lỗ","khoảng 5 trong 20 tin"]]],TS,[70,"2PN+ dưới 4 tỷ của Masterise.",[["2PN+","khoảng 2,9–4 tỷ"]]],[74,"Chuyển nhượng HĐMB, chưa có sổ.",[["Bàn giao","dự kiến quý I–II/2027"]]],[38,"Chưa bàn giao, chưa có dòng tiền.",[LAI]]),
 big:"CÂN NHẮC, chọn đúng căn: 2PN+ cắt lỗ thật, nhận nhà đầu 2027, vay ít.", text:"9 tòa Masterise cạnh Empire Park, dự kiến nhận nhà đầu 2027. Giá chuyển nhượng đã giảm sâu nên trả giá được, nhưng khoảng 4.500 căn nhận cùng lúc.",
 fit:fit("Có biên nếu mua dưới giá HĐMB, giữ qua đợt nhận nhà.","Chưa có tiền thuê tới khi bàn giao.","Hợp: Masterise, 2PN+ dưới 4 tỷ, chờ ngắn.","Cần giữ lâu để giá hồi."),
 pbuy:[["ok","2PN+ dưới giá HĐMB."],["warn","Studio, 1PN: nhiều tin cắt lỗ."]], prisk:["Nhiều tin cắt lỗ.","Khoảng 4.500 căn nhận nhà cùng đợt."],
 sale:18, u:{"Studio":{p:[1.45,2.25],k:"warn"},"1PN":{p:[2.01,2.85],k:"warn"},"2PN":{p:[2.9,4],k:"ok"},"3PN":{p:[5.1,6.4],k:"warn"}}});

hi({id:"mgc", park:"op2", name:"Masteri Grand Coast", short:"MGC", tw:"phân khu", dev:"của Masterise Homes", handed:false, fromCdt:true, paid:0.2, hand:20, pm:[59,82],
 alias:["masteri grand coast","grand coast","masteri ocean park 2","the wave","the sand"],
 ho:"dự kiến quý I–III/2028", hoShort:"The Sand quý I, The Wave quý III, theo chính sách bán hàng 12/2026", hoNote:"Chính sách bán hàng 12/2026 ghi dự kiến: The Sand quý I/2028, The Wave quý III/2028. Mốc dự kiến, có thể dời.",
 alt:"Masteri Trinity Square cùng Masterise nhận nhà sớm hơn, giá mềm hơn",
 zone:"Masteri Grand Coast (Masterise Homes) gồm 7 tòa 27 tầng, 2 phân khu The Wave (L1, L2, Z1) và The Sand (L3, L4, Z2, Z3), trên 7,2 ha sát công viên sóng. Số căn các nguồn lệch nhau (khoảng 2.000 hoặc 3.400). Đang mở bán",
 at:"Sát công viên sóng Royal Wave Park, giữa trục San Hô và Đại Dương.",
 towers:[["TW","The Wave","3 tòa L1, L2, Z1","Phân khu The Wave, 3 tòa L1, L2, Z1.",["the wave"]],["TS","The Sand","4 tòa L3, L4, Z2, Z3","Phân khu The Sand, 4 tòa L3, L4, Z2, Z3.",["the sand"]]],
 nice2:"2PN+ góc nhìn công viên sóng, tầng trung", phap:PHW("Trang môi giới ghi sổ đỏ lâu dài: kiểm tra văn bản đủ điều kiện bán."), cdt:MS, xd:[82,"Chuẩn Masteri: xem danh mục bàn giao trong HĐMB.",[["Bàn giao","theo HĐMB"]]],
 noi:[84,"Khu 7,2 ha mật độ xây dựng 15,8% (trang môi giới), 2 tầng hầm; bể bơi, gym riêng; sát công viên sóng."], lapnay:[42,"Chưa bàn giao (dự kiến quý III/2028): chưa ở ngay được."],
 gia:[58,"Giá rao 12/2026 khoảng 59–82 triệu/m²: 1PN+ khoảng 2,76–3,85 tỷ, 2PN+ khoảng 3,87–4,9 tỷ. Cao hơn Masteri Trinity Square khoảng 20% dù nhận nhà sau hơn 1 năm."],
 tk:[44,"Khoảng 20 tin bán, 1 tin cắt lỗ; phải chờ tới 2028."], tang:[64,"Nhìn 3–5 năm: sát công viên sóng, nhận nhà sau khi hạ tầng 2027 xong. Giá vào cao hơn các dự án cạnh bên."],
 rr:[68,"Đánh giá tại thời điểm nhận nhà (dự kiến quý III/2028). Rủi ro chính: tiến độ và lãi vay thả nổi trước ngày nhận nhà."], giugia:[54,"Mới có 1 tin cắt lỗ ở Studio; giá phụ thuộc chính sách CĐT."],
 buy:[["ok","2BR+ 64,3–72 m² khoảng 3,87–4,9 tỷ: 10 tin, chưa có tin cắt lỗ, chọn căn nhìn công viên sóng."],["warn","1BR+ khoảng 2,76–3,85 tỷ: đơn giá 56–80 tr/m², cao so với khu."],["warn","Studio khoảng 1,95–2,14 tỷ: 1/3 tin cắt lỗ."]],
 risk:["So với Masteri Trinity Square: cùng CĐT, nhận nhà sớm hơn, giá thấp hơn."], pick:"2PN+ góc nhìn công viên sóng, tầng trung; chỉ mua nếu chấp nhận chờ tới 2028.",
 src:[SB("Masteri Grand Coast","masteri-grand-coast"),["Masterise Homes Land – so sánh Grand Coast và SpringBay (16/01/2026)","https://masterisehomesland.vn/tin-tuc/so-sanh-masteri-grand-coast-va-lumiere-springbay/"],S_MAS,S_THUE,S_PK2,S_VE],
 s:S([58,"Giá rao 59–82 tr/m², cao hơn Trinity Square cùng CĐT.",[["Giá rao 12/2026","khoảng 59–82 tr/m²"],["2PN+","khoảng 3,87–4,9 tỷ"]]],KHS,[44,"Phải chờ tới 2028.",[["Tin rao bán","khoảng 20 tin"]]],TS,[66,"2PN+ chưa có tin cắt lỗ.",[["2PN+","khoảng 3,87–4,9 tỷ"]]],[72,"Chưa bàn giao, chưa có sổ.",[["Bàn giao","dự kiến quý III/2028"]]],[34,"Chưa có dòng tiền tới 2028.",[LAI]]),
 big:"CÂN NHẮC, chọn đúng căn: 2PN+ nhìn công viên sóng nếu chờ được tới 2028.", text:"Vị trí sát công viên sóng, chuẩn Masteri, dự kiến nhận nhà quý III/2028. Giá cao hơn Masteri Trinity Square cùng CĐT, nhận sớm hơn, ngay trong khu.",
 fit:fit("Giữ qua 2028, giá vào chưa rẻ.","Chưa có tiền thuê tới 2028.","Hợp nếu chờ được tới 2028.","Vị trí tốt, cần giữ lâu."),
 pbuy:[["ok","2PN+ nhìn công viên sóng."],["warn","Studio, 1PN: đơn giá cao."]], prisk:["Nhận nhà 2028.","Trinity Square cùng CĐT rẻ hơn, nhận sớm hơn."],
 sale:20, u:{"Studio":{p:[1.95,2.14],k:"warn"},"1PN":{p:[2.76,3.85],k:"warn"},"2PN":{p:[3.87,4.9],k:"ok"},"3PN":{p:[5.84,10.74],k:"warn"}}});

/* Lumière Ocean Crest: đang bán đợt The Rise, có bảng giá CĐT 3 mức giá */
hi({id:"loc", park:"op2", name:"Lumière Ocean Crest", short:"LOC", dev:"của Masterise Homes", handed:false, fromCdt:true, paid:0.35, hand:15, pm:[70,92],
 alias:["lumiere ocean crest","ocean crest","lumiere crest","the rise 1","the rise 2","rise 1","rise 2"],
 ho:"dự kiến quý I/2028", hoShort:"theo chính sách dự kiến lúc kick off; CĐT chưa ra hàng nên có thể dời", hoNote:"Dự án mới kick off, CĐT chưa ra hàng do thị trường. Chính sách dự kiến lúc kick off ghi nhận nhà quý I/2028, ra hàng muộn thì mốc này có thể dời.",
 alt:"Lumière SpringBay cùng dòng Lumière đã nhận nhà, giá mềm hơn",
 zone:"Lumière Ocean Crest (Masterise Homes) gồm 4 tòa 27 tầng, 2 tầng hầm, gần 2.000 căn trên 4,44 ha, mật độ xây dựng 15,4%, nằm giữa công viên sóng và hồ Ngọc Trai. Đã kick off phân khu The Rise gồm 2 tòa The Rise 1, The Rise 2 nhưng CĐT chưa ra hàng do thị trường; 2 tòa còn lại chưa giới thiệu",
 at:"Giữa công viên sóng Royal Wave Park 18 ha và hồ Ngọc Trai.",
 towers:[["R1","Tòa The Rise 1","27 tầng, 21 căn mỗi sàn","Tòa The Rise 1: 27 tầng, 21 căn/sàn, 6 thang máy; mặt bằng điển hình tầng 3–22. Khối tiện ích trong nhà có bể bơi bốn mùa, gym, yoga, thư viện.",["the rise 1"]],["R2","Tòa The Rise 2","27 tầng, 21 căn mỗi sàn","Tòa The Rise 2: 27 tầng, 21 căn/sàn, 6 thang máy; mặt bằng điển hình tầng 3–22. Khối tiện ích trong nhà có bể bơi bốn mùa, gym, yoga, thư viện.",["the rise 2"]]],
 nice2:"2PN 71,9–72,1 m² nhìn công viên sóng hoặc 2PN+ nhìn hồ Ngọc Trai, tầng trung", phap:PHW("CĐT chưa ra hàng nên chưa có HĐMB để ký; chỉ giữ chỗ khi có phiếu ghi rõ điều kiện hoàn tiền. Trang phân phối ghi sở hữu lâu dài cho người Việt, 50 năm cho người nước ngoài: kiểm tra văn bản đủ điều kiện bán."), cdt:MS,
 xd:[86,"Chuẩn Lumière theo trang phân phối: sàn gỗ xương cá, điều hòa âm trần, kính Low-E, tủ bếp, bếp từ, hút mùi; Studio, 1PN có lò nướng, từ 2PN có máy rửa bát. Đối chiếu phụ lục HĐMB.",[["Bàn giao","hoàn thiện, đủ thiết bị bếp"]]],
 noi:[88,"68 hạng mục ngoài trời trên mặt bằng tiện ích: bể bơi người lớn 50 m, bể bơi trẻ em có cầu trượt nước, jacuzzi, sân tennis, pickleball, sân đa năng, đường chạy bộ, khu trượt ván, BBQ, vườn thú cưng. Trong nhà: bể bơi bốn mùa người lớn và trẻ em, gym, yoga, thư viện, business lounge, phòng chơi trẻ em, thanh thiếu niên. Căn 4PN, Duplex, Penthouse có thang máy riêng.",[["Mật độ xây dựng","15,4%"],["Diện tích đất","4,44 ha"]]],
 lapnay:[42,"Chưa bàn giao (dự kiến quý I/2028): chưa ở ngay được."],
 gia:[54,"Giá dự kiến CĐT đưa ra, theo m² thông thủy: khoảng 63–83 triệu/m² nếu thanh toán sớm, 70–92 triệu/m² theo tiến độ. 2PN khoảng 4,14–5,75 tỷ (thanh toán sớm), 4,59–6,37 tỷ (tiến độ). Cao nhất nhóm căn hộ Ocean Park 2, 3."],
 tk:[42,"CĐT chưa ra hàng, chưa có giao dịch thật; khi mở bán cả 4 tòa gần 2.000 căn, bán lại sớm phải cạnh tranh với chính CĐT."],
 tang:[64,"Nhìn 3–5 năm: vị trí hai mặt nước đẹp nhất nhóm, nhận nhà sau khi hạ tầng 2027 xong. Giá vào cao nhất nhóm nên biên tăng hẹp hơn."],
 rr:[70,"Đánh giá tại thời điểm nhận nhà (dự kiến quý I/2028). Rủi ro chính: chưa ra hàng nên giá, chính sách, tiến độ đều có thể đổi; lãi vay sau khi hết hỗ trợ (6/2028 với gói vay 70%)."],
 giugia:[60,"Dòng Lumière, vị trí hai mặt nước; CĐT chưa ra hàng nên chưa có giá mua bán lại; khoảng 16 tin rao đều đăng theo bảng giá dự kiến. Lumière SpringBay cạnh bên khoảng 1/4 tin cắt lỗ khi nhận nhà: nên lường trước."],
 buy:[["ok","2BR 62,9–72,1 m² khoảng 4,14–5,75 tỷ (thanh toán sớm): rẻ nhất là hướng nhìn khu dân cư, đẹp nhất là nhìn công viên sóng (từ 4,75 tỷ)."],["ok","2BR+ 79,1–79,7 m² khoảng 5,02–6,58 tỷ (thanh toán sớm): dùng được như 3PN, hướng nhìn hồ Ngọc Trai từ 5,02 tỷ."],["ok","3BR 98,5–103,7 m² khoảng 7,16–8,39 tỷ (thanh toán sớm): nhiều căn ở đoạn bo cong, 2 mặt thoáng."],["warn","4BR 135 m² khoảng 9,1–10,5 tỷ (thanh toán sớm): thang máy riêng, tệp mua lại rất hẹp."],["warn","Studio, 1BR, 1BR+ khoảng 2,23–3,89 tỷ (thanh toán sớm): đơn giá cao, ít khách thuê."]],
 risk:["CĐT chưa ra hàng: chưa chuyển tiền cọc cho cá nhân; giữ chỗ phải có phiếu ghi rõ hoàn tiền khi nào.","Giá đang có là giá dự kiến CĐT đưa ra, có thể đổi khi ra hàng: xin phiếu tính giá đúng mã căn; mốc đóng tiền 15/10/2026 đã qua nên chờ lịch mới."],
 pick:"Chờ CĐT ra hàng rồi chọn 2PN nhìn công viên sóng hoặc 2PN+ nhìn đảo Ngọc Trai, tầng trung. Cần mua ngay thì xem Lumière SpringBay đang nhận nhà.",
 src:[["Giá và chính sách dự kiến CĐT đưa ra, mặt bằng The Rise (Thành Phát cung cấp 22/12/2026)",""],SB("Lumière Ocean Crest","lumiere-ocean-crest"),["diaocviet.org – giá, cách trả phân khu The Rise","https://diaocviet.org/thong-tin-mo-ban-phan-khu-the-rise-lumiere-ocean-crest"],["nhavin.vn – mặt bằng, diện tích Lumière Ocean Crest","https://nhavin.vn/masterise-lumiere-ocean-crest/"],["Masterise phân phối – Lumière Ocean Crest","https://masterisevietnam.com/lumiere-ocean-crest/"],S_THUE,S_PK2,S_VE],
 s:S([54,"Giá dự kiến cao nhất nhóm căn hộ Ocean Park 2, 3.",[["Thanh toán sớm","khoảng 63–83 tr/m²"],["2PN","khoảng 4,14–5,75 tỷ"]]],[44,"Vị trí giữa hai mặt nước ít dự án có, nhưng khu nhiều căn hộ.",[["Quy mô","4 tòa, gần 2.000 căn"]]],[42,"CĐT chưa ra hàng, chờ tới 2028.",[["Tin rao bán","khoảng 16 tin"]]],TS,[66,"2PN, 2PN+ hợp gia đình.",[["2PN+","khoảng 5,02–6,58 tỷ"]]],[74,"Chưa bàn giao, chưa có sổ.",[["Bàn giao","dự kiến quý I/2028"]]],[32,"Chưa có dòng tiền tới 2028.",[LAI]]),
 big:"CÂN NHẮC: CĐT chưa ra hàng, theo dõi 2PN, 2PN+ nhìn mặt nước, chờ được tới 2028.", text:"Dòng Lumière nằm giữa công viên sóng và hồ Ngọc Trai, đã kick off 2 tòa The Rise nhưng CĐT chưa ra hàng do thị trường. Vị trí đẹp nhất nhóm căn hộ Ocean Park 2 nhưng giá dự kiến cũng cao nhất, dự kiến nhận nhà quý I/2028.",
 fit:fit("Giá vào cao, cần giữ qua 2028.","Chưa có tiền thuê tới 2028; giá thuê khu này còn thấp.","Hợp gia đình muốn căn cao cấp, chờ được tới 2028.","Vị trí hai mặt nước, thương hiệu Lumière: giữ lâu được."),
 pbuy:[["ok","2PN, 2PN+ nhìn mặt nước."],["warn","Studio, 1PN: đơn giá cao."]], prisk:["Giá cao nhất nhóm căn hộ trong khu.","Nhận nhà 2028."],
 sale:16, u:{"Studio":{p:[2.23,2.61],k:"warn"},"1PN":{p:[2.87,3.89],k:"warn"},"2PN":{p:[4.14,6.58],k:"ok"},"3PN":{p:[7.16,8.49],k:"ok"}}});
(() => {
 const pr = PR.loc, n2 = x => rg(x), G = (a,ttc,tts,htls,k,note) => ({a, k, g:{tts,ttc,htls}, note:`Giá dự kiến CĐT đưa ra: thanh toán sớm ${n2(tts)} tỷ, tiến độ ${n2(ttc)} tỷ, vay hỗ trợ lãi ${n2(htls)} tỷ. ${note} Chưa có tin cho thuê.`});
 const NOP = t => ({a:null, k:"warn", t, kh:[86,`${t} rất ít căn, CĐT chưa công bố giá.`,"0 tin có giá"], note:`${t} có thang máy riêng; CĐT chưa công bố giá, ${TEL}.`});
 const UL = () => ({
  "Studio":G([30.3,31.9],[2.46,2.89],[2.23,2.61],[2.65,3.11],"warn","Tim tường 34,3–36,2 m². 3 hướng nhìn chênh nhau rất ít (từ 2,23 tới 2,26 tỷ, thanh toán sớm): ưu tiên căn nhìn công viên sóng hoặc đảo Ngọc Trai."),
  "1BR":G([43.8,46.6],[3.18,3.89],[2.87,3.51],[3.42,4.18],"warn","Tim tường 48,6–51,3 m². Bảng giá chỉ có hướng nhìn khu dân cư."),
  "1BR+":G([47.9,48.2],[3.62,4.31],[3.27,3.89],[3.89,4.63],"warn","Tim tường 52,4–52,8 m². Nhìn khu dân cư từ 3,27 tỷ, đảo Ngọc Trai từ 3,31, công viên sóng từ 3,44 (thanh toán sớm)."),
  "2BR":G([62.9,72.1],[4.59,6.37],[4.14,5.75],[4.93,6.85],"ok","Tim tường 68,4–78,4 m². Nhìn khu dân cư từ 4,14 tỷ, công viên sóng từ 4,75 (thanh toán sớm)."),
  "2BR+":G([79.1,79.7],[5.56,7.28],[5.02,6.58],[5.97,7.83],"ok","Tim tường 85–85,9 m². Nhìn đảo Ngọc Trai từ 5,02 tỷ, khu dân cư từ 5,77 (thanh toán sớm)."),
  "3BR":G([98.5,103.7],[7.93,9.29],[7.16,8.39],[8.53,9.99],"ok","Tim tường 106,3–112,5 m². Nhìn đảo Ngọc Trai từ 7,16 tỷ, công viên sóng từ 7,32 (thanh toán sớm)."),
  "3BR+":G([103.9,121],[8.53,9.4],[7.71,8.49],[9.18,10.11],"ok","Căn 3 ngủ lớn, tim tường 112,3–122,1 m²: nhìn công viên sóng từ 7,71 tỷ, khu dân cư từ 8,39 (thanh toán sớm)."),
  "4BR":G([135,135],[10.08,11.58],[9.1,10.46],[10.84,12.46],"warn","Tim tường 145,4 m². Thang máy và sảnh riêng, nhìn công viên sóng."),
  "Duplex":NOP("Duplex"), "Penthouse":NOP("Penthouse")});
 /* số căn mỗi sàn và trục căn theo mặt bằng The Rise tầng 3–22; tòa 2 trục 19, 20, 21 hai bản mặt bằng ghi khác nhau nên không tính số căn 1BR, 1BR+, 2BR, 2BR+ */
 const AX = {
  R1:{"Studio":[5,"Trục 19, 21 nhìn công viên sóng (Tây Bắc); 12A, 16 nhìn đảo Ngọc Trai (Đông Nam); 06 nhìn khu dân cư (Đông Bắc)."],"1BR":[2,"Trục 08A, 11."],"1BR+":[4,"Trục 01 nhìn công viên sóng (Tây Nam); 15, 15A nhìn đảo Ngọc Trai (Đông Nam); 09 nhìn khu dân cư (Đông Bắc)."],"2BR":[5,"Trục 02, 03 (78,4 m² tim tường, Tây Nam), 20 (71,5 m², Tây Bắc) nhìn công viên sóng; 08, 10 (Đông Bắc) nhìn khu dân cư."],"2BR+":[2,"Trục 12 nhìn đảo Ngọc Trai (Đông Nam), rẻ hơn trục 05 nhìn khu dân cư (Đông Bắc) khoảng 0,75–0,8 tỷ (thanh toán sớm)."],"3BR":[2,"Trục 18, 18A ở đầu dãy."],"3BR+":[0,"Mặt bằng tầng 3–22 không ghi riêng dòng này: hỏi mã căn cụ thể."],"4BR":[1,"Trục 05A ở đầu dãy."]},
  R2:{"Studio":[5,"Trục 01, 03, 06, 09, 16."],"1BR":[0,"Trục 11, 15; trục 21 hai bản mặt bằng ghi khác nhau (1BR hoặc 1BR+)."],"1BR+":[0,"Trục 08, 08A, 12A; trục 21 hai bản mặt bằng ghi khác nhau (1BR hoặc 1BR+)."],"2BR":[0,"Trục 02, 12, 15A; trục 19, 20 hai bản mặt bằng ghi khác nhau (2BR hoặc 2BR+)."],"2BR+":[0,"Trục 10, 18A; trục 19, 20 hai bản mặt bằng ghi khác nhau (2BR hoặc 2BR+)."],"3BR":[2,"Trục 05, 05A ở đầu dãy."],"3BR+":[0,"Mặt bằng tầng 3–22 không ghi riêng dòng này: hỏi mã căn cụ thể."],"4BR":[1,"Trục 18 ở đầu dãy."]}};
 const W="nhìn mặt nước công viên sóng và sân nội khu, sôi động, cuối tuần ồn hơn", N="nhìn mặt nước tĩnh, nắng sáng, yên hơn", D="không nhìn mặt nước";
 pr.towers.R1.faces = [["Công viên sóng – hướng Tây Nam",87,W+"; nắng chiều. Trục 01, 02, 03, 05A."],["Công viên sóng – hướng Tây Bắc",86,W+"; nắng chiều hè, gió lạnh mùa đông. Trục 18, 19, 20, 21."],["Đảo Ngọc Trai – hướng Đông Nam",91,N+", hướng mát. Trục 12, 12A, 15, 15A, 16, 18A."],["Khu dân cư – hướng Đông Bắc",75,D+"; nắng sáng, mát chiều. Trục 05, 06, 08, 08A, 09, 10, 11."]];
 pr.towers.R2.faces = [["Công viên sóng",87,W+". Hướng ban công từng trục: xem mặt bằng tòa The Rise 2."],["Đảo Ngọc Trai",90,N+". Hướng ban công từng trục: xem mặt bằng tòa The Rise 2."],["Khu dân cư",75,D+"."]];
 pr.towers.R1.nice2 = "trục 02, 03 (78,4 m² tim tường, nhìn công viên sóng) hoặc trục 12 dòng 2PN+ nhìn đảo Ngọc Trai, tầng trung";
 for(const [k,t] of Object.entries(pr.towers)){ t.per = 21; t.units = UL(); t.info = t.info.replace(/ Tin rao ít khi.*$/," Bảng giá chia theo hướng nhìn, không tách riêng 2 tòa.");
  for(const [u,[n,ax]] of Object.entries(AX[k])){ if(n) t.units[u].n = n; t.units[u].note = ax+" "+t.units[u].note; } }
 pr.facesNote = "Trục căn, hướng ban công theo mặt bằng The Rise tầng 3–22 và phiếu từng loại căn tòa The Rise 1. Tòa The Rise 2 chưa có phiếu hướng nhìn từng trục: hỏi đúng mã căn.";
 for(const k of ["priceWord","buyWord","resale"]) delete pr[k];
 const K1 = "Ký HĐMB trong 7 ngày sau đăng ký: 15% (gồm 50 triệu tiền cọc)";
 Object.assign(pr, {payNames:{tts:"thanh toán sớm",ttc:"tiến độ",htls:"vay hỗ trợ lãi suất"}, baseKey:"ttc", cashKey:"tts", priceDate:"đợt 8–12/2026", priceLbl:"giá dự kiến CĐT đưa ra lúc kick off",
  pmCmp:[63,92], pmNote:"đơn giá dự kiến Lumière Ocean Crest khoảng 70–92 triệu/m² thông thủy theo tiến độ, 63–83 triệu/m² nếu thanh toán sớm", pmTxt:"khoảng 63–92 tr/m²",
  notSale:"dự án mới kick off, CĐT chưa ra hàng nên chưa có căn để ký; giá và chính sách là dự kiến, có thể đổi khi mở bán",
  gate:"Pháp lý: CĐT chưa ra hàng, chưa ký được HĐMB; chờ văn bản đủ điều kiện bán", phapBadge:"Đã kick off, CĐT chưa ra hàng",
  nbRead:"Đơn giá Lumière Ocean Crest (giá dự kiến CĐT đưa ra) so với giá rao các dự án căn hộ khác trong Ocean Park 2, 3 (bình quân khoảng {avg} tr/m²): từ {lo} tới {hi}.",
  fin:{loan:0.7, packs:[0.7], years:25, rates:[7.5,10,13], note:"Theo chính sách dự kiến CĐT đưa ra: vay 70% lãi 0% tới 6/2028, vay 50% lãi 0% tới 9/2028, sau đó cố định 7,5%/năm trong 24 tháng, ân hạn gốc 24 tháng, rồi thả nổi. CĐT chưa ra hàng, chính sách có thể đổi."},
  pay:{plans:{
    ttc:{name:"Theo tiến độ (vốn tự có)", price:"ttc", note:"Giá gốc. 15% khi ký HĐMB, 60% chia nhiều đợt tới 2/2028, 25% khi nhận nhà. Mốc ngày theo chính sách dự kiến lúc kick off; CĐT chưa ra hàng nên lịch đóng có thể dời.",
     steps:[[0.15,K1],[0.10,"Đợt 2: 10% (mốc cũ 15/10/2026 đã qua, chờ lịch mới; tạm tính đóng cùng lúc ký)"],[0.10,"15/01/2027: 10%"],[0.10,"15/04/2027: 10%"],[0.05,"15/06/2027: 5%"],[0.05,"15/08/2027: 5%"],[0.05,"15/10/2027: 5%"],[0.05,"15/12/2027: 5%"],[0.05,"15/01/2028: 5%"],[0.05,"15/02/2028: 5%"],[0.25,"Nhận nhà (dự kiến quý I/2028): 25% cộng 2% kinh phí bảo trì"]]},
    tts:{name:"Thanh toán sớm (vốn tự có)", price:"tts", note:"Giá thấp hơn giá tiến độ khoảng 10%. Đóng đủ trong 30 ngày kể từ ký HĐMB.", steps:[[0.15,K1],[0.85,"Trong 30 ngày kể từ ký HĐMB: 85%. Khi nhận nhà đóng thêm 2% kinh phí bảo trì"]]},
    v70:{name:"Vay 70% hỗ trợ lãi suất", price:"htls", loan:0.7, note:"Giá cao hơn giá tiến độ khoảng 7,5%. Lãi 0% tới 6/2028, sau đó cố định 7,5%/năm trong 24 tháng. Vốn tự có 30%: 15% khi ký HĐMB, 15% trong 30 ngày sau đó, cùng lúc ngân hàng giải ngân 70%.", steps:[[0.15,K1],[0.15,"Trong 30 ngày kể từ ký HĐMB: 15% vốn tự có còn lại"],[0.70,"Cùng lúc đó: ngân hàng giải ngân 70%. Khi nhận nhà đóng thêm kinh phí bảo trì",1]]}},
   steps:[[0.15,K1],[0.60,"9 đợt, tới 15/02/2028: 60%"],[0.25,"Nhận nhà: 25% cộng 2% kinh phí bảo trì"]],
   perks:["Miễn phí quản lý 24 tháng kể từ ngày CĐT gửi thông báo bàn giao","Chiết khấu Early Bird 2% cho khách mới, 3% cho cư dân Masterise Homes: đợt công bố trước ghi hạn 30/9/2026, hỏi còn áp dụng không","Có thêm gói vay 50%, lãi 0% tới 9/2028"],
   mo:{ttc:[0,0,1,4,6,8,10,12,13,14,15], tts:[0,1], v70:[0,1,1]}, hand:15, self:[9,12], after:10, yrs:23,
   selfTxt:"Bạn tự vay ngân hàng phần còn thiếu: hỏi trước ngân hàng có nhận thế chấp HĐMB không. ", ttsNeed:"đủ 100% giá bán trong khoảng 30 ngày", ttsCK:"thấp hơn giá tiến độ khoảng 10%",
   foot:"Giá, chiết khấu, gói vay đều là dự kiến CĐT đưa ra, có thể đổi khi ra hàng. Gói vay CĐT: lãi 0% tới 6/2028, sau đó cố định 7,5%/năm trong 24 tháng. Tự vay: lãi bình quân 9–12%/năm tính từ lúc giải ngân. Nhận nhà tính tạm khoảng tháng 15 sau khi ký (quý I/2028). Kinh phí bảo trì 2% đóng khi nhận nhà; bảng giá ghi all-in, hỏi lại đã gồm VAT và đã trừ chiết khấu nào.",
   src:"Giá và chính sách dự kiến CĐT đưa ra cho Lumière Ocean Crest (Thành Phát cung cấp 22/12/2026); khớp bảng giá đăng trên diaocviet.org. CĐT chưa ra hàng, giá chốt khi mở bán"}});
 pr.giaMets = [["Thanh toán sớm (dự kiến)","khoảng 63–83 tr/m²"],["Theo tiến độ (dự kiến)","khoảng 70–92 tr/m²"],["Lumière SpringBay (rao)","khoảng 63–86 tr/m²"],["Masteri Grand Coast (rao)","khoảng 59–82 tr/m²"]];
})();

hi({id:"ioc", park:"op2", name:"Imperia Ocean City", short:"IOC", dev:"của MIK Group", tw:"phân khu", handed:false, fromCdt:true, paid:0.2, hand:26, pm:[52,68],
 alias:["imperia ocean city","imperia ocean park 2","the parkland","parkland","spring garden","forest garden","mik ocean park 2","mik op2"],
 ho:"dự kiến quý I–II/2029", hoShort:"Spring Garden quý I, Prime Garden quý II, theo chính sách bán hàng 10/2026", hoNote:"Chính sách bán hàng từ 15/10/2026 ghi dự kiến: Spring Garden quý I/2029, Prime Garden quý II/2029; nguồn cũ ghi quý III/2028. CĐT chưa công bố ngày chính thức.",
 alt:"Masteri Trinity Square cùng tầm giá, nhận nhà đầu 2027",
 zone:"Imperia Ocean City (MIK Group) rộng 33,68 ha, quy hoạch 32 tòa tối đa 35 tầng ở trung tâm Ocean Park 2. Giai đoạn 1 là The Parkland: Spring Garden (P1, P2, P3, P5; 2.176 căn), Forest Garden (có P6, P8). Đang mở bán",
 at:"Khu trung tâm Ocean Park 2, đối diện phân khu Chà Là.",
 towers:[["SG","The Parkland - Spring Garden","4 tòa P1, P2, P3, P5","Spring Garden thuộc The Parkland: 4 tòa P1, P2, P3, P5, 35 tầng, 2 hầm, 2.176 căn, 31,6–80,4 m². Tin rao tháng 12/2026 chủ yếu ở phân khu này.",["spring garden","toa p1","toa p2","toa p3","toa p5"]],["FG","The Parkland - Forest Garden","có tòa P6, P8","Forest Garden thuộc The Parkland, có tòa P6, P8, căn 31,6–149 m². Tên các tòa còn lại CĐT chưa công bố đủ.",["forest garden","toa p6","toa p8"]]],
 nice2:"2PN góc nhìn công viên nội khu, tầng trung", phap:PHW("Trang bán hàng ghi sổ hồng không thời hạn: kiểm tra văn bản đủ điều kiện bán, mốc ký HĐMB."), cdt:MIK, xd:[74,"Chuẩn Imperia của MIK: xem danh mục bàn giao trong HĐMB.",[["Bàn giao","theo HĐMB"]]],
 noi:[78,"Khu 33,68 ha có công viên, bể bơi riêng theo phân khu, 2 tầng hầm; dùng chung công viên sóng, Vincom của Ocean Park 2."], lapnay:[40,"Chưa bàn giao (dự kiến quý I/2029): chưa ở ngay được."],
 gia:[68,"Giá rao 12/2026 khoảng 52–68 triệu/m²: 2PN khoảng 3,02–3,35 tỷ, 3PN khoảng 4,75–5,35 tỷ. Ngang Masteri Trinity Square nhưng nhận nhà sau khoảng 2 năm."],
 tk:[42,"CĐT còn bán nhiều đợt (quy hoạch 32 tòa), chờ tới 2029: bán lại sớm phải cạnh tranh với chính CĐT."], tang:[60,"Nhìn 3–5 năm: nhận nhà sau khi hạ tầng 2027 xong. Nguồn cung của chính dự án rất lớn nên khó tăng nhanh."],
 rr:[66,"Đánh giá tại thời điểm nhận nhà (dự kiến quý I/2029). Rủi ro chính: tiến độ kéo dài, nhiều đợt mở bán sau, lãi vay."], giugia:[52,"Đang bán đợt đầu, chưa có tin cắt lỗ; các đợt sau của CĐT quyết định mặt bằng giá."],
 buy:[["ok","2BR 58 m² khoảng 3,02–3,35 tỷ (52–57 tr/m²): đơn giá thấp, đóng giãn tới 2029."],["ok","3BR 80,4 m² khoảng 4,75–5,35 tỷ: 3PN quanh 5 tỷ, hợp gia đình."],["warn","1BR+ khoảng 2,5–3,25 tỷ: nhiều căn cùng loại."]],
 risk:["Hỏi rõ mốc ký HĐMB và tiền đóng trước khi có HĐMB."], pick:"2PN hoặc 3PN góc nhìn công viên nội khu, tầng trung; so với Masteri Trinity Square trước khi cọc.",
 src:[["Batdongsan – bán căn hộ Ocean Park 2 (xem 31/12/2026)",BDS("ban-can-ho-chung-cu-vinhomes-ocean-park-2")],["Trang bán hàng The Parkland – Imperia Ocean City","https://imperia-oceancity.vn/the-parkland"],S_THUE,S_PK2,S_VE],
 s:S([68,"Giá rao 52–68 tr/m², thấp hơn Grand Coast, SpringBay.",[["Giá rao 12/2026","khoảng 52–68 tr/m²"],["2PN","khoảng 3,02–3,35 tỷ"]]],[28,"Quy hoạch 32 tòa, riêng The Parkland hàng nghìn căn.",[["Quy hoạch","32 tòa"]]],[42,"Bán lại phải cạnh tranh với CĐT.",[["Bàn giao","dự kiến quý I/2029"]]],TS,[66,"2PN khoảng 3 tỷ, 3PN quanh 5 tỷ.",[["3PN","khoảng 4,75–5,35 tỷ"]]],[70,"Chưa bàn giao, chưa có sổ.",[["Hình thức","HĐMB với CĐT"]]],[32,"Chưa có dòng tiền tới 2029.",[LAI]]),
 big:"CÂN NHẮC, chọn đúng căn: 2PN, 3PN nếu cần đóng giãn và chờ được tới 2029.", text:"Khu căn hộ lớn của MIK ở trung tâm Ocean Park 2, giá mềm, đóng giãn tới 2029. Bù lại quy hoạch 32 tòa nên nguồn cung rất lớn.",
 fit:fit("Cần giữ qua 2029, nguồn cung của chính dự án lớn.","Chưa có tiền thuê tới 2029.","Hợp nếu cần đóng giãn và chờ được.","Thương hiệu nhỏ hơn Masterise."),
 pbuy:[["ok","2PN, 3PN."],["warn","Studio, 1PN: nhiều căn cùng loại."]], prisk:["Nhận nhà 2029.","CĐT còn bán nhiều đợt."],
 sale:21, u:{"Studio":{p:[2.06,2.06],k:"warn"},"1PN":{p:[2.5,3.25],k:"warn"},"2PN":{p:[3.02,4.05],k:"ok"},"3PN":{p:[4.75,5.35],k:"ok"}}});

hi({id:"mel", park:"op3", name:"Masteri Era Landmark", short:"Era", tw:"phân khu", dev:"của Masterise Homes", handed:false, fromCdt:true, paid:0.3, hand:12, pm:[57,73],
 alias:["masteri era landmark","era landmark","masteri era","masteri ocean park 3","masterise ocean park 3","the spark","the vision","the flow"],
 ho:"dự kiến quý IV/2027 – quý III/2028", hoShort:"các nguồn ghi khác nhau; chính sách 12/2026 ghi Vision quý III/2028", hoNote:"Chính sách bán hàng 12/2026 ghi phân khu Vision nhận nhà dự kiến quý III/2028. Trang tổng hợp 11/2026 ghi quý IV/2027, nhiều trang bán hàng ghi quý I/2028; tòa C3Z3 cất nóc 17/10/2026. CĐT chưa công bố ngày chính thức.",
 alt:"Masteri Trinity Square ở Ocean Park 2 cùng Masterise, nhận nhà đầu 2027",
 zone:"Masteri Era Landmark (Masterise Homes) gồm 10 tòa khoảng 28 tầng trên 11,2 ha ở Ocean Park 3, 3 phân khu The Spark, The Vision, The Flow. Ra mắt 11/2025",
 at:"Khu căn hộ Masterise duy nhất trong Ocean Park 3.",
 towers:[["SP","The Spark","tin rao có tòa Spark 3","Phân khu The Spark; có tin 2PN+ 64,3 m² tòa Spark 3 khoảng 4,19 tỷ.",["the spark"]],["VI","The Vision","phân khu của Era Landmark","Phân khu The Vision. Danh sách tòa: chưa có nguồn xác nhận.",["the vision"]],["FL","The Flow","phân khu của Era Landmark","Phân khu The Flow. Danh sách tòa: chưa có nguồn xác nhận.",["the flow"]]],
 nice2:"2PN+ góc nhìn công viên, Paradise Bay, tầng trung", phap:PHW("Kiểm tra văn bản đủ điều kiện bán và thời hạn sở hữu trong HĐMB."), cdt:MS, xd:[82,"Chuẩn Masteri: xem danh mục bàn giao trong HĐMB.",[["Bàn giao","theo HĐMB"]]],
 noi:[80,"Khu 11,2 ha có bể bơi, gym, sân chơi riêng theo phân khu; gần Paradise Bay 12,3 ha."], lapnay:[44,"Chưa bàn giao (dự kiến quý IV/2027): chưa ở ngay được."],
 gia:[60,"Giá rao 12/2026 khoảng 57–73 triệu/m²: Studio khoảng 1,8–2,3 tỷ, 2PN+ khoảng 3,91–4,66 tỷ. Cao hơn The CityOn cùng khu khoảng 1/4, nhận nhà sớm hơn gần 3 năm."],
 tk:[44,"Khoảng 20 tin bán, 2 tin cắt lỗ ở căn nhỏ; khu còn thưa dân."], tang:[62,"Nhìn 3–5 năm: nhận nhà ngay sau mốc hạ tầng 2027. Ocean Park 3 còn thưa dân nên cần thời gian."],
 rr:[70,"Đánh giá tại thời điểm nhận nhà (dự kiến quý IV/2027). Rủi ro chính: tiến độ, lãi vay thả nổi trước ngày nhận nhà."], giugia:[54,"2 trong 20 tin cắt lỗ trong 30 ngày, ở Studio và 1PN+; 2PN+ chưa có tin cắt lỗ."],
 buy:[["ok","2BR+ 60–68,4 m² khoảng 3,91–4,66 tỷ: chưa có tin cắt lỗ, hợp gia đình."],["warn","Studio khoảng 1,8–2,3 tỷ: 1/8 tin cắt lỗ, nhiều căn cùng loại."],["warn","1BR+ khoảng 2,5–3,2 tỷ: 1/7 tin cắt lỗ trong 30 ngày, có tin ghi giảm 500–700 triệu."]],
 risk:["Ocean Park 3 chưa có Vinschool, Vincom trong khu: phải sang Ocean Park 2."], pick:"2PN+ góc nhìn công viên hoặc Paradise Bay, tầng trung.",
 src:[SB("Masteri Era Landmark","masteri-era-landmark"),["duanvinhomes.vn – Masteri Era Landmark 10 tòa (27/10/2026)","https://duanvinhomes.vn/tin-tuc/phan-khu-era-landmark-vinhomes-ocean-park-3/"],S_THUE,S_PK3,S_CH3,S_VE],
 s:S([60,"Giá rao 57–73 tr/m².",[["Giá rao 12/2026","khoảng 57–73 tr/m²"],["2PN+","khoảng 3,91–4,66 tỷ"]]],KHS,[44,"Khu còn thưa dân.",[["Tin rao bán","khoảng 20 tin"]]],TS,[64,"2PN+ chưa có tin cắt lỗ.",[["2PN+","khoảng 3,91–4,66 tỷ"]]],[72,"Chưa bàn giao, chưa có sổ.",[["Bàn giao","dự kiến quý IV/2027"]]],[34,"Chưa có dòng tiền tới cuối 2027.",[LAI]]),
 big:"CÂN NHẮC, chọn đúng căn: 2PN+ để ở từ cuối 2027, vay ít.", text:"Căn hộ Masterise duy nhất ở Ocean Park 3, dự kiến nhận nhà quý IV/2027. Khu còn thưa dân, căn nhỏ đã có tin cắt lỗ.",
 fit:fit("Giữ qua 2027–2028, khu cần thời gian đông dân.","Chưa có tiền thuê tới cuối 2027.","Hợp gia đình trẻ chờ được tới cuối 2027.","Thương hiệu Masteri, cần giữ lâu."),
 pbuy:[["ok","2PN+."],["warn","Studio, 1PN: có tin cắt lỗ."]], prisk:["Khu còn thưa dân.","Nhận nhà cuối 2027."],
 sale:20, u:{"Studio":{p:[1.8,2.3],k:"warn"},"1PN":{p:[2.5,3.2],k:"warn"},"2PN":{p:[3.29,4.66],k:"ok"},"3PN":{p:[6.1,6.3],k:"warn"}}});

hi({id:"cto", park:"op3", name:"The CityOn", short:"CityOn", dev:"của MIK Group", handed:false, fromCdt:true, paid:0.2, hand:44, pm:[45,55],
 alias:["the cityon","cityon","city on","mik ocean park 3","mik op3","imperia ocean park 3","toa a2"],
 ho:"dự kiến quý III/2030", hoShort:"trang bán hàng; ký HĐMB dự kiến 8/2027", hoNote:"Hai trang bán hàng cùng ghi quý III/2030; ký thỏa thuận 10% từ 10/2026, ký HĐMB dự kiến 8/2027. CĐT chưa công bố ngày chính thức.",
 alt:"Imperia Ocean City cùng MIK hoặc Masteri Trinity Square nhận nhà sớm hơn",
 zone:"The CityOn (MIK Group) rộng khoảng 20,9 ha ở Ocean Park 3, 6 phân khu A–F; số tòa các nguồn lệch nhau (23, 24 hoặc 32). Đợt đầu là phân khu A, 4 tòa, 2.119 căn, đang bán tòa A2. Dự kiến bàn giao quý III/2030",
 at:"Tin rao ghi gần ga metro số 8 theo quy hoạch (chưa có mốc xây).",
 towers:[["A2","Tòa A2 (phân khu A)","tòa mở bán đầu tiên, 35 tầng","Tòa A2 mở bán đầu tiên, khoảng 601 căn, 35 tầng; tầng 3–31 có 14 căn/sàn. Các tòa khác chưa có tin rao.",["toa a2"]]],
 nice2:"2PN góc nhìn hồ, tầng trung", phap:[62,"Rất sớm: mới ký thỏa thuận 10%, HĐMB dự kiến 8/2027. Trang bán hàng ghi sở hữu lâu dài và đủ điều kiện bán: đòi xem văn bản của Sở Xây dựng trước khi đóng tiền.",[["Hình thức","thỏa thuận đặt cọc, HĐMB dự kiến 8/2027"]]], cdt:MIK,
 xd:[72,"Xem danh mục bàn giao trong HĐMB; dự án mới khởi công quý IV/2026 theo trang bán hàng.",[["Bàn giao","theo HĐMB"]]],
 noi:[74,"Theo quy hoạch: bể bơi, công viên, 2 tầng hầm. Dùng chung Paradise Bay của Ocean Park 3."], lapnay:[34,"Chưa bàn giao (dự kiến quý III/2030): chưa ở ngay được."],
 gia:[70,"Giá rao 12/2026 khoảng 45–55 triệu/m², thấp nhất nhóm căn hộ Ocean Park 2, 3: Studio khoảng 1,5–1,7 tỷ, 2PN khoảng 2,67–3,08 tỷ. Nhiều tin là giá đã trừ chiết khấu trả sớm."],
 tk:[36,"Khoảng 62 tin bán cùng lúc, hầu hết hàng CĐT; chưa ký HĐMB nên rất khó bán lại trước 8/2027."], tang:[56,"Giá vào thấp, nhưng phải chờ tới 2030 và còn nhiều phân khu mở bán sau."],
 rr:[56,"Rủi ro cao nhất nhóm: chờ gần 4 năm, đóng tiền trước khi có HĐMB, số tòa và quy mô các nguồn còn lệch nhau."], giugia:[48,"Mới mở bán, chưa có tin cắt lỗ; các đợt sau của CĐT quyết định mặt bằng giá."],
 buy:[["warn","2BR 57,6–58,4 m² khoảng 2,67–3,08 tỷ: vốn đầu thấp, chỉ hợp người chờ được tới 2030."],["warn","3BR 81,5 m² khoảng 3,9 tỷ: 3PN rẻ nhất khu, chờ lâu."],["warn","Studio, 1BR+: 28 tin cùng lúc, nhiều căn cùng loại."]],
 risk:["Đóng tiền trước khi có HĐMB (dự kiến 8/2027): đòi văn bản đủ điều kiện bán, điều khoản hoàn tiền nếu chậm ký."], pick:"2PN hoặc 3PN góc, chỉ khi chấp nhận chờ tới 2030; cần ở sớm thì xem Masteri Trinity Square.",
 src:[SB("The CityOn","the-cityon"),["Trang bán hàng The CityOn","https://the-cityon.com.vn/"],["Trang bán hàng MIK – The CityOn","https://imperiaoceancity-mik.vn/the-cityon/"],S_THUE,S_PK3,S_CH3,S_VE],
 s:S([70,"Giá rao 45–55 tr/m², thấp nhất khu.",[["Giá rao 12/2026","khoảng 45–55 tr/m²"],["2PN","khoảng 2,67–3,08 tỷ"]]],[26,"Quy hoạch trên 20 tòa.",[["Tin rao bán","khoảng 62 tin"]]],[36,"Chưa ký HĐMB, khó bán lại sớm.",[["Ký HĐMB","dự kiến 8/2027"]]],TANG(58,"Chờ tới 2030, hạ tầng khi đó đã xong nếu đúng mốc."),[62,"2PN khoảng 3 tỷ, vốn đầu thấp.",[["2PN","khoảng 2,67–3,08 tỷ"]]],[60,"Mới ký thỏa thuận, chưa có HĐMB.",[["Bàn giao","dự kiến quý III/2030"]]],[28,"Chưa có dòng tiền tới 2030.",[LAI]]),
 big:"CÂN NHẮC: đơn giá thấp nhất khu nhưng chờ tới 2030, chưa có HĐMB.", text:"Dự án mới mở bán của MIK ở Ocean Park 3, vốn đầu thấp. Phải chờ tới 2030, HĐMB dự kiến 8/2027 nên rủi ro cao hơn các dự án cùng khu.",
 fit:fit("Vốn đầu thấp nhưng khó bán lại trước khi có HĐMB.","Chưa có tiền thuê tới 2030.","Chỉ hợp người chưa cần nhà trước 2030.","Chờ lâu, nguồn cung lớn."),
 pbuy:[["warn","2PN, 3PN nếu chờ được tới 2030."],["warn","Studio, 1PN: rất nhiều căn cùng loại."]], prisk:["Nhận nhà 2030.","Đóng tiền trước khi có HĐMB."],
 sale:62, u:{"Studio":{p:[1.5,1.7],k:"warn"},"1PN":{p:[2.17,2.3],k:"warn"},"2PN":{p:[2.67,3.32],k:"ok"},"3PN":{p:[3.9,3.9],k:"ok"}}});
})();
