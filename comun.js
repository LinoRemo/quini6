// Funciones compartidas por las dos ventanas (control y pedido).
const MODS=[{k:"tradicional",l:"Tradicional"},{k:"segunda",l:"La Segunda"},{k:"revancha",l:"Revancha"},{k:"siempreSale",l:"Siempre Sale"},{k:"pozoExtra",l:"Pozo Extra"}];
const NOMBRES={b1:"Números Familia",b2:"Jugadas de lxs Divinxs"};
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const f2=n=>String(n).padStart(2,"0");
const money=v=>typeof v==="number"?new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",minimumFractionDigits:2}).format(v):"monto no publicado";
const parseNums=s=>String(s).trim().split(/[\s,;.\-]+/).filter(Boolean).map(Number);
const jugadaValida=n=>n.length===6&&n.every(x=>Number.isInteger(x)&&x>=0&&x<=45)&&new Set(n).size===6;
// en el celular (app Android) cambian algunos botones y textos
const MOVIL=!!(window.q6&&window.q6.movil);
const PEGAR=MOVIL?"":" (Ctrl+V)";
if(MOVIL)document.documentElement.classList.add("movil");
function setStatus(msg,warn){const el=$("status");el.textContent=msg||"";el.className="status"+(warn&&msg?" warn":"")}
