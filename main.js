{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const liga=(a,t)=>{a.href="https://wa.me/5511944759161?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Lonewar e quero saber como começar a treinar."));
$$("[data-tr]").forEach(a=>liga(a,`Olá! Vi o site da Lonewar e quero saber mais sobre ${a.dataset.tr}.`));
$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// horário de Mairiporã
const H={1:[6,22],2:[6,22],3:[6,22],4:[6,22],5:[6,21],6:[9,13],0:null},D=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h=+p.hour+p.minute/60,o=H[d],on=!!o&&h>=o[0]&&h<o[1];let s;
if(on)s=`até as ${o[1]}h de hoje`;else if(o&&h<o[0])s=`abre hoje às ${o[0]}h`;else{let k=1;while(!H[(d+k)%7])k++;const q=(d+k)%7;s=`abre ${k==1?"amanhã":D[q]} às ${H[q][0]}h`}
const e=on?"Aberta agora":"Fechada agora";document.body.classList.toggle("on",on);$("[data-est]").textContent=e;$("[data-status]").textContent=s;$("[data-status2]").textContent=e+", "+s;$$(".dias button").forEach(b=>b.classList.toggle("hoje",+b.dataset.d==d))};
hora();setInterval(hora,6e4);
// marque os seus dias
const ds=$$(".dias button"),plano=()=>{const m=ds.filter(b=>b.getAttribute("aria-pressed")=="true").map(b=>b.dataset.n2),t=m.length>1?m.slice(0,-1).join(", ")+" e "+m.at(-1):m[0],r=$("[data-plano]");
const todos=m.length==ds.length?"de segunda a sábado":t;r.textContent=todos?todos+".":"em qual dia? Toque em um.";r.classList.remove("muda");void r.offsetWidth;r.classList.add("muda");
liga($("[data-envia]"),todos?`Olá! Vi o site da Lonewar e quero treinar ${todos}. Como começo?`:"Olá! Vi o site da Lonewar e quero saber como começar a treinar.")};
ds.forEach(b=>b.onclick=()=>{b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!="true");plano()});plano();
// cada bloco entra uma vez
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.12,rootMargin:"0px 0px -5% 0px"});
$$("[data-v],[data-w]").forEach(e=>olho.observe(e));
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-68px 0px 0px"}).observe($(".topo__l"))}
