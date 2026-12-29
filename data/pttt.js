/* PHƯƠNG THỨC THANH TOÁN CỦA CHỦ ĐẦU TƯ, từng dự án chưa bàn giao (rà soát 25/12/2026)
   Nạp SAU mọi data/profile-*.js. Hai phần:
   1) DXT_PTTT[id]: thẻ "Phương thức thanh toán chủ đầu tư công bố" ở tab Tiền và thanh toán.
      ap: thời gian áp dụng; den: ngày hết hạn (quá ngày này trang tự ghi "đã hết hạn"); dk: 1 = bản dự kiến;
      goc: 1 = chính sách của người mua đợt đầu, người mua lại chỉ dùng để biết bên bán đã đóng bao nhiêu;
      ds: [[tên phương án, ưu đãi, cách đóng]]; ud: ưu đãi khác; thue: ưu đãi về cho thuê (chỉ hiện khi khách có mục đích cho thuê);
      luu: điều cần hỏi; ng: nguồn; bang: bảng giá theo dòng căn.
   2) Phần dưới sửa lịch đóng tiền dùng để TÍNH trong hồ sơ (pay.plans) cho đúng lịch thật.
   Nguồn chính: ảnh chính sách bán hàng ở mục "Chính sách bán hàng" từng dự án trên Salepro (đại lý Mayhomes đăng). Không có nguồn thì ghi rõ là chưa có. */
(function(){
const PR = window.DXT_PROFILE;
const SP = "chính sách bán hàng đại lý đăng trên Salepro, xem 25/12/2026";
/* các gói vay của Vinhomes dùng chung (thấp tầng) */
const VH70 = "vay tới 70%. Chọn lãi cố định: 3%/năm (18 tháng), 4,5% (24 tháng), 6% (30), 7,5% (36), 8,5% (48), 9% (60 tháng); hoặc lãi 0% nhưng giá cộng thêm 3,5% (18 tháng), 8% (24), 13,5% (30), 19,5% (36 tháng)";
const VH80 = "vay tới 80%, lãi 0% nhưng giá cộng thêm 5,5% (18 tháng), 10,5% (24), 17,5% (30), 25% (36 tháng)";
const VHQ = "Hỏi tổng tiền phải trả của từng gói: lãi 0% nhưng giá cộng thêm có thể đắt hơn gói lãi cố định.";

window.DXT_PTTT = {
/* ===== Hà Nội: Masterise ===== */
lep:{ap:"20/12/2026 – 31/01/2027", den:"2027-01-31", ng:"văn bản chính sách bán hàng Lumière Essence Peak và bảng hàng Salepro 25/12/2026", moi:"Mua mới từ chủ đầu tư, khác với mua lại ở trên",
 ds:[["Trả theo tiến độ","giảm 8%","Đặt cọc 50 triệu; trong 7 ngày đóng đủ 15%; 6 đợt 5% từ 15/3/2027 tới 15/1/2028; 3 đợt 10% vào 15/3, 15/5, 15/7/2028; 25% cộng phí bảo trì khi nhận nhà"],
  ["Trả sớm","giảm 17%","15% khi ký, 15% sau 30 ngày, 70% sau 60 ngày; phí bảo trì đóng khi nhận nhà"],
  ["Vay 70%, lãi 0%","không giảm giá","15% khi ký; sau 30 ngày bạn đóng 10%, ngân hàng giải ngân 70%; 5% khi nhận nhà. Lãi 0% tới 7 tháng sau khi đủ điều kiện nhận nhà hoặc 31/3/2029, sau đó 7,5%/năm trong 24 tháng"],
  ["Vay 70% chia 2 lần","không giảm giá","15% khi ký; sau 30 ngày ngân hàng giải ngân 45%; sau 180 ngày bạn đóng 15%, ngân hàng giải ngân nốt 25%"]],
 ud:["Miễn phí quản lý 24 tháng","Cư dân Masterise giảm thêm 1% (chỉ khi trả bằng vốn tự có)","Chủ nhà Essence Peak, Masteri Grand Avenue, Prime Hills và người thân giảm 20% nếu ký hợp đồng mua bán trước 31/01/2027; căn mua theo ưu đãi này bị hạn chế chuyển nhượng tới khi đủ điều kiện nhận nhà","Không nhận bảo lãnh ngân hàng giảm thêm 0,3%"],
 bang:{note:"Giá niêm yết trên bảng hàng 25/12/2026, chưa trừ giảm giá. Giá trả sớm tính theo mức thấp hơn khoảng 17% như trên bảng hàng. Bảng không ghi giá đã gồm VAT, phí bảo trì chưa: hỏi rõ trước khi so với giá mua lại.",
  r:[["Studio","34 m²",11,[5.2,5.8]],["1PN","36–69 m²",37,[5.5,12.6]],["1PN+","49–50 m²",22,[7.4,9.2]],["2PN","57–90 m²",87,[9.0,16.5]],["2PN+","79–88 m²",15,[13.4,15.3]],["2PN thang máy riêng","112 m²",5,[21.3,23.6]],["3PN","79–114 m²",29,[12.5,20.4]],["3PN thang máy riêng","92–148 m²",19,[17.3,31.6]],["4PN thang máy riêng","182 m²",9,[39.4,41.0]]]}},
mga:{goc:1, ap:"3/2025, tòa S1, S2", ng:SP,
 ds:[["Trả theo tiến độ","giảm 8%","25% khi ký hợp đồng (tháng 7–8/2025); 5 đợt 10% vào 15/10/2025, 15/1, 15/4, 15/7, 15/10/2026; 25% cộng phí bảo trì khi nhận nhà"],
  ["Trả sớm","giảm 16%","30% khi ký, 70% còn lại ngay sau đó"],
  ["Vay 80%, lãi 0%","","Đóng 20%, ngân hàng giải ngân 70% rồi 10% khi nhận nhà. Lãi 0% tới 30/4/2028 (S1), 31/3/2028 (S2)"],
  ["Vay 50%, lãi 0%","","Đóng 25%, ngân hàng giải ngân 50%, đóng nốt 25% khi nhận nhà. Lãi 0% tới 31/8/2028 (S1), 31/7/2028 (S2)"]],
 ud:["Miễn phí quản lý 24 tháng"], luu:"Bên bán trả theo tiến độ thì tới 12/2026 đã đóng 75%; trả sớm thì đã đóng gần đủ."},
lph:{goc:1, ap:"2025, tòa Skyline", ng:"CafeLand", ds:[["Trả theo tiến độ","giảm 8%","Chưa tìm được lịch từng đợt"],["Trả sớm","giảm tới 16%","Chưa tìm được lịch từng đợt"],["Vay 70%","","Hỗ trợ lãi tới 4/2028"],["Vay 50%","","Hỗ trợ lãi tới 8/2028"]],
 ud:["Miễn phí quản lý 24 tháng"], tam:"Phần bên bán đã đóng ở lịch trên là tạm tính 40%: xem đúng trong hợp đồng mua bán gốc."},
lop:{goc:1, dk:1, ap:"2025", ng:SP,
 ds:[["Trả theo tiến độ","hỗ trợ 4%","15% khi ký; 6 đợt 10% vào 15/1, 15/4, 15/7, 15/10/2026, 15/1, 15/4/2027; 25% khi nhận nhà (dự kiến quý 3/2027)"],
  ["Trả sớm","giảm 13%","30% khi ký, 70% sau 30 ngày"],
  ["Vay 70%, lãi 0%","","15% khi ký; bạn đóng 5%, ngân hàng giải ngân 70%; 10% khi nhận nhà. Lãi 0% tới 30/4/2028"],
  ["Vay 50%, lãi 0%","","15% khi ký; bạn đóng 10%, ngân hàng giải ngân 50%; 25% khi nhận nhà. Lãi 0% tới 31/7/2028"]],
 ud:["Miễn phí quản lý 36 tháng","Cư dân giảm 1%"], luu:"Bên bán trả theo tiến độ thì tới 12/2026 đã đóng 55%, sau đợt 15/1/2027 là 65%."},
mls:{goc:1, ap:"01–31/07/2025", ng:SP,
 ds:[["Trả theo tiến độ","giảm 2%","15% khi ký; 6 đợt 10% vào 15/8, 15/9, 15/10/2025, 15/1, 15/4, 15/7/2026; 25% khi nhận nhà"],
  ["Trả sớm","giảm 11%","30% khi ký, 70% còn lại ngay sau đó"],
  ["Vay 70%, lãi 0%","","Đóng 20%, ngân hàng giải ngân 70%, đóng nốt 10% khi nhận nhà. Lãi 0% tới 15/6/2027"],
  ["Vay 50%, lãi 0%","","Lãi 0% tới 15/9/2027"]],
 ud:["Miễn phí quản lý 24 tháng"], luu:"Bên bán trả theo tiến độ thì tới 12/2026 đã đóng 75%. Mỗi đợt mở bán có lịch riêng: xem hợp đồng gốc."},
mtq:{goc:1, ap:"01/08 – 30/09/2025, Northern Square", ng:SP,
 ds:[["Trả theo tiến độ","giảm 5,5%","15% khi ký; 6 đợt 10% từ 15/9/2025, mỗi 3 tháng, tới 15/12/2026; 25% khi nhận nhà"],
  ["Trả sớm","giảm 12,5%","30% khi ký, 70% còn lại ngay sau đó"],
  ["Vay 70%, lãi 0%","","Đóng 20%, ngân hàng giải ngân 70%, đóng nốt 10% khi nhận nhà. Lãi 0% tới 30/11/2027"],
  ["Vay 50%, lãi 0%","","Đóng 25%, ngân hàng giải ngân 50%, đóng nốt 25% khi nhận nhà. Lãi 0% tới 29/2/2028"]],
 ud:["Miễn phí quản lý 12 tháng"], luu:"Bên bán trả theo tiến độ thì tới 12/2026 đã đóng 75%."},
sen:{goc:1, ap:"từ 17/6/2025", ng:SP,
 ds:[["Trả theo tiến độ","giảm 11%","3 đợt 10% trong quý 2, 3, 4/2025; 4 đợt 5% trong 4 quý năm 2026; 45% khi nhận nhà (quý 2/2027); 5% khi có sổ"],
  ["Lịch 30–70, chỉ 3PN 96 m² và duplex","giảm 10%","3 đợt 10% tới quý 1/2026; 65% khi nhận nhà; 5% khi có sổ"]],
 luu:"Bên bán trả theo tiến độ thì tới 12/2026 đã đóng 50%; mua theo lịch 30–70 thì mới đóng 30%."},
mgc:{ap:"01/12/2026 – 31/03/2027", den:"2027-03-31", ng:SP,
 ds:[["The Wave, trả theo tiến độ","giảm 5,5%","15% khi ký; 4 đợt 5% vào 15/2, 15/4, 15/6, 15/8/2027; 4 đợt 10% vào 15/10, 15/12/2027, 15/2, 15/4/2028; 25% khi nhận nhà (quý 3/2028)"],
  ["The Sand, trả theo tiến độ","giảm 6%","15% khi ký; 2 đợt 5% vào 15/2, 15/4/2027; 5 đợt 10%, 2 tháng một đợt, từ 15/6/2027 tới 15/2/2028; 25% khi nhận nhà (quý 1/2028)"],
  ["Trả sớm","giảm 14,5% (The Wave), 15% (The Sand)","15% khi ký, 15% sau 30 ngày, 70% sau 60 ngày"],
  ["Vay 70%, lãi 0%","","15% khi ký; sau 30 ngày bạn đóng 15%, ngân hàng giải ngân 70%. Lãi 0% tới 31/12/2028 (The Wave), 30/9/2028 (The Sand), sau đó 7,5%/năm trong 24 tháng"]],
 ud:["Miễn phí quản lý 12 tháng","Khách mới giảm 1%, cư dân Masterise giảm 2%"], luu:"Mua lại từ người mua đợt 4–5/2026: họ đã đóng khoảng 45% nếu trả theo tiến độ."},
mel:{ap:"01/12/2026 – 31/03/2027, phân khu Vision", den:"2027-03-31", ng:SP,
 ds:[["Trả theo tiến độ","giảm 5%","15% khi ký; 6 đợt 5%, 2 tháng một đợt, từ 15/2 tới 15/12/2027; 3 đợt 10% vào 15/2, 15/4, 15/6/2028; 25% khi nhận nhà (quý 3/2028)"],
  ["Trả sớm","giảm 12%","15% khi ký, 15% sau 30 ngày, 70% sau 60 ngày"],
  ["Vay 70%, lãi 0%","","15% khi ký; sau 30 ngày bạn đóng 15%, ngân hàng giải ngân 70%. Lãi 0% tới 31/12/2028, sau đó 7,5%/năm trong 24 tháng"]],
 ud:["Miễn phí quản lý 12 tháng","Khách mới giảm 1%, cư dân Masterise giảm 2%"]},
/* ===== MIK ===== */
tcn:{goc:1, ap:"2025", ng:SP, ds:[["Trả theo tiến độ","giảm 3%","Đóng ký quỹ nhiều đợt trong 2025 tới 15/9/2025; chưa tìm được tỷ lệ từng đợt sau khi ký hợp đồng"],["Trả sớm","giảm 12%",""],["Vay 70%, lãi 0%","","Lãi 0% tới khi nhận nhà"]],
 ud:["Miễn phí quản lý 24 tháng"], tam:"Phần bên bán đã đóng ở lịch trên là tạm tính 50%: xem đúng trong hợp đồng mua bán gốc."},
cos:{goc:1, ap:"2025", ng:SP+"; Thư Viện Nhà Đất 5/2025", ds:[["Trả theo tiến độ","giảm 2%","Chưa tìm được tỷ lệ từng đợt"],["Trả sớm","giảm 12%",""],["Vay 70%, lãi 0%","","Lãi 0% tới hết quý 1/2028"]],
 tam:"Phần bên bán đã đóng ở lịch trên là tạm tính 40%: xem đúng trong hợp đồng mua bán gốc."},
vic:{trong:"Chưa tìm được lịch thanh toán chủ đầu tư công bố cho The Victoria. Hỏi bên bán đã đóng bao nhiêu, xem hợp đồng mua bán gốc trước khi cọc.", tam:"Phần bên bán đã đóng ở lịch trên (60%) là tạm tính."},
ioc:{ap:"từ 15/10/2026, The Parkland", ng:SP,
 ds:[["Prime Garden (M1, M3), trả theo tiến độ","giảm 2%","20% khi ký hợp đồng (12/2026); 8 đợt 5%, mỗi quý một đợt, từ 1/2027 tới 10/2028; 40% khi nhận nhà (quý 2/2029)"],
  ["Spring Garden (P1, P2, P3, P5, P6, P8), trả theo tiến độ","giảm 2%","30% khi ký hợp đồng; 8 đợt 5%, mỗi quý một đợt, từ 15/1/2027 tới 10/2028; 30% khi nhận nhà (quý 1/2029)"],
  ["Trả sớm","giảm 12%","Prime Garden: 20%, 75% (1/2027), 5%. Spring Garden: 30%, 65%, 5%"],
  ["Vay 70–80%, lãi 0% tới khi nhận nhà","","Prime Garden: bạn đóng 20%, ngân hàng 70% rồi 10%. Spring Garden: bạn đóng 25%, ngân hàng 70%, 5% còn lại"]],
 ud:["Miễn phí quản lý 24 tháng","Không nhận bảo lãnh ngân hàng giảm 0,5%"]},
cto:{ap:"từ 10/2026, tòa A2", ng:SP,
 ds:[["Trả theo tiến độ","","Đặt cọc 50 triệu; 10% ký quỹ (10/2026); 10% khi ký hợp đồng (8/2027); 7 đợt 5%, 5 tháng một đợt; 45% khi nhận nhà (quý 3/2030)"],
  ["Trả sớm","giảm 13%","10% ký quỹ, 10% khi ký hợp đồng, 75% ngay sau đó, 5% còn lại"],
  ["Vay 70%, lãi 0% trong 36 tháng","giá cộng thêm 6%","10% ký quỹ, 10% khi ký hợp đồng, ngân hàng giải ngân 70%, 10% còn lại"]],
 ud:["Miễn phí quản lý 24 tháng","Không nhận bảo lãnh ngân hàng giảm 0,5%","Ưu đãi đặt chỗ sớm 100 triệu"]},
iri:{dk:1, ap:"The Harbor Skyline", ng:SP,
 ds:[["Trả theo tiến độ","","Đặt cọc 100 triệu; 10% ký quỹ sau 10 ngày; 10% khi ký hợp đồng (dự kiến quý 3/2027); 5 đợt 10%, 3 tháng một đợt; 25% khi nhận nhà (dự kiến quý 2/2029); 5% khi có sổ"],
  ["Trả sớm","giảm 8,5%","10% ký quỹ, 10% khi ký hợp đồng, 75% sau 1 tháng, 5% khi có sổ"],
  ["Vay 70%, hỗ trợ lãi 24 tháng","giá cộng thêm 6%","10% ký quỹ, 10% khi ký hợp đồng, sau 1 tháng ngân hàng giải ngân 70%, 5% khi nhận nhà, 5% khi có sổ"]],
 ud:["Miễn phí quản lý 2 năm","300 khách đầu giảm 2%","Không nhận bảo lãnh ngân hàng giảm 0,8%"]},
igp:{trong:"MIK chưa công bố lịch thanh toán chính thức. Lịch trên chỉ là tạm tính: chờ chính sách khi mở bán."},
srb:{ap:"22/07 – 31/10/2026 tùy ưu đãi", den:"2026-10-31", ng:SP,
 ds:[["Đợt đầu","","10 ngày sau khi đặt cọc đóng 15% (giá chưa VAT), ký văn bản thỏa thuận; dự kiến ký hợp đồng mua bán 1/2027. Chưa thấy lịch các đợt sau"],
  ["Trả sớm","giảm 11,5%",""],
  ["Vay 70%, lãi 0%","","18 tháng không cộng giá; 24 tháng cộng 4,5%, 30 tháng cộng 9%, 36 tháng cộng 14%, 60 tháng cộng 25% giá. Hết hỗ trợ: lãi không quá 9%/năm trong 24 tháng"]],
 ud:["Miễn phí quản lý 3 năm","150 căn đầu giảm thêm 5% phần nội thất"]},
/* ===== Vinhomes ===== */
hlx:{ap:"từ 19/11/2026", ng:SP+" và trang đại lý",
 ds:[["Trả sớm","giảm 7,5%","Đóng sớm từng đợt thì hưởng 11%/năm trên số tiền và số ngày đóng sớm"],
  ["Trả theo tiến độ, căn hoàn thiện","","10% khi ký, 4 đợt 15%, 25% khi nhận nhà, 5% khi có sổ"],
  ["Vay 70%","",VH70],["Vay 80%, căn giãn xây","",VH80]],
 ud:["Voucher tới 30% cho khách đủ điều kiện, tới 31/12/2026","Căn nhận nhà ở sớm giảm 10% (một số căn)","Thành viên VinClub giảm 0,5–0,9%"], luu:VHQ},
vhvb:{ap:"từ 19/11/2026", ng:SP,
 ds:[["Trả sớm","giảm 7,5%",""],["Vay 70%","",VH70],["Vay 80%, căn giãn xây","",VH80]],
 ud:["Voucher tối đa 30%, tới 31/12/2026","Bạch Vân: nhận nhà ở sớm giảm 10%"], thue:"Đảo Ngọc có cam kết tiền thuê 7%/năm trong 3 năm: đọc kỹ phụ lục hợp đồng",
 tam:"Tỷ lệ từng đợt ở lịch trên là tạm tính.", luu:"Chưa tìm được lịch trả theo tiến độ. "+VHQ},
vgc:{ap:"từ 06/10/2026", ng:SP,
 ds:[["Trả theo tiến độ","không giảm giá","Chưa tìm được tỷ lệ từng đợt"],["Trả sớm","13%/năm trên số ngày đóng sớm",""],["Vay 70%","",VH70]],
 ud:["Voucher 30%, tới 31/12/2026","Thành viên VinClub giảm tới 1,3%"], tam:"Tỷ lệ từng đợt ở lịch trên là tạm tính.", luu:VHQ},
vgpd:{ap:"từ 01/12/2026", ng:SP,
 ds:[["Vịnh Ngọc, trả theo tiến độ","","Đặt cọc 300 triệu; 5 đợt 15% sau 15, 30, 75, 135, 195 ngày; 25% cộng phí bảo trì khi nhận nhà. Nhà xây sẵn: 15%, 15%, 20%, 25%, 25%"],
  ["Vịnh Tiên, trả theo tiến độ","","5 đợt 15%: khi ký, sau 15, 60, 120, 180 ngày; 25% khi nhận nhà. Nhà xây sẵn: 15%, 15%, 20%, 25%, 25% trong 130 ngày"],
  ["Trả sớm","giảm 7,5%","15% khi ký, 85% sau 30 ngày"],
  ["Vay 70%","","Đóng 15%, thêm 15%, ngân hàng giải ngân 70%; "+VH70],["Vay 80%, căn giãn xây","",VH80]],
 ud:["Voucher tối đa 30%, tới 31/12/2026, chuyển nhượng được trong 3 tháng","Giảm 150 triệu (biệt thự), 75 triệu (liền kề)"], thue:"Một số căn có cam kết tiền thuê 6%/năm (36–60 tháng): đọc kỹ phụ lục hợp đồng", luu:VHQ},
oly:{trong:"Dự án chưa mở bán, chủ đầu tư chưa công bố phương thức thanh toán. Mọi lịch đóng tiền ở trang này chỉ là tạm tính."},
/* ===== TP.HCM, Bình Dương: Masterise ===== */
mpp:{dk:1, ap:"01/12/2026 – 31/01/2027", den:"2027-01-31", ng:SP,
 ds:[["Trả theo tiến độ","giảm 5,5%","15% khi ký; 6 đợt 10% vào 20/2, 20/3, 20/5, 20/8, 20/11/2027, 20/2/2028; 25% khi nhận nhà"],
  ["Trả sớm","giảm 11,5%","15% khi ký, 15% sau 30 ngày, 70% sau 60 ngày"],
  ["Vay 70%, lãi 0%","","15% khi ký; sau 30 ngày bạn đóng 15% và ngân hàng giải ngân. Lãi 0% tới 6 tháng sau khi nhận nhà, muộn nhất 31/10/2028; sau đó 7,5%/năm trong 24 tháng"]],
 ud:["Miễn phí quản lý 24 tháng","Không nhận bảo lãnh ngân hàng giảm 0,35%"], luu:"Hỏi rõ ngân hàng giải ngân một lần hay chia 2 lần: ảnh chính sách ghi chưa khớp."},
lmt:{ap:"từ 01/12/2026", ng:SP,
 ds:[["Trả theo tiến độ","giảm 8%","15% khi ký; 3 đợt 15% vào 20/2, 20/3, 20/5/2027; 10% vào 20/7/2027; 25% cộng phần VAT còn lại khi nhận nhà"],
  ["Trả sớm","giảm 15%","15% khi ký, 15% sau 30 ngày, 70% sau 60 ngày"],
  ["Vay 80%","","15% khi ký; bạn đóng thêm 5%, ngân hàng giải ngân 70%; ngân hàng giải ngân nốt 10%"]],
 ud:["Miễn phí quản lý 24 tháng","Không nhận bảo lãnh ngân hàng giảm 0,35%"], luu:"Các đợt trên cộng lại 95%, 5% còn lại hỏi rõ trong hợp đồng. Hỏi thời gian hỗ trợ lãi của gói vay 80%."},
mgv:{ap:"từ 18/11/2026", ng:SP,
 ds:[["Trả theo tiến độ","giảm 8%","15% khi ký; 10% vào 20/1/2027; 5 đợt 5% trong tháng 3, 5, 7, 9, 11/2027; 50% vào 12/2027 khi nhận nhà"],
  ["Trả sớm","giảm 15%","15% khi ký, 15% sau 30 ngày, 70% sau 60 ngày"],
  ["Vay 80%, lãi 0% tới 31/12/2027","","15% khi ký; bạn đóng thêm 5%, ngân hàng giải ngân 70% rồi 10%. Hết lãi 0%: 7,5%/năm trong 24 tháng"]],
 ud:["Miễn phí quản lý 24 tháng","Tặng nội thất 200–500 triệu nếu ký hợp đồng trước 31/12/2026","Giảm thêm nếu đóng đủ và nhận nhà trước 31/12/2026"], luu:"Muốn vào ở ngay thường phải đóng đủ tiền: hỏi mốc nhận nhà của lịch trả theo tiến độ."},
mcc:{dk:1, ap:"22/11 – 31/12/2026", den:"2026-12-31", ng:SP,
 ds:[["Khu nhận nhà quý 1/2029, trả theo tiến độ","giảm 6%","15% khi ký; 5 đợt 10% vào 20/1, 20/3, 20/5, 20/8, 20/11/2027; 2 đợt 5% vào 20/2, 20/5/2028; 25% khi nhận nhà"],
  ["Khu này, trả sớm","giảm 14%","15% khi ký, 15% sau 30 ngày, 70% sau 60 ngày"],
  ["Khu này, vay 70%, lãi 0%","","15% khi ký; sau 30 ngày bạn đóng 15%, ngân hàng giải ngân 70%. Lãi 0% tới 28/3/2029, sau đó 7,5%/năm trong 24 tháng"],
  ["Phân khu Nexus (nhận nhà quý 2/2028), trả theo tiến độ","giảm 7%","3 đợt 10% tới khi ký hợp đồng (2/2027); 3 đợt 10% trong tháng 3, 5, 7/2027; 3 đợt 5% trong tháng 9, 11/2027, 1/2028; 25% khi nhận nhà"],
  ["Nexus, trả sớm","giảm 11%","3 đợt 10% rồi 70%"],
  ["Nexus, vay 70%, lãi 0%","","3 đợt 10%, ngân hàng giải ngân 70%. Lãi 0% muộn nhất 30/9/2028"]],
 ud:["Miễn phí quản lý 24 tháng","Khách mới giảm 1%, cư dân Masterise giảm 2%"]},
ct2:{dk:1, ap:"12/2026", ng:SP,
 ds:[["Trả theo tiến độ","giảm 6%","10% ký văn bản thỏa thuận; 5% (3/2027); 5% (6/2027); 10% khi ký hợp đồng (10/2027); 9 đợt 5%, 2 tháng một đợt, từ 12/2027 tới 4/2029; 25% khi nhận nhà (quý 3/2029)"],
  ["Trả sớm","giảm 12%","10%, 5%, 5%, 10% như trên, rồi 70% vào 11/2027"],
  ["Vay 70%, lãi 0%","","10%, 5%, 5%, 10% như trên, ngân hàng giải ngân 70% vào 11/2027. Lãi 0% tới khi nhận nhà, muộn nhất 30/6/2029; sau đó 7,5%/năm trong 24 tháng"]],
 ud:["Miễn phí quản lý 24 tháng"]},
/* phân khu, tòa chưa bàn giao nằm trong khu đã có nhà ở: khóa "dự án:mã phân khu" */
"op3:FUL":{ap:"từ 24/10/2026, The Fullton Regal", ng:SP,
 ds:[["Trả theo tiến độ","giảm 15%","Đặt chỗ 300 triệu; 5% khi ký; 3 đợt 10% vào 31/3, 30/6, 30/9/2027; 60% khi nhận nhà (dự kiến 31/12/2027); 5% khi có sổ"],
  ["Lịch linh hoạt","giảm 10%","5% khi ký; 10% vào 30/4 và 10% vào 31/12/2027; 70% vào 31/12/2028; 5% khi có sổ"],
  ["Lịch đặc biệt","giảm 8%","5% khi ký; 4 đợt 5% vào 30/4, 31/12/2027, 30/6, 31/12/2028; 70% vào 31/12/2029; 5% khi có sổ"],
  ["Vay 70%, hỗ trợ lãi","","5% khi ký; 10% vào 31/3/2027; ngân hàng giải ngân 10% (30/6), 10% (30/9), 50% khi nhận nhà, lúc đó bạn đóng 10%; 5% khi có sổ. Hỗ trợ lãi 24 tháng, muộn nhất 30/6/2029"]],
 ud:["Trừ 600 triệu vào giá","Giảm 3% theo sự kiện","Khách đã mua đợt 1 giảm 1%"], luu:"Lịch này của đợt 2 (Regal), mua mới từ chủ đầu tư. Đợt 1 (Edition) chưa tìm được lịch: xem hợp đồng gốc của bên bán."},
"tgc:SL":{ap:"2026, khu SOLA", ng:SP,
 ds:[["Trả theo tiến độ","","Đặt cọc 300 triệu; 10% sau 7 ngày; 10% sau 30 ngày; 80% sau 30 ngày nữa khi ký công chứng; phí bảo trì khi nhận nhà (dự kiến quý 1/2027)"],
  ["Lịch linh hoạt","","10% khi ký; 4 đợt 15% từ 20/9 tới 20/12/2026; 3 đợt 10% vào 20/1, 20/2, 20/3/2027"],
  ["Vay 70%, lãi 0%","","3 đợt 10%, ngân hàng giải ngân 70%. Lãi 0% tới 9 tháng sau khi nhận nhà, muộn nhất 15/10/2027; sau đó 7,5%/năm trong 24 tháng"]],
 ud:["Miễn phí quản lý 36 tháng","Khách mới giảm 1%, cư dân Masterise giảm 2%"], luu:"Ký tháng này thì các đợt năm 2026 của lịch linh hoạt đã qua: hỏi lịch mới."},
"op1c:PR":{trong:"Chưa tìm được lịch thanh toán gốc của The Paris. Tin rao ghi còn đóng khoảng 45% khi nhận nhà và 5% khi làm sổ: xem đúng trong hợp đồng mua bán gốc trước khi cọc."},
"isp:G56":{trong:"Chưa tìm được lịch thanh toán gốc của tòa G5, G6. Hỏi bên bán đã đóng bao nhiêu, còn những đợt nào, và xem hợp đồng mua bán gốc trước khi cọc."}
};
window.DXT_PTTT.olc = window.DXT_PTTT.oly;

/* cxl, msq, loc: hồ sơ đã có đủ lịch từng phương án, lấy luôn từ đó để không ghi hai nơi */
const TT = window.DXT_PTTT;
for(const [id,x] of Object.entries({cxl:{ap:"12/2026"}, msq:{}, loc:{dk:1, ap:"lúc giới thiệu dự án"}})){ const y=PR[id]&&PR[id].pay; if(!y||!y.plans) continue;
  TT[id]=Object.assign({ng:y.src, ds:["ttc","tts","v70","v50"].filter(k=>y.plans[k]).map(k=>[y.plans[k].name,"",y.plans[k].steps.map(([r,s,b])=>/%/.test(s)?s:`${Math.round(r*100)}%: ${s}`).join("; ")])},x); }

/* ===== lịch dùng để TÍNH ===== */
const P100 = x => Math.round(x*100);
/* mua lại: a = phần bên bán đã đóng, sau = các đợt còn phải đóng chủ đầu tư [tỷ lệ, nhãn, tháng] */
function muaLai(id,a,sau,why){ const pr=PR[id], y=pr.pay, h=y.hand;
  const st=[[0.10,"Đặt cọc khi ký thỏa thuận chuyển nhượng với bên bán: khoảng 10%",0],[a-0.10,`Ký văn bản chuyển nhượng HĐMB có CĐT xác nhận: trả bên bán phần còn lại, khoảng ${P100(a-0.10)}%`,1],...sau.map(x=>[x[0],x[1],x[2]==null?h:x[2]])].map(x=>[Math.round(x[0]*1000)/1000,x[1],x[2]]);
  y.plans.tts.steps=st.map(x=>[x[0],x[1]]); y.steps=st.map(x=>[x[0],x[1]]); y.mo.tts=st.map(x=>x[2]);
  y.plans.tts.note=why+" Bên bán đã trả sớm hoặc đang vay thì phần trả cho họ khác đi: xem HĐMB gốc.";
  y.ttsNeed=`khoảng ${P100(a)}% trong 1 tháng, phần còn lại đóng CĐT tới khi nhận nhà`; y.ttsDays="Khoảng 1 tháng cho phần trả bên bán";
  pr.resale=`Giá chuyển nhượng là giá trọn gói: bạn trả bên bán phần họ đã đóng CĐT (khoảng ${P100(a)}% HĐMB nếu trả theo tiến độ, trừ phần họ chịu lỗ), rồi tự đóng CĐT các đợt còn lại cộng bảo trì. Hỏi xem HĐMB gốc để biết mức giảm thật.`;
  y.src=y.src.replace(/; (phần đã đóng|tỷ lệ đã đóng)[^;]*/,"")+"; phần đã đóng theo lịch thanh toán của CĐT"; }
const NN = r => [[r,`Khi nhận nhà: đóng CĐT ${P100(r)}% cộng bảo trì`]];
muaLai("mga",0.75,NN(0.25),"Theo lịch của CĐT, người trả theo tiến độ đã đóng 75% tới 12/2026.");
muaLai("mls",0.75,NN(0.25),"Theo lịch 7/2025 của CĐT, người trả theo tiến độ đã đóng 75% từ 7/2026.");
muaLai("mtq",0.75,NN(0.25),"Theo lịch của CĐT, người trả theo tiến độ đã đóng 75% tới 12/2026.");
muaLai("lop",0.65,[[0.10,"Đợt 15/4/2027: đóng CĐT 10%",3],...NN(0.25)],"Theo lịch dự kiến của CĐT, người trả theo tiến độ đã đóng 55% tới 12/2026, thành 65% sau đợt 15/1/2027.");
muaLai("sen",0.50,[[0.45,"Khi nhận nhà (dự kiến quý 2/2027): đóng CĐT 45% cộng VAT, bảo trì"],[0.05,"Khi nhận sổ: 5%",PR.sen.pay.mo.tts[3]]],"Theo lịch của CĐT, người trả theo tiến độ đã đóng 50% tới 12/2026.");

/* mua mới của chủ đầu tư: st, vay = [tỷ lệ, nhãn, tháng tính từ 1/2027, 1 nếu ngân hàng giải ngân]; o0 = tháng hết lãi 0% */
function muaMoi(id,o){ const pr=PR[id], y=pr.pay, T=y.plans.tts, V=y.plans.v70, two=a=>a.map(x=>x[3]?[x[0],x[1],1]:[x[0],x[1]]);
  if(o.hand) y.hand=o.hand;
  /* hồ sơ dựng từ khung mua lại nhưng hàng đang bán là của chủ đầu tư: đổi tên phương án cho đúng */
  if(/chuyển nhượng/.test(T.name)){ T.name="Mua hàng CĐT, trả theo tiến độ, không vay"; V.name="Mua hàng CĐT, vay ngân hàng 70% có hỗ trợ lãi"; y.cashName="trả theo tiến độ, không vay"; y.ttsDays="Theo tiến độ HĐMB"; y.selfName="Tự vay ngân hàng phần còn thiếu"; y.selfTxt="Bạn tự vay ngân hàng phần còn thiếu: hỏi trước ngân hàng có nhận thế chấp HĐMB không."; y.maxTxt="theo mức CĐT hỗ trợ"; }
  T.steps=two(o.st); y.steps=two(o.st); y.mo.tts=o.st.map(x=>x[2]); T.note=o.note; if(o.ten) T.name=o.ten;
  if(o.vay){ V.steps=two(o.vay); y.mo.v70=o.vay.map(x=>x[2]); V.note=o.vnote; if(o.vten) V.name=o.vten; }
  if(o.o0){ y.free={v70:o.o0}; y.cap=0.075; pr.fin.zeroTxt=o.zero; }
  if(o.need) y.ttsNeed=o.need;
  if(id!=="vgpd") y.ttsCK="mức giảm xem phần phương thức thanh toán";
  y.foot=o.foot||`Giá căn là giá rao, chưa phải giá trên phiếu tính giá của CĐT; mỗi cách trả có mức giảm khác nhau nên giá thật cũng khác. ${o.o0?"Gói vay tính lãi 0% theo mốc của CĐT, sau đó 7,5%/năm trong 24 tháng rồi thả nổi":"Khoản vay: giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân, sau đó thả nổi"}. Tính như ký tháng 1/2027, nhận nhà khoảng tháng ${y.hand} sau khi ký.`;
  y.src=y.src.replace(/; tỷ lệ (từng đợt|đã đóng)[^;]*/,"")+"; lịch đóng tiền theo "+SP; }
const rai = (r,ms,f) => ms.map((m,i)=>[r,f(i),m]);
const V15 = (moc) => ({vay:[[0.15,"Ký HĐMB: 15%",0],[0.15,"Sau 30 ngày: bạn đóng 15%",1],[0.70,"Cùng lúc đó: ngân hàng giải ngân 70%",1,1]], zero:`lãi 0% tới ${moc} (chỉ khi mua trực tiếp CĐT)`, vnote:`Lãi 0% tới ${moc}, sau đó 7,5%/năm trong 24 tháng. Gói vay không được giảm giá như trả sớm: xin phiếu tính giá cả hai cách rồi so.`});
const N1 = "Đây là lịch trả theo tiến độ của CĐT. Trả sớm được giảm nhiều hơn, xem phần phương thức thanh toán bên dưới.";
const D = a => i => `Đợt ${a[i]}`;

muaMoi("mgc",Object.assign(V15("31/12/2028"),{note:"Lịch phân khu The Wave; The Sand đóng nhanh hơn, xem bên dưới.",need:"15% khi ký, các đợt sau rải tới khi nhận nhà",o0:23,
 st:[[0.15,"Ký HĐMB: 15%",0],...rai(0.05,[1,3,5,7],D(["15/2/2027","15/4/2027","15/6/2027","15/8/2027"])),...rai(0.10,[9,11,13,15],D(["15/10/2027","15/12/2027","15/2/2028","15/4/2028"])),[0.25,"Khi nhận nhà (quý 3/2028): 25% cộng bảo trì",20]]}));
muaMoi("mel",Object.assign(V15("31/12/2028"),{note:"Lịch phân khu Vision. "+N1,need:"15% khi ký, các đợt sau rải tới khi nhận nhà",o0:23,hand:20,
 st:[[0.15,"Ký HĐMB: 15%",0],...rai(0.05,[1,3,5,7,9,11],D(["15/2/2027","15/4/2027","15/6/2027","15/8/2027","15/10/2027","15/12/2027"])),...rai(0.10,[13,15,17],D(["15/2/2028","15/4/2028","15/6/2028"])),[0.25,"Khi nhận nhà (quý 3/2028): 25% cộng bảo trì",20]]}));
muaMoi("mpp",Object.assign(V15("31/10/2028"),{note:N1,need:"15% khi ký, các đợt sau rải tới khi nhận nhà",o0:21,
 st:[[0.15,"Ký HĐMB: 15%",0],...rai(0.10,[1,2,4,7,10,13],D(["20/2/2027","20/3/2027","20/5/2027","20/8/2027","20/11/2027","20/2/2028"])),[0.25,"Khi nhận nhà: 25% cộng bảo trì",14]]}));
muaMoi("mcc",Object.assign(V15("28/3/2029"),{note:"Lịch khu nhận nhà quý 1/2029; phân khu Nexus có lịch riêng, xem bên dưới.",need:"15% khi ký, các đợt sau rải tới khi nhận nhà",o0:26,hand:26,
 st:[[0.15,"Ký HĐMB: 15%",0],...rai(0.10,[0,2,4,7,10],D(["20/1/2027","20/3/2027","20/5/2027","20/8/2027","20/11/2027"])),...rai(0.05,[13,16],D(["20/2/2028","20/5/2028"])),[0.25,"Khi nhận nhà (quý 1/2029): 25% cộng bảo trì",26]]}));
muaMoi("mgv",{note:"Lịch này nhận nhà 12/2027. Muốn vào ở ngay thường phải đóng đủ tiền: hỏi CĐT.",need:"25% trong tháng đầu, các đợt sau rải tới 12/2027",o0:11,hand:11,zero:"lãi 0% tới 31/12/2027 (chỉ khi mua trực tiếp CĐT)",
 st:[[0.15,"Ký HĐMB: 15%",0],[0.10,"Đợt 20/1/2027",0],...rai(0.05,[2,4,6,8,10],D(["tháng 3/2027","tháng 5/2027","tháng 7/2027","tháng 9/2027","tháng 11/2027"])),[0.50,"Tháng 12/2027, nhận nhà: 50% cộng bảo trì",11]],
 vay:[[0.15,"Ký HĐMB: 15%",0],[0.15,"Sau 30 ngày: bạn đóng 15%",1],[0.70,"Cùng lúc đó: ngân hàng giải ngân 70%",1,1]],vnote:"CĐT có gói vay tới 80%, lãi 0% tới 31/12/2027, sau đó 7,5%/năm trong 24 tháng; ở đây tính mức vay 70%."});
muaMoi("lmt",{note:"Lịch CĐT cộng lại 95%, 5% còn lại tính vào lúc nhận nhà: hỏi rõ trong HĐMB.",need:"15% khi ký, thêm 45% tới 5/2027, phần còn lại tới khi nhận nhà",
 st:[[0.15,"Ký HĐMB: 15%",0],...rai(0.15,[1,2,4],D(["20/2/2027","20/3/2027","20/5/2027"])),[0.10,"Đợt 20/7/2027",6],[0.30,"Khi nhận nhà: 25% và phần còn lại, cộng bảo trì",9]],
 vay:[[0.15,"Ký HĐMB: 15%",0],[0.15,"Sau 30 ngày: bạn đóng 15%",1],[0.70,"Cùng lúc đó: ngân hàng giải ngân 70%",1,1]],vten:"Mua hàng CĐT, vay ngân hàng 70%",vnote:"CĐT có gói vay tới 80%; ở đây tính mức vay 70% và chưa trừ hỗ trợ lãi vì chưa rõ thời gian hỗ trợ: hỏi CĐT."});
muaMoi("ct2",{note:N1,need:"10% khi ký thỏa thuận, các đợt sau rải tới khi nhận nhà",o0:29,hand:31,zero:"lãi 0% tới khi nhận nhà, muộn nhất 30/6/2029 (chỉ khi mua trực tiếp CĐT)",
 st:[[0.10,"Ký văn bản thỏa thuận: 10%",0],[0.05,"Đợt tháng 3/2027",2],[0.05,"Đợt tháng 6/2027",5],[0.10,"Ký HĐMB (dự kiến 10/2027): 10%",9],[0.45,"9 đợt 5%, 2 tháng một đợt, từ 12/2027 tới 4/2029: 45%",19],[0.25,"Khi nhận nhà (quý 3/2029): 25% cộng bảo trì",31]],
 vay:[[0.10,"Ký văn bản thỏa thuận: 10%",0],[0.05,"Đợt tháng 3/2027",2],[0.05,"Đợt tháng 6/2027",5],[0.10,"Ký HĐMB (dự kiến 10/2027): 10%",9],[0.70,"Tháng 11/2027: ngân hàng giải ngân 70%",10,1]],vnote:"Lãi 0% tới khi nhận nhà, muộn nhất 30/6/2029, sau đó 7,5%/năm trong 24 tháng."});
muaMoi("ioc",{note:"Lịch Prime Garden (M1, M3); Spring Garden đóng 30% khi ký và 30% khi nhận nhà.",need:"20% khi ký, các đợt sau rải tới khi nhận nhà",
 st:[[0.20,"Ký HĐMB: 20%",0],[0.40,"8 đợt 5%, mỗi quý một đợt, từ 1/2027 tới 10/2028: 40%",10],[0.40,"Khi nhận nhà (quý 2/2029): 40% cộng bảo trì",28]],hand:28,o0:28,zero:"lãi 0% tới khi nhận nhà (chỉ khi mua trực tiếp CĐT)",
 vay:[[0.20,"Ký HĐMB: 20%",0],[0.70,"Ngân hàng giải ngân 70%",1,1],[0.10,"Khi nhận nhà: 10% cộng bảo trì (gói của CĐT cho vay cả phần này)",28]],vnote:"Lãi 0% tới khi nhận nhà. Hai năm sau đó có lựa chọn lãi cố định 6–6,8%/năm nhưng giá điều chỉnh: hỏi phiếu tính giá.",
 foot:"Giá căn là giá rao, chưa phải giá trên phiếu tính giá của CĐT. Gói vay tính lãi 0% tới khi nhận nhà, sau đó tạm tính 7,5%/năm trong 24 tháng rồi thả nổi. Tính như ký tháng 1/2027."});
muaMoi("cto",{note:"Lịch tòa A2. "+N1,need:"10% khi ký quỹ, 10% khi ký HĐMB, các đợt sau rải tới khi nhận nhà",o0:44,zero:"lãi 0% trong 36 tháng nhưng giá cộng thêm 6% (chỉ khi mua trực tiếp CĐT)",
 st:[[0.10,"Ký quỹ: 10%",0],[0.10,"Ký HĐMB (dự kiến 8/2027): 10%",7],[0.35,"7 đợt 5%, 5 tháng một đợt: 35%",27],[0.45,"Khi nhận nhà (quý 3/2030): 45% cộng bảo trì",44]],
 vay:[[0.10,"Ký quỹ: 10%",0],[0.10,"Ký HĐMB (dự kiến 8/2027): 10%",7],[0.70,"Sau khi ký HĐMB: ngân hàng giải ngân 70%",8,1],[0.10,"Phần còn lại, tới khi nhận nhà: 10% cộng bảo trì",44]],vnote:"Lãi 0% trong 36 tháng nhưng giá cộng thêm 6%, số trong bảng chưa cộng.",
 foot:"Giá căn là giá rao, chưa phải giá trên phiếu tính giá của CĐT. Gói vay tính lãi 0% trong 36 tháng, sau đó tạm tính 7,5%/năm trong 24 tháng rồi thả nổi. Nhận nhà dự kiến quý 3/2030."});
muaMoi("iri",{ten:"Trả theo tiến độ (dự kiến)",note:"Lịch dự kiến của The Harbor Skyline.",need:"10% khi ký quỹ, 10% khi ký HĐMB, các đợt sau rải tới khi nhận nhà",hand:28,o0:33,zero:"hỗ trợ lãi 24 tháng nhưng giá cộng thêm 6% (dự kiến)",
 st:[[0.10,"Ký quỹ, 10 ngày sau cọc 100 triệu: 10%",0],[0.10,"Ký HĐMB (dự kiến quý 3/2027): 10%",8],[0.50,"5 đợt 10%, 3 tháng một đợt: 50%",17],[0.25,"Khi nhận nhà (dự kiến quý 2/2029): 25%",28],[0.05,"Khi có sổ: 5%",36]],
 vay:[[0.10,"Ký quỹ, 10 ngày sau cọc 100 triệu: 10%",0],[0.10,"Ký HĐMB (dự kiến quý 3/2027): 10%",8],[0.70,"Sau 1 tháng: ngân hàng giải ngân 70%",9,1],[0.05,"Khi nhận nhà (dự kiến quý 2/2029): 5%",28],[0.05,"Khi có sổ: 5%",36]],vnote:"Hỗ trợ lãi 24 tháng, giá cộng thêm 6%, số trong bảng chưa cộng.",
 foot:"Giá là giá dự kiến môi giới đưa ra, có thể đổi khi mở bán. Gói vay tính lãi 0% trong 24 tháng, sau đó tạm tính 7,5%/năm trong 24 tháng rồi thả nổi."});
muaMoi("srb",{note:"Mới rõ đợt đầu 15%; các đợt sau tạm tính gộp.",need:"15% sau 10 ngày đặt cọc, phần còn lại theo HĐMB",
 st:[[0.15,"Ký văn bản thỏa thuận, 10 ngày sau đặt cọc: 15% (giá chưa VAT)",0],[0.85,"Ký HĐMB (dự kiến 1/2027) và đóng các đợt sau: 85%, chưa có lịch chi tiết",1]],
 vay:[[0.15,"Ký văn bản thỏa thuận, 10 ngày sau đặt cọc: 15%",0],[0.15,"Ký HĐMB: bạn đóng thêm khoảng 15%",1],[0.70,"Ngân hàng giải ngân 70%",1,1]],vnote:"Lãi 0% trong 18 tháng không cộng giá; lâu hơn thì giá cộng thêm 4,5–25%. Chính sách này đã hết hạn 10/2026: hỏi bản mới.",
 foot:"Giá là giá dự kiến môi giới đưa ra, có thể đổi. Vay ngân hàng 70%: giả định lãi 8,5%/năm 24 tháng đầu, sau đó thả nổi, chưa trừ hỗ trợ lãi."});
muaMoi("vgpd",{note:"Trả sớm giảm 7,5%, chưa trừ trong giá này. Trả theo tiến độ thì rải 6–7 tháng, xem bên dưới.",need:"đủ tiền trong khoảng 30 ngày",
 st:[[0.15,"Ký hợp đồng (đã gồm cọc 300 triệu): 15%",0],[0.85,"Sau 30 ngày: 85%",1]],
 vay:[[0.15,"Ký hợp đồng (đã gồm cọc 300 triệu): 15%",0],[0.15,"Đợt sau: bạn đóng 15%",1],[0.70,"Ngân hàng giải ngân 70%",1,1]],vnote:PR.vgpd.pay.plans.v70.note, foot:PR.vgpd.pay.foot});
PR.iri.pay.perks=["Mới có chính sách dự kiến, có thể đổi khi mở bán"]; PR.iri.pay.ttsDays="Theo tiến độ CĐT công bố";
/* Hải Vân Bay, Green City: gói vay có lãi cố định theo chính sách, lịch từng đợt chưa có nguồn */
for(const id of ["vhvb","vgc"]){ const pr=PR[id], y=pr.pay; y.cap=0.045; y.plans.v70.name="Mua hàng CĐT, vay ngân hàng 70%"; y.plans.v70.note="Tính theo gói lãi cố định 4,5%/năm trong 24 tháng của CĐT; hoặc chọn lãi 0% nhưng giá cộng thêm 3,5–19,5%.";
  pr.fin.zeroTxt="lãi cố định 3–9%/năm theo thời gian chọn, hoặc lãi 0% nhưng cộng vào giá (chỉ khi mua trực tiếp CĐT)"; pr.fin.rates=[4.5,10,13];
  y.foot=y.foot.replace("giả định lãi 8,5%/năm 24 tháng đầu kể từ giải ngân","lãi cố định 4,5%/năm trong 24 tháng theo chính sách CĐT"); }
/* mua lại nhưng có hàng mới của chủ đầu tư để so */
if(PR.lep) PR.lep.pay.perks=["So với mua mới từ CĐT ở phần phương thức thanh toán bên dưới trước khi cọc"].concat(PR.lep.pay.perks);
})();
