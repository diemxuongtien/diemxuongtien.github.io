/* Hồ sơ riêng các dự án Vinhomes đã bàn giao ở nội đô Hà Nội và Long Biên, cập nhật 24/12/2026.
   Phiếu: tch Times City – Park Hill, metro Metropolis, skl Skylake, wpt West Point, gbay Green Bay, gard Gardenia, symp Symphony Riverside;
   phiếu ẩn thấp tầng: gardl (Gardenia), gbayl (Green Bay), mở từ ô chọn của dự án mẹ.
   - Giá bán, giá thuê: tin rao Batdongsan xem 24/12/2026, bỏ tin trùng, lấy khoảng giữa (bỏ 15% tin rẻ nhất và 15% tin đắt nhất). Loại căn chia theo diện tích, số phòng ghi trên tin.
   - Mỗi dòng ROWS: [diện tích], [giá tỷ], [tr/m²], số tin bán, số tin cắt lỗ, [thuê triệu/tháng], số tin thuê.
   - Số tòa, số tầng, diện tích, bàn giao: thuviennhadat.vn, cafeland.vn, vneconomy.vn, diendandoanhnghiep.vn, tienphong.vn, Wikipedia (trang vinhomes.vn chặn đọc tự động). Nguồn lệch nhau thì ghi cả hai.
   - Quãng đường, thời gian lái xe: Google Maps 24/12/2026 (Hồ Gươm: 08/12/2026).
   - Không tự ước giá thuê: dòng không có tin cho thuê thì để trống. Giá là giá rao, không phải giá giao dịch. */
(function(){
const D = window.DXT_DATA, DEEP = window.DXT_DEEP||{}, PR = window.DXT_PROFILE, V3 = window.DXT_VIN3;
if(!D||!D.projects||!PR||!PR.op1c||!PR.op1||!V3) return;
const P = D.projects, get = id => P.find(p=>p.id===id), clone = o => JSON.parse(JSON.stringify(o)), {lo,fit,U,BDS} = V3;
const vn = x => String(x).replace(".", ","), rg = a => a[0]===a[1] ? vn(a[0]) : vn(a[0])+"–"+vn(a[1]);
const TEN = {"Studio":"Studio","1BR":"1PN","1BR+":"1PN, 1PN+","2BR":"2PN","2BR+":"2PN+","3BR":"3PN","4BR":"4PN"};
const mk = (rows, all, extra) => { const o = {}; for(const [k,[a,p,m,n,cut,r,rn]] of Object.entries(rows)){
  const few = n<4 ? " Ít tin, giá chỉ để tham khảo." : "";
  o[k] = {a, g:{cn:p}, k: n<4||cut>=Math.max(3,n*0.25) ? "warn" : "ok",
   note:`${n} tin bán${all||""} ${rg(p)} tỷ (${rg(m)} tr/m²)${cut?`, ${cut} tin cắt lỗ`:""}; `+(r?`${rn} tin cho thuê ${rg(r)} triệu.`:`chưa có tin cho thuê ${TEN[k]}.`)+few};
  if(cut) o[k].cut = cut; if(r){ o[k].r = r; o[k].rn = rn; }
  if(extra&&extra[k]) Object.assign(o[k], extra[k], {note:o[k].note+(extra[k].note?" "+extra[k].note:"")});
 } return o; };
const ROWS = {
 tch_TC: {"1BR+":[[48,53],[4,4.9],[81,96],8,0,[10,11],5], "2BR+":[[76,87],[6.4,7.3],[77,86],15,2,[13.5,16],11], "3BR":[[95,110],[7.6,10.5],[74,100],21,0,[17,20],8]},
 tch_PH: {"1BR+":[[56,58],[4.5,4.8],[78,85],6,1,[12,12],1], "2BR+":[[72,81],[6,7.2],[82,95],21,1,[14,16],6], "3BR":[[96,118],[8.2,11],[84,101],20,0,[18,20],5], "4BR":[[143,151],[14,17.9],[95,125],7,0,null,0]},
 tch_PR: {"1BR+":[[57,58],[4.8,4.9],[83,86],2,0,null,0], "2BR+":[[75,80],[6.2,7.3],[85,91],5,0,null,0], "3BR":[[94,117],[8.6,10.3],[88,91],3,1,null,0], "4BR":[[143,143],[14,14],[98,98],1,1,[27,33],2]},
 metro: {"1BR+":[[50,55],[8.95,9.5],[164,190],10,0,[17,20],12], "2BR+":[[72,80],[12,15.1],[162,203],22,0,[23,30],12], "3BR":[[104,119],[19,25],[167,221],21,0,[33,40],14], "4BR":[[146,147],[31,35],[218,240],6,0,null,0]},
 skl: {"1BR+":[[45,50],[4.79,5.2],[98,118],9,1,[18,18],5], "2BR+":[[63,70],[6.3,8],[91,116],28,0,[18,23],15], "3BR":[[86,104],[9.25,12],[97,125],28,0,[26,31],12], "4BR":[[140,157],[16,17.8],[110,125],7,0,[30,45],2]},
 wpt1: {"1BR":[[34,36],[3,4.5],[88,132],3,0,[12,13.5],7]},
 wpt: {"2BR+":[[65,70],[5.65,6.8],[83,98],16,0,[16,18],19], "3BR":[[90,96],[9,10],[100,111],10,0,[23,28],9], "4BR":[[129,131],[11.2,12.8],[87,99],12,0,[20,28],3]},
 gbay3: {"Studio":[[25,28],[1.8,2.3],[72,82],2,0,[7.5,8.8],10]},
 gbay: {"2BR":[[56,62],[5,5.4],[87,89],4,0,[12.5,14],7], "2BR+":[[65,70],[5,5.8],[76,86],14,0,[13,14],10], "3BR":[[85,90],[8.7,9],[102,106],4,0,[17,19],3]},
 gard: {"1BR+":[[55,55],[4.6,4.6],[84,84],1,0,[10,12],3], "2BR":[[52,55],[4.5,4.8],[82,92],3,0,[13,14],3], "2BR+":[[73,80],[5.8,6.5],[75,82],22,1,[14.5,16],9], "3BR":[[95,111],[7.8,10],[80,90],22,2,[19,21],6], "4BR":[[137,138],[13,13.5],[95,98],5,0,[18,22],2]},
 symp: {"1BR+":[[40,40],[3.6,4],[90,100],2,0,[8.5,10],6], "2BR":[[61,62],[5.3,5.8],[85,95],2,0,[11,14],5], "2BR+":[[64,77],[5.25,7.28],[82,94],6,0,[12,14],10], "3BR":[[93,94],[8.3,10.5],[88,113],4,1,[19,22],6], "4BR":[[135,145],[14.5,14.5],[100,107],2,0,null,0]}
};
const SB = (n,s) => [`Batdongsan – bán ${n} (xem 24/12/2026)`, BDS("ban-can-ho-chung-cu-"+s)], SR = (n,s) => [`Batdongsan – cho thuê ${n}`, BDS("cho-thue-can-ho-chung-cu-"+s)];
const TV = (n,s) => [`Thư viện Nhà đất – tổng quan ${n}`, "https://thuviennhadat.vn/du-an-bat-dong-san/"+s];
const S_M3 = ["Tiền Phong – metro Nhổn – Ga Hà Nội, yêu cầu xong đoạn ngầm cuối 2027","https://tienphong.vn/bi-thu-ha-noi-yeu-cau-tuyen-metro-ngam-dau-tien-cua-thu-do-hoan-thanh-cuoi-nam-2027-post1842009.tpo"];
const S_M5 = ["Việt Nam News – khởi công metro số 5","https://vietnamnews.vn/society/1732292/ha-noi-launches-construction-of-metro-line-5-to-boost-westward-urban-growth.html"];
const S_AH = ["Tiền Phong – công viên An Hòa khoảng 28 ha (01/08/2026)","https://tienphong.vn/dien-mao-cong-vien-28-ha-giua-long-ha-noi-vua-thay-ten-doi-ho-post1864334.tpo"];
const M3 = ["Metro","Metro số 3, đoạn ngầm Kim Mã – Ga Hà Nội",null,"build:2027","hầm số 1 đào xong 12/2025, mục tiêu chạy cuối 2027; tuyến này từng lùi tiến độ nhiều lần"];
const M5 = ["Metro","Metro số 5 Văn Cao – Hòa Lạc",null,"build:2030","khởi công 12/2025, mục tiêu hoàn thành 2030, chưa công bố ngày chạy tàu"];

/* giá so sánh giữa các dự án (tin rao 24/12/2026) */
const NB = {
 tch:{n:"Vinhomes Times City – Park Hill",at:"Minh Khai, Hai Bà Trưng",st:"Đã bàn giao 2014–2017",m:[74,101],p2:[6,7.3],r2:[13.5,16],tip:"Khu lớn, đủ bệnh viện, trường, trung tâm thương mại."},
 metro:{n:"Vinhomes Metropolis",at:"Liễu Giai, Ba Đình",st:"Đã bàn giao",m:[162,240],p2:[12,15.1],r2:[23,30],tip:"Hạng sang ở lõi Ba Đình, giá cao nhất nhóm."},
 skl:{n:"Vinhomes Skylake",at:"Phạm Hùng, Nam Từ Liêm",st:"Đã bàn giao 2019",m:[91,125],p2:[6.3,8],r2:[18,23],tip:"Cạnh hồ điều hòa công viên An Hòa."},
 wpt:{n:"Vinhomes West Point",at:"Phạm Hùng, Nam Từ Liêm",st:"Đã bàn giao từ 2020",m:[83,111],p2:[5.65,6.8],r2:[16,18],tip:"Sát trục văn phòng Phạm Hùng."},
 gbay:{n:"Vinhomes Green Bay",at:"Mễ Trì, Nam Từ Liêm",st:"Đã bàn giao 2019",m:[76,106],p2:[5,5.8],r2:[12.5,14],tip:"Khu thấp tầng yên tĩnh, có hồ 8 ha."},
 gard:{n:"Vinhomes Gardenia",at:"Hàm Nghi, Nam Từ Liêm",st:"Đã bàn giao từ 11/2017",m:[75,98],p2:[4.5,6.5],r2:[13,16],tip:"Đơn giá 2PN+ thấp nhất nhóm phía Tây."},
 symp:{n:"Vinhomes Symphony Riverside",at:"Phúc Lợi, Long Biên",st:"Đã bàn giao 2020",m:[82,113],p2:[5.25,7.28],r2:[11,14],tip:"Tòa thấp 9–15 tầng, cạnh Vinhomes Riverside."},
 smc:{n:"Căn hộ Vinhomes Smart City",at:"Tây Mỗ, Nam Từ Liêm",st:"Đã bàn giao từ 2020",m:[52,86],p2:[3,5],r2:[8,14],tip:"Xa hơn nhưng tổng tiền thấp hơn nhiều."},
 op1c:{n:"Căn hộ Vinhomes Ocean Park 1",at:"Gia Lâm",st:"Đã bàn giao từ 2020",m:[45,80],p2:[2.5,4.95],r2:[6,12],tip:"Phía Đông, tổng tiền thấp hơn nhiều."}
};
const FL = {"Tầng thấp (dưới tầng 10)":[70,"nhìn gần, ồn hơn"],"Tầng trung (10–25)":[84,"thoáng, giá vừa"],"Tầng cao (trên tầng 25)":[86,"nhìn xa; chờ thang máy lâu hơn giờ cao điểm"]};
const S = (gia,khan,tk,tang,sp,phap,dong) => ({gia,khan,tk,tang,sp,phap,dong});
const LAI = ["Lãi vay thả nổi","khoảng 13–16%/năm"];
const CDT = [90,"Vinhomes (Vingroup): đã bàn giao và đang vận hành nhiều khu đô thị ở Hà Nội.",[["Đã bàn giao ở Hà Nội","Royal City, Times City, Riverside, Smart City, Ocean Park 1"]]];
const PHAP = t => [88,"Đã bàn giao, mua lại bằng công chứng sang tên. "+t+" Yêu cầu xem sổ bản gốc và tình trạng thế chấp của đúng căn.",[["Hình thức","mua lại, sang tên sổ"]]];
const RR = [86,"Đã bàn giao, đang vận hành: không còn rủi ro tiến độ. Rủi ro chính: giấy tờ, khoản vay của bên bán và hao mòn của căn đã ở nhiều năm."];
const RISK = ["Yêu cầu xem sổ, tình trạng thế chấp, phí quản lý còn nợ trước khi cọc.",{cash:"Trả thẳng: thanh toán theo mốc công chứng, giữ lại một phần tới khi nhận nhà và chốt điện nước, phí quản lý.",loan:"Vay ngân hàng: hết ưu đãi lãi thả nổi khoảng 13–16%/năm, thử tính trước khi cọc."},"So ít nhất 3–5 căn cùng loại; giá rao thường cao hơn giá giao dịch."];
const CHU = [66,"Thị trường 12/2026: lãi vay thả nổi khoảng 13–16%/năm, căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE quý III/2026): người có tiền sẵn trả giá được. Không mặc định giá giảm là đáy."];

/* X: thông số theo thành phố (mặc định Hà Nội); data/profile-hcm.js gọi lại với TP.HCM. c.extra ghi đè từng mục của hồ sơ */
const HN = {NB, at:", Hà Nội", city:"hn", cdt:CDT, chu:CHU, lowArea:"thấp tầng Vinhomes quanh Hà Nội"};
function build(c, X){
 X = X||HN;
 const p = get(c.id); if(!p) return;
 const near = c.km.map(([k,km])=>({km, ...X.NB[k]})), me = X.NB[c.id], mid = x => x.c||(x.m[0]+x.m[1])/2;
 p.u = {sale:c.sale, rentN:c.rentN, units:c.u}; p.big = c.big; p.text = c.text; p.fit = c.fit; p.buy = c.pbuy; p.risk = c.prisk; p.s = c.s; p.src = c.src;
 if(c.alias) p.alias = [...new Set([...(p.alias||[]), ...c.alias])];
 p.comp = near.slice(0,4).map(x=>{ const r = mid(x)/mid(me); return [x.n,"Chung cư bán lại",`${x.m[0]}–${x.m[1]} tr/m²`,r>1.08?"cao":r<0.92?"thap":"ngang",x.tip,x.at+X.at]; });
 const B = clone(PR.op1c); B.pay.src = `Tin rao ${c.name} trên Batdongsan 24/12/2026 (giá rao); lãi ưu đãi thị trường 12/2026 theo Dân Việt`;
 const pr = Object.assign(B, {
  kinds:["hi"], updated:"24/12/2026", short:c.short, twWord:c.tw||"tòa", devWord:c.dev||"của Vinhomes", handed:true, handover:c.ho, handoverShort:c.hoShort, handoverNote:c.hoNote,
  priceDate:"12/2026", priceLbl:"tin rao bán lại Batdongsan 24/12/2026", altTxt:c.alt,
  nearbyArea:c.area, nearby:near, nearbyNote:"Giá là giá rao trên Batdongsan (12/2026), đơn giá theo diện tích ghi trên tin rao. Quãng đường lái xe theo Google Maps 24/12/2026.",
  nbRead:`Đơn giá rao ${c.name} so với các dự án cùng nhóm (bình quân khoảng {avg} tr/m²): từ {lo} tới {hi}.`,
  zone:c.zone, pm:me.m, pmCmp:me.m, pmNote:`đơn giá rao ${c.name} khoảng ${me.m[0]}–${me.m[1]} triệu/m² (Batdongsan 24/12/2026), tùy dòng căn, view`, pmTxt:`khoảng ${me.m[0]}–${me.m[1]} tr/m²`,
  giaMets:[[`${c.name} (rao)`,`khoảng ${me.m[0]}–${me.m[1]} tr/m²`], ...near.slice(0,3).map(x=>[x.n+" (rao)",`khoảng ${x.m[0]}–${x.m[1]} tr/m²`])],
  rentNote:"Batdongsan 24/12/2026", towers:c.towers, facesNote:"Hướng, view theo tin rao và bản đồ khu (chưa có mặt bằng từng tòa có số căn); xem thực tế căn.", floors:c.floors||FL,
  phap:PHAP(c.so), cdt:c.cdt||X.cdt, xd:c.xd, vitri:c.vitri, center:c.center, infra:c.infra, ngoai:c.ngoai, qh:c.qh, noi:c.noi, cd:c.cd, lapnay:[88,"Đã bàn giao, cư dân ở ổn định; mua xong ở ngay hoặc cho thuê ngay."], laptl:c.laptl,
  cpshFee:c.fee?c.fee[0]:null, cpsh:c.fee?c.fee[1]:[66,"Chi phí hằng tháng gồm phí quản lý, gửi xe, sửa chữa nội thất đã cũ."], cpshNote:c.fee?"Mức phí theo trang môi giới, chưa phải biểu phí chính thức, chưa VAT; hỏi ban quản lý tòa mức đang thu.":"Phí quản lý: chưa tìm được biểu phí chính thức. Liên hệ Nguyễn Tâm để được báo mức đang thu.",
  gia:c.gia, giaBig:c.giaBig, tk:c.tk, who:c.who, whoLive:c.whoLive, khanTxt:c.khan, bigHold:[4,"Căn lớn đa phần người mua để ở nên ít bị bán gấp, bù lại ít người đủ tiền mua."], nice2:c.nice2,
  chuky:X.chu, tang:c.tang, rr:RR, giugia:c.giugia, buy:c.buy, risk:[...c.risk, ...RISK], pick:c.pick, src:c.src
 });
 delete pr.rentNear; delete pr.whoU;
 Object.assign(pr, c.extra||{});
 PR[c.id] = pr;
}
const T = (name,short,info,nice2,units,faces,o) => Object.assign({name,per:0,short,info,nice2,units,faces},o||{});
const ALL = " cả dự án", DC = " Tin rao ít khi ghi rõ tòa: dùng chung khoảng giá cả dự án.";
const TW = (list,rows,nice2,faces,x) => Object.fromEntries(list.map(([k,n,sh,info,o])=>[k,T(n,sh,info+DC,nice2,mk(rows,ALL,x),faces,o)]));
const wh = (a,b,c) => ({who:{small:"Người mua lại căn nhỏ: "+a[0],mid:"Người mua lại 2PN: "+b,big:"Người mua lại căn lớn: "+c},whoLive:{small:"Người mua lại căn nhỏ: "+a[1],mid:"Người mua lại 2PN: "+b,big:"Người mua lại căn lớn: "+c}});

/* ===== 1. TIMES CITY – PARK HILL ===== */
const F_T = [["Hồ, quảng trường nhạc nước",88,"view đẹp nhất khu; ồn khi có biểu diễn"],["Công viên Park Hill",86,"xanh, yên tĩnh"],["Thành phố nhìn xa",80,"thoáng"],["Đường Minh Khai",60,"thoáng nhưng ồn, bụi"],["Sát tòa đối diện",55,"ít riêng tư, thiếu sáng"]];
build({id:"tch", name:"Times City – Park Hill", short:"Times City", tw:"phân khu", alias:["park hill","park hill premium","times city park hill","vinhomes times city"],
 ho:"đã bàn giao 2014–2017", hoShort:"Times City xong cuối 2014, Park Hill từ cuối 2016", hoNote:"Times City xong cuối 2014; Park Hill bàn giao cuối 2016 – đầu 2017 (Wikipedia), một trang tổng hợp ghi mốc 8/2017.",
 alt:"Vinhomes Symphony (Long Biên) hoặc căn hộ Ocean Park 1 nếu cần tổng tiền thấp hơn", area:"căn hộ Vinhomes trong nội đô và phía Đông", km:[["symp",9],["metro",10.7],["op1c",13.2]],
 zone:"Khu đô thị khoảng 36 ha gồm 3 cụm: Times City (tòa T), Park Hill (tòa Park 1–8) và Park Hill Premium (Park 9–12, 4 tòa cao 34 tầng). CĐT đã bán hết, chỉ còn mua lại",
 towers:{
  TC:T("Times City (tòa T)","cụm đầu tiên, xong cuối 2014","Cụm tòa T, ở từ khoảng 2014, gần quảng trường nhạc nước, Vincom Mega Mall và Vinmec. Số liệu gồm cả tin chỉ ghi Times City, không ghi rõ tòa.","2PN+ góc nhìn hồ, tầng trung",mk(ROWS.tch_TC),F_T,{alias:["times city t"]}),
  PH:T("Park Hill (Park 1–8)","bàn giao cuối 2016 – đầu 2017","Cụm Park 1 đến Park 8, mới hơn cụm tòa T, có công viên và bể bơi ngoài trời riêng cụm. Tòa T18 đổi tên thành Park 4.","2PN+ góc nhìn công viên, tầng trung",mk(ROWS.tch_PH),F_T,{alias:["park hill"]}),
  PR:T("Park Hill Premium (Park 9–12)","4 tòa 34 tầng, dòng cao hơn","4 tòa Park 9 đến Park 12, cao 34 tầng, dòng cao nhất khu; ít tin rao.","2PN+ góc nhìn công viên, tầng trung",mk(ROWS.tch_PR,"",{"4BR":{note:"Thêm 2 căn 5PN 178–205 m² rao 25,5–26 tỷ."}}),F_T,{alias:["park hill premium"]})},
 so:"Trang tổng hợp ghi sở hữu lâu dài.", xd:[68,"Chuẩn Vinhomes; cụm tòa T đã ở khoảng 12 năm: kiểm tra thang máy, đường ống, nội thất cũ. Park Hill mới hơn 2–3 năm.",[["Tuổi tòa nhà","khoảng 9–12 năm"]]],
 vitri:[80,"Đường Minh Khai, Hai Bà Trưng. Tới Hồ Gươm khoảng 6,7 km, 18 phút lái xe; giờ cao điểm lâu hơn vì trục Minh Khai đông xe (Google Maps).",[["Tới Hồ Gươm","khoảng 6,7 km, 18 phút"],["Tới Đại học Bách khoa","khoảng 3,9 km, 12 phút"]]],
 center:{v:"Hồ Gươm khoảng 18 phút",s:"khoảng 6,7 km lái xe; giờ cao điểm lâu hơn"},
 infra:[["Y tế","Bệnh viện Vinmec Times City",null,"run","trong khu"],["Thương mại","Vincom Mega Mall Times City",null,"run","dưới chân khu, khoảng 200.000–230.000 m² tùy nguồn"],["Trường học","Vinschool Times City",null,"run","trong khu"],["Đại học","Đại học Bách khoa Hà Nội",3.9,"run","12 phút lái xe"],["Y tế","Bệnh viện Bạch Mai",3.9,"run","13 phút lái xe"],["Đường sắt","Ga Hà Nội",6.2,"run","24 phút lái xe"],["Đường lớn","Vành đai 2, đường Minh Khai",null,"run","trên cao và dưới thấp, giờ cao điểm đông"]],
 ngoai:[90,"Trong khu: chuỗi công viên, hồ hơn 10 ha, trong đó có quảng trường nhạc nước (hồ cảnh quan, chưa thấy nguồn nào ghi được tắm); Vincom Mega Mall, Vinmec, Vinschool. Gần khu: Công viên Yên Sở khoảng 323 ha, riêng mặt hồ khoảng 132,8 ha, vào cửa miễn phí, cách 7,6 km. Đại học Bách khoa, Bệnh viện Bạch Mai đều khoảng 3,9 km.",
  [["Công viên, hồ trong khu","hơn 10 ha"],["Vincom Mega Mall","khoảng 200.000–230.000 m²"],["Vinmec, Vinschool","trong khu"],["Công viên Yên Sở","khoảng 323 ha, hồ 132,8 ha, miễn phí, cách 7,6 km"],["Bệnh viện Bạch Mai","3,9 km, 13 phút"]]],
 qh:[65,"Hạ tầng quanh khu đã hoàn thiện (Vành đai 2, cầu Vĩnh Tuy 2). Chưa thấy công trình lớn sắp chạy sát khu."],
 noi:[84,"Bể bơi bốn mùa trong nhà, bể bơi ngoài trời ở Park Hill, gym, công viên, sân chơi, quảng trường nhạc nước."],
 cd:[84,"Cư dân ổn định hơn 10 năm: gia đình trẻ, cán bộ, bác sĩ, giảng viên khu Bách khoa, Bạch Mai."], laptl:[86,"Khu đông dân, thiếu dự án mới cùng quy mô trong nội đô nên nhu cầu ổn định."],
 fee:[[12000,17000],[70,"Phí quản lý khoảng 12.000–17.000 đ/m²/tháng tùy tòa, cộng gửi xe, sửa chữa nội thất đã cũ."]],
 gia:[58,"Giá rao 12/2026 khoảng 74–101 triệu/m²: 2PN+ tòa T khoảng 77–86, Park Hill khoảng 82–95. Thấp hơn Skylake, Metropolis dù gần trung tâm hơn khu Mỹ Đình."], giaBig:"3PN khoảng 74–101 tr/m², đơn giá ngang căn 2PN+.",
 tk:[82,"Batdongsan có khoảng 246 tin bán và 54 tin cho thuê Times City; đông người hỏi, nhưng nhiều căn cùng loại nên phải cạnh tranh giá."],
 ...wh(["nhà đầu tư cho thuê bác sĩ, giảng viên, người trẻ mua căn đầu tiên.","người trẻ, người độc thân làm ở Hai Bà Trưng, Hoàn Kiếm."],"gia đình trẻ cần trường, bệnh viện ngay trong khu.","gia đình nhiều thế hệ đã sống trong khu muốn đổi căn rộng."),
 khan:[60,"Nội đô gần như không còn khu 36 ha mới, nhưng trong khu luôn có hàng trăm căn rao bán."], nice2:"2PN+ góc nhìn hồ hoặc công viên, tầng trung; tránh căn sát tòa đối diện",
 tang:[56,"Nhìn 3–5 năm tới: khu đã hoàn chỉnh, tăng theo mặt bằng chung nội đô, không có công trình mới để kỳ vọng tăng nóng."], giugia:[80,"Đủ bệnh viện, trường, trung tâm thương mại trong khu nên giữ giá tốt; khoảng 4 tin cắt lỗ trong hơn 100 tin."],
 buy:[["ok","2PN+ tòa T 76–87 m² khoảng 6,4–7,3 tỷ (77–86 tr/m²): đơn giá thấp nhất khu, 11 tin cho thuê 13,5–16 triệu."],["ok","2PN+ Park Hill 72–81 m² khoảng 6–7,2 tỷ: tòa mới hơn, gần công viên."],["ok","3PN 95–110 m² từ khoảng 7,6 tỷ: hợp gia đình đông người."],["warn","1PN khoảng 4–4,9 tỷ: đơn giá cao hơn 2PN+."],["warn","4PN từ khoảng 14 tỷ: tệp mua hẹp."]],
 risk:["Tòa T đã ở khoảng 12 năm: tính thêm tiền sửa nội thất, đường ống.","Trục Minh Khai đông xe giờ cao điểm."], pick:"2PN+ góc Park Hill nhìn công viên, hoặc 2PN+ tòa T nhìn hồ nếu trả được dưới 80 tr/m²; tránh căn sát tòa đối diện.",
 src:[SB("Times City","times-city"),SB("Park Hill","vinhomes-times-city-park-hill"),SR("Times City","times-city"),TV("Vinhomes Times City","vinhomes-times-city-1573.html"),["Wikipedia – Vinhomes Times City","https://en.wikipedia.org/wiki/Vinhomes_Times_City"],["VinWonders – công viên Yên Sở","https://vinwonders.com/vi/bai-viet-du-lich/review-cong-vien-yen-so/"]],
 s:S([58,"Giá rao 12/2026 khoảng 74–101 tr/m².",[["2PN+ tòa T","6,4–7,3 tỷ"],["2PN+ Park Hill","6–7,2 tỷ"]]],[60,"Nội đô ít khu lớn mới, nhưng trong khu nhiều căn rao.",[["Tin rao bán","khoảng 246 tin"]]],[82,"Đông người mua lại và người thuê.",[["Tin cho thuê","khoảng 54 tin"]]],[56,"Khu đã hoàn chỉnh.",[["Tình trạng khu","đã hoàn chỉnh"]]],[76,"2PN+ nhiều căn để chọn.",[["2PN+","khoảng 6–7,3 tỷ"]]],[88,"Đã bàn giao, sở hữu lâu dài.",[["Tình trạng","đã bàn giao"]]],[42,"Tiền thuê thấp so với giá mua.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+, 3PN để ở, đơn giá quanh 80 tr/m², vay ít.", text:"Khu lớn hiếm hoi trong nội đô có đủ bệnh viện, trường, trung tâm thương mại. Bù lại tòa đã nhiều tuổi, nhiều căn cùng loại rao bán.",
 fit:fit("Tăng đều theo mặt bằng nội đô, không tăng nóng.","Dễ có khách, nhưng tiền thuê thấp so với giá mua.","Hợp: đủ bệnh viện, trường học ngay trong khu.","Giữ giá tốt, dễ bán lại."),
 pbuy:[["ok","2PN+ tòa T, Park Hill."],["ok","3PN để ở."],["warn","1PN: đơn giá cao."]], prisk:["Tòa đã nhiều năm tuổi.","Nhiều căn cùng loại rao bán."],
 sale:246, rentN:54, u:{"1PN":{p:[4,4.9],r:[10,12],k:"warn"},"2PN":{p:[6,7.3],r:[13.5,16],k:"ok"},"3PN":{p:[7.6,11],r:[17,20],k:"ok"}}});

/* ===== 2. METROPOLIS ===== */
const F_M = [["Hồ Thủ Lệ, hồ Ngọc Khánh",92,"mặt nước gần, giá cao nhất"],["Hồ Tây nhìn xa (tầng cao)",88,"hiếm"],["Thành phố, lõi Ba Đình",80,"thoáng"],["Đường Liễu Giai, Kim Mã",60,"thoáng nhưng ồn"],["Nội khu, sát tòa đối diện",55,"ít riêng tư"]];
build({id:"metro", name:"Vinhomes Metropolis", short:"Metropolis", alias:["29 lieu giai"],
 ho:"đã bàn giao", hoShort:"đã có cư dân ổn định", hoNote:"Dự án ra mắt 2016, đã bàn giao và có cư dân. Chưa tìm được nguồn ghi rõ tháng bàn giao từng tòa.",
 alt:"Vinhomes Skylake nếu cần căn cạnh hồ với tổng tiền thấp hơn", area:"căn hộ Vinhomes trong nội đô", km:[["skl",7.6],["tch",10.7]],
 zone:"29 Liễu Giai, khoảng 3,5 ha, 3 tòa M1 (41 tầng), M2, M3 (45 tầng), 1.571 căn hộ, 5 penthouse, 11 sky villa. CĐT đã bán hết, chỉ còn mua lại",
 towers:TW([["M1","Tòa M1","41 tầng, 472 căn, 13 căn mỗi sàn","Tòa M1 sát đường Liễu Giai nhất, 472 căn và 5 penthouse, 1–4PN khoảng 55,5–146 m²."],["M2","Tòa M2","45 tầng, 588 căn, nhiều căn hướng hồ","Tòa M2, 588 căn và 6 sky villa, 1–4PN khoảng 50–143 m²; được đánh giá nhiều căn hướng hồ nhất."],["M3","Tòa M3","45 tầng, 511 căn, nhìn Hồ Tây và nội khu","Tòa M3, 511 căn và 5 sky villa, 1–4PN khoảng 55,5–146 m²."]],ROWS.metro,"2PN+ góc nhìn hồ, tầng trung trở lên",F_M,{"4BR":{note:"Đa phần tin ghi tòa M3."}}),
 so:"Dự án đã có căn được cấp sổ.", xd:[82,"Dòng hạng sang, bàn giao tốt hơn các dự án Vinhomes khác; xem tình trạng nội thất sau nhiều năm ở.",[["Phân khúc","hạng sang"]]],
 vitri:[80,"29 Liễu Giai, Ba Đình. Tới Hồ Gươm khoảng 6,1 km, 25 phút lái xe; ga metro Kim Mã cách khoảng 300 m (Google Maps).",[["Tới Hồ Gươm","khoảng 6,1 km, 25 phút"],["Ga metro Kim Mã","khoảng 300 m, đang xây"]]],
 center:{v:"Hồ Gươm khoảng 25 phút",s:"khoảng 6,1 km lái xe; giờ cao điểm lâu hơn"},
 infra:[["Metro","Ga Kim Mã, metro số 3 đoạn ngầm",0.3,"build:2027","hầm số 1 đào xong 12/2025, mục tiêu chạy cuối 2027; tuyến này từng lùi tiến độ nhiều lần"],["Thương mại","Vincom Center Metropolis (khoảng 38.000 m²)",null,"run","dưới chân dự án"],["Thương mại","Lotte Center Hà Nội",0.3,"run","3 phút"],["Y tế","Bệnh viện Nhi Trung ương",1.5,"run","7 phút lái xe"],["Công viên","Công viên Thủ Lệ, vườn thú Hà Nội",2.2,"run","8 phút lái xe tới cổng"],["Thương mại","Lotte Mall Tây Hồ",6,"run","16 phút lái xe"]],
 ngoai:[92,"Ngay dưới nhà có Vincom Center Metropolis khoảng 38.000 m², đối diện Lotte Center (300 m). Công viên Thủ Lệ khoảng 28–29 ha, hồ khoảng 6 ha (hồ cảnh quan, có vườn thú; chưa tìm được giá vé đang áp dụng). Bệnh viện Nhi Trung ương 1,5 km. Lotte Mall Tây Hồ 6 km.",
  [["Vincom Center Metropolis","khoảng 38.000 m², dưới chân dự án"],["Lotte Center","300 m"],["Công viên Thủ Lệ","khoảng 28–29 ha, hồ khoảng 6 ha, cách 2,2 km"],["Bệnh viện Nhi Trung ương","1,5 km, 7 phút"],["Lotte Mall Tây Hồ","6 km, 16 phút"]]],
 qh:[78,"Đoạn ngầm metro số 3 qua ga Kim Mã, cách khoảng 300 m, mục tiêu chạy cuối 2027 nhưng tuyến từng chậm nhiều lần."],
 noi:[82,"Bể bơi ngoài trời, gym, thư viện, vườn trên mái khối đế; trường Vinschool và trung tâm thương mại trong dự án."],
 cd:[86,"Cư dân thu nhập cao: chủ doanh nghiệp, chuyên gia nước ngoài, người làm khu ngoại giao Ba Đình."], laptl:[82,"Lõi Ba Đình ổn định, ít dự án mới cùng cấp quanh đây."],
 fee:[[18700,20000],[62,"Phí quản lý khoảng 18.700–20.000 đ/m²/tháng, cộng gửi ô tô; căn lớn tốn nhiều hằng tháng."]],
 gia:[40,"Giá rao 12/2026 khoảng 162–240 triệu/m², gấp gần 2 lần các dự án Vinhomes khu Mỹ Đình: thuộc nhóm đắt nhất Hà Nội."], giaBig:"4PN khoảng 218–240 tr/m², cao hơn hẳn căn nhỏ.",
 tk:[66,"Khoảng 71 tin bán, 79 tin cho thuê. Người mua lại ít nhưng tài chính mạnh, bán có thể lâu."],
 ...wh(["nhà đầu tư cho chuyên gia nước ngoài thuê.","người độc thân, vợ chồng trẻ thu nhập cao."],"gia đình thu nhập cao làm ở Ba Đình, người mua giữ tài sản.","chủ doanh nghiệp, gia đình tài chính rất mạnh. Tệp rất hẹp."),
 khan:[86,"Lõi Ba Đình gần như không còn đất cho dự án cùng chuẩn; 3 tòa, khoảng 1.587 căn."], nice2:"2PN+ góc nhìn hồ, tầng trung trở lên",
 tang:[56,"Nhìn 3–5 năm tới: giá đã ở đỉnh khu vực; điểm cộng là ga metro Kim Mã nếu chạy đúng cuối 2027.",[["Metro số 3 đoạn ngầm","mục tiêu cuối 2027"]]], giugia:[84,"Không thấy tin cắt lỗ trong khoảng 60 tin đọc được: giữ giá tốt."],
 buy:[["ok","2PN+ 72–80 m² khoảng 12–15,1 tỷ: dòng nhiều căn nhất, 12 tin cho thuê 23–30 triệu."],["warn","3PN 104–119 m² khoảng 19–25 tỷ: chỉ khi mua để ở, vốn tự có mạnh."],["warn","1PN khoảng 8,95–9,5 tỷ: tổng tiền lớn cho căn 50 m²."],["warn","4PN khoảng 31–35 tỷ: tệp mua rất hẹp."]],
 risk:["Giá đã ở đỉnh khu vực, vay nhiều sẽ âm dòng tiền nặng.","Khu quanh ga Kim Mã còn thi công metro."], pick:"2PN+ góc nhìn hồ, tầng trung trở lên, vốn tự có là chính.",
 src:[SB("Metropolis","vinhomes-metropolis-lieu-giai-14603"),SR("Metropolis","vinhomes-metropolis-lieu-giai-14603"),TV("Vinhomes Metropolis","vinhomes-metropolis---lieu-giai-1570.html"),S_M3],
 s:S([40,"Giá rao 162–240 tr/m², nhóm đắt nhất Hà Nội.",[["2PN+","12–15,1 tỷ"],["3PN","19–25 tỷ"]]],[86,"Lõi Ba Đình không còn đất cho dự án cùng chuẩn.",[["Tin rao bán","khoảng 71 tin"]]],[66,"Khách thuê nhiều, người mua lại ít.",[["Tin cho thuê","khoảng 79 tin"]]],[56,"Giá đã cao; chờ metro số 3.",[["Metro số 3 đoạn ngầm","mục tiêu cuối 2027"]]],[66,"2PN+ là dòng dễ mua bán nhất.",[["2PN+","72–80 m²"]]],[88,"Đã bàn giao.",[["Tình trạng","đã bàn giao"]]],[34,"Tiền thuê thấp so với giá mua.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+ giữ tài sản bằng vốn tự có, không vay nhiều.", text:"Khan hiếm bậc nhất Hà Nội, sát ga metro sắp chạy, nhưng giá vào rất cao. Hợp giữ tài sản, không hợp vay để lấy dòng tiền.",
 fit:fit("Giữ giá tốt, tăng chậm.","Nhiều khách chuyên gia, nhưng tiền thuê thấp so với giá mua.","Hợp người cần ở lõi trung tâm, tài chính mạnh.","Hợp: tài sản hiếm, giữ giá."),
 pbuy:[["ok","2PN+ giữ tài sản."],["warn","3PN, 4PN: chỉ để ở."]], prisk:["Giá đã ở đỉnh khu vực.","Vay nhiều sẽ âm dòng tiền nặng."],
 sale:71, rentN:79, u:{"1PN":{p:[8.95,9.5],r:[17,20],k:"warn"},"2PN":{p:[12,15.1],r:[23,30],k:"ok"},"3PN":{p:[19,25],r:[33,40],k:"warn"}}});

/* ===== 3. SKYLAKE ===== */
const F_S = [["Hồ, công viên An Hòa",92,"mặt nước rộng trước dự án, giá cao nhất"],["Thành phố nhìn xa",80,"thoáng"],["Đường Phạm Hùng",60,"thoáng nhưng ồn, bụi"],["Nội khu, sát tòa đối diện",55,"ít riêng tư"]];
build({id:"skl", name:"Vinhomes Skylake", short:"Skylake", ho:"đã bàn giao 2019", hoShort:"3 tòa bàn giao khoảng quý II/2019", hoNote:"Trang tổng hợp ghi bàn giao quý II/2019.",
 alt:"Vinhomes West Point hoặc Vinhomes Gardenia cùng khu Mỹ Đình giá mềm hơn", area:"căn hộ Vinhomes khu Mỹ Đình, Phạm Hùng", km:[["wpt",2.6],["gard",4],["gbay",5.2],["metro",7.6]],
 zone:"Đường Phạm Hùng, 3 tòa S1 (36 tầng), S2, S3 (41 tầng), khoảng 1.800 căn, cạnh hồ điều hòa công viên An Hòa. CĐT đã bán hết, chỉ còn mua lại",
 towers:TW([["S1","Tòa S1","36 tầng, khoảng 12 căn mỗi sàn","Tòa S1, mật độ thấp nhất dự án, có bể bơi trên mái."],["S2","Tòa S2","41 tầng, có bể bơi trên mái","Tòa S2, chung khối đế Vincom Plaza với S1."],["S3","Tòa S3","41 tầng, có bể bơi bốn mùa","Tòa S3, ra mắt sau cùng, có bể bơi bốn mùa."]],ROWS.skl,"2PN+ góc nhìn hồ, tầng trung trở lên",F_S),
 so:"Trang tổng hợp ghi sở hữu không thời hạn.", xd:[76,"Chuẩn Vinhomes, đã ở khoảng 7 năm: xem nội thất, thang máy giờ cao điểm.",[["Tuổi tòa nhà","khoảng 7 năm"]]],
 vitri:[65,"Đường Phạm Hùng, gần Keangnam (3,2 km lái xe do phải quay đầu). Tới Hồ Gươm khoảng 11,9 km, 39 phút lái xe (Google Maps).",[["Tới Hồ Gươm","khoảng 11,9 km, 39 phút"],["Ga metro Đại học Quốc gia","khoảng 2,5 km, 7 phút"]]],
 center:{v:"Hồ Gươm khoảng 39 phút",s:"khoảng 11,9 km lái xe; giờ cao điểm lâu hơn"},
 infra:[["Metro","Ga Đại học Quốc gia, metro số 3",2.5,"run","đoạn trên cao chạy từ 8/2024, 7 phút lái xe"],M3,["Công viên","Công viên An Hòa (tên cũ CV1 Cầu Giấy)",null,"run","khoảng 28 ha, hồ khoảng 19 ha, cạnh dự án"],["Văn phòng","Keangnam, trục Phạm Hùng",3.2,"run","8 phút lái xe"],["Thể thao","Sân vận động Quốc gia Mỹ Đình",5.3,"run","11 phút lái xe"]],
 ngoai:[88,"Cạnh công viên An Hòa (tên cũ CV1 Cầu Giấy) khoảng 28 ha, trong đó hồ điều hòa khoảng 19 ha: hồ cảnh quan để đi bộ, tập thể dục, không phải hồ tắm. Vincom Plaza khoảng 13.000 m² dưới chân tòa S1, S2. Keangnam 3,2 km, sân Mỹ Đình 5,3 km, Công viên Cầu Giấy (đường Thành Thái) 2,7 km.",
  [["Công viên An Hòa","khoảng 28 ha, hồ khoảng 19 ha"],["Vincom Plaza Skylake","khoảng 13.000 m², dưới chân tòa"],["Công viên Cầu Giấy","2,7 km, 7 phút"],["Keangnam","3,2 km, 8 phút"],["Sân Mỹ Đình","5,3 km, 11 phút"]]],
 qh:[74,"Metro số 3 đoạn trên cao đã chạy; đoạn ngầm vào trung tâm mục tiêu cuối 2027, từng chậm nhiều lần."],
 noi:[82,"Bể bơi trên mái tòa S1, S2, bể bơi bốn mùa tòa S3, Vincom Plaza dưới chân tòa."],
 cd:[84,"Cư dân: gia đình trẻ, nhân viên văn phòng Phạm Hùng, chuyên gia nước ngoài."], laptl:[84,"Trục văn phòng Phạm Hùng đông người làm việc, nhu cầu ở và thuê ổn định."],
 gia:[52,"Giá rao 12/2026 khoảng 91–125 triệu/m², cao hơn West Point khoảng 10% nhờ view hồ."], giaBig:"4PN khoảng 110–125 tr/m², ngang nhóm cao nhất dự án.",
 tk:[80,"Khoảng 99 tin bán, 48 tin cho thuê; 2PN+ và 3PN đều đông người hỏi."],
 ...wh(["nhà đầu tư cho nhân viên văn phòng, chuyên gia thuê.","người trẻ, chuyên gia làm ở Phạm Hùng, Duy Tân."],"gia đình trẻ làm ở Cầu Giấy, Mỹ Đình.","gia đình tài chính tốt muốn view hồ."),
 khan:[72,"3 tòa cạnh hồ 19 ha, quanh khu ít đất dự án mới."], nice2:"2PN+ góc nhìn hồ, tầng trung trở lên",
 tang:[60,"Nhìn 3–5 năm tới: khu đã hình thành; hưởng metro số 3 khi thông vào trung tâm.",[["Metro số 3 đoạn ngầm","mục tiêu cuối 2027"]]], giugia:[82,"Chỉ 1 tin cắt lỗ trong hơn 70 căn đọc được; view hồ giữ giá tốt."],
 buy:[["ok","2PN+ 63–70 m² khoảng 6,3–8 tỷ: nhiều căn để chọn, 15 tin cho thuê 18–23 triệu, cao nhất nhóm Phạm Hùng."],["ok","3PN 86–104 m² khoảng 9,25–12 tỷ: hợp gia đình, 12 tin cho thuê 26–31 triệu."],["warn","1PN 45–50 m² khoảng 4,79–5,2 tỷ: thuê được khoảng 18 triệu, nhưng đơn giá cao."],["warn","4PN khoảng 16–17,8 tỷ: tệp mua hẹp."]],
 risk:["Căn view hồ và căn không view chênh giá nhiều: so đúng hướng.","Trục Phạm Hùng ồn, đông xe giờ cao điểm."], pick:"2PN+ góc nhìn hồ, tầng trung, giá quanh 100 tr/m²; để ở lâu dài thì 3PN 86–96 m².",
 src:[SB("Skylake","vinhomes-skylake"),SR("Skylake","vinhomes-skylake"),TV("Vinhomes Skylake","vinhomes-skylake-1587.html"),S_AH,S_M3],
 s:S([52,"Giá rao 91–125 tr/m², cao hơn West Point khoảng 10%.",[["2PN+","6,3–8 tỷ"],["3PN","9,25–12 tỷ"]]],[72,"3 tòa cạnh hồ, ít đất mới.",[["Tin rao bán","khoảng 99 tin"]]],[80,"Thuê tốt nhờ khu văn phòng Phạm Hùng.",[["Tin cho thuê","khoảng 48 tin"],["Thuê 2PN+","18–23 tr/tháng"]]],[60,"Khu đã hình thành, hưởng metro số 3.",[["Metro số 3 đoạn ngầm","mục tiêu cuối 2027"]]],[76,"2PN+ nhiều căn nhất.",[["2PN+","63–70 m²"]]],[88,"Đã bàn giao.",[["Tình trạng","đã bàn giao 2019"]]],[50,"Tiền thuê khá so với các dự án cùng khu nhưng vẫn dưới lãi vay.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+ nhìn hồ, giá quanh 100 tr/m², vay ít.", text:"Hiếm dự án Mỹ Đình nào sát hồ 19 ha, tiền thuê cao nhất nhóm. Bù lại giá đã cao, nên chọn căn view đẹp và trả giá.",
 fit:fit("Tăng đều, hưởng metro số 3 khi thông tuyến.","Hợp nhất nhóm Phạm Hùng: 2PN+ thuê 18–23 triệu, vay ít.","Hợp người làm ở Phạm Hùng, Cầu Giấy.","Giữ giá tốt nhờ view hồ."),
 pbuy:[["ok","2PN+ góc nhìn hồ."],["ok","3PN để ở."],["warn","1PN: đơn giá cao."]], prisk:["Giá đã cao so với mặt bằng.","Trục Phạm Hùng đông xe."],
 sale:99, rentN:48, u:{"1PN":{p:[4.79,5.2],r:[18,18],k:"warn"},"2PN":{p:[6.3,8],r:[18,23],k:"ok"},"3PN":{p:[9.25,12],r:[26,31],k:"ok"}}});

/* ===== 4. WEST POINT ===== */
const F_W = [["Trung tâm Hội nghị Quốc gia (tầng cao)",84,"nhiều cây xanh, thoáng"],["Thành phố nhìn xa",80,"thoáng"],["Đường Phạm Hùng",60,"thoáng nhưng ồn, bụi"],["Nội khu, sát tòa đối diện",55,"ít riêng tư"]];
build({id:"wpt", name:"Vinhomes West Point", short:"West Point", alias:["westpoint","vinhomes westpoint"], ho:"đã bàn giao từ 5/2020", hoShort:"khánh thành 4/2020, nhận nhà từ 5/2020", hoNote:"Báo chí 29/4/2020 ghi khánh thành và bắt đầu bàn giao từ tháng 5/2020.",
 alt:"Vinhomes Green Bay cách 2,6 km giá mềm hơn", area:"căn hộ Vinhomes khu Mỹ Đình, Phạm Hùng", km:[["skl",2.6],["gbay",2.6],["gard",6.8]],
 zone:"Đường Phạm Hùng, khoảng 2,4 ha, 3 tòa: W1 officetel (sở hữu 50 năm), W2, W3 căn hộ ở lâu dài. CĐT đã bán hết, chỉ còn mua lại",
 towers:{
  W1:T("Tòa W1 (officetel)","officetel, sở hữu 50 năm","Tòa W1 cao 38–39 tầng, tầng 2–37 là officetel sở hữu 50 năm, hai tầng trên cùng là duplex; 6–13 căn mỗi sàn. Không phải căn hộ ở lâu dài.","không có 2PN, đây là tòa officetel",mk(ROWS.wpt1,"",{"1BR":{k:"warn",note:"Officetel sở hữu 50 năm, hỏi rõ thời hạn còn lại và việc đăng ký cư trú."}}),F_W),
  ...TW([["W2","Tòa W2","38–39 tầng, căn hộ từ tầng 5","Tòa W2, căn hộ tầng 5–37, vài tầng dưới là officetel, trên cùng là duplex."],["W3","Tòa W3","khoảng 35 tầng, chỉ căn hộ ở","Tòa W3 chỉ có căn hộ ở, khoảng 35 tầng."]],ROWS.wpt,"2PN+ góc, tầng trung trở lên, không nhìn thẳng đường Phạm Hùng",F_W)},
 so:"Căn hộ W2, W3 sở hữu lâu dài; officetel W1 sở hữu 50 năm.", xd:[78,"Chuẩn Vinhomes, đã ở khoảng 6 năm, mới nhất trong nhóm Phạm Hùng.",[["Tuổi tòa nhà","khoảng 6 năm"]]],
 vitri:[65,"Đường Phạm Hùng, cách Keangnam 1,1 km, Trung tâm Hội nghị Quốc gia 1,2 km. Tới Hồ Gươm khoảng 10,8 km, 40 phút lái xe (Google Maps).",[["Tới Hồ Gươm","khoảng 10,8 km, 40 phút"],["Keangnam","1,1 km, 4 phút"]]],
 center:{v:"Hồ Gươm khoảng 40 phút",s:"khoảng 10,8 km lái xe; giờ cao điểm lâu hơn"},
 infra:[["Văn phòng","Keangnam Landmark 72",1.1,"run","4 phút lái xe"],["Công trình","Trung tâm Hội nghị Quốc gia",1.2,"run","4 phút lái xe"],["Thể thao","Sân vận động Quốc gia Mỹ Đình",5.3,"run","11 phút lái xe"],M5,["Đường lớn","Vành đai 3 trên cao, Đại lộ Thăng Long",null,"run","đang khai thác"]],
 ngoai:[86,"Sát trục văn phòng: Keangnam 1,1 km, Trung tâm Hội nghị Quốc gia 1,2 km. Vinschool mầm non, siêu thị, khu mua sắm ở khối đế 4 tầng giữa W1 và W2. Sân vận động Mỹ Đình 5,3 km. Công viên lớn gần nhất là An Hòa khoảng 28 ha, hồ khoảng 19 ha.",
  [["Keangnam","1,1 km, 4 phút"],["Trung tâm Hội nghị Quốc gia","1,2 km, 4 phút"],["Khối đế thương mại","4 tầng, có Vinschool mầm non"],["Công viên An Hòa","khoảng 28 ha, hồ khoảng 19 ha"],["Sân Mỹ Đình","5,3 km, 11 phút"]]],
 qh:[75,"Metro số 5 Văn Cao – Hòa Lạc khởi công 12/2025, mục tiêu hoàn thành 2030, chưa công bố ngày chạy tàu."],
 noi:[78,"Bể bơi bốn mùa trong nhà, vườn trên tầng 4 với khu yoga, sân chơi, gym ngoài trời."],
 cd:[82,"Cư dân: nhân viên văn phòng, chuyên gia khu Phạm Hùng, gia đình trẻ."], laptl:[84,"Sát khu văn phòng lớn nhất phía Tây nên nhu cầu ở và thuê ổn định."],
 gia:[58,"Giá rao 12/2026 khoảng 83–111 triệu/m², thấp hơn Skylake khoảng 10%, cao hơn Green Bay một chút."], giaBig:"4PN khoảng 87–99 tr/m², đơn giá thấp hơn 3PN.",
 tk:[80,"Khoảng 51 tin bán, 60 tin cho thuê: tin thuê nhiều hơn tin bán."],
 ...wh(["nhà đầu tư cho nhân viên văn phòng thuê.","người trẻ làm ở Phạm Hùng."],"gia đình trẻ, nhân viên văn phòng Phạm Hùng.","gia đình đông người cần gần văn phòng, trường học."),
 khan:[74,"Chỉ 2 tòa căn hộ ở lâu dài, khoảng 51 tin rao bán."], nice2:"2PN+ góc, tầng trung trở lên, không nhìn thẳng đường Phạm Hùng",
 tang:[58,"Nhìn 3–5 năm tới: khu đã hình thành; hưởng gián tiếp metro số 5.",[["Metro số 5","khởi công 12/2025"]]], giugia:[80,"Không thấy tin cắt lỗ trong hơn 40 căn đọc được."],
 buy:[["ok","2PN+ 65–70 m² khoảng 5,65–6,8 tỷ: 19 tin cho thuê 16–18 triệu, dễ có khách nhất dự án."],["ok","4PN 129–131 m² khoảng 11,2–12,8 tỷ: đơn giá thấp hơn 3PN, hợp gia đình đông người."],["warn","3PN 90–96 m² khoảng 9–10 tỷ: đơn giá cao nhất dự án."],["warn","Officetel W1 khoảng 3–4,5 tỷ: sở hữu 50 năm, ít tin bán để so giá."]],
 risk:["Officetel W1 chỉ sở hữu 50 năm: đọc kỹ sổ, đừng so giá với căn hộ ở lâu dài.","Đường Phạm Hùng ồn, đông xe giờ cao điểm."], pick:"2PN+ góc tòa W3 hoặc W2, tầng trung, giá dưới 90 tr/m².",
 src:[SB("West Point","vinhomes-west-point"),SR("West Point","vinhomes-west-point"),TV("Vinhomes West Point","vinhomes-west-point-3631.html"),["Diễn đàn Doanh nghiệp – bàn giao Vinhomes West Point (29/04/2020)","https://diendandoanhnghiep.vn/chinh-thuc-ban-giao-can-ho-cao-cap-vinhomes-west-point-10008597.html"],S_M5],
 s:S([58,"Giá rao 83–111 tr/m².",[["2PN+","5,65–6,8 tỷ"],["3PN","9–10 tỷ"]]],[74,"Chỉ 2 tòa căn hộ ở lâu dài.",[["Tin rao bán","khoảng 51 tin"]]],[80,"Tin thuê nhiều hơn tin bán.",[["Tin cho thuê","khoảng 60 tin"],["Thuê 2PN+","16–18 tr/tháng"]]],[58,"Khu đã hình thành.",[["Metro số 5","khởi công 12/2025"]]],[78,"2PN+ dễ có khách.",[["2PN+","65–70 m²"]]],[88,"Đã bàn giao; officetel sở hữu 50 năm.",[["Tình trạng","đã bàn giao từ 5/2020"]]],[48,"Tiền thuê khá nhưng vẫn dưới lãi vay.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+ tòa W2, W3 giá dưới 90 tr/m², vay ít.", text:"Sát trục văn phòng Phạm Hùng, tin thuê nhiều hơn tin bán. Cần phân biệt căn hộ ở lâu dài với officetel 50 năm ở tòa W1.",
 fit:fit("Tăng chậm.","Hợp: khách văn phòng ổn định, vay ít.","Hợp người làm việc trục Phạm Hùng.","Giữ giá tốt, ít căn rao bán."),
 pbuy:[["ok","2PN+ tòa W2, W3."],["warn","3PN: đơn giá cao."],["warn","Officetel W1: sở hữu 50 năm."]], prisk:["Giá cao so với tiền thuê.","Officetel không sở hữu lâu dài."],
 sale:51, rentN:60, u:{"1PN":{p:[3,4.5],r:[12,13.5],k:"warn"},"2PN":{p:[5.65,6.8],r:[16,18],k:"ok"},"3PN":{p:[9,10],r:[23,28],k:"warn"}}});

/* ===== 5. GREEN BAY ===== */
const F_G = [["Hồ điều hòa, khu biệt thự",90,"nhìn xuống khu thấp tầng, khó bị che"],["Trung tâm Hội nghị Quốc gia",82,"xanh, thoáng"],["Đại lộ Thăng Long",60,"thoáng nhưng ồn, bụi"],["Nội khu, sát tòa đối diện",55,"ít riêng tư"]];
build({id:"gbay", name:"Vinhomes Green Bay", short:"Green Bay", alias:["green bay me tri","g1 green bay","g2 green bay"], ho:"đã bàn giao 2019", hoShort:"căn hộ khoảng 3/2019, thấp tầng từ cuối 2017", hoNote:"Trang tổng hợp ghi bàn giao 3/2019; thấp tầng dự kiến bàn giao từ quý IV/2017 theo báo.",
 alt:"căn hộ Vinhomes Smart City cách 7,2 km nếu cần tổng tiền thấp hơn", area:"căn hộ Vinhomes khu Mỹ Đình, Mễ Trì", km:[["wpt",2.6],["skl",5.2],["gard",7.2],["smc",7.2]],
 zone:"Số 7 Đại lộ Thăng Long, khoảng 31,8 ha, phần lớn là biệt thự, liền kề; căn hộ chỉ có 3 tòa: G1 (34 tầng), G2 (38 tầng), G3 (officetel). CĐT đã bán hết, chỉ còn mua lại",
 towers:{...TW([["G1","Tòa G1","34 tầng, căn hộ 42–92 m²","Tòa G1 cao 34 tầng, căn hộ 1–3PN khoảng 42–92 m²."],["G2","Tòa G2","38 tầng, nhìn hồ nội khu","Tòa G2 cao 38 tầng, căn hộ 1–3PN khoảng 42–92 m², nhiều hướng nhìn hồ."]],ROWS.gbay,"2PN+ góc nhìn hồ, khu biệt thự, tầng trung trở lên",F_G),
  G3:T("Tòa G3 (officetel)","căn 25–30 m², dạng officetel","Tòa G3 là officetel, căn nhỏ 25–30 m²; một phần dùng làm văn phòng.","không có 2PN, đây là tòa officetel",mk(ROWS.gbay3,"",{"Studio":{k:"warn",note:"Officetel: hỏi thời hạn sở hữu ghi trên sổ trước khi cọc."}}),F_G)},
 so:"Trang tổng hợp ghi sở hữu lâu dài; riêng tòa G3 officetel phải hỏi thời hạn.", xd:[74,"Chuẩn Vinhomes, đã ở khoảng 7 năm: xem nội thất, thang máy.",[["Tuổi tòa nhà","khoảng 7 năm"]]],
 vitri:[65,"Số 7 Đại lộ Thăng Long, Mễ Trì. Tới Hồ Gươm khoảng 11,8 km, 38 phút lái xe; Trung tâm Hội nghị Quốc gia 1,3 km (Google Maps).",[["Tới Hồ Gươm","khoảng 11,8 km, 38 phút"],["Keangnam","4,3 km, 11 phút"]]],
 center:{v:"Hồ Gươm khoảng 38 phút",s:"khoảng 11,8 km lái xe; giờ cao điểm lâu hơn"},
 infra:[["Công trình","Trung tâm Hội nghị Quốc gia",1.3,"run","10 phút lái xe do phải vòng đường"],["Đại học","Trường Đại học Hà Nội",3,"run","13 phút lái xe"],["Văn phòng","Keangnam Landmark 72",4.3,"run","11 phút lái xe"],["Thương mại","Aeon Mall Hà Đông",6.2,"run","18 phút lái xe"],M5,["Đường lớn","Đại lộ Thăng Long, Vành đai 3 trên cao",null,"run","sát dự án"]],
 ngoai:[84,"Trong khu: hồ điều hòa khoảng 8 ha (một trang ghi mặt nước chiếm 35% dự án), công viên khoảng 2,6 ha; hồ cảnh quan, chưa thấy nguồn nào ghi được tắm. Quanh khu: Trung tâm Hội nghị Quốc gia 1,3 km, Đại học Hà Nội 3 km, Keangnam 4,3 km, Aeon Mall Hà Đông 6,2 km.",
  [["Hồ điều hòa trong khu","khoảng 8 ha"],["Công viên trong khu","khoảng 2,6 ha"],["Trung tâm Hội nghị Quốc gia","1,3 km"],["Keangnam","4,3 km, 11 phút"],["Aeon Mall Hà Đông","6,2 km, 18 phút"]]],
 qh:[75,"Metro số 5 chạy dọc Đại lộ Thăng Long, khởi công 12/2025, mục tiêu hoàn thành 2030, chưa công bố ngày chạy tàu."],
 noi:[82,"Hồ 8 ha, công viên, bể bơi bốn mùa, 3 sân thể thao, đường chạy bộ, sân chơi, vườn BBQ, Vinschool."],
 cd:[84,"Khu yên tĩnh, mật độ xây dựng khoảng 19%; cư dân: gia đình trẻ, chủ biệt thự."], laptl:[80,"Khu đã ổn định; ngay trong khu ít căn hộ nên ít cạnh tranh."],
 fee:[[17000,17000],[66,"Phí quản lý căn hộ khoảng 17.000 đ/m²/tháng, cộng gửi xe, sửa chữa."]],
 gia:[62,"Giá rao 12/2026 khoảng 76–106 triệu/m²; 2PN+ khoảng 76–86, thấp hơn West Point, Skylake cách vài km."], giaBig:"3PN khoảng 102–106 tr/m², cao hơn hẳn 2PN+ và rất ít căn.",
 tk:[70,"Chỉ khoảng 33 tin bán, 47 tin cho thuê: ít căn, ít cạnh tranh nhưng cũng ít giao dịch để so giá."],
 ...wh(["nhà đầu tư cho thuê hoặc làm văn phòng nhỏ.","người trẻ cần căn nhỏ, chấp nhận officetel."],"gia đình trẻ làm ở Mỹ Đình, Mễ Trì thích khu yên tĩnh.","gia đình cần căn rộng trong khu biệt thự."),
 khan:[76,"Chỉ 2 tòa căn hộ trong khu biệt thự 31,8 ha, khoảng 33 tin rao bán."], nice2:"2PN+ góc nhìn hồ, khu biệt thự, tầng trung trở lên",
 tang:[60,"Nhìn 3–5 năm tới: hưởng metro số 5 dọc Đại lộ Thăng Long; khu đã hoàn chỉnh nên tăng đều.",[["Metro số 5","khởi công 12/2025"]]], giugia:[78,"Không thấy tin cắt lỗ trong khoảng 26 tin đọc được; nguồn cung căn hộ rất ít."],
 buy:[["ok","2PN+ 65–70 m² khoảng 5–5,8 tỷ (76–86 tr/m²): đơn giá thấp nhất khu Phạm Hùng, Mễ Trì; 10 tin cho thuê 13–14 triệu."],["ok","2PN 56–62 m² khoảng 5–5,4 tỷ: tổng tiền thấp, chọn căn nhìn hồ."],["warn","3PN khoảng 8,7–9 tỷ: đơn giá cao, ít căn để so."],["warn","Officetel G3 khoảng 1,8–2,3 tỷ: chỉ 2 tin bán, hỏi thời hạn sở hữu."]],
 risk:["Ít giao dịch để so giá: đối chiếu thêm giá West Point, Skylake.","Tòa G3 là officetel, hỏi thời hạn sở hữu."], pick:"2PN+ góc G2 nhìn hồ, khu biệt thự, tầng trung trở lên, giá quanh 80 tr/m².",
 src:[SB("Green Bay","vinhomes-green-bay-me-tri"),SR("Green Bay","vinhomes-green-bay-me-tri"),TV("Vinhomes Green Bay","vinhomes-green-bay-me-tri-3172.html"),["CafeLand – khu phức hợp Vinhomes Green Bay","https://cafeland.vn/du-an/khu-phuc-hop-vinhomes-green-bay-1443.html"],["VnEconomy – biệt thự Vinhomes Green Bay, hồ 8 ha","https://vneconomy.vn/cuoi-2017-vingroup-bat-dau-ban-giao-biet-thu-sinh-thai-vinhomes-green-bay.htm"],S_M5],
 s:S([62,"Giá rao 76–106 tr/m², 2PN+ thấp nhất khu Phạm Hùng, Mễ Trì.",[["2PN+","5–5,8 tỷ"]]],[76,"Chỉ 2 tòa căn hộ trong khu biệt thự.",[["Tin rao bán","khoảng 33 tin"]]],[70,"Ít căn, ít giao dịch.",[["Tin cho thuê","khoảng 47 tin"]]],[60,"Hưởng metro số 5.",[["Metro số 5","khởi công 12/2025"]]],[78,"2PN+ 65–70 m² dễ dùng.",[["2PN+","5–5,8 tỷ"]]],[86,"Đã bàn giao; hỏi thời hạn officetel G3.",[["Tình trạng","đã bàn giao 2019"]]],[42,"Tiền thuê thấp so với giá mua.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+ tòa G1, G2 quanh 80 tr/m², vay ít.", text:"Căn hộ nằm trong khu biệt thự có hồ 8 ha, yên tĩnh, ít căn rao bán, đơn giá thấp hơn West Point và Skylake. Hợp mua để ở.",
 fit:fit("Tăng đều theo metro số 5.","Vừa phải: 2PN+ thuê 13–14 triệu.","Hợp gia đình thích yên tĩnh, làm ở phía Tây.","Giữ giá tốt vì ít nguồn cung."),
 pbuy:[["ok","2PN, 2PN+ tòa G1, G2."],["warn","3PN: đơn giá cao."],["warn","Officetel G3."]], prisk:["Ít giao dịch để so giá.","Officetel phải hỏi thời hạn sở hữu."],
 sale:33, rentN:47, u:{"Studio":{p:[1.8,2.3],r:[7.5,8.8],k:"warn"},"2PN":{p:[5,5.8],r:[12.5,14],k:"ok"},"3PN":{p:[8.7,9],r:[17,19],k:"warn"}}});

/* ===== 6. GARDENIA ===== */
const F_D = [["Công viên, bể bơi nội khu",86,"xanh, yên tĩnh"],["Khu biệt thự The Botanica",84,"nhìn xuống khu thấp tầng, thoáng"],["Đường Hàm Nghi",62,"thoáng nhưng ồn"],["Sát tòa đối diện",55,"ít riêng tư"]];
build({id:"gard", name:"Vinhomes Gardenia", short:"Gardenia", alias:["the arcadia","arcadia","vinhomes ham nghi"], ho:"đã bàn giao từ 11/2017", hoShort:"The Arcadia và The Botanica từ khoảng 11/2017", hoNote:"Trang tổng hợp ghi bàn giao 11/2017.",
 alt:"căn hộ Vinhomes Smart City cách 8,5 km nếu cần tổng tiền thấp hơn", area:"căn hộ Vinhomes khu Mỹ Đình", km:[["skl",4],["wpt",6.8],["gbay",7.2],["smc",8.5]],
 zone:"Đường Hàm Nghi, khoảng 17,6 ha, gồm căn hộ The Arcadia (3 tòa A1, A2, A3) và thấp tầng The Botanica (364 căn). CĐT đã bán hết, chỉ còn mua lại",
 towers:TW([["A1","Tòa A1","The Arcadia, mặt đường Hàm Nghi","Tòa A1 thuộc The Arcadia, 1–4PN."],["A2","Tòa A2","The Arcadia, mặt đường Hàm Nghi","Tòa A2 thuộc The Arcadia, 1–4PN."],["A3","Tòa A3","39 tầng, cao nhất dự án","Tòa A3 cao 39 tầng, căn 1–4PN khoảng 51–137 m²; có một số căn duplex."]],ROWS.gard,"2PN+ góc nhìn công viên, khu biệt thự, tầng trung",F_D),
 so:"Trang tổng hợp ghi sở hữu lâu dài.", xd:[72,"Chuẩn Vinhomes, đã ở khoảng 9 năm: kiểm tra nội thất, chống thấm, thang máy.",[["Tuổi tòa nhà","khoảng 9 năm"]]],
 vitri:[65,"Đường Hàm Nghi, Mỹ Đình. Tới Hồ Gươm khoảng 12,4 km, 43 phút lái xe; ga metro Cầu Diễn 1,1 km (Google Maps).",[["Tới Hồ Gươm","khoảng 12,4 km, 43 phút"],["Ga metro Cầu Diễn","1,1 km, 3 phút"]]],
 center:{v:"Hồ Gươm khoảng 43 phút",s:"khoảng 12,4 km lái xe; giờ cao điểm lâu hơn"},
 infra:[["Metro","Ga Cầu Diễn, metro số 3",1.1,"run","đoạn trên cao chạy từ 8/2024, 3 phút lái xe"],M3,["Thể thao","Sân vận động Quốc gia Mỹ Đình",2.7,"run","8 phút lái xe"],["Văn phòng","Keangnam Landmark 72",4.2,"run","14 phút lái xe"]],
 ngoai:[86,"Metro số 3 đang chạy, ga Cầu Diễn cách 1,1 km. Sân vận động Mỹ Đình 2,7 km, Keangnam 4,2 km. Trong khu có Vinschool, phòng khám Vinmec, siêu thị. Trong khu không có hồ lớn; công viên có hồ gần nhất là An Hòa khoảng 28 ha, hồ khoảng 19 ha, về phía Phạm Hùng.",
  [["Ga metro Cầu Diễn","1,1 km, 3 phút, đang chạy"],["Sân Mỹ Đình","2,7 km, 8 phút"],["Vinschool, phòng khám Vinmec","trong khu"],["Keangnam","4,2 km, 14 phút"],["Công viên An Hòa","khoảng 28 ha, hồ khoảng 19 ha"]]],
 qh:[76,"Metro số 3 đã chạy tới Cầu Giấy; đoạn ngầm vào trung tâm mục tiêu cuối 2027, từng chậm nhiều lần."],
 noi:[80,"Bể bơi ngoài trời 50 m ở The Arcadia, bể bơi trẻ em, sân tennis, cầu lông, vườn dạo; mật độ xây dựng khoảng 30%."],
 cd:[84,"Cư dân ổn định khoảng 9 năm: gia đình trẻ, người làm ở Mỹ Đình, Cầu Giấy."], laptl:[82,"Khu Mỹ Đình đông dân, đủ dịch vụ, nhu cầu ở ổn định."],
 gia:[66,"Giá rao 12/2026 khoảng 75–98 triệu/m²; 2PN+ khoảng 75–82, thấp hơn Skylake cách 4 km khoảng 20%."], giaBig:"3PN khoảng 80–90 tr/m², gần ngang 2PN+.",
 tk:[78,"Khoảng 70 tin bán, 44 tin cho thuê căn hộ; 2PN+ và 3PN nhiều căn để chọn."],
 ...wh(["nhà đầu tư cho thuê, người trẻ mua căn đầu tiên.","người trẻ làm ở Mỹ Đình, Cầu Giấy."],"gia đình trẻ làm ở Mỹ Đình, Cầu Giấy.","gia đình có con, nhiều thế hệ, mua để ở lâu dài."),
 khan:[68,"Chỉ 3 tòa căn hộ, khoảng 70 tin rao bán."], nice2:"2PN+ góc nhìn công viên, khu biệt thự, tầng trung",
 tang:[62,"Nhìn 3–5 năm tới: hưởng metro số 3 khi thông vào trung tâm; giá đang thấp hơn Skylake.",[["Metro số 3 đoạn ngầm","mục tiêu cuối 2027"]]], giugia:[78,"3 tin cắt lỗ trong hơn 50 căn đọc được; giá 2PN+ khá đồng đều."],
 buy:[["ok","2PN+ 73–80 m² khoảng 5,8–6,5 tỷ (75–82 tr/m²): diện tích rộng, đơn giá thấp nhất nhóm Mỹ Đình; 9 tin cho thuê 14,5–16 triệu."],["ok","3PN 95–111 m² khoảng 7,8–10 tỷ: hợp gia đình đông người."],["warn","4PN khoảng 13–13,5 tỷ: tệp mua hẹp."],["warn","1PN: chỉ 1 tin rao, khó so giá."]],
 risk:["Tòa đã ở khoảng 9 năm: tính thêm tiền sửa nội thất.","2 tin 3PN đang cắt lỗ: dùng để trả giá."], pick:"2PN+ góc nhìn công viên hoặc khu biệt thự, tầng trung, giá dưới 80 tr/m²; gia đình đông người thì 3PN 95–100 m² quanh 8 tỷ.",
 src:[SB("Gardenia","vinhomes-gardenia"),SR("Gardenia","vinhomes-gardenia"),TV("Vinhomes Gardenia","vinhomes-gardenia-3177.html"),["VnEconomy – ra mắt Vinhomes Gardenia","https://vneconomy.vn/vingroup-ra-mat-do-thi-xanh-vinhomes-gardenia.htm"],S_M3],
 s:S([66,"Giá rao 75–98 tr/m², 2PN+ thấp nhất nhóm Mỹ Đình.",[["2PN+","5,8–6,5 tỷ"],["3PN","7,8–10 tỷ"]]],[68,"3 tòa căn hộ.",[["Tin rao bán","khoảng 70 tin"]]],[78,"Nhiều người mua để ở.",[["Tin cho thuê","khoảng 44 tin"]]],[62,"Hưởng metro số 3.",[["Ga Cầu Diễn","1,1 km, đang chạy"]]],[80,"2PN+ rộng 73–80 m².",[["2PN+","5,8–6,5 tỷ"]]],[88,"Đã bàn giao, sở hữu lâu dài.",[["Tình trạng","đã bàn giao từ 11/2017"]]],[42,"Tiền thuê thấp so với giá mua.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+ và 3PN để ở, đơn giá dưới 82 tr/m², vay ít.", text:"Đơn giá thấp nhất nhóm Vinhomes khu Mỹ Đình, căn rộng, gần ga metro đang chạy. Bù lại tòa đã khoảng 9 năm, trong khu không có hồ lớn.",
 fit:fit("Còn dư địa khi metro số 3 thông vào trung tâm.","Vừa phải: 2PN+ thuê 14,5–16 triệu.","Hợp gia đình: căn rộng, đơn giá mềm, có trường trong khu.","Giữ giá ổn, dễ bán lại."),
 pbuy:[["ok","2PN+ 73–80 m²."],["ok","3PN để ở."],["warn","1PN, 4PN: ít căn, khó so giá."]], prisk:["Tòa khoảng 9 năm tuổi.","Tiền thuê thấp so với giá mua."],
 sale:70, rentN:44, u:{"1PN":{p:[4.6,4.6],r:[10,12],k:"warn"},"2PN":{p:[4.5,6.5],r:[13,16],k:"ok"},"3PN":{p:[7.8,10],r:[19,21],k:"ok"}}});

/* ===== 7. SYMPHONY RIVERSIDE ===== */
const F_R = [["Kênh, hồ, khu biệt thự Riverside",90,"xanh, khó bị che"],["Nội khu, bể bơi",80,"yên tĩnh"],["Trục đường lớn",62,"thoáng nhưng ồn"],["Sát tòa đối diện",55,"ít riêng tư"]];
build({id:"symp", name:"Vinhomes Symphony", short:"Symphony", alias:["vinhomes symphony","symphony riverside","symphony long bien"], ho:"đã bàn giao 2020", hoShort:"bàn giao từ 9/2020", hoNote:"VTC News 23/9/2020 đưa tin bàn giao đúng tiến độ.",
 alt:"căn hộ Ocean Park 1 cách 8,5 km nếu cần tổng tiền thấp hơn", area:"căn hộ Vinhomes phía Đông và nội đô", km:[["op1c",8.5],["tch",9]],
 floors:{"Tầng thấp (dưới tầng 5)":[72,"gần sân vườn, ít thoáng hơn"],"Tầng trung (5–10)":[84,"nhìn cây xanh, kênh"],"Tầng cao (trên tầng 10)":[86,"nhìn xa ra khu biệt thự"]},
 zone:"Trong khu Vinhomes Riverside, khoảng 4,35 ha, 6 tòa thấp 10–15 tầng (S1, S2, S3, S5, S6A, S6B), khoảng 1.500 căn. CĐT đã bán hết, chỉ còn mua lại",
 towers:TW([["S1","Tòa S1","10 tầng, 207 căn, 4 thang","Tòa S1 cao 10 tầng, 207 căn, 4 thang máy."],["S2","Tòa S2","12 tầng, 209 căn, 4 thang","Tòa S2 cao 12 tầng, 209 căn, 4 thang máy."],["S3","Tòa S3","12 tầng, 150 căn, 4 thang","Tòa S3 cao 12 tầng, 150 căn, 4 thang máy: ít căn nhất."],["S5","Tòa S5","15 tầng, 232 căn, 6 thang","Tòa S5 cao 15 tầng, 232 căn, 6 thang máy."],["S6","Tòa S6A, S6B","15 tầng, 702 căn, 7 thang","Hai tòa S6A, S6B cao 15 tầng, tổng 702 căn, 7 thang máy: đông căn nhất."]],ROWS.symp,"2PN+ góc nhìn kênh, khu biệt thự",F_R),
 so:"Hỏi rõ thời hạn sở hữu, tình trạng sổ của căn.", xd:[78,"Tòa thấp 10–15 tầng, đã ở khoảng 6 năm, ít chờ thang máy hơn các tòa 30–40 tầng.",[["Tuổi tòa nhà","khoảng 6 năm"]]],
 vitri:[70,"Trong Vinhomes Riverside, Phúc Lợi, Long Biên. Tới Hồ Gươm khoảng 12,4 km, 28 phút lái xe; Vincom Plaza Long Biên 600 m (Google Maps).",[["Tới Hồ Gươm","khoảng 12,4 km, 28 phút"],["Vincom Plaza Long Biên","600 m, 2 phút"]]],
 center:{v:"Hồ Gươm khoảng 28 phút",s:"khoảng 12,4 km lái xe; giờ cao điểm lâu hơn"},
 infra:[["Thương mại","Vincom Plaza Long Biên",0.6,"run","2 phút lái xe"],["Thương mại","Aeon Mall Long Biên",4,"run","11 phút lái xe"],["Y tế","Bệnh viện Đa khoa Tâm Anh Hà Nội",7.1,"run","18 phút lái xe"],["Sân bay","Sân bay Nội Bài",27.2,"run","45 phút lái xe"],["Cầu","Cầu Trần Hưng Đạo (Hoàn Kiếm – Long Biên)",null,"build:2027","đang thi công"],["Cầu","Cầu Tứ Liên (Tây Hồ – Đông Anh)",null,"build:2027","khoảng 27% giá trị hợp đồng (12/2026), dự kiến thông xe quý II–IV/2027"]],
 ngoai:[88,"Dùng chung cảnh quan Vinhomes Riverside: hồ điều hòa khoảng 12,4 ha, kênh đào dài khoảng 18,6 km, hơn 70 ha cây xanh (hồ, kênh cảnh quan, chưa thấy nguồn nào ghi được tắm). Vincom Plaza Long Biên 600 m, Aeon Mall Long Biên 4 km, Bệnh viện Tâm Anh 7,1 km, sân bay Nội Bài 27,2 km.",
  [["Hồ điều hòa Riverside","khoảng 12,4 ha"],["Kênh đào","khoảng 18,6 km"],["Cây xanh toàn khu","hơn 70 ha"],["Vincom Plaza Long Biên","600 m"],["Aeon Mall Long Biên","4 km, 11 phút"],["Bệnh viện Tâm Anh","7,1 km, 18 phút"]]],
 qh:[76,"Cầu Trần Hưng Đạo và cầu Tứ Liên đang xây, dự kiến 2027: đường sang nội đô ngắn hơn."],
 noi:[82,"Bể bơi ngoài trời và trong nhà, công viên khủng long, sân chơi; đi dạo chung khu biệt thự Riverside."],
 cd:[84,"Cư dân: gia đình trẻ, người làm ở Long Biên, thích khu thấp tầng yên tĩnh."], laptl:[80,"Khu Riverside đã ổn định, ít căn hộ cùng loại quanh đây."],
 gia:[60,"Giá rao 12/2026 khoảng 82–113 triệu/m², cao hơn căn hộ Ocean Park 1 cách 8,5 km vì ở trong khu biệt thự, tòa thấp."], giaBig:"3PN khoảng 88–113 tr/m², chênh nhiều giữa các căn.",
 tk:[70,"Chỉ khoảng 30 tin bán, 50 tin cho thuê: ít căn nên ít giao dịch để so giá."],
 ...wh(["nhà đầu tư cho người làm ở Long Biên, khu công nghiệp phía Đông thuê.","người trẻ làm ở Long Biên."],"gia đình trẻ thích khu thấp tầng, nhiều cây xanh.","gia đình tài chính tốt muốn sống trong khu Riverside."),
 khan:[76,"6 tòa thấp trong khu biệt thự, khoảng 1.500 căn, chỉ khoảng 30 tin rao bán."], nice2:"2PN+ góc nhìn kênh, khu biệt thự",
 tang:[64,"Nhìn 3–5 năm tới: hưởng cầu Trần Hưng Đạo, cầu Tứ Liên dự kiến 2027.",[["Cầu Trần Hưng Đạo","dự kiến 2027"],["Cầu Tứ Liên","dự kiến 2027"]]], giugia:[78,"Ít căn rao bán, môi trường sống tốt nên giữ giá; 1 tin cắt lỗ trong 16 căn đọc được."],
 buy:[["ok","2PN+ 64–77 m² khoảng 5,25–7,28 tỷ (82–94 tr/m²): 10 tin cho thuê 12–14 triệu."],["warn","3PN khoảng 8,3–10,5 tỷ: giá chênh nhiều, chỉ mua khi gần mức thấp."],["warn","2PN 1 WC, 1PN: chỉ vài tin rao, khó so giá."],["warn","4PN khoảng 14,5 tỷ: chỉ 2 tin."]],
 risk:["Rất ít tin rao để so giá: xem thêm giá các căn giao dịch gần đây.","Đi nội đô phải qua cầu, dễ tắc giờ cao điểm."], pick:"2PN+ góc nhìn kênh hoặc khu biệt thự, giá dưới 88 tr/m².",
 src:[SB("Symphony","vinhomes-symphony-riverside"),SR("Symphony","vinhomes-symphony-riverside"),TV("Vinhomes Symphony","vinhomes-symphony-riverside-229.html"),["VTC News – bàn giao Vinhomes Symphony (23/09/2020)","https://vtcnews.vn/vinhomes-ban-giao-than-toc-khu-can-ho-cao-cap-dau-tien-tai-long-bien-ar570719.html"]],
 s:S([60,"Giá rao 82–113 tr/m².",[["2PN+","5,25–7,28 tỷ"]]],[76,"6 tòa thấp trong khu biệt thự.",[["Tin rao bán","khoảng 30 tin"]]],[70,"Ít căn, ít giao dịch.",[["Tin cho thuê","khoảng 50 tin"]]],[64,"Hưởng hai cầu mới dự kiến 2027.",[["Cầu Trần Hưng Đạo","dự kiến 2027"]]],[74,"2PN+ dễ dùng nhất.",[["2PN+","64–77 m²"]]],[84,"Đã bàn giao; xem sổ từng căn.",[["Tình trạng","đã bàn giao 2020"]]],[42,"Tiền thuê thấp so với giá mua.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+ để ở, giá dưới 88 tr/m², vay ít.", text:"Tòa thấp trong khu biệt thự Riverside, nhiều cây xanh, kênh hồ, ít căn rao bán. Bù lại ít giao dịch để so giá và phải qua cầu vào nội đô.",
 fit:fit("Có thêm lực đỡ khi hai cầu mới thông xe.","Vừa phải: 2PN+ thuê 12–14 triệu.","Hợp gia đình thích yên tĩnh, nhiều cây xanh.","Giữ giá tốt vì ít nguồn cung."),
 pbuy:[["ok","2PN+ góc."],["warn","3PN: giá chênh nhiều."]], prisk:["Ít tin rao để so giá.","Đi nội đô phải qua cầu."],
 sale:30, rentN:50, u:{"1PN":{p:[3.6,4],r:[8.5,10],k:"warn"},"2PN":{p:[5.25,7.28],r:[11,14],k:"ok"},"3PN":{p:[8.3,10.5],r:[19,22],k:"warn"}}});

/* ========== THẤP TẦNG: GARDENIA (The Botanica), GREEN BAY – phiếu ẩn, mở từ ô chọn của dự án mẹ ========== */
function lowPr(c, pp, X){
 const pay = clone(PR.op1.pay);
 pay.src = `Tin rao ${c.name} trên Batdongsan 24/12/2026 (giá rao)`;
 pay.foot = "Giá là giá rao (Batdongsan 24/12/2026), chưa phải giá giao dịch. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân, sau đó thả nổi.";
 return lo(Object.assign({
  updated:"24/12/2026", handed:true, handover:"đã bàn giao", handoverShort:"hỏi tình trạng sổ từng căn", handoverNote:"Căn đã xây xong, mua lại từ chủ nhà.", priceLbl:"tin rao Batdongsan 24/12/2026", resale:PR.op1.resale, buyWord:"Mua lại", pay, fin:clone(PR.op1.fin),
  nearbyArea:X.lowArea, facesNote:"Mặt nhà theo tin rao; xem thực tế căn.",
  phap:[82,"Khu đã bàn giao nhiều năm. Mua lại từ chủ nhà: xem sổ, tình trạng thế chấp, giấy phép sửa chữa.",[["Hình thức","mua lại từ chủ nhà"],["Sổ","xem từng căn"]]], gate:"Pháp lý: xem sổ, tình trạng thế chấp trước khi đặt cọc", phapBadge:"Pháp lý: khu đã bàn giao, xem sổ từng căn",
  xd:[72,"Nhiều căn chủ đã tự hoàn thiện, cải tạo: xem chống thấm, thang máy, giấy phép sửa chữa."],
  vitri:pp.vitri, center:pp.center, infra:pp.infra, ngoai:pp.ngoai, qh:pp.qh, noi:pp.noi, cd:pp.cd, lapnay:pp.lapnay, laptl:pp.laptl, cdt:pp.cdt,
  who:{small:"Người mua lại: chủ doanh nghiệp, người mua để mở văn phòng, cửa hàng.",mid:"Người mua lại: gia đình tài chính mạnh.",big:"Người mua lại biệt thự: gia đình tài chính rất mạnh. Tệp rất hẹp."},
  whoLive:{small:"Người mua lại: gia đình nhiều thế hệ, tài chính mạnh.",mid:"Người mua lại: gia đình tài chính mạnh.",big:"Người mua lại biệt thự: gia đình tài chính rất mạnh. Tệp rất hẹp."},
  vonNote:"Mua lại thì tự vay ngân hàng, thường tới khoảng 70%.", bigHold:[2,"Ít căn cùng loại nên ít bị cạnh tranh giá."], rr:[72,"Rủi ro chính: tổng tiền lớn, ít giao dịch để đối chiếu giá."],
  tang:[64,"Đất trong khu nội đô đã kín nên giữ giá; tổng tiền lớn nên tăng chậm."], giugia:[76,"Nội đô gần như không còn khu thấp tầng mới cùng chuẩn: giữ giá tốt, nhưng bán lâu."],
  risk:["Yêu cầu xem sổ, tình trạng thế chấp.",{cash:"Trả thẳng: so ít nhất 3 tin cùng loại, cùng mặt đường trước khi trả giá.",loan:"Khoản vay rất lớn: thử tính với lãi thả nổi 13–16%/năm trước khi cọc."},"Giá rao chênh nhau hàng chục tỷ giữa các căn cùng diện tích: thuê người định giá độc lập."]
 }, c.pr));
}
function low(c, X){
 X = X||HN;
 const par = get(c.par), pp = PR[c.par]; if(!par||!pp) return;
 PR[c.id] = lowPr(c, pp, X);
 P.push({id:c.id, parent:c.par, hide:true, name:c.name, tag:par.tag, place:par.place, conf:"Thấp", alias:c.alias, s:c.s, q15:clone(par.q15||{}), big:c.big, text:c.text,
  fit:fit("Giữ giá tốt nhưng tăng chậm, bán lâu.",c.thue,"Hợp gia đình nhiều thế hệ, tài chính rất mạnh.","Hợp nếu dùng vốn tự có."),
  buy:c.pr.buy, risk:["Tổng tiền rất lớn, ít người mua lại.","Giá rao chênh nhau nhiều."], comp:c.comp, src:c.pr.src, u:c.u});
 par.subs = [["lo",c.id]];
 for(const k of ["cl","views","infra","adj"]) if(DEEP[k]&&DEEP[k][c.par]) DEEP[k][c.id] = DEEP[k][c.par];
 const ct = DEEP.city&&DEEP.city[X.city]; if(ct&&!ct.includes(c.id)) ct.push(c.id);
}
window.DXT_ND = {mk,build,low,lowPr,T,SB,SR,TV,FL,S,LAI,wh};
const NL = {
 gbayl:{n:"Thấp tầng Vinhomes Green Bay",at:"Mễ Trì, Nam Từ Liêm",st:"Đã bàn giao",m:[458,614],p2:null,tip:"Có hồ 8 ha trong khu, đơn giá cao hơn."},
 gardl:{n:"Thấp tầng Vinhomes Gardenia",at:"Hàm Nghi, Nam Từ Liêm",st:"Đã bàn giao",m:[378,584],p2:null,tip:"Nhiều liền kề để chọn, gần metro."},
 smcl:{n:"Thấp tầng Vinhomes Smart City",at:"Tây Mỗ, Nam Từ Liêm",st:"Đã bàn giao",m:[172,229],p2:null,tip:"Xa hơn, tổng tiền thấp hơn nhiều."}};
const slo = (gia,tk,sp) => ({gia,khan:[86,"Nội đô gần như không còn đất cho khu thấp tầng cùng chuẩn.",[["Nguồn cung","chỉ còn mua lại"]]],tk,tang:[64,"Giữ giá, tăng chậm.",[["Tình trạng khu","đã hoàn chỉnh"]]],sp,phap:[82,"Đã bàn giao, xem sổ từng căn.",[["Hình thức","mua lại"]]],dong:[24,"Tiền thuê rất thấp so với giá mua.",[LAI]]});
low({id:"gardl", par:"gard", name:"Thấp tầng Vinhomes Gardenia (The Botanica)", alias:["the botanica","botanica","lien ke gardenia","biet thu gardenia","shophouse gardenia","thap tang gardenia"], thue:"Liền kề mặt Hàm Nghi có khách thuê kinh doanh, nhưng tiền thuê rất thấp so với giá mua.",
 pr:{short:"Gardenia thấp tầng", altTxt:"thấp tầng Smart City nếu cần tổng tiền thấp hơn", nearby:[{km:7.2,...NL.gbayl},{km:8.5,...NL.smcl}],
  nbRead:"Đơn giá rao Gardenia khoảng 378–584 tr/m² đất, chưa gồm vài căn mặt đường Hàm Nghi cao hơn.",
  zone:"The Botanica gồm 364 căn thấp tầng: liền kề, shophouse, song lập, biệt thự. CĐT đã bán hết, chỉ còn mua lại", pm:[378,584], pmCmp:[378,584], pmNote:"đơn giá rao thấp tầng Gardenia khoảng 378–584 triệu/m² đất (Batdongsan 24/12/2026)", pmTxt:"khoảng 378–584 tr/m² đất",
  giaMets:[["Liền kề 90–112 m² (rao)","khoảng 34–54 tỷ"],["Biệt thự 280–312 m² (rao)","khoảng 140–165 tỷ"]],
  towers:{
   LK:{name:"Liền kề, shophouse",alias:["lien ke gardenia"],lo:true,per:0,short:"đất 90–112 m², xây 5 tầng",info:"Liền kề đất phổ biến 90–112 m², xây 5 tầng, mặt tiền 6–7 m; căn mặt đường Hàm Nghi giá cao hơn hẳn căn trong ngõ khu.",nice2:"căn 93 m² đường nội khu rộng, có thang máy",
    units:{"Liền kề":U([90,112],[34,54],"warn","15 tin 34–54 tỷ (378–483 tr/m² đất); căn 86–90 m² từ 34 tỷ, mặt Hàm Nghi 52–57 tỷ. 9 tin cho thuê 45–55 triệu.",{r:[45,55],rn:9})},
    faces:[["Mặt đường Hàm Nghi",84,"kinh doanh tốt nhất, ồn hơn"],["Công viên, vườn hoa",88,"đẹp, yên tĩnh"],["Đường nội khu",74,"yên tĩnh, giá mềm hơn"]]},
   BT:{name:"Biệt thự",alias:["biet thu gardenia"],lo:true,per:0,short:"đất 280–350 m²",info:"Biệt thự đơn lập đất khoảng 280–350 m², xây 4 tầng, đa phần chủ đã hoàn thiện.",nice2:"căn 283 m² nhìn vườn hoa, đường đôi",
    units:{"Đơn lập":U([280,312],[140,165],"warn","15 tin 140–165 tỷ (440–584 tr/m² đất); có tin 80 tỷ cho 312 m², thấp bất thường, phải kiểm tra kỹ sổ. Chưa có tin cho thuê.")},
    faces:[["Công viên, vườn hoa",88,"đẹp, giữ giá"],["Đường nội khu",76,"yên tĩnh"]]}},
  gia:[40,"Liền kề rao khoảng 34–54 tỷ, biệt thự khoảng 140–165 tỷ: tổng tiền rất lớn."], giaBig:"", tk:[46,"Khoảng 35 tin rao bán; liền kề dễ bán hơn biệt thự."], khanTxt:[86,"364 căn trong khu Mỹ Đình đã kín, không có thêm nguồn mới."], nice2:"liền kề 93 m² đường nội khu rộng, có thang máy",
  buy:[["warn","Liền kề 86–96 m² khoảng 34–43 tỷ: mức rao phổ biến, trả giá từ căn 34 tỷ."],["warn","Biệt thự 280 m² từ 140 tỷ: tệp mua rất hẹp."]], pick:"Liền kề 86–96 m² đường nội khu rộng, giá quanh 34–43 tỷ, sổ rõ.",
  src:[["Batdongsan – biệt thự, liền kề Vinhomes Gardenia (xem 24/12/2026)",BDS("ban-nha-biet-thu-lien-ke-vinhomes-gardenia")],["Batdongsan – cho thuê Vinhomes Gardenia",BDS("nha-dat-cho-thue-vinhomes-gardenia")],TV("Vinhomes Gardenia","vinhomes-gardenia-3177.html")]},
 s:slo([40,"Liền kề rao 34–54 tỷ, biệt thự 140–165 tỷ.",[["Liền kề","378–483 tr/m² đất"]]],[46,"Ít người đủ tiền mua.",[["Tin rao bán","khoảng 35 tin"]]],[56,"Liền kề dễ bán hơn biệt thự.",[["Liền kề","90–112 m²"]]]),
 big:"CÂN NHẮC, chọn đúng căn: liền kề quanh 34–43 tỷ, vốn tự có mạnh.", text:"Thấp tầng nội khu Mỹ Đình, gần metro, không có nguồn mới. Tổng tiền rất lớn, giá rao chênh nhau nhiều.",
 comp:[["Thấp tầng Vinhomes Green Bay","Thấp tầng","458–614 tr/m² đất","cao","Có hồ 8 ha, đơn giá cao hơn.","Mễ Trì, Hà Nội"],["Thấp tầng Vinhomes Smart City","Liền kề","172–229 tr/m² đất","thap","Xa hơn, tổng tiền thấp hơn.","Tây Mỗ, Hà Nội"]],
 u:{sale:35,rentN:9,units:{"Liền kề":{p:[34,54],r:[45,55],k:"warn"},"Đơn lập":{p:[140,165],k:"warn"}}}});
low({id:"gbayl", par:"gbay", name:"Thấp tầng Vinhomes Green Bay", alias:["biet thu green bay","lien ke green bay","hoang lan green bay","moc lan green bay","thach thao green bay","thap tang green bay"], thue:"Chưa phù hợp: chưa có dữ liệu giá thuê thật để tính.",
 pr:{short:"Green Bay thấp tầng", altTxt:"thấp tầng Gardenia hoặc Smart City nếu cần tổng tiền thấp hơn", nearby:[{km:7.2,...NL.gardl},{km:7.2,...NL.smcl}],
  nbRead:"Đơn giá rao Green Bay khoảng 458–614 tr/m² đất, cao nhất nhóm thấp tầng Vinhomes phía Tây.",
  zone:"Khoảng 390–398 căn thấp tầng, 3 phân khu Hoàng Lan, Mộc Lan, Thạch Thảo quanh hồ 8 ha: 266 biệt thự song lập, đơn lập, 80 liền kề, 44 shophouse mặt Lương Thế Vinh. CĐT đã bán hết, chỉ còn mua lại", pm:[458,614], pmCmp:[458,614], pmNote:"đơn giá rao thấp tầng Green Bay khoảng 458–614 triệu/m² đất (Batdongsan 24/12/2026)", pmTxt:"khoảng 458–614 tr/m² đất",
  giaMets:[["Song lập 145–165 m² (rao)","khoảng 75–90 tỷ"],["Đơn lập từ 197 m² (rao)","khoảng 90–300 tỷ"],["Liền kề 100–120 m² (rao)","khoảng 46–55 tỷ"]],
  towers:{
   BT:{name:"Biệt thự",alias:["biet thu green bay"],lo:true,per:0,short:"266 căn, đất 150–490 m²",info:"266 biệt thự song lập, đơn lập, đất 150–490 m², thiết kế 3 tầng nổi, 1 hầm; nhiều căn chủ đã xây thêm. Nằm trong 3 phân khu Hoàng Lan, Mộc Lan, Thạch Thảo.",nice2:"song lập 150 m² gần hồ",
    units:{"Song lập":U([145,150],[75,90],"warn","14 tin 75–90 tỷ (467–614 tr/m² đất); căn 165 m² có tin 70–75 tỷ. Chưa có tin cho thuê."),"Đơn lập":U([197,603],[90,300],"warn","4 tin: 197 m² 90 tỷ, 306 m² 200 tỷ, hai căn khoảng 600 m² 300–309 tỷ. Ít tin, giá chỉ để tham khảo. Chưa có tin cho thuê.")},
    faces:[["Hồ điều hòa",92,"đẹp nhất khu, giá cao nhất"],["Công viên, vườn",86,"xanh, yên tĩnh"],["Đường nội khu",74,"giá mềm hơn"]]},
   LK:{name:"Liền kề, shophouse",alias:["lien ke green bay"],lo:true,per:0,short:"124 căn, đất 94–200 m²",info:"80 liền kề đất 94–112 m², mặt tiền 5,5 m và 44 shophouse đất 95–200 m² mặt đường Lương Thế Vinh.",nice2:"liền kề khoảng 100 m² đường nội khu",
    units:{"Liền kề":U([100,120],[46,55],"warn","2 tin rõ giá: 100 m² 46 tỷ, 120 m² 55 tỷ. Bỏ tin 22 tỷ vì thấp bất thường. Ít tin, giá chỉ để tham khảo. Chưa có tin cho thuê."),"Shophouse":U([143.5,143.5],[81.8,81.8],"warn","1 tin lô góc 143,5 m² mặt Lương Thế Vinh 81,8 tỷ. Ít tin, giá chỉ để tham khảo. Chưa có tin cho thuê.")},
    faces:[["Mặt đường Lương Thế Vinh",84,"kinh doanh tốt nhất, ồn hơn"],["Đường nội khu",76,"yên tĩnh"]]}},
  gia:[36,"Song lập rao khoảng 75–90 tỷ, đơn lập từ 90 tỷ: cao nhất nhóm thấp tầng Vinhomes phía Tây."], giaBig:"", tk:[40,"Khoảng 28 tin rao bán, người đủ tiền mua rất ít."], khanTxt:[88,"Khu biệt thự có hồ 8 ha trong nội đô, không có thêm nguồn mới."], nice2:"song lập 150 m² gần hồ",
  buy:[["warn","Song lập 150–165 m² khoảng 70–75 tỷ: mức rao thấp nhất hiện có, xem kỹ sổ và hoàn thiện."],["warn","Đơn lập từ 90 tỷ: tệp mua rất hẹp, ít tin để so giá."]], pick:"Song lập 150–165 m² gần hồ, giá quanh 70–80 tỷ, sổ rõ.",
  src:[["Batdongsan – biệt thự, liền kề Vinhomes Green Bay (xem 24/12/2026)",BDS("ban-nha-biet-thu-lien-ke-vinhomes-green-bay-me-tri")],["Batdongsan – cho thuê Vinhomes Green Bay",BDS("nha-dat-cho-thue-vinhomes-green-bay-me-tri")],["CafeLand – khu phức hợp Vinhomes Green Bay","https://cafeland.vn/du-an/khu-phuc-hop-vinhomes-green-bay-1443.html"]]},
 s:slo([36,"Song lập rao 75–90 tỷ.",[["Song lập","467–614 tr/m² đất"]]],[40,"Rất ít người đủ tiền mua.",[["Tin rao bán","khoảng 28 tin"]]],[52,"Song lập nhiều tin nhất.",[["Song lập","145–165 m²"]]]),
 big:"CÂN NHẮC, chọn đúng căn: song lập quanh 70–80 tỷ, vốn tự có rất mạnh.", text:"Khu biệt thự có hồ 8 ha hiếm hoi trong nội đô phía Tây. Tổng tiền rất lớn, ít giao dịch để so giá.",
 comp:[["Thấp tầng Vinhomes Gardenia","Thấp tầng","378–584 tr/m² đất","thap","Gần metro, nhiều liền kề hơn.","Hàm Nghi, Hà Nội"],["Thấp tầng Vinhomes Smart City","Liền kề","172–229 tr/m² đất","thap","Xa hơn, tổng tiền thấp hơn.","Tây Mỗ, Hà Nội"]],
 u:{sale:28,rentN:0,units:{"Song lập":{p:[75,90],k:"warn"},"Đơn lập":{p:[90,300],k:"warn"},"Liền kề":{p:[46,55],k:"warn"}}}});

/* công viên cạnh Skylake nay tên An Hòa, không phải Công viên Cầu Giấy (đường Thành Thái) */
if(DEEP.views&&DEEP.views.skl&&Array.isArray(DEEP.views.skl)) DEEP.views.skl = DEEP.views.skl.map(v=>/Cầu Giấy/.test(v[0])?["Hồ, công viên An Hòa",v[1],"mặt nước và cây xanh sát dự án"]:v);
for(const id of ["tch","metro","skl","wpt","gbay","gard","symp"]) if(DEEP.infra&&PR[id]) DEEP.infra[id] = PR[id].infra;
for(const id of ["gardl","gbayl"]) if(DEEP.infra&&PR[id]) DEEP.infra[id] = PR[id].infra;
})();
