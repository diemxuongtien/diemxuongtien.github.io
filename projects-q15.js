/* Điểm tự chấm các tiêu chí bổ sung (phiếu 15 tiêu chí), cập nhật 2026-12-08.
   Chấm theo thang cố định, xem UPDATE-DATA.md. Sinh bằng script, sửa tay được. */
(function(){
const Q={
"op1": {
"vitri": [
70,
"Google Maps (08/12/2026): 14,7 km, khoảng 33 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
75,
"Khu ven trung tâm đã có dân cư; trường, bệnh viện, siêu thị trong bán kính vài km, một phần nằm trong đại đô thị."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
75,
"Phí quản lý Sapphire khoảng 8.000, các tòa khác khoảng 13.000–16.500 đ/m² (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
75,
"Cầu Ngọc Hồi (Vành đai 4) dự kiến 2027 rút ngắn đường sang phía Nam; khu đã đủ đường nội đô."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
68,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Khoảng 887 tin rao bán lại: sức ép bán lớn, dễ trả giá. Không mặc định giá giảm là đáy."
],
"noi": [
85,
"Đại đô thị đang vận hành: công viên lớn, hồ, trường học, bệnh viện, trung tâm thương mại trong khu."
],
"thue": [
70,
"Lợi suất gộp căn nhỏ khoảng 4–5%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 3–3,8%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
80,
"Bàn giao đợt đầu khoảng 7 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 7 năm vận hành, quy mô đại đô thị; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 0
},
"cxl": {
"vitri": [
70,
"Google Maps (08/12/2026): 10,9 km, khoảng 31 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
70,
"Chưa bàn giao (L1, L2 dự kiến quý II/2029; phân khu The Winter quý II/2030), nhưng nằm giữa khu nội đô đông dân, nhu cầu ở thực sẵn có."
],
"cdt": [
85,
"Masterise Homes: thương hiệu Masteri, Lumière, nhiều dự án đã bàn giao đúng chuẩn."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý khoảng 18.000–22.000 đ/m², mức thường gặp ở dự án Masterise (trang môi giới), chưa có biểu phí riêng (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
70,
"Metro 2A Cát Linh – Hà Đông đã chạy dọc Nguyễn Trãi; không có công trình lớn mới quanh dự án."
],
"xd": [
80,
"Masterise bàn giao theo chuẩn các dự án trước; dự án này chưa bàn giao nên chưa kiểm chứng."
],
"chuky": [
70,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Masterise đang hỗ trợ lãi 0% giai đoạn đầu, trần lãi khoảng 7,5%/năm 24 tháng tiếp theo, miễn phí quản lý; lợi thế đàm phán qua chính sách chủ đầu tư. Không mặc định giá giảm là đáy."
],
"noi": [
55,
"Chưa bàn giao: tiện ích mới có trên thiết kế (hồ bơi, công viên, thương mại), chưa kiểm chứng được chất lượng và chi phí sử dụng thực tế."
],
"rr": [
60,
"Đang xây dựng: chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường."
],
"lapnay": [
30,
"Chưa bàn giao nên hiện chưa có người ở. Mua để ở phải chờ tới khi nhận nhà, và 1–2 năm đầu sau bàn giao khu thường còn vắng."
],
"cd": [
50,
"Chưa bàn giao nên chưa có cộng đồng để khảo sát. Cộng đồng hình thành dần sau bàn giao; giai đoạn đầu nhiều căn của nhà đầu tư, ít người ở thực."
],
"kd": [
35,
"Kinh doanh shophouse phụ thuộc cư dân thực: dự án chưa có cư dân. Kịch bản thường gặp: 2–3 năm đầu sau bàn giao mặt bằng khó cho thuê, phải giảm giá thuê hoặc để trống."
],
"_small": 0
},
"op2": {
"vitri": [
60,
"Google Maps (08/12/2026): 19,1 km, khoảng 36 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
55,
"Khu phát triển mới: tiện ích ngoài dự án còn mỏng, phần lớn trông vào tiện ích nội khu và hạ tầng đang làm."
],
"laptl": [
65,
"Đang bàn giao theo đợt, cư dân tăng dần nhưng chưa dày."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
55,
"Thấp tầng Vinhomes ở đại đô thị ven đô mới đang điều chỉnh: giá rao Ocean Park 2 giảm khoảng 22,7%, Ocean Park 3 giảm khoảng 17,9% trong 12 tháng."
],
"cpsh": [
70,
"Thấp tầng: phí quản lý tính theo m² đất (tham khảo Green Bay khoảng 12.000 đ/m² đất), chi phí lớn là tự bảo trì, sửa chữa nhà. Kiểm tra phí thực tế với ban quản lý."
],
"qh": [
80,
"Cầu Ngọc Hồi (Vành đai 3,5) và cầu Mễ Sở (Vành đai 4) có quyết định đầu tư, vốn và mốc 2027."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
75,
"Giá rao giảm khoảng 22,7% trong 12 tháng (đang có lợi thế đàm phán). Chính sách 8–9/2026: chiết khấu trả sớm 9%, hỗ trợ lãi 0% 18 tháng, vay 70%. Không mặc định giá giảm là đáy."
],
"noi": [
70,
"Tiện ích đã vận hành một phần, phần còn lại đang xây theo quy hoạch."
],
"thue": [
20,
"Lợi suất gộp liền kề khoảng 0,9%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 0,4%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
55,
"Bàn giao đợt đầu khoảng 4 năm trước; người mua chủ yếu đầu tư, nhiều căn chưa có người ở. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
60,
"Cộng đồng đang hình thành sau khoảng 4 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
45,
"Kinh doanh shophouse phụ thuộc cư dân thực: cư dân còn mỏng, mặt bằng khó cho thuê."
],
"_small": 0
},
"op3": {
"vitri": [
60,
"Google Maps (08/12/2026): 20 km, khoảng 37 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
55,
"Khu phát triển mới: tiện ích ngoài dự án còn mỏng, phần lớn trông vào tiện ích nội khu và hạ tầng đang làm."
],
"laptl": [
55,
"Mới bàn giao một phần, khu vực còn ít dân; tốc độ lấp đầy phụ thuộc hạ tầng và việc làm quanh đó."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
55,
"Thấp tầng Vinhomes ở đại đô thị ven đô mới đang điều chỉnh: giá rao Ocean Park 2 giảm khoảng 22,7%, Ocean Park 3 giảm khoảng 17,9% trong 12 tháng."
],
"cpsh": [
70,
"Thấp tầng: phí quản lý tính theo m² đất (tham khảo Green Bay khoảng 12.000 đ/m² đất), chi phí lớn là tự bảo trì, sửa chữa nhà. Kiểm tra phí thực tế với ban quản lý."
],
"qh": [
80,
"Hưởng cùng cầu Mễ Sở (Vành đai 4) và cầu Ngọc Hồi như Ocean Park 2, mốc 2027."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
72,
"Giá rao giảm khoảng 17,9% trong 12 tháng (đang có lợi thế đàm phán). Hàng sơ cấp Vinhomes đang có lãi 0% 18–36 tháng hoặc chiết khấu trả sớm (khoảng 11%/năm); lưu ý gói 0% thường cộng thêm vào giá. Không mặc định giá giảm là đáy."
],
"noi": [
70,
"Tiện ích đã vận hành một phần, phần còn lại đang xây theo quy hoạch."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
55,
"Bàn giao đợt đầu khoảng 4 năm trước; người mua chủ yếu đầu tư, nhiều căn chưa có người ở. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
60,
"Cộng đồng đang hình thành sau khoảng 4 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
45,
"Kinh doanh shophouse phụ thuộc cư dân thực: cư dân còn mỏng, mặt bằng khó cho thuê."
],
"_small": 0
},
"hlx": {
"vitri": [
70,
"Google Maps (08/12/2026): 16,6 km, khoảng 22 phút lái xe tới Quảng trường 30-10 Hạ Long. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
55,
"Khu phát triển mới: tiện ích ngoài dự án còn mỏng, phần lớn trông vào tiện ích nội khu và hạ tầng đang làm."
],
"laptl": [
45,
"Chưa hình thành dân cư; lấp đầy phụ thuộc tốc độ xây và hạ tầng kết nối."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
45,
"Sản phẩm nghỉ dưỡng hoặc xa trung tâm của chủ đầu tư giữ giá kém: giá rao Vinhomes Dragon Bay giảm khoảng 44,9% trong 12 tháng."
],
"cpsh": [
70,
"Thấp tầng: phí quản lý tính theo m² đất (tham khảo Green Bay khoảng 12.000 đ/m² đất), chi phí lớn là tự bảo trì, sửa chữa nhà. Kiểm tra phí thực tế với ban quản lý."
],
"qh": [
70,
"Cầu vượt QL18 đã thông xe kỹ thuật, đại lộ 51 m đang thi công."
],
"xd": [
70,
"Vinhomes bàn giao theo chuẩn các dự án trước; dự án này chưa bàn giao nên chưa kiểm chứng."
],
"chuky": [
65,
"Giá rao giảm khoảng 1,7% trong 12 tháng. Chính sách từ 19/11/2026: chiết khấu 7,5%, vay 70–80%. Không mặc định giá giảm là đáy."
],
"noi": [
55,
"Chưa bàn giao: tiện ích mới có trên thiết kế (hồ bơi, công viên, thương mại), chưa kiểm chứng được chất lượng và chi phí sử dụng thực tế."
],
"rr": [
60,
"Đang xây dựng: chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường."
],
"lapnay": [
30,
"Chưa bàn giao nên hiện chưa có người ở. Mua để ở phải chờ tới khi nhận nhà, và 1–2 năm đầu sau bàn giao khu thường còn vắng."
],
"cd": [
50,
"Chưa bàn giao nên chưa có cộng đồng để khảo sát. Cộng đồng hình thành dần sau bàn giao; giai đoạn đầu nhiều căn của nhà đầu tư, ít người ở thực."
],
"kd": [
35,
"Kinh doanh shophouse phụ thuộc cư dân thực: dự án chưa có cư dân. Kịch bản thường gặp: 2–3 năm đầu sau bàn giao mặt bằng khó cho thuê, phải giảm giá thuê hoặc để trống."
],
"_small": 0
},
"oly": {
"vitri": [
65,
"Google Maps (08/12/2026): 11,2 km, khoảng 38 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
55,
"Khu phát triển mới: tiện ích ngoài dự án còn mỏng, phần lớn trông vào tiện ích nội khu và hạ tầng đang làm."
],
"laptl": [
40,
"Chưa mở bán lẻ, tiến độ toàn dự án kéo tới 2036; lấp đầy còn rất xa."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
55,
"Thấp tầng Vinhomes ở đại đô thị ven đô mới đang điều chỉnh: giá rao Ocean Park 2 giảm khoảng 22,7%, Ocean Park 3 giảm khoảng 17,9% trong 12 tháng."
],
"cpsh": [
70,
"Thấp tầng: phí quản lý tính theo m² đất (tham khảo Green Bay khoảng 12.000 đ/m² đất), chi phí lớn là tự bảo trì, sửa chữa nhà. Kiểm tra phí thực tế với ban quản lý."
],
"qh": [
80,
"Cầu Ngọc Hồi (mốc 7/2027) và sân vận động Trống Đồng (dự kiến 7/2027) đang xây; tiến độ dự án kéo dài tới 2036."
],
"xd": [
70,
"Vinhomes bàn giao theo chuẩn các dự án trước; dự án này chưa bàn giao nên chưa kiểm chứng."
],
"chuky": [
50,
"Chưa mở bán lẻ, chưa có giá giao dịch để so; chấm trung tính. Không mặc định giá giảm là đáy."
],
"noi": [
55,
"Chưa bàn giao: tiện ích mới có trên thiết kế (hồ bơi, công viên, thương mại), chưa kiểm chứng được chất lượng và chi phí sử dụng thực tế."
],
"rr": [
60,
"Đang xây dựng: chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường."
],
"lapnay": [
30,
"Chưa bàn giao nên hiện chưa có người ở. Mua để ở phải chờ tới khi nhận nhà, và 1–2 năm đầu sau bàn giao khu thường còn vắng."
],
"cd": [
50,
"Chưa bàn giao nên chưa có cộng đồng để khảo sát. Cộng đồng hình thành dần sau bàn giao; giai đoạn đầu nhiều căn của nhà đầu tư, ít người ở thực."
],
"kd": [
35,
"Kinh doanh shophouse phụ thuộc cư dân thực: dự án chưa có cư dân. Kịch bản thường gặp: 2–3 năm đầu sau bàn giao mặt bằng khó cho thuê, phải giảm giá thuê hoặc để trống."
],
"_small": 0
},
"smc": {
"vitri": [
60,
"Google Maps (08/12/2026): 16,3 km, khoảng 44 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
75,
"Khu ven trung tâm đã có dân cư; trường, bệnh viện, siêu thị trong bán kính vài km, một phần nằm trong đại đô thị."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
75,
"Phí quản lý Sapphire khoảng 8.000, Ruby khoảng 18.000 đ/m² (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
80,
"Metro số 5 Văn Cao – Hòa Lạc khởi công 12/2025; đường song hành Vành đai 4 đã thông tới Đại lộ Thăng Long."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
68,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Khoảng 808 tin rao bán lại: sức ép bán lớn, dễ trả giá. Không mặc định giá giảm là đáy."
],
"noi": [
85,
"Đại đô thị đang vận hành: công viên lớn, hồ, trường học, bệnh viện, trung tâm thương mại trong khu."
],
"thue": [
60,
"Lợi suất gộp 2PN khoảng 3,3–3,8%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 2,4–2,8%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
80,
"Bàn giao đợt đầu khoảng 7 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 7 năm vận hành, quy mô đại đô thị; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 0
},
"tch": {
"vitri": [
80,
"Google Maps (08/12/2026): 6,7 km, khoảng 18 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
75,
"Phí quản lý 12.000–17.000 đ/m² (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
65,
"Khu nội đô đã hoàn thiện hạ tầng, không có công trình lớn mới."
],
"xd": [
70,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định; dự án đã 13 năm, cần kiểm tra mức xuống cấp."
],
"chuky": [
62,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Khoảng 126 tin rao bán lại: có dư địa trả giá vừa phải. Không mặc định giá giảm là đáy."
],
"noi": [
85,
"Đại đô thị đang vận hành: công viên lớn, hồ, trường học, bệnh viện, trung tâm thương mại trong khu."
],
"thue": [
40,
"Lợi suất gộp 2PN khoảng 2,5–2,8%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 1,8–2%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
85,
"Bàn giao đợt đầu khoảng 13 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 13 năm vận hành, quy mô đại đô thị; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 0
},
"wpt": {
"vitri": [
65,
"Google Maps (08/12/2026): 10,8 km, khoảng 40 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý khoảng 15.000–17.000 đ/m², chưa có biểu phí công bố; tham chiếu các tòa Vinhomes cùng thời ở Hà Nội (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
75,
"Hưởng metro số 5 phía Tây (khởi công 12/2025)."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
58,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Chỉ khoảng 53 tin rao bán lại: ít hàng, khó ép giá. Không mặc định giá giảm là đáy."
],
"noi": [
75,
"Dự án quy mô vừa, có hồ bơi, công viên, an ninh, thương mại chân đế; ít tiện ích lớn như bệnh viện, trường trong khu."
],
"thue": [
50,
"Lợi suất gộp 2PN khoảng 3,1–3,4%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 2,3–2,5%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
80,
"Bàn giao đợt đầu khoảng 6 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 6 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 1
},
"gbay": {
"vitri": [
65,
"Google Maps (08/12/2026): 11,8 km, khoảng 38 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
75,
"Khu ven trung tâm đã có dân cư; trường, bệnh viện, siêu thị trong bán kính vài km, một phần nằm trong đại đô thị."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý căn hộ 17.000 đ/m² (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
75,
"Hưởng metro số 5 và Đại lộ Thăng Long."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
58,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Chỉ khoảng 26 tin rao bán lại: ít hàng, khó ép giá. Không mặc định giá giảm là đáy."
],
"noi": [
75,
"Dự án quy mô vừa, có hồ bơi, công viên, an ninh, thương mại chân đế; ít tiện ích lớn như bệnh viện, trường trong khu."
],
"thue": [
50,
"Lợi suất gộp 2PN khoảng 2,7–3,1%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 1,9–2,3%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
85,
"Bàn giao đợt đầu khoảng 9 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 9 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 1
},
"gard": {
"vitri": [
65,
"Google Maps (08/12/2026): 12,4 km, khoảng 43 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý khoảng 15.000–17.000 đ/m², chưa có biểu phí công bố; tham chiếu các tòa Vinhomes cùng thời ở Hà Nội (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
70,
"Khu đã hoàn thiện, hưởng gián tiếp hạ tầng phía Tây."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
62,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Khoảng 98 tin rao bán lại: có dư địa trả giá vừa phải. Không mặc định giá giảm là đáy."
],
"noi": [
75,
"Dự án quy mô vừa, có hồ bơi, công viên, an ninh, thương mại chân đế; ít tiện ích lớn như bệnh viện, trường trong khu."
],
"thue": [
40,
"Lợi suất gộp 2PN khoảng 2,6–2,9%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 1,8–2,1%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
85,
"Bàn giao đợt đầu khoảng 9 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 9 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 1
},
"skl": {
"vitri": [
65,
"Google Maps (08/12/2026): 11,9 km, khoảng 39 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý khoảng 15.000–17.000 đ/m², chưa có biểu phí công bố; tham chiếu các tòa Vinhomes cùng thời ở Hà Nội (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
70,
"Khu đã hoàn thiện, không có công trình lớn mới."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
62,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Khoảng 97 tin rao bán lại: có dư địa trả giá vừa phải. Không mặc định giá giảm là đáy."
],
"noi": [
75,
"Dự án quy mô vừa, có hồ bơi, công viên, an ninh, thương mại chân đế; ít tiện ích lớn như bệnh viện, trường trong khu."
],
"thue": [
50,
"Lợi suất gộp 2PN khoảng 2,8–3,3%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 2–2,4%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
85,
"Bàn giao đợt đầu khoảng 8 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 8 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 1
},
"metro": {
"vitri": [
80,
"Google Maps (08/12/2026): 6,1 km, khoảng 25 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý 18.700–20.000 đ/m² (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
65,
"Khu lõi nội đô đã hoàn thiện, không có công trình lớn mới."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
62,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Khoảng 62 tin rao bán lại: có dư địa trả giá vừa phải. Không mặc định giá giảm là đáy."
],
"noi": [
75,
"Dự án quy mô vừa, có hồ bơi, công viên, an ninh, thương mại chân đế; ít tiện ích lớn như bệnh viện, trường trong khu."
],
"thue": [
40,
"Lợi suất gộp 2PN khoảng 2,2–2,4%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 1,5–1,7%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
85,
"Bàn giao đợt đầu khoảng 8 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 8 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 1
},
"symp": {
"vitri": [
70,
"Google Maps (08/12/2026): 12,4 km, khoảng 28 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
75,
"Khu ven trung tâm đã có dân cư; trường, bệnh viện, siêu thị trong bán kính vài km, một phần nằm trong đại đô thị."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý khoảng 15.000–17.000 đ/m², chưa có biểu phí công bố; tham chiếu các tòa Vinhomes cùng thời ở Hà Nội (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
70,
"Hạ tầng phía Đông tiếp tục cải thiện, chưa có công trình lớn có mốc gần."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
58,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Chỉ khoảng 31 tin rao bán lại: ít hàng, khó ép giá. Không mặc định giá giảm là đáy."
],
"noi": [
85,
"Đại đô thị đang vận hành: công viên lớn, hồ, trường học, bệnh viện, trung tâm thương mại trong khu."
],
"thue": [
40,
"Lợi suất gộp 2PN khoảng 2–3%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 1,3–2,2%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
85,
"Bàn giao đợt đầu khoảng 8 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 8 năm vận hành, quy mô đại đô thị; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 0
},
"ggcl": {
"vitri": [
75,
"Google Maps (08/12/2026): 8,9 km, khoảng 28 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
55,
"Khu phát triển mới: tiện ích ngoài dự án còn mỏng, phần lớn trông vào tiện ích nội khu và hạ tầng đang làm."
],
"laptl": [
50,
"Đang xây và bàn giao theo phân khu, người mua chủ yếu là nhà đầu tư."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
55,
"Thấp tầng Vinhomes ở đại đô thị ven đô mới đang điều chỉnh: giá rao Ocean Park 2 giảm khoảng 22,7%, Ocean Park 3 giảm khoảng 17,9% trong 12 tháng."
],
"cpsh": [
70,
"Thấp tầng: phí quản lý tính theo m² đất (tham khảo Green Bay khoảng 12.000 đ/m² đất), chi phí lớn là tự bảo trì, sửa chữa nhà. Kiểm tra phí thực tế với ban quản lý."
],
"qh": [
60,
"Phía Bắc Hà Nội đang đầu tư hạ tầng nhưng chưa có công trình lớn có mốc trong 12 tháng tới."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
72,
"Giá rao giảm khoảng 16,6% trong 12 tháng (đang có lợi thế đàm phán). Hàng sơ cấp Vinhomes đang có lãi 0% 18–36 tháng hoặc chiết khấu trả sớm (khoảng 11%/năm); lưu ý gói 0% thường cộng thêm vào giá. Không mặc định giá giảm là đáy."
],
"noi": [
70,
"Tiện ích đã vận hành một phần, phần còn lại đang xây theo quy hoạch."
],
"thue": [
20,
"Lợi suất gộp liền kề khoảng 1%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 0,5%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
40,
"Bàn giao đợt đầu khoảng 1 năm trước; người mua chủ yếu đầu tư, nhiều căn chưa có người ở. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
50,
"Cộng đồng đang hình thành sau khoảng 1 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
45,
"Kinh doanh shophouse phụ thuộc cư dân thực: cư dân còn mỏng, mặt bằng khó cho thuê."
],
"_small": 0
},
"rvs": {
"vitri": [
70,
"Google Maps (08/12/2026): 12,6 km, khoảng 28 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
75,
"Khu ven trung tâm đã có dân cư; trường, bệnh viện, siêu thị trong bán kính vài km, một phần nằm trong đại đô thị."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
80,
"Biệt thự, liền kề Vinhomes trong khu đã hình thành ở Hà Nội giữ giá tốt (Riverside, The Harmony giá rao tăng khoảng 20% trong 1 năm)."
],
"cpsh": [
70,
"Thấp tầng: phí quản lý tính theo m² đất (tham khảo Green Bay khoảng 12.000 đ/m² đất), chi phí lớn là tự bảo trì, sửa chữa nhà. Kiểm tra phí thực tế với ban quản lý."
],
"qh": [
65,
"Khu đã hoàn thiện hạ tầng."
],
"xd": [
70,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định; dự án đã 14 năm, cần kiểm tra mức xuống cấp."
],
"chuky": [
68,
"Giá rao giảm khoảng 12,5% trong 12 tháng (đang có lợi thế đàm phán). Hàng thứ cấp, giá rao đã điều chỉnh; có dư địa trả giá vừa phải. Không mặc định giá giảm là đáy."
],
"noi": [
85,
"Đại đô thị đang vận hành: công viên lớn, hồ, trường học, bệnh viện, trung tâm thương mại trong khu."
],
"thue": [
20,
"Lợi suất gộp biệt thự khoảng 1–1,5%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 0,5–0,9%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
85,
"Bàn giao đợt đầu khoảng 14 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 14 năm vận hành, quy mô đại đô thị; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 0
},
"vtl": {
"vitri": [
50,
"Google Maps (08/12/2026): 20,9 km, khoảng 50 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
75,
"Khu ven trung tâm đã có dân cư; trường, bệnh viện, siêu thị trong bán kính vài km, một phần nằm trong đại đô thị."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
80,
"Biệt thự, liền kề Vinhomes trong khu đã hình thành ở Hà Nội giữ giá tốt (Riverside, The Harmony giá rao tăng khoảng 20% trong 1 năm)."
],
"cpsh": [
70,
"Thấp tầng: phí quản lý tính theo m² đất (tham khảo Green Bay khoảng 12.000 đ/m² đất), chi phí lớn là tự bảo trì, sửa chữa nhà. Kiểm tra phí thực tế với ban quản lý."
],
"qh": [
80,
"Metro số 5 (khởi công 12/2025) và đường song hành Vành đai 4 chạy cạnh Đại lộ Thăng Long."
],
"xd": [
70,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định; dự án đã 10 năm, cần kiểm tra mức xuống cấp."
],
"chuky": [
58,
"Giá rao giảm khoảng 1,4% trong 12 tháng. Hàng thứ cấp; giá rao gần như đi ngang, ít sức ép bán. Không mặc định giá giảm là đáy."
],
"noi": [
75,
"Dự án quy mô vừa, có hồ bơi, công viên, an ninh, thương mại chân đế; ít tiện ích lớn như bệnh viện, trường trong khu."
],
"thue": [
20,
"Lợi suất gộp thấp tầng khoảng 1–1,5%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 0,5–0,9%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
40,
"Khu Nam An Khánh ngập sâu nhiều lần khi mưa lớn (9/2024 sau bão Yagi, 8/2025) do thoát nước chưa hoàn chỉnh. Kiểm tra cao độ lô và lịch sử ngập từng tuyến đường."
],
"lapnay": [
85,
"Bàn giao đợt đầu khoảng 10 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 10 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 0
},
"vwc": {
"vitri": [
50,
"Google Maps (08/12/2026): 22,8 km, khoảng 53 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
55,
"Khu phát triển mới: tiện ích ngoài dự án còn mỏng, phần lớn trông vào tiện ích nội khu và hạ tầng đang làm."
],
"laptl": [
55,
"Cư dân đầu tiên về từ 3/2026, hàng trăm căn bàn giao 4/2026; phần lớn còn trống."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
55,
"Thấp tầng Vinhomes ở đại đô thị ven đô mới đang điều chỉnh: giá rao Ocean Park 2 giảm khoảng 22,7%, Ocean Park 3 giảm khoảng 17,9% trong 12 tháng."
],
"cpsh": [
70,
"Thấp tầng: phí quản lý tính theo m² đất (tham khảo Green Bay khoảng 12.000 đ/m² đất), chi phí lớn là tự bảo trì, sửa chữa nhà. Kiểm tra phí thực tế với ban quản lý."
],
"qh": [
80,
"Cầu Hồng Hà (Vành đai 4) dự kiến thông xe kỹ thuật 7/2027; song hành Vành đai 4 đã thông tới Đại lộ Thăng Long."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
72,
"Giá rao giảm khoảng 13,9% trong 12 tháng (đang có lợi thế đàm phán). Hàng sơ cấp Vinhomes đang có lãi 0% 18–36 tháng hoặc chiết khấu trả sớm (khoảng 11%/năm); lưu ý gói 0% thường cộng thêm vào giá. Không mặc định giá giảm là đáy."
],
"noi": [
70,
"Tiện ích đã vận hành một phần, phần còn lại đang xây theo quy hoạch."
],
"thue": [
20,
"Lợi suất gộp liền kề khoảng 1%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 0,5%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
25,
"Mới bàn giao từ 2026; người mua chủ yếu đầu tư, nhiều căn chưa có người ở. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
40,
"Cộng đồng đang hình thành sau khoảng 0 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
35,
"Kinh doanh shophouse phụ thuộc cư dân thực: cư dân còn mỏng, mặt bằng khó cho thuê."
],
"_small": 0
},
"mwh": {
"vitri": [
55,
"Google Maps (08/12/2026): 17 km, khoảng 46 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
75,
"Khu ven trung tâm đã có dân cư; trường, bệnh viện, siêu thị trong bán kính vài km, một phần nằm trong đại đô thị."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Masterise Homes: thương hiệu Masteri, Lumière, nhiều dự án đã bàn giao đúng chuẩn."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý khoảng 18.000–22.000 đ/m², mức thường gặp ở dự án Masterise (trang môi giới), chưa có biểu phí riêng (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
80,
"Hưởng metro số 5 và Vành đai 4 như Smart City."
],
"xd": [
85,
"Masterise bàn giao chuẩn cao, quản lý vận hành riêng."
],
"chuky": [
62,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Khoảng 102 tin rao bán lại: có dư địa trả giá vừa phải. Không mặc định giá giảm là đáy."
],
"noi": [
85,
"Đại đô thị đang vận hành: công viên lớn, hồ, trường học, bệnh viện, trung tâm thương mại trong khu."
],
"thue": [
60,
"Lợi suất gộp 2PN khoảng 3,7–3,8%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 2,8–2,8%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
70,
"Bàn giao đợt đầu khoảng 3 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
70,
"Cộng đồng đang hình thành sau khoảng 3 năm vận hành, quy mô đại đô thị; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
65,
"Kinh doanh shophouse phụ thuộc cư dân thực: dân cư đang tăng, nhiều mặt bằng còn trống."
],
"_small": 0
},
"lev": {
"vitri": [
60,
"Google Maps (08/12/2026): 16,3 km, khoảng 44 phút lái xe tới Hồ Gươm (đo theo Vinhomes Smart City). Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
75,
"Khu ven trung tâm đã có dân cư; trường, bệnh viện, siêu thị trong bán kính vài km, một phần nằm trong đại đô thị."
],
"laptl": [
75,
"Dự án mới trong đại đô thị đã đông dân, dòng dân dịch chuyển về sẵn có."
],
"cdt": [
85,
"Masterise Homes: thương hiệu Masteri, Lumière, nhiều dự án đã bàn giao đúng chuẩn."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý khoảng 18.000–22.000 đ/m², mức thường gặp ở dự án Masterise (trang môi giới), chưa có biểu phí riêng (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
80,
"Hưởng metro số 5 và Vành đai 4."
],
"xd": [
80,
"Masterise bàn giao theo chuẩn các dự án trước; dự án này chưa bàn giao nên chưa kiểm chứng."
],
"chuky": [
62,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Khoảng 84 tin rao bán lại: có dư địa trả giá vừa phải. Không mặc định giá giảm là đáy."
],
"noi": [
85,
"Đại đô thị đang vận hành: công viên lớn, hồ, trường học, bệnh viện, trung tâm thương mại trong khu."
],
"thue": [
40,
"Lợi suất gộp 2PN (khoảng) khoảng 2,5–3%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 1,8–2,2%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
60,
"Đang xây dựng: chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường."
],
"lapnay": [
30,
"Chưa bàn giao nên hiện chưa có người ở. Mua để ở phải chờ tới khi nhận nhà, và 1–2 năm đầu sau bàn giao khu thường còn vắng."
],
"cd": [
60,
"Chưa bàn giao nên chưa có cộng đồng để khảo sát. Dự án nằm trong đại đô thị đã có cư dân, sẽ dùng chung cộng đồng và ban quản lý khu."
],
"kd": [
35,
"Kinh doanh shophouse phụ thuộc cư dân thực: dự án chưa có cư dân. Kịch bản thường gặp: 2–3 năm đầu sau bàn giao mặt bằng khó cho thuê, phải giảm giá thuê hoặc để trống."
],
"_small": 0
},
"mga": {
"vitri": [
70,
"Google Maps (08/12/2026): 11 km, khoảng 26 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
55,
"Khu phát triển mới: tiện ích ngoài dự án còn mỏng, phần lớn trông vào tiện ích nội khu và hạ tầng đang làm."
],
"laptl": [
50,
"Đang xây và bàn giao theo phân khu, người mua chủ yếu là nhà đầu tư."
],
"cdt": [
85,
"Masterise Homes: thương hiệu Masteri, Lumière, nhiều dự án đã bàn giao đúng chuẩn."
],
"giugia": [
70,
"Căn hộ của chủ đầu tư giữ giá tốt ở đô thị lớn, nhưng nằm ở khu mới chưa hình thành dân cư, chưa có lịch sử giá."
],
"cpsh": [
65,
"Phí quản lý khoảng 20.000 đ/m² (trang môi giới khu Cổ Loa, chưa VAT) (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
60,
"Hạ tầng phía Bắc đang đầu tư, chưa có mốc lớn trong 12 tháng tới."
],
"xd": [
80,
"Masterise bàn giao theo chuẩn các dự án trước; dự án này chưa bàn giao nên chưa kiểm chứng."
],
"chuky": [
70,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Masterise đang hỗ trợ lãi 0% giai đoạn đầu, trần lãi khoảng 7,5%/năm 24 tháng tiếp theo, miễn phí quản lý; lợi thế đàm phán qua chính sách chủ đầu tư. Không mặc định giá giảm là đáy."
],
"noi": [
70,
"Tiện ích đã vận hành một phần, phần còn lại đang xây theo quy hoạch."
],
"rr": [
60,
"Đang xây dựng: chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường."
],
"lapnay": [
30,
"Chưa bàn giao nên hiện chưa có người ở. Mua để ở phải chờ tới khi nhận nhà, và 1–2 năm đầu sau bàn giao khu thường còn vắng."
],
"cd": [
60,
"Chưa bàn giao nên chưa có cộng đồng để khảo sát. Dự án nằm trong đại đô thị đã có cư dân, sẽ dùng chung cộng đồng và ban quản lý khu."
],
"kd": [
35,
"Kinh doanh shophouse phụ thuộc cư dân thực: dự án chưa có cư dân. Kịch bản thường gặp: 2–3 năm đầu sau bàn giao mặt bằng khó cho thuê, phải giảm giá thuê hoặc để trống."
],
"_small": 0
},
"mwf": {
"vitri": [
70,
"Google Maps (08/12/2026): 14,7 km, khoảng 34 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
75,
"Khu ven trung tâm đã có dân cư; trường, bệnh viện, siêu thị trong bán kính vài km, một phần nằm trong đại đô thị."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Masterise Homes: thương hiệu Masteri, Lumière, nhiều dự án đã bàn giao đúng chuẩn."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
55,
"Phí quản lý 16.000 phí quản lý Masteri + 4.700 tiện ích Vinhomes = 20.700 đ/m² (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
75,
"Hưởng cầu Ngọc Hồi 2027 phía Đông."
],
"xd": [
85,
"Masterise bàn giao chuẩn cao, quản lý vận hành riêng."
],
"chuky": [
62,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Khoảng 97 tin rao bán lại: có dư địa trả giá vừa phải. Không mặc định giá giảm là đáy."
],
"noi": [
85,
"Đại đô thị đang vận hành: công viên lớn, hồ, trường học, bệnh viện, trung tâm thương mại trong khu."
],
"thue": [
50,
"Lợi suất gộp 2PN khoảng 3,1–3,3%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 2,3–2,4%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
70,
"Bàn giao đợt đầu khoảng 4 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
70,
"Cộng đồng đang hình thành sau khoảng 4 năm vận hành, quy mô đại đô thị; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
65,
"Kinh doanh shophouse phụ thuộc cư dân thực: dân cư đang tăng, nhiều mặt bằng còn trống."
],
"_small": 0
},
"mls": {
"vitri": [
70,
"Google Maps (08/12/2026): 14,7 km, khoảng 33 phút lái xe tới Hồ Gươm (đo theo Vinhomes Ocean Park 1). Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
75,
"Khu ven trung tâm đã có dân cư; trường, bệnh viện, siêu thị trong bán kính vài km, một phần nằm trong đại đô thị."
],
"laptl": [
70,
"Dự án mới nằm trong đại đô thị đã có cư dân; cần theo dõi tiến độ bàn giao từng tòa."
],
"cdt": [
85,
"Masterise Homes: thương hiệu Masteri, Lumière, nhiều dự án đã bàn giao đúng chuẩn."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
55,
"Phí quản lý khoảng 20.000–21.000 đ/m², theo mức Masteri Waterfront cùng khu (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
75,
"Hưởng hạ tầng phía Đông."
],
"xd": [
80,
"Masterise bàn giao theo chuẩn các dự án trước; dự án này chưa bàn giao nên chưa kiểm chứng."
],
"chuky": [
58,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Chỉ khoảng 22 tin rao bán lại: ít hàng, khó ép giá. Không mặc định giá giảm là đáy."
],
"noi": [
85,
"Đại đô thị đang vận hành: công viên lớn, hồ, trường học, bệnh viện, trung tâm thương mại trong khu."
],
"thue": [
50,
"Lợi suất gộp 2PN (khoảng) khoảng 3%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 2,2%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
60,
"Đang xây dựng: chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường."
],
"lapnay": [
30,
"Chưa bàn giao nên hiện chưa có người ở. Mua để ở phải chờ tới khi nhận nhà, và 1–2 năm đầu sau bàn giao khu thường còn vắng."
],
"cd": [
60,
"Chưa bàn giao nên chưa có cộng đồng để khảo sát. Dự án nằm trong đại đô thị đã có cư dân, sẽ dùng chung cộng đồng và ban quản lý khu."
],
"kd": [
35,
"Kinh doanh shophouse phụ thuộc cư dân thực: dự án chưa có cư dân. Kịch bản thường gặp: 2–3 năm đầu sau bàn giao mặt bằng khó cho thuê, phải giảm giá thuê hoặc để trống."
],
"_small": 0
},
"mpp": {
"vitri": [
70,
"Google Maps (08/12/2026): 12,3 km, khoảng 28 phút lái xe tới chợ Bến Thành (đo theo The Global City). Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
55,
"Chưa bàn giao (dự kiến khoảng quý I/2028); trong The Global City mới có cư dân khu nhà phố SOHO, các khu căn hộ đang xây và bàn giao dần."
],
"cdt": [
85,
"Masterise Homes: thương hiệu Masteri, Lumière, nhiều dự án đã bàn giao đúng chuẩn."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý khoảng 18.000–22.000 đ/m², mức thường gặp ở dự án Masterise (trang môi giới), chưa có biểu phí riêng (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
75,
"Gần Thủ Thiêm, Vành đai 2, cao tốc Long Thành."
],
"xd": [
80,
"Masterise bàn giao theo chuẩn các dự án trước; dự án này chưa bàn giao nên chưa kiểm chứng."
],
"chuky": [
65,
"Thị trường căn hộ thứ cấp TP.HCM gần như đi ngang so với cùng kỳ (CBRE Q3/2026). Masterise đang hỗ trợ lãi 0% giai đoạn đầu, trần lãi khoảng 7,5%/năm 24 tháng tiếp theo, miễn phí quản lý; lợi thế đàm phán qua chính sách chủ đầu tư. Không mặc định giá giảm là đáy."
],
"noi": [
70,
"Tiện ích đã vận hành một phần, phần còn lại đang xây theo quy hoạch."
],
"thue": [
50,
"Lợi suất gộp 2PN (tham khảo giá thuê căn hộ trong The Global City) khoảng 2,5–3,3%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 1,8–2,4%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
60,
"Đang xây dựng: chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường."
],
"lapnay": [
30,
"Chưa bàn giao nên hiện chưa có người ở. Mua để ở phải chờ tới khi nhận nhà, và 1–2 năm đầu sau bàn giao khu thường còn vắng."
],
"cd": [
60,
"Chưa bàn giao nên chưa có cộng đồng để khảo sát. Dự án nằm trong đại đô thị đã có cư dân, sẽ dùng chung cộng đồng và ban quản lý khu."
],
"kd": [
35,
"Kinh doanh shophouse phụ thuộc cư dân thực: dự án chưa có cư dân. Kịch bản thường gặp: 2–3 năm đầu sau bàn giao mặt bằng khó cho thuê, phải giảm giá thuê hoặc để trống."
],
"_small": 0
},
"lsb": {
"vitri": [
55,
"Google Maps (08/12/2026): 20,3 km, khoảng 38 phút lái xe tới Hồ Gươm. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
55,
"Khu phát triển mới: tiện ích ngoài dự án còn mỏng, phần lớn trông vào tiện ích nội khu và hạ tầng đang làm."
],
"laptl": [
55,
"Chưa bàn giao (khu Ocean Park 2 đã có cư dân về ở theo đợt); tốc độ lấp đầy phụ thuộc hạ tầng và việc làm quanh đó."
],
"cdt": [
85,
"Masterise Homes: thương hiệu Masteri, Lumière, nhiều dự án đã bàn giao đúng chuẩn."
],
"giugia": [
70,
"Căn hộ của chủ đầu tư giữ giá tốt ở đô thị lớn, nhưng nằm ở khu mới chưa hình thành dân cư, chưa có lịch sử giá."
],
"cpsh": [
65,
"Phí quản lý khoảng 18.000–22.000 đ/m², mức thường gặp ở dự án Masterise (trang môi giới), chưa có biểu phí riêng (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
80,
"Hưởng cầu Ngọc Hồi và cầu Mễ Sở (Vành đai 4), mốc 2027."
],
"xd": [
80,
"Masterise bàn giao theo chuẩn các dự án trước; dự án này chưa bàn giao nên chưa kiểm chứng."
],
"chuky": [
70,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Masterise đang hỗ trợ lãi 0% giai đoạn đầu, trần lãi khoảng 7,5%/năm 24 tháng tiếp theo, miễn phí quản lý; lợi thế đàm phán qua chính sách chủ đầu tư. Không mặc định giá giảm là đáy."
],
"noi": [
70,
"Tiện ích đã vận hành một phần, phần còn lại đang xây theo quy hoạch."
],
"rr": [
60,
"Đang xây dựng: chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường."
],
"lapnay": [
30,
"Chưa bàn giao nên hiện chưa có người ở. Mua để ở phải chờ tới khi nhận nhà, và 1–2 năm đầu sau bàn giao khu thường còn vắng."
],
"cd": [
60,
"Chưa bàn giao nên chưa có cộng đồng để khảo sát. Dự án nằm trong đại đô thị đã có cư dân, sẽ dùng chung cộng đồng và ban quản lý khu."
],
"kd": [
35,
"Kinh doanh shophouse phụ thuộc cư dân thực: dự án chưa có cư dân. Kịch bản thường gặp: 2–3 năm đầu sau bàn giao mặt bằng khó cho thuê, phải giảm giá thuê hoặc để trống."
],
"_small": 0
},
"mgc": {
"vitri": [
60,
"Google Maps (08/12/2026): 19,1 km, khoảng 36 phút lái xe tới Hồ Gươm (đo theo Vinhomes Ocean Park 2). Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
55,
"Khu phát triển mới: tiện ích ngoài dự án còn mỏng, phần lớn trông vào tiện ích nội khu và hạ tầng đang làm."
],
"laptl": [
55,
"Chưa bàn giao (khu Ocean Park 2 đã có cư dân về ở theo đợt); tốc độ lấp đầy phụ thuộc hạ tầng và việc làm quanh đó."
],
"cdt": [
85,
"Masterise Homes: thương hiệu Masteri, Lumière, nhiều dự án đã bàn giao đúng chuẩn."
],
"giugia": [
70,
"Căn hộ của chủ đầu tư giữ giá tốt ở đô thị lớn, nhưng nằm ở khu mới chưa hình thành dân cư, chưa có lịch sử giá."
],
"cpsh": [
65,
"Phí quản lý khoảng 18.000–22.000 đ/m², mức thường gặp ở dự án Masterise (trang môi giới), chưa có biểu phí riêng (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
80,
"Hưởng cầu Ngọc Hồi và cầu Mễ Sở (Vành đai 4), mốc 2027."
],
"xd": [
80,
"Masterise bàn giao theo chuẩn các dự án trước; dự án này chưa bàn giao nên chưa kiểm chứng."
],
"chuky": [
70,
"Thị trường căn hộ thứ cấp Hà Nội giảm khoảng 8% so với cùng kỳ (CBRE Q3/2026) (đang có lợi thế đàm phán). Masterise đang hỗ trợ lãi 0% giai đoạn đầu, trần lãi khoảng 7,5%/năm 24 tháng tiếp theo, miễn phí quản lý; lợi thế đàm phán qua chính sách chủ đầu tư. Không mặc định giá giảm là đáy."
],
"noi": [
70,
"Tiện ích đã vận hành một phần, phần còn lại đang xây theo quy hoạch."
],
"rr": [
60,
"Đang xây dựng: chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường."
],
"lapnay": [
30,
"Chưa bàn giao nên hiện chưa có người ở. Mua để ở phải chờ tới khi nhận nhà, và 1–2 năm đầu sau bàn giao khu thường còn vắng."
],
"cd": [
60,
"Chưa bàn giao nên chưa có cộng đồng để khảo sát. Dự án nằm trong đại đô thị đã có cư dân, sẽ dùng chung cộng đồng và ban quản lý khu."
],
"kd": [
35,
"Kinh doanh shophouse phụ thuộc cư dân thực: dự án chưa có cư dân. Kịch bản thường gặp: 2–3 năm đầu sau bàn giao mặt bằng khó cho thuê, phải giảm giá thuê hoặc để trống."
],
"_small": 0
},
"imhp": {
"vitri": [
90,
"Google Maps (08/12/2026): 3,2 km, khoảng 9 phút lái xe tới Nhà hát Lớn Hải Phòng. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
65,
"Dự án Vinhomes ở trung tâm tỉnh giữ giá trung bình; thị trường mua lại hẹp hơn Hà Nội, TP.HCM."
],
"cpsh": [
75,
"Phí quản lý khoảng 12.000–15.000 đ/m², chưa có biểu phí công bố (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
65,
"Khu trung tâm đã hoàn thiện hạ tầng."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
68,
"Giá rao giảm khoảng 13,2% trong 12 tháng (đang có lợi thế đàm phán). Hàng thứ cấp; giá rao đã điều chỉnh. Không mặc định giá giảm là đáy."
],
"noi": [
75,
"Dự án quy mô vừa, có hồ bơi, công viên, an ninh, thương mại chân đế; ít tiện ích lớn như bệnh viện, trường trong khu."
],
"thue": [
20,
"Lợi suất gộp thấp tầng khoảng 1–1,5%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 0,5–0,9%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
85,
"Bàn giao đợt đầu khoảng 8 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 8 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 1
},
"vri": {
"vitri": [
75,
"Google Maps (08/12/2026): 5,9 km, khoảng 12 phút lái xe tới Nhà hát Lớn Hải Phòng. Nằm trên đảo, vào trung tâm phụ thuộc cầu (−10). Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
55,
"Khu phát triển mới: tiện ích ngoài dự án còn mỏng, phần lớn trông vào tiện ích nội khu và hạ tầng đang làm."
],
"laptl": [
55,
"Mới bàn giao một phần, khu vực còn ít dân; tốc độ lấp đầy phụ thuộc hạ tầng và việc làm quanh đó."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
65,
"Dự án Vinhomes ở trung tâm tỉnh giữ giá trung bình; thị trường mua lại hẹp hơn Hà Nội, TP.HCM."
],
"cpsh": [
70,
"Thấp tầng: phí quản lý tính theo m² đất (tham khảo Green Bay khoảng 12.000 đ/m² đất), chi phí lớn là tự bảo trì, sửa chữa nhà. Kiểm tra phí thực tế với ban quản lý."
],
"qh": [
65,
"Thủy Nguyên là khu phát triển mới của Hải Phòng, nối trung tâm bằng cầu."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
60,
"Giá rao tăng khoảng 5,4% trong 12 tháng (giá đã tăng, mua đuổi giá). Hàng sơ cấp Vinhomes đang có lãi 0% 18–36 tháng hoặc chiết khấu trả sớm (khoảng 11%/năm); lưu ý gói 0% thường cộng thêm vào giá. Không mặc định giá giảm là đáy."
],
"noi": [
70,
"Tiện ích đã vận hành một phần, phần còn lại đang xây theo quy hoạch."
],
"thue": [
20,
"Lợi suất gộp thấp tầng khoảng 1%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 0,5%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
60,
"Dự án trên đảo, kết nối vào trung tâm phụ thuộc cầu; cần kiểm tra cao độ nền và phương án chống ngập khi triều cường, bão."
],
"lapnay": [
55,
"Bàn giao đợt đầu khoảng 3 năm trước; người mua chủ yếu đầu tư, nhiều căn chưa có người ở. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
60,
"Cộng đồng đang hình thành sau khoảng 3 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
45,
"Kinh doanh shophouse phụ thuộc cư dân thực: cư dân còn mỏng, mặt bằng khó cho thuê."
],
"_small": 0
},
"vmar": {
"vitri": [
80,
"Google Maps (08/12/2026): 6,4 km, khoảng 17 phút lái xe tới Nhà hát Lớn Hải Phòng. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
65,
"Dự án Vinhomes ở trung tâm tỉnh giữ giá trung bình; thị trường mua lại hẹp hơn Hà Nội, TP.HCM."
],
"cpsh": [
70,
"Thấp tầng: phí quản lý tính theo m² đất (tham khảo Green Bay khoảng 12.000 đ/m² đất), chi phí lớn là tự bảo trì, sửa chữa nhà. Kiểm tra phí thực tế với ban quản lý."
],
"qh": [
65,
"Khu đã hình thành, hạ tầng ổn định."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
68,
"Giá rao giảm khoảng 15% trong 12 tháng (đang có lợi thế đàm phán). Hàng thứ cấp; giá rao đã điều chỉnh. Không mặc định giá giảm là đáy."
],
"noi": [
75,
"Dự án quy mô vừa, có hồ bơi, công viên, an ninh, thương mại chân đế; ít tiện ích lớn như bệnh viện, trường trong khu."
],
"thue": [
20,
"Lợi suất gộp thấp tầng khoảng 1–1,5%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 0,5–0,9%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
80,
"Bàn giao đợt đầu khoảng 7 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 7 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 1
},
"vsc": {
"vitri": [
90,
"Google Maps (08/12/2026): 4,6 km, khoảng 13 phút lái xe tới Quảng trường Lam Sơn. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
65,
"Dự án Vinhomes ở trung tâm tỉnh giữ giá trung bình; thị trường mua lại hẹp hơn Hà Nội, TP.HCM."
],
"cpsh": [
70,
"Thấp tầng: phí quản lý tính theo m² đất (tham khảo Green Bay khoảng 12.000 đ/m² đất), chi phí lớn là tự bảo trì, sửa chữa nhà. Kiểm tra phí thực tế với ban quản lý."
],
"qh": [
65,
"Khu đã hình thành, hạ tầng ổn định."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
68,
"Giá rao giảm khoảng 15,6% trong 12 tháng (đang có lợi thế đàm phán). Hàng thứ cấp; giá rao đã điều chỉnh. Không mặc định giá giảm là đáy."
],
"noi": [
75,
"Dự án quy mô vừa, có hồ bơi, công viên, an ninh, thương mại chân đế; ít tiện ích lớn như bệnh viện, trường trong khu."
],
"thue": [
20,
"Lợi suất gộp thấp tầng khoảng 1–1,5%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 0,5–0,9%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
85,
"Bàn giao đợt đầu khoảng 8 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 8 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 1
},
"vdb": {
"vitri": [
90,
"Google Maps (08/12/2026): 3,7 km, khoảng 5 phút lái xe tới Quảng trường 30-10 Hạ Long. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
45,
"Đã bàn giao nhưng giá rao giảm khoảng 45% trong 12 tháng, nhiều căn rao bán lại; ở thực còn mỏng."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
45,
"Sản phẩm nghỉ dưỡng hoặc xa trung tâm của chủ đầu tư giữ giá kém: giá rao Vinhomes Dragon Bay giảm khoảng 44,9% trong 12 tháng."
],
"cpsh": [
70,
"Thấp tầng: phí quản lý tính theo m² đất (tham khảo Green Bay khoảng 12.000 đ/m² đất), chi phí lớn là tự bảo trì, sửa chữa nhà. Kiểm tra phí thực tế với ban quản lý."
],
"qh": [
60,
"Hạ tầng đã có; cạnh tranh nguồn cung với Hạ Long Xanh."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
62,
"Giá rao giảm khoảng 44,9% trong 12 tháng (giảm rất sâu: lợi thế đàm phán lớn nhưng sức cầu yếu, chưa xác nhận đáy). Nhiều căn rao bán lại, người bán chịu áp lực. Không mặc định giá giảm là đáy."
],
"noi": [
75,
"Dự án quy mô vừa, có hồ bơi, công viên, an ninh, thương mại chân đế; ít tiện ích lớn như bệnh viện, trường trong khu."
],
"thue": [
20,
"Lợi suất gộp thấp tầng khoảng 1–1,4%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 0,5–0,9%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
60,
"Bàn giao đợt đầu khoảng 9 năm trước; người mua chủ yếu đầu tư, nhiều căn chưa có người ở; giá rao giảm khoảng 45%, nhiều căn rao bán lại. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
70,
"Cộng đồng đã ổn định sau khoảng 9 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
45,
"Kinh doanh shophouse phụ thuộc cư dân thực: cư dân còn mỏng, mặt bằng khó cho thuê."
],
"_small": 1
},
"vhvb": {
"vitri": [
60,
"Google Maps (08/12/2026): 18,7 km, khoảng 38 phút lái xe tới Cầu Rồng (đo tới phường Hòa Hiệp Bắc; Làng Vân nằm sâu hơn dưới chân đèo Hải Vân). Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
45,
"Xa trung tâm, tiện ích ngoài dự án còn rất ít; trường, bệnh viện lớn cách xa."
],
"laptl": [
35,
"Dự án nghỉ dưỡng hoặc xa trung tâm, người mua chủ yếu đầu tư; ở thực sẽ hình thành chậm."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
45,
"Sản phẩm nghỉ dưỡng hoặc xa trung tâm của chủ đầu tư giữ giá kém: giá rao Vinhomes Dragon Bay giảm khoảng 44,9% trong 12 tháng."
],
"cpsh": [
70,
"Thấp tầng: phí quản lý tính theo m² đất (tham khảo Green Bay khoảng 12.000 đ/m² đất), chi phí lớn là tự bảo trì, sửa chữa nhà. Kiểm tra phí thực tế với ban quản lý."
],
"qh": [
50,
"Xa trung tâm Đà Nẵng, phụ thuộc tuyến đường ven biển và hầm Hải Vân hiện có."
],
"xd": [
70,
"Vinhomes bàn giao theo chuẩn các dự án trước; dự án này chưa bàn giao nên chưa kiểm chứng."
],
"chuky": [
55,
"Giá rao tăng khoảng 16,7% trong 12 tháng (giá đã tăng, mua đuổi giá). Hàng sơ cấp Vinhomes đang có lãi 0% 18–36 tháng hoặc chiết khấu trả sớm (khoảng 11%/năm); lưu ý gói 0% thường cộng thêm vào giá. Không mặc định giá giảm là đáy."
],
"noi": [
55,
"Chưa bàn giao: tiện ích mới có trên thiết kế (hồ bơi, công viên, thương mại), chưa kiểm chứng được chất lượng và chi phí sử dụng thực tế."
],
"rr": [
45,
"Báo cáo tác động môi trường dự án Làng Vân bị chuyên gia phản biện (RFA 11/2026); địa hình đồi núi ven biển, cần kiểm tra rủi ro sạt lở, bão."
],
"lapnay": [
30,
"Chưa bàn giao nên hiện chưa có người ở. Mua để ở phải chờ tới khi nhận nhà, và 1–2 năm đầu sau bàn giao khu thường còn vắng."
],
"cd": [
50,
"Chưa bàn giao nên chưa có cộng đồng để khảo sát. Cộng đồng hình thành dần sau bàn giao; giai đoạn đầu nhiều căn của nhà đầu tư, ít người ở thực."
],
"kd": [
35,
"Kinh doanh shophouse phụ thuộc cư dân thực: dự án chưa có cư dân. Kịch bản thường gặp: 2–3 năm đầu sau bàn giao mặt bằng khó cho thuê, phải giảm giá thuê hoặc để trống."
],
"_small": 0
},
"vcp": {
"vitri": [
85,
"Google Maps (08/12/2026): 5,7 km, khoảng 19 phút lái xe tới chợ Bến Thành. Có ga metro đang chạy sát dự án (+5). Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý căn hộ 19.000 đ/m² (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
70,
"Metro số 1 đã chạy, ga Tân Cảng sát dự án."
],
"xd": [
70,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định; dự án đã 10 năm, cần kiểm tra mức xuống cấp."
],
"chuky": [
58,
"Thị trường căn hộ thứ cấp TP.HCM gần như đi ngang so với cùng kỳ (CBRE Q3/2026). Khoảng 213 tin rao bán lại: có dư địa trả giá vừa phải. Không mặc định giá giảm là đáy."
],
"noi": [
85,
"Đại đô thị đang vận hành: công viên lớn, hồ, trường học, bệnh viện, trung tâm thương mại trong khu."
],
"thue": [
40,
"Lợi suất gộp 2PN khoảng 2,7–2,8%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 1,9–2%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
85,
"Bàn giao đợt đầu khoảng 10 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 10 năm vận hành, quy mô đại đô thị; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 0
},
"vgp": {
"vitri": [
50,
"Google Maps (08/12/2026): 24 km, khoảng 54 phút lái xe tới chợ Bến Thành. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
75,
"Khu ven trung tâm đã có dân cư; trường, bệnh viện, siêu thị trong bán kính vài km, một phần nằm trong đại đô thị."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
75,
"Phí quản lý Sapphire khoảng 8.000; The Beverly, Masteri 15.000–20.000 đ/m² (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
80,
"Vành đai 3 đoạn trên cao Tân Vạn – Long Thành đi qua dự án, dự kiến xong 2026."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
62,
"Thị trường căn hộ thứ cấp TP.HCM gần như đi ngang so với cùng kỳ (CBRE Q3/2026). Khoảng 787 tin rao bán lại: sức ép bán lớn, dễ trả giá. Không mặc định giá giảm là đáy."
],
"noi": [
85,
"Đại đô thị đang vận hành: công viên lớn, hồ, trường học, bệnh viện, trung tâm thương mại trong khu."
],
"thue": [
60,
"Lợi suất gộp 2PN khoảng 3,3–3,8%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 2,4–2,8%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
80,
"Bàn giao đợt đầu khoảng 6 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 6 năm vận hành, quy mô đại đô thị; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 0
},
"vgr": {
"vitri": [
95,
"Google Maps (08/12/2026): 3,1 km, khoảng 13 phút lái xe tới chợ Bến Thành. Có ga metro đang chạy sát dự án (+5). Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
55,
"Phí quản lý 21.000–23.100 đ/m² (các trang môi giới ghi khác nhau) (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
70,
"Ga metro Ba Son sát dự án đã chạy."
],
"xd": [
75,
"Vinhomes tự quản lý vận hành, chuẩn bàn giao ổn định."
],
"chuky": [
58,
"Thị trường căn hộ thứ cấp TP.HCM gần như đi ngang so với cùng kỳ (CBRE Q3/2026). Khoảng 94 tin rao bán lại: có dư địa trả giá vừa phải. Không mặc định giá giảm là đáy."
],
"noi": [
75,
"Dự án quy mô vừa, có hồ bơi, công viên, an ninh, thương mại chân đế; ít tiện ích lớn như bệnh viện, trường trong khu."
],
"thue": [
40,
"Lợi suất gộp 2PN (khoảng) khoảng 2–3%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 1,3–2,2%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
85,
"Bàn giao đợt đầu khoảng 8 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 8 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 1
},
"vgpd": {
"vitri": [
32,
"Google Maps (08/12/2026): 62,8 km, khoảng 2 giờ 8 phút lái xe tới chợ Bến Thành (đo tới bãi biển Cần Giờ). Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
45,
"Xa trung tâm, tiện ích ngoài dự án còn rất ít; trường, bệnh viện lớn cách xa."
],
"laptl": [
35,
"Dự án nghỉ dưỡng hoặc xa trung tâm, người mua chủ yếu đầu tư; ở thực sẽ hình thành chậm."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
45,
"Sản phẩm nghỉ dưỡng hoặc xa trung tâm của chủ đầu tư giữ giá kém: giá rao Vinhomes Dragon Bay giảm khoảng 44,9% trong 12 tháng."
],
"cpsh": [
70,
"Thấp tầng: phí quản lý tính theo m² đất (tham khảo Green Bay khoảng 12.000 đ/m² đất), chi phí lớn là tự bảo trì, sửa chữa nhà. Kiểm tra phí thực tế với ban quản lý."
],
"qh": [
45,
"Cầu Cần Giờ mới là kế hoạch (khởi công Q3/2026, xong giữa 2028); đường Rừng Sác mở rộng mới được chấp thuận 4/2026."
],
"xd": [
70,
"Vinhomes bàn giao theo chuẩn các dự án trước; dự án này chưa bàn giao nên chưa kiểm chứng."
],
"chuky": [
58,
"Giá rao tăng khoảng 14,6% trong 12 tháng (giá đã tăng, mua đuổi giá). Chính sách từ 19/11/2026: chiết khấu trả sớm 7,5%, lãi 0% 18–36 tháng (kèm khoản cộng thêm 3,5–19,5% vào giá), vay 70–80%. Không mặc định giá giảm là đáy."
],
"noi": [
55,
"Chưa bàn giao: tiện ích mới có trên thiết kế (hồ bơi, công viên, thương mại), chưa kiểm chứng được chất lượng và chi phí sử dụng thực tế."
],
"rr": [
40,
"Dự án lấn biển; báo cáo tác động môi trường bị chuyên gia phản biện về xói lở, sụt lún (RFA 11/2026). Kết nối phụ thuộc cầu Cần Giờ và đường Rừng Sác mở rộng, đều chưa xong."
],
"lapnay": [
30,
"Chưa bàn giao nên hiện chưa có người ở. Mua để ở phải chờ tới khi nhận nhà, và 1–2 năm đầu sau bàn giao khu thường còn vắng."
],
"cd": [
50,
"Chưa bàn giao nên chưa có cộng đồng để khảo sát. Cộng đồng hình thành dần sau bàn giao; giai đoạn đầu nhiều căn của nhà đầu tư, ít người ở thực."
],
"kd": [
35,
"Kinh doanh shophouse phụ thuộc cư dân thực: dự án chưa có cư dân. Kịch bản thường gặp: 2–3 năm đầu sau bàn giao mặt bằng khó cho thuê, phải giảm giá thuê hoặc để trống."
],
"_small": 0
},
"vgc": {
"vitri": [
32,
"Google Maps (08/12/2026): 51,6 km, khoảng 1 giờ 49 phút lái xe tới chợ Bến Thành (đo tới thị trấn Hậu Nghĩa). Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
45,
"Xa trung tâm, tiện ích ngoài dự án còn rất ít; trường, bệnh viện lớn cách xa."
],
"laptl": [
45,
"Chưa hình thành dân cư; lấp đầy phụ thuộc tốc độ xây và hạ tầng kết nối."
],
"cdt": [
85,
"Vinhomes: chủ đầu tư lớn nhất Việt Nam, đã bàn giao hàng chục khu đô thị."
],
"giugia": [
45,
"Sản phẩm nghỉ dưỡng hoặc xa trung tâm của chủ đầu tư giữ giá kém: giá rao Vinhomes Dragon Bay giảm khoảng 44,9% trong 12 tháng."
],
"cpsh": [
70,
"Thấp tầng: phí quản lý tính theo m² đất (tham khảo Green Bay khoảng 12.000 đ/m² đất), chi phí lớn là tự bảo trì, sửa chữa nhà. Kiểm tra phí thực tế với ban quản lý."
],
"qh": [
50,
"Xa trung tâm TP.HCM, phụ thuộc các tuyến kết nối Long An – TP.HCM chưa có mốc rõ."
],
"xd": [
70,
"Vinhomes bàn giao theo chuẩn các dự án trước; dự án này chưa bàn giao nên chưa kiểm chứng."
],
"chuky": [
60,
"Giá rao tăng khoảng 9% trong 12 tháng (giá đã tăng, mua đuổi giá). Hàng sơ cấp Vinhomes đang có lãi 0% 18–36 tháng hoặc chiết khấu trả sớm (khoảng 11%/năm); lưu ý gói 0% thường cộng thêm vào giá. Không mặc định giá giảm là đáy."
],
"noi": [
55,
"Chưa bàn giao: tiện ích mới có trên thiết kế (hồ bơi, công viên, thương mại), chưa kiểm chứng được chất lượng và chi phí sử dụng thực tế."
],
"rr": [
60,
"Đang xây dựng: chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường."
],
"lapnay": [
30,
"Chưa bàn giao nên hiện chưa có người ở. Mua để ở phải chờ tới khi nhận nhà, và 1–2 năm đầu sau bàn giao khu thường còn vắng."
],
"cd": [
50,
"Chưa bàn giao nên chưa có cộng đồng để khảo sát. Cộng đồng hình thành dần sau bàn giao; giai đoạn đầu nhiều căn của nhà đầu tư, ít người ở thực."
],
"kd": [
35,
"Kinh doanh shophouse phụ thuộc cư dân thực: dự án chưa có cư dân. Kịch bản thường gặp: 2–3 năm đầu sau bàn giao mặt bằng khó cho thuê, phải giảm giá thuê hoặc để trống."
],
"_small": 0
},
"mtd": {
"vitri": [
85,
"Google Maps (08/12/2026): 8 km, khoảng 22 phút lái xe tới chợ Bến Thành. Có ga metro đang chạy sát dự án (+5). Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Masterise Homes: thương hiệu Masteri, Lumière, nhiều dự án đã bàn giao đúng chuẩn."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý 18.000 đ/m² (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
70,
"Ga metro số 1 Thảo Điền sát dự án đã chạy."
],
"xd": [
80,
"Masterise bàn giao chuẩn cao, quản lý vận hành riêng; dự án đã 10 năm, cần kiểm tra mức xuống cấp."
],
"chuky": [
58,
"Thị trường căn hộ thứ cấp TP.HCM gần như đi ngang so với cùng kỳ (CBRE Q3/2026). Khoảng 98 tin rao bán lại: có dư địa trả giá vừa phải. Không mặc định giá giảm là đáy."
],
"noi": [
75,
"Dự án quy mô vừa, có hồ bơi, công viên, an ninh, thương mại chân đế; ít tiện ích lớn như bệnh viện, trường trong khu."
],
"thue": [
60,
"Lợi suất gộp 2PN khoảng 3,3–3,6%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 2,4–2,7%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
85,
"Bàn giao đợt đầu khoảng 10 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
80,
"Cộng đồng đã ổn định sau khoảng 10 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
75,
"Kinh doanh shophouse phụ thuộc cư dân thực: đã đông dân, mặt bằng có khách."
],
"_small": 1
},
"mcp": {
"vitri": [
50,
"Google Maps (08/12/2026): 24 km, khoảng 54 phút lái xe tới chợ Bến Thành (đo theo Vinhomes Grand Park). Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
75,
"Khu ven trung tâm đã có dân cư; trường, bệnh viện, siêu thị trong bán kính vài km, một phần nằm trong đại đô thị."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Masterise Homes: thương hiệu Masteri, Lumière, nhiều dự án đã bàn giao đúng chuẩn."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý 15.000–20.000 đ/m² (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
80,
"Hưởng metro số 1 và Vành đai 3."
],
"xd": [
85,
"Masterise bàn giao chuẩn cao, quản lý vận hành riêng."
],
"chuky": [
58,
"Thị trường căn hộ thứ cấp TP.HCM gần như đi ngang so với cùng kỳ (CBRE Q3/2026). Khoảng 72 tin rao bán lại: có dư địa trả giá vừa phải. Không mặc định giá giảm là đáy."
],
"noi": [
85,
"Đại đô thị đang vận hành: công viên lớn, hồ, trường học, bệnh viện, trung tâm thương mại trong khu."
],
"thue": [
40,
"Lợi suất gộp 2PN (khoảng) khoảng 2,5–3%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 1,8–2,2%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
70,
"Bàn giao đợt đầu khoảng 3 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
70,
"Cộng đồng đang hình thành sau khoảng 3 năm vận hành, quy mô đại đô thị; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
65,
"Kinh doanh shophouse phụ thuộc cư dân thực: dân cư đang tăng, nhiều mặt bằng còn trống."
],
"_small": 0
},
"lrs": {
"vitri": [
85,
"Google Maps (08/12/2026): 9 km, khoảng 24 phút lái xe tới chợ Bến Thành. Có ga metro đang chạy sát dự án (+5). Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Masterise Homes: thương hiệu Masteri, Lumière, nhiều dự án đã bàn giao đúng chuẩn."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý khoảng 18.000–22.000 đ/m², mức thường gặp ở dự án Masterise (trang môi giới), chưa có biểu phí riêng (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
70,
"Gần ga metro An Phú, Thảo Điền đã chạy."
],
"xd": [
85,
"Masterise bàn giao chuẩn cao, quản lý vận hành riêng."
],
"chuky": [
52,
"Thị trường căn hộ thứ cấp TP.HCM gần như đi ngang so với cùng kỳ (CBRE Q3/2026). Chỉ khoảng 46 tin rao bán lại: ít hàng, khó ép giá. Không mặc định giá giảm là đáy."
],
"noi": [
75,
"Dự án quy mô vừa, có hồ bơi, công viên, an ninh, thương mại chân đế; ít tiện ích lớn như bệnh viện, trường trong khu."
],
"thue": [
60,
"Lợi suất gộp 2PN khoảng 3,3–4,2%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 2,4–3,2%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
70,
"Bàn giao đợt đầu khoảng 3 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
70,
"Cộng đồng đang hình thành sau khoảng 3 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
65,
"Kinh doanh shophouse phụ thuộc cư dân thực: dân cư đang tăng, nhiều mặt bằng còn trống."
],
"_small": 1
},
"lbv": {
"vitri": [
50,
"Google Maps (08/12/2026): 24 km, khoảng 54 phút lái xe tới chợ Bến Thành (đo theo Vinhomes Grand Park). Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
75,
"Khu ven trung tâm đã có dân cư; trường, bệnh viện, siêu thị trong bán kính vài km, một phần nằm trong đại đô thị."
],
"laptl": [
85,
"Đã bàn giao nhiều năm, cư dân ở thực đông."
],
"cdt": [
85,
"Masterise Homes: thương hiệu Masteri, Lumière, nhiều dự án đã bàn giao đúng chuẩn."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý khoảng 15.000–20.000 đ/m², theo mức Masteri Centre Point cùng khu (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
80,
"Hưởng metro số 1 và Vành đai 3."
],
"xd": [
85,
"Masterise bàn giao chuẩn cao, quản lý vận hành riêng."
],
"chuky": [
52,
"Thị trường căn hộ thứ cấp TP.HCM gần như đi ngang so với cùng kỳ (CBRE Q3/2026). Chỉ khoảng 52 tin rao bán lại: ít hàng, khó ép giá. Không mặc định giá giảm là đáy."
],
"noi": [
85,
"Đại đô thị đang vận hành: công viên lớn, hồ, trường học, bệnh viện, trung tâm thương mại trong khu."
],
"thue": [
40,
"Lợi suất gộp 2PN (khoảng) khoảng 2,5–3%/năm; trừ thuế cho thuê 10%, trống 1 tháng/năm, phí và sửa chữa khoảng 0,3% giá trị: ròng khoảng 1,8–2,2%/năm, thấp hơn nhiều lãi vay 12–14%. Giá thuê là giá rao."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
55,
"Bàn giao đợt đầu khoảng 2 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
60,
"Cộng đồng đang hình thành sau khoảng 2 năm vận hành, quy mô đại đô thị; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
45,
"Kinh doanh shophouse phụ thuộc cư dân thực: cư dân còn mỏng, mặt bằng khó cho thuê."
],
"_small": 0
},
"tgc": {
"vitri": [
70,
"Google Maps (08/12/2026): 12,3 km, khoảng 28 phút lái xe tới chợ Bến Thành. Điểm = trung bình thang quãng đường và thang thời gian; giờ cao điểm thường lâu hơn."
],
"ngoai": [
85,
"Khu đô thị đã hình thành: trường, bệnh viện, chợ, siêu thị có sẵn quanh dự án."
],
"laptl": [
65,
"Đang bàn giao theo đợt, cư dân tăng dần nhưng chưa dày."
],
"cdt": [
85,
"Masterise Homes: thương hiệu Masteri, Lumière, nhiều dự án đã bàn giao đúng chuẩn."
],
"giugia": [
80,
"Căn hộ Vinhomes, Masterise ở đô thị lớn giữ giá tốt qua chu kỳ: giá rao Royal City, Symphony, Times City tăng bình quân 19–22%/năm trong 5 năm; Masteri Thảo Điền mở bán khoảng 35 tr/m² (2014), nay rao 50–85 tr/m²."
],
"cpsh": [
65,
"Phí quản lý khoảng 18.000–22.000 đ/m², mức thường gặp ở dự án Masterise (trang môi giới), chưa có biểu phí riêng (chưa VAT; nguồn: trang môi giới, chưa phải biểu phí chính thức). Thêm gửi xe, bảo trì, nội thất. Thang: ≤10.000 85, ≤15.000 75, ≤20.000 65, cao hơn 55."
],
"qh": [
75,
"Gần Thủ Thiêm, Vành đai 2, cao tốc Long Thành."
],
"xd": [
85,
"Masterise bàn giao chuẩn cao, quản lý vận hành riêng."
],
"chuky": [
70,
"Giá rao nhà phố giảm khoảng 8,6% trong 12 tháng (đang có lợi thế đàm phán). Lumière Midtown (11/2026): chiết khấu thanh toán tới 15%, hỗ trợ lãi 0% giai đoạn đầu. Không mặc định giá giảm là đáy."
],
"noi": [
70,
"Tiện ích đã vận hành một phần, phần còn lại đang xây theo quy hoạch."
],
"rr": [
65,
"Chưa thấy báo chí nêu rủi ro lớn về ngập, tranh chấp hay môi trường. Vẫn cần kiểm tra ngập cục bộ và tình trạng pháp lý từng căn."
],
"lapnay": [
55,
"Bàn giao đợt đầu khoảng 1 năm trước. Ước theo số năm vận hành, chưa khảo sát tại chỗ."
],
"cd": [
60,
"Cộng đồng đang hình thành sau khoảng 1 năm vận hành; ban quản lý của chủ đầu tư vận hành an ninh. Ước theo thời gian vận hành và tỷ lệ ở thực, chưa khảo sát tại chỗ."
],
"kd": [
45,
"Kinh doanh shophouse phụ thuộc cư dân thực: cư dân còn mỏng, mặt bằng khó cho thuê."
],
"_small": 0
}
};
const S={"vtl": [["Lao Động: khu biệt thự Nam An Khánh lại ngập sâu", "https://news.laodong.vn/xa-hoi/khu-nha-lien-ke-trieu-do-o-ha-noi-lai-ngap-sau-trong-nuoc-1587327.ldo"], ["Tiền Phong: Mua nhà triệu USD vẫn loay hoay chống ngập", "https://tienphong.vn/mua-nha-trieu-usd-van-loay-hoay-chong-ngap-post1877748.tpo"]], "vgpd": [["RFA (11/2026): Cần Giờ còn gì dưới bãi bồi", "https://rfa.org/vietnamese/trong-nuoc/2026/11/28/vin-can-gio-du-an-vinhomes-vingroup/"], ["Chính sách bán hàng Green Paradise từ 19/11/2026 (trang môi giới)", "https://vinhome.com.vn/news/chinh-sach-ban-hang-vinhomes-green-paradise-can-gio-thang-11-2026/"]], "vhvb": [["RFA (11/2026): ĐTM Vinhomes Làng Vân", "https://rfa.org/vietnamese/trong-nuoc/2026/11/09/vinhomes-lang-van-deo-hai-van-vingroup/"]], "vwc": [["VietnamFinance: Vinhomes Wonder City tăng tốc (cư dân từ 3/2026)", "https://vietnamfinance.vn/vinhomes-wonder-city-tang-toc-cung-cu-hich-ha-tang-va-ban-le-phia-tay-ha-noi-d145147.html"]], "vgp": [["VTC News (1/2026): Vành đai 3 và Vinhomes Grand Park, hơn 70.000 cư dân", "https://vtcnews.vn/duong-vanh-dai-3-tai-dinh-vi-vinhomes-grand-park-tren-ban-do-megacity-moi-ar1000199.html"]], "smc": [["Phí dịch vụ Vinhomes Smart City (trang môi giới)", "https://camnangvinhomes.com/tong-hop-cac-loai-phi-dich-vu-tai-vinhomes-smart-city-hang-thang.html"]], "mwf": [["Ocean City: phí quản lý Masteri Waterfront", "https://myoceancity.vn/help-center/masteri-waterfront-c1132.html"]], "vcp": [["Phí quản lý Vinhomes Central Park (trang môi giới)", "https://chothuevinhomescentralpark.com/phi-quan-ly-vinhomes-central-park/"]], "tch": [["Phí dịch vụ Times City (trang môi giới)", "https://vinhomesland.vn/phi-dich-vu-vinhomes-times-city/"]], "metro": [["Phí dịch vụ Vinhomes Metropolis (OneHousing)", "https://onehousing.vn/blog/phi-dich-vu-chung-cu-vinhomes-metropolis-la-bao-nhieu-n17t"]], "gbay": [["Phí dịch vụ Vinhomes Green Bay (An Việt Land)", "https://anvietland.vn/thong-tin-chi-tiet-ve-phi-dich-vu-tai-vinhomes-green-bay-me-tri/"]], "mtd": [["OneHousing: phí dịch vụ các dự án Masterise", "https://onehousing.vn/thong-tin-va-doi-song/tham-khao-phi-dich-vu-tai-cac-du-an-masterise-homes"], ["VnExpress (2014): mở bán Masteri Thảo Điền", "https://vnexpress.net/mo-ban-du-an-masteri-thao-dien-3098302.html"]], "vgr": [["Thư Viện Nhà Đất: phí quản lý chung cư Vinhomes TP.HCM", "https://thuviennhadat.vn/bat-dong-san/phi-quan-ly-chung-cu-vinhomes-tai-tphcm-2025-chi-tiet-nhat-17157.html"]], "mga": [["Phí dịch vụ chung cư Masterise tại Global Gate Cổ Loa (trang môi giới)", "https://vinhomescoloadonganh.com.vn/phi-dich-vu-chung-cu-masterise"]], "hlx": [["Chính sách bán hàng Hạ Long Xanh 11/2026 (trang môi giới)", "https://vinhomeshalongxanh.vn/chinh-sach-ban-hang-vinhomes-ha-long-xanh"]], "mpp": [["Cafeland: phân khu Masteri Park Place, The Global City (khoảng 1.728 căn, 4 tòa)", "https://cafeland.vn/du-an/phan-khu-masteri-park-place-the-global-city-tphcm-4713.html"]], "tgc": [["REB: giá và chính sách các phân khu The Global City (11/2026)", "https://reb.vn/gia-ban-chinh-sach-ban-hang-cac-phan-khu-tai-the-global-city-cua-masterise-homes/"]], "cxl": [["Chính sách lãi suất Masterise Homes 2026 (trang môi giới)", "https://masterisehomesland.vn/tin-tuc/chinh-sach-lai-suat-dac-quyen-masterise-homes-2026/"]]};
window.DXT_DATA.marketSrc=(window.DXT_DATA.marketSrc||[]).concat([["VnEconomy: dự án Vingroup trong cuộc đua ngược dòng (giá tăng 19–22%/năm)", "https://vneconomy.vn/du-an-cua-vingroup-trong-cuoc-dua-nguoc-dong.htm"], ["CafeF: giá thứ cấp Hà Nội giảm 8% so với cùng kỳ (CBRE Q3/2026)", "https://cafef.vn/thanh-khoan-chung-cu-lao-doc-gia-thu-cap-tai-ha-noi-quay-dau-giam-188261118114059863.chn"], ["Tiền Phong: giá căn hộ thứ cấp Hà Nội, TP.HCM về khoảng 60 triệu/m²", "https://tienphong.vn/gia-binh-quan-can-ho-thu-cap-ha-noi-tphcm-giam-ve-60-trieum2-post1898829.tpo"], ["VnExpress: Hà Nội áp trần giá dịch vụ chung cư 16.500 đ/m²", "https://vnexpress.net/ha-noi-tiep-tuc-ap-tran-gia-dich-vu-chung-cu-16-500-dong-mot-m2-4877080.html"]]);
for(const p of window.DXT_DATA.projects){ if(Q[p.id]) p.q15=Object.assign({},Q[p.id],p.q15||{}); if(S[p.id]) p.src=(p.src||[]).concat(S[p.id]); }
})();
