/* Hồ sơ riêng các dự án căn hộ trong Vinhomes Smart City (Tây Mỗ, Hà Nội), cập nhật 24/12/2026.
   Phiếu: smc = căn hộ Vinhomes, 5 phân khu SP The Sapphire (1, 2, 3, 4), MI The Miami, SK The Sakura, TK The Tonkin, CP The Canopy;
   mwh Masteri West Heights (A–D), lev Lumière Evergreen (A1–A3) của Masterise; isc Imperia Smart City (I1–I5), isp The Sola Park (G1–G3, G5–G6), vic The Victoria (V1–V3) của MIK Group.
   - Giá bán, giá thuê: tin rao trên trang từng phân khu Batdongsan (giá bán xem 24/12/2026, giá thuê xem 22/12/2026), bỏ tin trùng, chuyển tin đăng nhầm phân khu (theo tên phân khu ghi ở tiêu đề),
     lấy khoảng giữa (bỏ 15% tin rẻ nhất và 15% tin đắt nhất). Loại căn chia theo diện tích ghi trên tin: Studio dưới 36 m², 1PN+ 36–53, 2PN 53–59 (1 WC), 2PN+ 59–75 (2 WC), 3PN từ 74–80 m² tùy dự án.
   - Mỗi dòng ROWS: [diện tích], [giá tỷ], [tr/m²], số tin bán, số tin cắt lỗ, [thuê triệu/tháng], số tin thuê.
   - Số tòa, mốc bàn giao: duanvinhomes.vn (25/10/2026), housenow.com.vn (3/2026), vinhomessmartcitytaymo.com (T11/2026), vinhomescityland.vn (29/11/2026); các nguồn lệch nhau thì ghi "cần xác nhận".
   - Tin rao rất ít khi ghi rõ tòa: các dự án Masterise, MIK dùng chung khoảng giá cả dự án cho mọi tòa.
   - Không tự ước giá thuê: dòng không có tin cho thuê thì để trống. Giá là giá rao, không phải giá giao dịch. */
(function(){
const D = window.DXT_DATA, DEEP = window.DXT_DEEP, PR = window.DXT_PROFILE;
if(!D||!D.projects||!PR||!PR.op1c||!PR.lop) return;
const P = D.projects, SMC = P.find(p=>p.id==="smc"); if(!SMC) return;
const clone = o => JSON.parse(JSON.stringify(o));
const vn = x => String(x).replace(".", ","), rg = a => a[0]===a[1] ? vn(a[0]) : vn(a[0])+"–"+vn(a[1]);
const TEN = {"Studio":"Studio","1BR+":"1PN, 1PN+","2BR":"2PN","2BR+":"2PN+","3BR":"3PN","3BR+":"3PN+","4BR":"4PN"};
/* dựng từng dòng căn từ số liệu tin rao */
const mk = (rows, all, extra) => { const o = {}; for(const [k,[a,p,m,n,cut,r,rn]] of Object.entries(rows)){
  const few = n<4 ? " Ít tin, giá chỉ để tham khảo." : "";
  o[k] = {a, g: {cn: p}, k: n<4||cut>=Math.max(3,n*0.25) ? "warn" : "ok",
   note: `${n} tin bán${all||""} ${rg(p)} tỷ (${rg(m)} tr/m²)${cut?`, ${cut} tin cắt lỗ`:""}; `+(r?`${rn} tin cho thuê ${rg(r)} triệu.`:`chưa có tin cho thuê ${TEN[k]}.`)+few};
  if(cut) o[k].cut = cut; if(r){ o[k].r = r; o[k].rn = rn; }
  if(extra&&extra[k]) Object.assign(o[k], extra[k], {note: o[k].note+(extra[k].note?" "+extra[k].note:"")});
 } return o; };
const ROWS = {
 SP: {"Studio":[[28,35],[1.6,2.1],[52,66],17,1,[5.8,7.5],5], "1BR+":[[43,48],[2.35,2.79],[55,64],33,1,[5,8],6], "2BR":[[54,55],[3,3.5],[55,64],30,3,[8,9],5], "2BR+":[[62,65],[3.5,3.95],[55,60],22,1,[8,11],5], "3BR":[[74,98],[3.99,5.5],[53,63],20,2,[12.5,17],3]},
 MI: {"Studio":[[28,32],[1.53,2.08],[52,74],6,1,[4.5,7.5],6], "1BR+":[[43,47],[2.6,2.9],[60,63],7,4,[6.5,6.5],1], "2BR":[[54,55],[3.05,3.5],[55,64],5,2,[10,10],1], "2BR+":[[62,65],[3.8,4.3],[58,67],17,2,[9,12],11], "3BR":[[74,107],[4.4,5.5],[59,68],10,3,null,0]},
 SK: {"Studio":[[32,35],[1.8,2.2],[53,64],12,1,[5.5,7],7], "1BR+":[[42,47],[2.42,2.88],[51,67],5,1,[7.5,9.5],11], "2BR":[[54,55],[3.12,4.55],[57,83],6,1,[8.5,9.5],3], "2BR+":[[61,64],[3.5,4.3],[57,69],10,0,[9,10.5],7], "3BR":[[75,98],[4.6,5.95],[59,73],7,0,[10,14],9]},
 TK: {"Studio":[[25,29],[1.8,2.6],[63,104],3,0,null,0], "1BR+":[[50,50],[3.2,3.8],[64,76],2,0,[9,11.5],3], "2BR+":[[62,73],[4.5,5],[69,77],14,1,[11,14],16], "3BR":[[80,88],[6.29,7.5],[76,86],3,0,[16.5,16.5],1]},
 CP: {"Studio":[[29,30],[1.68,2.2],[56,75],5,0,[7,7.5],3], "1BR+":[[43,50],[2.5,3.45],[59,69],8,0,[9,10],2], "2BR+":[[64,74],[4.2,5.09],[64,72],8,0,[9,13],11], "3BR":[[75,84],[4.75,6.3],[63,75],11,0,[9,12.5],3]},
 mwh: {"Studio":[[26,35],[1.9,2.35],[65,80],18,0,[8.5,8.5],2], "1BR+":[[42,48],[3,3.3],[67,72],29,2,[8,10],10], "2BR":[[54,55],[4,4.1],[73,76],6,0,[9,13],2], "2BR+":[[60,75],[4.2,5.85],[67,78],36,1,[9,14],12], "3BR":[[80,89],[6.8,7.5],[85,90],8,0,[13,16],3], "4BR":[[127,128],[12.5,12.5],[98,98],2,0,null,0]},
 lev: {"Studio":[[30,32],[2.8,2.9],[91,93],2,1,[9,9],1], "1BR+":[[41,49],[3.16,4.3],[67,83],9,2,[8,13],6], "2BR":[[58,58],[4.5,4.5],[78,78],1,0,[11.5,11.5],1], "2BR+":[[61,76],[4.4,5.6],[67,84],21,7,[9.5,15.5],12], "3BR":[[80,99],[6.7,8.75],[79,99],19,1,[16,25],8], "3BR+":[[112,120],[9.99,11],[83,98],5,0,[20,20],1], "4BR":[[131,141],[13.3,14.5],[96,110],3,0,[27,27],1]},
 isc: {"Studio":[[28,32],[1.7,2.8],[53,90],5,0,[6.8,6.8],1], "1BR+":[[43,47],[2.4,3.2],[51,74],8,0,[7,9.5],8], "2BR":[[54,55],[3.05,3.65],[56,66],15,2,[7,11],2], "2BR+":[[63,68],[3.88,4.3],[61,65],15,0,[8.5,14.5],6], "3BR":[[75,76],[4.29,5.1],[57,67],6,0,[11,11],1]},
 isp: {"Studio":[[32,35],[1.7,1.85],[53,58],9,3,[5.5,7],9], "1BR+":[[43,48],[2.25,2.85],[52,63],31,12,[6,8.5],32], "2BR":[[54,55],[3,3.5],[55,65],36,10,[7,8],15], "2BR+":[[61,65],[3.6,3.9],[56,62],21,9,[8,10],15], "3BR":[[75,76],[4.2,4.5],[55,60],28,13,[9.5,10],9]},
 vic: {"Studio":[[28,32],[1.79,1.9],[64,66],9,3,null,0], "1BR+":[[45,48],[2.9,3.15],[63,70],14,10,null,0], "2BR+":[[63,67],[3.9,4.4],[61,67],24,10,null,0], "3BR":[[82,85],[5,5.75],[61,70],11,6,null,0]}
};
const BDS = s => "https://batdongsan.com.vn/"+s;
const S_M5 = ["Việt Nam News – khởi công metro số 5","https://vietnamnews.vn/society/1732292/ha-noi-launches-construction-of-metro-line-5-to-boost-westward-urban-growth.html"];
const S_PK = ["duanvinhomes.vn – các phân khu Vinhomes Smart City (10/2026)","https://duanvinhomes.vn/tin-tuc/phan-khu-vinhomes-smart-city/"];
const S_TD = ["HouseNow – tiến độ từng phân khu Smart City (3/2026)","https://www.housenow.com.vn/news/cap-nhat-tien-do-vinhomes-smart-city-moi-nhat-tat-ca-phan-khu-323"];
const S_PH = ["Trang cư dân Smart City Tây Mỗ – phí dịch vụ, bàn giao theo tòa","https://vinhomessmartcitytaymo.com/cu-dan/phi-dich-vu/"];
const S_TI = ["Tin nhanh Chứng khoán – tiện ích đã vận hành ở Smart City (17/11/2026)","https://www.tinnhanhchungkhoan.vn/vinhomes-smart-city-suc-hut-cua-dai-do-thi-da-van-hanh-tai-phia-tay-ha-noi-post401603.html"];
const S_KH = ["Tiện ích khung Smart City, ngày mở công viên","https://chungcuvinhomessmartcity.com.vn/tien-ich-khung-vinhomes-smart-city/"];
const SB = (n,s) => [`Batdongsan – bán ${n} (xem 24/12/2026)`, BDS("ban-can-ho-chung-cu-"+s)], SR = (n,s) => [`Batdongsan – cho thuê ${n}`, BDS("cho-thue-can-ho-chung-cu-"+s)];

/* ===== phần dùng chung cả khu ===== */
const INFRA = [
 ["Metro", "Metro số 5 Văn Cao – Hòa Lạc (dọc Đại lộ Thăng Long)", 1, "build:2030", "khởi công 12/2025, mục tiêu hoàn thành 2030, chưa công bố ngày chạy tàu"],
 ["Đường lớn", "Đại lộ Thăng Long, Vành đai 3 trên cao", null, "run", "đang khai thác"],
 ["Vành đai", "Đường song hành Vành đai 4", null, "run", "thông xe kỹ thuật 6/2026"],
 ["Thể thao", "Sân vận động Quốc gia Mỹ Đình, Trung tâm Hội nghị Quốc gia", 4, "run", "đang hoạt động"],
 ["Thương mại", "Vincom Mega Mall Smart City (khoảng 68.000 m²)", null, "run", "trong khu, mở 4/2022"],
 ["Y tế", "Bệnh viện Vinmec Smart City", null, "run", "trong khu, hoạt động từ khoảng 10/2024"],
 ["Trường học", "Vinschool liên cấp", null, "run", "trong khu"]
];
const NGOAI = [86, "Trong khu, dùng chung cho mọi phân khu: Central Park khoảng 10,2 ha, có hồ khoảng 4,8 ha (một nguồn cũ ghi 7,3 ha) và bãi cát nhân tạo, mở 12/2019; đây là hồ cảnh quan nước ngọt, chưa thấy nguồn nào ghi được tắm, đừng tính là biển hồ như Ocean Park 1. "
 + "Vườn Nhật Zen Park 6,1 ha, mở 9/2019: cổng Torii, đèn lồng, hồ cá Koi, thác đá, BBQ. Công viên thể thao Sportia Park: gần 40 sân, gym ngoài trời. Ba công viên nối nhau khoảng 16,3 ha. "
 + "Vincom Mega Mall khoảng 68.000 m² mở 4/2022, đối diện Vườn Nhật; Vinmec hoạt động từ khoảng 10/2024; Vinschool từ mầm non đến phổ thông; xe buýt điện nội khu. "
 + "Phí theo nguồn 10/2024: BBQ khoảng 200.000 đ/2 giờ, bể bơi ngoài trời khoảng 15.000 đ/lượt, trong nhà 20.000–30.000 đ/lượt. Vé vào các công viên: chưa thấy nguồn ghi, liên hệ Nguyễn Tâm để được cập nhật.",
 [["Central Park", "khoảng 10,2 ha, hồ khoảng 4,8 ha (hồ cảnh quan)"], ["Vườn Nhật Zen Park", "6,1 ha, mở 9/2019"], ["Sportia Park", "gần 40 sân thể thao"], ["Vincom Mega Mall", "khoảng 68.000 m², mở 4/2022"], ["Vinmec", "từ khoảng 10/2024"]]];
const FL = {"Tầng thấp (dưới tầng 10)": [70, "gần sân vườn, nhìn gần, ồn hơn"], "Tầng trung (10–25)": [84, "view thoáng, giá vừa"], "Tầng cao (trên tầng 25)": [87, "nhìn xa ra hồ, Mỹ Đình; chờ thang máy lâu hơn giờ cao điểm"]};
const FC = [["Hồ Central Park, Sportia Park", 88, "view mặt nước, công viên, giá cao nhất"], ["Vườn Nhật Zen Park", 86, "xanh, yên tĩnh"], ["Nội khu, bể bơi", 76, "yên tĩnh, giá vừa"], ["Đại lộ Thăng Long", 62, "thoáng nhưng ồn, bụi"], ["Sát tòa đối diện", 55, "ít riêng tư"]];
const NB = [
 {k:"smc", n:"Căn hộ Vinhomes (Sapphire, Miami, Sakura)", at:"Vinhomes Smart City", km:0.5, st:"Đã bàn giao từ 2020", m:[52,68], p2:[3,4.3], r2:[8,12], tip:"Giá thấp, nhiều căn để chọn."},
 {k:"mwh", n:"Masteri West Heights", at:"Vinhomes Smart City", km:0.5, st:"Đã bàn giao 2023–2024", m:[65,94], p2:[4,5.85], r2:[9,14], tip:"Chuẩn Masteri, đối diện công viên trung tâm."},
 {k:"lev", n:"Lumière Evergreen", at:"Vinhomes Smart City", km:0.5, st:"Bàn giao trong 2026", m:[67,110], p2:[4.4,5.6], r2:[9.5,15.5], tip:"Dòng Lumière, giá cao nhất khu."},
 {k:"isc", n:"Imperia Smart City (MIK)", at:"Vinhomes Smart City", km:0.5, st:"Đã bàn giao 2022–2024", m:[50,74], p2:[3.05,4.3], r2:[7,14.5], tip:"MIK, gần công viên trung tâm."},
 {k:"isp", n:"The Sola Park (MIK)", at:"Vinhomes Smart City", km:0.7, st:"G1–G3 đang bàn giao cuối 2026", m:[52,65], p2:[2.97,3.9], r2:[7,10], tip:"Căn mới, nhiều tin cắt lỗ nhất khu."},
 {k:"vic", n:"The Victoria (MIK)", at:"Vinhomes Smart City", km:0.7, st:"Chưa bàn giao, dự kiến quý II/2027", m:[61,70], p2:[3.9,4.4], tip:"Chuyển nhượng HĐMB, nhiều tin cắt lỗ."}
];
const CMP = [
 {k:"smc", r:["Căn hộ Vinhomes Smart City","Chung cư bán lại","52–86 tr/m²","ngang","Cùng khu, nhiều phân khu, nhiều mức giá.","Tây Mỗ, Hà Nội"]},
 {k:"mwh", r:["Masteri West Heights","Chung cư bán lại","65–94 tr/m²","cao","Masterise, cùng khu, chuẩn bàn giao cao hơn.","Tây Mỗ, Hà Nội"]},
 {k:"lev", r:["Lumière Evergreen","Chung cư bán lại","67–110 tr/m²","cao","Masterise, dòng cao nhất khu.","Tây Mỗ, Hà Nội"]},
 {k:"isp", r:["The Sola Park (MIK)","Chung cư bán lại","52–65 tr/m²","thap","MIK, căn mới, nhiều tin cắt lỗ.","Tây Mỗ, Hà Nội"]}
];
const fit = (a,b,c,d) => ({"Đầu tư tăng giá":a,"Mua cho thuê":b,"Mua để ở":c,"Tích lũy dài hạn":d});
const INFO2 = "các nguồn ghi lệch nhau, liên hệ Nguyễn Tâm để được xác nhận mốc đúng tòa";

function build(c){
 let p = P.find(x=>x.id===c.id);
 const base = {name:c.name, place:c.id==="smc"?SMC.place:"Vinhomes Smart City, Tây Mỗ, Hà Nội", conf:"Trung bình", alias:c.alias, s:c.s, big:c.big, text:c.text, fit:c.fit, buy:c.pbuy, risk:c.prisk,
  comp:CMP.filter(x=>x.k!==c.id).map(x=>x.r), src:c.src, u:{sale:c.sale, rentN:c.rentN, units:c.u}};
 if(c.id!=="smc"){ base.parent="smc"; base.tag="VSC"; }
 const q15 = Object.assign({}, (p&&p.q15)||SMC.q15||{}); q15.cdt = [c.cdt[0], c.cdt[1]];
 if(p) Object.assign(p, base, {q15}); else { p = Object.assign({id:c.id}, base, {q15}); P.push(p); }
 if(DEEP&&c.id!=="smc"){
  if(DEEP.cl&&!DEEP.cl[c.id]) DEEP.cl[c.id] = DEEP.cl.smc;
  if(DEEP.city&&DEEP.city.hn&&!DEEP.city.hn.includes(c.id)) DEEP.city.hn.push(c.id);
  if(DEEP.views&&!DEEP.views[c.id]) DEEP.views[c.id] = DEEP.views.smc;
 }
 const wait = c.handed===false, B = clone(wait?PR.lop:PR.op1c), pay = B.pay;
 pay.src = `Tin rao ${c.name} trên Batdongsan 12/2026 (giá rao); lãi ưu đãi thị trường 12/2026 theo Dân Việt`;
 if(wait){ const pd = c.paid, pc = x => Math.round(x*100);
  pay.plans.tts.note = `Trả bên bán phần họ đã đóng CĐT (có tin rao ghi khoảng ${pc(pd)}% tới 12/2026, hỏi xem HĐMB gốc), phần còn lại đóng CĐT theo tiến độ và khi nhận nhà.`;
  pay.plans.tts.steps = [[0.10,"Đặt cọc khi ký thỏa thuận chuyển nhượng với bên bán: khoảng 10%"],[pd-0.10,`Ký văn bản chuyển nhượng HĐMB có CĐT xác nhận: trả bên bán phần còn lại, khoảng ${pc(pd-0.10)}%`],[1-pd,`Đóng CĐT các đợt còn lại tới khi nhận nhà: khoảng ${pc(1-pd)}% cộng bảo trì`]];
  pay.steps = [[0.10,"Đặt cọc: khoảng 10%"],[pd-0.10,`Ký chuyển nhượng HĐMB: khoảng ${pc(pd-0.10)}%`],[1-pd,`Tới khi nhận nhà: đóng CĐT khoảng ${pc(1-pd)}% cộng bảo trì`]];
  pay.plans.v70.note = "Gói hỗ trợ lãi của CĐT gắn với HĐMB bên bán, chỉ chuyển sang bạn nếu CĐT và ngân hàng đồng ý: hỏi rõ. Tự vay: bạn chịu lãi ngay.";
  pay.mo = {tts:[0,1,c.hand], v70:[0,1,1]}; pay.hand = c.hand;
  pay.perks = ["Ưu đãi gốc (hỗ trợ lãi, chiết khấu, miễn phí quản lý) đi theo HĐMB của bên bán: hỏi rõ phần nào còn được hưởng"];
  pay.ttsNeed = `khoảng ${pc(pd)}% trong 1 tháng, phần còn lại đóng CĐT tới khi nhận nhà`;
  pay.foot = "Giá căn là giá rao chuyển nhượng (Batdongsan 12/2026), chưa phải giá giao dịch; nhiều tin cắt lỗ nên trả giá thấp hơn. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân, sau đó thả nổi.";
 }
 const pr = Object.assign(B, {
  kinds:["hi"], updated:"24/12/2026", short:c.short, twWord:c.tw||"tòa", devWord:c.dev, handed:!wait, handover:c.ho, handoverShort:c.hoShort, handoverNote:c.hoNote, priceDate:"12/2026",
  priceLbl:wait?"tin rao chuyển nhượng HĐMB Batdongsan 12/2026":"tin rao bán lại Batdongsan 12/2026", altTxt:c.alt, pay, resale:wait?`Giá chuyển nhượng là giá trọn gói: bạn trả bên bán phần họ đã đóng CĐT (trừ phần họ chịu lỗ), rồi tự đóng CĐT các đợt còn lại cộng bảo trì. Hỏi xem HĐMB gốc để biết mức giảm thật.`:B.resale,
  nearbyArea:"căn hộ trong Vinhomes Smart City", nearby:NB.filter(x=>x.k!==c.id).map(({k,...x})=>x), nearbyNote:"Giá là giá rao trên Batdongsan (22/12/2026), đơn giá theo diện tích ghi trên tin rao.",
  nbRead:`Đơn giá rao ${c.name} so với các dự án căn hộ khác trong Smart City (bình quân khoảng {avg} tr/m²): từ {lo} tới {hi}.`,
  zone:c.zone, pm:c.pm, pmCmp:c.pm, pmNote:`đơn giá rao ${c.name} khoảng ${c.pm[0]}–${c.pm[1]} triệu/m² (Batdongsan 12/2026), tùy dòng căn, view`, pmTxt:`khoảng ${c.pm[0]}–${c.pm[1]} tr/m²`,
  giaMets:c.giaMets||[[`${c.name} (rao 12/2026)`,`khoảng ${c.pm[0]}–${c.pm[1]} tr/m²`], ...NB.filter(x=>x.k!==c.id).slice(0,3).map(x=>[x.n+" (rao)",`khoảng ${x.m[0]}–${x.m[1]} tr/m²`])],
  rentNote:"Batdongsan 12/2026", towers:c.towers, facesNote:"Hướng, view theo tin rao và bản đồ khu (chưa có mặt bằng từng tòa có số căn); xem thực tế căn.", floors:FL,
  phap:c.phap, cdt:c.cdt, xd:c.xd,
  vitri:[66,"Trong Vinhomes Smart City, Tây Mỗ, cạnh Đại lộ Thăng Long. Tới Hồ Gươm khoảng 16,3 km, khoảng 44 phút lái xe (Google Maps 08/12/2026, tâm khu); giờ cao điểm lâu hơn.",[["Tới Hồ Gươm","khoảng 16,3 km, 44 phút"],["Kế bên","Đại lộ Thăng Long, Mỹ Đình"]]],
  center:{v:"Hồ Gươm khoảng 44 phút", s:"khoảng 16,3 km lái xe; giờ cao điểm lâu hơn"}, infra:INFRA, ngoai:NGOAI,
  qh:[80,"Metro số 5 Văn Cao – Hòa Lạc khởi công 12/2025 chạy dọc Đại lộ Thăng Long; đường song hành Vành đai 4 thông xe kỹ thuật 6/2026. Metro số 6, 7 mới ở quy hoạch, chưa có mốc."],
  noi:c.noi, cd:[wait?72:82,"Người ở: nhân viên văn phòng Mỹ Đình, Cầu Giấy, Hòa Lạc, gia đình trẻ phía Tây, chuyên gia Nhật, Hàn."+(wait?" Dự án chưa có cư dân, đại đô thị xung quanh đã đông.":"")],
  lapnay:c.lapnay, laptl:[82,"Đại đô thị đã đông dân từ 2020. Nguồn căn cho thuê lớn, thêm The Sola Park, The Victoria nhận nhà 2026–2027 nên phải cạnh tranh giá thuê."],
  gia:c.gia, giaBig:"Căn lớn (3PN trở lên): ít căn hơn, đa phần người mua để ở.", tk:c.tk,
  who:{small:"Người mua lại dòng nhỏ (Studio, 1PN+): nhà đầu tư cho thuê người làm ở Mỹ Đình, Cầu Giấy, người trẻ mua căn đầu tiên.", mid:"Người mua lại 2PN: gia đình trẻ phía Tây, người từ nội đô chuyển sang.", big:"Người mua lại 2PN+, 3PN: gia đình có con, nhiều thế hệ, mua để ở lâu dài."},
  whoLive:{small:"Người mua lại dòng nhỏ (Studio, 1PN+): người trẻ, người độc thân làm ở Mỹ Đình, Cầu Giấy.", mid:"Người mua lại 2PN: gia đình trẻ phía Tây, người từ nội đô chuyển sang.", big:"Người mua lại 2PN+, 3PN: gia đình có con, nhiều thế hệ."},
  khanTxt:[42,"Khoảng 58 tòa căn hộ cùng khu, khoảng 708 tin rao bán một lúc (Batdongsan 22/12/2026): nguồn cung thay thế rất lớn."],
  bigHold:[5,"Căn lớn giữ giá tốt hơn: đa phần người mua để ở nên ít người bán cắt lỗ."], nice2:c.nice2,
  chuky:[c.id==="isp"||wait?66:68,"Thị trường 12/2026: lãi vay thả nổi khoảng 13–16%/năm. The Sola Park, The Victoria có nhiều tin cắt lỗ, kéo mặt bằng cả khu: có lợi cho người mua có tiền sẵn, trả giá được."],
  vonNote:wait?"Mua chuyển nhượng: không có chính sách vay của CĐT cho người mua lại; ngân hàng thường cho vay tới khoảng 70%, thế chấp HĐMB nhận chuyển nhượng.":B.vonNote,
  tang:[60,"Nhìn 3–5 năm tới: khu đã hình thành, tăng chủ yếu theo metro số 5 và Vành đai 4. Nguồn cung lớn, căn mới của MIK giá thấp nên khó tăng mạnh.",[["Metro số 5","khởi công 12/2025"],["Song hành Vành đai 4","thông xe kỹ thuật 6/2026"]]],
  rr:c.rr, giugia:c.giugia, buy:c.buy,
  risk:wait?["Mua chuyển nhượng HĐMB: kiểm tra HĐMB gốc, số tiền bên bán đã đóng CĐT, khoản vay đang có, xác nhận chuyển nhượng của CĐT; đặt cọc có điều khoản hoàn cọc nếu CĐT không xác nhận.",
    {cash:"Trả thẳng: chỉ thanh toán phần lớn cho bên bán khi đã ký văn bản chuyển nhượng có xác nhận của CĐT; chuẩn bị tiền đóng CĐT các đợt còn lại.", loan:"Không có hỗ trợ lãi của CĐT cho người mua lại (trừ khi CĐT, ngân hàng đồng ý chuyển): bạn chịu lãi ngân hàng ngay."},
    "Nhiều tin cắt lỗ: so ít nhất 3–5 căn cùng loại và đòi xem HĐMB gốc.", `Hỏi CĐT mốc bàn giao đúng tòa (${c.ho}).`, "Hỏi ai chịu thuế TNCN 2%, phí công chứng, phí chuyển nhượng; kinh phí bảo trì 2% đóng khi nhận nhà."]
   :["Mua lại: kiểm tra sổ hoặc HĐMB của bên bán, khoản vay đang có, phí quản lý còn nợ, thời gian miễn phí quản lý còn lại.", B.risk[1], ...c.risk],
  pick:c.pick, src:c.src
 });
 delete pr.rentNear; if(wait) pr.rentNear = c.rentNear; else { delete pr.who.U; }
 delete pr.whoU; pr.cpshFee = null;
 if(wait) pr.fin = {loan:0.7, years:25, rates:[8.5,10,13], zeroTxt:"không có lãi 0% của CĐT cho người mua lại (gói hỗ trợ đi theo HĐMB bên bán)", note:`Mua chuyển nhượng ${c.name}: ngân hàng có thể cho vay tới khoảng 70%, thế chấp HĐMB nhận chuyển nhượng; hỏi trước ngân hàng có nhận không.`};
 PR[c.id] = pr;
}
const T = (name, short, info, nice2, units, o) => Object.assign({name, per:0, short, info, nice2, units, faces:FC}, o||{});
const S = (gia,khan,tk,tang,sp,phap,dong) => ({gia,khan,tk,tang,sp,phap,dong});
const HT = [62,"Tăng theo metro số 5, Vành đai 4; nguồn cung lớn nên không kỳ vọng tăng nóng.",[["Metro số 5","khởi công 12/2025"],["Song hành Vành đai 4","thông xe kỹ thuật 6/2026"]]];
const KH = [42,"Đại đô thị khoảng 58 tòa, hàng trăm căn rao bán cùng lúc.",[["Tin rao bán căn hộ cả khu","khoảng 708 tin (22/12/2026)"]]];
const LAI = ["Lãi vay thả nổi","khoảng 13–16%/năm"];
const PHAP = (m) => [86,"Đã bàn giao; căn có sổ thì công chứng sang tên, căn chưa có sổ thì chuyển nhượng HĐMB có xác nhận CĐT: hỏi rõ từng căn."+(m?" "+m:""),[["Hình thức","sang tên sổ hoặc chuyển nhượng HĐMB"]]];
const VH = [90,"Vinhomes (Vingroup): đã bàn giao và vận hành Smart City từ 2020.",[["Đã bàn giao","Sapphire, Miami, Sakura, Tonkin, Canopy"]]];
const MS = [82,"Masterise Homes: đã bàn giao Masteri West Heights, Masteri Waterfront và nhiều dự án ở TP.HCM.",[["Phát triển","Masterise Homes"],["Đã bàn giao ở Hà Nội","Masteri West Heights, Masteri Waterfront"]]];
const MIK = [74,"MIK Group phát triển dòng Imperia ở Hà Nội; trong Smart City đã bàn giao Imperia Smart City (5 tòa), đang bàn giao The Sola Park, đang xây The Victoria. Quy mô, thương hiệu nhỏ hơn Vinhomes, Masterise.",[["Phát triển","MIK Group"],["Đã bàn giao trong khu","Imperia Smart City (I1–I5)"]]];
const RR = [84,"Đã bàn giao, đang vận hành: rủi ro tiến độ không còn. Rủi ro chính: giấy tờ của bên bán (sổ, HĐMB, khoản vay), phí quản lý khi hết thời gian miễn phí."];
const LN = [88,"Đã bàn giao, đã có cư dân; mua xong ở ngay hoặc cho thuê ngay."];
const RISK = ["Hàng trăm căn rao bán cùng khu: so ít nhất 3–5 căn cùng loại, trả giá trước khi cọc.", "Xem căn thực tế: hướng, khoảng cách tới tòa đối diện, tiếng ồn Đại lộ Thăng Long."];

/* ===== Căn hộ Vinhomes Smart City (5 phân khu) ===== */
build({id:"smc", name:"Vinhomes Smart City", short:"Smart City", tw:"phân khu", dev:"của Vinhomes",
 alias:["smart city","vinhomes smart city","tay mo","vinhomes tay mo","can ho smart city","chung cu smart city"],
 ho:"đã bàn giao từ 2020", hoShort:"Sapphire 2020–2021, Miami, Sakura, Tonkin từ 2022, Canopy 2025",
 hoNote:"Sapphire bàn giao 2020–2021; Miami GS1–GS3 2022–2023, GS5–GS6 năm 2026; Sakura từ 10/2022, tòa SA1 khoảng 2025; Tonkin cuối 2022–2023; Canopy khoảng 7/2025. Riêng SA1, GS6, Tonkin "+INFO2+".",
 alt:"The Sola Park cùng khu giá thấp hơn, hoặc Imperia Smart City",
 zone:"Căn hộ do Vinhomes phát triển gồm 5 phân khu: The Sapphire (15 tòa, 4 cụm), The Miami (5 tòa), The Sakura (hợp tác Samty, Nhật Bản), The Tonkin (2 tòa), The Canopy (3 tòa, hợp tác GIC). CĐT đã bán hết, chỉ còn mua lại",
 pm:[52,86], giaMets:[["The Sapphire (rao)","khoảng 52–66 tr/m²"],["The Miami, The Sakura (rao)","khoảng 52–76 tr/m²"],["The Canopy (rao)","khoảng 56–70 tr/m²"],["The Tonkin (rao)","khoảng 64–86 tr/m²"]],
 towers:{
  SP:T("The Sapphire","15 tòa S1–S4, bàn giao 2020–2021","15 tòa chia 4 cụm: Sapphire 1 (5 tòa S1, sát Đại lộ Thăng Long), Sapphire 2 (4 tòa S2, cổng phía Tây), Sapphire 3 (3 tòa S3, gần công viên trung tâm, Vinschool), Sapphire 4 (3 tòa S4, cạnh Vinschool, nhìn Sportia Park). Đơn giá rao giữa 4 cụm gần bằng nhau, khoảng 59–60 tr/m². Tin rao 12/2026: khoảng 118 tin bán, 24 tin cho thuê.","2PN+ góc S3, S4 nhìn công viên, tầng trung",mk(ROWS.SP),{alias:["sapphire 1","sapphire 2","sapphire 3","sapphire 4"]}),
  MI:T("The Miami","5 tòa GS1–GS6, bàn giao 2022–2026","5 tòa GS1, GS2, GS3, GS5, GS6 (tên cũ Grand Sapphire), gần Vincom Mega Mall. GS1–GS3 bàn giao 2022–2023; GS5, GS6 nhận nhà trong 2026 (mốc GS6 các nguồn lệch nhau). Tin rao 12/2026: khoảng 45 tin bán, 19 tin cho thuê.","2PN+ góc view hồ, công viên, tầng trung",mk(ROWS.MI),{alias:["grand sapphire"]}),
  SK:T("The Sakura","tòa SA1–SA5, phong cách Nhật, bàn giao từ 2022","Tòa SA1, SA2, SA3, SA5 phong cách Nhật, Samty (Nhật Bản) hợp tác Vinhomes, gần Vườn Nhật Zen Park. SA2, SA3 bàn giao 2022–2023, SA5 khoảng 10/2024, SA1 các nguồn lệch nhau. Đang trong thời gian miễn phí quản lý (hỏi từng tòa). Tin rao 12/2026: khoảng 35 tin bán, 37 tin cho thuê.","2PN+ góc nhìn Vườn Nhật, tầng trung",mk(ROWS.SK),{alias:["sakura"]}),
  TK:T("The Tonkin","2 tòa TK1, TK2, đã bàn giao","2 tòa TK1, TK2, khoảng 1.146 căn, gần công viên trung tâm, căn rộng hơn các phân khu khác. Đơn giá rao cao nhất nhóm Vinhomes. Tin rao 12/2026: khoảng 23 tin bán, 20 tin cho thuê.","2PN+ góc nhìn công viên, tầng trung trở lên",mk(ROWS.TK),{alias:["tonkin"]}),
  CP:T("The Canopy","3 tòa TC1–TC3, bàn giao 2025","3 tòa TC1, TC2, TC3 (The Canopy Residences), hợp tác quỹ GIC (Singapore), khoảng 1.764 căn, 2 hầm; bàn giao khoảng 7/2025, miễn phí quản lý khoảng 2 năm từ bàn giao. Tin rao 12/2026: khoảng 32 tin bán, 19 tin cho thuê, chưa thấy tin cắt lỗ.","2PN+ góc TC3 nhìn công viên, tầng trung",mk(ROWS.CP),{alias:["canopy","the canopy residences"]})
 },
 phap:PHAP("Sapphire nhiều căn đã có sổ."), cdt:VH, xd:[74,"Chuẩn bàn giao Vinhomes; Sapphire ở từ 2020 nên có hao mòn hành lang, thang máy, Canopy và GS5, GS6 mới nhất.",[["Bàn giao","chuẩn Vinhomes"]]],
 noi:[78,"Tiện ích dùng chung đại đô thị (công viên, hồ, sân thể thao); bể bơi, gym theo từng cụm tòa, một số bể bơi thu phí theo lượt."],
 lapnay:LN, gia:[70,"Giá rao bán lại 12/2026 khoảng 52–86 triệu/m²: Sapphire thấp nhất (52–66), Tonkin cao nhất (64–86). Ngang mặt bằng căn hộ bán lại Hà Nội (khoảng 60)."],
 tk:[80,"Đông người mua lại và người thuê; nhưng cả khu khoảng 708 tin rao bán nên phải cạnh tranh giá."], rr:RR,
 giugia:[70,"Đông dân, tiện ích đủ nên giữ giá ổn; ít tin cắt lỗ (khoảng 1 trong 13 tin). Căn mới của MIK giá thấp là sức ép."],
 nice2:"2PN góc, nhìn hồ, công viên hoặc Vườn Nhật, tầng trung; tránh căn nhìn thẳng tòa đối diện",
 buy:[["ok","2BR+ The Sapphire khoảng 3,5–3,95 tỷ (55–60 tr/m²): đơn giá thấp, đã có tiện ích, nhiều căn để chọn."],["ok","2BR+ The Tonkin khoảng 4,5–5 tỷ: 16 tin cho thuê 11–14 triệu, giá thuê tốt nhất nhóm Vinhomes."],["ok","3BR The Sakura khoảng 4,6–5,95 tỷ: gần Vườn Nhật, hợp gia đình; 9 tin cho thuê 10–14 triệu."],["warn","Studio, 1BR+: nhiều căn cùng loại, chỉ mua khi giá dưới mặt bằng phân khu."],["warn","2BR thường: chỉ chọn căn đẹp, trả giá."]],
 risk:RISK, pick:"Để ở: 2PN+ góc Sapphire 3, 4 gần công viên, hoặc 3PN The Sakura. Cho thuê: 2PN+ The Tonkin, 1PN+ The Sakura (nhiều tin cho thuê nhất dòng). Tránh căn nhìn thẳng tòa đối diện, sát Đại lộ Thăng Long.",
 src:[SB("The Sapphire","the-sapphire-vinhomes-smart-city"),SB("The Miami","the-miami"),SB("The Sakura","the-sakura-vinhomes-smart-city"),SB("The Tonkin","the-tonkin-vinhomes-smart-city"),SB("The Canopy Residences","the-canopy-residences-vinhomes-smart-city"),SR("Vinhomes Smart City","vinhomes-smart-city"),S_PK,S_TD,S_PH,S_TI,S_KH,S_M5],
 s:S([70,"Giá rao 12/2026 khoảng 52–86 tr/m²; Sapphire 52–66, ngang mặt bằng thứ cấp Hà Nội (khoảng 60) dù tiện ích đã đủ.",[["The Sapphire (rao)","khoảng 52–66 tr/m²"],["The Tonkin (rao)","khoảng 64–86 tr/m²"],["Thứ cấp Hà Nội","khoảng 60 tr/m²"]]],KH,[80,"Thị trường mua lại và thuê sâu: nhân viên văn phòng phía Tây, chuyên gia Nhật, Hàn, gia đình trẻ.",[["Tin cho thuê / tin bán 5 phân khu","khoảng 119 / 253"]]],HT,[76,"2PN+ tổng tiền khoảng 3,5–5 tỷ, nhiều căn để chọn.",[["2PN+","khoảng 3,5–5 tỷ"]]],[86,"Đã bàn giao; kiểm tra sổ từng căn.",[["Tình trạng","đã bàn giao"]]],[52,"Lợi suất gộp khoảng 3–4%/năm, thấp hơn lãi vay.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+, 3PN giá ngang mặt bằng, vay ít.",
 text:"Đại đô thị đã đông dân, đủ công viên, trung tâm thương mại, bệnh viện, trường học. Bù lại quá nhiều căn rao bán cùng lúc nên chỉ mua khi trả được giá thấp hơn mặt bằng phân khu.",
 fit:fit("Tăng đều theo metro số 5, Vành đai 4, không kỳ vọng tăng nóng.","Hợp: nguồn khách thuê dồi dào; vay ít.","Hợp: tiện ích, trường học, bệnh viện đã đủ.","Giữ giá ổn, thanh khoản tốt."),
 pbuy:[["ok","2PN+ The Sapphire, The Tonkin."],["ok","3PN để ở."],["warn","Studio, 1PN: nhiều căn cùng loại."]], prisk:["Khoảng 708 tin rao bán cùng lúc: dễ bị ép giá khi cần bán.","Giá giữa các phân khu chênh nhau nhiều."],
 sale:253, rentN:119, u:{"Studio":{p:[1.53,2.2],r:[4.5,7.5],k:"warn"},"1PN":{p:[2.35,3.8],r:[5,11.5],k:"warn"},"2PN":{p:[3,5],r:[8,14],k:"ok"},"3PN":{p:[3.99,7.5],r:[9,17],k:"ok"}}});

/* ===== Masteri West Heights ===== */
const ALL = " cả dự án";
const TW = (list, rows, nice2, x) => Object.fromEntries(list.map(([k,n,sh,info,o])=>[k,T(n,sh,info+" Tin rao ít khi ghi rõ tòa: dùng chung khoảng giá cả dự án.",nice2,mk(rows,ALL,x),o)]));
build({id:"mwh", name:"Masteri West Heights", short:"MWH", dev:"của Masterise Homes",
 alias:["masteri west heights","west heights","masteri smart city","masterise tay mo","masteri tay mo"],
 ho:"đã bàn giao 2023–2024", hoShort:"tòa A, D cuối 2023; B, C năm 2024", hoNote:"Tòa A, D bàn giao khoảng 9/2023; B, C trong nửa đầu 2024 (hai nguồn ghi ngược nhau giữa B và C).",
 alt:"The Tonkin hoặc The Canopy (Vinhomes) cùng khu giá mềm hơn",
 zone:"Masteri West Heights (Masterise Homes) gồm 4 tòa A, B, C, D cao 38–39 tầng, khoảng 3.599 căn, đối diện công viên trung tâm Central Park. CĐT đã bán hết, chỉ còn mua lại", pm:[65,94],
 towers:TW([["A","Tòa A (West A)","khoảng 38–39 tầng, bàn giao 9/2023","Tòa A, phí quản lý hết miễn phí khoảng 9/2026."],["B","Tòa B (West B)","khoảng 38–39 tầng, bàn giao 2024","Tòa B, miễn phí quản lý tới khoảng 1/2027."],["C","Tòa C (West C)","khoảng 38–39 tầng, bàn giao 2024","Tòa C, miễn phí quản lý tới khoảng 9/2027."],["D","Tòa D (West D)","khoảng 38–39 tầng, bàn giao 9/2023","Tòa D, phí quản lý hết miễn phí khoảng 9/2026."]],ROWS.mwh,"2PN+ góc nhìn hồ, công viên trung tâm, tầng trung",{"4BR":{k:"warn",t:"4PN, cặp căn",note:"Đều là căn đập thông 4–5 phòng ngủ."}}),
 phap:PHAP(), cdt:MS, xd:[82,"Bàn giao nội thất cơ bản chuẩn Masteri (sàn gỗ, bếp, điều hòa): nhỉnh hơn các tòa Vinhomes cùng khu.",[["Bàn giao","nội thất cơ bản chuẩn Masteri"]]],
 noi:[84,"Khu riêng 4 tòa: bể bơi, gym, sảnh đón, sân chơi trẻ em; dùng chung công viên, hồ của đại đô thị ngay trước mặt."],
 lapnay:LN, gia:[62,"Giá rao bán lại 12/2026 khoảng 65–94 triệu/m², cao hơn căn Vinhomes cùng khu khoảng 15–35% do chuẩn bàn giao."],
 tk:[76,"Khoảng 96 tin bán, 29 tin cho thuê; chỉ khoảng 4 tin cắt lỗ. Tổng tiền cao hơn nên ít người đủ tiền mua hơn Sapphire."], rr:RR,
 giugia:[76,"Rất ít tin cắt lỗ (khoảng 4 trong 96 tin): giữ giá tốt nhất khu."], nice2:"2PN+ góc nhìn hồ, công viên trung tâm, tầng trung",
 buy:[["ok","2BR+ 60–75 m² khoảng 4,2–5,85 tỷ: nhiều căn nhất, 12 tin cho thuê 9–14 triệu."],["ok","3BR 80–89 m² khoảng 6,8–7,5 tỷ: ít căn, hợp gia đình, giữ giá."],["warn","1BR+ khoảng 2,96–3,3 tỷ: nhiều căn cùng loại, chỉ mua khi rẻ hơn mặt bằng."],["warn","4BR đập thông khoảng 12,5 tỷ: tệp mua rất hẹp."]],
 risk:["Phí quản lý khoảng 25.520 đ/m²/tháng khi hết miễn phí: cao nhất nhóm đã ở lâu, tính vào chi phí hằng tháng.",...RISK],
 pick:"2PN+ góc hoặc 3PN nhìn hồ, công viên trung tâm, tầng trung; hỏi thời gian miễn phí quản lý còn lại của tòa.",
 src:[SB("Masteri West Heights","masteri-west-heights"),SR("Masteri West Heights","masteri-west-heights"),S_PH,S_PK,S_TI,S_KH,S_M5],
 s:S([62,"Giá rao 65–94 tr/m², cao hơn căn Vinhomes cùng khu khoảng 15–35%.",[["Giá rao 12/2026","khoảng 65–94 tr/m²"]]],[48,"4 tòa trong đại đô thị nhiều nguồn cung; hàng chuẩn Masteri ít hơn.",[["Tin rao bán","khoảng 96 tin"]]],[76,"Người mua, người thuê thích chuẩn Masteri.",[["Tin cho thuê","khoảng 29 tin"],["Tin cắt lỗ","khoảng 3 tin"]]],HT,[74,"2PN+ nhiều căn nhất.",[["2PN+","khoảng 4,2–5,85 tỷ"]]],[86,"Đã bàn giao; kiểm tra sổ từng căn.",[["Tình trạng","đã bàn giao"]]],[50,"Lợi suất gộp khoảng 2,5–3,5%/năm.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+, 3PN nhìn công viên, vay ít.", text:"Chuẩn hoàn thiện tốt, đối diện công viên trung tâm, rất ít tin cắt lỗ. Phải trả giá và phí quản lý cao hơn các tòa Vinhomes cùng khu.",
 fit:fit("Tăng theo Smart City, giữ giá tốt hơn mặt bằng khu.","Hợp căn 2PN+ cho chuyên gia thuê.","Hợp: chuẩn hoàn thiện tốt, sát công viên.","Hợp: ít người bán cắt lỗ."),
 pbuy:[["ok","2PN+, 3PN."],["warn","Căn 1PN: nhiều căn cùng loại."]], prisk:["Đắt hơn các tòa Vinhomes cùng khu.","Phí quản lý cao khi hết miễn phí."],
 sale:96, rentN:29, u:{"Studio":{p:[1.9,2.35],r:[8.5,8.5],k:"warn"},"1PN":{p:[2.96,3.3],r:[8,10],k:"warn"},"2PN":{p:[4,5.85],r:[9,14],k:"ok"},"3PN":{p:[6.8,7.5],r:[13,16],k:"ok"},"4PN":{p:[12.5,12.5],k:"warn"}}});

/* ===== Lumière Evergreen ===== */
build({id:"lev", name:"Lumière Evergreen", short:"LEG", dev:"của Masterise Homes",
 alias:["lumiere evergreen","evergreen","lumiere smart city","lumiere tay mo","the aqua","the atmos","the aura"],
 ho:"bàn giao trong 2026", hoShort:"theo từng tòa từ khoảng 5/2026", hoNote:"Bàn giao theo tòa trong 2026, từ khoảng tháng 5; tháng từng tòa A1, A2, A3 "+INFO2+".",
 alt:"Masteri West Heights cùng Masterise, giá mềm hơn",
 zone:"Lumière Evergreen (Masterise Homes) gồm 3 tòa A1, A2, A3 (The Aqua, The Atmos, The Aura), khoảng 2.294 căn; A1, A2 nhìn thẳng công viên trung tâm. Dòng cao nhất trong Smart City", pm:[67,110],
 towers:TW([["A1","Tòa A1","khoảng 666 căn, nhìn công viên trung tâm, Sportia","Tòa A1 nhìn công viên trung tâm và Sportia Park; nhiều tin 3PN+ 112 m²."],["A2","Tòa A2","khoảng 666 căn, nhìn công viên trung tâm","Tòa A2 nhìn công viên trung tâm; tin rao có căn 4PN 131–141 m²."],["A3","Tòa A3","khoảng 962 căn","Tòa A3 nhiều căn nhất; tin rao 1PN+ 48 m² khoảng 3,5–3,6 tỷ."]],ROWS.lev,"2PN+ góc A1, A2 nhìn hồ, công viên trung tâm"),
 phap:PHAP("Mới bàn giao nên phần lớn chưa có sổ."), cdt:MS, xd:[86,"Mới bàn giao, chuẩn Lumière cao hơn Masteri (kính lớn, nội thất nhập): xem danh mục bàn giao.",[["Bàn giao","chuẩn Lumière"]]],
 noi:[86,"Khu riêng 3 tòa: bể bơi, gym, vườn; dùng chung công viên trung tâm ngay trước mặt."],
 lapnay:[82,"Bàn giao trong 2026, đã có tin cho thuê; cư dân đang về dần. Hỏi căn đã nhận bàn giao chưa."], gia:[54,"Giá rao 12/2026 khoảng 67–110 triệu/m², cao nhất Smart City; căn lớn nhìn hồ 90–110."],
 tk:[64,"Khoảng 64 tin bán, 30 tin cho thuê; khoảng 11 tin cắt lỗ, tập trung ở 2PN+. Tổng tiền cao nên tệp mua hẹp."], rr:[80,"Mới bàn giao: kiểm tra căn đã nhận nhà, chất lượng hoàn thiện, HĐMB và khoản vay của bên bán."],
 giugia:[64,"Khoảng 1/6 tin cắt lỗ, chủ yếu 2PN+; căn lớn nhìn hồ ít cắt lỗ hơn."], nice2:"2PN+ góc A1, A2 nhìn hồ, công viên trung tâm",
 buy:[["ok","3BR 80–99 m² khoảng 6,7–8,75 tỷ: chỉ 1 tin cắt lỗ, 8 tin cho thuê 16–25 triệu."],["warn","2BR+ 61–76 m² khoảng 4,4–5,6 tỷ: chọn căn cắt lỗ thật, nhìn hồ."],["warn","1BR+ khoảng 3,16–4,3 tỷ: đắt hơn căn cùng dòng trong khu nhiều."],["warn","3BR+, 4BR khoảng 10–14,5 tỷ: tệp mua rất hẹp."]],
 risk:["Phí quản lý khoảng 25.520 đ/m²/tháng khi hết miễn phí (nguồn chưa chính thức).",...RISK], pick:"3PN hoặc 2PN+ góc tòa A1, A2 nhìn hồ, công viên trung tâm.",
 src:[SB("Lumière Evergreen","lumiere-evergreen"),SR("Lumière Evergreen","lumiere-evergreen"),S_PH,S_TD,S_PK,S_TI,S_KH,S_M5],
 s:S([54,"Giá rao 67–110 tr/m², cao nhất Smart City.",[["Giá rao 12/2026","khoảng 67–110 tr/m²"]]],[52,"Dòng Lumière duy nhất trong khu, nhưng khu nhiều nguồn cung.",[["Tin rao bán","khoảng 64 tin"]]],[64,"Tổng tiền cao, tệp mua hẹp.",[["Tin cho thuê","khoảng 30 tin"],["Tin cắt lỗ","khoảng 11 tin"]]],HT,[70,"3PN ít cắt lỗ nhất.",[["3PN","khoảng 6,7–8,75 tỷ"]]],[80,"Mới bàn giao, phần lớn chưa có sổ.",[["Tình trạng","bàn giao trong 2026"]]],[46,"Lợi suất gộp khoảng 2,5–3%/năm.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 3PN nhìn hồ để ở, vay ít.", text:"Sản phẩm cao cấp nhất Smart City, sát công viên trung tâm, mới bàn giao 2026. Giá vào cao, 2PN+ có tin cắt lỗ.",
 fit:fit("Tăng theo khu, giá vào đã cao.","Có khách thuê căn lớn, lợi suất thấp.","Hợp người cần chuẩn hoàn thiện cao.","Hợp căn lớn nhìn hồ."),
 pbuy:[["ok","3PN nhìn hồ."],["warn","2PN+: có tin cắt lỗ, chọn căn nhìn hồ."],["warn","Căn trên 10 tỷ: tệp hẹp."]], prisk:["Đắt nhất khu Smart City.","2PN+ có tin cắt lỗ."],
 sale:64, rentN:30, u:{"Studio":{p:[2.8,2.9],r:[9,9],k:"warn"},"1PN":{p:[3.16,4.3],r:[8,13],k:"warn"},"2PN":{p:[4.4,5.6],r:[9.5,15.5],k:"ok"},"3PN":{p:[6.7,10.5],r:[16,25],k:"ok"},"4PN":{p:[13.3,14.5],r:[27,27],k:"warn"}}});

/* ===== Imperia Smart City (MIK) ===== */
build({id:"isc", name:"Imperia Smart City", short:"ISC", dev:"của MIK Group",
 alias:["imperia smart city","imperia tay mo","mik smart city","mik tay mo","toa i1","toa i2","toa i3","toa i4","toa i5"],
 ho:"đã bàn giao 2022–2024", hoShort:"I4, I5 2022; I2, I3 2023; I1 giữa 2024", hoNote:"Theo trang cư dân: I4, I5 khoảng 7/2022; I2, I3 khoảng 9/2023; I1 khoảng 6/2024.",
 alt:"The Sola Park cùng MIK giá thấp hơn, hoặc The Sapphire (Vinhomes)",
 zone:"Imperia Smart City (MIK Group) là dự án đầu tiên của MIK trong khu: 5 tòa I1–I5, 38–39 tầng, khoảng 3.900–4.000 căn, gần công viên trung tâm. CĐT đã bán hết, chỉ còn mua lại", pm:[50,74],
 towers:TW([["I1","Tòa I1","39 tầng, khoảng 1.170 căn, bàn giao 6/2024","Tòa I1 nhìn công viên trung tâm."],["I2","Tòa I2","38 tầng, khoảng 703 căn, bàn giao 9/2023","Tòa I2 nằm giữa công viên và Masteri West Heights."],["I3","Tòa I3","38 tầng, khoảng 703 căn, bàn giao 9/2023","Tòa I3 cách công viên khoảng 100 m."],["I4","Tòa I4","38 tầng, khoảng 703 căn, bàn giao 7/2022","Tòa I4 bàn giao đợt đầu."],["I5","Tòa I5","38 tầng, khoảng 703 căn, bàn giao 7/2022","Tòa I5 cạnh The Tonkin, bàn giao đợt đầu."]],ROWS.isc,"2PN+ góc I1 nhìn công viên trung tâm, tầng trung"),
 phap:PHAP(), cdt:MIK, xd:[76,"Bàn giao theo chuẩn Imperia của MIK, đã có cư dân 2–4 năm: xem căn thực tế.",[["Bàn giao","chuẩn Imperia"]]], noi:[78,"Khu 5 tòa có bể bơi, gym, sân chơi; miễn phí quản lý nhiều năm (tới 2027–2029 tùy tòa, theo trang cư dân); dùng chung công viên đại đô thị."],
 lapnay:LN, gia:[70,"Giá rao bán lại 12/2026 khoảng 50–74 triệu/m²; 2PN+ khoảng 61–65, ngang Sapphire, Miami."], tk:[72,"Khoảng 44 tin bán, 18 tin cho thuê, chỉ 2 tin cắt lỗ."], rr:RR,
 giugia:[68,"Ít tin cắt lỗ (2 trong 44 tin); nhưng The Sola Park cùng CĐT đang bán rẻ hơn, kìm giá."], nice2:"2PN+ góc I1, I3 nhìn công viên, tầng trung",
 buy:[["ok","2BR+ 63–68 m² khoảng 3,88–4,3 tỷ: nhiều căn nhất, không có tin cắt lỗ, gần công viên."],["ok","3BR 75–76 m² khoảng 4,29–5,1 tỷ: tổng tiền vừa cho gia đình."],["warn","1BR+ khoảng 2,4–3,2 tỷ: khoảng giá rất rộng, so từng căn."],["warn","2BR thường: chỉ chọn căn đẹp."]],
 risk:["Hỏi thời gian miễn phí quản lý còn lại của tòa: hết hạn là phải đóng khoảng 17.600 đ/m²/tháng (nguồn chưa chính thức).",...RISK], pick:"2PN+ góc tòa I1 hoặc I3 nhìn công viên trung tâm, còn nhiều năm miễn phí quản lý.",
 src:[SB("Imperia Smart City","imperia-smart-city-779"),SR("Imperia Smart City","imperia-smart-city-779"),S_PH,S_PK,S_TI,S_KH,S_M5],
 s:S([70,"Giá rao 50–74 tr/m², ngang Sapphire, Miami.",[["Giá rao 12/2026","khoảng 50–74 tr/m²"]]],KH,[72,"Ít tin cắt lỗ, có khách thuê.",[["Tin bán / cho thuê","khoảng 44 / 18"]]],HT,[74,"2PN+ tổng tiền khoảng 4 tỷ.",[["2PN+","khoảng 3,88–4,3 tỷ"]]],[86,"Đã bàn giao; kiểm tra sổ từng căn.",[["Tình trạng","đã bàn giao"]]],[54,"Miễn phí quản lý nhiều năm giúp giảm chi phí.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+, 3PN gần công viên, vay ít.", text:"Dự án MIK đã ở ổn định, gần công viên trung tâm, còn miễn phí quản lý nhiều năm. The Sola Park cùng CĐT đang bán rẻ hơn là điểm phải so.",
 fit:fit("Tăng theo khu.","Hợp: miễn phí quản lý giúp dòng tiền tốt hơn.","Hợp: gần công viên, đã đông dân.","Ổn, thương hiệu yếu hơn Vinhomes, Masterise."),
 pbuy:[["ok","2PN+, 3PN."],["warn","1PN: so từng căn."]], prisk:["The Sola Park cùng CĐT giá thấp hơn.","Hết miễn phí quản lý thì chi phí tăng."],
 sale:44, rentN:18, u:{"Studio":{p:[1.7,2.8],r:[6.8,6.8],k:"warn"},"1PN":{p:[2.35,3.2],r:[7,9.5],k:"warn"},"2PN":{p:[3.05,4.3],r:[7,14.5],k:"ok"},"3PN":{p:[4.29,5.1],r:[11,11],k:"ok"}}});

/* ===== The Sola Park (MIK) ===== */
const ISP_G = TW([["G123","Tòa G1, G2, G3","35 tầng, khoảng 1.013 căn/tòa, đang bàn giao từ 11/2026","3 tòa G1 The Garden, G2 The Aqua, G3 The Metro, sát Đại lộ Thăng Long. Nhiều tin rao 12/2026 ghi đã nhận nhà hoặc nhận nhà tháng 11–12/2026 (tài liệu cũ ghi 3/2027)."]],ROWS.isp,"2PN+ góc G2, G3 nhìn bể bơi, nội khu, tầng trung");
const ISP_L = TW([["G56","Tòa G5, G6","39 tầng, khoảng 744 căn/tòa, chưa bàn giao","2 tòa G5 The Avenue, G6 The Sky, cất nóc 7/2026, chưa bàn giao."]],ROWS.isp,"2PN+ góc nhìn nội khu, tầng trung");
Object.values(ISP_L.G56.units).forEach(u=>{ delete u.r; delete u.rn; u.note = u.note.replace(/; \d+ tin cho thuê[^.]*\./, ". Tòa chưa bàn giao nên chưa cho thuê được."); });
ISP_L.G56.ov = clone(PR.op1c.towers.PR.ov);
Object.assign(ISP_L.G56.ov, {handover:"dự kiến 2027", handoverShort:"nguồn ghi 6/2027 hoặc 10/2027; CĐT chưa công bố - liên hệ Nguyễn Tâm để được cập nhật",
 lapnay:[50,"Chưa bàn giao (dự kiến trong 2027, các nguồn ghi 6/2027 hoặc 10/2027): chưa ở hay cho thuê được ngay."],
 phap:[78,"Chưa bàn giao, chưa có sổ: mua bằng chuyển nhượng HĐMB có xác nhận CĐT; phần tiền còn lại bạn đóng tiếp cho CĐT theo HĐMB gốc.",[["Hình thức","chuyển nhượng HĐMB"],["Nhận nhà","dự kiến 2027"]]]});
build({id:"isp", name:"The Sola Park", short:"Sola", dev:"của MIK Group",
 alias:["the sola park","sola park","imperia sola park","solapark","mik smart city","mik tay mo","the garden","the metro","toa g1","toa g2","toa g3","toa g5","toa g6"],
 ho:"G1–G3 đang bàn giao từ 11/2026", hoShort:"theo tin rao 12/2026; G5, G6 dự kiến 2027", hoNote:"Nhiều tin rao 12/2026 ghi G1, G2, G3 đã nhận nhà hoặc nhận nhà tháng 11–12/2026, đã có tin cho thuê; tài liệu cũ ghi 3/2027. G5, G6 cất nóc 7/2026, dự kiến 2027. Liên hệ Nguyễn Tâm để được xác nhận mốc đúng căn.",
 alt:"Imperia Smart City cùng MIK đã ở ổn định, hoặc The Sapphire (Vinhomes)",
 zone:"The Sola Park (MIK Group, tên cũ Imperia The Sola Park) gồm 5 tòa G1, G2, G3, G5, G6, khoảng 4.527 căn, sát Đại lộ Thăng Long. Nhiều tin cắt lỗ nhất Smart City", pm:[52,65],
 towers:{...ISP_G,...ISP_L},
 phap:[80,"G1–G3 đang bàn giao, phần lớn chưa có sổ: mua bằng chuyển nhượng HĐMB có xác nhận CĐT; hỏi căn đã nhận bàn giao chưa, còn phải đóng CĐT bao nhiêu.",[["Hình thức","chuyển nhượng HĐMB"]]],
 cdt:MIK, xd:[76,"Căn mới, bàn giao theo chuẩn MIK (nhiều tin ghi đồ cơ bản): kiểm tra kỹ khi nhận nhà.",[["Bàn giao","chuẩn Imperia"]]], noi:[80,"Khu riêng 5 tòa: bể bơi ngoài trời, gym (tin rao ghi miễn phí cho cư dân); miễn phí quản lý khoảng 2–3 năm từ bàn giao; dùng chung công viên đại đô thị."],
 lapnay:[76,"G1–G3 đang bàn giao từ cuối 2026, cư dân mới về, khoảng 80 tin cho thuê cùng lúc."], gia:[74,"Giá rao 12/2026 khoảng 52–65 triệu/m², thấp nhất nhóm căn mới trong Smart City; khoảng 1/3 tin ghi cắt lỗ."],
 tk:[58,"Khoảng 125 tin bán, 80 tin cho thuê cùng lúc lúc nhận nhà; khoảng 45 tin cắt lỗ: người bán phải cạnh tranh giá."], rr:[78,"Đang bàn giao: kiểm tra căn đã nhận nhà, chất lượng hoàn thiện, HĐMB gốc, khoản vay và số tiền còn phải đóng CĐT."],
 giugia:[56,"Khoảng 1/3 tin cắt lỗ (có tin ghi lỗ 300–500 triệu so với HĐMB): giá chưa ổn định trong đợt nhận nhà."], nice2:"2PN+ góc nhìn bể bơi, nội khu, tầng trung",
 buy:[["warn","3BR 75–76 m² khoảng 4,2–4,5 tỷ: 13/28 tin cắt lỗ; 3PN mới rẻ nhất khu, 9 tin cho thuê 9,5–10 triệu, trả giá được."],["warn","2BR+ 61–65 m² khoảng 3,6–3,9 tỷ: 9/21 tin cắt lỗ, chọn căn góc, giá dưới HĐMB."],["warn","1BR+ khoảng 2,25–2,85 tỷ: 32 tin cho thuê cùng lúc, cạnh tranh giá thuê."],["warn","2BR thường: 10/36 tin cắt lỗ, chỉ mua căn đẹp dưới giá HĐMB."]],
 risk:["Đợt nhận nhà có nhiều căn bán và cho thuê cùng lúc: giá còn biến động.",...RISK], pick:"3PN hoặc 2PN+ góc tòa G2, G3 đã nhận nhà, giá dưới HĐMB gốc; tránh căn nhìn thẳng Đại lộ Thăng Long.",
 src:[SB("Imperia Sola Park","imperia-sola-park"),SR("Imperia Sola Park","imperia-sola-park"),["MIK Group – cất nóc tòa G5, G6 The Sola Park","http://www.mikgroup.vn/en/mik-group-tops-out-towers-g5-and-g6-at-the-sola-park-project/"],S_PH,S_TD,S_PK,S_TI,S_KH,S_M5],
 s:S([74,"Giá rao 52–65 tr/m², thấp nhất nhóm căn mới trong khu.",[["Giá rao 12/2026","khoảng 52–65 tr/m²"]]],[38,"5 tòa, khoảng 4.527 căn nhận nhà 2026–2027.",[["Tin rao bán","khoảng 125 tin"]]],[58,"Nhiều người bán, cho thuê cùng lúc.",[["Tin cắt lỗ","khoảng 45 tin"],["Tin cho thuê","khoảng 80 tin"]]],HT,[74,"3PN khoảng 4,2–4,5 tỷ, tổng tiền vừa.",[["3PN","khoảng 4,2–4,5 tỷ"]]],[80,"Đang bàn giao, chưa có sổ.",[["Tình trạng","G1–G3 đang bàn giao"]]],[52,"Miễn phí quản lý giúp giảm chi phí, giá thuê đang cạnh tranh.",[LAI]]),
 big:"CÂN NHẮC, chọn đúng căn: 3PN, 2PN+ góc giá dưới HĐMB, vay ít.", text:"Căn mới giá thấp nhất Smart City, khoảng 1/3 tin cắt lỗ nên trả giá được. Bù lại nhiều căn bán và cho thuê cùng lúc, G5, G6 chưa bàn giao.",
 fit:fit("Có biên nếu mua dưới giá HĐMB, cần giữ lâu.","Có khách thuê nhưng đang cạnh tranh giá mạnh.","Hợp: căn mới, tổng tiền vừa.","Giữ giá kém hơn Masteri cùng khu."),
 pbuy:[["warn","3PN, 2PN+ góc giá dưới HĐMB."],["warn","Căn nhỏ: cạnh tranh nhiều."]], prisk:["Nhiều tin cắt lỗ trong đợt nhận nhà.","G5, G6 chưa bàn giao."],
 sale:125, rentN:80, u:{"Studio":{p:[1.7,1.85],r:[5.5,7],k:"warn"},"1PN":{p:[2.25,2.85],r:[6,8.5],k:"warn"},"2PN":{p:[2.97,3.9],r:[7,10],k:"ok"},"3PN":{p:[4.2,4.5],r:[9.5,10],k:"ok"}}});

/* ===== The Victoria (MIK) ===== */
const RNV = "The Sola Park cùng CĐT MIK, cùng khu ";
build({id:"vic", name:"The Victoria", short:"Victoria", dev:"của MIK Group", handed:false, paid:0.6, hand:6,
 alias:["the victoria","victoria smart city","victoria tay mo","mik victoria","mik smart city","mik tay mo","metrolines","toa v1","toa v2","toa v3"],
 ho:"dự kiến quý II/2027", hoShort:"đang xây; các nguồn ghi 5–6/2027", hoNote:"Trang môi giới và tin rao ghi bàn giao khoảng tháng 5–6/2027, một nguồn ghi 2027–2028; CĐT chưa công bố ngày chính thức.",
 alt:"The Sola Park cùng MIK đã nhận nhà, giá thấp hơn",
 zone:"The Victoria (MIK Group) là dự án thứ ba của MIK trong khu: 3 tòa V1, V2, V3, khoảng 1.836 căn. Chưa bàn giao, mua bằng chuyển nhượng HĐMB", pm:[61,70],
 towers:TW([["V1","Tòa V1","khoảng 612 căn, phía Đông Nam","Tòa V1 ở đầu Đông Nam; tin rao có 2PN+ góc Đông Nam."],["V2","Tòa V2","khoảng 612 căn, ở giữa","Tòa V2 ở giữa dự án."],["V3","Tòa V3","khoảng 612 căn, phía Tây Bắc","Tòa V3 ở đầu Tây Bắc."]],ROWS.vic,"2PN+ góc Đông Nam tòa V1, tầng trung"),
 rentNear:{"Studio":RNV+"5,5–7 triệu/tháng (9 tin, Batdongsan 22/12/2026)","1BR+":RNV+"6–8,5 triệu/tháng (32 tin, Batdongsan 22/12/2026)","2BR+":RNV+"8–10 triệu/tháng (15 tin, Batdongsan 22/12/2026)","3BR":RNV+"9,5–10 triệu/tháng (9 tin, Batdongsan 22/12/2026)"},
 phap:[74,"Mua bằng chuyển nhượng HĐMB (CĐT xác nhận chuyển nhượng). Chưa bàn giao, chưa có sổ.",[["Hình thức","chuyển nhượng HĐMB"],["Bàn giao","dự kiến quý II/2027"]]],
 cdt:MIK, xd:[74,"Bàn giao theo chuẩn MIK: xem danh mục bàn giao trong HĐMB.",[["Bàn giao","theo HĐMB"]]], noi:[78,"Khu riêng 3 tòa của MIK, tin rao ghi 2 tầng hầm đỗ xe; dùng chung công viên, trung tâm thương mại của đại đô thị."],
 lapnay:[46,"Chưa bàn giao (dự kiến quý II/2027): chưa ở hay cho thuê được ngay."], gia:[62,"Giá rao chuyển nhượng 12/2026 khoảng 61–70 triệu/m²; khoảng 45% tin ghi cắt lỗ, có tin lỗ 500–730 triệu so với HĐMB. Vẫn cao hơn The Sola Park cùng CĐT."],
 tk:[46,"Khoảng 60 tin bán, 28 tin cắt lỗ: nhiều người bán trước khi nhận nhà, bán lại ngắn hạn khó."], rr:[72,"Đánh giá tại thời điểm nhận nhà (dự kiến quý II/2027). Rủi ro chính: tiến độ, HĐMB và khoản vay của bên bán, số tiền còn phải đóng CĐT."],
 giugia:[52,"Khoảng 45% tin cắt lỗ: giá chưa giữ được trước ngày nhận nhà."], nice2:"2PN+ góc Đông Nam, tầng trung",
 buy:[["warn","2BR+ 63–67 m² khoảng 3,9–4,4 tỷ: nhiều căn nhất, 10/24 tin cắt lỗ, trả giá được."],["warn","3BR 82–85 m² khoảng 5–5,75 tỷ: 3PN rộng, 6/11 tin cắt lỗ."],["warn","1BR+ khoảng 2,9–3,15 tỷ: 10/14 tin cắt lỗ, đắt hơn The Sola Park."],["warn","Studio khoảng 1,79–1,9 tỷ: nhiều căn cùng loại trong khu."]],
 risk:[], pick:"2PN+ góc Đông Nam tòa V1 hoặc 3PN, giá thấp hơn HĐMB gốc; so với The Sola Park đã nhận nhà trước khi cọc.",
 src:[SB("The Victoria","the-victoria-vinhomes-smart-city"),["Thư viện Nhà đất – The Victoria Vinhomes Smart City (2/2026)","https://thuviennhadat.vn/bat-dong-san/layout-phan-khu-the-victoria-vinhomes-smart-city-cac-toa-30795.html"],SR("Imperia Sola Park (tham khảo giá thuê)","imperia-sola-park"),S_TD,S_PH,S_PK,S_TI,S_KH,S_M5],
 s:S([62,"Giá rao 61–70 tr/m², cao hơn The Sola Park cùng CĐT.",[["Giá rao 12/2026","khoảng 61–70 tr/m²"]]],KH,[46,"Nhiều người bán trước khi nhận nhà.",[["Tin cắt lỗ","khoảng 29 trong 60 tin"]]],HT,[68,"2PN+ nhiều căn nhất, trả giá được.",[["2PN+","khoảng 3,9–4,4 tỷ"]]],[74,"Chuyển nhượng HĐMB, chưa có sổ.",[["Bàn giao","dự kiến quý II/2027"]]],[40,"Chưa bàn giao, chưa có dòng tiền.",[LAI]]),
 big:"CÂN NHẮC, chọn đúng căn: nhiều tin cắt lỗ, chưa bàn giao, so kỹ với The Sola Park.", text:"Dự án thứ ba của MIK trong Smart City, dự kiến nhận nhà quý II/2027. Khoảng 45% tin cắt lỗ nên trả giá được, nhưng The Sola Park cùng CĐT đã nhận nhà mà giá thấp hơn.",
 fit:fit("Có biên nếu mua dưới giá HĐMB; cần giữ qua đợt nhận nhà.","Chưa có tiền thuê tới khi bàn giao.","Hợp nếu chờ được tới 2027.","Giữ giá kém hơn Masteri cùng khu."),
 pbuy:[["warn","2PN+, 3PN dưới giá HĐMB."],["warn","1PN, Studio: đắt hơn The Sola Park."]], prisk:["Chưa bàn giao, chưa có sổ.","Khoảng 45% tin cắt lỗ."],
 sale:56, rentN:0, u:{"Studio":{p:[1.79,1.9],k:"warn"},"1PN":{p:[2.9,3.15],k:"warn"},"2PN":{p:[3.9,4.4],k:"ok"},"3PN":{p:[5,5.75],k:"ok"}}});
})();
