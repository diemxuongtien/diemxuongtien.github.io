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
 mga: ["mga"],
 mgc: ["mgc"],
 lsb: ["lsb","lspb","springbay","spring bay"],
 mpp: ["mpp"],
 mtd: ["mtd"],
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
 smc: ["vsmc","vsc ha noi","smart city"],
 vgp: ["vgp","grand park"],
 vcp: ["vcp"],
 vgr: ["vgr","ba son"],
 tch: ["vtc","times city"],
 vwc: ["vwc","wonder city"],
 ggcl: ["vgg","global gate","co loa"],
 vsc: ["vsc","star city"],
 symp: ["vsr","symphony"]
};
for(const p of D.projects){
  const base = nz(p.name.replace(/\s*\(.*\)/,"")).split(" ").filter(Boolean);
  const auto = base.map(w=>/^\d+$/.test(w)?w:w[0]).join("");
  const add = [...(auto.length>=3?[auto]:[]), ...(MANUAL[p.id]||[])];
  p.alias = [...new Set([...(p.alias||[]), ...add.map(nz)])];
}
})();
