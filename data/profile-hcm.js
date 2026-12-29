/* Hồ sơ riêng các dự án Vinhomes, Masterise ở TP.HCM và Green City (Hậu Nghĩa), cập nhật 24/12/2026. Nạp sau profile-noido.js, trước cpsh-ref.js.
   Phiếu: vgp Vinhomes Grand Park (6 phân khu căn hộ), vgpl phiếu ẩn thấp tầng, mcp Masteri Centre Point, lbv Lumière Boulevard (cùng khu);
   tgc The Global City (thấp tầng SOHO, SOLA) và 5 dự án căn hộ trong khu: mpp Park Place, lmt Lumière Midtown, mgv Grand View, mcc Cosmo Central, ct2 CT2;
   lrs Lumière Riverside, mtd Masteri Thảo Điền, vcp Central Park, vgr Golden River, vgc Green City (thấp tầng).
   - Giá bán, giá thuê: tin rao Batdongsan xem 24/12/2026, bỏ tin trùng, lấy khoảng giữa (bỏ 15% tin rẻ nhất, 15% tin đắt nhất).
   - Mỗi dòng ROWS: [diện tích], [giá tỷ], [tr/m²], số tin bán, số tin cắt lỗ, [thuê triệu/tháng], số tin thuê.
   - Số tòa, số tầng, bàn giao: thuviennhadat.vn, cafeland.vn, masterisehomes.com, vietnamnet.vn, vnexpress.net và trang môi giới. Nguồn lệch nhau thì ghi cả hai.
   - Quãng đường, thời gian lái xe: Google Maps 24/12/2026 (chợ Bến Thành: 08/12/2026). Đoạn nào đo lỗi thì bỏ, không ghi.
   - Không tự ước giá thuê: dòng không có tin cho thuê thì để trống. Giá là giá rao, không phải giá giao dịch. */
(function(){
const D = window.DXT_DATA, DEEP = window.DXT_DEEP, PR = window.DXT_PROFILE, V3 = window.DXT_VIN3, ND = window.DXT_ND;
if(!D||!D.projects||!DEEP||!PR||!PR.lop||!V3||!ND) return;
const P = D.projects, get = id => P.find(p=>p.id===id), clone = o => JSON.parse(JSON.stringify(o)), {fit,U,BDS} = V3, {mk,T,SB,SR,TV,S,LAI,wh} = ND;

const ROWS = {
 RB:{"Studio":[[30,30],[1.45,1.46],[48,50],4,0,null,0],"1BR+":[[44,47],[1.92,2.15],[41,46],8,0,[6.5,6.5],4],"2BR":[[55,59],[2.3,2.35],[38,43],7,0,[6,8],7],"2BR+":[[64,69],[2.68,3],[39,43],7,0,[8.5,9],4],"3BR":[[75,82],[3.15,3.35],[40,44],8,0,[11,12],2]},
 OR:{"Studio":[[28,32],[1.5,2.5],[47,89],3,0,[4.5,6.5],3],"1BR+":[[47,47],[2.1,2.3],[47,49],4,0,[7,7.5],2],"2BR":[[54,59],[2.5,2.93],[42,53],9,1,[6,7],5],"2BR+":[[69,70],[3.05,3.3],[44,48],6,0,[9,10],5],"3BR":[[81,89],[3.35,4.05],[41,48],10,0,[8.5,9],2]},
 BV:{"Studio":[[33,34],[2.05,2.1],[60,64],2,0,[7.5,9],4],"1BR+":[[53,54],[2.9,3.5],[54,65],7,0,[11,13],3],"2BR+":[[73,80],[4.3,4.61],[56,63],10,0,[12,15],4],"3BR":[[92,101],[7,8.3],[72,83],9,0,[15,28],2]},
 BS:{"Studio":[[30,33],[1.65,1.68],[51,59],4,0,[6.5,6.5],1],"1BR+":[[37,47],[1.9,2.4],[49,53],7,1,[8,9.5],5],"2BR":[[59,61],[2.6,2.8],[43,50],5,0,[6,10],5],"2BR+":[[67.5,70],[3.26,4.15],[47,60],12,3,[11.5,12],3],"3BR":[[75,83],[4,4.3],[49,55],6,1,[14.5,18],2]},
 GH:{"Studio":[[31,35],[1.75,2.2],[50,70],2,0,null,0],"1BR+":[[43,47],[2.45,3],[52,70],6,0,[8.5,8.5],1],"2BR":[[54,59],[3.2,3.95],[54,69],13,2,[10,16],8],"2BR+":[[67,70],[3.79,3.9],[54,56],6,0,[10,12],5],"3BR":[[81,81],[3.8,4.3],[51,52],4,1,[9,15],2]},
 OP:{"Studio":[[32.5,34],[2.26,2.26],[70,70],4,0,[7.5,10],2],"1BR+":[[54,54],[3.39,3.44],[63,63],4,0,[8.5,12],6],"2BR+":[[79,80],[5.08,6.3],[65,79],8,0,[14,18],7],"3BR":[[101,110.5],[8.1,9],[78,89],8,0,[27,30],6]},
 mcp:{"1BR+":[[51,51],[3.15,3.35],[61,65],2,0,[8,11],2],"2BR":[[50,54],[2.9,4],[54,80],3,0,[11,13],2],"2BR+":[[70,74],[3.95,5],[54,69],24,2,[9.5,14],14],"3BR":[[95,99],[6.8,7.8],[69,84],20,0,[20,25],7]},
 lbv:{"1BR+":[[49,54],[3.15,5.06],[55,102],8,1,[8.5,10],4],"2BR":[[54,54],[2.95,3],[55,56],4,0,[10.5,12],3],"2BR+":[[70,74],[3.85,4.7],[53,64],17,0,[12.5,14.5],10],"3BR":[[96,98],[5.7,6.5],[61,66],9,0,[23,23],1]},
 lrs:{"1BR+":[[48,51],[8.3,9.3],[163,192],7,1,[24,32],8],"2BR+":[[69,76],[10,12.5],[138,174],24,1,[30,40],11],"3BR":[[93,97],[15.5,17.6],[163,180],14,0,[43,55],8]},
 mtd:{"1BR+":[[52,54],[5.6,6],[109,110],4,0,[15,17],2],"2BR+":[[67,75],[6.6,8],[92,114],30,5,[20,25],14],"3BR":[[95,100],[9,10.5],[94,105],14,1,[30,50],8]},
 vcp:{"1BR+":[[48,54],[4.85,6.35],[102,119],10,0,[17,20],7],"2BR+":[[77,88],[8,10],[98,129],20,0,[19,25],15],"3BR":[[108,122],[11.9,15.5],[103,138],21,0,[28,45],18],"4BR":[[142,168],[18,23.5],[119,157],11,0,[58,85],7]},
 L81:{"2BR+":[[78,78],[13.9,13.9],[178,178],1,0,null,0],"3BR":[[100,126],[15.5,17.5],[139,155],2,0,null,0],"4BR":[[150,150],[27,27],[180,180],1,0,null,0]},
 vgr:{"1BR+":[[50,53],[8.3,10.8],[160,204],11,0,[22,29],6],"2BR+":[[68,80],[11.7,17],[164,223],26,0,[23,28],14],"3BR":[[101,118.5],[20,28.5],[189,236],13,0,[35,70],16]},
 mpp:{"1BR+":[[54,55],[6.14,6.63],[112,123],4,0,null,0],"2BR+":[[74,80],[7.95,10.3],[103,131],21,0,null,0],"3BR":[[96,99],[10.9,12.73],[111,133],7,1,null,0],"4BR":[[125,125],[15.68,15.68],[125,125],1,1,null,0]},
 lmt:{"1BR+":[[48,49],[7.3,8.27],[152,172],3,0,null,0],"2BR+":[[65.5,76.4],[9.39,11.56],[132,156],14,1,null,0],"3BR":[[90,90],[13.42,13.5],[149,150],2,0,null,0],"4BR":[[138,138],[18.8,19],[136,137],4,3,null,0]},
 mgv:{"1BR+":[[57,58],[5.44,7.3],[95,122],9,1,[14,16],6],"2BR+":[[80,82],[8.83,10],[110,125],9,1,[18,22],4],"3BR":[[113.5,113.5],[12.4,15.77],[109,139],5,2,[28,35],4],"4BR":[[137,141],[17,20],[124,142],3,1,[35,50],3]},
 mcc:{"1BR+":[[47,56],[5.61,6.68],[116,127],8,1,null,0],"2BR+":[[73,82],[8,9.83],[106,124],15,2,null,0],"3BR":[[94,99],[11.23,11.96],[114,128],8,0,null,0],"4BR":[[119,147],[15.57,16.8],[114,131],3,0,null,0]},
 ct2:{"Studio":[[28.5,30],[2.5,2.83],[87,99],12,0,null,0],"1BR+":[[43,45],[3.9,4.1],[82,91],5,0,null,0],"2BR":[[60,60],[6,6.29],[100,105],2,0,null,0],"2BR+":[[71,71],[5.73,6.45],[81,91],6,0,null,0],"3BR":[[86,86],[8.02,8.5],[93,99],5,0,null,0],"4BR":[[106,106],[8.6,8.63],[81,84],4,0,null,0]}
};

/* giá so sánh giữa các dự án; c = đơn giá phổ biến khi khoảng giá quá rộng */
const NB = {
 vgp:{n:"Vinhomes Grand Park",at:"Long Bình, Thủ Đức",st:"Đã bàn giao từ 2020",m:[38,89],c:52,p2:[2.3,6.3],r2:[6,18],tip:"Nhiều phân khu, tổng tiền thấp nhất nhóm."},
 mcp:{n:"Masteri Centre Point",at:"Trong Grand Park, Thủ Đức",st:"Đã bàn giao, có sổ",m:[54,84],p2:[2.9,5],r2:[9.5,14],tip:"Masterise, cùng khu Grand Park."},
 lbv:{n:"Lumière Boulevard",at:"Trong Grand Park, Thủ Đức",st:"Đã bàn giao, có sổ",m:[53,66],p2:[2.95,4.7],r2:[10.5,14.5],tip:"Dòng Lumière, cùng khu Grand Park."},
 lrs:{n:"Lumière Riverside",at:"An Phú, Thủ Đức",st:"Đã bàn giao, có sổ",m:[138,192],p2:[10,12.5],r2:[30,40],tip:"Hạng sang, cạnh ga An Phú."},
 mtd:{n:"Masteri Thảo Điền",at:"Thảo Điền, Thủ Đức",st:"Đã bàn giao, có sổ",m:[92,114],p2:[6.6,8],r2:[20,25],tip:"Cạnh ga metro, đã ở khoảng 10 năm."},
 vcp:{n:"Vinhomes Central Park",at:"Bình Thạnh",st:"Đã bàn giao",m:[98,157],c:115,p2:[8,10],r2:[19,25],tip:"Khu lớn ven sông, có công viên 14 ha."},
 vgr:{n:"Vinhomes Golden River",at:"Quận 1",st:"Đã bàn giao",m:[160,236],p2:[11.7,17],r2:[23,28],tip:"Quận 1 ven sông, đắt nhất nhóm."},
 mpp:{n:"Masteri Park Place",at:"Trong The Global City",st:"Chưa bàn giao, dự kiến quý I/2028",m:[103,133],p2:[7.95,10.3],tip:"4 tòa cạnh kênh nhạc nước."},
 lmt:{n:"Lumière Midtown",at:"Trong The Global City",st:"Chưa bàn giao, dự kiến 10/2027",m:[132,172],p2:[9.39,11.56],tip:"Dòng cao nhất khu."},
 mgv:{n:"Masteri Grand View",at:"Trong The Global City",st:"Đang bàn giao từ 12/2026",m:[95,142],p2:[8.83,10],r2:[18,22],tip:"Nhận nhà sớm nhất khu."},
 mcc:{n:"Masteri Cosmo Central",at:"Trong The Global City",st:"Chưa bàn giao, dự kiến 2028",m:[106,131],p2:[8,9.83],tip:"6 tòa, nhiều căn để chọn nhất."},
 ct2:{n:"Masteri CT2",at:"Trong The Global City",st:"Mới ra mắt, dự kiến 2029",m:[81,105],p2:[5.73,6.45],tip:"Tổng tiền thấp nhất khu, chờ lâu nhất."}
};
const MS = [88,"Masterise Homes: đã bàn giao và có sổ hồng ở Masteri Thảo Điền, Lumière Riverside, Masteri Centre Point, Lumière Boulevard.",[["Đã bàn giao ở TP.HCM","Masteri Thảo Điền, Lumière Riverside, Masteri Centre Point, Lumière Boulevard"]]];
const VH = [90,"Vinhomes (Vingroup): đã bàn giao và đang vận hành Central Park, Golden River, Grand Park.",[["Đã bàn giao ở TP.HCM","Central Park, Golden River, Grand Park"]]];
const HCM = {NB, at:", TP.HCM", city:"hcm", cdt:VH, lowArea:"thấp tầng Vinhomes, Masterise quanh TP.HCM",
 chu:[64,"Thị trường 12/2026: lãi vay thả nổi khoảng 13–16%/năm, giá căn hộ thứ cấp TP.HCM gần như đi ngang so với cùng kỳ (CBRE quý III/2026): người có tiền sẵn trả giá được. Không mặc định giá giảm là đáy."]};
const DM = "của Masterise Homes", build = c => ND.build(c, HCM), low = c => ND.low(c, HCM);
const FL = ND.FL, FLT = {"Tầng thấp (dưới tầng 8)":[70,"nhìn gần, ồn hơn"],"Tầng trung (8–18)":[84,"thoáng, giá vừa"],"Tầng cao (trên tầng 18)":[86,"nhìn xa, giá cao hơn"]};
const ALL = " cả dự án", DC = " Tin rao ít khi ghi rõ tòa: dùng chung khoảng giá cả dự án.";
const TW = (list,rows,nice2,faces,x) => Object.fromEntries(list.map(([k,n,sh,info,o])=>[k,T(n,sh,info+DC,nice2,mk(rows,ALL,x),faces,o)]));

/* hạ tầng dùng chung */
const V3H = ["Vành đai","Vành đai 3 TP.HCM, đoạn trên cao qua Thủ Đức",null,"build:2026","khoảng 17 km từ Tân Vạn tới cầu Nhơn Trạch, dự kiến thông xe 26/12/2026; toàn tuyến 2027"];
const LTH = km => ["Sân bay","Sân bay quốc tế Long Thành",km,"build:2026","dự kiến khai thác thương mại 24/12/2026, giai đoạn đầu 20–30 chuyến/ngày"];
const TT4 = ["Cầu","Cầu Thủ Thiêm 4 (Thủ Thiêm – quận 7 cũ)",null,"plan","thông qua chủ trương 2/2026, dự kiến khởi công cuối 2026, xong quý IV/2028"];
const CTL = ["Cao tốc","Cao tốc TP.HCM – Long Thành – Dầu Giây",1,"run","đang khai thác"];
const S_VD3 = ["Kiến Thức – Vành đai 3 TP.HCM đoạn trên cao chuẩn bị thông xe (23/12/2026)","https://kienthuc.net.vn/csgt-len-phuong-an-dam-bao-an-toan-truoc-ngay-thong-xe-vanh-dai-3-post1654805.html"];
const S_TCV = ["MIA – Thảo Cầm Viên Sài Gòn, giá vé","https://mia.vn/cam-nang-du-lich/thao-cam-vien-sai-gon-12439"];
const S_ST = ["MIA – Khu du lịch Suối Tiên, giá vé","https://mia.vn/cam-nang-du-lich/cong-vien-van-hoa-suoi-tien-12467"];
const S_VW = ["VinWonders – ưu đãi tại Grand Park","https://vinwonders.com/vi/uu-dai/tong-hop-uu-dai-tai-grand-park/"];
const S_VXP = ["VnExpress – Vinhomes Grand Park sau 5 năm bàn giao","https://vnexpress.net/su-thay-doi-cua-vinhomes-grand-park-sau-5-nam-ban-giao-4817451.html"];
const S_MH = ["Masterise Homes – trang chủ đầu tư","https://masterisehomes.com"];

/* ========== 1. VINHOMES GRAND PARK ========== */
const vgp = get("vgp"); vgp.tag = "VGP";
const F_G = [["Công viên 36 ha",92,"view đẹp nhất khu, giá cao hơn"],["Sông Tắc, sông Đồng Nai",88,"thoáng, tầng cao mới thấy rõ"],["Hồ bơi, công viên nội khu",82,"xanh, có tiếng trẻ em chơi"],["Đường Nguyễn Xiển, Vành đai 3",58,"thoáng nhưng ồn, bụi"],["Sát tòa đối diện",55,"ít riêng tư, thiếu sáng"]];
const GP = {
 vitri:[50,"Phường Long Bình, Thủ Đức. Tới chợ Bến Thành khoảng 24 km, 54 phút lái xe; Khu Công nghệ cao khoảng 7,2 km, 17 phút (Google Maps).",[["Tới chợ Bến Thành","khoảng 24 km, 54 phút"],["Tới Khu Công nghệ cao","khoảng 7,2 km, 17 phút"],["Tới Đại học Quốc gia","khoảng 9,5 km, 26 phút"]]],
 center:{v:"Chợ Bến Thành khoảng 54 phút",s:"khoảng 24 km lái xe; giờ cao điểm lâu hơn"},
 infra:[V3H,["Metro","Metro số 1 Bến Thành – Suối Tiên",7,"run","chạy từ 12/2024; khoảng 7 km, 19 phút lái xe tới khu Suối Tiên"],LTH(30),["Khu công nghệ","Khu Công nghệ cao TP.HCM",7.2,"run","17 phút lái xe"],["Đại học","Đại học Quốc gia TP.HCM",9.5,"run","26 phút lái xe"],["Thương mại","Vincom Mega Mall Grand Park",2.3,"run","khoảng 45.000 m² sàn, đo từ tâm khu"]],
 ngoai:[84,"Trong khu: công viên trung tâm 36 ha, có hồ cảnh quan (chưa thấy nguồn ghi riêng diện tích hồ) và công viên nước VinWonders trên cụm đảo 4,2 ha (có hồ bơi, máng trượt, tắm được; trang VinWonders ghi gói 2 người lớn, 2 trẻ em 828.000 đồng tới 31/12/2026). Vincom Mega Mall 45.000 m² sàn, Vinschool, Vinmec 300 giường. Ngoài khu: Khu du lịch Suối Tiên 7 km, có Biển Tiên Đồng tắm được, vé gói khoảng 375.000 đồng người lớn, 255.000 đồng trẻ em (trang du lịch, hỏi lại trước khi đi).",
  [["Công viên trung tâm","36 ha, trong khu"],["Công viên nước VinWonders","trên cụm đảo 4,2 ha, tắm được, có thu vé"],["Vincom Mega Mall Grand Park","khoảng 45.000 m² sàn"],["Vinmec","300 giường"],["Khu du lịch Suối Tiên","7 km, 19 phút; có biển nhân tạo tắm được"],["Khu Công nghệ cao","7,2 km, 17 phút"]]],
 qh:[82,"Vành đai 3 đoạn trên cao qua Thủ Đức dự kiến thông xe 26/12/2026: đi Long Thành, Nhơn Trạch nhanh hơn. Metro số 1 đã chạy nhưng ga không nằm sát khu."],
 noi:[86,"15 công viên chủ đề, 11 bể bơi ngoài trời, sân thể thao, Vinschool, Vinmec, Vincom Mega Mall trong khu.",[["Công viên trung tâm","36 ha"],["Bể bơi ngoài trời","11"]]],
 cd:[80,"Hơn 60.000 cư dân (11/2024): gia đình trẻ, kỹ sư Khu Công nghệ cao, giảng viên, sinh viên."], laptl:[82,"Khu đã đông dân, có trường, bệnh viện, trung tâm thương mại; mỗi năm vẫn có thêm tòa mới về ở."]};
const GPFEE = [[8000,20000],[70,"Phí quản lý khác nhau theo phân khu: Rainbow, Origami khoảng 8.000 đ/m²/tháng, The Beverly và các tòa Masterise khoảng 15.000–20.000 đ/m²/tháng."]];
const S_GP = [["Batdongsan – bán căn hộ Vinhomes Grand Park (xem 24/12/2026)",BDS("ban-can-ho-chung-cu-vinhomes-grand-park")],SR("Vinhomes Grand Park","vinhomes-grand-park")];
build({id:"vgp", name:"Vinhomes Grand Park", short:"Grand Park", tw:"phân khu", alias:["the rainbow","the origami","the beverly","beverly solari","glory heights","opus one","the opus one"],
 ho:"đã bàn giao từ 2020", hoShort:"Rainbow 2020, Origami 2022, Beverly, Glory Heights cuối 2024; Opus One từ 3/2026", hoNote:"Rainbow 2020; Origami từ 3/2022 (nguồn khác ghi 2021–2022); The Beverly, Beverly Solari, Glory Heights cuối 2024 (nguồn khác ghi Glory Heights 2025); The Opus One bàn giao từ 3/2026, đã có cư dân, CĐT còn bán căn còn lại.",
 alt:"Masteri Centre Point hoặc Lumière Boulevard cùng khu nếu muốn chuẩn Masterise", area:"căn hộ phía Đông TP.HCM", km:[["mcp",null],["lbv",null],["tgc_",10]].filter(x=>NB[x[0]]).concat([["mgv",10],["ct2",10]]),
 zone:"Khu đô thị khoảng 271 ha, khoảng 71 tòa căn hộ, khoảng 44.000 căn, chia nhiều phân khu: Rainbow, Origami, The Beverly, Beverly Solari, Glory Heights, The Opus One; trong khu còn có Masteri Centre Point, Lumière Boulevard của Masterise. Phần lớn mua lại, riêng tòa OS3 của The Opus One CĐT đang bán",
 towers:{
  RB:T("The Rainbow","17 tòa, bàn giao 2020, giá mềm nhất","Phân khu đầu tiên, 17 tòa, hơn 10.000 căn, bàn giao 2020. Batdongsan có khoảng 109 tin bán.","2PN+ góc nhìn công viên, tầng trung",mk(ROWS.RB),F_G,{alias:["rainbow","the rainbow"],cpshFee:[8000,8000]}),
  OR:T("The Origami","21 tòa, bàn giao từ 2022","21 tòa phong cách Nhật, bàn giao từ 3/2022. Batdongsan có khoảng 126 tin bán.","2PN+ góc nhìn vườn Nhật hoặc công viên, tầng trung",mk(ROWS.OR,"",{"Studio":{note:"Giá lệch nhiều giữa các tin."}}),F_G,{alias:["origami","the origami"],cpshFee:[8000,8000]}),
  BV:T("The Beverly","dòng cao cấp, bàn giao cuối 2024, nhiều tin ghi có sổ","Dòng cao cấp sát công viên 36 ha, bàn giao cuối 2024; nhiều tin ghi nhà mới, sẵn sổ hồng. Batdongsan có khoảng 74 tin bán.","2PN+ nhìn công viên 36 ha, tầng trung trở lên",mk(ROWS.BV),F_G,{alias:["beverly","the beverly"],cpshFee:[15000,20000]}),
  BS:T("Beverly Solari","25–39 tầng, bàn giao cuối 2024","Phân khu 25–39 tầng, bàn giao cuối 2024. Batdongsan có khoảng 100 tin bán, có 5 tin cắt lỗ trong số tin đọc được.","2PN+ góc nhìn công viên, tầng trung",mk(ROWS.BS),F_G,{alias:["solari","beverly solari","the beverly solari"]}),
  GH:T("Glory Heights","5 tòa 24–39 tầng, đối diện Vincom","5 tòa 24–39 tầng, hơn 3.000 căn, đất 31.175 m², đối diện Vincom Mega Mall, bàn giao cuối 2024 (nguồn khác ghi 2025). Batdongsan có khoảng 108 tin bán.","2PN+ góc nhìn công viên 36 ha, tầng trung trở lên",mk(ROWS.GH),F_G,{alias:["glory heights","glory height"]}),
  OP:T("The Opus One","4 tòa, mới nhất, OS3 CĐT đang bán","4 tòa OS1, OS2, OS3, OS5 cao 32–34 tầng, 1.952 căn, Vinhomes hợp tác Samty. Cất nóc 31/7/2025, bàn giao từ 3/2026, đã có cư dân; tòa OS3 đang mở bán đợt cuối (tin rao ghi giá từ khoảng 79 tr/m², trả giãn 210–540 ngày).","2PN+ nhìn công viên 36 ha, tầng trung trở lên",mk(ROWS.OP,"",{"2BR+":{note:"Giá gồm cả hàng CĐT đang bán: hỏi rõ cách trả tiền ứng với giá."}}),F_G,{alias:["opus one","the opus one","opus"]})},
 so:"Nhiều phân khu đã có sổ; từng có 1.084 căn ở block C, D vướng cấp sổ, tới 5/2026 mới thống nhất hướng gỡ: hỏi đúng tòa.", xd:[74,"Rainbow đã ở khoảng 6 năm: xem hao mòn, thang máy giờ cao điểm. The Beverly, Glory Heights, The Opus One mới hơn, bàn giao tốt hơn.",[["Tuổi tòa nhà","từ mới bàn giao tới khoảng 6 năm"]]],
 ...GP, fee:GPFEE,
 gia:[72,"Giá rao 12/2026 rất khác nhau giữa các phân khu: Rainbow khoảng 38–46, Origami 41–53, Beverly Solari 43–60, Glory Heights 51–70, The Beverly 54–83, The Opus One 63–89 triệu/m². Rainbow, Origami thấp hơn mặt bằng thứ cấp TP.HCM (khoảng 60 triệu/m²)."], giaBig:"3PN Rainbow, Origami chỉ khoảng 40–48 tr/m²; 3PN The Beverly, The Opus One 72–89 tr/m².",
 tk:[66,"Khoảng 799 tin bán và 275 tin cho thuê: đông người hỏi nhưng nhiều căn cùng loại, bán phải cạnh tranh giá."],
 ...wh(["nhà đầu tư cho kỹ sư, sinh viên thuê; người trẻ mua căn đầu tiên.","người trẻ mua căn đầu tiên."],"gia đình trẻ làm ở Khu Công nghệ cao, Thủ Đức.","gia đình có con, muốn trường học và công viên trong khu."),
 khan:[34,"Khoảng 44.000 căn, lúc nào cũng có hàng trăm căn rao bán: nguồn cung lớn nhất phía Đông."], nice2:"2PN+ góc nhìn công viên, tầng trung; tránh căn sát tòa đối diện, sát đường Nguyễn Xiển",
 tang:[66,"Nhìn 3–5 năm tới: Vành đai 3 thông xe, sân bay Long Thành khai thác là điểm cộng thật; nguồn cung lớn kìm tốc độ tăng.",[["Vành đai 3 đoạn trên cao","dự kiến 26/12/2026"]]], giugia:[64,"Khoảng 9 tin cắt lỗ trong hơn 180 tin đọc được, tập trung ở Beverly Solari, Glory Heights: giữ giá mức trung bình vì nhiều căn cùng loại."],
 buy:[["ok","2PN+ Rainbow 64–69 m² khoảng 2,68–3 tỷ (39–43 tr/m²): tổng tiền thấp, 4 tin cho thuê 8,5–9 triệu."],["ok","2PN+ Origami 69–70 m² khoảng 3,05–3,3 tỷ: tòa mới hơn Rainbow, 5 tin cho thuê 9–10 triệu."],["ok","2PN+ The Beverly 73–80 m² khoảng 4,3–4,6 tỷ: sát công viên 36 ha, nhiều tin ghi sẵn sổ."],["warn","The Opus One 2PN+ khoảng 5,08–6,3 tỷ, 3PN 8,1–9 tỷ: mới nhất nhưng giá gần gấp đôi Rainbow."],["warn","Studio, 1PN+ khoảng 1,45–3,5 tỷ: dễ mua nhưng quá nhiều căn cùng loại."]],
 risk:["Quá nhiều căn cùng loại rao bán: đừng trả bằng giá rao.","Sổ hồng cấp chậm ở một số tòa: xem sổ thật của đúng căn."], pick:"2PN+ góc nhìn công viên ở Origami hoặc The Beverly, tầng trung, đã có sổ, giá thấp hơn tin cùng loại.",
 src:[...S_GP,SB("The Rainbow","the-rainbow-vinhomes-grand-park"),SB("The Beverly","the-beverly-vinhomes-grand-park"),SB("The Opus One","the-opus-one-vinhomes-grand-park"),SR("The Opus One","the-opus-one-vinhomes-grand-park"),TV("Vinhomes Grand Park","vinhomes-grand-park-3628.html"),["Trang tổng hợp – The Opus One bàn giao từ 3/2026 (11/2026)","https://duanvinhomes.vn/tin-tuc/the-opus-one-vinhomes-grand-park/"],["VnExpress – ra mắt The Opus One","https://vnexpress.net/vinhomes-ra-mat-can-ho-the-opus-one-4786432.html"],S_VXP,S_VW,S_ST,S_VD3],
 s:S([72,"Giá rao 38–89 tr/m² tùy phân khu; Rainbow, Origami thấp hơn mặt bằng thứ cấp TP.HCM.",[["2PN+ Rainbow","2,68–3 tỷ"],["2PN+ The Beverly","4,3–4,6 tỷ"]]],[34,"Đại đô thị rất lớn, nhiều tin rao.",[["Tin rao bán","khoảng 799 tin"]]],[66,"Đông người hỏi nhưng phải cạnh tranh giá.",[["Tin cho thuê","khoảng 275 tin"]]],[66,"Vành đai 3, sân bay Long Thành.",[["Vành đai 3 đoạn trên cao","dự kiến 26/12/2026"]]],[76,"2PN, 2PN+ tổng tiền dưới 3,5 tỷ.",[["2PN+","2,68–3,3 tỷ"]]],[82,"Đã bàn giao, xem sổ từng tòa.",[["Tình trạng","đã bàn giao phần lớn"]]],[50,"Tiền thuê khá so với giá mua ở Rainbow, Origami.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+ có sổ, giá thấp hơn tin cùng loại, vay ít.", text:"Tổng tiền thấp nhất nhóm Vinhomes, Masterise ở TP.HCM, tiện ích trong khu đầy đủ, sắp có Vành đai 3. Điểm trừ là xa trung tâm và luôn có hàng trăm căn rao bán.",
 fit:fit("Tăng theo Vành đai 3, sân bay Long Thành; nguồn cung lớn kìm giá.","Hợp: nhiều người thuê, tiền thuê khá so với giá mua.","Hợp gia đình trẻ, làm việc phía Đông.","Được, chọn căn góc có sổ để dễ bán lại."),
 pbuy:[["ok","2PN+ Rainbow, Origami, The Beverly."],["warn","The Opus One: giá cao nhất khu."]], prisk:["Hàng trăm căn cùng loại rao bán.","Xa trung tâm, giờ cao điểm đi lâu."],
 sale:799, rentN:275, u:{"Studio":{p:[1.45,2.26],r:[4.5,10],k:"warn"},"1PN":{p:[1.9,3.5],r:[6.5,13],k:"ok"},"2PN":{p:[2.3,6.3],r:[6,18],k:"ok"},"3PN":{p:[3.15,9],r:[8.5,30],k:"ok"}}});

/* thấp tầng Grand Park (phiếu ẩn, mở từ ô chọn của vgp) */
const F_LG = [["Công viên 36 ha, mặt sông",90,"đẹp nhất, giá cao nhất"],["Trục đường lớn, gần Vincom",82,"dễ kinh doanh, ồn hơn"],["Đường nội khu",74,"yên tĩnh, giá mềm hơn"]];
const loS = (gia,khan,tk,tang,sp,phap,dong) => S(gia,khan,tk,tang,sp,phap,dong);
low({id:"vgpl", par:"vgp", name:"Thấp tầng Vinhomes Grand Park", alias:["the manhattan","manhattan glory","the rivus","thap tang grand park","nha pho grand park","biet thu grand park","lien ke grand park"], thue:"Nhà phố có khách thuê kinh doanh, nhưng tiền thuê thấp so với giá mua.",
 pr:{short:"Grand Park thấp tầng", altTxt:"căn hộ trong Grand Park nếu cần tổng tiền thấp hơn", handover:"đã bàn giao", handoverShort:"đã có cư dân, hỏi tình trạng sổ từng căn",
  nearby:[{km:10,n:"The Global City (SOHO, SOLA)",at:"An Phú, Thủ Đức",st:"SOHO đã bàn giao, SOLA dự kiến quý IV/2026",m:[284,420],p2:null,tip:"Gần trung tâm hơn, đơn giá cao hơn nhiều."}],
  nbRead:"Đơn giá rao nhà phố Grand Park khoảng 120–203 tr/m² đất, thấp hơn The Global City (284–420 tr/m² đất).",
  zone:"Thấp tầng Grand Park gồm The Manhattan, Manhattan Glory (nhà phố, song lập, đơn lập) và The Rivus (dinh thự ven sông của Masterise, thiết kế Elie Saab). Chủ yếu mua lại từ chủ nhà", pm:[120,203], pmCmp:[120,203], pmNote:"đơn giá rao nhà phố Grand Park khoảng 120–203 triệu/m² đất (Batdongsan 24/12/2026)", pmTxt:"khoảng 120–203 tr/m² đất",
  giaMets:[["Nhà phố 84 m² (rao)","khoảng 13–14,9 tỷ"],["Nhà phố 126 m² (rao)","khoảng 18–25,6 tỷ"],["Song lập 240–250 m² (rao)","khoảng 24–29 tỷ"],["Đơn lập 252–432 m² (rao)","khoảng 26–76 tỷ"]], rentNote:"Batdongsan 24/12/2026",
  towers:{
   MH:{name:"The Manhattan, Manhattan Glory",alias:["manhattan","the manhattan","manhattan glory"],lo:true,per:0,short:"nhà phố 84–162 m², song lập, đơn lập",info:"Nhà phố xây 5 tầng, đất phổ biến 84–162 m², gần Vincom, Vinschool; song lập từ khoảng 200 m², đơn lập từ khoảng 250 m².",nice2:"nhà phố 84–105 m² trục đường lớn gần Vincom",
    units:{"Liền kề":U([84,162],[13,25.6],"warn","84 m² 13–14,9 tỷ (1 tin 18), 105 m² 16 tỷ, 126 m² 18–25,6 tỷ, 144 m² 17,6–19,9 tỷ, 162 m² 20,9 tỷ. 12 tin cho thuê nguyên căn: 84 m² 25–28 triệu, 126 m² 27–28 triệu (1 tin 55), 144 m² 40 triệu; căn thô chỉ 15 triệu.",{r:[25,40],rn:12}),
     "Song lập":U([200,250],[24,50],"warn","240–250 m² phần lớn 24–29 tỷ; 1 tin 200 m² gần công viên 36 ha rao 50 tỷ, 1 tin 340 m² 45 tỷ. 2 tin cho thuê căn 200 m² 35–50 triệu.",{r:[35,50],rn:2}),
     "Đơn lập":U([252,432],[26,76],"warn","252 m² 37–38,5 tỷ, 300 m² 26–28 tỷ, 390 m² 55–69,5 tỷ, 427–432 m² 59–76 tỷ: chênh rất nhiều theo vị trí. 2 tin cho thuê căn khoảng 390 m² 70 triệu; 1 căn mặt đường 24 m 135 triệu.",{r:[70,70],rn:2})},faces:F_LG},
   RV:{name:"The Rivus",alias:["the rivus","rivus","elie saab"],lo:true,per:0,short:"dinh thự ven sông 560–690 m²",dev:"Masterise Homes",info:"Dinh thự ven sông của Masterise, thiết kế Elie Saab, đất khoảng 560–690 m². Rất ít tin rao.",nice2:"căn mặt sông",
    units:{"Đơn lập":U([560,690],[150,163],"warn","2 tin: 560 m² 150 tỷ, 690 m² 163 tỷ. Ít tin, giá chỉ để tham khảo. Chưa có tin cho thuê.")},faces:F_LG}},
  gia:[52,"Nhà phố rao khoảng 120–203 tr/m² đất, bằng khoảng một nửa The Global City; tổng tiền từ khoảng 13 tỷ."], giaBig:"Đơn lập chênh nhau hàng chục tỷ theo vị trí.", tk:[52,"Khoảng 186 tin bán, 38 tin cho thuê: nhiều hàng để so giá, bán cần thời gian."], khanTxt:[52,"Khoảng 186 căn đang rao: không khan hiếm, trừ căn cạnh công viên 36 ha và mặt sông."], nice2:"nhà phố 84–105 m² gần Vincom, trục đường lớn",
  tang:[62,"Vành đai 3, sân bay Long Thành là điểm cộng; giá thấp tầng phụ thuộc lượng khách kinh doanh thật.",[["Vành đai 3 đoạn trên cao","dự kiến 26/12/2026"]]], giugia:[60,"Giá rao chênh lớn giữa các căn cùng diện tích: chưa thấy mặt bằng giá ổn định."],
  buy:[["warn","Nhà phố 84 m² khoảng 13–14,9 tỷ: tổng tiền thấp nhất, dễ có khách nhất."],["warn","Nhà phố 126–144 m² khoảng 17,6–25,6 tỷ: so nhiều căn vì giá chênh lớn."],["warn","Song lập 240–250 m² khoảng 24–29 tỷ: hợp gia đình đông người, tệp mua hẹp."]], pick:"Nhà phố 84 m² đã hoàn thiện, trục đường gần Vincom, giá quanh 13–14 tỷ, sổ rõ.",
  src:[["Batdongsan – nhà biệt thự, liền kề Vinhomes Grand Park (xem 24/12/2026)",BDS("ban-nha-biet-thu-lien-ke-vinhomes-grand-park")],["Batdongsan – cho thuê biệt thự, liền kề Vinhomes Grand Park",BDS("cho-thue-nha-biet-thu-lien-ke-vinhomes-grand-park")],["Batdongsan – cho thuê shophouse Vinhomes Grand Park",BDS("cho-thue-shophouse-nha-pho-thuong-mai-vinhomes-grand-park")],S_VD3]},
 s:loS([52,"Nhà phố rao 13–25,6 tỷ, song lập từ 24 tỷ.",[["Nhà phố","120–203 tr/m² đất"]]],[52,"Còn nhiều căn rao.",[["Tin rao bán","khoảng 186 tin"]]],[52,"Bán cần thời gian.",[["Tin cho thuê","khoảng 38 tin"]]],[62,"Vành đai 3, sân bay Long Thành.",[["Vành đai 3 đoạn trên cao","dự kiến 26/12/2026"]]],[58,"Nhà phố 84 m² dễ bán hơn biệt thự.",[["Nhà phố","84–162 m²"]]],[80,"Đã bàn giao, xem sổ từng căn.",[["Hình thức","mua lại"]]],[30,"Tiền thuê thấp so với giá mua.",[LAI]]),
 big:"CÂN NHẮC, chọn đúng căn: nhà phố 84 m² quanh 13–14 tỷ, vốn tự có mạnh.", text:"Thấp tầng trong đại đô thị đã đông dân, tổng tiền mềm hơn The Global City. Giá rao chênh nhau nhiều, còn nhiều căn để chọn.",
 comp:[["The Global City (SOHO, SOLA)","Thấp tầng","284–420 tr/m² đất","cao","Gần trung tâm hơn, đơn giá gấp đôi.","An Phú, TP.HCM"],["Vinhomes Green City","Liền kề","48–79 tr/m² đất","thap","Xa hơn nhiều, chưa bàn giao.","Hậu Nghĩa, Tây Ninh"]],
 u:{sale:186,rentN:38,units:{"Liền kề":{p:[13,25.6],r:[25,40],k:"warn"},"Song lập":{p:[24,50],r:[35,50],k:"warn"},"Đơn lập":{p:[26,76],r:[70,70],k:"warn"}}}});

/* ----- Masterise trong Grand Park ----- */
get("mcp").parent = "vgp"; get("lbv").parent = "vgp"; get("mcp").tag = get("lbv").tag = "VGP";
const F_MC = [["Công viên 36 ha",90,"xanh, view đẹp nhất"],["Hồ bơi, sân vườn nội khu",84,"yên tĩnh, có tiếng trẻ em chơi"],["Sông xa, thành phố",82,"thoáng, tầng cao mới rõ"],["Đường lớn",60,"thoáng nhưng ồn"],["Sát tòa đối diện",55,"ít riêng tư"]];
const CUM = "Cụm Masterise trong Grand Park rộng 70.800 m², gồm 10 tòa 22–39 tầng, 5.094 căn, chia 2 dự án Masteri Centre Point và Lumière Boulevard.";
build({id:"mcp", name:"Masteri Centre Point", short:"Centre Point", dev:DM, cdt:MS,
 ho:"đã bàn giao 2023, có sổ", hoShort:"bàn giao chính thức 23/12/2023", hoNote:"Bàn giao chính thức 23/12/2023 (một nguồn khác ghi từ quý IV/2022); đã có sổ hồng.",
 alt:"Lumière Boulevard cùng cụm, hoặc The Beverly của Vinhomes cùng khu", area:"căn hộ phía Đông TP.HCM", km:[["lbv",null],["vgp",null],["mgv",10],["mtd",null]],
 zone:CUM+" CĐT đã bán hết, chỉ còn mua lại",
 towers:{CP:T("Các tòa Masteri Centre Point","đã bàn giao, có sổ","Các tòa Masteri trong cụm 10 tòa; tin rao không ghi rõ tòa nên dùng chung khoảng giá cả dự án.","2PN+ góc nhìn công viên 36 ha, tầng trung",mk(ROWS.mcp),F_MC)},
 so:"Đã có sổ hồng, sở hữu lâu dài.", xd:[84,"Chuẩn Masteri: bàn giao đồ liền tường, sảnh và hành lang tốt hơn các tòa Vinhomes phổ thông cùng khu.",[["Tuổi tòa nhà","khoảng 3 năm"]]],
 ...GP, noi:[86,"Hồ bơi, gym, sân vườn riêng của cụm Masterise; dùng chung công viên 36 ha, Vincom, Vinmec, Vinschool của Grand Park."], fee:[[15000,20000],[65,"Phí quản lý khoảng 15.000–20.000 đ/m²/tháng, cộng gửi xe, bảo trì nội thất."]],
 gia:[66,"Giá rao 12/2026: 2PN+ khoảng 54–69 triệu/m², 3PN 69–84 triệu/m², quanh mặt bằng thứ cấp TP.HCM (khoảng 60 triệu/m²)."], giaBig:"3PN đơn giá cao hơn 2PN+ khoảng 25%.",
 tk:[66,"Khoảng 71 tin bán, 41 tin cho thuê; 2PN+ là dòng mua bán nhiều nhất."],
 ...wh(["nhà đầu tư cho kỹ sư, chuyên gia thuê.","người trẻ muốn chuẩn Masteri giá vừa."],"gia đình trẻ làm ở Thủ Đức, Khu Công nghệ cao.","gia đình có con, muốn căn rộng cạnh công viên."),
 khan:[46,"Trong khu còn hàng trăm căn Vinhomes giá mềm hơn cạnh tranh trực tiếp."], nice2:"2PN+ góc nhìn công viên 36 ha, tầng trung",
 tang:[64,"Nhìn 3–5 năm tới: hưởng Vành đai 3, sân bay Long Thành; nguồn cung cả khu lớn nên tăng vừa phải.",[["Vành đai 3 đoạn trên cao","dự kiến 26/12/2026"]]], giugia:[70,"2 tin cắt lỗ trong 49 tin đọc được: giữ giá khá, tốt hơn các phân khu mới của Vinhomes cùng khu."],
 buy:[["ok","2PN+ 70–74 m² khoảng 3,95–5 tỷ (54–69 tr/m²): nhiều tin nhất, 14 tin cho thuê 9,5–14 triệu."],["warn","3PN 95–99 m² khoảng 6,8–7,8 tỷ: rộng, 7 tin cho thuê 20–25 triệu, tệp mua hẹp hơn."],["warn","1PN+ khoảng 3,15–3,35 tỷ, 2PN 2,9–4 tỷ: ít tin."]],
 risk:["Căn Vinhomes cùng khu giá mềm hơn, dễ kéo giá xuống khi bán gấp."], pick:"2PN+ góc nhìn công viên 36 ha, tầng trung, giá quanh 4–4,5 tỷ.",
 src:[SB("Masteri Centre Point","masteri-centre-point"),SR("Masteri Centre Point","masteri-centre-point"),TV("Masteri Centre Point","masteri-centre-point-489.html"),S_MH,S_VW,S_ST,S_VD3],
 s:S([66,"Giá rao 54–84 tr/m².",[["2PN+","3,95–5 tỷ"],["3PN","6,8–7,8 tỷ"]]],[46,"Cùng khu nhiều nguồn cung.",[["Tin rao bán","khoảng 71 tin"]]],[66,"2PN+ dễ mua bán.",[["Tin cho thuê","khoảng 41 tin"]]],[64,"Vành đai 3, sân bay Long Thành.",[["Vành đai 3 đoạn trên cao","dự kiến 26/12/2026"]]],[72,"2PN+ nhiều căn để chọn.",[["2PN+","70–74 m²"]]],[88,"Đã bàn giao, có sổ.",[["Tình trạng","có sổ hồng"]]],[46,"Tiền thuê vừa phải so với giá mua.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+ quanh 4–4,5 tỷ, vay ít.", text:"Chuẩn Masteri, có sổ, ở được ngay, cạnh công viên 36 ha. Phải cạnh tranh với hàng trăm căn cùng khu khi bán lại.",
 fit:fit("Tăng theo hạ tầng phía Đông, không nóng.","Hợp với 2PN+, 3PN: đã có tin thuê thật.","Hợp gia đình trẻ, làm việc phía Đông.","Được, thương hiệu và sổ rõ."),
 pbuy:[["ok","2PN+."],["warn","3PN: tệp mua hẹp hơn."]], prisk:["Nguồn cung Grand Park rất lớn.","Xa trung tâm."],
 sale:71, rentN:41, u:{"1PN":{p:[3.15,3.35],r:[8,11],k:"warn"},"2PN":{p:[2.9,5],r:[9.5,14],k:"ok"},"3PN":{p:[6.8,7.8],r:[20,25],k:"ok"}}});

build({id:"lbv", name:"Lumière Boulevard", short:"Lumière Boulevard", dev:DM, cdt:MS,
 ho:"đã bàn giao, có sổ", hoShort:"cất nóc 3/2023, đã có cư dân", hoNote:"Cất nóc 7/3/2023, nay đã bàn giao và có cư dân; nhiều tin rao ghi sẵn sổ hồng.",
 alt:"Masteri Centre Point cùng cụm, hoặc The Beverly của Vinhomes cùng khu", area:"căn hộ phía Đông TP.HCM", km:[["mcp",null],["vgp",null],["mgv",10]],
 zone:CUM+" Lumière Boulevard có mặt ngoài phủ cây xanh, số 8 đường D1. CĐT đã bán hết, chỉ còn mua lại",
 towers:{LB:T("Các tòa Lumière Boulevard","đã bàn giao, nhiều căn có sổ","Các tòa dòng Lumière trong cụm 10 tòa; tin rao không ghi rõ tòa nên dùng chung khoảng giá cả dự án.","2PN+ góc nhìn hồ bơi hoặc công viên, tầng trung",mk(ROWS.lbv,"",{"1BR+":{note:"Phần lớn quanh 3,2–3,8 tỷ, có vài tin cao bất thường."}}),F_MC)},
 so:"Nhiều tin rao ghi sẵn sổ hồng, sở hữu lâu dài.", xd:[86,"Dòng Lumière, bàn giao đồ liền tường, mặt ngoài phủ cây xanh; xem chi phí bảo trì mảng cây.",[["Tuổi tòa nhà","khoảng 2–3 năm"]]],
 ...GP, noi:[88,"Hơn 33 tiện ích riêng, hồ bơi 2 tầng, gym, vườn; dùng chung công viên 36 ha, Vincom, Vinmec, Vinschool của Grand Park."], fee:[[15000,20000],[65,"Phí quản lý tham khảo mức Masteri Centre Point cùng cụm, khoảng 15.000–20.000 đ/m²/tháng."]],
 gia:[68,"Giá rao 12/2026: 2PN+ khoảng 53–64 triệu/m², 3PN 61–66 triệu/m², ngang hoặc thấp hơn Masteri Centre Point cùng cụm."], giaBig:"3PN khoảng 61–66 tr/m², thấp hơn 3PN Masteri Centre Point.",
 tk:[64,"Khoảng 50 tin bán, 40 tin cho thuê; không nhiều hàng như các phân khu Vinhomes."],
 ...wh(["nhà đầu tư cho kỹ sư, chuyên gia thuê.","người trẻ thích dòng Lumière giá vừa."],"gia đình trẻ làm ở Thủ Đức, Khu Công nghệ cao.","gia đình có con, muốn căn rộng cạnh công viên."),
 khan:[50,"Ít tin hơn các dự án khác trong khu, nhưng cả khu nguồn cung lớn."], nice2:"2PN+ góc nhìn hồ bơi hoặc công viên, tầng trung",
 tang:[64,"Nhìn 3–5 năm tới: hưởng Vành đai 3, sân bay Long Thành; nguồn cung cả khu lớn nên tăng vừa phải.",[["Vành đai 3 đoạn trên cao","dự kiến 26/12/2026"]]], giugia:[70,"1 tin cắt lỗ trong 39 tin đọc được: giữ giá khá."],
 buy:[["ok","2PN+ 70–74 m² khoảng 3,85–4,7 tỷ (53–64 tr/m²): dòng nhiều tin nhất, 10 tin cho thuê 12,5–14,5 triệu."],["ok","3PN 96–98 m² khoảng 5,7–6,5 tỷ: rẻ hơn 3PN Masteri Centre Point khoảng 1 tỷ, hợp để ở."],["warn","2PN 54 m² khoảng 2,95–3 tỷ: tổng tiền thấp, ít tin."],["warn","1PN+: giá rao lệch nhiều, so kỹ."]],
 risk:["Căn Vinhomes cùng khu giá mềm hơn, dễ kéo giá xuống khi bán gấp."], pick:"2PN+ góc nhìn hồ bơi, tầng trung, giá quanh 3,9–4,3 tỷ, có sổ.",
 src:[SB("Lumière Boulevard","lumiere-boulevard"),SR("Lumière Boulevard","lumiere-boulevard"),S_MH,S_VW,S_ST,S_VD3],
 s:S([68,"Giá rao 53–66 tr/m².",[["2PN+","3,85–4,7 tỷ"],["3PN","5,7–6,5 tỷ"]]],[50,"Cùng khu nhiều nguồn cung.",[["Tin rao bán","khoảng 50 tin"]]],[64,"2PN+ dễ mua bán.",[["Tin cho thuê","khoảng 40 tin"]]],[64,"Vành đai 3, sân bay Long Thành.",[["Vành đai 3 đoạn trên cao","dự kiến 26/12/2026"]]],[74,"2PN+, 3PN giá mềm so với chất lượng.",[["2PN+","70–74 m²"]]],[88,"Đã bàn giao, có sổ.",[["Tình trạng","nhiều căn có sổ"]]],[48,"Tiền thuê vừa phải so với giá mua.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+, 3PN để ở, có sổ, vay ít.", text:"Dòng Lumière với giá ngang mặt bằng chung thành phố, tiện ích riêng tốt. Điểm trừ là xa trung tâm, cả khu nguồn cung lớn.",
 fit:fit("Tăng theo hạ tầng phía Đông, không nóng.","Hợp với 2PN+: 10 tin thuê thật.","Hợp gia đình trẻ, làm việc phía Đông.","Được, thương hiệu và sổ rõ."),
 pbuy:[["ok","2PN+, 3PN."],["warn","1PN+: giá lệch nhiều."]], prisk:["Nguồn cung Grand Park rất lớn.","Xa trung tâm."],
 sale:50, rentN:40, u:{"1PN":{p:[3.15,5.06],r:[8.5,10],k:"warn"},"2PN":{p:[2.95,4.7],r:[10.5,14.5],k:"ok"},"3PN":{p:[5.7,6.5],r:[23,23],k:"ok"}}});

/* ========== 2. THE GLOBAL CITY ========== */
const F_GC = [["Kênh, nhạc nước trung tâm",90,"điểm nhấn của khu; ồn khi có biểu diễn"],["Công viên City Park, nội khu",86,"xanh, yên tĩnh"],["Sông, Thủ Thiêm nhìn xa",84,"thoáng, tầng cao mới rõ"],["Đường Đỗ Xuân Hợp, Liên Phường",60,"thoáng nhưng ồn, bụi"],["Sát tòa đối diện",55,"ít riêng tư"]];
const GC = {
 vitri:[70,"Đường Đỗ Xuân Hợp, An Phú, Thủ Đức. Tới chợ Bến Thành khoảng 12,3 km, 28 phút; hầm Thủ Thiêm khoảng 13 km, 28 phút; ga metro An Phú khoảng 4,6 km, 8 phút lái xe (Google Maps).",[["Tới chợ Bến Thành","khoảng 12,3 km, 28 phút"],["Tới ga metro An Phú","khoảng 4,6 km, 8 phút"],["Tới Thảo Điền","khoảng 5 km, 11 phút"]]],
 center:{v:"Chợ Bến Thành khoảng 28 phút",s:"khoảng 12,3 km lái xe; giờ cao điểm lâu hơn"},
 infra:[CTL,["Metro","Ga An Phú, metro số 1",4.6,"run","chạy từ 12/2024, 8 phút lái xe"],TT4,V3H,LTH(33),["Thương mại","Vincom Mega Mall Thảo Điền",4.5,"run","8 phút lái xe"],["Thương mại","Trung tâm thương mại The Global City",null,"build:2026","khoảng 123.000 m², chưa mở tính tới 12/2026, chưa có lịch khai trương chính thức"]],
 ngoai:[76,"Trong khu, đã có: công viên City Park khoảng 12–13 ha (mở 3/2024), sân khấu nhạc nước (mở 9/2022); kênh nhạc nước dài khoảng 2 km là kênh cảnh quan, không phải chỗ tắm. Đang chờ: trung tâm thương mại khoảng 123.000 m² (chưa mở tính tới 12/2026, chưa có lịch khai trương), trường King's College Wimbledon (dự kiến khai giảng 8/2027), bệnh viện quốc tế (theo quy hoạch). Ngoài khu: Vincom Mega Mall Thảo Điền 4,5 km.",
  [["City Park","khoảng 12–13 ha, đã mở"],["Sân khấu nhạc nước","đã mở từ 9/2022"],["Trung tâm thương mại trong khu","khoảng 123.000 m², chưa mở (12/2026)"],["King's College Wimbledon","dự kiến khai giảng 8/2027"],["Vincom Mega Mall Thảo Điền","4,5 km, 8 phút"]]],
 qh:[76,"Sát cao tốc Long Thành; cầu Thủ Thiêm 4 mới ở bước chuẩn bị, Vành đai 3 đoạn Thủ Đức dự kiến thông xe 26/12/2026."],
 cd:[60,"Khu mới có cư dân nhà phố SOHO và những căn hộ đầu tiên nhận nhà; cộng đồng còn mỏng."], laptl:[66,"Cư dân tăng theo từng đợt nhận nhà 2026–2029; trung tâm thương mại, trường học mở đúng hẹn thì khu đông nhanh hơn."]};
const S_VNN = ["VietNamNet – Masteri CT2, The Global City (21/12/2026)","https://vietnamnet.vn/masteri-ct2-tai-the-global-city-huong-den-cong-dong-cu-dan-tre-2587120.html"];
const S_GC = [["Batdongsan – bán căn hộ The Global City (xem 24/12/2026)",BDS("ban-can-ho-chung-cu-the-global-city")],["Batdongsan – cho thuê The Global City",BDS("nha-dat-cho-thue-the-global-city")],S_MH,["SGGP – King's College Wimbledon khai giảng 8/2027 (12/05/2026)","https://www.sggp.org.vn/kings-college-wimbledon-tphcm-du-kien-khai-giang-vao-thang-8-2027-post852188.html"],["Đại lý – tiến độ từng phân khu The Global City (19/12/2026)","https://sggroup.com.vn/du-an/the-global-city/"]];

/* cách trả tiền hàng CĐT đang bán: 0% lãi tới tháng c.zero (tính từ khi ký, khoảng 1/2027) nếu tin rao có ghi, không thì tự vay */
const pc = x => Math.round(x*100);
function payDev(c){
 const pay = clone(PR.lop.pay), z = c.zero;
 pay.plans.tts = {name:"Mua hàng CĐT, trả theo tiến độ, không vay", price:"cn", note:"Tỷ lệ từng đợt là tạm tính, xem đúng trong HĐMB. Trả đủ sớm thường được giảm thêm, nhiều tin rao đã tính sẵn phần giảm này.", steps:[[0.05,"Đặt cọc: khoảng 5%"],[c.paid-0.05,`Ký HĐMB: thêm khoảng ${pc(c.paid-0.05)}%`],[1-c.paid,`Đóng theo tiến độ tới khi nhận nhà: khoảng ${pc(1-c.paid)}% cộng bảo trì`]]};
 pay.plans.v70 = {name:z?"Mua hàng CĐT, vay ngân hàng 70% có hỗ trợ lãi":"Vay ngân hàng 70% (tự thu xếp)", price:"cn", loan:0.7, note:z?`Tin rao ghi ${c.zeroTxt}. Căn chọn gói này thường có giá cao hơn giá trả sớm: xin phiếu tính giá đúng căn.`:"Tin rao không ghi gói hỗ trợ lãi: hỏi CĐT. Ở đây tính theo khoản tự vay.", steps:[[0.05,"Đặt cọc: khoảng 5%"],[0.25,"Ký HĐMB: bạn đóng đủ phần vốn tự có, thêm khoảng 25%"],[0.70,"Ngân hàng giải ngân 70% theo tiến độ",1]]};
 pay.steps = clone(pay.plans.tts.steps); pay.mo = {tts:[0,1,c.hand], v70:[0,1,1]}; pay.hand = c.hand; pay.free = {v70:z||1}; pay.cap = 0.085;
 pay.perks = c.perks; pay.ttsNeed = `khoảng ${pc(c.paid)}% khi ký HĐMB, phần còn lại theo tiến độ tới khi nhận nhà`; pay.ttsDays = "Theo tiến độ HĐMB"; pay.cashName = "trả theo tiến độ, không vay"; pay.noCK = true; pay.ttsCK = c.ck;
 pay.selfName = "Tự vay ngân hàng phần còn thiếu"; pay.selfTxt = "Bạn tự vay ngân hàng phần còn thiếu: hỏi trước ngân hàng có nhận thế chấp HĐMB không."; pay.maxTxt = "theo mức CĐT, ngân hàng thường cho vay";
 pay.foot = `Giá căn là giá rao (Batdongsan 24/12/2026), chưa phải giá giao dịch. ${z?`Lãi 0% tính theo mốc ghi trong tin rao, sau đó giả định 8,5%/năm trong 24 tháng rồi thả nổi`:"Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân, sau đó thả nổi"}. Nhận nhà tính tạm khoảng tháng ${c.hand} sau khi ký.`;
 pay.src = `Tin rao ${c.name} trên Batdongsan 24/12/2026 (giá rao, chính sách ghi trong tin); tỷ lệ từng đợt là tạm tính`;
 return pay;
}
const wait = c => ({
 handed:false, pay:payDev(c), buyWord:"Mua", priceWord:"giá rao", payNames:{cn:"giá rao"}, priceLbl:"tin rao Batdongsan 24/12/2026",
 resale:"Tin rao gồm cả hàng CĐT bán qua đại lý và hàng chuyển nhượng HĐMB: hỏi rõ giá đã gồm VAT, kinh phí bảo trì chưa, đã trừ chiết khấu trả sớm chưa.",
 fin:{loan:0.7, years:25, rates:[8.5,10,13], zeroTxt:c.zero?c.zeroTxt+" (theo tin rao, chỉ khi mua trực tiếp CĐT)":"tin rao không ghi gói hỗ trợ lãi, hỏi CĐT", note:"Hết thời gian hỗ trợ lãi thì thả nổi: tính trước khoản trả hằng tháng."},
 phap:c.phap, gate:c.now?"Pháp lý: tòa đang nhận nhà, chưa có sổ; kiểm tra HĐMB, biên bản bàn giao, khoản vay của bên bán":"Pháp lý: xem văn bản đủ điều kiện bán, thư bảo lãnh ngân hàng và HĐMB mẫu trước khi trả tiền", phapBadge:c.now?"Pháp lý: HĐMB, đang nhận nhà":"Pháp lý: HĐMB với CĐT, chưa bàn giao",
 lapnay:c.lapnay, rr:c.rr, vonNote:"Mua trực tiếp CĐT thường được vay tới 70%; mua chuyển nhượng thì tự vay, thế chấp HĐMB.", floors:FLT,
 cpsh:[60,"Phí quản lý sau khi nhận nhà, gửi xe, bảo trì nội thất."], cpshNote:"CĐT chưa công bố biểu phí dự án này. Liên hệ Nguyễn Tâm để được báo khi có.",
 risk:[...c.risk,{cash:"Trả thẳng: chia theo tiến độ, chỉ trả phần lớn khi đã có HĐMB hoặc văn bản chuyển nhượng có CĐT xác nhận.",loan:"Hết thời gian hỗ trợ lãi (nếu có) lãi thả nổi khoảng 13–16%/năm: tính trước khoản trả hằng tháng."},"So cùng loại căn giữa 5 dự án căn hộ trong The Global City trước khi cọc.","Hỏi giá đã gồm VAT, kinh phí bảo trì 2% chưa."]
});
const HD = (t,o) => [76,t+" Tin rao và trang dự án ghi sở hữu lâu dài. Chưa có sổ: xem HĐMB, bảo lãnh ngân hàng.",[["Hình thức","HĐMB với CĐT hoặc chuyển nhượng HĐMB"],["Bàn giao",o]]];

window.DXT_HCM = {wait, payDev};
/* dự án mới trong khu: thêm vào danh sách trước khi dựng hồ sơ */
const MPP = get("mpp"); MPP.parent = "tgc"; MPP.tag = "TGC"; get("tgc").tag = "TGC";
for(const [id,name,alias] of [
 ["lmt","Lumière Midtown",["lumiere midtown","midtown","lumiere global city"]],
 ["mgv","Masteri Grand View",["masteri grand view","grand view","toa spark","toa glow"]],
 ["mcc","Masteri Cosmo Central",["masteri cosmo central","cosmo central","ct3","ct4"]],
 ["ct2","Masteri CT2 (The Global City)",["ct2","masteri ct2","global city ct2"]]]){
 if(!get(id)) P.push({id, parent:"tgc", tag:"TGC", name, place:MPP.place, conf:"Trung bình", alias, q15:clone(MPP.q15||{}), s:clone(MPP.s)});
 for(const k of ["cl","views"]) if(DEEP[k]&&DEEP[k].tgc) DEEP[k][id] = DEEP[k].tgc;
 const ct = DEEP.city&&DEEP.city.hcm; if(ct&&!ct.includes(id)) ct.push(id);
}
const KM = id => ["mgv","lmt","mpp","mcc","ct2"].filter(k=>k!==id).map(k=>[k,null]).concat([["lrs",3.7],["mtd",5]]);
const KH5 = [48,"Trong khu có 5 dự án căn hộ của cùng CĐT, nhận nhà nối nhau từ 2026 tới 2029: người mua có nhiều căn thay thế."];
const WHG = wh(["nhà đầu tư, người trẻ thu nhập khá làm ở Thủ Thiêm, An Phú.","người trẻ thu nhập khá làm ở Thủ Thiêm, An Phú."],"gia đình trẻ thu nhập khá, muốn ở phía Đông gần trung tâm.","gia đình tài chính tốt, cần căn rộng, trường quốc tế gần.");
const gc = c => build(Object.assign({dev:DM, cdt:MS, area:"căn hộ trong The Global City và lân cận", km:KM(c.id), so:"", ...GC, ...WHG, khan:KH5, fee:null,
 cat:null}, c));

gc({id:"mgv", name:"Masteri Grand View", short:"Grand View",
 ho:"đang bàn giao từ 12/2026", hoShort:"theo tin rao và báo chí; có tin ghi quý I/2027", hoNote:"Cất nóc 29/1/2026; báo chí 21/12/2026 ghi đang bước vào bàn giao, nhiều tin rao ghi nhận nhà ngay, có tin ghi quý I/2027. Liên hệ Nguyễn Tâm để được xác nhận mốc đúng căn.",
 alt:"Masteri Cosmo Central cùng khu nếu chờ được tới 2028",
 zone:"2 tháp Spark và Glow, 5 tầng đế và 20 tầng ở, 616 căn, 8 căn mỗi sàn, nhận nhà sớm nhất trong các dự án căn hộ The Global City",
 towers:TW([["SP","Tháp Spark","20 tầng ở, 8 căn mỗi sàn","Tháp Spark, 8 căn mỗi sàn, nhiều căn góc."],["GL","Tháp Glow","20 tầng ở, 8 căn mỗi sàn","Tháp Glow, 8 căn mỗi sàn, nhiều căn góc."]],ROWS.mgv,"2PN+ góc nhìn kênh nhạc nước, tầng trung",F_GC,{"1BR+":{note:"Tin rao ghi tặng gói nội thất 200 triệu."},"2BR+":{note:"Tin rao ghi tặng gói nội thất 300 triệu."},"4BR":{note:"1 căn sân vườn 175 m² rao 27 tỷ."}}),
 xd:[86,"Mới hoàn thành, chuẩn Masteri; chỉ 8 căn mỗi sàn nên hành lang thoáng. Kiểm tra kỹ khi nhận nhà.",[["Mật độ","8 căn mỗi sàn"]]], noi:[84,"Hồ bơi, gym, sân vườn trên khối đế; đi bộ ra City Park, kênh nhạc nước."],
 gia:[56,"Giá rao 12/2026 khoảng 95–142 triệu/m²: 2PN+ khoảng 8,83–10 tỷ. Ngang Masteri Thảo Điền về đơn giá nhưng nhà mới hoàn toàn."], giaBig:"3PN, 4PN khoảng 109–142 tr/m², 3 trong 8 tin cắt lỗ.",
 tk:[58,"Khoảng 36 tin bán, 17 tin cho thuê đọc được; nhận nhà rồi nên dễ bán hơn các dự án còn chờ."], nice2:"2PN+ góc nhìn kênh nhạc nước, tầng trung",
 tang:[64,"Nhìn 3–5 năm tới: khu đông dần khi trung tâm thương mại, trường học mở; các dự án cùng khu ra sau là sức ép giá.",[["Trung tâm thương mại trong khu","chưa mở (12/2026)"]]], giugia:[60,"5 tin cắt lỗ trong 26 tin đọc được, nhiều nhất ở 3PN: đợt nhận nhà có người bán ra, trả giá được."],
 buy:[["ok","2PN+ 80–82 m² khoảng 8,83–10 tỷ (110–125 tr/m²): nhận nhà ngay, 4 tin cho thuê 18–22 triệu."],["warn","1PN+ 57–58 m² khoảng 5,44–7,3 tỷ: giá lệch nhiều, 6 tin cho thuê 14–16 triệu."],["warn","3PN 113,5 m² khoảng 12,4–15,8 tỷ: 2/5 tin cắt lỗ, trả giá mạnh."],["warn","4PN khoảng 17–20 tỷ: tệp mua hẹp."]], risk:[], pick:"2PN+ góc nhìn kênh nhạc nước, tầng trung, giá dưới 9,2 tỷ, có gói nội thất.",
 src:[SB("Masteri Grand View","masteri-grand-view"),...S_GC,TV("Masteri Grand View","masteri-grand-view-5815.html"),S_VNN],
 s:S([56,"Giá rao 95–142 tr/m².",[["2PN+","8,83–10 tỷ"],["3PN","12,4–15,8 tỷ"]]],[52,"616 căn, cùng khu còn 4 dự án.",[["Tin rao bán","khoảng 36 tin"]]],[58,"Nhận nhà rồi nên dễ bán hơn.",[["Tin cho thuê","khoảng 17 tin"]]],[64,"Tiện ích khu đang mở dần.",[["Cao tốc Long Thành","đang khai thác"]]],[68,"2PN+ góc.",[["2PN+","80–82 m²"]]],[78,"Đang nhận nhà, chưa có sổ.",[["Tình trạng","đang bàn giao"]]],[40,"Tiền thuê thấp so với giá mua.",[LAI]]),
 big:"CÂN NHẮC, chọn đúng căn: 2PN+ nhận nhà ngay, giá dưới 9,2 tỷ, vay ít.", text:"Dự án căn hộ nhận nhà sớm nhất The Global City, 8 căn mỗi sàn. Khu còn mới, có tin cắt lỗ nên trả giá được.",
 fit:fit("Có cửa nếu mua dưới giá HĐMB, giữ qua 2028.","Đã có tin thuê thật, tiền thuê còn thấp so với giá mua.","Hợp: ở được ngay, nhà mới, gần Thảo Điền.","Được, chọn căn góc."),
 pbuy:[["ok","2PN+ nhận nhà ngay."],["warn","3PN, 4PN: trả giá mạnh."]], prisk:["Cùng khu còn 4 dự án ra sau.","Tiện ích lớn chưa mở hết."],
 sale:36, rentN:17, u:{"1PN":{p:[5.44,7.3],r:[14,16],k:"warn"},"2PN":{p:[8.83,10],r:[18,22],k:"ok"},"3PN":{p:[12.4,15.77],r:[28,35],k:"warn"}},
 extra:Object.assign({hoTxt:"Đang bàn giao từ 12/2026, chưa có sổ"}, wait({name:"Masteri Grand View",paid:0.3,hand:1,now:true,perks:["Tin rao ghi tặng gói nội thất 200–500 triệu tùy căn: hỏi còn áp dụng không"],ck:"tin rao ghi chiết khấu tới 15%",phap:[80,"Đang nhận nhà, chưa có sổ: mua của CĐT hoặc chuyển nhượng HĐMB có CĐT xác nhận.",[["Hình thức","HĐMB hoặc chuyển nhượng HĐMB"]]],
  lapnay:[64,"Đang nhận nhà từ 12/2026, cư dân mới về, năm đầu còn thưa."], rr:[78,"Đang nhận nhà: kiểm tra căn đã bàn giao chưa, chất lượng hoàn thiện, khoản vay của bên bán."], risk:["Hỏi biên bản bàn giao, thời gian miễn phí quản lý còn lại của căn."]}))});

gc({id:"lmt", name:"Lumière Midtown", short:"Midtown",
 ho:"dự kiến 10/2027", hoShort:"theo trang dự án, có thể dời", hoNote:"Trang dự án ghi dự kiến 10/2027. Liên hệ Nguyễn Tâm để được cập nhật mốc.",
 alt:"Masteri Park Place hoặc Masteri Cosmo Central cùng khu, đơn giá thấp hơn",
 zone:"2 tòa, 808 căn, 2 hầm, 4 tầng đế, 23 tầng ở (nguồn khác ghi 27 tầng), ra mắt 5/2025, dòng cao nhất The Global City. CĐT đang bán",
 towers:{MT:T("2 tòa Lumière Midtown","808 căn, dòng Lumière","2 tòa Lumière Midtown; tin rao không ghi rõ tòa nên dùng chung khoảng giá cả dự án.","2PN+ góc nhìn kênh nhạc nước, tầng trung",mk(ROWS.lmt,"",{"4BR":{note:"Có duplex 162 m² 23–24 tỷ, penthouse 256–262 m² 43,2–52,8 tỷ."}}),F_GC)},
 xd:[84,"Dòng Lumière, bàn giao hoàn thiện: xem danh mục vật liệu trong HĐMB. Chưa bàn giao nên chưa kiểm chứng."], noi:[84,"Hồ bơi, gym, vườn trên khối đế; cạnh kênh nhạc nước và trung tâm thương mại của khu."],
 gia:[42,"Giá rao 12/2026 khoảng 132–172 triệu/m², cao nhất The Global City, gần bằng Lumière Riverside đã có sổ (138–192)."], giaBig:"4PN khoảng 136–137 tr/m², 3/4 tin cắt lỗ.",
 tk:[46,"Khoảng 29 tin bán; chưa nhận nhà, bán lại phải cạnh tranh với hàng CĐT."], nice2:"2PN+ góc nhìn kênh nhạc nước, tầng trung",
 tang:[60,"Nhìn 3–5 năm tới: giá vào đã cao nhất khu, cần trung tâm thương mại và trường học mở đúng hẹn mới có biên tăng."], giugia:[56,"4 tin cắt lỗ trong 23 tin đọc được, 3 tin ở dòng 4PN: chưa giữ giá trước khi nhận nhà."],
 buy:[["warn","2PN+ 65,5–76,4 m² khoảng 9,39–11,56 tỷ: chỉ khi cần dòng Lumière và chờ được tới 2027."],["warn","1PN+ khoảng 7,3–8,3 tỷ: đơn giá cao nhất dự án."],["warn","4PN khoảng 18,8–19 tỷ: đa số tin cắt lỗ, trả giá mạnh."]], risk:["Giá gần bằng Lumière Riverside đã có sổ: so 2 dự án trước khi cọc."], pick:"2PN+ góc nhìn kênh nhạc nước, giá quanh 9,4–10 tỷ đã trừ chiết khấu.",
 src:[SB("Lumière Midtown","lumiere-midtown"),["Cafeland – Lumière Midtown","https://cafeland.vn/du-an/lumiere-midtown-phan-khu-cao-tang-tai-the-global-city-4486.html"],...S_GC],
 s:S([42,"Giá rao 132–172 tr/m², cao nhất khu.",[["2PN+","9,39–11,56 tỷ"]]],[54,"808 căn.",[["Tin rao bán","khoảng 29 tin"]]],[46,"Chưa nhận nhà, bán lại khó.",[["Bàn giao","dự kiến 10/2027"]]],[60,"Tiện ích khu đang mở dần.",[["Cao tốc Long Thành","đang khai thác"]]],[58,"2PN+ góc.",[["2PN+","65,5–76,4 m²"]]],[76,"HĐMB, chưa bàn giao.",[["Tình trạng","dự kiến 10/2027"]]],[24,"Chưa có tiền thuê.",[LAI]]),
 big:"CÂN NHẮC, chọn đúng căn: 2PN+ để ở, vốn tự có, chờ được tới cuối 2027.", text:"Dòng cao nhất The Global City. Giá gần bằng dự án hạng sang đã có sổ ở An Phú nên phải so kỹ.",
 fit:fit("Biên tăng mỏng vì giá vào cao.","Chưa phù hợp: chưa bàn giao, chưa có giá thuê.","Hợp người thích dòng Lumière, chờ được.","Chỉ khi dùng vốn tự có."),
 pbuy:[["warn","2PN+ để ở."],["warn","4PN: nhiều tin cắt lỗ."]], prisk:["Giá cao nhất khu.","Chưa bàn giao."],
 sale:29, rentN:0, u:{"1PN":{p:[7.3,8.27],k:"warn"},"2PN":{p:[9.39,11.56],k:"warn"},"3PN":{p:[13.42,13.5],k:"warn"}},
 extra:wait({name:"Lumière Midtown",paid:0.3,hand:9,perks:["Tin rao ghi chiết khấu 12–15%: xin phiếu tính giá đúng căn"],ck:"tin rao ghi chiết khấu 12–15%, nhiều giá đã trừ sẵn",phap:HD("Đang xây, bán bằng HĐMB.","dự kiến 10/2027"),
  lapnay:[36,"Chưa bàn giao (dự kiến 10/2027): chưa ở ngay được."], rr:[68,"Đánh giá tại thời điểm nhận nhà (dự kiến 10/2027). Rủi ro chính: tiến độ, giá lúc nhận nhà."], risk:["Xem văn bản đủ điều kiện bán, thư bảo lãnh ngân hàng và HĐMB trước khi trả quá 5% giá căn."]})});

gc({id:"mpp", name:"Masteri Park Place", short:"Park Place",
 ho:"dự kiến quý I/2028", hoShort:"theo trang dự án, tin rao", hoNote:"Trang dự án, tin rao ghi quý I/2028. Liên hệ Nguyễn Tâm để được cập nhật mốc.",
 alt:"Masteri Grand View cùng khu nếu cần nhận nhà ngay",
 zone:"4 tòa 24–27 tầng, 1.728 căn (nguồn khác ghi 30 tầng, khoảng 1.600 căn), cạnh kênh nhạc nước, ra mắt 10/2025. CĐT đang bán",
 towers:{PP:T("4 tòa Masteri Park Place","1.728 căn, cạnh kênh nhạc nước","4 tòa cạnh kênh nhạc nước; tin rao ít khi ghi rõ tòa nên dùng chung khoảng giá cả dự án.","2PN+ góc nhìn kênh nhạc nước, tầng trung",mk(ROWS.mpp),F_GC)},
 xd:[80,"Chuẩn Masteri, chưa bàn giao nên chưa kiểm chứng: xem danh mục vật liệu trong HĐMB."], noi:[84,"Hồ bơi, gym, vườn nội khu; cạnh kênh nhạc nước, đi bộ ra City Park."],
 gia:[52,"Giá rao 12/2026 khoảng 103–133 triệu/m², ngang Masteri Cosmo Central; giá thấp thường là giá đã trừ chiết khấu trả sớm."], giaBig:"3PN khoảng 111–133 tr/m².",
 tk:[46,"Khoảng 38 tin bán, đa phần hàng CĐT: bán lại sớm phải cạnh tranh với chính CĐT."], nice2:"2PN+ góc nhìn kênh nhạc nước, tầng trung",
 tang:[62,"Nhìn 3–5 năm tới: nhận nhà lúc tiện ích khu đã rõ hơn; nguồn cung cùng khu lớn kìm giá."], giugia:[58,"2 tin cắt lỗ trong 33 tin đọc được; khu còn ra hàng nên giá chưa ổn định."],
 buy:[["warn","2PN+ 74–80 m² khoảng 7,95–10,3 tỷ: chọn căn nhìn kênh nhạc nước, so giá sau chiết khấu."],["warn","1PN+ khoảng 6,14–6,63 tỷ: tổng tiền thấp nhất dự án."],["warn","3PN khoảng 10,9–12,7 tỷ: để ở lâu dài."]], risk:["Xem văn bản đủ điều kiện bán, thư bảo lãnh ngân hàng và HĐMB trước khi trả quá 5% giá căn."], pick:"2PN+ góc nhìn kênh nhạc nước, giá quanh 8,3–9 tỷ đã trừ chiết khấu.",
 src:[SB("Masteri Park Place","masteri-park-place"),["Cafeland – Masteri Park Place, The Global City","https://cafeland.vn/du-an/phan-khu-masteri-park-place-the-global-city-tphcm-4713.html"],...S_GC],
 s:S([52,"Giá rao 103–133 tr/m².",[["2PN+","7,95–10,3 tỷ"]]],[48,"1.728 căn, cùng khu còn 4 dự án.",[["Tin rao bán","khoảng 38 tin"]]],[46,"Chưa nhận nhà, bán lại khó.",[["Bàn giao","dự kiến quý I/2028"]]],[62,"Tiện ích khu đang mở dần.",[["Cao tốc Long Thành","đang khai thác"]]],[62,"2PN+ nhiều căn để chọn.",[["2PN+","74–80 m²"]]],[76,"HĐMB, chưa bàn giao.",[["Tình trạng","dự kiến quý I/2028"]]],[24,"Chưa có tiền thuê.",[LAI]]),
 big:"CÂN NHẮC, chọn đúng căn: 2PN+ nhìn kênh nhạc nước, để ở, chờ được tới 2028.", text:"Vị trí đẹp cạnh kênh nhạc nước, có hỗ trợ lãi khi mua CĐT. Phải chờ tới 2028, cùng khu nhiều căn thay thế.",
 fit:fit("Trông vào tiện ích khu mở đúng hẹn, giữ qua 2028.","Chưa phù hợp: chưa bàn giao, chưa có giá thuê.","Hợp nếu chờ được tới 2028.","Chỉ khi dùng vốn tự có."),
 pbuy:[["warn","2PN+ để ở."],["warn","Vay nhiều: chờ lâu, lãi cao sau hỗ trợ."]], prisk:["Chưa bàn giao.","Cùng khu nhiều dự án."],
 sale:38, rentN:0, u:{"1PN":{p:[6.14,6.63],k:"warn"},"2PN":{p:[7.95,10.3],k:"warn"},"3PN":{p:[10.9,12.73],k:"warn"}},
 extra:wait({name:"Masteri Park Place",paid:0.3,hand:14,zero:21,zeroTxt:"lãi 0% tới 31/10/2028",perks:["Tin rao ghi lãi 0% tới 31/10/2028, chiết khấu 12–14%: hai ưu đãi có thể không cộng nhau"],ck:"tin rao ghi chiết khấu 12–14%, nhiều giá đã trừ sẵn",phap:HD("Đang xây, bán bằng HĐMB.","dự kiến quý I/2028"),
  lapnay:[32,"Chưa bàn giao (dự kiến quý I/2028): chưa ở ngay được."], rr:[66,"Đánh giá tại thời điểm nhận nhà (dự kiến quý I/2028). Rủi ro chính: tiến độ, giá lúc nhận nhà."], risk:["Xem văn bản đủ điều kiện bán, thư bảo lãnh ngân hàng và HĐMB trước khi trả quá 5% giá căn."]})});

gc({id:"mcc", name:"Masteri Cosmo Central", short:"Cosmo Central",
 ho:"dự kiến quý II/2028 – quý I/2029", hoShort:"Nexus quý II/2028, khu còn lại quý I/2029, theo chính sách dự kiến 11–12/2026", hoNote:"Chính sách dự kiến 11–12/2026 ghi phân khu Nexus quý II/2028, khu còn lại quý I/2029; trang môi giới ghi hoàn thành 2028. Liên hệ Nguyễn Tâm để được cập nhật mốc.",
 alt:"Masteri Grand View cùng khu nếu cần nhận nhà ngay",
 zone:"6 tòa 19–29 tầng, tên pháp lý CT3–CT4, ra mắt 15/1/2026, dự án nhiều căn để chọn nhất The Global City. CĐT đang bán",
 towers:{CC:T("6 tòa Masteri Cosmo Central","19–29 tầng, tên pháp lý CT3–CT4","6 tòa 19–29 tầng; tin rao ít khi ghi rõ tòa nên dùng chung khoảng giá cả dự án.","2PN+ góc nhìn City Park hoặc nhạc nước, tầng trung",mk(ROWS.mcc),F_GC)},
 xd:[80,"Chuẩn Masteri, tin rao ghi bàn giao nội thất liền tường; chưa bàn giao nên chưa kiểm chứng."], noi:[84,"Hồ bơi, gym, vườn nội khu; gần City Park và kênh nhạc nước."],
 gia:[54,"Giá rao 12/2026 khoảng 106–131 triệu/m²: 2PN+ khoảng 8–9,83 tỷ, thấp hơn Lumière Midtown khoảng 20%."], giaBig:"3PN, 4PN khoảng 114–131 tr/m².",
 tk:[46,"Khoảng 46 tin bán, đa phần hàng CĐT: bán lại sớm phải cạnh tranh với chính CĐT."], nice2:"2PN+ góc nhìn City Park hoặc nhạc nước, tầng trung",
 tang:[62,"Nhìn 3–5 năm tới: nhận nhà lúc tiện ích khu đã rõ hơn; nguồn cung cùng khu lớn kìm giá."], giugia:[56,"3 tin cắt lỗ trong 34 tin đọc được dù mới ra mắt đầu 2026: giá chưa ổn định."],
 buy:[["warn","2PN+ 73–82 m² khoảng 8–9,83 tỷ: nhiều căn để chọn, so giá sau chiết khấu."],["warn","1PN+ 47–56 m² khoảng 5,61–6,68 tỷ: tổng tiền vừa, 1/8 tin cắt lỗ."],["warn","3PN 94–99 m² khoảng 11,2–12 tỷ: để ở lâu dài."]], risk:["Xem văn bản đủ điều kiện bán, thư bảo lãnh ngân hàng và HĐMB trước khi trả quá 5% giá căn."], pick:"2PN+ góc nhìn City Park, giá quanh 8–8,8 tỷ đã trừ chiết khấu.",
 src:[SB("Masteri Cosmo Central","masteri-cosmo-central"),TV("Masteri Cosmo Central","masteri-cosmo-central-the-global-city-8506.html"),...S_GC],
 s:S([54,"Giá rao 106–131 tr/m².",[["2PN+","8–9,83 tỷ"]]],[46,"6 tòa, cùng khu còn 4 dự án.",[["Tin rao bán","khoảng 46 tin"]]],[46,"Chưa nhận nhà, bán lại khó.",[["Bàn giao","dự kiến 2028"]]],[62,"Tiện ích khu đang mở dần.",[["Cao tốc Long Thành","đang khai thác"]]],[64,"1PN+, 2PN+ nhiều căn để chọn.",[["2PN+","73–82 m²"]]],[76,"HĐMB, chưa bàn giao.",[["Tình trạng","dự kiến 2028"]]],[24,"Chưa có tiền thuê.",[LAI]]),
 big:"CÂN NHẮC, chọn đúng căn: 2PN+ để ở, vay ít, chờ được tới 2028.", text:"Nhiều căn để chọn nhất The Global City, có hỗ trợ lãi khi mua CĐT. Mốc nhận nhà 2028 chưa được CĐT xác nhận.",
 fit:fit("Trông vào tiện ích khu mở đúng hẹn, giữ qua 2028.","Chưa phù hợp: chưa bàn giao, chưa có giá thuê.","Hợp nếu chờ được tới 2028.","Chỉ khi dùng vốn tự có."),
 pbuy:[["warn","2PN+ để ở."],["warn","Vay nhiều: chờ lâu, lãi cao sau hỗ trợ."]], prisk:["Chưa bàn giao, mốc chưa chính thức.","Cùng khu nhiều dự án."],
 sale:46, rentN:0, u:{"1PN":{p:[5.61,6.68],k:"warn"},"2PN":{p:[8,9.83],k:"warn"},"3PN":{p:[11.23,11.96],k:"warn"}},
 extra:wait({name:"Masteri Cosmo Central",paid:0.3,hand:20,zero:26,zeroTxt:"lãi 0% tới 28/3/2029",perks:["Tin rao ghi lãi 0% tới 28/3/2029, chiết khấu 12–16,5%: hai ưu đãi có thể không cộng nhau","Có tin ghi đóng 15% là ký HĐMB"],ck:"tin rao ghi chiết khấu 12–16,5%, nhiều giá đã trừ sẵn",phap:HD("Đang xây, bán bằng HĐMB.","dự kiến 2028, chưa chính thức"),
  lapnay:[30,"Chưa bàn giao (dự kiến 2028): chưa ở ngay được."], rr:[64,"Đánh giá tại thời điểm nhận nhà (dự kiến 2028, CĐT chưa công bố). Rủi ro chính: tiến độ, giá lúc nhận nhà."], risk:["Xem văn bản đủ điều kiện bán, thư bảo lãnh ngân hàng và HĐMB trước khi trả quá 5% giá căn."]})});

gc({id:"ct2", name:"Masteri CT2 (The Global City)", short:"CT2",
 ho:"dự kiến quý III/2029", hoShort:"mới ra mắt 11/12/2026; theo chính sách dự kiến", hoNote:"Chính sách dự kiến 12/2026 ghi quý III/2029; trang môi giới ghi 2029. Liên hệ Nguyễn Tâm để được cập nhật mốc.",
 alt:"Masteri Cosmo Central cùng khu, nhận nhà sớm hơn",
 zone:"2 tòa 25–26 tầng, 592 căn, ra mắt 11/12/2026; CT2 là tên lô, chưa rõ tên thương mại. Chưa có bảng giá, chính sách chính thức: giá là giá dự kiến theo tin rao",
 towers:{C2:T("2 tòa CT2","592 căn, có Studio, giá dự kiến","2 tòa 25–26 tầng, 592 căn. Diện tích trên tin là tim tường; thông thủy Studio 25–26, 1PN 38–45, 2PN 60–66, 3PN 79–93, 4PN 99–112 m².","2PN+ nhìn kênh nhạc nước, tầng trung",mk(ROWS.ct2,"",Object.fromEntries(Object.keys(ROWS.ct2).map(k=>[k,{k:"warn",note:"Giá dự kiến, chưa có bảng giá chính thức."}]))),F_GC)},
 xd:[78,"Mới ra mắt, chưa xây xong: chờ danh mục vật liệu trong HĐMB."], noi:[80,"Tiện ích riêng theo thiết kế; dùng chung City Park, kênh nhạc nước của khu."],
 gia:[58,"Giá dự kiến 12/2026 khoảng 81–105 triệu/m², thấp nhất The Global City, tính theo diện tích tim tường: quy ra thông thủy thì cao hơn."], giaBig:"4PN khoảng 8,6 tỷ, đơn giá thấp nhất dự án.",
 tk:[40,"Khoảng 121 tin rao, toàn hàng sắp bán: chưa có người mua lại thật."], nice2:"2PN+ nhìn kênh nhạc nước, tầng trung",
 tang:[60,"Nhìn 3–5 năm tới: giá vào thấp nhất khu nhưng nhận nhà muộn nhất, phải giữ qua 2029."], giugia:[52,"Chưa có giá giao dịch nào để đánh giá giữ giá."],
 buy:[["warn","2PN+ 71 m² (tim tường) khoảng 5,73–6,45 tỷ: tổng tiền thấp nhất khu cho căn 2 phòng ngủ."],["warn","Studio khoảng 2,5–2,83 tỷ, 1PN+ khoảng 3,9–4,1 tỷ: tổng tiền thấp, chờ tới 2029."],["warn","3PN khoảng 8–8,5 tỷ: chờ bảng giá chính thức rồi so."]], risk:["Chưa có bảng giá chính thức: tiền đặt chỗ phải ghi rõ điều kiện hoàn lại.","So giá theo m² thông thủy, không theo tim tường."], pick:"2PN+ nhìn kênh nhạc nước, chốt sau khi có bảng giá chính thức.",
 src:[SB("Masteri CT2","masteri-ct2"),["Cafeland – Masteri CT2","https://cafeland.vn/du-an/masteri-ct2-the-global-city-6710.html"],S_VNN,...S_GC],
 s:S([58,"Giá dự kiến 81–105 tr/m² (tim tường).",[["2PN+","5,73–6,45 tỷ"],["Studio","2,5–2,83 tỷ"]]],[46,"592 căn, cùng khu còn 4 dự án.",[["Tin rao bán","khoảng 121 tin"]]],[40,"Mới ra mắt, chưa có người mua lại.",[["Bàn giao","dự kiến 2029"]]],[60,"Tiện ích khu đang mở dần.",[["Cao tốc Long Thành","đang khai thác"]]],[62,"Có Studio, tổng tiền thấp.",[["Studio","28,5–30 m²"]]],[66,"Mới ra mắt, xem điều kiện bán.",[["Tình trạng","chưa có bảng giá chính thức"]]],[20,"Chưa có tiền thuê.",[LAI]]),
 big:"CÂN NHẮC, chọn đúng căn: chờ bảng giá chính thức rồi mới chốt.", text:"Tổng tiền thấp nhất The Global City, nhưng mới ra mắt, chưa có bảng giá chính thức và nhận nhà muộn nhất khu.",
 fit:fit("Giá vào thấp nhất khu, phải giữ qua 2029.","Chưa phù hợp: chưa bàn giao, chưa có giá thuê.","Chỉ hợp nếu chờ được tới 2029.","Chờ bảng giá chính thức."),
 pbuy:[["warn","2PN+ sau khi có bảng giá."],["warn","Studio, 1PN+: chờ lâu."]], prisk:["Chưa có bảng giá chính thức.","Nhận nhà muộn nhất khu."],
 sale:121, rentN:0, u:{"Studio":{p:[2.5,2.83],k:"warn"},"1PN":{p:[3.9,4.1],k:"warn"},"2PN":{p:[5.73,6.45],k:"warn"},"3PN":{p:[8.02,8.5],k:"warn"}},
 extra:Object.assign(wait({name:"Masteri CT2",paid:0.3,hand:30,zero:30,zeroTxt:"lãi 0% tới khi nhận nhà, vay 70%",perks:["Tin rao ghi chiết khấu 14–18%, vay 70% lãi 0% tới nhận nhà: CĐT chưa công bố chính thức"],ck:"tin rao ghi chiết khấu 14–18%, chưa chính thức",
  phap:[66,"Mới ra mắt 11/12/2026: chưa kiểm chứng được văn bản đủ điều kiện bán. Chỉ trả tiền đặt chỗ có điều kiện hoàn lại rõ ràng.",[["Tình trạng","mới ra mắt"],["Bàn giao","dự kiến 2029"]]],
  lapnay:[26,"Chưa bàn giao (dự kiến 2029): chưa ở ngay được."], rr:[56,"Nhận nhà dự kiến 2029, mốc và giá đều chưa chính thức. Rủi ro chính: thời gian chờ dài, giá có thể đổi khi ra bảng giá."], risk:["Yêu cầu xem văn bản đủ điều kiện bán trước khi trả tiền cọc.","Chưa có bảng giá chính thức: tiền đặt chỗ phải ghi rõ điều kiện hoàn lại.","So giá theo m² thông thủy, không theo tim tường."]}),
  {dtWord:"tim tường (theo tin rao)", hoTxt:"Mới ra mắt, dự kiến nhận nhà 2029", resale:"Giá là giá dự kiến môi giới đăng trên tin rao, có thể đổi khi CĐT ra bảng giá: hỏi giá theo m² thông thủy, đã gồm VAT, bảo trì chưa."})});

/* The Global City: phiếu mẹ là thấp tầng SOHO, SOLA; căn hộ mở từ ô chọn dự án */
const tgc = get("tgc"), F_GL = [["Trục chính, gần nhạc nước, trung tâm thương mại",88,"kinh doanh tốt nhất khu"],["Mặt sông, kênh, hồ bơi",90,"đẹp nhất với biệt thự"],["Đường nội khu",74,"giá mềm hơn"]];
const S_TL = [["Batdongsan – nhà phố, biệt thự The Global City (xem 24/12/2026)",BDS("ban-nha-biet-thu-lien-ke-the-global-city")],["Batdongsan – cho thuê The Global City",BDS("nha-dat-cho-thue-the-global-city")],S_MH,["SGGP – King's College Wimbledon khai giảng 8/2027 (12/05/2026)","https://www.sggp.org.vn/kings-college-wimbledon-tphcm-du-kien-khai-giang-vao-thang-8-2027-post852188.html"],["Đại lý – tiến độ từng phân khu The Global City (19/12/2026)","https://sggroup.com.vn/du-an/the-global-city/"]];
PR.tgc = ND.lowPr({name:"The Global City", pr:Object.assign({}, GC, {
 short:"Global City", twWord:"phân khu", devWord:DM, cdt:MS, chuky:HCM.chu, altTxt:"nhà phố Vinhomes Grand Park nếu cần tổng tiền thấp hơn", handover:"SOHO đã bàn giao; SOLA dự kiến quý IV/2026", handoverShort:"SOHO từ cuối 2023, có sổ từ 11/2024", handoverNote:"SOHO bàn giao từ cuối 2023, 30/11/2024 trao những sổ hồng đầu tiên. SOLA ra mắt 2/2025, dự kiến bàn giao quý IV/2026 tới 24/12/2026 chưa có thông tin bàn giao chính thức, có thể sang quý I/2027.",
 nearby:[{km:10,n:"Thấp tầng Vinhomes Grand Park",at:"Long Bình, Thủ Đức",st:"Đã bàn giao",m:[120,203],p2:null,tip:"Xa trung tâm hơn, đơn giá bằng khoảng một nửa."}],
 nbRead:"Đơn giá rao thấp tầng The Global City khoảng 284–420 tr/m² đất, gấp khoảng 2 lần Grand Park.",
 zone:"The Global City rộng 117,4 ha (Masterise Homes). Thấp tầng gồm nhà phố SOHO khoảng 16 ha, 915 căn (nguồn khác ghi hơn 400) và biệt thự SOLA khoảng 9,86 ha, 3 mặt sông", pm:[284,420], pmCmp:[284,420], pmNote:"đơn giá rao thấp tầng The Global City khoảng 284–420 triệu/m² đất (Batdongsan 24/12/2026)", pmTxt:"khoảng 284–420 tr/m² đất",
 giaMets:[["SOHO nhà phố 95 m² (rao)","khoảng 27–29 tỷ"],["SOLA liền kề 108–114 m² (rao)","khoảng 39,5–47,9 tỷ"],["SOLA song lập 152 m² (rao)","khoảng 57–59,6 tỷ"],["SOLA đơn lập 304 m² (rao)","khoảng 115–125 tỷ"]], rentNote:"Batdongsan 24/12/2026",
 towers:{
  SO:{name:"SOHO (nhà phố)",alias:["soho","soho global city","nha pho global city"],lo:true,per:0,short:"nhà phố 95 m², 5 tầng có thang máy, đã bàn giao",info:"Nhà phố 5 tầng có thang máy, đất phổ biến 95 m² (5x19 m), bàn giao từ cuối 2023, sổ hồng đầu tiên 30/11/2024.",nice2:"căn trục N2 đường 20 m, đã hoàn thiện, có thang máy",
   units:{"Shophouse":U([95,95],[27,29],"warn","Phần lớn tin 27–29 tỷ (284–305 tr/m² đất), nhiều tin ghi có sổ; 1 tin ghi cắt lỗ 10 tỷ vẫn rao 29 tỷ; cặp 190 m² 56 tỷ. 8 tin cho thuê nguyên căn 95–100 m² 20–50 triệu; căn góc 133–145 m² 40–85 triệu.",{r:[20,50],rn:8})},faces:F_GL},
  SL:{name:"SOLA (biệt thự ven sông)",alias:["sola global city","biet thu global city","the sola global"],lo:true,per:0,short:"liền kề, song lập, đơn lập 3 mặt sông",info:"Khu thấp tầng 3 mặt sông, ra mắt 2/2025, mốc bàn giao quý IV/2026, tới 24/12/2026 chưa có thông tin bàn giao chính thức, có thể sang quý I/2027.",nice2:"song lập 152 m² gần công viên ven sông",
   units:{"Liền kề":U([108,114],[39.5,47.9],"warn","108–114 m² phần lớn 39,5–47,9 tỷ, 1 tin 64,5 tỷ. Chưa có tin cho thuê."),
    "Song lập":U([152,152],[57,59.6],"warn","152 m² phần lớn 57–59,6 tỷ; 1 tin 51,9 tỷ, 1 tin trực diện hồ bơi 66,2 tỷ. Chưa có tin cho thuê."),
    "Đơn lập":U([304,304],[115,125],"warn","304 m² khoảng 115–125 tỷ (378–411 tr/m² đất). Chưa có tin cho thuê.")},faces:F_GL}},
 phap:[78,"SOHO đã bàn giao, có sổ từ 30/11/2024: xem sổ đúng căn. SOLA chưa có sổ: xem HĐMB, văn bản đủ điều kiện bán, biên bản bàn giao (nếu đã nhận nhà).",[["SOHO","mua lại, xem sổ"],["SOLA","HĐMB hoặc chuyển nhượng HĐMB"]]], gate:"Pháp lý: SOHO xem sổ, tình trạng thế chấp; SOLA xem HĐMB và văn bản đủ điều kiện bán trước khi đặt cọc", phapBadge:"Pháp lý: SOHO có sổ, SOLA theo HĐMB",
 xd:[76,"SOHO xây 5 tầng có thang máy, nhiều căn chủ đã hoàn thiện; SOLA mới xây xong hoặc sắp giao: xem thực tế căn."], noi:[80,"City Park 12–13 ha, kênh nhạc nước, đường nội khu rộng; SOLA có tiện ích ven sông riêng."], lapnay:[60,"SOHO ở và kinh doanh được ngay nhưng còn thưa; SOLA hỏi ngày nhận nhà."], cpsh:[60,"Thấp tầng: phí dịch vụ theo m² đất, chưa tìm được biểu phí; chi phí lớn là hoàn thiện, bảo trì nhà."],
 gia:[36,"Đơn giá đất 284–420 tr/m², thuộc nhóm cao phía Đông; SOHO từ khoảng 27 tỷ, SOLA từ khoảng 39,5 tỷ."], giaBig:"Biệt thự SOLA 57–125 tỷ, tệp mua rất hẹp.", tk:[42,"Khoảng 52 tin bán; người đủ tiền mua ít, bán có thể lâu."], khanTxt:[62,"SOLA ít căn, 3 mặt sông; SOHO nhiều căn giống nhau."], nice2:"SOHO trục đường 20 m đã hoàn thiện, giá quanh 27 tỷ",
 tang:[60,"Trông vào trung tâm thương mại 123.000 m², trường quốc tế mở đúng hẹn và cư dân căn hộ về từ 2026.",[["Trung tâm thương mại","chưa mở (12/2026)"]]], giugia:[52,"Có tin SOHO ghi cắt lỗ tới 10 tỷ: giá vào đợt đầu đã rất cao."],
 buy:[["warn","SOHO 95 m² khoảng 27–29 tỷ: có sổ, 8 tin cho thuê 20–50 triệu, tiền thuê thấp so với giá mua."],["warn","SOLA liền kề 108–114 m² khoảng 39,5–47,9 tỷ: hợp để ở, hỏi rõ ngày nhận nhà."],["warn","SOLA song lập, đơn lập 57–125 tỷ: tệp mua rất hẹp."]], pick:"SOHO trục đường 20 m, đã hoàn thiện, có sổ, giá quanh 27 tỷ; để ở thì SOLA liền kề gần công viên ven sông.", src:S_TL
})}, {}, HCM);
Object.assign(tgc, {conf:"Trung bình", src:S_TL, buy:PR.tgc.buy, alias:[...new Set([...(tgc.alias||[]),"soho global city","sola global city"])],
 big:"CÂN NHẮC, chọn đúng căn: SOHO có sổ quanh 27 tỷ, vốn tự có mạnh.", text:"Phiếu này chấm nhà phố SOHO, biệt thự SOLA. Vị trí tốt gần cao tốc Long Thành, nhưng giá đất cao và khu còn thưa người. Căn hộ xem từng dự án trong khu.",
 fit:fit("Trông vào trung tâm thương mại và cư dân căn hộ về.","SOHO có khách thuê, nhưng tiền thuê thấp so với giá mua.","SOLA hợp gia đình tài chính rất mạnh.","Chỉ khi dùng vốn tự có."),
 risk:["Tổng tiền rất lớn, ít người mua lại.","SOHO có tin cắt lỗ sâu."], comp:[["Thấp tầng Vinhomes Grand Park","Thấp tầng","120–203 tr/m² đất","thap","Xa trung tâm hơn, tổng tiền mềm hơn.","Long Bình, TP.HCM"]],
 s:S([36,"SOHO 284–305, SOLA khoảng 366–420 tr/m² đất.",[["SOHO 95 m²","27–29 tỷ"],["SOLA liền kề","39,5–47,9 tỷ"]]],[62,"SOLA ít căn, SOHO nhiều căn giống nhau.",[["Tin rao bán","khoảng 52 tin"]]],[42,"Ít người đủ tiền mua.",[["Tin rao bán","khoảng 52 tin"]]],[60,"Tiện ích khu đang mở dần.",[["Cao tốc Long Thành","đang khai thác"]]],[52,"SOHO dễ bán hơn biệt thự.",[["SOHO","95 m²"]]],[78,"SOHO có sổ, SOLA theo HĐMB.",[["SOHO","sổ đầu tiên 30/11/2024"]]],[24,"Tiền thuê thấp so với giá mua.",[LAI]]),
 u:{sale:52, rentN:21, units:{"Shophouse":{p:[27,29],r:[20,50],k:"warn"},"Liền kề":{p:[39.5,47.9],k:"warn"},"Song lập":{p:[57,59.6],k:"warn"},"Đơn lập":{p:[115,125],k:"warn"}}}});

/* ========== 3. THẢO ĐIỀN, AN PHÚ ========== */
build({id:"lrs", name:"Lumière Riverside", short:"Lumière Riverside", dev:DM, cdt:MS,
 ho:"đã bàn giao 2023, có sổ", hoShort:"bàn giao 9–12/2023, sổ từ 8/2024", hoNote:"Bàn giao 9–12/2023; 24/8/2024 trao 50 sổ hồng đầu tiên.",
 alt:"Masteri Thảo Điền cách khoảng 1,6 km nếu cần tổng tiền thấp hơn", area:"căn hộ quanh Thảo Điền, An Phú", km:[["mtd",1.6],["mgv",3.7],["lmt",3.7],["vgr",null]],
 zone:"Khoảng 1,9 ha, mật độ xây 35%, 2 tòa East (36 tầng), West (44 tầng), hơn 1.000 căn, cạnh ga metro An Phú. CĐT đã bán hết, chỉ còn mua lại",
 towers:TW([["E","Tòa East","36 tầng, 14 căn mỗi sàn","Tòa East 36 tầng, 14 căn mỗi sàn."],["W","Tòa West","44 tầng, 13–19 căn mỗi sàn","Tòa West 44 tầng, 13–19 căn mỗi sàn."]],ROWS.lrs,"2PN+ góc nhìn sông, tầng trung trở lên",[["Sông Sài Gòn, Landmark 81",92,"hiếm, giá cao nhất"],["Hồ bơi, vườn nội khu",84,"yên tĩnh"],["Thành phố, Thủ Thiêm",82,"thoáng"],["Xa lộ, metro trên cao",58,"thoáng nhưng ồn"],["Sát tòa đối diện",55,"ít riêng tư"]],{"3BR":{note:"Có penthouse 190–333 m² rao 70–72 tỷ."}}),
 so:"Đã có căn được cấp sổ từ 8/2024.", xd:[88,"Dòng Lumière hạng sang, mặt ngoài phủ cây xanh, đã ở khoảng 3 năm: nội thất còn mới.",[["Tuổi tòa nhà","khoảng 3 năm"]]],
 vitri:[86,"Mặt Xa lộ Hà Nội, An Phú, Thủ Đức. Ga metro An Phú khoảng 1,3 km, 4 phút lái xe; chợ Bến Thành khoảng 9,7 km, 25 phút (Google Maps).",[["Tới chợ Bến Thành","khoảng 9,7 km, 25 phút"],["Tới ga metro An Phú","khoảng 1,3 km, 4 phút"]]],
 center:{v:"Chợ Bến Thành khoảng 25 phút",s:"khoảng 9,7 km lái xe; có metro số 1"},
 infra:[["Metro","Ga An Phú, metro số 1",1.3,"run","chạy từ 12/2024, 4 phút lái xe"],CTL,LTH(35),["Thương mại","Vincom Mega Mall Thảo Điền",1.6,"run","trong khu Masteri Thảo Điền, 7 phút"],["Trường học","Các trường quốc tế Thảo Điền, An Phú",2,"run","khoảng 2 km"],TT4],
 ngoai:[88,"Khu Thảo Điền, An Phú: trường quốc tế, nhà hàng, cửa hàng; Vincom Mega Mall Thảo Điền cách khoảng 1,6 km. Sông Sài Gòn để ngắm, không phải chỗ tắm. The Global City cách 3,7 km, có City Park 12–13 ha và sân khấu nhạc nước.",[["Vincom Mega Mall Thảo Điền","khoảng 1,6 km, 7 phút"],["Ga metro An Phú","1,3 km, 4 phút"],["The Global City","3,7 km, 7 phút"]]],
 qh:[78,"Metro số 1 đã chạy, cao tốc Long Thành đang khai thác; cầu Thủ Thiêm 4 mới ở bước chuẩn bị."], noi:[88,"Hồ bơi, gym, phòng chờ, vườn trên cao; mật độ xây 35%."],
 cd:[84,"Cư dân thu nhập cao: chuyên gia nước ngoài, chủ doanh nghiệp, gia đình có con học trường quốc tế."], laptl:[84,"Thảo Điền, An Phú là nơi ở ưa thích của chuyên gia, nhu cầu ổn định."],
 fee:[[18000,22000],[60,"Phí quản lý tham khảo dự án Masterise cùng dòng, khoảng 18.000–22.000 đ/m²/tháng."]],
 gia:[44,"Giá rao 12/2026 khoảng 138–192 triệu/m², cao hơn Masteri Thảo Điền khoảng 60%."], giaBig:"3PN khoảng 163–180 tr/m².",
 tk:[70,"Khoảng 54 tin bán, 60 tin cho thuê: khách thuê nhiều, người mua lại ít hơn vì tổng tiền lớn."],
 ...wh(["nhà đầu tư cho chuyên gia thuê.","người độc thân, vợ chồng trẻ thu nhập cao."],"chuyên gia, gia đình thu nhập cao; nhà đầu tư giữ tài sản.","gia đình tài chính mạnh, có con học trường quốc tế."),
 khan:[74,"Hơn 1.000 căn, Thảo Điền ít đất cho dự án mới cùng chuẩn."], nice2:"2PN+ góc nhìn sông, tầng trung trở lên",
 tang:[62,"Nhìn 3–5 năm tới: hưởng metro số 1; giá vào đã cao nên tăng chậm.",[["Metro số 1","chạy từ 12/2024"]]], giugia:[80,"2 tin cắt lỗ trong 45 tin đọc được: giữ giá tốt."],
 buy:[["ok","2PN+ 69–76 m² khoảng 10–12,5 tỷ (138–174 tr/m²): 11 tin cho thuê 30–40 triệu, cao nhất nhóm Thảo Điền."],["warn","1PN+ khoảng 8,3–9,3 tỷ: đơn giá cao, 8 tin cho thuê 24–32 triệu."],["warn","3PN khoảng 15,5–17,6 tỷ: chỉ khi vốn tự có mạnh."]],
 risk:["Tổng tiền lớn: ít người mua lại khi cần bán gấp."], pick:"2PN+ góc nhìn sông, tầng trung, giá quanh 10–11 tỷ, vốn tự có là chính.",
 src:[SB("Lumière Riverside","lumiere-riverside"),SR("Lumière Riverside","lumiere-riverside"),["Cafeland – Lumière Riverside","https://cafeland.vn/du-an/lumiere-riverside-du-an-can-ho-tai-quan-2-2111.html"],S_MH],
 s:S([44,"Giá rao 138–192 tr/m², hạng sang.",[["2PN+","10–12,5 tỷ"],["3PN","15,5–17,6 tỷ"]]],[74,"Thảo Điền ít đất mới.",[["Tin rao bán","khoảng 54 tin"]]],[70,"Khách thuê nhiều.",[["Tin cho thuê","khoảng 60 tin"]]],[62,"Metro số 1 đã chạy.",[["Ga An Phú","1,3 km"]]],[72,"2PN+ nhiều căn để chọn.",[["2PN+","69–76 m²"]]],[88,"Đã bàn giao, có sổ.",[["Tình trạng","có sổ từ 8/2024"]]],[48,"Tiền thuê khá cho hạng sang, vẫn thấp hơn lãi vay.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+ bằng vốn tự có, giữ dài.", text:"Hạng sang cạnh metro, khách chuyên gia nhiều, giữ giá tốt. Điểm trừ là tổng tiền lớn, không hợp vay nhiều.",
 fit:fit("Giữ giá tốt, tăng chậm.","Hợp với 2PN+: tiền thuê thật 30–40 triệu.","Hợp người cần căn hạng sang ở Thảo Điền.","Hợp: tài sản hiếm, có sổ."),
 pbuy:[["ok","2PN+."],["warn","3PN, penthouse: tệp mua hẹp."]], prisk:["Tổng tiền lớn.","Vay nhiều sẽ âm dòng tiền."],
 sale:54, rentN:60, u:{"1PN":{p:[8.3,9.3],r:[24,32],k:"warn"},"2PN":{p:[10,12.5],r:[30,40],k:"ok"},"3PN":{p:[15.5,17.6],r:[43,55],k:"warn"}}});

const F_MT = [["Sông Sài Gòn, Landmark 81",92,"thoáng, giá cao nhất"],["Hồ bơi, công viên nội khu",84,"yên tĩnh"],["Thành phố, Thủ Thiêm",82,"thoáng"],["Xa lộ, metro trên cao",58,"thoáng nhưng ồn"],["Sát tòa đối diện",55,"ít riêng tư"]];
build({id:"mtd", name:"Masteri Thảo Điền", short:"Thảo Điền", dev:DM, cdt:MS,
 ho:"đã bàn giao từ 2016, có sổ", hoShort:"bàn giao từ quý IV/2016, sổ hồng từ 9/2017", hoNote:"Bàn giao từ quý IV/2016, có sổ hồng từ 9/2017.",
 alt:"Lumière Riverside cách 1,6 km nếu cần nhà mới hơn", area:"căn hộ quanh Thảo Điền và trung tâm", km:[["lrs",1.6],["vcp",4.4],["mgv",5],["vgr",6.3]],
 zone:"Khoảng 8 ha, 5 tòa T1–T5 cao 41–45 tầng, hơn 3.000 căn, có Vincom Mega Mall trong khu, cách ga metro Thảo Điền khoảng 1 km. CĐT đã bán hết, chỉ còn mua lại",
 towers:TW([["T1","Tòa T1","41–45 tầng","Tòa T1."],["T2","Tòa T2","41–45 tầng","Tòa T2."],["T3","Tòa T3","41–45 tầng","Tòa T3."],["T4","Tòa T4","41–45 tầng","Tòa T4."],["T5","Tòa T5","41–45 tầng","Tòa T5."]],ROWS.mtd,"2PN+ góc nhìn sông, tầng trung trở lên",F_MT),
 so:"Có sổ hồng từ 9/2017.", xd:[72,"Tòa đã ở khoảng 10 năm: kiểm tra thang máy, đường ống, nội thất cũ; tính thêm tiền sửa.",[["Tuổi tòa nhà","khoảng 10 năm"]]],
 vitri:[88,"159 Xa lộ Hà Nội, Thảo Điền. Ga metro Thảo Điền khoảng 1 km, 4 phút lái xe; chợ Bến Thành khoảng 8 km, 22 phút (Google Maps).",[["Tới chợ Bến Thành","khoảng 8 km, 22 phút"],["Tới ga metro Thảo Điền","khoảng 1 km đường xe chạy"]]],
 center:{v:"Chợ Bến Thành khoảng 22 phút",s:"khoảng 8 km lái xe; có metro số 1"},
 infra:[["Metro","Ga Thảo Điền, metro số 1",1,"run","chạy từ 12/2024, 4 phút lái xe"],["Thương mại","Vincom Mega Mall Thảo Điền",null,"run","dưới chân tòa"],["Thương mại","Estella Place",1.7,"run","6 phút lái xe"],["Trường học","Các trường quốc tế Thảo Điền, An Phú",2,"run","khoảng 2 km"],CTL,LTH(35)],
 ngoai:[92,"Vincom Mega Mall Thảo Điền ngay dưới tòa, Estella Place 1,7 km, nhiều trường quốc tế, nhà hàng, phòng khám trong khu Thảo Điền. Sông Sài Gòn để ngắm và đi dạo, không phải chỗ tắm.",[["Vincom Mega Mall Thảo Điền","dưới chân tòa"],["Estella Place","1,7 km, 6 phút"],["Ga metro Thảo Điền","khoảng 1 km"]]],
 qh:[78,"Metro số 1 đã chạy; hạ tầng quanh khu cơ bản hoàn chỉnh."], noi:[80,"Hồ bơi, gym, công viên nội khu, trung tâm thương mại dưới chân tòa."],
 cd:[84,"Cộng đồng quốc tế lâu năm: chuyên gia, giáo viên trường quốc tế, gia đình trẻ."], laptl:[86,"Nhu cầu ở Thảo Điền ổn định nhờ trường quốc tế và metro."],
 fee:[[18000,18000],[66,"Phí quản lý khoảng 18.000 đ/m²/tháng, cộng gửi xe, sửa nội thất đã cũ."]],
 gia:[60,"Giá rao 12/2026 khoảng 92–114 triệu/m²: thấp nhất nhóm căn hộ cạnh metro ở Thảo Điền, đổi lại tòa đã 10 năm."], giaBig:"3PN khoảng 94–105 tr/m², đơn giá thấp hơn 1PN.",
 tk:[82,"Khoảng 101 tin bán, 89 tin cho thuê: 2PN+ mua bán, có khách nhanh nhất nhóm phía Đông."],
 ...wh(["nhà đầu tư cho giáo viên, chuyên gia thuê.","người độc thân, vợ chồng trẻ làm ở trung tâm."],"gia đình trẻ, nhà đầu tư cho chuyên gia thuê.","gia đình có con học trường quốc tế."),
 khan:[66,"Thảo Điền ít dự án mới, nhưng trong dự án luôn có khoảng 100 căn rao."], nice2:"2PN+ góc nhìn sông, tầng trung trở lên; tránh căn sát metro trên cao",
 tang:[64,"Nhìn 3–5 năm tới: hưởng metro số 1 đông khách; tòa cũ dần nên tăng vừa phải.",[["Metro số 1","chạy từ 12/2024"]]], giugia:[74,"6 tin cắt lỗ trong 48 tin đọc được, chủ yếu 2PN+: giữ giá khá, có cửa trả giá."],
 buy:[["warn","2PN+ 67–75 m² khoảng 6,6–8 tỷ (92–114 tr/m²): 14 tin cho thuê 20–25 triệu, nhưng 5/30 tin cắt lỗ, chỉ mua khi trả được giá."],["ok","3PN 95–100 m² khoảng 9–10,5 tỷ: 8 tin cho thuê 30–50 triệu, hợp gia đình."],["warn","1PN+ khoảng 5,6–6 tỷ: ít tin, đơn giá cao hơn 2PN+."]],
 risk:["Tòa khoảng 10 năm: tính thêm tiền sửa nội thất, đường ống.","Căn quay ra metro trên cao ồn: xem nhà lúc tàu chạy."], pick:"2PN+ góc nhìn sông, tầng trung, giá quanh 6,8–7,3 tỷ, nội thất còn tốt.",
 src:[SB("Masteri Thảo Điền","masteri-thao-dien"),SR("Masteri Thảo Điền","masteri-thao-dien"),S_MH],
 s:S([60,"Giá rao 92–114 tr/m².",[["2PN+","6,6–8 tỷ"],["3PN","9–10,5 tỷ"]]],[66,"Thảo Điền ít dự án mới.",[["Tin rao bán","khoảng 101 tin"]]],[82,"Mua bán và cho thuê nhanh.",[["Tin cho thuê","khoảng 89 tin"]]],[64,"Metro số 1 đã chạy.",[["Ga Thảo Điền","khoảng 1 km"]]],[78,"2PN+ nhiều căn để chọn.",[["2PN+","67–75 m²"]]],[90,"Có sổ từ 2017.",[["Tình trạng","có sổ hồng"]]],[52,"Tiền thuê khá nhất nhóm cao cấp, vẫn thấp hơn lãi vay.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 3PN để ở; 2PN+ khi trả được giá, vay ít.", text:"Cân bằng tốt giữa metro, sổ rõ, nhiều khách và giá. Điểm trừ là tòa đã khoảng 10 năm.",
 fit:fit("Tăng đều theo metro, không nóng.","Hợp nhất nhóm: nhiều tin thuê thật, 2PN+ 20–25 triệu.","Hợp: trường quốc tế, trung tâm thương mại sát bên.","Hợp: có sổ, dễ bán lại."),
 pbuy:[["ok","3PN."],["warn","2PN+: có tin cắt lỗ, trả giá rồi mua."]], prisk:["Tòa đã khoảng 10 năm.","Căn sát metro ồn."],
 sale:101, rentN:89, u:{"1PN":{p:[5.6,6],r:[15,17],k:"warn"},"2PN":{p:[6.6,8],r:[20,25],k:"warn"},"3PN":{p:[9,10.5],r:[30,50],k:"ok"}}});

/* ========== 4. TRUNG TÂM ========== */
const F_VC = [["Sông Sài Gòn",92,"thoáng, giá cao nhất"],["Công viên ven sông 14 ha",90,"xanh, yên tĩnh"],["Landmark 81, thành phố",82,"thoáng"],["Đường Nguyễn Hữu Cảnh, Điện Biên Phủ",58,"thoáng nhưng ồn, bụi"],["Sát tòa đối diện",55,"ít riêng tư"]];
const VCN = " Tin rao ít khi ghi rõ tòa: dùng chung khoảng giá các tòa The Park, The Central, The Landmark.";
build({id:"vcp", name:"Vinhomes Central Park", short:"Central Park", tw:"phân khu", alias:["the park","the central","the landmark","landmark plus"],
 ho:"đã bàn giao 2016–2018", hoShort:"Landmark 81 hoàn thành 2018", hoNote:"Các tòa bàn giao khoảng 2016–2018, Landmark 81 hoàn thành 2018.",
 alt:"Masteri Thảo Điền cách 4,4 km nếu cần tổng tiền thấp hơn", area:"căn hộ khu trung tâm và Thảo Điền", km:[["vgr",3.7],["mtd",4.4],["lrs",null]],
 zone:"Khoảng 43,91 ha, mật độ xây 18,6%, 17 tòa và Landmark 81, khoảng 10.000 căn, công viên ven sông 14 ha. CĐT đã bán hết, chỉ còn mua lại",
 towers:{
  PK:T("The Park (P1–P7)","7 tòa gần công viên ven sông","7 tòa The Park, gần công viên ven sông nhất."+VCN,"2PN+ góc nhìn sông, công viên, tầng trung",mk(ROWS.vcp,ALL),F_VC,{alias:["the park"]}),
  CT:T("The Central (C1–C3)","3 tòa gần cổng chính","3 tòa The Central."+VCN,"2PN+ góc nhìn sông, tầng trung",mk(ROWS.vcp,ALL),F_VC,{alias:["the central"]}),
  LM:T("The Landmark","các tòa Landmark, tới 52 tầng","Cụm tòa The Landmark, trong đó Landmark 2 cao 52 tầng."+VCN,"2PN+ góc nhìn sông, tầng trung",mk(ROWS.vcp,ALL),F_VC,{alias:["the landmark"]}),
  L8:T("Landmark 81","81 tầng, 461 m, dòng cao nhất khu","Tòa 81 tầng, cao 461 m, hoàn thành 2018; có khách sạn, Vincom Center khoảng 59.000 m² và đài quan sát tầng 79–81. Ít tin rao.","2PN+ nhìn sông",mk(ROWS.L81,"",{"4BR":{note:"Có căn 260 m² rao 95 tỷ."}}),F_VC,{alias:["landmark 81"]})},
 so:"Nhiều căn đã có sổ.", xd:[74,"Chuẩn Vinhomes, đã ở khoảng 8–10 năm: kiểm tra thang máy, đường ống, nội thất cũ.",[["Tuổi tòa nhà","khoảng 8–10 năm"]]],
 vitri:[88,"Đường Nguyễn Hữu Cảnh, Bình Thạnh. Ga metro Tân Cảng khoảng 1,3 km, 4 phút lái xe; chợ Bến Thành khoảng 5,7 km, 19 phút; sân bay Tân Sơn Nhất 10,7 km, 28 phút (Google Maps).",[["Tới chợ Bến Thành","khoảng 5,7 km, 19 phút"],["Tới ga metro Tân Cảng","khoảng 1,3 km, 4 phút"],["Tới sân bay Tân Sơn Nhất","khoảng 10,7 km, 28 phút"]]],
 center:{v:"Chợ Bến Thành khoảng 19 phút",s:"khoảng 5,7 km lái xe; giờ cao điểm lâu hơn"},
 infra:[["Metro","Ga Tân Cảng, metro số 1",1.3,"run","chạy từ 12/2024, 4 phút lái xe"],["Y tế","Bệnh viện Vinmec Central Park",null,"run","trong khu"],["Thương mại","Vincom Center Landmark 81 (khoảng 59.000 m²)",null,"run","trong khu"],["Trường học","Vinschool Central Park",null,"run","trong khu"],["Sân bay","Sân bay Tân Sơn Nhất",10.7,"run","28 phút lái xe"],TT4],
 ngoai:[94,"Trong khu: công viên ven sông 14 ha vào tự do, bến du thuyền, Vincom Center khoảng 59.000 m², đài quan sát Landmark 81. Sông Sài Gòn để ngắm, không phải chỗ tắm. Gần khu: Thảo Cầm Viên 3,2 km, vé khoảng 60.000 đồng người cao từ 1,3 m, 40.000 đồng người cao 1–1,3 m (trang du lịch, hỏi lại trước khi đi).",[["Công viên ven sông","14 ha, trong khu"],["Vincom Center Landmark 81","khoảng 59.000 m²"],["Vinmec, Vinschool","trong khu"],["Thảo Cầm Viên","3,2 km, 10 phút"],["Sân bay Tân Sơn Nhất","10,7 km, 28 phút"]]],
 qh:[76,"Metro số 1 đã chạy; cầu Thủ Thiêm 4 mới ở bước chuẩn bị. Trục Nguyễn Hữu Cảnh, Điện Biên Phủ đông xe giờ cao điểm."],
 noi:[92,"Công viên ven sông 14 ha, hồ bơi, gym, bến du thuyền, Vinmec, Vinschool, Vincom Center trong khu.",[["Mật độ xây","18,6%"]]],
 cd:[86,"Cư dân ổn định: gia đình thu nhập khá, chuyên gia nước ngoài, chủ doanh nghiệp."], laptl:[88,"Khu đông dân, đủ tiện ích, sát trung tâm: nhu cầu ổn định."],
 fee:[[19000,19000],[65,"Phí quản lý khoảng 19.000 đ/m²/tháng, cộng gửi xe, sửa nội thất đã cũ."]],
 gia:[56,"Giá rao 12/2026 khoảng 98–157 triệu/m², Landmark 81 khoảng 139–180: cao hơn Masteri Thảo Điền, thấp hơn Golden River Quận 1."], giaBig:"3PN khoảng 103–138, 4PN khoảng 119–157 tr/m².",
 tk:[84,"Khoảng 171 tin bán, 190 tin cho thuê: thị trường mua bán, cho thuê sôi động nhất nhóm Vinhomes ở TP.HCM."],
 ...wh(["nhà đầu tư cho chuyên gia thuê.","người độc thân, vợ chồng trẻ làm ở trung tâm."],"gia đình trẻ thu nhập khá, nhà đầu tư cho chuyên gia thuê.","gia đình tài chính mạnh, muốn view sông, công viên."),
 khan:[72,"Khu 43,9 ha ven sông sát trung tâm gần như không có dự án thay thế, nhưng luôn có hơn 100 căn rao."], nice2:"2PN+ góc nhìn sông hoặc công viên, tầng trung trở lên",
 tang:[60,"Nhìn 3–5 năm tới: khu đã hoàn chỉnh, tăng theo mặt bằng trung tâm; metro số 1 đã chạy.",[["Metro số 1","chạy từ 12/2024"]]], giugia:[84,"Không thấy tin cắt lỗ trong hơn 60 tin đọc được: giữ giá tốt."],
 buy:[["ok","2PN+ 77–88 m² khoảng 8–10 tỷ (98–129 tr/m²): 15 tin cho thuê 19–25 triệu."],["ok","3PN 108–122 m² khoảng 11,9–15,5 tỷ: 18 tin cho thuê 28–45 triệu, hợp gia đình."],["warn","1PN+ 48–54 m² khoảng 4,85–6,35 tỷ: 7 tin cho thuê 17–20 triệu, tổng tiền thấp nhất khu."],["warn","4PN khoảng 18–23,5 tỷ, Landmark 81: tệp mua hẹp."]],
 risk:["Tòa khoảng 8–10 năm: tính thêm tiền sửa nội thất.","Trước đây từng có tranh luận giữa cư dân và ban quản lý về phí (2022): hỏi mức phí đang thu."], pick:"2PN+ góc nhìn sông hoặc công viên ở The Park, tầng trung, giá quanh 8,5–9,2 tỷ.",
 src:[SB("Vinhomes Central Park","vinhomes-central-park"),SR("Vinhomes Central Park","vinhomes-central-park"),TV("Vinhomes Central Park","vinhomes-central-park-3179.html"),["Skyscraper Center – Landmark 81","https://www.skyscrapercenter.com/building/landmark-81/18477"],S_TCV],
 s:S([56,"Giá rao 98–157 tr/m².",[["2PN+","8–10 tỷ"],["3PN","11,9–15,5 tỷ"]]],[72,"Khu ven sông lớn sát trung tâm.",[["Tin rao bán","khoảng 171 tin"]]],[84,"Mua bán, cho thuê sôi động.",[["Tin cho thuê","khoảng 190 tin"]]],[60,"Khu đã hoàn chỉnh, metro đã chạy.",[["Ga Tân Cảng","1,3 km"]]],[78,"1PN tới 4PN đủ dòng.",[["2PN+","77–88 m²"]]],[88,"Đã bàn giao.",[["Tình trạng","đã bàn giao"]]],[44,"Tiền thuê thấp so với giá mua.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+, 3PN nhìn sông, công viên, vay ít.", text:"Khu hoàn chỉnh nhất nhóm: công viên 14 ha, bệnh viện, trường, trung tâm thương mại, sát trung tâm. Giá vào cao nên không hợp vay nhiều.",
 fit:fit("Giữ giá tốt, tăng đều.","Nhiều khách chuyên gia, nhưng tiền thuê thấp so với giá mua.","Hợp nhất nhóm: đủ tiện ích, sát trung tâm.","Hợp: dễ bán lại, giữ giá."),
 pbuy:[["ok","2PN+, 3PN."],["warn","4PN, Landmark 81: tệp hẹp."]], prisk:["Giá vào cao, vay nhiều sẽ âm dòng tiền.","Tòa đã 8–10 năm."],
 sale:171, rentN:190, u:{"1PN":{p:[4.85,6.35],r:[17,20],k:"warn"},"2PN":{p:[8,10],r:[19,25],k:"ok"},"3PN":{p:[11.9,15.5],r:[28,45],k:"ok"}}});

build({id:"vgr", name:"Vinhomes Golden River (Ba Son)", short:"Golden River", tw:"phân khu", alias:["the aqua","the luxury","aqua ba son","luxury ba son"],
 ho:"đã bàn giao từ 2018", hoShort:"đã có cư dân ổn định", hoNote:"Bàn giao từ 2018.",
 alt:"Vinhomes Central Park cách 3,7 km nếu cần tổng tiền thấp hơn", area:"căn hộ khu trung tâm và Thảo Điền", km:[["vcp",3.7],["mtd",6.3],["lrs",null]],
 zone:"Số 2 Tôn Đức Thắng, Quận 1, khoảng 25,29 ha, gồm The Aqua (Aqua 1–4), The Luxury (Luxury 6) và 63 biệt thự The Victoria, sát ga metro Ba Son. CĐT đã bán hết, chỉ còn mua lại",
 towers:TW([["AQ","The Aqua (Aqua 1–4)","4 tòa căn hộ ven sông","4 tòa Aqua 1–4; Aqua 3 cao 42 tầng, 491 căn, 12 căn mỗi sàn.",{alias:["the aqua","aqua"]}],["LX","The Luxury (Luxury 6)","dòng cao cấp hơn","Tòa Luxury 6, dòng cao hơn The Aqua.",{alias:["the luxury","luxury 6"]}]],ROWS.vgr,"2PN+ góc nhìn sông, tầng trung trở lên",[["Sông Sài Gòn, Thủ Thiêm",95,"hiếm, giá cao nhất"],["Quận 1, thành phố",84,"thoáng"],["Vườn, hồ bơi nội khu",82,"yên tĩnh"],["Đường Tôn Đức Thắng",60,"thoáng nhưng ồn"],["Sát tòa đối diện",55,"ít riêng tư"]],{"1BR+":{note:"Tránh nhầm với officetel 47–74 m² sở hữu 50 năm."}}),
 so:"Căn hộ sở hữu lâu dài; riêng officetel 47–74 m² chỉ sở hữu 50 năm.", xd:[80,"Dòng hạng sang, đã ở khoảng 8 năm: xem tình trạng nội thất.",[["Tuổi tòa nhà","khoảng 8 năm"]]],
 vitri:[95,"Số 2 Tôn Đức Thắng, Quận 1. Ga metro Ba Son khoảng 1,1 km, 4 phút; phố đi bộ Nguyễn Huệ 2,6 km, 11 phút; chợ Bến Thành khoảng 3,1 km, 13 phút lái xe (Google Maps).",[["Tới chợ Bến Thành","khoảng 3,1 km, 13 phút"],["Tới ga metro Ba Son","khoảng 1,1 km đường xe chạy"],["Tới sân bay Tân Sơn Nhất","khoảng 8 km, 31 phút"]]],
 center:{v:"Chợ Bến Thành khoảng 13 phút",s:"khoảng 3,1 km lái xe, ngay Quận 1"},
 infra:[["Metro","Ga Ba Son, metro số 1",1.1,"run","chạy từ 12/2024, 4 phút lái xe"],["Cầu","Cầu Ba Son (Thủ Thiêm 2)",null,"run","thông xe 2022, sang Thủ Thiêm"],["Công viên","Thảo Cầm Viên Sài Gòn",1.5,"run","5 phút lái xe"],["Thương mại","Phố đi bộ Nguyễn Huệ",2.6,"run","11 phút lái xe"],["Sân bay","Sân bay Tân Sơn Nhất",8,"run","31 phút lái xe"],TT4],
 ngoai:[94,"Lõi Quận 1: Thảo Cầm Viên 1,5 km (vé khoảng 60.000 đồng người cao từ 1,3 m, 40.000 đồng người cao 1–1,3 m, theo trang du lịch, hỏi lại trước khi đi), phố đi bộ Nguyễn Huệ 2,6 km, công viên bờ sông Thủ Thiêm 3,6 km. Sông Sài Gòn để ngắm, không phải chỗ tắm.",[["Thảo Cầm Viên","1,5 km, 5 phút"],["Phố đi bộ Nguyễn Huệ","2,6 km, 11 phút"],["Công viên bờ sông Thủ Thiêm","3,6 km, 11 phút"],["Ga metro Ba Son","1,1 km, 4 phút"]]],
 qh:[80,"Metro số 1 ga Ba Son và cầu Ba Son đã chạy; Thủ Thiêm đối diện đang phát triển."], noi:[82,"Hồ bơi, gym, vườn, công viên ven sông; không có bệnh viện, trường lớn trong khu như Central Park."],
 cd:[86,"Cư dân thu nhập cao: chủ doanh nghiệp, chuyên gia nước ngoài làm ở Quận 1."], laptl:[86,"Lõi Quận 1 ổn định, gần như không có dự án mới cùng quy mô."],
 fee:[[21000,23100],[55,"Phí quản lý khoảng 21.000–23.100 đ/m²/tháng, cao nhất nhóm Vinhomes ở TP.HCM."]],
 gia:[38,"Giá rao 12/2026 khoảng 160–236 triệu/m², cao nhất nhóm Vinhomes, Masterise ở TP.HCM."], giaBig:"3PN khoảng 189–236 tr/m².",
 tk:[68,"Khoảng 98 tin bán, 163 tin cho thuê: khách thuê nhiều, người đủ tiền mua lại ít."],
 ...wh(["nhà đầu tư cho chuyên gia thuê.","người độc thân, vợ chồng trẻ thu nhập cao."],"gia đình thu nhập cao, người mua giữ tài sản.","chủ doanh nghiệp, gia đình tài chính rất mạnh. Tệp rất hẹp."),
 khan:[88,"Quận 1 ven sông gần như không còn đất cho dự án cùng quy mô."], nice2:"2PN+ góc nhìn sông, tầng trung trở lên",
 tang:[56,"Nhìn 3–5 năm tới: giá đã ở đỉnh khu vực, tăng chậm; Thủ Thiêm phát triển là điểm cộng dài hạn.",[["Metro số 1","ga Ba Son đã chạy"]]], giugia:[86,"Không thấy tin cắt lỗ trong 50 tin đọc được: giữ giá tốt."],
 buy:[["ok","2PN+ 68–80 m² khoảng 11,7–17 tỷ: giữ tài sản bằng vốn tự có, 14 tin cho thuê 23–28 triệu."],["warn","1PN+ 50–53 m² khoảng 8,3–10,8 tỷ: 6 tin cho thuê 22–29 triệu, tổng tiền thấp nhất dự án."],["warn","3PN khoảng 20–28,5 tỷ: tệp mua rất hẹp."]],
 risk:["Hỏi rõ là căn hộ hay officetel (officetel chỉ sở hữu 50 năm).","Giá đã ở đỉnh khu vực: vay nhiều sẽ âm dòng tiền nặng."], pick:"2PN+ góc nhìn sông ở The Aqua, tầng trung, giá quanh 12–13,5 tỷ, vốn tự có là chính.",
 src:[SB("Vinhomes Golden River","vinhomes-golden-river-ba-son"),SR("Vinhomes Golden River","vinhomes-golden-river-ba-son"),["Skyscraper Center – Vinhomes Golden River Aqua 1","https://www.skyscrapercenter.com/building/vinhomes-golden-river-aqua-1/25332"],S_TCV],
 s:S([38,"Giá rao 160–236 tr/m², đắt nhất nhóm.",[["2PN+","11,7–17 tỷ"],["3PN","20–28,5 tỷ"]]],[88,"Quận 1 ven sông không còn đất.",[["Tin rao bán","khoảng 98 tin"]]],[68,"Khách thuê nhiều, người mua lại ít.",[["Tin cho thuê","khoảng 163 tin"]]],[56,"Giá đã ở đỉnh.",[["Ga Ba Son","1,1 km"]]],[66,"2PN+ là dòng dễ mua bán nhất.",[["2PN+","68–80 m²"]]],[88,"Đã bàn giao.",[["Tình trạng","đã bàn giao"]]],[32,"Tiền thuê thấp so với giá mua.",[LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN+ giữ tài sản bằng vốn tự có, không vay nhiều.", text:"Khan hiếm bậc nhất TP.HCM, ngay Quận 1, sát metro. Giá vào rất cao nên hợp giữ tài sản, không hợp vay lấy dòng tiền.",
 fit:fit("Giữ giá tốt, tăng chậm.","Nhiều khách chuyên gia, nhưng tiền thuê thấp so với giá mua.","Hợp người cần ở Quận 1, tài chính mạnh.","Hợp: tài sản hiếm, giữ giá."),
 pbuy:[["ok","2PN+ giữ tài sản."],["warn","3PN: tệp rất hẹp."]], prisk:["Giá đã ở đỉnh khu vực.","Vay nhiều sẽ âm dòng tiền nặng."],
 sale:98, rentN:163, u:{"1PN":{p:[8.3,10.8],r:[22,29],k:"warn"},"2PN":{p:[11.7,17],r:[23,28],k:"ok"},"3PN":{p:[20,28.5],r:[35,70],k:"warn"}}});

/* dòng căn phần nhận định ghi "cần cân nhắc" thì nhãn dòng căn cũng là cân nhắc, để kết luận và nhận định không vênh nhau */
const CN = {lmt:"*", mpp:"*", mcc:"*", ct2:"*", mgv:["1BR+","3BR","4BR"], lrs:["1BR+","3BR"], mtd:["1BR+","2BR+"], mcp:["1BR+","2BR","3BR"], lbv:["1BR+","2BR"], vcp:["1BR+","4BR"], vgr:["1BR+","3BR"]};
for(const [id,ks] of Object.entries(CN)) for(const w of Object.values(PR[id].towers)) for(const [k,x] of Object.entries(w.units)) if(ks==="*"||ks.includes(k)) x.k = "warn";
for(const x of Object.values(PR.vgp.towers.OP.units)) x.k = "warn";
for(const w of Object.values(PR.vgp.towers)) for(const k of ["Studio","1BR+"]) if(w.units[k]) w.units[k].k = "warn";

/* ========== 5. VINHOMES GREEN CITY (HẬU NGHĨA) ========== */
const vgc = get("vgc"), S_VC = [["CafeF – cao tốc TP.HCM – Mộc Bài đang thi công (05/10/2026)","https://cafef.vn/cao-toc-tphcm-moc-bai-ram-ro-thi-cong-dan-lo-hinh-hai-188261005133407314.chn"],["Trang tổng hợp – tiến độ Vinhomes Green City (11/2026)","https://duanvinhomes.vn/tin-tuc/vinhomes-green-city/"],["Batdongsan – nhà đất bán Vinhomes Green City (xem 24/12/2026)",BDS("nha-dat-ban-vinhomes-green-city")]];
const F_CG = [["Hồ, công viên",88,"đẹp, giữ giá tốt nhất"],["Trục đường lớn",80,"dễ kinh doanh khi khu có người ở"],["Đường nội khu",72,"yên tĩnh, giá mềm nhất"]];
const wcg = wait({name:"Vinhomes Green City",paid:0.3,hand:12,perks:["Hỏi chính sách CĐT đang áp dụng: chiết khấu trả sớm, hỗ trợ lãi, quà tặng"],ck:"hỏi chính sách CĐT đang áp dụng",
 phap:[70,"Đang xây, mua bằng HĐMB hoặc chuyển nhượng HĐMB, chưa có sổ: xem văn bản đủ điều kiện bán của đúng lô.",[["Hình thức","HĐMB hoặc chuyển nhượng HĐMB"]]],
 lapnay:[28,"Chưa bàn giao nên chưa ở được; 1–2 năm đầu sau nhận nhà khu thường còn vắng."], rr:[58,"Rủi ro chính: tiến độ bàn giao, thời gian chờ cư dân về, xa trung tâm TP.HCM."], risk:["Nếu mua lại: kiểm tra HĐMB gốc, số tiền bên bán đã đóng, khoản vay và xác nhận chuyển nhượng của CĐT."]});
wcg.risk = [wcg.risk[0],wcg.risk[1],"Giá rao rất lệch: xin phiếu tính giá đúng mã căn, đã gồm VAT, tiền xây chưa.","Vành đai 4 dự kiến 2029–2030: đừng tính lời theo mốc xong sớm."]; delete wcg.floors;
PR.vgc = V3.lo(Object.assign({}, wcg, {
 updated:"24/12/2026", short:"Green City", cdt:VH, chuky:HCM.chu, handover:"dự kiến quý IV/2026 – quý I/2027", handoverShort:"đợt đầu mốc quý IV/2026, chưa có tin bàn giao chính thức; căn giãn xây cuối 2027 – đầu 2028", handoverNote:"Trang tổng hợp 11/2026 ghi đợt nhà đầu dự kiến quý IV/2026, căn giãn xây bàn giao cuối 2027 – đầu 2028, hạn hoàn thành dự án 20/10/2029. Tới 24/12/2026 chưa có thông tin bàn giao chính thức, có thể sang quý I/2027. Liên hệ Nguyễn Tâm để được cập nhật mốc.",
 altTxt:"căn hộ Vinhomes Grand Park nếu cần ở ngay với số tiền tương đương", nearbyArea:"thấp tầng Vinhomes quanh TP.HCM",
 nearby:[{km:null,n:"Thấp tầng Vinhomes Grand Park",at:"Long Bình, Thủ Đức",st:"Đã bàn giao",m:[120,203],p2:null,tip:"Đã đông dân, đơn giá gấp hơn 2 lần."},{km:112,n:"Vinhomes Green Paradise",at:"Cần Giờ, TP.HCM",st:"Chưa bàn giao",m:[150,200],p2:null,tip:"Khu biển, tổng tiền lớn hơn."}],
 nbRead:"Đơn giá rao Green City khoảng 48–79 tr/m² đất, thấp nhất nhóm thấp tầng Vinhomes quanh TP.HCM.",
 zone:"Khoảng 197,22 ha ở Hậu Nghĩa, Đức Hòa (nay thuộc Tây Ninh), khoảng 4.510 nhà phố và 396–517 biệt thự tùy nguồn", pm:[48,79], pmCmp:[48,79], pmNote:"đơn giá rao nhà phố Green City khoảng 48–79 triệu/m² đất (Batdongsan 24/12/2026)", pmTxt:"khoảng 48–79 tr/m² đất",
 giaMets:[["Nhà phố 60 m² (rao)","khoảng 2,9–4,75 tỷ"],["Nhà phố 75–90 m² (rao)","khoảng 3,2–5,2 tỷ"],["Song lập 150 m² (rao)","khoảng 10–15,1 tỷ"]],
 towers:{GC:{name:"Thấp tầng Green City",lo:true,per:0,short:"nhà phố 60–90 m², song lập 150 m²",info:"Tin rao ít khi ghi rõ phân khu nên dùng chung khoảng giá cả dự án (khoảng 20 tin); vài tin song lập ghi khu Swan Lake.",nice2:"nhà phố 60–75 m² gần hồ, công viên",
  units:{"Liền kề":U([60,90],[2.9,5.2],"warn","60 m² 2,9–4,75 tỷ (48–79 tr/m² đất), 75 m² 3,2–5,2 tỷ, 90 m² 4,89–5,14 tỷ; căn góc 112 m² 8,8 tỷ. Giá thấp có thể chưa gồm tiền xây: hỏi rõ. Chưa có tin cho thuê."),
   "Song lập":U([150,150],[10,15.12],"warn","150 m² khoảng 10–15,12 tỷ. Ít tin, giá chỉ để tham khảo. Chưa có tin cho thuê.")},faces:F_CG}},
 facesNote:"Mặt nhà theo tin rao; xem mặt bằng đúng mã căn.",
 xd:[66,"Chưa bàn giao nên chưa kiểm chứng: hỏi rõ căn giao thô hay hoàn thiện mặt ngoài."],
 vitri:[32,"Hậu Nghĩa, Đức Hòa, phía Tây Bắc TP.HCM. Tới chợ Bến Thành khoảng 51,6 km, 1 giờ 49 phút lái xe (Google Maps 08/12/2026).",[["Tới chợ Bến Thành","khoảng 51,6 km, 1 giờ 49 phút"]]],
 center:{v:"Chợ Bến Thành khoảng 1 giờ 49 phút",s:"khoảng 51,6 km lái xe, đo tới Hậu Nghĩa"},
 infra:[["Vành đai","Vành đai 4 TP.HCM, điểm đầu Hậu Nghĩa",null,"build:2030","khởi công 15/10/2026, dự kiến xong khoảng 2029–2030"],["Cao tốc","Cao tốc TP.HCM – Mộc Bài",5,"build:2028","khởi công đầu 7/2026, kỳ vọng xong 2028 (CafeF 5/10/2026)"],["Khu công nghiệp","Cụm khu công nghiệp Đức Hòa",5,"run","đang hoạt động"]],
 ngoai:[46,"Đang có: thị trấn Hậu Nghĩa có chợ, trường, cửa hàng cơ bản. Trong khu, theo nguồn tổng hợp: hồ The Green Lake (hồ cảnh quan, chưa thấy nguồn ghi được tắm), công viên Pop Art, Wellness Park xong 6/2026; Vinschool dự kiến 4/2027. Bệnh viện lớn, trung tâm thương mại vẫn phải về TP.HCM.",[["The Green Lake, Pop Art, Wellness Park","xong 6/2026"],["Vinschool","dự kiến 4/2027"]]],
 qh:[58,"Vành đai 4 khởi công 15/10/2026 với điểm đầu ở Hậu Nghĩa, xong khoảng 2029–2030; cao tốc TP.HCM – Mộc Bài khởi công đầu 7/2026, kỳ vọng xong 2028."], noi:[62,"Hồ, 2 công viên chủ đề đã làm xong theo nguồn tổng hợp; trường học, thương mại đang chờ."],
 cd:[42,"Chưa có cư dân. Người mua hiện chủ yếu là nhà đầu tư, người địa phương."], laptl:[44,"Phụ thuộc Vành đai 4 và số người làm ở khu công nghiệp Đức Hòa về ở."],
 gia:[62,"Giá rao khoảng 48–79 tr/m² đất, nhà phố từ khoảng 2,9 tỷ: tổng tiền thấp nhất nhóm thấp tầng Vinhomes."], giaBig:"Song lập 10–15 tỷ: xa trung tâm nên ít người mua lại.", tk:[36,"Chỉ khoảng 20 tin rao, người mua chủ yếu là nhà đầu tư: bán lại sớm khó."],
 who:{small:"Người mua lại nhà phố: nhà đầu tư, gia đình ở Đức Hòa, Củ Chi, Hóc Môn.",mid:"Người mua lại song lập: gia đình khá giả tại địa phương. Tệp hẹp.",big:"Người mua lại biệt thự: chủ doanh nghiệp quanh vùng. Tệp rất hẹp."}, whoLive:{small:"Người mua lại nhà phố: gia đình ở Đức Hòa, Củ Chi, Hóc Môn.",mid:"Người mua lại song lập: gia đình khá giả tại địa phương. Tệp hẹp.",big:"Người mua lại biệt thự: chủ doanh nghiệp quanh vùng. Tệp rất hẹp."},
 khanTxt:[34,"Gần 5.000 căn thấp tầng, quanh vùng còn nhiều đất: không khan hiếm."], nice2:"nhà phố 60–75 m² gần hồ, công viên",
 tang:[58,"Nhìn 3–5 năm tới: trông vào Vành đai 4 (2029–2030), phải giữ dài.",[["Vành đai 4","khởi công 15/10/2026"]]], giugia:[46,"Khu chưa có người ở, giá rao lệch nhiều: chưa có cơ sở nói giữ giá."],
 buy:[["warn","Nhà phố 60–75 m² khoảng 2,9–5,2 tỷ: tổng tiền thấp, chỉ mua bằng vốn tự có, giữ qua 2029."],["warn","Song lập 150 m² khoảng 10–15,1 tỷ: vốn lớn, khó bán lại."]], pick:"Nhà phố 60–75 m² gần hồ, công viên, giá đã gồm tiền xây và VAT.", src:S_VC}));
Object.assign(vgc, {src:S_VC, big:"CÂN NHẮC, chọn đúng căn: nhà phố dưới 4 tỷ, vốn tự có, giữ dài.", text:"Nhà phố Vinhomes có tổng tiền thấp nhất quanh TP.HCM, nhưng xa trung tâm, chưa có cư dân và phải chờ Vành đai 4.",
 fit:fit("Phải giữ qua 2029, chờ Vành đai 4.","Chưa phù hợp: chưa bàn giao, chưa có giá thuê.","Hợp người làm việc ở Đức Hòa, Củ Chi.","Chỉ khi dùng vốn tự có."), buy:PR.vgc.buy, risk:["Xa trung tâm, chưa có cư dân.","Giá rao lệch nhiều, có thể chưa gồm tiền xây."],
 comp:[["Thấp tầng Vinhomes Grand Park","Thấp tầng","120–203 tr/m² đất","cao","Đã đông dân, gần trung tâm hơn.","Long Bình, TP.HCM"],["Vinhomes Green Paradise","Liền kề","150–200 tr/m² đất","cao","Khu biển Cần Giờ.","Cần Giờ, TP.HCM"]],
 s:S([62,"Giá rao 48–79 tr/m² đất.",[["Nhà phố 60 m²","2,9–4,75 tỷ"]]],[34,"Gần 5.000 căn.",[["Tin rao bán","khoảng 20 tin"]]],[36,"Bán lại sớm khó.",[["Người mua tiếp theo","chủ yếu nhà đầu tư"]]],[58,"Chờ Vành đai 4.",[["Vành đai 4","khởi công 15/10/2026"]]],[56,"Nhà phố tổng tiền thấp.",[["Nhà phố","60–90 m²"]]],[70,"Đang xây, HĐMB.",[["Tình trạng","chưa bàn giao"]]],[20,"Chưa có tiền thuê.",[LAI]]),
 u:{sale:20, rentN:0, units:{"Liền kề":{p:[2.9,5.2],k:"warn"},"Song lập":{p:[10,15.12],k:"warn"}}}});
})();
