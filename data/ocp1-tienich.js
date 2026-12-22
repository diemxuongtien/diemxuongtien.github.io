/* Tiện ích ngoại khu dùng chung cho các phiếu trong Vinhomes Ocean Park 1, cập nhật 22/12/2026.
   Nguồn: HouseNow "Vinhomes Ocean Park 1 có gì chơi" (cập nhật 04/02/2026), OneHousing (07/2023), Xanh SM (12/2024),
   VinWonders (Wave Park ở Ocean Park 2), Vinpearl (Water Park, Grand World ở Ocean Park 3, cách Ocean Park 1 hơn 10 phút).
   Giá vé biển hồ khách ngoài không khớp giữa các nguồn: 300.000 đ (2026, 2023) và 600.000 đ (2024); ghi theo nguồn mới nhất.
   "Hồ Đảo Cọ", "công viên Foresta" chỉ thấy trong tin rao, không ghi ở đây.
   Nạp sau các file hồ sơ Ocean Park 1; sửa một chỗ này là đổi cả 6 phiếu. */
(function(){
const PR = window.DXT_PROFILE; if(!PR) return;
const TXT = "Trong khu: biển hồ nước mặn Crystal Lagoon 6,1 ha có bãi cát trắng, tắm biển được vào mùa hè (khoảng tháng 4–9; vé cư dân 200.000 đ/lượt, khách ngoài khoảng 300.000 đ/lượt theo nguồn 2/2026; kayak 100.000–200.000 đ/giờ). "
 + "Hồ Ngọc Trai 24,5 ha (nước ngọt, cách biển hồ khoảng 300 m) vào miễn phí: đi dạo, picnic, cắm trại, BBQ ven hồ (khoảng 200.000 đ/2 giờ cho 5 người, đặt qua app cư dân), đạp vịt, câu cá. "
 + "Vincom Mega Mall (rạp CGV, nhà hàng), bệnh viện Vinmec, Vinschool, Đại học VinUni; công viên gym ngoài trời khoảng 700 máy; phố đi bộ, chợ đêm quảng trường Cá Voi, phố ăn uống Hải Âu, Sao Biển; sân tennis, bóng rổ, cầu lông miễn phí cho cư dân. "
 + "Khu bên cạnh, khoảng 10–15 phút (có xe buýt nội khu): công viên sóng VinWonders Wave Park ở Ocean Park 2; công viên nước VinWonders Water Park và Grand World ở Ocean Park 3.";
const METS = [["Biển hồ nước mặn", "6,1 ha, tắm được mùa hè"], ["Vé tắm biển hồ", "cư dân 200.000 đ, khách khoảng 300.000 đ"], ["Hồ Ngọc Trai", "24,5 ha, vào miễn phí"], ["Công viên nước, Grand World", "Ocean Park 2, 3: khoảng 10–15 phút"]];
for(const id of ["op1","op1c","mwf","mls","sen","lop"]){
  const p = PR[id]; if(!p) continue;
  p.ngoai = [(p.ngoai&&p.ngoai[0])||84, TXT, METS];
}
/* phiếu thấp tầng: tiện ích chung đại đô thị ghi cụ thể như trên */
if(PR.op1&&PR.op1.noi) PR.op1.noi = [PR.op1.noi[0], "Tiện ích chung đại đô thị, đi bộ hoặc xe điện nội khu: biển hồ nước mặn Crystal Lagoon 6,1 ha tắm được mùa hè, hồ Ngọc Trai 24,5 ha miễn phí (BBQ, cắm trại, đạp vịt), phố đi bộ Hải Âu, công viên, gym ngoài trời. Phân khu Ngọc Trai là tiểu khu đóng.", PR.op1.noi[2]||[]];
})();
