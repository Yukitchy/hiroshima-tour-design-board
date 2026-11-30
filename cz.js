// 各章: 1枚目は通常表示、2枚目以降は横スワイプのカルーセルに移す。使い方: <script src="cz.js" data-sel="章のセレクタ"></script>
(()=>{
const css=`.cz{position:relative;clear:both;margin:16px 0 22px;max-width:100%}
.cz .tr{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.cz .tr::-webkit-scrollbar{display:none}
.cz .tr>*{flex:0 0 min(320px,78%)!important;scroll-snap-align:start;float:none!important;transform:none!important;margin:0!important;width:auto!important;break-inside:auto}
.cz figure{aspect-ratio:4/3!important;margin:0!important}.cz figure img{height:100%!important}
.cz .pol{padding:7px 7px 22px}
.cz .bt{position:absolute;top:calc(50% - 20px);width:36px;height:36px;border-radius:50%;border:0;background:rgba(0,0,0,.6);color:#fff;font:700 18px/36px sans-serif;cursor:pointer;z-index:2;padding:0}
.cz .pv{left:6px}.cz .nx{right:6px}
.cz .ct{font:500 12px/1 sans-serif;letter-spacing:.06em;opacity:.7;margin-top:6px;text-align:right}
.czsolo{max-width:min(100%,520px)}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const sel=document.currentScript.dataset.sel;
document.querySelectorAll(sel).forEach(ch=>{
  const figs=[...ch.querySelectorAll('figure')];
  if(figs.length<2)return;
  const first=figs[0],rest=figs.slice(1),anchor=first.parentElement.matches('.row,.pol,.mas,.strip')?first.parentElement:first;
  const cz=document.createElement('div');cz.className='cz';
  const tr=document.createElement('div');tr.className='tr';
  rest.forEach(f=>{const p=f.parentElement;let s=f;
    if(p.classList.contains('pol')){s=document.createElement('div');s.className='pol';s.appendChild(f);}
    tr.appendChild(s);
    if(p!==tr&&!p.querySelector('figure')&&!p.classList.contains('cz')&&p!==ch&&!p.textContent.trim())p.remove();});
  const mk=(c,t,d)=>{const b=document.createElement('button');b.className='bt '+c;b.type='button';b.setAttribute('aria-label',d);b.textContent=t;return b};
  const pv=mk('pv','‹','前の写真'),nx=mk('nx','›','次の写真'),ct=document.createElement('div');ct.className='ct';
  const w=()=>tr.firstElementChild.getBoundingClientRect().width+8;
  const upd=()=>{ct.textContent=(Math.round(tr.scrollLeft/w())+2)+' / '+figs.length+'　横にスワイプ'};
  pv.onclick=()=>tr.scrollBy({left:-w()});nx.onclick=()=>tr.scrollBy({left:w()});
  tr.addEventListener('scroll',upd);upd();
  cz.append(tr,pv,nx,ct);
  anchor.after(cz);
  anchor.classList.add('czsolo');
  if(anchor.matches('.row'))anchor.style.gridTemplateColumns='1fr';
});
})();
