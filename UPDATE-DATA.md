# Quy trình cập nhật dữ liệu hằng ngày (dành cho Claude chạy tự động)

Chạy mỗi sáng lúc 9:00 giờ Việt Nam. Chỉ sửa file `data/projects.js`, không sửa `index.html`.

## 0. Batdongsan.com.vn (đã chạy thử 08/12/2026 với Ocean Park 2)

Mở bằng trình duyệt (trang chặn máy chủ tự động bằng Cloudflare). Mỗi dự án đọc 2 trang, cách nhau ít nhất 10 giây:

- Bán: `https://batdongsan.com.vn/ban-nha-biet-thu-lien-ke-<ten-du-an>` hoặc `ban-can-ho-chung-cu-<ten-du-an>`
- Cho thuê: thay `ban-` bằng `cho-thue-`
- Không biết slug: vào `/du-an-bat-dong-san`, gõ tên dự án vào ô "Tìm kiếm dự án".

Lấy ở cuối trang: khoảng giá tr/m², số tin, giá theo 2PN/3PN, "% giá bán đã giảm/tăng trong 1 năm". Lấy ở danh sách: đơn giá từng tin (tr/m²), chia theo loại căn, bỏ tin cao nhất, thấp nhất và tin của dự án khác.

Theo điều khoản của batdongsan (mục 2), không chép nội dung tin, ảnh, số điện thoại. Chỉ ghi con số tổng hợp, ghi "giá rao" và dẫn link trang. Gặp CAPTCHA hoặc trang chặn thì dừng, không vượt.

## 1. Thu thập

Với từng dự án trong `projects`, tìm thông tin **mới trong 7 ngày gần nhất**:

| Tiêu chí | Tìm gì | Kênh ưu tiên |
|---|---|---|
| gia | Giá rao bán sơ cấp và thứ cấp theo loại sản phẩm (tr/m², tỷ/căn), % thay đổi 12 tháng, chính sách chiết khấu, hỗ trợ lãi | batdongsan.com.vn (giá rao, lịch sử giá), nhatot.com (Chợ Tốt Nhà), bảng giá chủ đầu tư do đội sale nhập từ SalePro |
| khan | Số căn mở bán mới, quỹ hàng còn lại, số tin rao bán lại, dự án cạnh tranh mới ra hàng | Báo cáo quý CBRE, Savills, Cushman & Wakefield, DKRA, JLL; batdongsan (số tin bán); báo chí (CafeF, VnExpress) |
| tk | Giá thuê, tỷ lệ tin cho thuê/tin bán, tin "cắt lỗ", tỷ lệ cư dân | batdongsan.com.vn và nhatot.com (cho thuê), báo chí |
| tang | Tiến độ hạ tầng (cầu, đường, metro) có mốc ngày cụ thể | Cổng thông tin UBND tỉnh/TP, Sở Xây dựng, báo chí chính thống (VnExpress, Tiền Phong, Báo Chính phủ) |
| phap | Đủ điều kiện bán nhà hình thành trong tương lai, quy hoạch, tiến độ bàn giao | Thông báo của Sở Xây dựng, cổng quy hoạch của tỉnh/TP, báo chí |
| dong | Lãi vay mua nhà thả nổi, lợi suất cho thuê | Biểu lãi suất trên website ngân hàng (Vietcombank, BIDV, Techcombank, VPBank), báo cáo CTCK (VNDirect, SSI), CafeF |

Cập nhật luôn mảng `MKT` (mặt bằng thị trường) khi CBRE, Savills hoặc Cushman & Wakefield ra báo cáo mới.

**Cách đọc giá rao:** lấy ít nhất 5 tin cùng loại sản phẩm, bỏ tin cao nhất và thấp nhất, ghi khoảng giá còn lại. Luôn ghi là "giá rao". Không dùng tin không có diện tích hoặc không có giá.

Nếu một trang chặn truy cập thì dùng kết quả tìm kiếm và báo chí, không cố vượt qua chặn.

## 2. Chấm lại điểm

- Chỉ đổi điểm khi có số liệu mới có nguồn. Không có gì mới thì giữ nguyên.
- Mỗi lần đổi một tiêu chí: sửa luôn câu lý do và các chỉ số `[tên, giá trị]` cho khớp, thêm link vào `src` nếu là nguồn mới.
- Giữ nguyên các nguyên tắc: không cam kết tăng giá hay lợi suất, không tạo khan hiếm giả, không đưa dữ liệu nội bộ (quỹ hàng HSG) vào.
- Sửa `updated` thành ngày hôm nay (định dạng `YYYY-MM-DD`).
- Nếu tổng điểm đổi ngưỡng kết luận (75 / 65 / 50), sửa luôn `big`, `text`, `fit` cho khớp.

Điểm tổng (từ 08/12/2026, "cách 2") = trung bình cộng các tiêu chí đã có điểm trong phiếu 15 tiêu chí theo mục đích khách chọn (chưa chọn thì phiếu Đầu tư), trọng số bằng nhau. Tiêu chí chưa có căn cứ bỏ ra khỏi phép chia, không chấm 0. Kiểm tra nhanh trong console: `scoresOf(p)`.

## 3. Đăng hay chờ duyệt

So với bản trước, tính điểm tổng mới của từng dự án:

- **Tự đăng** (commit thẳng vào nhánh `main`) khi mọi dự án đổi **không quá 5 điểm tổng** và **không đổi kết luận**.
- **Chờ anh Tâm duyệt** (mở Pull Request, không commit vào `main`) khi có dự án đổi trên 5 điểm, đổi kết luận, hoặc thêm hay bớt dự án. Tiêu đề PR: `Cần duyệt: <dự án> <điểm cũ> → <điểm mới>`. Nội dung PR liệt kê từng thay đổi kèm nguồn.

Nội dung commit hoặc PR luôn có bảng: dự án, điểm cũ, điểm mới, tiêu chí đổi, lý do, link nguồn.

## Phiếu 15 tiêu chí (bộ tiêu chí Nguyễn Tâm)

Trang tự hiện phiếu 15 tiêu chí theo mục đích (Ở / Đầu tư / Tích lũy) và loại hình (cao tầng / thấp tầng). 7 tiêu chí lấy điểm từ `s` (pháp lý, giá vốn, thanh khoản, tăng giá, khan hiếm dự án, dòng căn, dòng tiền). `khancan` và `vtcan` tính ngay trên trang (xem `KHAN`, `VT_DIR`, `VT_FLOOR`, `VT_LOT` trong `index.html`); `chuky` để trống cho tới khi anh Tâm chốt cách chấm. Các tiêu chí còn lại lấy từ `data/projects-q15.js`. Khi có số liệu thật (khảo sát, hồ sơ), thêm vào dự án khóa `q15`, ví dụ `q15:{vitri:[78,"Lý do + nguồn"], cd:[70,"..."]}`. Khóa hợp lệ xem `QC` trong `index.html`. Không tự chấm khi chưa có căn cứ; không chấm 0 thay cho thiếu dữ liệu.

### Thang tự chấm tiêu chí bổ sung (file `data/projects-q15.js`)

- `vitri`: đo bằng Google Maps (ô tô) tới trung tâm (Hồ Gươm, chợ Bến Thành, trung tâm tỉnh). Điểm = trung bình thang quãng đường (≤5 km 90, ≤10 80, ≤15 70, ≤20 60, ≤30 50, xa hơn 35) và thang thời gian (≤15 phút 90, ≤25 80, ≤35 70, ≤45 60, ≤60 50, ≤90 40, lâu hơn 30). Ga metro đang chạy sát dự án +5; dự án trên đảo −10.
- `cdt`: Vinhomes 85, Masterise 85.
- `chuky` = trung bình 2 phần. (A) Giá rao 12 tháng của dự án; nếu không có thì lấy thị trường (căn hộ thứ cấp Hà Nội −8%, TP.HCM đi ngang, CBRE Q3/2026): giảm ≥30% 55 (giảm quá sâu, chưa rõ đáy), giảm 10–30% 75, giảm 3–10% 65, ±3% 55, tăng 3–10% 50, tăng ≥10% 40. (B) Chính sách bán / sức ép bán: sơ cấp chiết khấu ≥7% hoặc lãi 0% 75, chính sách chung Vinhomes 70; thứ cấp ≥500 tin rao 70, 60–499 tin 60, dưới 60 tin 50. Chưa mở bán thì để trống. Không mặc định giá giảm là đáy.
- `vtcan` (trên trang): trung bình các mục khách chọn: hướng, tầng (thấp tầng: vị trí lô), view (mặt nước 90, công viên 85, thành phố 80, đường lớn 60, nội khu kín 55, gần trạm điện/rác/công trường 40).
- **Chấm theo dòng căn** (file `data/projects-units.js`, sinh bằng `tools/gen_units.py`): mỗi dự án có giá rao bán (tỷ/căn) hoặc đơn giá đất, giá thuê rao, đánh giá dòng (ok/warn/bad) theo từng dòng: Studio, 1PN, 2PN, 3PN, Liền kề, Shophouse, Song lập, Tứ lập, Đơn lập. Các tiêu chí đổi theo dòng khách chọn:
  - `cong`: dòng nên mua 80, cân nhắc 55, không ưu tiên 35.
  - `tk`: điểm thanh khoản dự án cộng/trừ theo tổng tiền (cao tầng ≤3 tỷ +5, ≤5 +3, ≤8 0, ≤12 −5, cao hơn −10; thấp tầng ≤10 tỷ +5, ≤20 0, ≤40 −8, cao hơn −15), dòng không ưu tiên −5.
  - `thue`: lợi suất ròng từ giá thuê / giá bán của đúng dòng (cùng thang như trên).
  - `von`: tiền lãi theo mức vay khách khai (13%/năm, thử 16%), so với tiền thuê; vượt ngân sách −10.
  - Thấp tầng chỉ có đơn giá đất thì ước tổng giá theo diện tích phổ biến (liền kề 80 m², shophouse 90, tứ lập 130, song lập 170, đơn lập 300), ghi "khoảng".
  - Dòng chưa có số liệu thì ghi rõ và chấm chung cả dự án, không lấy số dự án khác.
- Số liệu chưa xác thực 100% thì viết "khoảng" (trang tự đổi ký hiệu "~" thành "khoảng").
- `cpsh` (cao tầng, phí quản lý chưa VAT/m²): ≤10.000 đ 85, ≤15.000 75, ≤20.000 65, cao hơn 55; thấp tầng 70. Phí chưa có nguồn thì ghi "ước tính".
- `qh`: chấm riêng dựa trên cùng căn cứ hạ tầng với `tang` (văn bản phê duyệt, vốn, mốc hoàn thành).
- `giugia`: suy từ các dự án trước của chủ đầu tư: căn hộ đô thị lớn 80 (khu mới chưa có dân 70); thấp tầng HN đã hình thành 80; thấp tầng ven đô mới 55; tỉnh 65; nghỉ dưỡng, xa trung tâm 45.
- `lapnay` (số năm từ lần bàn giao đầu): ≥8 85, ≥5 80, ≥3 70, ≥1 55, dưới 1 năm 40; người mua chủ yếu đầu tư −15. Chưa bàn giao thì để trống.
- `cd`: ≥5 năm 80, ≥3 70, ≥1 60, dưới 1 năm 50; chủ yếu đầu tư −10. Chưa bàn giao thì để trống.
- `xd`: Masterise 85, Vinhomes 75; dự án ≥10 năm −5; chưa bàn giao 80 / 70.
- `kd` (thấp tầng đầu tư): đã đông dân 75, 3–4 năm 65, mới hoặc chủ yếu đầu tư 45.
- Sinh lại file: script `tools/gen_q15.py` (chạy: `python tools/gen_q15.py data/projects-q15.js`) (bảng số liệu từng dự án nằm đầu script); sửa tay trực tiếp file JS cũng được.
- `ngoai`: khu đã hình thành 85, ven trung tâm có dân 75, khu mới 55, xa trung tâm 45.
- `noi`: đại đô thị đang vận hành 85, dự án vừa 75, vận hành một phần 70. Chưa vận hành thì để trống.
- `laptl`: bàn giao nhiều năm 85; đang bàn giao 50–75 tùy mức đông dân; chưa hình thành 35–45.
- `thue`: lợi suất ròng = gộp × 0,825 − 0,3% (thuế 10%, trống 1 tháng, phí sửa chữa). ≥4% 85, ≥3% 70, ≥2,5% 60, ≥2% 50, ≥1,5% 40, ≥1% 30, thấp hơn 20. Không có giá thuê thì để trống.
- `rr`: mặc định 65 (60 nếu đang xây); trừ khi báo chí nêu ngập, môi trường, tranh chấp. Không trừ lặp tiến độ hay giá (đã tính ở pháp lý, giá vốn).

## Định dạng cần giữ

- Ghi rõ loại sản phẩm (Studio, 1PN, 2PN, 3PN, liền kề, shophouse, song lập, đơn lập...) trong tên chỉ số, `buy`, `risk`. Trang dựa vào các từ này để chỉ hiện phần đúng loại khách chọn.
- `comp` (dự án xung quanh): `[tên, loại hình, mức giá, vị trí so với dự án đang xem, vì sao, khu vực]`. Vị trí là `"cao"` (đắt hơn), `"ngang"`, `"thap"` (rẻ hơn) hoặc `"tk"` (chỉ tham khảo, khác đơn vị giá). Mỗi dự án nên có ít nhất 1 dự án đắt hơn, 1 ngang giá, 1 rẻ hơn, cùng loại hình, cùng khu vực. Câu "vì sao" viết cho người không làm BĐS cũng hiểu.
- `big` viết theo hướng hành động: nói rõ nên mua căn nào, trong điều kiện nào. Không đổi điểm để kết luận đẹp hơn.

## 4. Kiểm tra trước khi đăng

- File vẫn là JavaScript hợp lệ: `window.DXT_DATA = {...};`, không thiếu dấu phẩy, ngoặc.
- Mỗi dự án đủ 7 khóa trong `s`: gia, khan, tk, tang, sp, phap, dong.
- Điểm là số nguyên 0–100.

## Cập nhật 09/12/2026: chủ đầu tư, hạ tầng, giá theo dòng, view

Dữ liệu ở `data/projects-deep.js`. Sửa trong `tools/gen_deep.py` rồi chạy: `python tools/gen_deep.py data/projects-deep.js`.

- **Uy tín chủ đầu tư (cdt)**: chấm theo 5 nhóm, tổng 100 điểm: tài chính 25, lịch sử bàn giao 25, cấp sổ hồng 15, tranh chấp và khiếu nại 15, minh bạch và tầm nhìn 20.
  - Mỗi chủ đầu tư có hồ sơ: vị thế, thành tựu, tiến độ các dự án trước, sổ hồng, điểm cần lưu ý, tầm nhìn.
  - Từng dự án được cộng hoặc trừ riêng trong `ADJ`, ví dụ dự án chưa bàn giao, bị phản biện môi trường, cấp sổ chậm.
- **Tiềm năng tăng giá (tang)**: trung bình của điểm thị trường cũ và điểm hạ tầng. Cách tính điểm hạ tầng:
  - Nền 45 điểm.
  - Công trình đang xây, mốc xong đến 2027: +10 nếu cách dưới 5 km, +6 nếu cách dưới 15 km, +3 nếu xa hơn.
  - Công trình đang xây, mốc xong sau 2027: +6, +4, +2 theo cùng các mức khoảng cách.
  - Công trình quy hoạch hoặc đề xuất: +2 nếu gần, +1 nếu xa.
  - Công trình đã đưa vào dùng: +1 nếu cách dưới 5 km (coi như đã vào giá).
  - Khu công nghiệp, khu công nghệ cao, đại học, sân bay, cảng, trung tâm triển lãm đang hoạt động trong 15 km: +3 mỗi nơi, tối đa +6.
  - Trần 92 điểm.
  - Danh sách hạ tầng nằm trong `INFRA`, cũng hiện ở mục "Quy hoạch và hạ tầng tương lai".
- **Giá vốn (gia) theo dòng khách chọn**:
  - So với cùng dòng ở các dự án cùng cụm (`CL`). Cụm có dưới 2 dự án để so thì mở rộng ra cùng thành phố.
  - Căn hộ so theo tổng tiền; thấp tầng có đơn giá đất thì so theo triệu/m² đất.
  - Thang điểm theo tỷ lệ giá dự án / giá giữa của nhóm so sánh: ≤0,75 được 85; ≤0,9 được 75; ≤1 được 68; ≤1,1 được 60; ≤1,25 được 50; ≤1,5 được 42; cao hơn được 35.
  - Điểm cuối = trung bình với điểm mặt bằng giá chung của dự án.
- **Dự án không có số liệu dòng khách chọn**:
  - Nếu dự án có phân khu chứa dòng đó (`mix`) thì lấy số liệu phân khu, ví dụ Ocean Park 2 lấy Masteri Grand Coast, Lumière SpringBay.
  - Nếu không, ước theo giá giữa cùng dòng ở các dự án cùng cụm, ghi "khoảng".
  - Nhận định chung của dự án tự bỏ các câu nói về loại căn khác.
- **Cho thuê ròng khi thiếu giá thuê**: thử lần lượt các cách sau, ghi rõ nguồn và độ tin cậy.
  1. Ước theo lợi suất cùng dòng ở dự án cùng cụm, rồi cùng thành phố, rồi vùng khác.
  2. Thấp tầng không có số liệu cùng dòng: dùng lợi suất thấp tầng có giá thuê, giảm 20%.
  3. Không có giá dòng này: dùng lợi suất các dòng khác của chính dự án.
- **Vị trí căn (vtcan)**:
  - Mỗi dự án có danh sách view riêng (`VIEWS`), lấy theo mặt bằng và ảnh chủ đầu tư công bố. Căn cụ thể vẫn phải xem tại chỗ.
  - Khách chưa chọn căn thì chấm tạm theo căn trung bình: hướng trung bình, tầng 6–25 hoặc lô nội khu thường, view trung vị của dự án.
- **Dự án chưa bàn giao**: chấm theo kịch bản thay vì để trống.
  - Lấp đầy hiện tại: 30.
  - Cộng đồng: 50, hoặc 60 nếu nằm trong đại đô thị đã có cư dân.
  - Tiện ích nội khu: 55 (mới có trên thiết kế).
  - Khai thác shophouse: 35.
- **Khách chọn loại căn dự án không bán**: các mục theo dòng hiện "Không có dòng này" thay vì "Chưa chấm".
- **Lựa chọn thay thế**:
  - Mốc tiền lấy theo thứ tự: giá dòng ở dự án, rồi giá giữa của dòng ở cùng cụm, rồi ngân sách khách chọn.
  - Ưu tiên dự án cùng cụm, sau đó tới dự án cùng thành phố gần tầm tiền nhất.

## Cập nhật 14/12/2026: hồ sơ riêng từng dự án (bắt đầu với Lumière Hanoi Seasons Garden)

- **File hồ sơ**: `data/profile-cxl.js` (`window.DXT_PROFILE.cxl`). Dự án có hồ sơ riêng thì trang dùng hồ sơ, không dùng cách chấm chung. Các dự án khác chưa đổi.
- **Luồng chọn**: chọn dự án trước. Dự án có hồ sơ chỉ hỏi đúng loại sản phẩm dự án có (HSG: chỉ căn hộ, không hỏi thấp tầng), rồi chọn tòa, rồi chọn loại căn của tòa đó, kèm diện tích.
  - L1: Studio, 1BR, 1BR+, 2BR, 2BR+, 3BR+, Duplex / Penthouse (tầng trên cùng, rất ít căn).
  - L2: 1BR, 1BR+, 2BR, 2BR+, 3BR+ (không có studio).
  - Số căn mỗi sàn điển hình theo mặt bằng tầng CĐT: L1 23 căn, L2 26 căn.
  - Tòa khách chọn ghi vào cột Loại SP trên Sheet, dạng "Cao tầng (chung cư) – tòa L2".
- **Ký hiệu**: 1BR = 1 ngủ (1PN), 1BR+ = 1 ngủ + 1 đa năng (1PN+1). Form chung cũng đổi sang BR.
- **Phiếu Ở**: bỏ tiêu chí đầu tư (dòng tiền và chịu lãi), thêm uy tín chủ đầu tư. Khả năng trả nợ vẫn hiện ở dòng "Tài chính".
- **Pháp lý**: khách chọn tình trạng căn.
  - Đã ký HĐMB: 90.
  - Mới đặt cọc / ký quỹ: 65, kèm lời nhắc "cân nhắc, kiểm tra thêm năng lực CĐT".
  - Chưa mua: 82.
- **Chủ đầu tư**: Masterise 92 theo bộ tiêu chí của Nguyễn Tâm.
- **Vị trí căn**: chọn mặt căn (hướng + view theo từng mặt tòa trên mặt bằng CĐT) và tầng.
  - Mặt đường Nguyễn Trãi quay về Tây Bắc.
  - Sân trong L1 quay về Đông Nam.
- **Khi đã bàn giao**: sửa `lapnay`, `cd` trong hồ sơ theo nhóm cư dân thực tế.
- **Cần xác nhận với CĐT và cập nhật hồ sơ khi có**:
  - HĐMB đã ký đại trà chưa;
  - tổng thầu (Coteccons theo trang dự án);
  - chính sách vay, ân hạn hiện hành;
  - số lượng, diện tích Duplex / Penthouse.
### 14/12/2026 (bổ sung): HSG chấm theo thời điểm bàn giao
- Pháp lý: Nguyễn Tâm tự chấm (86) theo hồ sơ dự án, bỏ ô "tình trạng căn" cho khách chọn. Chủ đầu tư pháp nhân CTCP Minh An (0110716251) theo trang chính thức Masterise.
- Tiềm năng tăng giá: mục `tang` trong hồ sơ (86): giãn dân trong Vành đai 3 (QĐ 2512/QĐ-UBND), hạ tầng hoàn thiện khi bàn giao, hiếm dự án hạng sang mới. Ghi kịch bản tích cực / cơ sở / bất lợi, không cam kết mức tăng.
- Vị trí căn: thêm căn góc hai mặt view (88–92), tầng 26–37 là 92, tầng 38+ là 95, tầng thấp ghi "lợi về giá".
- Câu 4 đổi thành "Số tiền bạn đang có (vốn tự có)". Dự án có hồ sơ riêng tính dòng tiền theo chính sách CĐT trong `fin` (vay 70%, ân hạn tới bàn giao, trả góp 25 năm ở 8 / 10 / 13%).
- Giá thuê: mục `rent` trong hồ sơ, so căn cùng phân khúc trong bán kính khoảng 5 km (Royal City, D'Capitale, The Matrix One).
- Rủi ro (76): đánh giá tại lúc nhận nhà; vẫn giữ điểm cần kiểm tra ngập đoạn Nguyễn Trãi.
- Lựa chọn thay thế: dự án Masterise khác cùng thành phố, cùng dòng, rẻ hơn.
- Dự án chưa bàn giao (hồ sơ riêng có `handed: false`, hoặc lý do lapnay trong projects-q15.js bắt đầu bằng "Chưa bàn giao") không chấm "Tỷ lệ lấp đầy hiện tại"; form Ở còn 14 tiêu chí.
- Chi phí sở hữu HSG (`cpsh`, 82): chấm theo góc nhìn khách Lumière, trọng tâm chỗ đỗ ô tô (3 hầm liên thông khoảng 227.539 m², Báo Đầu Tư 29/05/2026); số chỗ ô tô / căn chưa công bố.
- Rủi ro HSG: phần chung trong `rr` (80); phần lãi suất `rrRate` chỉ hiện khi khách vay, hoặc trả thẳng nhưng tiền ít hơn giá căn (khi đó 76 và đưa phương án vay thêm). Trả thẳng đủ tiền: dòng tiền 85, không nói tới lãi.
- HSG: tiện ích nội khu 86 và xây dựng, vận hành 84 (theo công bố CĐT: clubhouse khoảng 4.500 m² do Masterise Hospitality & Entertainment vận hành, bể bơi khoảng 4.000 m², Coteccons, hồ sơ bàn giao các dự án Masterise trước). Nhận định chung trong data/projects.js viết lại theo góc nhìn lúc bàn giao.
- Mục rủi ro trong hồ sơ có thể là {loan, cash}: trang tự chọn câu theo cách thanh toán của khách. Việc cần làm của dự án chưa bàn giao hỏi CĐT về chỗ đỗ ô tô thay vì ban quản lý.

### 15/12/2026: rà soát theo góc nhìn người mua có kinh nghiệm
- Trọng số theo mục đích (`WT` trong index.html): đầu tư tăng giá (pháp lý ×2, tăng giá ×2, CĐT, giá vốn, thanh khoản ×1,5, cho thuê ròng ×0,5); mua cho thuê; mua để ở; tích lũy. Điểm tổng là trung bình có trọng số.
- Bỏ trùng: số căn cùng loại mỗi sàn chỉ tính ở "khan hiếm dòng căn" (không trừ thêm ở công năng, thanh khoản).
- Câu 4 chia nhỏ: dưới 1 tỷ, 1–2, 2–3, 3–5, 5–7, 7–10, 10–15, 15–30, trên 30 tỷ (mức cũ vẫn đọc được).
- HSG: chính sách bán hàng theo Báo Hà Tĩnh 01/06/2026 (10% + 10% + 5% HĐMB, sau đó khoảng 5% mỗi quý; vay tới 70%, hỗ trợ lãi 0% tới bàn giao; miễn phí quản lý 24 tháng) trong `pay`; bảng phương án thanh toán trong báo cáo. Giá thuê theo triệu/m² (`rentM`). Ví dụ tăng giá Hà Nội: Vinhomes Metropolis khoảng 70 tr/m² (2016) → rao khoảng 170–235 tr/m² (2026). Pháp lý thêm thời hạn sở hữu, sổ hồng, phí chuyển nhượng (chưa công bố, cần hỏi CĐT).
- Lựa chọn thay thế: ghi khoảng cách về trung tâm; dự án đã bàn giao ghi vốn tự có theo vay ngân hàng 50–70%; HSG có thêm nhóm "cùng khu vực nội đô, rẻ hơn".
- Báo cáo: khung "Tóm tắt nhanh", câu dài thu vào "Đọc thêm", câu chữ đổi 1PN → 1BR; phiếu xem trước ghi rõ là điểm tạm.

## 15/12/2026 (bổ sung) – rà mâu thuẫn giữa các lựa chọn
- Thử tự động 864 tổ hợp HSG (3 dòng căn × 4 mục đích × 2 thời gian giữ × 9 mức vốn × 4 mức vay).
- Tỷ lệ vay tính theo mức khách chọn (dưới 30% → 30%, 30–50% → 50%, trên 50% → 70%, không quá mức CĐT hỗ trợ). Trước đây luôn tính 70%.
- Trả thẳng mà thiếu tiền: phiếu Ở (không có mục dòng tiền) giờ vẫn hiện phương án vay thêm hoặc căn rẻ hơn ở phần nhận định.
- Cổng "Tài chính" của dự án có hồ sơ riêng tính theo vốn thật của khách thay vì chỉ theo mức vay.
- Bỏ câu "trả lãi ít nhất 2 năm" với dự án đang ân hạn lãi tới bàn giao.
- Dự án chưa bàn giao + giữ dưới 1 năm / 1–3 năm: nói rõ chưa ở, chưa cho thuê được, muốn bán phải chuyển nhượng HĐMB.
- Cảnh báo khi chọn "Tích lũy dài hạn" mà giữ dưới 1 năm.
- Rủi ro HSG không còn trỏ tới "mục dòng tiền" (phiếu Ở không có mục này).
- Câu mục đích "mua cho thuê" của HSG viết lại theo dòng căn dễ cho thuê.
- Thêm trường handover: "quý II/2029" vào profile-cxl.js.- Kết luận đầu báo cáo theo tài chính khách (điểm không đổi): thiếu vốn tự có ngay cả khi vay tối đa → "Dự án tốt, nhưng chưa vừa tài chính của bạn" + gợi ý căn rẻ hơn / dự án thay thế; trả thẳng nhưng thiếu tiền (vay thêm thì đủ) → giữ kết luận, thêm câu lưu ý cần vay thêm. Hai trường hợp này hiện màu cam.- Câu trọng số viết bằng lời thường ("tính gấp đôi", "tính gấp rưỡi", "chỉ tính một nửa"...) thay cho ký hiệu ×2, ×1,5, kèm ví dụ.
- HSG thời hạn sở hữu: lâu dài (căn hộ để ở trong dự án nhà ở thương mại; đất ở sử dụng ổn định lâu dài theo Luật Đất đai 2024 Điều 171, Nghị định 102/2024). Chưa thấy văn bản riêng của dự án nêu thời hạn; khi ký HĐMB đối chiếu mục thời hạn.
- Ô "Tài chính" của mọi dự án tính theo vốn khách: thiếu tiền trả thẳng / thiếu vốn tự có kể cả khi vay 70% không còn ghi "Đạt". Lời kết luận đổi 1PN → 1BR.
- Thử lại: 864 tổ hợp HSG + 42 dự án × 4 tình huống, không lỗi.- Khách thiếu nhiều tiền (số tiền có, theo cách trả đã chọn, chưa tới 70% giá căn rẻ nhất của dòng đang xem) ở dự án Masterise: mục thay thế đổi thành "Lựa chọn vừa với số tiền của bạn", liệt kê tới 5 dự án Masterise khác (ưu tiên cùng thành phố) có dòng căn vừa tiền khi vay tối đa 70%, kèm vốn tự có cần, khoảng cách về trung tâm, điểm dòng căn rẻ nhất.
## 15/12/2026 – giao diện dễ đọc (theo góp ý người dùng thử)
- A. Đầu báo cáo là thẻ kết luận: vòng điểm, câu kết luận ngắn, nhãn trạng thái (pháp lý, tài chính, số rủi ro – bấm để mở tab Việc cần làm), các ô số: giá dòng căn, nhận nhà / tình trạng, khoảng cách về trung tâm, giá thuê.
- B. 15 tiêu chí thu thành dòng có biểu tượng, thanh điểm, điểm; bấm mới mở lý do và con số; nút "Mở tất cả / Thu gọn". Cách tính điểm (trọng số) chuyển vào mục thu gọn "Cách tính điểm". Tiêu chí chất lượng vị trí căn luôn mở để chọn mặt căn, tầng.
- C. Báo cáo chia 4 tab: Tổng quan, Tiền và thanh toán, Lựa chọn khác, Việc cần làm. Trên điện thoại tab xếp 2×2; bảng lựa chọn khác thành dạng thẻ.
- D. Tab Tiền: ô số (vốn tự có, khoản vay, trả góp mỗi tháng, thu nhập nên có; trả thẳng thì tổng tiền, cách trả, tiền lãi 0 đ); lịch đóng tiền dạng thanh tiến độ và các mốc; phần diễn giải dài để trong mục thu gọn. Rủi ro và việc cần làm thành danh sách có biểu tượng. Tóm tắt nhanh: 3 điểm mạnh dạng nhãn xanh.
- Nguồn số liệu thu gọn, bấm để xem. Trang báo cáo HSG ngắn lại khoảng một nửa (khoảng 10.500 px còn khoảng 5.400 px trên máy tính).
- Thử lại: 864 tổ hợp HSG + 42 dự án × 4 tình huống (bấm cả 4 tab, nút Mở tất cả), không lỗi; kiểm tra trên điện thoại 375 px và chế độ tối.
## 15/12/2026 (chiều) – gọn chiều dọc, lịch đóng tiền, tình trạng bàn giao
- Sửa lỗi bố cục: khi mở một tiêu chí, phần chi tiết bị dồn sang nửa phải (trùng tên lớp CSS `.crit` cũ). Nay ô số liệu (khung vàng) nằm bên trái, xếp 2 cột; lý do và "Đọc thêm" bên phải. Trên điện thoại xếp lần lượt. Rút gọn 2 ô dài của HSG (thời hạn sở hữu, sổ hồng).
- Lịch đóng tiền: khi vay (hoặc thiếu tiền, phương án vay thêm), mỗi đợt ghi rõ "Bạn đóng" hay "Ngân hàng giải ngân" và số tiền; thanh tiến độ 2 màu. Vốn tự có đóng trước, ngân hàng giải ngân phần sau. Bỏ câu "vay tới 70%, lãi 0%" bị lặp.
- Đã rà: trả góp 8,8 tỷ lãi 10%/25 năm khoảng 80 tr/tháng; vốn tự có / khoản vay theo mức vay đã chọn; trả thẳng không còn chữ vay, lãi.
- Lựa chọn thay thế: mỗi dự án ghi tình trạng bàn giao (✅ đã bàn giao, 🔄 đang bàn giao theo đợt, 🏗️ chưa bàn giao + thời điểm dự kiến). Bảng `HO` trong index.html, tra cứu 15/12/2026; mốc chưa thống nhất ghi "cần xác nhận".
- Sửa chữ tiêu chí lấp đầy của Masteri Grand Coast, Lumière SpringBay: "Mới bàn giao một phần" thành "Chưa bàn giao (khu Ocean Park 2 đã có cư dân về ở theo đợt)"; giữ nguyên điểm.
- Phát hiện (chưa sửa): Masteri Park Place (mpp) đang ghi ở Ocean Park 1, Gia Lâm, Hà Nội; thực tế dự án nằm trong The Global City, TP.HCM.
- Thử lại: 864 tổ hợp HSG (thêm kiểm tra lịch đóng tiền cộng đủ 100%, phần ngân hàng đúng mức vay) + 42 dự án × 4 tình huống, không lỗi.
## 15/12/2026 – sửa Masteri Park Place (mpp)
- Dữ liệu cũ đặt nhầm dự án ở Vinhomes Ocean Park 1, Gia Lâm, Hà Nội. Thực tế là phân khu căn hộ của Masterise trong The Global City (Đỗ Xuân Hợp, Thủ Đức, TP.HCM), khoảng 1.728 căn, 4 tòa (Cafeland, Savills; cần xác nhận), chưa bàn giao, dự kiến khoảng quý I/2028.
- Giữ giá rao 107–136 tr/m² (batdongsan, trang dự án này). Sửa: vị trí, cụm so giá (An Phú – Thảo Điền, TP.HCM), hạ tầng quanh dự án và view (theo The Global City), khoảng cách 12,3 km / 28 phút tới chợ Bến Thành, giá thuê tham khảo căn hộ trong The Global City (2PN 18–30 tr), lợi suất ước 2,5–3,3%, phí quản lý theo mức Masterise thường gặp, chu kỳ theo thị trường TP.HCM + chính sách Masterise, so sánh với The Global City, Lumière Riverside, Masteri Thảo Điền.
- Bỏ Masteri Park Place khỏi bảng so sánh của Masteri Waterfront, Masteri Lakeside.
- Sửa trong tools/gen_deep.py, gen_q15.py, gen_units.py rồi chạy lại; data/projects-2.js sửa tay. Lumière SpringBay, Masteri Grand Coast: đưa chữ "chưa bàn giao" vào gen_q15.py (lớp op2new) để chạy lại không mất.
- Điểm dòng 2BR phiếu đầu tư từ 57 thành 61 do số liệu đúng vị trí (không nâng tay). Không còn xuất hiện trong gợi ý của dự án Hà Nội.