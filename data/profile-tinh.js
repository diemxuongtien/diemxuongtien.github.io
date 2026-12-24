/* Hồ sơ riêng 7 dự án Vinhomes còn lại, cập nhật 24/12/2026. Nạp sau profile-hcm.js, trước cpsh-ref.js.
   Phiếu: rvs Riverside – The Harmony, vtl Thăng Long, imhp Imperia Hải Phòng, vmar Marina Cầu Rào 2, vdb Dragon Bay, vhvb Hải Vân Bay (đều thấp tầng);
   vsc Star City (căn hộ) và phiếu ẩn vscl (thấp tầng Star City), mở từ ô chọn của vsc.
   - Giá bán, giá thuê: tin rao Batdongsan xem 24/12/2026, bỏ tin trùng, lấy khoảng giữa (bỏ khoảng 15% tin rẻ nhất, 15% tin đắt nhất). Ít tin thì ghi rõ.
   - Quy mô, bàn giao: thuviennhadat.vn, cafeland.vn, baodautu.vn, vneconomy.vn, vietnamnet.vn, tienphong.vn. Nguồn lệch nhau thì ghi cả hai.
   - Quãng đường, thời gian lái xe: Google Maps 24/12/2026.
   - Không tự ước giá thuê: dòng không có tin cho thuê thì để trống. Giá là giá rao, không phải giá giao dịch. */
(function(){
const D = window.DXT_DATA, DEEP = window.DXT_DEEP, PR = window.DXT_PROFILE, V3 = window.DXT_VIN3, ND = window.DXT_ND, HC = window.DXT_HCM;
if(!D||!D.projects||!DEEP||!PR||!V3||!ND||!HC) return;
const P = D.projects, get = id => P.find(p=>p.id===id), clone = o => JSON.parse(JSON.stringify(o)), {fit,U,BDS} = V3, {mk,T,SB,SR,TV,S,LAI,wh} = ND;
const CDT = [90,"Vinhomes (Vingroup): đã bàn giao và đang vận hành nhiều khu đô thị trên cả nước.",[["Đã bàn giao","Riverside, Royal City, Times City, Ocean Park 1, Imperia Hải Phòng"]]];
const CHU = x => [66,"Thị trường 12/2026: lãi vay thả nổi khoảng 13–16%/năm, người có tiền sẵn trả giá được."+(x?" "+x:"")+" Không mặc định giá giảm là đáy."];
const NOFEE = [62,"Thấp tầng: phí quản lý tính theo m² đất, chưa tìm được biểu phí chính thức; chi phí lớn là bảo trì, sửa nhà."];
const ASK = "Chưa có biểu phí chính thức. Liên hệ Nguyễn Tâm để được báo mức đang thu.";
const nguoi = noi => ({small:`Người mua lại: gia đình, chủ cửa hàng, doanh nghiệp ở ${noi}.`,mid:`Người mua lại: gia đình tài chính mạnh ở ${noi}.`,big:`Người mua lại biệt thự: gia đình tài chính rất mạnh ở ${noi}. Tệp rất hẹp.`});
const nguoiO = noi => ({small:`Người mua lại: gia đình nhiều thế hệ ở ${noi}.`,mid:`Người mua lại: gia đình tài chính mạnh ở ${noi}.`,big:`Người mua lại biệt thự: gia đình tài chính rất mạnh ở ${noi}. Tệp rất hẹp.`});
/* phiếu thấp tầng đã bàn giao */
function own(id, c){
 const p = get(id); if(!p) return;
 PR[id] = ND.lowPr({name:c.name, pr:Object.assign({devWord:"của Vinhomes", twWord:"phân khu", cdt:CDT, cpsh:NOFEE, cpshNote:ASK, rentNote:"Batdongsan 24/12/2026", giaBig:"", who:nguoi(c.noi), whoLive:nguoiO(c.noi)}, c.pr)}, {}, {lowArea:c.area});
 finish(id, c);
}
function finish(id, c){
 const p = get(id);
 Object.assign(p, {conf:c.conf||"Trung bình", src:c.pr.src, buy:c.pr.buy, big:c.big, text:c.text, fit:c.fit, risk:c.risk, comp:c.comp, s:c.s, u:c.u, alias:[...new Set([...(p.alias||[]), ...(c.alias||[])])]});
 if(DEEP.infra) DEEP.infra[id] = PR[id].infra;
}
const met = (lo,hi,name) => ({pm:[lo,hi], pmCmp:[lo,hi], pmNote:`đơn giá rao thấp tầng ${name} khoảng ${lo}–${hi} triệu/m² đất (Batdongsan 24/12/2026)`, pmTxt:`khoảng ${lo}–${hi} tr/m² đất`});
/* giá so sánh (tin rao 24/12/2026, theo m² đất) */
const NB = {
 rvs:{n:"Vinhomes Riverside – The Harmony",at:"Phúc Lợi, Long Biên",st:"Đã bàn giao",m:[280,440],p2:null,tip:"Khu biệt thự ven kênh, hồ, đơn giá cao."},
 vtl:{n:"Vinhomes Thăng Long",at:"An Khánh, Hoài Đức",st:"Đã bàn giao",m:[172,228],p2:null,tip:"Phía Tây, xa trung tâm hơn, tổng tiền thấp hơn nhiều."},
 smcl:{n:"Thấp tầng Vinhomes Smart City",at:"Tây Mỗ, Nam Từ Liêm",st:"Đã bàn giao",m:[172,229],p2:null,tip:"Trong đại đô thị đông dân, đơn giá tương đương Thăng Long."},
 imhp:{n:"Vinhomes Imperia Hải Phòng",at:"Thượng Lý, Hồng Bàng",st:"Đã bàn giao từ 9/2018",m:[119,179],p2:null,tip:"Gần Nhà hát Lớn nhất nhóm Vinhomes Hải Phòng."},
 vmar:{n:"Vinhomes Marina Cầu Rào 2",at:"Lê Chân, Hải Phòng",st:"Đã bàn giao",m:[79,131],p2:null,tip:"Tổng tiền liền kề thấp hơn Imperia."},
 vri:{n:"Vinhomes Royal Island",at:"Đảo Vũ Yên, Hải Phòng",st:"Đang bàn giao theo phân khu",m:[86,113],p2:null,tip:"Đảo mới, nhiều tiện ích vui chơi, còn nhiều hàng."}
};

/* ========== 1. VINHOMES RIVERSIDE – THE HARMONY ========== */
const F_R = [["Hồ Harmony, kênh đào rộng",92,"đẹp nhất khu, giá cao hơn nhiều"],["Vườn hoa, công viên",86,"xanh, yên tĩnh"],["Đường nội khu",74,"giá mềm nhất"]];
own("rvs", {name:"Vinhomes Riverside", noi:"Hà Nội", area:"thấp tầng Vinhomes quanh Hà Nội", alias:["the harmony","harmony","hoa sua","hoa phuong","hoa lan","anh dao","bang lang","nguyet que","huong duong riverside","tulip","phong lan riverside"],
 pr:Object.assign({short:"Riverside", chuky:CHU("Giá rao biệt thự Riverside giảm khoảng 12,5% trong 12 tháng (Batdongsan, xem 08/12/2026)."), altTxt:"liền kề The Harmony nếu cần tổng tiền thấp nhất khu, hoặc căn hộ Vinhomes Symphony ngay trong khu", handover:"đã bàn giao, có cư dân nhiều năm", handoverShort:"Riverside từ 2012, The Harmony sau đó",
 nearby:[{km:null,...NB.smcl},{km:null,...NB.vtl}],
 nbRead:"Đơn giá rao Riverside – The Harmony khoảng 280–440 tr/m² đất, gần gấp đôi thấp tầng Vinhomes phía Tây.",
 zone:"Khoảng 281 ha: Vinhomes Riverside giai đoạn 1 rộng 183,5 ha (1.655 căn), The Harmony 97,5 ha (1.499 căn); căn hộ Vinhomes Symphony có phiếu riêng. CĐT đã bán hết, chỉ còn mua lại",
 giaMets:[["The Harmony liền kề 89–96 m² (rao)","khoảng 30–34,5 tỷ"],["The Harmony song lập 148–225 m² (rao)","khoảng 50–92 tỷ"],["Riverside song lập 165–278 m² (rao)","khoảng 57–82,5 tỷ"],["Riverside đơn lập 265–525 m² (rao)","khoảng 90–180 tỷ"]],
 towers:{
  RV:{name:"Riverside giai đoạn 1",alias:["hoa sua","hoa phuong","hoa lan","anh dao","bang lang"],lo:true,per:0,short:"Hoa Sữa, Hoa Phượng, Hoa Lan, Anh Đào, Bằng Lăng",info:"183,5 ha, 1.655 căn, bàn giao từ 2012, toàn biệt thự song lập, đơn lập trong các khu Hoa Sữa, Hoa Phượng, Hoa Lan, Anh Đào, Bằng Lăng; nhiều căn lưng giáp kênh đào.",nice2:"song lập 200–220 m² giáp kênh, đã hoàn thiện",
   units:{"Song lập":U([165,278],[57,82.5],"warn","24 tin, phần lớn 57–82,5 tỷ (khoảng 265–360 tr/m² đất); căn 165–166 m² có tin 46–55 tỷ. 9 tin cho thuê 160–300 m² phần lớn 35–45 triệu.",{r:[35,45],rn:9}),
    "Đơn lập":U([265,525],[89.5,180],"warn","20 tin, phần lớn 89,5–180 tỷ; 270 m² có tin 75,6 tỷ ghi chủ đang áp lực trả ngân hàng; 500 m² 245–290 tỷ. 8 tin cho thuê phần lớn 48–110 triệu.",{r:[48,110],rn:8})},faces:F_R},
  HM:{name:"The Harmony",alias:["the harmony","harmony","nguyet que","tulip"],lo:true,per:0,short:"Nguyệt Quế, Hướng Dương, Tulip, Phong Lan, quanh hồ 12 ha",info:"97,5 ha, 1.499 căn trong 4 khu Nguyệt Quế, Hướng Dương, Tulip, Phong Lan, quanh hồ điều hòa khoảng 12 ha (tin rao ghi 12–12,4 ha), có Vinschool. Đây là nơi có liền kề, tổng tiền thấp nhất toàn khu.",nice2:"liền kề Nguyệt Quế 90 m² gần hồ, gần Vinschool, có thang máy",
   units:{"Liền kề":U([89,96],[30,34.5],"warn","6 tin 89–96 m² có giá, từ 26,5 đến 39 tỷ, phần lớn 30–34,5 tỷ (333–383 tr/m² đất); 112 m² 38 tỷ. 13 tin cho thuê 90–99 m² phần lớn 26–35 triệu.",{r:[26,35],rn:13}),
    "Song lập":U([148,225],[50,92],"warn","16 tin (gồm nhà vườn 165–168 m²), phần lớn 50–92 tỷ (291–500 tr/m² đất); 180 m² Nguyệt Quế có tin 43 tỷ. 5 tin cho thuê 152–180 m² từ 32 đến 50 triệu.",{r:[32,50],rn:5}),
    "Đơn lập":U([310,391],[85,215],"warn","8 tin, phần lớn 85–215 tỷ: 310–345 m² khoảng 84–96 tỷ, căn mặt hồ 391 m² 215 tỷ. 2 tin cho thuê 80 và 99 triệu.",{r:[80,99],rn:2})},faces:F_R}},
 facesNote:"Mặt nhà theo tin rao; xem thực tế căn.",
 phap:[88,"Đã bàn giao nhiều năm, trang tổng hợp ghi sở hữu lâu dài. Mua lại từ chủ nhà: xem sổ bản gốc, tình trạng thế chấp, giấy phép sửa chữa.",[["Hình thức","mua lại, sang tên sổ"],["Sở hữu","lâu dài"]]],
 xd:[70,"Riverside đã khoảng 14 năm: xem chống thấm, hầm, hệ thống điện nước; nhiều căn chủ đã xây lại nội thất, lắp thang máy.",[["Tuổi khu","khoảng 14 năm"]]],
 vitri:[70,"Phúc Lợi, Long Biên. Tới Hồ Gươm khoảng 10,5 km, 30 phút lái xe (đo từ tâm khu; đầu phía The Harmony khoảng 12,6 km); Vincom Plaza Long Biên 850 m (Google Maps).",[["Tới Hồ Gươm","khoảng 10,5 km, 30 phút"],["Vincom Plaza Long Biên","850 m, 2 phút"],["Tới Ocean Park 1","khoảng 10,3 km, 19 phút"]]],
 center:{v:"Hồ Gươm khoảng 30 phút",s:"khoảng 10,5 km lái xe; giờ cao điểm lâu hơn"},
 infra:[["Cầu","Cầu Trần Hưng Đạo (Hoàn Kiếm – Long Biên)",5,"build:2027","đang thi công, giải phóng mặt bằng xong khoảng 11/2026"],["Cầu","Cầu Tứ Liên (Tây Hồ – Đông Anh)",7,"build:2027","khoảng 27% giá trị hợp đồng (12/2026), dự kiến thông xe quý II–IV/2027"],["Cầu","Cầu Vĩnh Tuy 2",6,"run","thông xe 2023"],["Thương mại","Vincom Plaza Long Biên",0.85,"run","2 phút lái xe"],["Thương mại","Aeon Mall Long Biên",3.9,"run","11 phút lái xe"],["Sân bay","Sân bay Nội Bài",27.4,"run","42 phút lái xe"]],
 ngoai:[88,"Trong khu: hồ điều hòa The Harmony khoảng 12 ha, kênh đào dài khoảng 13–18,6 km tùy nguồn, hơn 60 ha công viên, mặt nước (hồ, kênh để ngắm cảnh, chưa thấy nguồn nào ghi được tắm); bể bơi bốn mùa, sân tập golf 20 làn, tennis, nhà hàng Almaz, Vinschool, trường quốc tế BIS. Ngoài khu: Vincom Plaza Long Biên 850 m, Aeon Mall Long Biên 3,9 km, sân bay Nội Bài 27,4 km.",
  [["Hồ điều hòa The Harmony","khoảng 12 ha, hồ cảnh quan"],["Kênh đào trong khu","khoảng 13–18,6 km tùy nguồn"],["Công viên, mặt nước","hơn 60 ha"],["Vincom Plaza Long Biên","850 m, 2 phút"],["Aeon Mall Long Biên","3,9 km, 11 phút"],["Sân bay Nội Bài","27,4 km, 42 phút"]]],
 qh:[76,"Cầu Trần Hưng Đạo và cầu Tứ Liên đang xây, dự kiến 2027: đường sang nội đô ngắn hơn."], noi:[90,"Kênh đào, hồ 12 ha, vườn hoa từng cụm nhà, bể bơi bốn mùa, sân thể thao, trường học trong khu.",[["Hồ The Harmony","khoảng 12 ha"]]],
 cd:[86,"Cư dân ổn định nhiều năm, đa phần gia đình có điều kiện, có người nước ngoài gần trường BIS."], lapnay:[88,"Đã có người ở nhiều năm, mua xong ở được ngay."], laptl:[82,"Khu đã hoàn chỉnh, không còn quỹ đất mới trong khu."],
 gia:[42,"Đơn giá đất khoảng 280–440 tr/m², cao hơn hẳn thấp tầng Vinhomes phía Tây; liền kề từ khoảng 30 tỷ."], giaBig:"Đơn lập từ khoảng 85 tỷ, cùng diện tích có căn chênh nhau gấp đôi.", tk:[56,"Khoảng 137 tin bán, có tin ghi giảm sâu, chủ kẹt tiền; người đủ tiền mua ít."], khanTxt:[82,"Biệt thự ven kênh, hồ trong nội thành Hà Nội rất hiếm, khu không còn hàng mới."], nice2:"liền kề The Harmony 90 m² gần hồ, giá quanh 30 tỷ",
 tang:[64,"Nhìn 3–5 năm tới: hưởng hai cầu mới dự kiến 2027; tổng tiền lớn nên tăng chậm.",[["Cầu Trần Hưng Đạo","dự kiến 2027"],["Cầu Tứ Liên","dự kiến 2027"]]], giugia:[74,"Khu hiếm nên giữ giá khá, nhưng giá rao đã giảm khoảng 12,5% trong 12 tháng."],
 rr:[72,"Rủi ro chính: tổng tiền lớn, giá rao chênh nhiều, nhà cũ phải sửa."],
 buy:[["warn","Liền kề The Harmony 89–96 m² khoảng 30–34,5 tỷ: tổng tiền thấp nhất khu, nhiều người hỏi nhất."],["warn","Song lập Riverside 200–220 m² khoảng 57–68 tỷ: so ít nhất 3 căn cùng khu."],["warn","Đơn lập từ khoảng 85 tỷ: người mua lại rất ít."]], pick:"Liền kề The Harmony 90 m² gần hồ, giá quanh 30 tỷ, hoặc song lập giáp kênh dưới 300 tr/m² đất, sổ rõ.",
 src:[["Batdongsan – biệt thự, liền kề Vinhomes Riverside (xem 24/12/2026)",BDS("ban-nha-biet-thu-lien-ke-vinhomes-riverside")],["Batdongsan – biệt thự, liền kề The Harmony",BDS("ban-nha-biet-thu-lien-ke-vinhomes-the-harmony")],["Batdongsan – cho thuê Vinhomes Riverside",BDS("nha-dat-cho-thue-vinhomes-riverside")],["Batdongsan – cho thuê The Harmony",BDS("nha-dat-cho-thue-vinhomes-the-harmony")],TV("Vinhomes Riverside","vinhomes-riverside-3187.html")]
 }, met(280,440,"Riverside – The Harmony")),
 big:"CÂN NHẮC, chọn đúng căn: liền kề The Harmony quanh 30 tỷ, vốn tự có mạnh.", text:"Khu biệt thự ven kênh, hồ hiếm trong nội thành, cư dân ổn định. Tổng tiền rất lớn, giá rao đang giảm nên còn chỗ trả giá.",
 fit:fit("Giữ giá khá nhưng tăng chậm, bán lâu.","Có người thuê, nhưng tiền thuê rất thấp so với giá mua.","Rất hợp gia đình tài chính mạnh, thích yên tĩnh.","Hợp nếu dùng vốn tự có."), risk:["Giá rao giảm khoảng 12,5% trong 12 tháng.","Tổng tiền lớn, ít người mua lại."],
 comp:[["Vinhomes Thăng Long","Thấp tầng","172–228 tr/m² đất","thap","Phía Tây, xa trung tâm hơn.","Hoài Đức, Hà Nội"],["Thấp tầng Vinhomes Smart City","Liền kề","172–229 tr/m² đất","thap","Tổng tiền thấp hơn nhiều.","Tây Mỗ, Hà Nội"]],
 s:S([42,"Giá rao 280–440 tr/m² đất.",[["Liền kề The Harmony","30–34,5 tỷ"],["Song lập Riverside","57–82,5 tỷ"]]],[82,"Biệt thự ven kênh, hồ trong nội thành rất hiếm.",[["Nguồn cung","chỉ còn mua lại"]]],[56,"Ít người đủ tiền mua.",[["Tin rao bán","khoảng 137 tin"]]],[64,"Hai cầu mới dự kiến 2027.",[["Cầu Trần Hưng Đạo","dự kiến 2027"]]],[58,"Liền kề, song lập dễ bán hơn đơn lập.",[["Liền kề","89–96 m²"]]],[88,"Đã bàn giao, sở hữu lâu dài.",[["Hình thức","mua lại"]]],[24,"Tiền thuê rất thấp so với giá mua.",[LAI]]),
 u:{sale:137,rentN:115,units:{"Liền kề":{p:[30,34.5],r:[26,35],k:"warn"},"Song lập":{p:[50,92],r:[32,50],k:"warn"},"Đơn lập":{p:[85,215],r:[48,110],k:"warn"}}}});

/* ========== 2. VINHOMES THĂNG LONG ========== */
own("vtl", {name:"Vinhomes Thăng Long", noi:"phía Tây Hà Nội", area:"thấp tầng Vinhomes quanh Hà Nội",
 pr:Object.assign({short:"Thăng Long", chuky:CHU("Giá rao Vinhomes Thăng Long gần như đi ngang, giảm khoảng 1,4% trong 12 tháng (Batdongsan, xem 08/12/2026)."), altTxt:"thấp tầng Vinhomes Smart City cách 3,8 km nếu muốn khu đông dân, đủ tiện ích hơn", handover:"đã bàn giao, có cư dân nhiều năm", handoverShort:"ra mắt 5/2016, nhiều tin ghi có sổ",
 nearby:[{km:3.8,...NB.smcl},{km:null,...NB.rvs}],
 nbRead:"Đơn giá rao Vinhomes Thăng Long khoảng 172–228 tr/m² đất, ngang thấp tầng Smart City, bằng khoảng một nửa Riverside.",
 zone:"Khoảng 24 ha trong khu Nam An Khánh, khoảng 798 căn biệt thự, liền kề, shophouse quanh hồ 10 ha. CĐT đã bán hết, chỉ còn mua lại",
 giaMets:[["Liền kề 90–94 m² (rao)","khoảng 17–21 tỷ"],["Nhà vườn, song lập 121–131 m² (rao)","khoảng 22,5–23,6 tỷ"],["Song lập góc, gần hồ 154–183 m² (rao)","khoảng 28–43 tỷ"],["Biệt thự 171–250 m² (rao)","khoảng 38–53 tỷ"]],
 towers:{TL:{name:"Thấp tầng Thăng Long",lo:true,per:0,short:"liền kề, song lập, đơn lập quanh hồ 10 ha",info:"Khoảng 798 căn liền kề, nhà vườn, song lập, đơn lập quanh hồ điều hòa 10 ha; trục chính Long Cảnh. Tin rao ít khi ghi dãy nên dùng chung khoảng giá cả khu.",nice2:"song lập 121–131 m² nền cao, không ngập trong các đợt mưa lớn",
  units:{"Liền kề":U([90,94],[17,21],"warn","10 tin 90–94 m², phần lớn 17–21 tỷ (182–228 tr/m² đất); 1 tin ghi hạ 3 tỷ còn 18 tỷ. 4 tin cho thuê 12–17 triệu.",{r:[12,17],rn:4}),
   "Song lập":U([121,183],[22.5,32],"warn","17 tin: 121–131 m² phần lớn 22,5–23,6 tỷ, 154–183 m² 28–32 tỷ, 2 căn góc nhìn hồ 43 tỷ. 12 tin cho thuê 123–166 m² phần lớn 17–20 triệu.",{r:[17,20],rn:12}),
   "Đơn lập":U([171,250],[38,53],"warn","8 tin căn 171–350 m² (gồm vài căn góc mặt hồ), phần lớn 38–53 tỷ; 1 tin cắt lỗ căn góc 200 m² giá trên 190 tr/m². 4 tin cho thuê 240–300 m² 18–32 triệu.",{r:[18,32],rn:4,cut:1})},
  faces:[["Mặt hồ",90,"đẹp nhất, giá cao hơn nhiều"],["Vườn hoa, công viên",84,"xanh, yên tĩnh"],["Trục Long Cảnh, đường 20 m",78,"rộng, dễ đỗ xe, ồn hơn"],["Đường nội khu",72,"giá mềm nhất"]]}},
 phap:[86,"Đã bàn giao nhiều năm, nhiều tin ghi sẵn sổ. Mua lại từ chủ nhà: xem sổ bản gốc, tình trạng thế chấp.",[["Hình thức","mua lại, sang tên sổ"]]],
 xd:[72,"Khu khoảng 10 năm tuổi, có căn còn thô, có căn đã hoàn thiện: xem chống thấm và dấu vết ngập ở tầng 1, hầm.",[["Tuổi khu","khoảng 10 năm"]]],
 vitri:[52,"An Khánh, cạnh Đại lộ Thăng Long. Tới Hồ Gươm khoảng 20,9 km, 51 phút lái xe; Trung tâm Hội nghị Quốc gia 11,5 km, 17 phút (Google Maps).",[["Tới Hồ Gươm","khoảng 20,9 km, 51 phút"],["Trung tâm Hội nghị Quốc gia","11,5 km, 17 phút"],["Vinhomes Smart City","3,8 km, 9 phút"]]],
 center:{v:"Hồ Gươm khoảng 51 phút",s:"khoảng 20,9 km lái xe; giờ cao điểm lâu hơn"},
 infra:[["Metro","Metro số 5 Văn Cao – Hòa Lạc (dọc Đại lộ Thăng Long)",1,"build:2030","khởi công 12/2025, chưa có mốc chạy tàu chính thức"],["Đường lớn","Đại lộ Thăng Long",null,"run","đang khai thác, sát khu"],["Vành đai","Đường song hành Vành đai 4",null,"run","thông xe kỹ thuật 6/2026"],["Thoát nước","Hồ điều hòa Yên Nghĩa 1, 2 và trạm bơm",null,"build:2026","dự kiến quý IV/2026, chưa xác nhận đã xong"]],
 ngoai:[72,"Trong khu: hồ điều hòa 10 ha (hồ cảnh quan, chưa thấy nguồn ghi được tắm), Vinschool, nhà câu lạc bộ, bể bơi. Ngoài khu: công viên Thiên Đường Bảo Sơn 3,5 km, 7 phút; Vinhomes Smart City 3,8 km có trung tâm thương mại, Vinmec; sân bay Nội Bài 33,4 km.",
  [["Hồ điều hòa trong khu","10 ha, hồ cảnh quan"],["Thiên Đường Bảo Sơn","3,5 km, 7 phút"],["Vinhomes Smart City","3,8 km, 9 phút"],["Sân bay Nội Bài","33,4 km, 59 phút"]]],
 qh:[80,"Metro số 5 khởi công 12/2025 chạy dọc Đại lộ Thăng Long, đường song hành Vành đai 4 đã thông xe kỹ thuật 6/2026."], noi:[78,"Hồ 10 ha giữa khu, Vinschool, nhà câu lạc bộ, bể bơi; quy mô vừa nên ít hàng quán lớn."],
 cd:[80,"Cư dân ổn định khoảng 10 năm, chủ yếu gia đình làm việc phía Tây Hà Nội."], lapnay:[84,"Ở được ngay; hỏi hàng xóm đường trước nhà có ngập khi mưa lớn không."], laptl:[78,"Khu đã hoàn chỉnh; quanh khu Nam An Khánh còn nhiều đất đang xây."],
 gia:[54,"Đơn giá đất khoảng 172–228 tr/m²; liền kề từ khoảng 17 tỷ, song lập từ khoảng 22,5 tỷ."], tk:[52,"Khoảng 67 tin bán, người mua chủ yếu là gia đình phía Tây."], khanTxt:[68,"Khu đã kín, nhưng quanh An Khánh còn nhiều dự án thấp tầng khác."],
 tang:[66,"Nhìn 3–5 năm tới: trông vào metro số 5 và đường song hành Vành đai 4; ngập kéo giá lại.",[["Metro số 5","khởi công 12/2025"]]], giugia:[68,"Giá rao gần như đi ngang 12 tháng; tin cắt lỗ ít."],
 rr:[42,"Khu Nam An Khánh ngập nhiều lần khi mưa lớn: 9/2024, 8/2025, và sáng 17/9/2026 nước 0,7–1 m ở cổng chào khu đô thị (Tiền Phong). Bài báo không nêu riêng Vinhomes Thăng Long: phải hỏi đúng dãy nhà.",[["Đợt gần nhất","9/2026, 0,7–1 m ở cổng chào Nam An Khánh"]]],
 buy:[["warn","Song lập 121–131 m² khoảng 22,5–23,6 tỷ: nhiều tin để so giá nhất."],["warn","Liền kề 90–94 m² khoảng 17–18 tỷ: tổng tiền thấp nhất khu."],["warn","Căn góc mặt hồ từ khoảng 38 tỷ: đẹp nhưng ít người mua lại."]], pick:"Song lập 121–131 m² ở dãy không ngập, giá quanh 22,5 tỷ, sổ rõ.",
 risk:["Hỏi cư dân cùng dãy về các đợt ngập 9/2024, 8/2025, 9/2026 trước khi cọc; đi xem lại sau một trận mưa lớn.","Yêu cầu xem sổ, tình trạng thế chấp.",{cash:"Trả thẳng: so ít nhất 3 tin cùng loại, cùng dãy trước khi trả giá.",loan:"Khoản vay lớn: thử tính với lãi thả nổi 13–16%/năm trước khi cọc."}],
 src:[["Batdongsan – nhà đất bán Vinhomes Thăng Long (xem 24/12/2026)",BDS("nha-dat-ban-vinhomes-thang-long")],["Batdongsan – cho thuê Vinhomes Thăng Long",BDS("nha-dat-cho-thue-vinhomes-thang-long")],["Tiền Phong – khu Nam An Khánh ngập (19/09/2026)","https://tienphong.vn/mua-nha-trieu-usd-van-loay-hoay-chong-ngap-post1877748.tpo"],["Lao Động – khu nhà liền kề triệu đô ở Hà Nội lại ngập sâu","https://news.laodong.vn/xa-hoi/khu-nha-lien-ke-trieu-do-o-ha-noi-lai-ngap-sau-trong-nuoc-1587327.ldo"]]
 }, met(172,228,"Vinhomes Thăng Long")),
 big:"CÂN NHẮC, chọn đúng căn: song lập quanh 22,5 tỷ, dãy không ngập.", text:"Khu ổn định, có hồ 10 ha, sắp có metro số 5 chạy qua. Điểm trừ lớn là khu Nam An Khánh ngập nhiều lần khi mưa lớn.",
 fit:fit("Trông vào metro số 5; phải giữ dài.","Có người thuê, nhưng tiền thuê rất thấp so với giá mua.","Hợp gia đình làm việc phía Tây, chọn dãy không ngập.","Hợp nếu dùng vốn tự có."), risk:["Khu Nam An Khánh ngập khi mưa lớn.","Xa trung tâm, khoảng 51 phút tới Hồ Gươm."],
 comp:[["Thấp tầng Vinhomes Smart City","Liền kề","172–229 tr/m² đất","ngang","Khu đông dân, đủ tiện ích hơn.","Tây Mỗ, Hà Nội"],["Vinhomes Riverside – The Harmony","Thấp tầng","280–440 tr/m² đất","cao","Gần trung tâm hơn, cảnh quan kênh, hồ.","Long Biên, Hà Nội"]],
 s:S([54,"Giá rao 172–228 tr/m² đất.",[["Liền kề","17–21 tỷ"],["Song lập","22,5–32 tỷ"]]],[68,"Khu đã kín, quanh vùng còn dự án khác.",[["Quy mô","khoảng 798 căn"]]],[52,"Người mua lại là gia đình phía Tây.",[["Tin rao bán","khoảng 67 tin"]]],[66,"Metro số 5, song hành Vành đai 4.",[["Metro số 5","khởi công 12/2025"]]],[60,"Song lập 121–131 m² nhiều tin nhất.",[["Song lập","22,5–23,6 tỷ"]]],[86,"Đã bàn giao, nhiều tin ghi có sổ.",[["Hình thức","mua lại"]]],[24,"Tiền thuê rất thấp so với giá mua.",[LAI]]),
 u:{sale:67,rentN:31,units:{"Liền kề":{p:[17,21],r:[12,17],k:"warn"},"Song lập":{p:[22.5,32],r:[17,20],k:"warn"},"Đơn lập":{p:[38,53],r:[18,32],k:"warn"}}}});

/* ========== 3. VINHOMES IMPERIA HẢI PHÒNG ========== */
const F_I = [["Hồ, công viên trung tâm",90,"đẹp, giữ giá tốt nhất"],["Quảng trường, khu thương mại",82,"dễ kinh doanh, ồn hơn"],["Đường nội khu",74,"yên tĩnh, giá mềm hơn"]];
const I_SL = "7 tin song lập 144–164 m² ở The Venice, The Manhattan: phần lớn 18–21,95 tỷ (119–152 tr/m² đất), rẻ nhất 17,2 tỷ. 2 tin cho thuê nguyên căn 144 m²: 35 và 60 triệu.";
own("imhp", {name:"Vinhomes Imperia Hải Phòng", noi:"Hải Phòng", area:"thấp tầng Vinhomes ở Hải Phòng", alias:["the venice","the monaco","the paris","the manhattan","vinhomes thuong ly","vin thuong ly"],
 pr:Object.assign({short:"Imperia Hải Phòng", chuky:CHU("Giá rao Vinhomes Imperia giảm khoảng 13,2% trong 12 tháng (Batdongsan, xem 08/12/2026)."), altTxt:"liền kề Vinhomes Marina cách 8,4 km nếu cần tổng tiền dưới 13 tỷ", handover:"đã bàn giao từ 9/2018", handoverShort:"khởi công 3/2017",
 nearby:[{km:8.4,...NB.vmar},{km:11.8,...NB.vri}],
 nbRead:"Đơn giá rao Imperia khoảng 119–179 tr/m² đất, cao nhất nhóm Vinhomes Hải Phòng vì gần trung tâm cũ.",
 zone:"Khoảng 78,5 ha bên sông Cấm, mật độ xây 34,6%, khoảng 1.480 căn thấp tầng trong 4 phân khu The Venice, The Manhattan, The Paris, The Monaco. CĐT đã bán hết, chỉ còn mua lại",
 giaMets:[["The Venice liền kề 96–120 m² (rao)","khoảng 15,7–17,5 tỷ"],["Song lập 144–164 m² (rao)","khoảng 18–22 tỷ"],["The Paris song lập 200 m² (rao)","khoảng 21,5–22,5 tỷ"],["Nhà mặt đường Bạch Đằng 105–135 m² (rao)","khoảng 17,5–22,5 tỷ"]],
 towers:{
  VE:{name:"The Venice",alias:["the venice","venice"],lo:true,per:0,short:"liền kề, song lập, tổng tiền thấp nhất khu",info:"Phân khu có liền kề 96–98 m² và song lập 144 m², nhiều tin rao nhất.",nice2:"liền kề 96–98 m² đã hoàn thiện, gần công viên",
   units:{"Liền kề":U([96,120],[15.65,17.5],"warn","3 tin: 96 m² 16,5 tỷ, 98 m² đủ nội thất 17,5 tỷ, 120 m² 15,65 tỷ. Ít tin, giá chỉ để tham khảo. 5 tin cho thuê nguyên căn 96–114 m² cả khu: 25–40 triệu; nhiều căn chia phòng cho thuê dịch vụ 6–12 triệu mỗi phòng.",{r:[25,40],rn:5}),
    "Song lập":U([144,164],[18,21.95],"warn",I_SL,{r:[35,60],rn:2})},faces:F_I},
  MH:{name:"The Manhattan",alias:["the manhattan","manhattan"],lo:true,per:0,short:"song lập 144–164 m²",info:"Phân khu song lập 144–164 m², có căn lớn hơn; 1 tin cho thuê căn 251,8 m² 95 triệu.",nice2:"song lập 144 m² đã hoàn thiện, có thang máy",
   units:{"Song lập":U([144,164],[18,21.95],"warn",I_SL,{r:[35,60],rn:2})},faces:F_I},
  PA:{name:"The Paris",alias:["the paris","paris","pari"],lo:true,per:0,short:"535 căn, song lập 200 m²",info:"Phân khu 535 căn; tin rao có song lập 200 m² và đơn lập góc nhìn công viên.",nice2:"song lập 200 m² có thang máy, giá quanh 21,5 tỷ",
   units:{"Song lập":U([200,200],[21.5,22.5],"warn","2 tin 200 m² 21,5 và 22,5 tỷ (108–113 tr/m² đất). Ít tin, giá chỉ để tham khảo. Chưa có tin cho thuê riêng."),
    "Đơn lập":U([405,405],[59.8,59.8],"warn","1 tin góc nhìn công viên 405 m² 59,8 tỷ. Ít tin, giá chỉ để tham khảo. Chưa có tin cho thuê riêng.")},faces:F_I},
  MO:{name:"The Monaco",alias:["the monaco","monaco"],lo:true,per:0,short:"82 dinh thự, cao cấp nhất khu",info:"Phân khu cao cấp nhất, 82 dinh thự theo CĐT; nhiều căn có công viên trước và sau nhà.",nice2:"căn 250–270 m² nhìn công viên",
   units:{"Song lập":U([250,250],[25,25],"warn","1 tin nhà thô 250 m² nhìn công viên 25 tỷ. Ít tin, giá chỉ để tham khảo. Chưa có tin cho thuê riêng."),
    "Đơn lập":U([270,433],[36,57],"warn","2 tin: 270 m² 36 tỷ, 433 m² đủ nội thất 57 tỷ. Ít tin, giá chỉ để tham khảo. Chưa có tin cho thuê riêng.")},faces:F_I},
  BH:{name:"Nhà mặt Bạch Đằng, quảng trường",alias:["bh01","shophouse imperia"],lo:true,per:0,short:"nhà 6 tầng mặt đường, hợp kinh doanh",info:"Dãy BH01 mặt đường Bạch Đằng xây 6 tầng, đất 105–135 m², và shophouse quanh quảng trường.",nice2:"căn BH01 đoạn không vướng dải phân cách",
   units:{"Shophouse":U([105,157],[17.5,38],"warn","4 tin: BH01 108 m² 17,5 tỷ, 105 m² 22,5 tỷ (tin ghi đang có khách thuê 60 triệu/tháng), 135 m² thô 22 tỷ; căn góc 3 mặt tiền 157 m² 38 tỷ. Chưa có tin cho thuê nguyên căn riêng dãy này.")},faces:[["Mặt đường Bạch Đằng",86,"kinh doanh tốt nhất, ồn"],["Quảng trường",86,"đông người qua lại"]]}},
 phap:[88,"Đã bàn giao từ 9/2018, sở hữu lâu dài theo trang tổng hợp. Xem sổ bản gốc, tình trạng thế chấp.",[["Hình thức","mua lại, sang tên sổ"],["Sở hữu","lâu dài"]]],
 xd:[76,"Khu khoảng 8 năm tuổi; còn căn thô, nhiều căn chủ đã hoàn thiện, lắp thang máy.",[["Tuổi khu","khoảng 8 năm"]]],
 vitri:[90,"Thượng Lý, Hồng Bàng, bên sông Cấm. Tới Nhà hát Lớn khoảng 3,2 km, 9 phút lái xe; sân bay Cát Bi 11 km, 29 phút (Google Maps).",[["Tới Nhà hát Lớn","khoảng 3,2 km, 9 phút"],["Sân bay Cát Bi","11 km, 29 phút"],["Aeon Mall Lê Chân","5,9 km, 18 phút"]]],
 center:{v:"Trung tâm Hải Phòng khoảng 9 phút",s:"khoảng 3,2 km tới Nhà hát Lớn"},
 infra:[["Cầu","Cầu Hoàng Văn Thụ sang Thủy Nguyên",1,"run","thông xe 2020"],["Hành chính","Trung tâm hành chính mới Bắc sông Cấm",3,"build:2027","đang xây"],["Thương mại","Vincom Imperia, tháp 45 tầng trong khu",null,"run","trung tâm thương mại, khách sạn"],["Thương mại","Aeon Mall Hải Phòng Lê Chân",5.9,"run","18 phút lái xe"],["Sân bay","Sân bay Cát Bi",11,"run","29 phút lái xe"]],
 ngoai:[90,"Trong khu: tháp 45 tầng có Vincom, khách sạn; quảng trường ánh sáng 3,18 ha, Vinschool, hồ bơi, golf mini. Sông Cấm để ngắm, không phải chỗ tắm. Ngoài khu: Nhà hát Lớn 3,2 km, Aeon Mall Lê Chân 5,9 km, đảo Vũ Yên (VinWonders) 11,8 km, sân bay Cát Bi 11 km.",
  [["Vincom, tháp 45 tầng","trong khu"],["Quảng trường ánh sáng","3,18 ha, trong khu"],["Nhà hát Lớn Hải Phòng","3,2 km, 9 phút"],["Aeon Mall Lê Chân","5,9 km, 18 phút"],["Royal Island, VinWonders Vũ Yên","11,8 km, 24 phút"],["Sân bay Cát Bi","11 km, 29 phút"]]],
 qh:[76,"Trung tâm hành chính mới Bắc sông Cấm đang xây, cách khoảng 3 km qua cầu Hoàng Văn Thụ, dự kiến 2027."], noi:[86,"Vincom, quảng trường, Vinschool, hồ bơi trong khu; mật độ xây 34,6%."],
 cd:[84,"Cư dân ổn định khoảng 8 năm, có nhiều chuyên gia nước ngoài."], lapnay:[86,"Ở được ngay, khu đã đông."], laptl:[82,"Khu đã hoàn chỉnh, sát trung tâm cũ, gần trung tâm hành chính mới."],
 gia:[56,"Đơn giá đất khoảng 119–179 tr/m², cao nhất nhóm Vinhomes Hải Phòng; liền kề từ khoảng 15,7 tỷ."], giaBig:"Đơn lập khoảng 36–60 tỷ: ở Hải Phòng rất ít người mua.", tk:[52,"Chỉ khoảng 20 tin bán: ít hàng để so giá, người mua lại cũng ít."], khanTxt:[70,"Khu Vinhomes duy nhất sát trung tâm cũ; nhưng Royal Island còn nhiều hàng mới."], nice2:"song lập 144 m² đã hoàn thiện, giá quanh 18 tỷ",
 tang:[62,"Nhìn 3–5 năm tới: hưởng trung tâm hành chính mới 2027; Royal Island còn nhiều hàng nên khó tăng nhanh.",[["Trung tâm hành chính mới","dự kiến 2027"]]], giugia:[62,"Giá rao giảm khoảng 13,2% trong 12 tháng, nhưng chưa thấy tin ghi cắt lỗ."], rr:[74,"Rủi ro chính: ít tin để so giá, người mua lại ở tỉnh ít."],
 buy:[["warn","Song lập 144 m² phần lớn từ 18 tỷ, rẻ nhất có tin 17,2 tỷ: gần bằng giá liền kề mà đất rộng hơn, nên xem trước."],["warn","Liền kề 96–98 m² khoảng 16,5–17,5 tỷ: chỉ vài tin."],["warn","Nhà mặt Bạch Đằng khoảng 17,5–22,5 tỷ: hợp kinh doanh, xem kỹ đoạn đường."]], pick:"Song lập 144 m² The Venice, The Manhattan đã hoàn thiện, giá quanh 18 tỷ, sổ rõ.",
 src:[["Batdongsan – nhà đất bán Vinhomes Imperia Hải Phòng (xem 24/12/2026)",BDS("nha-dat-ban-vinhomes-imperia-hai-phong")],["Batdongsan – cho thuê Vinhomes Imperia Hải Phòng",BDS("nha-dat-cho-thue-vinhomes-imperia-hai-phong")],TV("Vinhomes Imperia Hải Phòng","vinhomes-imperia-hai-phong-3174.html")]
 }, met(119,179,"Vinhomes Imperia Hải Phòng")),
 big:"CÂN NHẮC, chọn đúng căn: song lập 144 m² quanh 18 tỷ, vốn tự có.", text:"Khu Vinhomes gần trung tâm Hải Phòng nhất, đủ tiện ích, cư dân ổn định. Giá rao đang giảm, người mua lại ít.",
 fit:fit("Trông vào trung tâm hành chính mới; tăng chậm.","Có người thuê nguyên căn và thuê phòng dịch vụ, nhưng phải tự vận hành.","Rất hợp gia đình ở trung tâm Hải Phòng.","Hợp nếu dùng vốn tự có."), risk:["Giá rao giảm khoảng 13,2% trong 12 tháng.","Ít tin rao, khó so giá."],
 comp:[["Vinhomes Marina Cầu Rào 2","Thấp tầng","79–131 tr/m² đất","thap","Tổng tiền thấp hơn, xa trung tâm hơn.","Lê Chân, Hải Phòng"],["Vinhomes Royal Island","Thấp tầng","86–113 tr/m² đất","thap","Đảo mới, còn nhiều hàng.","Thủy Nguyên, Hải Phòng"]],
 s:S([56,"Giá rao 119–179 tr/m² đất.",[["Liền kề","15,7–17,5 tỷ"],["Song lập 144–164 m²","18–22 tỷ"]]],[70,"Khu Vinhomes duy nhất sát trung tâm cũ.",[["Tin rao bán","khoảng 20 tin"]]],[52,"Người mua lại ít.",[["Người mua tiếp theo","gia đình khá giả Hải Phòng"]]],[62,"Trung tâm hành chính mới dự kiến 2027.",[["Khoảng cách","khoảng 3 km"]]],[62,"Song lập 144 m² giá ngang liền kề.",[["Song lập 144 m²","từ 17,2 tỷ"]]],[88,"Đã bàn giao, sở hữu lâu dài.",[["Bàn giao","từ 9/2018"]]],[32,"Có khách thuê nguyên căn, thuê phòng dịch vụ.",[LAI]]),
 u:{sale:20,rentN:20,units:{"Liền kề":{p:[15.65,17.5],r:[25,40],k:"warn"},"Song lập":{p:[18,21.95],r:[35,60],k:"warn"},"Đơn lập":{p:[36,59.8],k:"warn"},"Shophouse":{p:[17.5,38],k:"warn"}}}});

/* ========== 4. VINHOMES MARINA CẦU RÀO 2 ========== */
const F_M = [["Hồ điều hòa",90,"đẹp nhất, giá cao hơn"],["Công viên",84,"xanh, yên tĩnh"],["Đường nội khu",74,"giá mềm nhất"]];
own("vmar", {name:"Vinhomes Marina Cầu Rào 2", noi:"Hải Phòng", area:"thấp tầng Vinhomes ở Hải Phòng", alias:["ngoc trai","sao bien","hai au","san ho","vin marina"],
 pr:Object.assign({short:"Marina", chuky:CHU("Giá rao Vinhomes Marina giảm khoảng 15% trong 12 tháng (Batdongsan, xem 08/12/2026)."), altTxt:"liền kề Tài Lộc, Vinhomes Royal Island nếu cần tổng tiền 6–7 tỷ", handover:"đã bàn giao", handoverShort:"ra mắt 12/2018, nhiều tin ghi sẵn sổ đỏ",
 nearby:[{km:8.4,...NB.imhp},{km:15.7,...NB.vri}],
 nbRead:"Đơn giá rao Marina khoảng 79–131 tr/m² đất, thấp hơn Imperia, ngang phần giá cao của Royal Island.",
 zone:"Khoảng 49,2 ha bên sông Lạch Tray, mật độ xây 29%, 1.153 căn thấp tầng trong 4 phân khu San Hô, Hải Âu, Ngọc Trai, Sao Biển quanh hồ 7,2 ha. CĐT đã bán hết, chỉ còn mua lại",
 giaMets:[["Liền kề 75–120 m² (rao)","khoảng 8,7–12,5 tỷ"],["Song lập 165–238 m² (rao)","khoảng 18,3–20,5 tỷ"],["Nhà mặt đường Hải Đăng 105–120 m² (rao)","khoảng 11,5–23,8 tỷ"]],
 towers:{
  SH:{name:"San Hô, Hải Âu (liền kề)",alias:["san ho","hai au"],lo:true,per:0,short:"liền kề 75–120 m², nhiều tin nhất",info:"Hai phân khu liền kề đất 75–120 m². Tin rao ít khi ghi rõ dãy nên dùng chung khoảng giá.",nice2:"liền kề 87–90 m² đã hoàn thiện, có thang máy, gần công viên",
   units:{"Liền kề":U([75,120],[8.7,12.5],"ok","18 tin 75–120 m², phần lớn 8,7–12,5 tỷ (79–131 tr/m² đất); căn 120 m² có tin 7,8 tỷ. 7 tin cho thuê nguyên căn 90–105 m² phần lớn 30–45 triệu, thường đã chia 5–8 phòng đủ đồ.",{r:[30,45],rn:7})},faces:F_M},
  NT:{name:"Ngọc Trai, Sao Biển (biệt thự)",alias:["ngoc trai","sao bien"],lo:true,per:0,short:"song lập, đơn lập quanh hồ",info:"Hai phân khu biệt thự quanh hồ điều hòa; còn nhiều căn nhà thô.",nice2:"song lập 180–200 m² nhìn hồ, có thang máy",
   units:{"Song lập":U([165,238],[18.3,20.5],"warn","8 tin 165–238 m², phần lớn 18,3–20,5 tỷ (88–111 tr/m² đất), căn góc 238 m² 16,5 tỷ. 1 tin cho thuê nguyên căn 180 m² 70 triệu, không ghi rõ loại nhà."),
    "Đơn lập":U([239,350],[25,33],"warn","3 tin: 239 m² 25 tỷ, 350 m² nhìn hồ 30 và 33 tỷ. Ít tin, giá chỉ để tham khảo. Chưa có tin cho thuê.")},faces:F_M},
  HD:{name:"Mặt đường Hải Đăng, Cầu Rào 3",alias:["hai dang"],lo:true,per:0,short:"nhà mặt trục chính, hợp kinh doanh",info:"Nhà mặt trục chính Hải Đăng và mặt đường Cầu Rào 3, xây 5–6 tầng.",nice2:"căn 105 m² mặt Hải Đăng đã hoàn thiện, có sổ",
   units:{"Shophouse":U([105,165],[11.5,23.8],"warn","4 tin: 105 m² 11,5 tỷ, 120 m² 23,5 và 23,8 tỷ (tin ghi đang có khách thuê 60 triệu/tháng), 165 m² mặt Cầu Rào 3 22 tỷ. Chỉ có tin cho thuê tầng 1: 100–140 m² 14–18 triệu.")},faces:[["Mặt đường Hải Đăng",86,"kinh doanh tốt nhất khu"],["Mặt đường Cầu Rào 3",80,"xe qua lại nhiều, ồn"]]}},
 phap:[88,"Đã bàn giao, nhiều tin ghi sẵn sổ đỏ lâu dài. Xem sổ bản gốc, tình trạng thế chấp.",[["Hình thức","mua lại, sang tên sổ"]]],
 xd:[76,"Khu khoảng 6–7 năm tuổi; biệt thự còn nhiều căn thô, liền kề phần lớn đã hoàn thiện.",[["Tuổi khu","khoảng 6–7 năm"]]],
 vitri:[80,"Lê Chân, bên sông Lạch Tray. Tới Nhà hát Lớn khoảng 6,4 km, 17 phút lái xe; sân bay Cát Bi 5,7 km, 11 phút (Google Maps).",[["Tới Nhà hát Lớn","khoảng 6,4 km, 17 phút"],["Sân bay Cát Bi","5,7 km, 11 phút"],["Aeon Mall Lê Chân","3,2 km, 8 phút"]]],
 center:{v:"Trung tâm Hải Phòng khoảng 17 phút",s:"khoảng 6,4 km tới Nhà hát Lớn"},
 infra:[["Thương mại","Aeon Mall Hải Phòng Lê Chân",3.2,"run","8 phút lái xe"],["Sân bay","Sân bay Cát Bi",5.7,"run","11 phút lái xe"],["Hành chính","Trung tâm hành chính mới Bắc sông Cấm",null,"build:2027","đang xây"],["Biển","Biển Đồ Sơn",22.4,"run","32 phút lái xe"]],
 ngoai:[86,"Trong khu: hồ điều hòa 7,2 ha (hồ cảnh quan, chưa thấy nguồn ghi được tắm), bể bơi bốn mùa, công viên. Ngoài khu: Aeon Mall Lê Chân 3,2 km, sân bay Cát Bi 5,7 km, biển Đồ Sơn 22,4 km (biển tự nhiên, tắm được theo mùa).",
  [["Hồ điều hòa trong khu","7,2 ha, hồ cảnh quan"],["Aeon Mall Lê Chân","3,2 km, 8 phút"],["Sân bay Cát Bi","5,7 km, 11 phút"],["Biển Đồ Sơn","22,4 km, 32 phút"],["Royal Island, VinWonders Vũ Yên","15,7 km, 31 phút"]]],
 qh:[70,"Khu đã ổn định, gần Aeon Mall, sân bay; hưởng gián tiếp trung tâm hành chính mới Bắc sông Cấm."], noi:[82,"Hồ 7,2 ha, bể bơi bốn mùa, công viên; mật độ xây chỉ 29%."],
 cd:[82,"Cư dân ổn định, có chuyên gia nước ngoài; một số dãy nhiều căn chia phòng nên đông người hơn."], lapnay:[84,"Ở được ngay, khu đã có cư dân."], laptl:[80,"Khu đã hoàn chỉnh, gần Aeon Mall và sân bay."],
 gia:[66,"Liền kề khoảng 8,7–12,5 tỷ, 79–131 tr/m² đất: thấp hơn Imperia."], tk:[56,"Khoảng 33 tin bán; liền kề dưới 12 tỷ dễ bán nhất nhóm Vinhomes Hải Phòng."], khanTxt:[62,"1.153 căn, không có thêm hàng mới trong khu; Royal Island còn nhiều hàng cạnh tranh."],
 tang:[60,"Nhìn 3–5 năm tới: tăng chậm vì Royal Island còn nhiều hàng mới.",[["Tình trạng khu","đã hoàn chỉnh"]]], giugia:[60,"Giá rao giảm khoảng 15% trong 12 tháng, nhiều tin ghi cần tiền, giá rẻ nhất khu."], rr:[74,"Rủi ro chính: giá rao đang giảm, chênh nhau nhiều giữa các căn cùng diện tích."],
 buy:[["ok","Liền kề 75–90 m² khoảng 8,7–10,5 tỷ, có sổ: tổng tiền vừa phải, 7 tin cho thuê nguyên căn 30–45 triệu."],["warn","Song lập 165–200 m² khoảng 18,3–19 tỷ: đẹp để ở, người mua lại ít."],["warn","Nhà mặt Hải Đăng khoảng 11,5–23,8 tỷ: giá chênh gấp đôi, xem đúng đoạn đường."]], pick:"Liền kề 87–90 m² San Hô, Hải Âu đã hoàn thiện, có thang máy, giá quanh 10 tỷ, sổ rõ.",
 src:[["Batdongsan – nhà đất bán Vinhomes Marina (xem 24/12/2026)",BDS("nha-dat-ban-vinhomes-marina-cau-rao-2")],["Batdongsan – cho thuê Vinhomes Marina",BDS("nha-dat-cho-thue-vinhomes-marina-cau-rao-2")],TV("Vinhomes Marina","vinhomes-marina-2244.html")]
 }, met(79,131,"Vinhomes Marina")),
 big:"CÂN NHẮC, chọn đúng căn: liền kề có sổ quanh 10 tỷ, vay ít.", text:"Liền kề Vinhomes có tổng tiền vừa phải, gần Aeon Mall và sân bay, khu đã có cư dân. Giá rao đang giảm nên phải trả giá.",
 fit:fit("Tăng chậm, Royal Island còn nhiều hàng.","Khá: thuê nguyên căn 30–45 triệu, tốt nhất nhóm thấp tầng này.","Hợp gia đình Hải Phòng.","Hợp nếu vay ít."), risk:["Giá rao giảm khoảng 15% trong 12 tháng.","Biệt thự ít người mua lại."],
 comp:[["Vinhomes Imperia Hải Phòng","Thấp tầng","119–179 tr/m² đất","cao","Gần trung tâm hơn.","Hồng Bàng, Hải Phòng"],["Vinhomes Royal Island","Thấp tầng","86–113 tr/m² đất","ngang","Đảo mới, nhiều tiện ích vui chơi.","Thủy Nguyên, Hải Phòng"]],
 s:S([66,"Giá rao 79–131 tr/m² đất.",[["Liền kề","8,7–12,5 tỷ"],["Song lập","18,3–20,5 tỷ"]]],[62,"Không có thêm hàng mới trong khu.",[["Quy mô","1.153 căn"]]],[56,"Liền kề dưới 12 tỷ dễ bán hơn.",[["Tin rao bán","khoảng 33 tin"]]],[60,"Tăng chậm.",[["Tình trạng khu","đã hoàn chỉnh"]]],[70,"Liền kề 75–90 m² tổng tiền vừa phải.",[["Liền kề 75 m²","8,5–9,6 tỷ"]]],[88,"Đã bàn giao, nhiều tin ghi sẵn sổ.",[["Hình thức","mua lại"]]],[44,"Thuê nguyên căn 30–45 triệu.",[["Tin cho thuê","khoảng 22 tin"],LAI]]),
 u:{sale:33,rentN:22,units:{"Liền kề":{p:[8.7,12.5],r:[30,45],k:"ok"},"Song lập":{p:[18.3,20.5],k:"warn"},"Đơn lập":{p:[25,33],k:"warn"},"Shophouse":{p:[11.5,23.8],k:"warn"}}}});

/* ========== 5. VINHOMES DRAGON BAY ========== */
own("vdb", {name:"Vinhomes Dragon Bay", noi:"Hạ Long", area:"thấp tầng Vinhomes ở Hạ Long", conf:"Thấp", alias:["ben doan","vinhomes ben doan","hoang gia ha long","my gia","phu gia"],
 pr:Object.assign({short:"Dragon Bay", chuky:CHU("Giá rao Vinhomes Dragon Bay giảm khoảng 44,9% trong 12 tháng (Batdongsan, xem 08/12/2026): dễ trả giá nhưng ít người mua."), altTxt:"chờ thêm giá ổn định, hoặc so với Vinhomes Global Gate Hạ Long cách 19,1 km", handover:"đã bàn giao", handoverShort:"ra mắt 3/2016, tin rao ghi sổ đỏ lâu dài",
 nearby:[{km:19.1,n:"Vinhomes Global Gate Hạ Long",at:"Hạ Long – Quảng Yên",st:"Chưa bàn giao",m:PR.hlx&&PR.hlx.pmCmp||[70,158],p2:null,tip:"Dự án mới rất lớn, cạnh tranh trực tiếp."}],
 nbRead:"Dragon Bay đã có cư dân, sát trung tâm Hòn Gai; Vinhomes Global Gate Hạ Long là khu mới, còn nhiều hàng.",
 zone:"Khoảng 68,35 ha ở Bến Đoan, Hồng Gai, 3 phân khu Hoàng Gia, Mỹ Gia, Phú Gia và khoảng 380 shophouse. CĐT đã bán hết, chỉ còn mua lại",
 giaMets:[["Liền kề 90–96 m² (rao)","khoảng 14–15 tỷ"],["Căn góc mặt biển 120 m² (rao)","khoảng 19 tỷ"],["Biệt thự 255 m² mặt biển (rao)","khoảng 40 tỷ"]],
 towers:{BD:{name:"Thấp tầng Dragon Bay",lo:true,per:0,short:"liền kề, shophouse, biệt thự ven vịnh",info:"3 phân khu Hoàng Gia, Mỹ Gia, Phú Gia và shophouse đất 90–189 m², mặt tiền 6–9 m, xây 4 tầng. Tin rao rất ít khi ghi phân khu nên dùng chung khoảng giá.",nice2:"liền kề 96 m² đã hoàn thiện, có thang máy, giá 14 tỷ trở xuống",
  units:{"Liền kề":U([90,96],[14,15],"warn","7 tin 90–96 m²: phần lớn 14–15 tỷ (146–156 tr/m² đất), 3 tin cắt lỗ. Có tin 128 m² 10,2 tỷ ghi cần tiền gấp; căn góc 120–135 m² 19–30 tỷ. Chưa có tin cho thuê trong khu.",{cut:3}),
   "Shophouse":U([150,150],[7,7],"warn","1 tin 150 m² 7 tỷ, thấp bất thường so với cả khu: phải kiểm tra kỹ sổ, vị trí. Ít tin, giá chỉ để tham khảo. Chưa có tin cho thuê."),
   "Đơn lập":U([255,255],[40,40],"warn","1 tin biệt thự mặt biển 255 m² 40 tỷ, ghi sổ đỏ vĩnh viễn. Ít tin, giá chỉ để tham khảo. Chưa có tin cho thuê.")},
  faces:[["Mặt biển, vịnh Hạ Long",92,"đẹp nhất, giá cao hơn nhiều"],["Quảng trường, đường lớn",80,"kinh doanh được"],["Đường nội khu",72,"giá mềm nhất"]]}},
 phap:[86,"Đã bàn giao, tin rao ghi sổ đỏ vĩnh viễn. Xem sổ bản gốc, thời hạn sở hữu, tình trạng thế chấp.",[["Hình thức","mua lại, sang tên sổ"]]],
 xd:[70,"Khu khoảng 9 năm tuổi, sát biển: xem gỉ sét, thấm, hệ thống cửa.",[["Tuổi khu","khoảng 9 năm"]]],
 vitri:[88,"Bến Đoan, Hồng Gai. Tới Quảng trường 30-10 khoảng 3,7 km, 5 phút lái xe; bãi tắm Bãi Cháy 7 km, 13 phút (Google Maps).",[["Tới Quảng trường 30-10","khoảng 3,7 km, 5 phút"],["Bãi tắm Bãi Cháy","7 km, 13 phút"],["Tới Hồ Gươm","khoảng 157 km, 2 giờ 20 phút"]]],
 center:{v:"Trung tâm Hạ Long khoảng 5 phút",s:"khoảng 3,7 km tới Quảng trường 30-10"},
 infra:[["Cầu","Cầu Bãi Cháy",null,"run","đang khai thác"],["Cao tốc","Cao tốc Hạ Long – Hải Phòng",8,"run","đang khai thác"],["Sân bay","Sân bay Vân Đồn",50.9,"run","52 phút lái xe"],["Sân bay","Sân bay Cát Bi",54.5,"run","khoảng 1 giờ 5 phút lái xe"]],
 ngoai:[86,"Trong khu: quảng trường biển khoảng 5.453 m². Ngoài khu: Vincom Plaza Hạ Long 2,4 km, Bảo tàng Quảng Ninh 3,5 km, Sun World 6,3 km (có thu vé), bãi tắm Bãi Cháy 7 km (bãi biển công cộng, tắm được).",
  [["Vincom Plaza Hạ Long","2,4 km, 4 phút"],["Bảo tàng Quảng Ninh","3,5 km, 5 phút"],["Sun World Hạ Long","6,3 km, 11 phút"],["Bãi tắm Bãi Cháy","7 km, 13 phút, tắm được"],["Sân bay Vân Đồn","50,9 km, 52 phút"]]],
 qh:[56,"Hạ tầng đã có đủ; Vinhomes Global Gate Hạ Long cách 19,1 km sẽ đưa ra lượng nhà rất lớn."], noi:[70,"Quảng trường biển, đường dạo ven vịnh; ít tiện ích lớn riêng trong khu."],
 cd:[66,"Có cư dân nhưng nhiều căn của nhà đầu tư để trống."], lapnay:[66,"Ở được ngay; một số dãy còn vắng."], laptl:[52,"Nhu cầu ở thật tại Hạ Long tăng chậm, nguồn cung mới lớn."],
 gia:[50,"Liền kề khoảng 14–15 tỷ, 146–156 tr/m² đất: vẫn cao so với khu mới ở Hạ Long dù giá rao đã giảm mạnh."], tk:[32,"Chỉ khoảng 17 tin nhưng nhiều tin cắt lỗ, cần tiền gấp: người mua rất ít."], khanTxt:[48,"Vị trí ven vịnh sát trung tâm hiếm, nhưng Hạ Long có nguồn cung mới rất lớn."],
 tang:[44,"Nhìn 3–5 năm tới: phải cạnh tranh với Vinhomes Global Gate Hạ Long.",[["Đối thủ","Vinhomes Global Gate Hạ Long"]]], giugia:[40,"Giá rao giảm khoảng 44,9% trong 12 tháng, 3 trong 7 tin liền kề ghi cắt lỗ."], rr:[60,"Rủi ro chính: bán lại rất khó, giá chưa chắc đã đứng lại."],
 buy:[["warn","Liền kề 90–96 m²: chỉ mua khi giá 14 tỷ trở xuống, để ở thật."],["warn","Căn góc mặt biển từ khoảng 19 tỷ: đẹp nhưng rất khó bán lại."]], pick:"Liền kề 96 m² đã hoàn thiện, có thang máy, giá 14 tỷ trở xuống, sổ rõ.",
 src:[["Batdongsan – nhà đất bán Vinhomes Dragon Bay (xem 24/12/2026)",BDS("nha-dat-ban-vinhomes-dragon-bay")],["Batdongsan – cho thuê Vinhomes Dragon Bay",BDS("nha-dat-cho-thue-vinhomes-dragon-bay")]]
 }, met(146,156,"Vinhomes Dragon Bay")),
 big:"CÂN NHẮC, chọn đúng căn: chỉ mua để ở, liền kề 14 tỷ trở xuống, vốn tự có.", text:"Khu ven vịnh sát trung tâm Hạ Long, đã có cư dân. Giá rao đã giảm mạnh, nhiều tin cắt lỗ, bán lại rất khó.",
 fit:fit("Chưa phù hợp: giá còn giảm, nguồn cung mới lớn.","Chưa phù hợp: chưa có dữ liệu giá thuê thật.","Hợp người sống, làm việc ở Hạ Long.","Chỉ khi dùng vốn tự có."), risk:["Giá rao giảm khoảng 44,9% trong 12 tháng.","Nhiều tin cắt lỗ, ít người mua."],
 comp:[["Vinhomes Global Gate Hạ Long","Thấp tầng","khu mới","thap","Dự án mới rất lớn, tổng tiền thấp hơn.","Hạ Long – Quảng Yên"]],
 s:S([50,"Liền kề rao 146–156 tr/m² đất.",[["Liền kề","14–15 tỷ"]]],[48,"Hạ Long có nguồn cung mới rất lớn.",[["Tin rao bán","khoảng 17 tin"]]],[32,"Người mua lại rất ít.",[["Tin cắt lỗ","3 trong 7 tin liền kề"]]],[44,"Cạnh tranh với khu mới.",[["Đối thủ","Vinhomes Global Gate Hạ Long"]]],[46,"Liền kề 90–96 m² dễ bán hơn căn lớn.",[["Liền kề","90–96 m²"]]],[86,"Đã bàn giao, xem sổ từng căn.",[["Hình thức","mua lại"]]],[18,"Chưa có tin cho thuê trong khu.",[LAI]]),
 u:{sale:17,rentN:0,units:{"Liền kề":{p:[14,15],k:"warn"},"Shophouse":{p:[7,7],k:"warn"},"Đơn lập":{p:[40,40],k:"warn"}}}});

/* ========== 6. VINHOMES HẢI VÂN BAY (LÀNG VÂN) ========== */
const F_V = [["Mặt biển, vịnh Đà Nẵng",92,"đẹp nhất, giá cao hơn nhiều"],["Công viên, hồ",84,"xanh, giữ giá tốt"],["Trục Đại lộ Hải Vân",80,"dễ kinh doanh khi khu có khách"],["Đường nội khu",72,"giá mềm nhất"]];
const S_VB = [["Batdongsan – nhà đất bán Vinhomes Hải Vân Bay (xem 24/12/2026)",BDS("nha-dat-ban-vinhomes-hai-van-bay")],["Batdongsan – biệt thự, liền kề Hải Vân Bay",BDS("ban-nha-biet-thu-lien-ke-vinhomes-hai-van-bay")],["Tạp chí Tòa án – ra mắt Vinhomes Hải Vân Bay","https://tapchitoaan.vn/ra-mat-vinhomes-hai-van-bay-bieu-tuong-do-thi-vinh-bien-toan-cau15397.html"]];
const w = HC.wait({name:"Vinhomes Hải Vân Bay", paid:0.3, hand:6, perks:["Tin rao ghi tổng ưu đãi khoảng 39–50% gồm chiết khấu 11%, voucher 30%: xin phiếu tính giá đúng mã căn","Căn hoàn thiện Đảo Ngọc: báo chí ghi giảm thêm tối đa 10% khi về ở sớm (từ 18/7/2026)"], ck:"theo tin rao: chiết khấu 11%, voucher tới 30%, hỏi điều kiện",
 phap:[72,"Đang xây, mua bằng HĐMB với CĐT hoặc chuyển nhượng HĐMB, sở hữu lâu dài. Báo chí ghi 3.403 căn đã đủ điều kiện bán (2.437 căn tháng 4 và 966 căn tháng 6/2026): xem đúng lô của mình có trong danh sách.",[["Đủ điều kiện bán","3.403 căn"],["Sở hữu","lâu dài"]]],
 lapnay:[26,"Chưa bàn giao nên chưa ở được; 1–2 năm đầu sau nhận nhà khu thường còn vắng."], rr:[44,"Báo cáo tác động môi trường bị chuyên gia phản biện (RFA 11/2026); địa hình đồi núi ven biển: hỏi kỹ sạt lở, bão, kè biển.",[["Môi trường","bị phản biện 11/2026"]]], risk:["Hỏi rõ giá trong tin là giá đủ hay giá đã trừ voucher, voucher có điều kiện gì.","Kiểm tra lô có trong danh sách đủ điều kiện bán, thư bảo lãnh ngân hàng."]});
w.risk = [w.risk[0],w.risk[1],w.risk[2],"Không tính lời theo mốc VinWonders, khách sạn mở đúng hẹn."]; delete w.floors;
PR.vhvb = V3.lo(Object.assign({}, w, {
 updated:"24/12/2026", short:"Hải Vân Bay", cdt:CDT, chuky:CHU("Giá rao Hải Vân Bay tăng khoảng 16,7% trong 12 tháng (Batdongsan, xem 08/12/2026) nhưng CĐT đang giảm giá sâu bằng voucher."), handover:"dự kiến từ 1/2027", handoverShort:"phân khu Bạch Vân, theo VietNamNet 12/2026", handoverNote:"Khởi công 6/2025, ra mắt 20/4/2026. VietNamNet 21/12/2026 ghi Bạch Vân dự kiến bàn giao từ 1/2027; các phân khu khác chưa có mốc rõ (cần xác nhận). Căn mua giãn xây 18 tháng thì lâu hơn.",
 altTxt:"liền kề Bạch Vân 62–72 m² thay cho Đảo Ngọc nếu cần tổng tiền thấp", nearbyArea:"thấp tầng Vinhomes ven biển",
 nearby:[{km:null,n:"Vinhomes Global Gate Hạ Long",at:"Hạ Long – Quảng Yên",st:"Chưa bàn giao",m:PR.hlx&&PR.hlx.pmCmp||[70,158],p2:null,tip:"Đô thị biển mới cùng CĐT, cũng nhiều hàng."},{km:null,n:"Vinhomes Green Paradise",at:"Cần Giờ, TP.HCM",st:"Chưa bàn giao",m:[150,200],p2:null,tip:"Khu biển gần TP.HCM, tổng tiền lớn hơn."}],
 nbRead:"Đơn giá rao Hải Vân Bay khoảng 77–175 tr/m² đất theo giá đủ, chưa trừ voucher.",
 zone:"Khoảng 512,2 ha dưới chân đèo Hải Vân, 4 phân khu Bạch Vân, Đảo Ngọc, Vịnh Mây, Tinh Vân; 3.403 căn đã đủ điều kiện bán", pm:[77,175], pmCmp:[77,175], pmNote:"đơn giá rao thấp tầng Hải Vân Bay khoảng 77–175 triệu/m² đất, giá đủ chưa trừ voucher (Batdongsan 24/12/2026)", pmTxt:"khoảng 77–175 tr/m² đất",
 giaMets:[["Bạch Vân liền kề 62–72 m² (giá đủ)","khoảng 5,2–5,9 tỷ"],["Bạch Vân sau voucher (tin rao)","khoảng 4,2–4,7 tỷ"],["Đảo Ngọc liền kề 70–80 m² (rao)","khoảng 8–12,3 tỷ"],["Vịnh Mây đơn lập 274–286 m² (rao)","khoảng 18,7–21 tỷ"]],
 towers:{
  BV:{name:"Bạch Vân",alias:["bach van","dai lo hai van"],lo:true,per:0,short:"giá thấp nhất, dự kiến giao trước",info:"Phân khu có tổng tiền thấp nhất, liền kề 4 tầng đất từ 62–63 m², dự kiến bàn giao từ 1/2027 (VietNamNet 21/12/2026).",nice2:"liền kề 62–72 m² gần công viên, hồ",
   units:{"Liền kề":U([62,72],[5.2,5.9],"warn","13 tin ghi giá đủ, phần lớn 5,2–5,9 tỷ (77–92 tr/m² đất); khoảng 7 tin ghi giá đã trừ voucher 4,2–4,7 tỷ. Chưa có tin cho thuê."),
    "Shophouse":U([80,80],[5.5,7.6],"warn","3 tin mặt Đại lộ Hải Vân 80 m² 5,5–7,6 tỷ; 1 tin sau voucher 4,4 tỷ. Ít tin, giá chỉ để tham khảo. Chưa có tin cho thuê."),
    "Song lập":U([140,143],[9.2,11.2],"warn","5 tin 140–143 m² từ 7,9 đến 16,1 tỷ, phần lớn 9,2–11,2 tỷ. Chưa có tin cho thuê.")},faces:F_V},
  DN:{name:"Đảo Ngọc",alias:["dao ngoc hai van","dao ngoc lang van"],lo:true,per:0,short:"sát biển, gần VinWonders, giá cao nhất với liền kề",info:"Sát biển, gần khu VinWonders dự kiến; có 223 căn hoàn thiện sẵn nội thất, mở chương trình về ở sớm từ 18/7/2026. Khác với Đảo Ngọc ở Ocean Park 3.",nice2:"liền kề 80 m² gần công viên, giá dưới 8,5 tỷ",
   units:{"Liền kề":U([70,80],[8,12.3],"warn","22 tin 70–80 m², phần lớn 8–12,3 tỷ (100–175 tr/m² đất), gồm cả giá đủ và vài tin đã trừ voucher; 105 m² 8,9–15,7 tỷ. Có tin ghi giá đủ 12,28 tỷ còn 5,8 tỷ sau chiết khấu 50%, hạn 15/12/2026. Chưa có tin cho thuê.")},faces:F_V},
  VM:{name:"Vịnh Mây",alias:["vinh may"],lo:true,per:0,short:"biệt thự đồi, nhìn vịnh",info:"Biệt thự sườn đồi nhìn vịnh Đà Nẵng, kề rừng; tin rao ghi đợt 1 có hỗ trợ lãi 0% 36 tháng khi mua trực tiếp CĐT.",nice2:"đơn lập 260–286 m² nhìn vịnh, nền đã kè chắc",
   units:{"Đơn lập":U([274,286],[18.7,21],"warn","2 tin giá đủ: 286 m² 18,7 tỷ, 274 m² 21 tỷ; 1 tin 260 m² còn 11,6 tỷ sau chiết khấu 30%. Ít tin, giá chỉ để tham khảo. Chưa có tin cho thuê.")},faces:[["Nhìn vịnh, biển",92,"đẹp nhất"],["Kề rừng, sườn đồi",80,"xanh; hỏi kỹ kè, thoát nước"]]}},
 facesNote:"Mặt nhà theo tin rao; xem mặt bằng đúng mã căn. Phân khu Tinh Vân chưa có tin rao rõ giá.",
 xd:[68,"Chưa bàn giao nên chưa kiểm chứng: hỏi rõ căn giao thô, giãn xây hay hoàn thiện nội thất."],
 vitri:[54,"Dưới chân đèo Hải Vân, phía Bắc Đà Nẵng. Tới Cầu Rồng khoảng 18,9 km, 39 phút lái xe; sân bay Đà Nẵng 17,3 km, 34 phút (Google Maps).",[["Tới Cầu Rồng","khoảng 18,9 km, 39 phút"],["Sân bay Đà Nẵng","17,3 km, 34 phút"],["Bãi biển Mỹ Khê","23,1 km, 42 phút"]]],
 center:{v:"Trung tâm Đà Nẵng khoảng 39 phút",s:"khoảng 18,9 km tới Cầu Rồng"},
 infra:[["Cảng","Cảng Liên Chiểu",8,"build:2030","khởi công 4/2026"],["Hầm","Hầm Hải Vân 1, 2",null,"run","đang khai thác"],["Đường lớn","Đường tránh Nam Hải Vân mở rộng 6 làn",null,"plan","duyệt chủ trương 1/2026"],["Khu kinh tế","Khu thương mại tự do Đà Nẵng",null,"plan","đang triển khai"],["Sân bay","Sân bay Đà Nẵng",17.3,"run","34 phút lái xe"]],
 ngoai:[50,"Đang có quanh khu: bãi biển Nguyễn Tất Thành 12,2 km và Lăng Cô 27,2 km (biển tự nhiên), Mỹ Khê 23,1 km. Trong khu, CĐT đang làm, chưa dùng được: phố đi bộ biển Emerald Boulevard (dự kiến quý I/2027), Công viên Bách thảo, VinWonders 24,8 ha (quý IV/2027), khách sạn (quý I/2028), Vinschool, phòng khám Vinmec, khu tắm khoáng (theo quy hoạch). Bãi biển trước khu có tắm được không: chưa thấy nguồn nào ghi.",
  [["Emerald Boulevard","dự kiến quý I/2027"],["VinWonders","24,8 ha, dự kiến quý IV/2027"],["Bãi biển Nguyễn Tất Thành","12,2 km, 21 phút"],["Bãi biển Mỹ Khê","23,1 km, 42 phút"],["Biển Lăng Cô","27,2 km, 46 phút"]]],
 qh:[62,"Cảng Liên Chiểu khởi công 4/2026, đường tránh Nam Hải Vân mới có chủ trương; ở gần cảng thì hỏi thêm xe tải, tiếng ồn."], noi:[60,"Tiện ích lớn trên quy hoạch nhưng chưa vận hành; mốc sớm nhất quý I/2027."],
 cd:[36,"Chưa có cư dân. Người mua hiện chủ yếu là nhà đầu tư."], laptl:[42,"Khu nghỉ dưỡng xa trung tâm: người ở thật về chậm, phụ thuộc VinWonders và cảng Liên Chiểu."],
 gia:[58,"Bạch Vân từ khoảng 5,2 tỷ giá đủ, tin sau voucher khoảng 4,2–4,7 tỷ; Đảo Ngọc cao gần gấp đôi."], giaBig:"Căn lớn giá đủ và giá sau voucher chênh nhau tới gần một nửa: phải có phiếu tính giá.", tk:[38,"Khoảng 94–142 tin bán, gần như toàn hàng CĐT và nhà đầu tư: bán lại phải cạnh tranh với voucher của CĐT."],
 who:{small:"Người mua lại nhà phố: nhà đầu tư, người muốn làm lưu trú.",mid:"Người mua lại song lập: gia đình khá giả, nhà đầu tư nghỉ dưỡng. Tệp hẹp.",big:"Người mua lại biệt thự đồi: người tài chính rất mạnh. Tệp rất hẹp."}, whoLive:{small:"Người mua lại nhà phố: gia đình muốn nhà nghỉ dưỡng ở Đà Nẵng.",mid:"Người mua lại song lập: gia đình khá giả. Tệp hẹp.",big:"Người mua lại biệt thự đồi: gia đình tài chính rất mạnh. Tệp rất hẹp."},
 khanTxt:[42,"3.403 căn đã đủ điều kiện bán, còn nhiều đợt sau và căn hộ sắp ra mắt: không khan hiếm."], nice2:"liền kề Bạch Vân 62–72 m² gần công viên",
 tang:[56,"Nhìn 3–5 năm tới: trông vào VinWonders cuối 2027 và cảng Liên Chiểu; phải giữ dài.",[["VinWonders","dự kiến quý IV/2027"],["Cảng Liên Chiểu","khởi công 4/2026"]]], giugia:[40,"CĐT đang giảm bằng voucher tới 30%: người mua giá đủ khó bán lại ngang giá."],
 buy:[["warn","Liền kề Bạch Vân 62–72 m²: chỉ mua khi giá thật sau voucher quanh 4,2–4,7 tỷ, vốn tự có."],["warn","Liền kề Đảo Ngọc 70–80 m² khoảng 8–12,3 tỷ: sát biển nhưng giá cao, chờ khu có khách."],["warn","Biệt thự đồi Vịnh Mây: ít người mua lại, hỏi kỹ sạt lở."]], pick:"Liền kề Bạch Vân 62–72 m² gần công viên, giá sau voucher quanh 4,2–4,7 tỷ, lô có trong danh sách đủ điều kiện bán.", src:S_VB}));
finish("vhvb", {conf:"Thấp", pr:PR.vhvb, alias:["bach van","vinh may","tinh van"], big:"CÂN NHẮC, chọn đúng căn: Bạch Vân sau voucher dưới 5 tỷ, vốn tự có, giữ dài.", text:"Đô thị biển mới dưới chân đèo Hải Vân, tổng tiền vào thấp nhờ voucher. Chưa có cư dân, xa trung tâm, còn ý kiến phản biện về môi trường.",
 fit:fit("Phải giữ dài, chờ VinWonders và khách du lịch.","Chưa phù hợp: chưa bàn giao, chưa có giá thuê.","Hợp người muốn nhà nghỉ dưỡng, không phải ở hằng ngày.","Chỉ khi dùng vốn tự có."), risk:["Chưa bàn giao, chưa có cư dân.","Giá trong tin lẫn lộn giá đủ và giá sau voucher."],
 comp:[["Vinhomes Global Gate Hạ Long","Thấp tầng","khu mới","ngang","Đô thị biển mới cùng CĐT.","Quảng Ninh"],["Vinhomes Green Paradise","Liền kề","150–200 tr/m² đất","cao","Khu biển gần TP.HCM.","Cần Giờ, TP.HCM"]],
 s:S([58,"Giá rao 77–175 tr/m² đất, chưa trừ voucher.",[["Bạch Vân liền kề","5,2–5,9 tỷ"],["Đảo Ngọc liền kề","8–12,3 tỷ"]]],[42,"Còn nhiều đợt hàng.",[["Đủ điều kiện bán","3.403 căn"]]],[38,"Bán lại phải cạnh tranh với CĐT.",[["Người mua tiếp theo","chủ yếu nhà đầu tư"]]],[56,"Chờ VinWonders, cảng Liên Chiểu.",[["VinWonders","dự kiến quý IV/2027"]]],[56,"Liền kề Bạch Vân tổng tiền thấp nhất.",[["Liền kề","62–72 m²"]]],[72,"Đang xây, HĐMB, sở hữu lâu dài.",[["Tình trạng","chưa bàn giao"]]],[18,"Chưa có tiền thuê.",[LAI]]),
 u:{sale:94,rentN:0,units:{"Liền kề":{p:[5.2,12.3],k:"warn"},"Shophouse":{p:[5.5,7.6],k:"warn"},"Song lập":{p:[9.2,11.2],k:"warn"},"Đơn lập":{p:[18.7,21],k:"warn"}}}});

/* ========== 7. VINHOMES STAR CITY (THANH HÓA): căn hộ + phiếu ẩn thấp tầng ========== */
const TH = {NB:{vsc:{n:"Căn hộ Vinhomes Star City",at:"Hạc Thành, Thanh Hóa",st:"The Kyoto đang có người ở, các phân khu khác đang xây",m:[34,52],p2:[2.4,3.4],r2:[6,8.5],tip:""}}, at:", Thanh Hóa", city:"th", cdt:CDT, chu:CHU(""), lowArea:"thấp tầng Vinhomes ở các tỉnh"};
const RW = {
 KY:{"Studio":[[28,30],[1,1.23],[36,41],3,0,[4.5,5.5],4],"1BR+":[[40,47],[1.58,1.89],[34,43],9,0,[5,6.5],9],"2BR":[[58.5,65],[2.4,2.8],[38,46],7,0,[6,8.5],7],"3BR":[[72,74],[2.8,3.2],[38,44],3,0,[11.5,11.5],1]},
 SE:{"Studio":[[31,33],[1.3,1.66],[42,50],2,0,null,0],"2BR+":[[65.5,71.3],[2.7,2.93],[38,43],6,0,null,0],"3BR":[[73.4,82],[3.19,3.6],[41,46],7,0,null,0]},
 KP:{"Studio":[[27.7,27.7],[1.48,1.48],[53,53],1,0,null,0],"1BR+":[[45,47.6],[2.1,2.3],[46,50],6,0,null,0],"2BR":[[60,61],[2.15,2.8],[35,47],3,0,null,0],"2BR+":[[68.6,68.6],[3,3.41],[44,50],2,0,null,0],"3BR":[[77,89],[3.02,3.3],[36,41],7,0,null,0]},
 VI:{"2BR":[[62,65],[3,3.4],[48,52],2,0,null,0]}};
const F_S = [["Sông Mã, công viên ven sông",90,"thoáng, mát"],["Bể bơi, vườn nội khu",84,"yên tĩnh"],["Trục đường lớn",64,"thoáng nhưng ồn"],["Sát tòa đối diện",55,"ít riêng tư"]];
const CHO = " Chưa bàn giao: mua của CĐT hoặc nhận chuyển nhượng HĐMB, phải hỏi rõ tiến độ trả tiền.";
const low1 = u => { for(const x of Object.values(u)) x.k = "warn"; return u; };
const S_SC = [["Batdongsan – bán căn hộ Vinhomes Star City (xem 24/12/2026)",BDS("ban-can-ho-chung-cu-vinhomes-star-city")],SB("The Kyoto","the-kyoto"),SB("The Sentosa","the-sentosa"),SB("K-Park Avenue","k-park-avenue"),SR("The Kyoto","the-kyoto"),TV("Vinhomes Star City","vinhomes-star-city-2156.html"),["Tiền Phong – K-Park Avenue bàn giao quý I/2027 (04/07/2026)","https://tienphong.vn/ly-do-can-ho-k-park-avenue-duoc-nha-dau-tu-vi-nhu-tai-san-blue-chip-tai-xu-thanh-post1856830.tpo"]];
/* ba phân khu chưa bàn giao: khi khách xem phân khu đó thì thay phần giá, cách trả, pháp lý, rủi ro */
function chua(c){
 const o = HC.wait({name:c.name, paid:0.3, hand:c.hand, perks:c.perks, ck:"hỏi chính sách CĐT đang áp dụng", phap:c.phap,
  lapnay:[28,"Chưa bàn giao nên chưa ở được; 1–2 năm đầu sau nhận nhà tòa thường còn vắng."], rr:[60,"Rủi ro chính: tiến độ bàn giao và gần 7.000 căn hộ trong khu dự kiến giao cùng giai đoạn 2026–2027."],
  risk:["Gần 7.000 căn hộ trong khu dự kiến giao trong 2026–2027: bán lại phải cạnh tranh.","Kiểm tra HĐMB, văn bản đủ điều kiện bán, bảo lãnh ngân hàng; mua lại thì xem số tiền bên bán đã đóng."]});
 o.risk = [...o.risk.slice(0,3),"So giá với 2PN The Kyoto nhận nhà ngay trong cùng khu trước khi cọc.","Hỏi giá đã gồm VAT, kinh phí bảo trì 2% chưa."]; delete o.floors;
 return Object.assign(o, {handover:c.ho, handoverShort:c.hoShort, handoverNote:c.hoNote, hoTxt:c.hoTxt, xd:[70,"Chưa bàn giao nên chưa kiểm chứng: xem nhà mẫu, danh mục vật liệu trong HĐMB."], altTxt:"2PN The Kyoto trong cùng khu nếu muốn nhận nhà ngay", buy:c.buy, pick:c.pick, nice2:c.nice2});
}
const HDM = t => [74,t+" Chưa có sổ: xem HĐMB, văn bản đủ điều kiện bán, bảo lãnh ngân hàng. Hình thức sở hữu chưa tìm được nguồn xác nhận: hỏi CĐT.",[["Hình thức","HĐMB với CĐT hoặc chuyển nhượng HĐMB"]]];
const OV_KP = chua({name:"K-Park Avenue", hand:3, perks:["Báo 7/2026 ghi hỗ trợ lãi tới 60 tháng, chiết khấu tới 9%: chương trình có hạn, hỏi lại chính sách hiện hành"], phap:HDM("Đang xây, dự kiến bàn giao quý I/2027."),
 ho:"dự kiến quý I/2027", hoShort:"theo Tiền Phong 7/2026", hoNote:"Tiền Phong 4/7/2026 ghi bàn giao quý I/2027; tin rao ghi tháng 2/2027 (cần xác nhận).", hoTxt:"Chưa bàn giao, dự kiến quý I/2027 theo báo chí, tin rao",
 buy:[["warn","2PN 60–61 m² khoảng 2,15–2,8 tỷ: giá gần bằng The Kyoto nhưng phải chờ nhận nhà."],["warn","3PN 77–89 m² khoảng 3,02–3,3 tỷ (36–41 tr/m²): đơn giá thấp nhất phân khu, hợp để ở."],["warn","Studio, 1PN+ khoảng 1,48–2,3 tỷ: đơn giá cao nhất phân khu, khó bán lại."]], pick:"3PN hoặc 2PN nhìn vườn, tầng trung, giá dưới 40 tr/m², đã rõ tiến độ trả tiền.", nice2:"2PN 60–61 m² nhìn vườn, tầng trung"});
const OV_SE = chua({name:"The Sentosa", hand:12, perks:["Hỏi chính sách CĐT đang áp dụng: chiết khấu trả sớm, cố định lãi suất"], phap:HDM("Đang xây, mở bán trong 2026."),
 ho:"chưa có mốc rõ", hoShort:"CĐT chưa công bố, cần xác nhận", hoNote:"Mở bán trong 2026; chưa tìm được nguồn ghi mốc bàn giao The Sentosa. Phần tính tiền tạm lấy khoảng 12 tháng. Liên hệ Nguyễn Tâm để được cập nhật.", hoTxt:"Chưa bàn giao, CĐT chưa công bố mốc nhận nhà",
 buy:[["warn","2PN+ 65,5–71,3 m² khoảng 2,7–2,93 tỷ: chỉ mua khi rõ mốc nhận nhà."],["warn","3PN 73,4–82 m² khoảng 3,19–3,6 tỷ: hợp gia đình ở lâu dài."],["warn","Studio khoảng 1,3–1,66 tỷ: chỉ 2 tin, khó so giá."]], pick:"2PN+ 65–71 m² hướng Đông Nam, tầng trung, giá dưới 40 tr/m².", nice2:"2PN+ 65–71 m² hướng Đông Nam, tầng trung"});
const OV_VI = chua({name:"The Victoria", hand:24, perks:["Đang nhận đặt chỗ: hỏi điều kiện hoàn tiền giữ chỗ"], phap:[56,"Mới nhận đặt chỗ đợt 1. Một nguồn xếp vào nhà ở xã hội, tin rao gọi là căn hộ thương mại: hỏi CĐT loại nhà, đối tượng được mua, văn bản đủ điều kiện bán trước khi đặt tiền.",[["Tình trạng","nhận đặt chỗ đợt 1"]]],
 ho:"chưa có mốc", hoShort:"mới nhận đặt chỗ, cần xác nhận", hoNote:"Phân khu mới nhất, chưa có mốc bàn giao. Phần tính tiền tạm lấy khoảng 24 tháng. Liên hệ Nguyễn Tâm để được cập nhật.", hoTxt:"Chưa bàn giao, mới nhận đặt chỗ",
 buy:[["warn","2PN 62–65 m² khoảng 3–3,4 tỷ (2 tin): cao hơn The Kyoto, chờ CĐT xác nhận loại nhà, bảng giá."]], pick:"Chờ bảng giá, pháp lý chính thức rồi mới chọn căn.", nice2:"2PN khi đã có bảng giá chính thức"});
const KSC = mk(RW.KY); KSC["Studio"].k = "warn";
const vsc = get("vsc"); vsc.name = "Vinhomes Star City Thanh Hóa";
if(vsc.q15&&vsc.q15.vitri) vsc.q15.vitri = [86,"Google Maps (24/12/2026): 6,3 km, khoảng 13 phút lái xe tới Quảng trường Lam Sơn."];
ND.build({id:"vsc", name:"Vinhomes Star City", short:"Star City", tw:"phân khu", alias:["the kyoto","kyoto thanh hoa","the sentosa","sentosa","k park avenue","the k park","the victoria thanh hoa"],
 ho:"The Kyoto đã bàn giao, có người ở", hoShort:"nhiều tin ghi nhận nhà ngay", hoNote:"The Kyoto đã có tin nhận nhà ở ngay, cho thuê. K-Park Avenue dự kiến bàn giao quý I/2027 (Tiền Phong 7/2026; tin rao ghi tháng 2/2027). The Sentosa, The Victoria chưa tìm được mốc bàn giao rõ (cần xác nhận).",
 alt:"liền kề, song lập trong khu nếu đủ tiền, vì quỹ căn hộ sắp giao rất nhiều", area:"căn hộ ở Thanh Hóa", km:[],
 zone:"Khu đô thị khoảng 147,5 ha (nguồn khác ghi 118 ha) bên sông Mã, quy hoạch 29 tòa căn hộ và 1.557 căn thấp tầng. Căn hộ gồm The Kyoto đã có người ở; The Sentosa, K-Park Avenue, The Victoria chưa bàn giao",
 towers:{
  KY:T("The Kyoto","đã có người ở, mua lại được ngay","Phân khu căn hộ có cư dân đầu tiên, trục Nguyễn Hoàng, phong cách Nhật; tin rao nhắc các tòa K1, K2, K3. Mua lại, nhận nhà ngay.","2PN 60–62 m² nhìn sông Mã hoặc bể bơi, tầng trung",KSC,F_S,{alias:["the kyoto","kyoto"]}),
  SE:T("The Sentosa","3 tòa S1, S2, S3, chưa bàn giao","3 tòa S1, S2, S3 phong cách Singapore, mở bán trong 2026."+CHO,"2PN+ 65–71 m² hướng Đông Nam, tầng trung",low1(mk(RW.SE)),F_S,{alias:["the sentosa","sentosa"],ov:OV_SE}),
  KP:T("K-Park Avenue","3 tòa A1, A2, A3, dự kiến giao quý I/2027","3 tòa A1, A2, A3 ở góc Hùng Vương, Nguyễn Hoàng, phong cách Hàn Quốc, dự kiến bàn giao quý I/2027. Tầng trên có căn lớn 123 m² rao 3,8 tỷ."+CHO,"2PN 60–61 m² nhìn vườn, tầng trung",low1(mk(RW.KP)),F_S,{alias:["k park avenue","k park","the k park avenue"],ov:OV_KP}),
  VI:T("The Victoria","mới mở bán, chưa bàn giao","Phân khu mới nhất, tin rao đang nhận đặt chỗ đợt 1. Một nguồn xếp vào nhà ở xã hội, tin rao gọi là căn hộ thương mại: hỏi CĐT xác nhận trước khi đặt tiền."+CHO,"chờ có bảng giá, pháp lý rõ rồi chọn",low1(mk(RW.VI)),F_S,{alias:["the victoria","victoria thanh hoa"],ov:OV_VI})},
 so:"Riêng The Sentosa, K-Park Avenue, The Victoria chưa có sổ: xem HĐMB, văn bản đủ điều kiện bán, bảo lãnh ngân hàng.", xd:[80,"The Kyoto mới có người ở nên còn mới; các phân khu khác chưa bàn giao, chưa kiểm chứng."],
 vitri:[86,"Hạc Thành, bên sông Mã. Tới Quảng trường Lam Sơn khoảng 6,3 km, 13 phút lái xe; ga Thanh Hóa 6,2 km, 11 phút (Google Maps).",[["Tới Quảng trường Lam Sơn","khoảng 6,3 km, 13 phút"],["Ga Thanh Hóa","6,2 km, 11 phút"],["Quảng trường biển Sầm Sơn","17,5 km, 22 phút"]]],
 center:{v:"Trung tâm Thanh Hóa khoảng 13 phút",s:"khoảng 6,3 km tới Quảng trường Lam Sơn"},
 infra:[["Đường lớn","Đại lộ Nguyễn Hoàng, Nam Sông Mã, Lê Lợi",null,"run","đang khai thác"],["Cao tốc","Cao tốc Bắc – Nam qua Thanh Hóa",10,"run","đang khai thác"],["Đường sắt","Ga Thanh Hóa",6.2,"run","11 phút lái xe"],["Sân bay","Sân bay Thọ Xuân",39.5,"run","54 phút lái xe"],["Vành đai","Vành đai 3 nhánh Đông",null,"plan","đang nghiên cứu"]],
 ngoai:[80,"Trong khu: công viên ven sông Mã dài khoảng 3,4 km, hồ điều hòa (hồ, sông để ngắm, chưa thấy nguồn ghi được tắm), Vinschool; Vinmec, Vincom theo danh mục tiện ích của dự án, hỏi lại cái nào đã mở. Ngoài khu: biển Sầm Sơn 15,7 km (biển tự nhiên, tắm được), trung tâm thành phố 6,3 km.",
  [["Công viên ven sông Mã","dài khoảng 3,4 km"],["Quảng trường Lam Sơn","6,3 km, 13 phút"],["Biển Sầm Sơn","15,7 km, 24 phút, tắm được"],["Quảng trường biển Sầm Sơn","17,5 km, 22 phút"],["Sân bay Thọ Xuân","39,5 km, 54 phút"]]],
 qh:[64,"Trục Nam Sông Mã, Nguyễn Hoàng đã thông; Vành đai 3 nhánh Đông mới ở bước nghiên cứu."], noi:[82,"Công viên ven sông, bể bơi, vườn chủ đề từng phân khu, Vinschool."],
 cd:[70,"Khu thấp tầng có cư dân từ 2019; khu căn hộ mới có người về ở nên còn thưa."], laptl:[60,"Gần 7.000 căn hộ dự kiến bàn giao 2026–2027: khu đông dần, nhưng cần nhiều năm để lấp đầy."],
 gia:[74,"The Kyoto khoảng 34–46 tr/m², The Sentosa 38–50, K-Park Avenue 35–53, The Victoria 48–52 tr/m² (giá rao 12/2026): 2PN từ khoảng 2,4 tỷ."], giaBig:"3PN chỉ khoảng 2,8–3,6 tỷ, đơn giá thấp hơn căn nhỏ.",
 tk:[46,"Khoảng 60 tin bán căn hộ đọc được; người mua lại ở tỉnh ít, lại phải cạnh tranh với hàng CĐT."],
 ...wh(["nhà đầu tư cho người đi làm thuê; người trẻ mua căn đầu tiên.","người trẻ ở Thanh Hóa mua căn đầu tiên."],"gia đình trẻ ở Thanh Hóa.","gia đình có con ở Thanh Hóa."),
 khan:[36,"Gần 7.000 căn hộ dự kiến bàn giao 2026–2027: nguồn cung rất lớn so với một thành phố tỉnh."], nice2:"2PN The Kyoto 60–62 m² nhìn sông Mã hoặc bể bơi, tầng trung",
 tang:[50,"Nhìn 3–5 năm tới: nhiều căn cùng về một lúc nên khó tăng nhanh.",[["Căn hộ dự kiến giao 2026–2027","gần 7.000 căn"]]], giugia:[50,"Đã có tin ghi ngộp ngân hàng, cắt lỗ (64,5 m² 1,4 tỷ, không ghi rõ tòa): giữ giá trung bình."],
 buy:[["ok","2PN The Kyoto 58,5–65 m² khoảng 2,4–2,8 tỷ: ở ngay, 7 tin cho thuê 6–8,5 triệu."],["warn","The Sentosa, K-Park Avenue 2PN khoảng 2,15–3 tỷ: chưa bàn giao, cùng giá thì The Kyoto chắc chắn hơn."],["warn","Studio, 1PN+ khoảng 1–2,3 tỷ: nhiều căn cùng loại sắp giao, khó bán lại."],["warn","The Victoria: chờ CĐT xác nhận loại nhà, pháp lý."]],
 risk:["Gần 7.000 căn hộ dự kiến giao trong 2026–2027: đừng trả bằng giá rao.","Tin rao trộn hàng CĐT và hàng mua lại: hỏi rõ giá đã gồm VAT, bảo trì chưa."], pick:"2PN The Kyoto 60–62 m² nhìn sông Mã hoặc bể bơi, tầng trung, giá quanh 2,4 tỷ, nhận nhà ngay.",
 src:S_SC,
 s:S([74,"Căn hộ rao khoảng 34–53 tr/m².",[["2PN The Kyoto","2,4–2,8 tỷ"]]],[36,"Nguồn cung rất lớn.",[["Dự kiến giao 2026–2027","gần 7.000 căn"]]],[46,"Người mua lại ở tỉnh ít.",[["Người mua tiếp theo","gia đình trẻ địa phương"]]],[50,"Khó tăng nhanh.",[["Nguồn cung","nhiều căn cùng về"]]],[66,"2PN dưới 2,8 tỷ dễ bán nhất.",[["2PN","58,5–65 m²"]]],[78,"The Kyoto nhận nhà ngay; phân khu khác theo HĐMB.",[["K-Park Avenue","dự kiến quý I/2027"]]],[46,"2PN thuê khoảng 6–8,5 triệu.",[["Tin cho thuê","khoảng 20 tin, đều ở The Kyoto"],LAI]]),
 big:"NÊN MUA CHỌN LỌC: 2PN The Kyoto quanh 2,4 tỷ, để ở ngay, vay ít.", text:"Căn hộ Vinhomes tổng tiền thấp, sát sông Mã, gần trung tâm Thanh Hóa. Điểm trừ là gần 7.000 căn sắp bàn giao nên bán lại phải cạnh tranh.",
 fit:fit("Chưa phù hợp để lướt: nguồn cung sắp về rất lớn.","Tạm được: chỉ The Kyoto có giá thuê thật.","Hợp gia đình trẻ ở Thanh Hóa.","Hợp nếu vay ít, chọn 2PN."), pbuy:[["ok","2PN The Kyoto."],["warn","Phân khu chưa bàn giao."]], prisk:["Nguồn cung sắp giao rất lớn.","Người mua lại ở tỉnh ít."],
 sale:60, rentN:20, u:{"Studio":{p:[1,1.66],r:[4.5,5.5],k:"warn"},"1PN":{p:[1.58,2.3],r:[5,6.5],k:"warn"},"2PN":{p:[2.15,3.4],r:[6,8.5],k:"ok"},"3PN":{p:[2.8,3.6],r:[11.5,11.5],k:"warn"}},
 extra:{hoTxt:"The Kyoto đã có người ở; các phân khu khác chưa bàn giao, K-Park Avenue dự kiến quý I/2027", lapnay:[56,"The Kyoto đã có người ở và nhiều tin nhận nhà ngay, nhưng còn thưa vì mới bàn giao."], nearbyNote:"Chưa có dự án căn hộ Vinhomes, Masterise nào khác ở Thanh Hóa để so đơn giá.", nbRead:""}}, TH);
for(const k of ["1BR+","3BR"]) PR.vsc.towers.KY.units[k].k = "warn";
if(DEEP.infra) DEEP.infra.vsc = PR.vsc.infra;
vsc.comp = [["Thấp tầng Vinhomes Star City","Thấp tầng","song lập 8,8–10,8 tỷ","tk","Cùng khu, đã có cư dân; tổng tiền gấp khoảng 3–4 lần căn hộ 2PN.","Hạc Thành, Thanh Hóa"]];
const F_L = [["Sông Mã, công viên ven sông",90,"đẹp nhất"],["Vườn hoa, công viên",84,"xanh, yên tĩnh"],["Đường nội khu",74,"giá mềm nhất"]];
ND.low({id:"vscl", par:"vsc", name:"Thấp tầng Vinhomes Star City Thanh Hóa", alias:["mau don","huong duong star city","hoa hong star city","lien ke star city","biet thu star city","thap tang star city"], thue:"Rất ít tin cho thuê, tiền thuê thấp so với giá mua.",
 pr:Object.assign({short:"Star City thấp tầng", devWord:"của Vinhomes", cdt:CDT, cpsh:NOFEE, cpshNote:ASK, chuky:CHU("Giá rao thấp tầng Star City giảm khoảng 15,6% trong 12 tháng (Batdongsan, xem 08/12/2026)."), handover:"đã bàn giao từ cuối 2018", handoverShort:"đợt đầu 12/2018 – quý I/2019; Mẫu Đơn sau đó", altTxt:"liền kề Mẫu Đơn 110 m² nếu cần tổng tiền thấp nhất khu", who:nguoi("Thanh Hóa"), whoLive:nguoiO("Thanh Hóa"), giaBig:"",
 nearby:[{km:null,...NB.vmar},{km:null,...NB.imhp}],
 nbRead:"Đơn giá rao thấp tầng Star City khoảng 52–79 tr/m² đất, thấp nhất nhóm thấp tầng Vinhomes đã bàn giao ở các tỉnh.",
 zone:"1.557 căn thấp tầng trong các phân khu Hoa Hồng, Nguyệt Quế, Phong Lan, Hướng Dương, Mẫu Đơn (231 căn), đất 72–455,5 m². CĐT đã bán hết, chỉ còn mua lại",
 giaMets:[["Liền kề 87,5–120 m² (rao)","khoảng 7,3–9,6 tỷ"],["Song lập 140–200 m² (rao)","khoảng 8,8–10,8 tỷ"],["Đơn lập 308–341 m² (rao)","khoảng 16,2–18 tỷ"]],
 towers:{ST:{name:"Thấp tầng Star City",lo:true,per:0,short:"liền kề, song lập, đơn lập",info:"Các phân khu Hoa Hồng, Nguyệt Quế, Phong Lan, Hướng Dương, Mẫu Đơn. Nhiều tin nhất là song lập Hướng Dương 162–180 m²; Mẫu Đơn là khu khép kín.",nice2:"song lập Hướng Dương 162 m² giá dưới 9 tỷ",
  units:{"Liền kề":U([87.5,120],[7.3,9.6],"warn","5 tin: Mẫu Đơn 110 m² 7,3–7,9 tỷ (1 tin ghi cắt lỗ 1 tỷ), Hoa Hồng 87,5–120 m² 9,5–9,6 tỷ. 1 tin cho thuê 120 m² 18 triệu.",{r:[18,18],rn:1,cut:1}),
   "Song lập":U([140,200],[8.8,10.8],"warn","18 tin 140–200 m², phần lớn 8,8–10,8 tỷ (52–65 tr/m² đất); Hướng Dương 162 m² có tin 7,8 tỷ; 1 tin Mẫu Đơn cắt lỗ 2 tỷ còn 10 tỷ. Chưa có tin cho thuê.",{cut:1}),
   "Đơn lập":U([308,341],[16.2,18],"warn","2 tin: 308 m² 16,2 tỷ, 341 m² 18 tỷ. Ít tin, giá chỉ để tham khảo. 1 tin cho thuê biệt thự 300 m² 30 triệu.",{r:[30,30],rn:1})},faces:F_L}},
 phap:[88,"Đã bàn giao, trang tổng hợp ghi sở hữu không thời hạn. Xem sổ bản gốc, tình trạng thế chấp.",[["Hình thức","mua lại, sang tên sổ"]]],
 xd:[74,"Khu cũ nhất khoảng 8 năm, Mẫu Đơn mới hơn; nhiều căn còn thô: tính thêm tiền hoàn thiện."], lapnay:[80,"Ở được ngay; một số dãy còn vắng."], laptl:[72,"Căn hộ trong khu sắp bàn giao sẽ kéo thêm người về."],
 gia:[70,"Song lập khoảng 8,8–10,8 tỷ, 52–65 tr/m² đất: ngang giá liền kề mà đất rộng hơn."], tk:[40,"Khoảng 32 tin bán, nhiều tin ghi giá thấp hơn lúc mua; người mua lại ít."], khanTxt:[50,"1.557 căn, không còn hàng mới nhưng nhiều căn bỏ trống đang rao."],
 tang:[48,"Tăng chậm: thị trường tỉnh, người mua ít.",[["Tình trạng khu","đã hình thành"]]], giugia:[46,"Giá rao giảm khoảng 15,6% trong 12 tháng, tin cắt lỗ 1–2 tỷ."], rr:[70,"Rủi ro chính: bán lại lâu, giá rao còn giảm."], nice2:"song lập Hướng Dương 162 m² giá dưới 9 tỷ",
 buy:[["warn","Song lập Hướng Dương 162 m² khoảng 7,8–9,5 tỷ: nên xem trước, đất rộng mà giá ngang liền kề."],["warn","Liền kề Mẫu Đơn 110 m² khoảng 7,3–7,9 tỷ: tổng tiền thấp nhất khu."],["warn","Đơn lập từ khoảng 16 tỷ: người mua lại rất ít."]], pick:"Song lập Hướng Dương 162 m² giá dưới 9 tỷ, sổ rõ, không thế chấp.",
 src:[["Batdongsan – biệt thự, liền kề Vinhomes Star City (xem 24/12/2026)",BDS("ban-nha-biet-thu-lien-ke-vinhomes-star-city")],["Batdongsan – cho thuê Vinhomes Star City",BDS("nha-dat-cho-thue-vinhomes-star-city")],TV("Vinhomes Star City","vinhomes-star-city-2156.html")]}, met(52,79,"Vinhomes Star City")),
 big:"CÂN NHẮC, chọn đúng căn: song lập dưới 9 tỷ, để ở, vốn tự có.", text:"Song lập Vinhomes giá dưới 11 tỷ, khu đã có cư dân, sát sông Mã. Giá rao đang giảm, bán lại lâu.",
 comp:[["Vinhomes Marina Cầu Rào 2","Thấp tầng","79–131 tr/m² đất","cao","Thành phố lớn hơn, dễ bán hơn.","Lê Chân, Hải Phòng"]],
 s:S([70,"Giá rao 52–79 tr/m² đất.",[["Song lập","8,8–10,8 tỷ"]]],[50,"Không còn hàng mới, nhiều căn đang rao.",[["Quy mô","1.557 căn"]]],[40,"Người mua lại ít.",[["Tin rao bán","khoảng 32 tin"]]],[48,"Tăng chậm.",[["Thị trường","tỉnh, người mua ít"]]],[58,"Song lập giá ngang liền kề.",[["Song lập 162 m²","7,8–9,5 tỷ"]]],[88,"Đã bàn giao, xem sổ từng căn.",[["Hình thức","mua lại"]]],[22,"Rất ít tin cho thuê.",[LAI]]),
 u:{sale:32,rentN:2,units:{"Liền kề":{p:[7.3,9.6],r:[18,18],k:"warn"},"Song lập":{p:[8.8,10.8],k:"warn"},"Đơn lập":{p:[16.2,18],r:[30,30],k:"warn"}}}}, TH);
if(DEEP.infra&&PR.vscl) DEEP.infra.vscl = PR.vsc.infra;

/* Royal Island: đơn giá hai dự án so sánh ở Hải Phòng theo tin 24/12/2026 */
if(PR.vri&&PR.vri.nearby) for(const x of PR.vri.nearby){ if(/Imperia/.test(x.n)) x.m = NB.imhp.m; if(/Marina/.test(x.n)) x.m = NB.vmar.m; }
if(PR.vri&&PR.vri.giaMets) PR.vri.giaMets = PR.vri.giaMets.map(g=>/Vinhomes Imperia Hải Phòng/.test(g[0])?[g[0],"khoảng 119–179 tr/m² đất"]:g);
})();
