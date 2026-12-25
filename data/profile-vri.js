/* Hồ sơ riêng Vinhomes Royal Island (Vũ Yên, Hải Phòng) và thấp tầng Vinhomes Smart City, cập nhật 24/12/2026. Nạp sau profile-vin3.js (dùng chung hàm), trước cpsh-ref.js.
   - vri   Royal Island, thấp tầng: Tài Lộc, Hoàng Gia, Đảo Vua, Kinh Đô, Miyabi và Komorebi, các phân khu còn lại. Dự án con iri Imperia Royal Island (căn hộ MIK, mới đủ điều kiện huy động vốn, chưa đủ điều kiện bán).
   - smcl  phiếu ẩn cho thấp tầng Smart City: liền kề Tonkin – Sakura, biệt thự Green Villas.
   Giá bán, giá thuê: tin rao Batdongsan xem 24/12/2026 (Royal Island 63 tin bán, 52 tin thuê; thấp tầng Smart City 13 tin bán). Số căn, diện tích: trang CĐT, CafeLand (các nguồn lệch nhau thì ghi rõ).
   Quãng đường: Google Maps 24/12/2026, đo từ văn phòng bán hàng trong dự án. Dòng không có tin có giá thì để trống, không tự ước. */
(function(){
const D = window.DXT_DATA, DEEP = window.DXT_DEEP, PR = window.DXT_PROFILE, H = window.DXT_VIN3;
if(!D||!DEEP||!PR||!H||!PR.ggcl||!PR.smc) return;
const {U,NO,fit,lo,hi,S7,HOI,BDS,FLO} = H;
const P = D.projects, get = id => P.find(p=>p.id===id), clone = o => JSON.parse(JSON.stringify(o));
const up = (id,o,s) => { const p = get(id); if(!p) return; Object.assign(p,o); if(s) p.s = Object.assign({},p.s,s); };

/* ========== 1. VINHOMES ROYAL ISLAND ========== */
const S_RI = [["Vinhomes Market – Vinhomes Royal Island (phí dịch vụ, sở hữu)","https://market.vinhomes.vn/du-an/vinhomes-royal-island"],["Trang tổng hợp – bàn giao từng phân khu Royal Island (11/2026)","https://duanvinhomes.vn/tin-tuc/ban-giao-vinhomes-royal-island/"],
 ["Trang CĐT – Vinhomes Royal Island","https://royalisland.vinhomes.vn"],
 ["Batdongsan – biệt thự, liền kề Royal Island (xem 24/12/2026)",BDS("ban-nha-biet-thu-lien-ke-vinhomes-royal-island")],
 ["Batdongsan – shophouse Royal Island",BDS("ban-shophouse-nha-pho-thuong-mai-vinhomes-royal-island")],
 ["Batdongsan – cho thuê Royal Island",BDS("nha-dat-cho-thue-vinhomes-royal-island")],
 ["VinWonders – giá vé VinWonders Vũ Yên","https://vinwonders.com/vi/wonderpedia/news/gia-ve-vinwonders-vu-yen/"]];
const RI_INFRA = [
 ["Cầu","Cầu Hoàng Gia nối đường Lê Thánh Tông",null,"run","hơn 2.300 tỷ, thông xe 7/2025"],
 ["Cầu","Cầu Vũ Yên 1 sang Thủy Nguyên",null,"run","đang khai thác"],
 ["Sân bay","Sân bay quốc tế Cát Bi",13.4,"run","khoảng 28 phút lái xe"],
 ["Hành chính","Trung tâm hành chính mới Bắc sông Cấm",5,"build:2027","đang xây"],
 ["Thương mại","AEON Mall Hải Phòng Lê Chân",10.1,"run","khoảng 21 phút lái xe"],
 ["Y tế","Bệnh viện Vinmec Hải Phòng",11,"run","khoảng 27 phút lái xe"],
 ["Khu công nghiệp","VSIP Hải Phòng, Nam Đình Vũ",10,"run","đang hoạt động"]];
const RI_NGOAI = [76,"Trong khu, đã mở: VinWonders Vũ Yên gần 20 ha (mở 7/2025), Vincom Mega Mall Royal Island 47.600 m² (mở 10/2025), sân golf 36 hố khoảng 160 ha, học viện cưỡi ngựa 300 chuồng, phố đi bộ ven sông 2,5 km. "
 +"Vé VinWonders khách cao từ 1,4 m (bài đăng 14/1/2026): công viên nước 150.000 đ, vườn thú và khu trò chơi 300.000 đ, cả ba 450.000 đ; cao 1–1,4 m từ 110.000 đ; dưới 1 m miễn phí. "
 +"Bãi tắm nước biển ở Đảo Vua dành cho cư dân; khách ngoài có vào được không: chưa rõ. Ngoài khu: Nhà hát Lớn 5,9 km, AEON Mall 10,1 km, Vinmec Hải Phòng 11 km, sân bay Cát Bi 13,4 km (Google Maps 24/12/2026).",
 [["VinWonders Vũ Yên","gần 20 ha, vé trọn gói 450.000 đ"],["Vincom Mega Mall","47.600 m², mở 10/2025"],["Sân golf","36 hố, khoảng 160 ha"],["Bãi tắm nước biển Đảo Vua","cho cư dân"],["Công viên trong khu","31 công viên, tổng 18 ha"],["Nhà hát Lớn Hải Phòng","5,9 km, khoảng 12 phút"],["AEON Mall Hải Phòng","10,1 km, khoảng 21 phút"],["Bệnh viện Vinmec Hải Phòng","11 km, khoảng 27 phút"],["Sân bay Cát Bi","13,4 km, khoảng 28 phút"]]];
const RF = [["Mặt sông, biển hồ, sân golf",90,"view đẹp nhất, giá cao hơn nhiều"],["Mặt đường Hạnh Phúc, Tương Lai, phố đi bộ",80,"kinh doanh được, ồn hơn"],["Đường nội khu, công viên",76,"yên tĩnh, giá mềm hơn"]];
const VC = "Tin thấp hơn hẳn thường là giá sau voucher 30%: hỏi rõ điều kiện.";
const R_BT = {r:[35,45], rn:10, rAll:"khu Royal Island"};   /* 180–233 m² cả khu, bỏ 1 tin 12 triệu */
const RN_BT = " Tin thuê biệt thự 180–233 m² cả khu: 10 tin 35–45 triệu/tháng, có nội thất.";
const RN_NP = " Tin thuê nhà phố 84–116 m² cả khu: 10–33 triệu/tháng (khoảng 20 tin), nhiều nhất 15–30 triệu.";
const TG = "Các phân khu còn lại";

const pay = clone(PR.ggcl.pay);
pay.perks = ["Mua CĐT: trả đủ trong 15 ngày giảm 7,5%, căn hoàn thiện ưu đãi tới 19% (chính sách 27/3/2026): hỏi lại chính sách hiện hành","Mua lại: so giá bán lại với giá CĐT sau chiết khấu, voucher"];
pay.foot = "Giá là giá rao (Batdongsan 24/12/2026), gồm hàng CĐT và tin bán lại, chưa phải giá giao dịch. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân, sau đó thả nổi.";
pay.src = "Tin rao Vinhomes Royal Island trên Batdongsan 24/12/2026; chính sách bán hàng 27/3/2026";

PR.vri = lo({
 updated:"24/12/2026", short:"Royal Island", handed:true, handover:"đang bàn giao theo phân khu", handoverShort:"Tài Lộc trước, từ 2024",
 handoverNote:"Tài Lộc hầu hết đã bàn giao (12/2024), Đảo Vua khoảng 33% (10/2024), Miyabi đã bàn giao các căn đầu tiên. Hoàng Gia báo 12/2026 ghi sẵn sàng bàn giao. Hỏi CĐT tình trạng đúng căn.",
 priceLbl:"tin rao Batdongsan 24/12/2026",
 resale:"Giá rao gồm hàng CĐT và tin bán lại. Căn chưa có sổ là nhận chuyển nhượng HĐMB, phải có CĐT xác nhận; hỏi xem HĐMB gốc và số tiền bên bán đã đóng.",
 altTxt:"liền kề Tài Lộc thay cho song lập, hoặc chờ căn hộ Imperia Royal Island cùng khu", pay,
 fin:{loan:0.7, years:25, rates:[8.5,10,13], zeroTxt:"gói lãi cố định của CĐT (3,3–7,8%/năm tùy 18–36 tháng, chính sách 3/2026) chỉ áp dụng khi mua trực tiếp CĐT", note:"Mua lại thì tự vay ngân hàng, thường tới khoảng 70%; căn chưa có sổ thì thế chấp HĐMB."},
 nearbyArea:"thấp tầng Vinhomes ở Hải Phòng", nearby:[
  {n:"Vinhomes Imperia Hải Phòng", at:"Hồng Bàng, Hải Phòng", km:7.7, st:"Đã bàn giao", m:[118,201], p2:null, tip:"Nội thành, khu đã hoàn chỉnh."},
  {n:"Vinhomes Marina Cầu Rào 2", at:"Lê Chân, Hải Phòng", km:11.7, st:"Đã bàn giao", m:[85,157], p2:null, tip:"Đã có cư dân, cùng tầm đơn giá."}],
 nearbyNote:"Giá là giá rao trên Batdongsan (12/2026), theo m² đất. Quãng đường lái xe theo Google Maps 24/12/2026.",
 nbRead:"Đơn giá rao liền kề Royal Island khoảng 86–113 tr/m² đất (12/2026), thấp hơn Vinhomes Imperia, ngang phần mềm của Marina.",
 zone:"Vinhomes Royal Island nằm trên đảo Vũ Yên, rộng 877 ha, khoảng 8.324 căn thấp tầng, sở hữu lâu dài. Các phân khu: Tài Lộc, Hoàng Gia, Đảo Vua, Kinh Đô, Miyabi, The Komorebi, Quý Tộc, Golf Land, Isla Bella, Royal Riverside, Hoàng Thành",
 pm:[86,113], pmCmp:[86,113], pmNote:"đơn giá rao liền kề Royal Island khoảng 86–113 triệu/m² đất (Batdongsan 24/12/2026)", pmTxt:"khoảng 86–113 tr/m² đất",
 giaMets:[["Liền kề Tài Lộc 63–75 m² (rao)","khoảng 5,8–7,4 tỷ"],["Shophouse 75–90 m² mặt đường Tương Lai (rao)","khoảng 7,3–8,2 tỷ"],["Song lập Hoàng Gia 180–200 m² (rao)","khoảng 12,5–16,6 tỷ"],["Vinhomes Imperia Hải Phòng (rao)","khoảng 118–201 tr/m² đất"]],
 towers:{
  TL:{name:"Phân khu Tài Lộc", alias:["tai loc"], lo:true, per:0, short:"44 ha, liền kề, shophouse giá thấp nhất",
   info:"44 ha, 1.868 căn: 1.748 shophouse 67,5–189,1 m² và 120 căn tứ lập 105–204,5 m². Bàn giao sớm nhất, gần phố đi bộ, quảng trường. Nhiều tin bán lại, nhiều tin ghi cắt lỗ.", nice2:"liền kề 67,5–75 m² gần quảng trường, phố đi bộ",
   units:{
    "Liền kề":U([63,75],[5.8,7.4],"ok","63 m² khoảng 6,5–6,8 tỷ, 67,5 m² 5,8–6,7 tỷ, 75 m² 6,8–7,39 tỷ; 1 tin 67,5 m² 10,47 tỷ. "+VC+" Tin thuê Tài Lộc 67,5–75 m²: 7–15 triệu/tháng (3 tin); căn chia 6 phòng, đủ đồ rao 30 triệu.",{r:[7,15],rn:3}),
    "Shophouse":U([63,75],[6.1,8.5],"warn","63 m² khoảng 6,3–6,6 tỷ (có tin sau voucher 30%), 67,5 m² 6,1–6,5 tỷ, 75 m² 8,5 tỷ; căn góc 130 m² 20 tỷ (tin ghi cắt lỗ 6 tỷ)."+RN_NP),
    "Tứ lập":NO("Tứ lập","Có 120 căn tứ lập 105–204,5 m² theo trang dự án nhưng chưa thấy tin có giá.",72)}, faces:RF},
  HG:{name:"Phân khu Hoàng Gia", lo:true, per:0, short:"85 ha, nhiều song lập, gần biển hồ",
   info:"85 ha, khoảng 1.133 căn: 271 đơn lập 270–727 m², 566 song lập 173–369 m², còn lại liền kề, shophouse 90–242 m² (các nguồn lệch nhau về số căn hai dòng này). Báo 12/2026 ghi sẵn sàng bàn giao.", nice2:"song lập 180–200 m² gần công viên trung tâm",
   units:{
    "Song lập":U([180,200],[12.5,16.6],"warn","8 tin 180–200 m²: 12,5 đến 16,6 tỷ, căn 16,6 tỷ đủ nội thất; 196 m² nhìn công viên trung tâm 22 tỷ. 3 tin ghi cắt lỗ hoặc bán gấp."+RN_BT,Object.assign({cut:2},R_BT)),
    "Shophouse":U([75,90],[7.3,8.2],"warn","Mặt đường Tương Lai (TLA): 75 m² 7,3 tỷ (cắt lỗ), 90 m² 7,8–8,15 tỷ. Tin rẻ thường kèm điều kiện không về ở sớm: hỏi rõ. Tin thuê riêng đường Tương Lai 90–108 m²: 9,5–30 triệu/tháng (5 tin).",{cut:1,r:[9.5,30],rn:5}),
    "Liền kề":NO("Liền kề","Tin liền kề Hoàng Gia không ghi rõ phân khu nên chưa có khoảng giá riêng.",64),
    "Đơn lập":NO("Đơn lập","Có 271 căn đơn lập 270–727 m² nhưng chưa thấy tin có giá.",74)}, faces:RF},
  DV:{name:"Phân khu Đảo Vua", alias:["dao vua"], lo:true, per:0, short:"36 ha, có bãi tắm nước biển cho cư dân",
   info:"36 ha, khoảng 662–681 căn: 74 đơn lập 180–461 m², 132 song lập 180–285,8 m², còn lại liền kề, shophouse. Có bãi tắm nước biển riêng cho cư dân. Khoảng 33% đã bàn giao tới 10/2024.", nice2:"song lập 180 m² gần bãi tắm",
   units:{
    "Song lập":U([180,180],[14.6,14.6],"warn","Chỉ 1 tin: 180 m² 14,6 tỷ. Ít tin, so thêm với Hoàng Gia."+RN_BT,R_BT),
    "Liền kề":U([140,140],[21,21],"warn","Chỉ 1 tin căn xẻ khe 140 m² 21 tỷ, kèm khoảng 100 m² sân vườn. Ít tin."),
    "Đơn lập":NO("Đơn lập","Chỉ có 74 căn đơn lập, chưa thấy tin có giá.",80)}, faces:RF},
  KD:{name:"Phân khu Kinh Đô", alias:["kinh do"], lo:true, per:0, short:"68 ha, ngã ba sông, ra hàng sau",
   info:"68 ha, 919 căn: 249 đơn lập 248,9–750 m², 262 song lập 179,8–288 m², còn lại liền kề 90–173 m², shophouse 90–225 m². Tới 12/2024 đang xây thô.", nice2:"liền kề 108 m² đường nội khu",
   units:{
    "Liền kề":U([108,108],[9.8,12],"warn","2 tin: 108 m² 9,8 tỷ và 12 tỷ. Ít tin, xem mặt đường, hướng để biết vì sao lệch."),
    "Song lập":NO("Song lập","Có 262 căn song lập 179,8–288 m² nhưng chưa thấy tin có giá.",64),
    "Đơn lập":NO("Đơn lập","Có 249 căn đơn lập 248,9–750 m² nhưng chưa thấy tin có giá.",74),
    "Shophouse":NO("Shophouse","Chưa thấy tin shophouse Kinh Đô có giá.",60)}, faces:RF},
  MK:{name:"Phân khu Miyabi và The Komorebi", alias:["miyabi","komorebi","khu nhat"], lo:true, per:0, short:"khu Nhật 40 ha, làm cùng Nomura",
   info:"Khu Nhật khoảng 40 ha, 469 căn, Vinhomes làm cùng Nomura: 38 đơn lập 237,5–437,4 m², 330 song lập 174,3–395,4 m², 74 shophouse 100–163 m². Đã bàn giao các căn Miyabi đầu tiên.", nice2:"song lập 162–231 m² nhìn công viên",
   units:{
    "Song lập":U([162,231],[14.5,16],"warn","162 m² 15 tỷ (cắt lỗ), 210 m² Komorebi 14,5 tỷ, 231 m² nhìn công viên 15,7–16 tỷ. Tin thuê khu Nhật 189–233 m²: 4 tin 35–45 triệu/tháng.",{cut:1,r:[35,45],rn:4}),
    "Shophouse":U([100,100],[14,14],"warn","Chỉ 1 tin: 100 m² mặt đường Hạnh Phúc 13,96 tỷ."+RN_NP),
    "Đơn lập":NO("Đơn lập","Chỉ có 38 căn đơn lập, chưa thấy tin có giá.",82)}, faces:RF},
  KH:{name:TG, alias:["quy toc","golf land","golfland","isla bella","royal riverside","hoang thanh"], lo:true, per:0, short:"Quý Tộc, Golf Land, Isla Bella, Riverside, Hoàng Thành",
   info:"Quý Tộc, Golf Land, Isla Bella, Royal Riverside, Hoàng Thành (85 ha, 925 căn, CafeLand ghi chưa mở bán). Tin rao phần lớn không ghi phân khu nên gộp chung.", nice2:"liền kề Quý Tộc 90 m² đường mở",
   units:{
    "Liền kề":U([88,91],[7.8,13],"warn","Quý Tộc 90–91 m²: 9,36 và 13 tỷ (căn có sân vườn). Tin không ghi phân khu: 90 m² 7,8–9,27 tỷ, 88 m² mặt phố đi bộ 11 tỷ."+RN_NP),
    "Shophouse":U([90,135],[9.5,14.7],"warn","90 m² mặt đường Hạnh Phúc 9,5 tỷ, 108 m² 10,3 tỷ, 135 m² 9,89–14,7 tỷ; 1 tin 90 m² đường Tia Sáng 5,6 tỷ. Tin thuê 84–116 m²: phần lớn 15–30 triệu/tháng (17 tin).",{r:[15,30],rn:17,rAll:"khu Royal Island"}),
    "Song lập":U([189,200],[11.6,12.5],"warn","Tin không ghi phân khu: 189–200 m² khoảng 11,55–12,5 tỷ. Hỏi đúng phân khu, tình trạng bàn giao trước khi so."+RN_BT,R_BT),
    "Đơn lập":NO("Đơn lập","Chưa thấy tin đơn lập có giá.",74)}, faces:RF}},
 facesNote:"Mặt nhà theo tin rao và quy hoạch phân khu; xem thực tế căn.",
 phap:[76,"Vinhomes là CĐT, trang CĐT ghi người Việt sở hữu lâu dài; sổ làm sau khi bàn giao và đóng đủ tiền. Đã bàn giao một phần. Trong 36 tin rao bán đọc trên Batdongsan 24/12/2026: 21 tin ghi có sổ đỏ, sổ hồng (nhiều nhất ở Tài Lộc, 8 tin; có cả Hoàng Gia, Kinh Đô, Miyabi, Komorebi, Đảo Vua), 6 tin ghi đang chờ sổ, 4 tin ghi HĐMB, 5 tin không ghi. Đây là lời người rao, chưa có văn bản CĐT: đòi xem sổ gốc đúng căn.",[["Hình thức","mua CĐT hoặc bán lại (có sổ hoặc HĐMB)"],["Tin ghi có sổ","21/36 tin"],["Tin ghi chờ sổ","6/36 tin"]]],
 gate:"Pháp lý: kiểm tra căn đã có sổ chưa, HĐMB gốc, xác nhận của CĐT và khoản vay của bên bán", phapBadge:"Pháp lý: có căn đã ghi có sổ, xem sổ từng căn",
 xd:[74,"Có căn thô và căn hoàn thiện sẵn, giá khác nhau nhiều. Nhà trên đảo, gần sông biển: xem kỹ chống thấm, gỉ sét, cao độ nền.",[["Bàn giao","thô hoặc hoàn thiện, tùy căn"]]],
 vitri:[75,"Đảo Vũ Yên, Hải Phòng. Tới Nhà hát Lớn Hải Phòng 5,9 km, khoảng 12 phút lái xe qua cầu; sân bay Cát Bi 13,4 km, khoảng 28 phút; Hồ Gươm 123 km, khoảng 1 giờ 59 phút (Google Maps 24/12/2026).",[["Tới Nhà hát Lớn","5,9 km, khoảng 12 phút"],["Tới sân bay Cát Bi","13,4 km, khoảng 28 phút"]]],
 center:{v:"Trung tâm Hải Phòng khoảng 12 phút", s:"5,9 km tới Nhà hát Lớn, theo Google Maps 24/12/2026"},
 infra:RI_INFRA, ngoai:RI_NGOAI,
 qh:[74,"Cầu Hoàng Gia đã thông xe 7/2025, trung tâm hành chính mới Bắc sông Cấm đang xây. Thủy Nguyên là hướng phát triển chính của Hải Phòng."],
 noi:[84,"Tiện ích lớn đã chạy: VinWonders, Vincom, golf, học viện cưỡi ngựa, phố đi bộ ven sông. Đang hoàn thiện: bến du thuyền gần 10 ha hơn 100 chỗ, trường học, công viên các phân khu sau."],
 cd:[60,"Khoảng 2.500 cư dân (9/2026, bài quảng bá) so với khoảng 8.324 căn thấp tầng: còn thưa."],
 lapnay:[54,"Nhiều căn đã bàn giao, có người ở và cho thuê, nhưng cư dân còn ít so với quy mô."],
 laptl:[64,"Vincom, VinWonders và cầu mới kéo người về nhanh hơn; vẫn phụ thuộc việc làm ở Thủy Nguyên, các khu công nghiệp."],
 gia:[62,"Liền kề từ khoảng 5,8 tỷ, thấp hơn các khu Vinhomes nội thành Hải Phòng. Giá rao tăng khoảng 5,4% trong 12 tháng nhưng nhiều tin ghi cắt lỗ, voucher: so giá sau cùng."], giaBig:"Song lập, đơn lập: tổng tiền lớn, ít người mua lại.",
 tk:[46,"63 tin rao gồm cả hàng CĐT; nhiều tin cắt lỗ: bán lại sớm phải cạnh tranh với voucher của CĐT."],
 who:{small:"Người mua lại liền kề, nhà phố: gia đình Hải Phòng, người kinh doanh, nhà đầu tư nhỏ.",mid:"Người mua lại song lập: gia đình khá giả Hải Phòng.",big:"Người mua lại đơn lập: chủ doanh nghiệp. Tệp rất hẹp."},
 whoLive:{small:"Người mua lại liền kề: gia đình Hải Phòng muốn nhà mới, nhiều tiện ích.",mid:"Người mua lại song lập: gia đình khá giả, nhiều thế hệ.",big:"Người mua lại đơn lập: chủ doanh nghiệp. Tệp rất hẹp."},
 khanTxt:[38,"Khoảng 8.324 căn thấp tầng, một số phân khu chưa mở bán: nguồn cung cùng loại còn nhiều."],
 nice2:"liền kề Tài Lộc 67,5–75 m² gần quảng trường, phố đi bộ", vonNote:"Mua CĐT có gói lãi cố định; mua lại thì tự vay ngân hàng.",
 tang:[64,"Nhìn 3–5 năm: cầu mới, tiện ích đã mở và Thủy Nguyên phát triển là điểm đỡ giá. Rủi ro: nguồn cung lớn, cư dân còn thưa.",[["Cầu Hoàng Gia","thông xe 7/2025"]]],
 rr:[60,"Dự án trên đảo: kiểm tra cao độ nền, phương án chống ngập khi triều cường, bão; việc đi lại phụ thuộc cầu."],
 giugia:[58,"Giá rao cả khu tăng khoảng 5,4% trong 12 tháng nhưng nhiều tin cắt lỗ: giữ giá trung bình."],
 buy:[["ok","Liền kề Tài Lộc 63–75 m² khoảng 5,8–7,4 tỷ: tổng tiền thấp nhất, nhiều tin để so và trả giá."],["warn","Song lập Hoàng Gia 180–200 m² khoảng 12,5–16,6 tỷ: để ở rộng, so với 1–2 tin cắt lỗ trước khi chọn."],["warn","Shophouse 63–135 m² khoảng 6,1–14,7 tỷ: chỉ mua khi thấy khách thuê thật trên đúng tuyến đường."],["warn","Đơn lập, tứ lập: chưa có tin có giá để so."]],
 risk:["Hỏi căn đã có sổ chưa; chưa có thì xem HĐMB gốc, khoản vay của bên bán, xác nhận chuyển nhượng của CĐT.",{cash:"Trả thẳng: xin giá CĐT sau chiết khấu, voucher rồi mới trả giá căn bán lại.",loan:"Mua lại không có gói lãi của CĐT: bạn chịu lãi ngân hàng ngay."},"Tin giá thấp hơn hẳn thường kèm voucher 30% hoặc điều kiện không về ở sớm.","Nhà trên đảo: xem cao độ nền, chống ngập, chống thấm.","Lợi suất thuê thấp so với lãi vay: đừng vay để mua cho thuê."],
 pick:"Liền kề: Tài Lộc 67,5–75 m² gần quảng trường, phố đi bộ. Song lập: Hoàng Gia 180–200 m² đường nội khu gần công viên. Ưu tiên căn đã bàn giao, giấy tờ rõ.", src:S_RI});
DEEP.infra.vri = RI_INFRA;
up("vri",{conf:"Trung bình", tag:"Vũ Yên", place:"Đảo Vũ Yên, Hải Phòng", alias:["royal island","vu yen","vinhomes vu yen","vin vu yen","dao vu yen","thuy nguyen","vinhomes royal island","dao hoang gia","vri"],
 big:"CÂN NHẮC, chọn đúng căn: liền kề Tài Lộc 63–75 m² khoảng 5,8–7,4 tỷ, căn đã bàn giao.",
 text:"Đại đô thị đảo 877 ha, cách trung tâm Hải Phòng khoảng 12 phút, VinWonders, Vincom, golf đã mở. Tổng tiền liền kề thấp nhưng nguồn cung lớn, cư dân còn thưa, nhiều tin cắt lỗ.",
 fit:fit("Có cửa nếu mua được căn cắt lỗ, giữ 3–5 năm, vay ít.","Chỉ hợp nhà phố, biệt thự đủ đồ đã có khách thuê; lợi suất thấp hơn lãi vay.","Hợp gia đình làm việc ở Hải Phòng, Thủy Nguyên.","Hợp nếu dùng vốn tự có, chờ khu đông dân."),
 buy:PR.vri.buy, risk:["Khoảng 8.324 căn thấp tầng, còn phân khu chưa bán.","Cư dân còn thưa.","Trên đảo: kiểm tra chống ngập khi bão, triều cường."], src:S_RI,
 u:{sale:63, rentN:52, units:{"Liền kề":{p:[5.8,13],r:[7,15],k:"ok"},"Song lập":{p:[11.6,16.6],r:[35,45],k:"warn"},"Đơn lập":{k:"warn"}}}},
 {gia:[62,"Liền kề từ khoảng 5,8 tỷ, thấp hơn các khu Vinhomes nội thành.",[["Liền kề Tài Lộc","khoảng 5,8–7,4 tỷ"],["Song lập Hoàng Gia","khoảng 12,5–16,6 tỷ"]]],
  khan:[38,"Quy mô 877 ha, còn phân khu chưa mở bán.",[["Thấp tầng","khoảng 8.324 căn"]]],
  tk:[46,"Tin bán lại cạnh tranh với hàng CĐT.",[["Tin rao bán","63 tin"]]],
  tang:[64,"Cầu Hoàng Gia đã thông xe, tiện ích lớn đã mở.",[["Cầu Hoàng Gia","thông xe 7/2025"]]]});

/* ---------- Imperia Royal Island (căn hộ MIK trong đảo) ---------- */
const IRI = "Batdongsan 24/12/2026: 20 tin căn hộ, đều là hàng đang nhận booking.";
hi({id:"iri", parent:"vri", name:"Imperia Royal Island", short:"IRI", place:"Đảo Vũ Yên, Hải Phòng", dev:"của MIK Group", tw:"đợt", alias:["imperia royal island","imperia vu yen","mik vu yen","can ho vu yen","chung cu vu yen","can ho royal island","harbor skyline","iri"], hand:30, payFrom:"hlx",
 ho:"dự kiến quý II/2029", hoShort:"The Harbor Skyline, theo chính sách dự kiến; đang nhận booking", hoTxt:"Đang nhận booking, chưa đủ điều kiện bán", hoNote:"Tháng 6/2026 còn san lấp. Chính sách dự kiến của The Harbor Skyline ghi nhận nhà quý II/2029, ký HĐMB quý III/2027; có thể dời.", notSale:"dự án mới đủ điều kiện huy động vốn, chưa đủ điều kiện bán; giá là dự kiến",
 resale:"Chưa mở bán: giá đang rao là giá dự kiến, chưa có HĐMB để ký.", alt:"liền kề Tài Lộc cùng khu từ khoảng 5,8 tỷ nếu đủ vốn",
 nbArea:"nhà đất cùng khu Royal Island", nearby:[{n:"Liền kề Tài Lộc", at:"Vinhomes Royal Island", km:null, st:"Hầu hết đã bàn giao", m:[86,113], p2:null, tip:"Từ khoảng 5,8 tỷ, nhận nhà ngay."}], nbRead:"3PN Imperia Royal Island dự kiến khoảng 3,1–4,5 tỷ, liền kề Tài Lộc từ khoảng 5,8 tỷ: đủ vốn thì so cả hai.",
 zone:"Imperia Royal Island (MIK Group phát triển, pháp lý đứng tên Vingroup) rộng 47,28 ha: 26 tòa 30 tầng và 6 tòa 8 tầng, khoảng 15.000 căn. Đang nhận booking, chưa đủ điều kiện bán",
 pm:[37,53], pmNote:"giá dự kiến khoảng 37–53 triệu/m² theo tin rao 12/2026", giaMets:[["Giá dự kiến (tin rao)","khoảng 37–53 tr/m²"],["2PN dự kiến","khoảng 2,2–2,9 tỷ"],["Liền kề Tài Lộc (rao)","khoảng 5,8–7,4 tỷ"]],
 towers:{G1:{name:"Đợt đầu", per:0, short:"đang nhận booking", info:"Tin rao ghi đợt đầu 4 tòa, có tin gọi là The Harbor Skyline. Chưa có mặt bằng, bảng giá chính thức.", nice2:"2PN 56–68 m² nhìn sông, tầng trung", faces:[["Mặt sông, cảng",84,"thoáng; hướng cảng Đình Vũ có thể ồn, bụi"],["Công viên, nội khu",78,"yên tĩnh"],["Đường lớn",62,"thoáng nhưng ồn, bụi"]], units:{
  "Studio":U([30,33],[1.2,1.6],"warn",IRI+" 30–31 m² khoảng 1,19–1,6 tỷ."),
  "1BR":U([46,48.5],[2.2,2.2],"warn","1 tin: 46,9 m² 2,2 tỷ (dự kiến)."),
  "2BR":U([56,68],[2.2,2.9],"warn","2 tin: 60,6 m² 2,22 tỷ, 58 m² 2,9 tỷ (dự kiến). Giá lệch nhiều, chờ bảng giá."),
  "3BR":U([71,85],[3.1,4.5],"warn","71,4 m² 3,13 tỷ, 84,6 m² 4,5 tỷ (dự kiến).")}}},
 phap:[42,"Quy hoạch 1/500 QĐ 5015 (10/10/2025), giao đất QĐ 1362 (9/4/2026). Văn bản 3949 của Sở Xây dựng (16/4/2026) mới xác nhận đủ điều kiện huy động vốn, chưa phải đủ điều kiện bán.",[["Tình trạng","đủ điều kiện huy động vốn"],["Điều kiện bán","chưa có"]]], gate:"Pháp lý: chưa đủ điều kiện bán, chưa ký được HĐMB; chờ văn bản của Sở Xây dựng", badge:"Đang nhận booking, chưa đủ điều kiện bán",
 cdt:PR.igp.cdt, xd:[66,"Chưa công bố chuẩn bàn giao, nội thất."], noi:[70,"Dùng chung tiện ích Royal Island đã mở; tiện ích riêng của các tòa chưa công bố chi tiết."], cd:[50,"Chưa có cư dân của dự án; quanh khu thấp tầng cư dân còn thưa."],
 gia:[56,"Tổng tiền thấp nhất để vào Royal Island, nhưng giá mới là dự kiến."], tk:[34,"Chưa mở bán; khoảng 15.000 căn nên bán lại sẽ cạnh tranh nhiều."], khan:[20,"Quy hoạch khoảng 15.000 căn hộ: nguồn cung cùng loại rất lớn."],
 nice2:"2PN 56–68 m² nhìn sông, tầng trung", tang:[52,"Tiện ích và cầu đã có sẵn, nhưng nguồn cung khoảng 15.000 căn sẽ ghìm giá."], rr:[50,"Rủi ro chính: chưa đủ điều kiện bán, chưa có ngày bàn giao, nguồn cung lớn."],
 buy:[["warn","2BR 56–68 m² khoảng 2,2–2,9 tỷ (dự kiến): dòng dễ dùng nhất, chờ bảng giá và mặt bằng."],["warn","Studio, 1BR khoảng 1,2–2,2 tỷ (dự kiến): vốn thấp nhưng rất nhiều căn cùng loại."]],
 risk:[...HOI,"Tin ghi vốn chỉ 160–550 triệu là phần đóng đợt đầu, không phải giá căn."], pick:"Chờ mở bán, xem 2PN 56–68 m² nhìn sông, tầng trung.", prisk:["Chưa đủ điều kiện bán, chưa có ngày bàn giao.","Khoảng 15.000 căn theo quy hoạch."],
 src:[["Batdongsan – căn hộ Royal Island (xem 24/12/2026)",BDS("ban-can-ho-chung-cu-vinhomes-royal-island")],S_RI[0]],
 s:S7([56,"Giá dự kiến 37–53 tr/m².",[["2PN","khoảng 2,2–2,9 tỷ (dự kiến)"]]],[20,"Khoảng 15.000 căn theo quy hoạch.",[["Số tòa","32"]]],[34,"Chưa mở bán.",[["Tin rao","20 tin"]]],[52,"Tiện ích có sẵn, nguồn cung lớn.",[["Cầu Hoàng Gia","thông xe 7/2025"]]],[54,"2PN dễ dùng nhất.",[["2PN","56–68 m²"]]],[42,"Mới đủ điều kiện huy động vốn.",[["Tình trạng","chưa đủ điều kiện bán"]]]),
 big:"CÂN NHẮC: chưa đủ điều kiện bán, theo dõi 2PN 56–68 m², chưa vội giữ chỗ.", text:"Khối căn hộ MIK Group trên đảo Vũ Yên, đang nhận booking. Tổng tiền thấp, tiện ích quanh khu đã có, nhưng chưa có giá chính thức và ngày bàn giao.",
 fit:fit("Chờ giá chính thức, nguồn cung khoảng 15.000 căn.","Chưa phù hợp: chưa bàn giao.","Theo dõi nếu làm việc ở Hải Phòng, chờ được vài năm.","Theo dõi, chờ giá và văn bản đủ điều kiện bán."),
 comp:[["Liền kề Tài Lộc","Thấp tầng","86–113 tr/m² đất","cao","Cùng khu, đã bàn giao, tổng tiền cao hơn.","Đảo Vũ Yên, Hải Phòng"]],
 u:{sale:20,rentN:0,units:{"Studio":{p:[1.2,1.6],k:"warn"},"1PN":{p:[2.2,2.2],k:"warn"},"2PN":{p:[2.2,2.9],k:"warn"},"3PN":{p:[3.1,4.5],k:"warn"}}}});

/* ========== 2. THẤP TẦNG VINHOMES SMART CITY (phiếu ẩn, mở từ ô chọn của Smart City) ========== */
const SMC = get("smc"), PS = PR.smc;
const S_SL = [["Batdongsan – biệt thự, liền kề Smart City (xem 24/12/2026)",BDS("ban-nha-biet-thu-lien-ke-vinhomes-smart-city")],["CafeLand – Khu đô thị Vinhomes Smart City","https://cafeland.vn/du-an/"]].slice(0,1).concat(PS.src.slice(0,4));
const payS = clone(PR.op1.pay);
payS.src = "Tin rao thấp tầng Vinhomes Smart City trên Batdongsan 24/12/2026 (giá rao)";
payS.foot = "Giá là giá rao (Batdongsan 24/12/2026), chưa phải giá giao dịch. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân, sau đó thả nổi.";
const NOR = " Chưa có tin cho thuê để lấy giá, giá thuê 110–170 triệu/tháng ghi trong tin bán chỉ là lời quảng cáo nên không dùng.";
const SF = [["Mặt đường lớn, đối diện chung cư",84,"kinh doanh tốt nhất, ồn hơn"],["Hồ điều hòa, công viên",88,"view đẹp, yên tĩnh"],["Đường nội khu",74,"yên tĩnh, giá mềm hơn"]];
const smcl = {
 updated:"24/12/2026", short:"Smart City thấp tầng", handed:true, handover:"đã bàn giao", handoverShort:"hỏi tình trạng sổ từng căn", handoverNote:"Căn đã xây xong, bán lại. Hỏi bên bán sổ, giấy phép hoàn thiện.",
 priceLbl:"tin rao Batdongsan 24/12/2026", resale:PR.op1.resale, buyWord:"Mua lại", altTxt:"thấp tầng Wonder City nếu cần tổng tiền thấp hơn, hoặc căn hộ trong Smart City", pay:payS, fin:clone(PR.op1.fin),
 nearbyArea:"thấp tầng Vinhomes quanh Hà Nội", nearby:[
  {n:"Vinhomes Wonder City", at:"Đan Phượng, Hà Nội", km:14.5, st:"Đã bàn giao từ 3/2026", m:[130,230], p2:null, tip:"Khu mới phía Tây, tổng tiền thấp hơn."},
  {n:"Thấp tầng Vinhomes Ocean Park 1", at:"Gia Lâm, Hà Nội", km:32.4, st:"Đã bàn giao, có sổ", m:[150,400], p2:null, tip:"Nhiều hàng để chọn hơn."}],
 nbRead:"Đơn giá rao liền kề Smart City khoảng 172–229 tr/m² đất, nhưng diện tích đất lớn (từ 150 m²) nên tổng tiền cao.",
 zone:"Smart City chủ yếu là căn hộ, thấp tầng rất ít: liền kề mặt phố ở Tonkin, Sakura (đất từ 150 m², xây 5 tầng) và 98 căn biệt thự Green Villas (đất 270–380 m², 3,5 tầng)",
 pm:[172,229], pmCmp:[172,229], pmNote:"đơn giá rao liền kề Smart City khoảng 172–229 triệu/m² đất (Batdongsan 24/12/2026)", pmTxt:"khoảng 172–229 tr/m² đất",
 giaMets:[["Liền kề 150–166 m² (rao)","khoảng 25,8–34 tỷ"],["Căn 240–250 m² (rao)","khoảng 39,4–55 tỷ"],["Biệt thự Green Villas","chưa có giá rao"]],
 towers:{
  LK:{name:"Dãy Tonkin, Sakura", alias:["lien ke smart city","shophouse smart city","lien ke tonkin","lien ke sakura"], lo:true, per:0, short:"đất từ 150 m², xây 5 tầng, rất ít căn",
   info:"Liền kề mặt phố ở Tonkin, Sakura: đất từ 150 m², xây 5 tầng, khoảng 600 m² sàn, đối diện các tòa chung cư. Tin rao ghi cả dự án chỉ có vài căn kiểu này; số căn chính thức chưa xác nhận được.", nice2:"căn 150 m² mặt đường đối diện chung cư",
   units:{"Liền kề":U([150,166],[25.8,34],"warn","12 tin cả dòng: 150 m² 25,8–34 tỷ, phần lớn 25,8–27,5 tỷ; 166 m² 30 tỷ. Căn lớn hơn: góc 184 m² 36 tỷ, 249–250 m² 39,4–44 tỷ, 240 m² mặt đường Hoàng Tùng 55 tỷ."+NOR)}, faces:SF},
  GV:{name:"Biệt thự Green Villas", alias:["green villas","green villa","biet thu smart city"], lo:true, per:0, short:"98 căn, đất 270–380 m², cạnh hồ điều hòa",
   info:"98 căn biệt thự, đất 270–380 m², xây 3,5 tầng, cạnh hồ điều hòa.", nice2:"căn nhìn hồ, đường nội khu",
   units:{"Đơn lập":NO("Đơn lập","Chỉ có 98 căn, hiện 1 tin rao 283,5 m² để giá thỏa thuận.",86)}, faces:SF}},
 facesNote:"Mặt nhà theo tin rao; xem thực tế căn.",
 phap:[76,"Khu đã vận hành từ 2019–2020. Mua lại từ chủ nhà: yêu cầu xem sổ, tình trạng thế chấp, giấy phép sửa chữa.",[["Hình thức","mua lại từ chủ nhà"],["Sổ hồng","hỏi từng căn"]]], gate:"Pháp lý: xem sổ, tình trạng thế chấp trước khi đặt cọc", phapBadge:"Pháp lý: khu đã bàn giao, xem sổ từng căn",
 xd:[72,"Nhiều căn bàn giao thô, chủ tự hoàn thiện: xem chất lượng hoàn thiện, thang máy, chống thấm.",[["Số tầng","5 tầng (liền kề), 3,5 tầng (biệt thự)"]]],
 vitri:PS.vitri, center:PS.center, infra:PS.infra, ngoai:PS.ngoai, qh:PS.qh, noi:PS.noi, cd:PS.cd, lapnay:PS.lapnay, laptl:PS.laptl, tang:[66,"Rất ít căn trong khu đông dân nên giữ giá; tổng tiền lớn nên tăng chậm."],
 gia:[46,"Liền kề từ khoảng 25,8 tỷ: đơn giá đất không quá cao nhưng tổng tiền lớn."], giaBig:"",
 tk:[42,"Chỉ khoảng 13 tin rao, người đủ tiền mua ít: bán có thể lâu."],
 who:{small:"Người mua lại: chủ doanh nghiệp, người mua để mở phòng khám, trường học, văn phòng.",mid:"Người mua lại: chủ doanh nghiệp, gia đình tài chính mạnh.",big:"Người mua lại biệt thự: gia đình tài chính rất mạnh. Tệp rất hẹp."},
 whoLive:{small:"Người mua lại: gia đình nhiều thế hệ, tài chính mạnh.",mid:"Người mua lại: gia đình tài chính mạnh.",big:"Người mua lại biệt thự: gia đình tài chính rất mạnh. Tệp rất hẹp."},
 khanTxt:[84,"Thấp tầng rất ít so với hàng chục nghìn căn hộ trong khu."], nice2:"liền kề 150 m² mặt đường đối diện chung cư", vonNote:"Mua lại thì tự vay ngân hàng, thường tới khoảng 70%.", bigHold:[2,"Ít căn cùng loại nên ít bị cạnh tranh giá."],
 rr:[72,"Rủi ro chính: tổng tiền lớn, ít giao dịch để đối chiếu giá."], giugia:[68,"Ít căn, khu đông dân: giữ giá khá, nhưng ít giao dịch để đối chiếu."],
 buy:[["warn","Liền kề 150 m² khoảng 25,8–27,5 tỷ: tổng tiền lớn, so ít nhất 3 tin cùng diện tích rồi mới trả giá."],["warn","Biệt thự Green Villas: chưa có giá rao, xin giá và xem sổ trước."]],
 risk:["Yêu cầu xem sổ, tình trạng thế chấp.",{cash:"Trả thẳng: so ít nhất 3 tin cùng diện tích, phần lớn quanh 25,8–27,5 tỷ.",loan:"Khoản vay rất lớn: thử tính với lãi thả nổi 13–16%/năm trước khi cọc."},"Hỏi giấy phép xây, hoàn thiện và phần cải tạo thêm của chủ cũ.","Tiền thuê ghi trong tin bán là lời quảng cáo, chưa kiểm chứng được."],
 pick:"Liền kề 150 m² mặt đường đối diện chung cư, giá quanh 25,8–27,5 tỷ, sổ rõ.", src:S_SL, cdt:PS.cdt};
PR.smcl = lo(smcl);
P.push({id:"smcl", parent:"smc", hide:true, name:"Thấp tầng Vinhomes Smart City", tag:"VSC", place:SMC.place, conf:"Thấp", alias:["thap tang smart city","lien ke vinhomes smart city","biet thu vinhomes smart city"], s:clone(SMC.s), q15:clone(SMC.q15),
 big:"CÂN NHẮC, chọn đúng căn: liền kề 150 m² quanh 25,8–27,5 tỷ, vốn tự có mạnh.", text:"Rất ít căn thấp tầng trong khu đô thị đã đông dân. Tổng tiền lớn, ít tin rao để so giá.",
 fit:fit("Giữ giá khá nhưng tăng chậm, bán lâu.","Chỉ khi xem được hợp đồng thuê thật.","Hợp gia đình nhiều thế hệ, tài chính mạnh.","Hợp nếu dùng vốn tự có."),
 buy:smcl.buy, risk:["Tổng tiền lớn, ít người mua lại.","Ít tin rao để so giá."], comp:[["Vinhomes Wonder City","Liền kề","130–230 tr/m² đất","thap","Khu mới phía Tây, tổng tiền thấp hơn.","Đan Phượng, Hà Nội"],["Vinhomes Ocean Park 1","Liền kề","150–400 tr/m² đất","ngang","Nhiều hàng để chọn hơn.","Gia Lâm, Hà Nội"]], src:S_SL,
 u:{sale:13, rentN:0, units:{"Liền kề":{p:[25.8,34],k:"warn"},"Đơn lập":{k:"warn"}}}});
SMC.subs = [["lo","smcl"]];   /* ô tìm kiếm ghi Smart City có cả thấp tầng */
const cs = get("smcl"); cs.q15.cdt = [PS.cdt[0],PS.cdt[1]];
for(const k of ["cl","views","infra","adj"]) if(DEEP[k]&&DEEP[k].smc) DEEP[k].smcl = DEEP[k].smc;
if(DEEP.city&&DEEP.city.hn&&!DEEP.city.hn.includes("smcl")) DEEP.city.hn.push("smcl");
})();
