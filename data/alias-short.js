/* Tên viết tắt hay dùng của các dự án (gõ ở thanh tìm kiếm), cập nhật 21/12/2026.
   - Tự sinh: chữ cái đầu mỗi chữ trong tên (bỏ phần trong ngoặc), vd Masteri Sky Quarter -> msq, Vinhomes Ocean Park 1 -> vop1.
   - Ghi tay: cách gọi tắt quen dùng trên thị trường.
   Viết thường, không dấu. Nạp sau các file dữ liệu dự án. */
(function(){
const D = window.DXT_DATA; if(!D||!D.projects) return;
const nz = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[đĐ]/g,"d").toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
const MANUAL = {
 cxl: ["hsg","lhsg","lhnsg","cxl","clx","lumiere hsg","seasons garden","hanoi seasons garden"],
 msq: ["msq","masteri sky","sky quarter"],
 mwf: ["mwf","masteri wf"],
 mls: ["mls","masteri lk"],
 mwh: ["mwh"],
 lev: ["lev","leg","lumiere eg"],
 mga: ["mga","masteri co loa"],
 mgc: ["mgc"],
 loc: ["loc","crest"],
 mtq: ["mtq","mts","trinity"],
 ioc: ["ioc","parkland"],
 mel: ["mel","era"],
 cto: ["cto","cityon","city on"],
 lsb: ["lsb","lspb","springbay","spring bay"],
 mpp: ["mpp"],
 mtd: ["mtd"], lmt: ["lmt"], mgv: ["mgv"], mcc: ["mcc"], ct2: ["ct2"],
 mcp: ["mcp"],
 lrs: ["lrs"],
 lbv: ["lbv","lumiere bv"],
 tgc: ["tgc","global city"],
 sen: ["tsh","senique hn"],
 lop: ["lop","lbf","lumiere bayfront","bayfront","orient pearl"],
 op1: ["vop1","vop 1","ocp1","ocean 1"],
 op1c: ["vop1","ocp1","can ho vop1","can ho ocp1"],
 op2: ["vop2","vop 2","ocp2","ocean 2","the empire"],
 op3: ["vop3","vop 3","ocp3","ocean 3","the crown"],
 smc: ["vsmc","vsc ha noi","smart city","vin tay mo"], isc: ["isc","mik smart city"], isp: ["isp","sola","mik smart city"], vic: ["victoria","mik smart city"],
 vgp: ["vgp","grand park"],
 vcp: ["vcp"],
 vgr: ["vgr","ba son"], vgc: ["vgc"],
 tch: ["vtc","times city"],
 vwc: ["vwc","wonder city","vin dan phuong","vinhomes dan phuong","hung dong","binh minh","wonder avenue","wonder bay"],
 lph: ["lph","prime hills"], lep: ["lep","lek","essence peak"], tcn: ["tcn","continental","imperia signature"], cos: ["cosmopolitan"],
 ggcl: ["vgg","global gate","co loa","vin co loa","vinhomes co loa","tinh hoa","thinh vuong","cat tuong","thien nga","hoang gia","ngoi sao","thoi dai","vien dong","nhat nguyet","anh duong"],
 vsc: ["vsc","star city","vin thanh hoa"], rvs: ["vrs","vin riverside"], vtl: ["vtl","vin an khanh"], imhp: ["vhp","vin imperia"], vmar: ["vmr","vin cau rao"], vdb: ["vdb","vin ben doan"], vhvb: ["vhvb","hvb","vin hai van"],
 symp: ["vsr","symphony"]
};
for(const p of D.projects){
  const base = nz(p.name.replace(/\s*\(.*\)/,"")).split(" ").filter(Boolean);
  const auto = base.map(w=>/^\d+$/.test(w)?w:w[0]).join("");
  const add = [...(auto.length>=3?[auto]:[]), ...(MANUAL[p.id]||[])];
  p.alias = [...new Set([...(p.alias||[]), ...add.map(nz)])];
}
})();
