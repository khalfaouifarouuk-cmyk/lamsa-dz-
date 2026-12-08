const WHATSAPP_NUMBER = "213XXXXXXXXX";
const STORE_NAME      = "LAMSA DZ";

const PRODUCTS = [
  {
    brand:"Valentino", name:"Born in Roma Intense", cat:"femme",
    size:"Eau de Parfum · 100 ml", price:"3500", unit:"DA",
    img:"https://images.unsplash.com/photo-1594035910387-fea081ae7aec?w=600"
  },
  {
    brand:"Kayali", name:"Khamrah | 82", cat:"unisexe",
    size:"Eau de Parfum · 100 ml", price:"3400", unit:"DA",
    img:"https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600"
  },
  {
    brand:"Kayali", name:"Yum Pistachio Gelato | 33", cat:"femme",
    size:"Eau de Parfum · 100 ml", price:"3200", unit:"DA",
    img:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600"
  },
  {
    brand:"Kayali", name:"Shimmer Poudre | 34", cat:"femme",
    size:"Eau de Parfum · 100 ml", price:"🔥 Prix", unit:"",
    img:"https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600"
  },
  {
    brand:"Louis Vuitton", name:"Imagination", cat:"unisexe",
    size:"Eau de Parfum · 100 ml", price:"🔥 Prix", unit:"",
    img:"https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600"
  },
  {
    brand:"Prada", name:"Paradoxe", cat:"femme",
    size:"Eau de Parfum · 90 ml", price:"🔥 Prix", unit:"",
    img:"https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600"
  },
  {
    brand:"Jean Paul Gaultier", name:"La Belle", cat:"femme",
    size:"Eau de Parfum · 100 ml", price:"🔥 Prix", unit:"",
    img:"https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600"
  },
  {
    brand:"Louis Vuitton", name:"Pacific Chill", cat:"unisexe",
    size:"Eau de Parfum · 100 ml", price:"🔥 Prix", unit:"",
    img:"https://images.unsplash.com/photo-1541643600914-78b084683601?w=600"
  },
  {
    brand:"Jean Paul Gaultier", name:"Le Beau", cat:"homme",
    size:"Eau de Parfum · 100 ml", price:"🔥 Prix", unit:"",
    img:"https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600"
  }
];

function waLink(text){
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
function orderMsg(p){
  return `Bonjour ${STORE_NAME} 👋\nJe souhaite commander :\n• ${p.brand} — ${p.name}\n• ${p.size}\n• Prix : ${p.price}${p.unit?(" "+p.unit):""}\n\nMerci de me confirmer la disponibilité et la livraison 🚚`;
}

const grid = document.getElementById("grid");
function render(list){
  grid.innerHTML = list.map((p,i)=>`
    <article class="card reveal" data-cat="${p.cat}" style="transition-delay:${(i%3)*0.1}s">
      <div class="card__media">
        <span class="card__cat">${p.cat}</span>
        <img src="${p.img}" alt="${p.brand} ${p.name}" loading="lazy"
             onerror="this.style.opacity=.25">
      </div>
      <div class="card__body">
        <span class="card__brand">${p.brand}</span>
        <h3 class="card__name">${p.name}</h3>
        <span class="card__meta">${p.size}</span>
        <div class="card__foot">
          <span class="card__price">${p.price}${p.unit?` <small>${p.unit}</small>`:""}</span>
          <button class="card__buy" data-i="${i}">Commander</button>
        </div>
      </div>
    </article>`).join("");
  grid.querySelectorAll(".card__buy").forEach(b=>{
    b.addEventListener("click",()=>{
      const p = list[+b.dataset.i];
      window.open(waLink(orderMsg(p)),"_blank");
    });
  });
  observeReveals();
}
render(PRODUCTS);

const filters = document.getElementById("filters");
filters.addEventListener("click",e=>{
  if(!e.target.classList.contains("filter")) return;
  filters.querySelectorAll(".filter").forEach(f=>f.classList.remove("active"));
  e.target.classList.add("active");
  const cat = e.target.dataset.filter;
  render(cat==="all" ? PRODUCTS : PRODUCTS.filter(p=>p.cat===cat));
});

document.querySelectorAll("[data-wa]").forEach(el=>{
  el.addEventListener("click",e=>{
    e.preventDefault();
    window.open(waLink(el.dataset.wa),"_blank");
  });
});

const nav = document.getElementById("nav");
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
addEventListener("scroll",()=>nav.classList.toggle("scrolled",scrollY>40));
burger.addEventListener("click",()=>{menu.classList.toggle("open");burger.classList.toggle("open")});
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.classList.remove("open");burger.classList.remove("open")}));

let io;
function observeReveals(){
  if(!io){
    io = new IntersectionObserver(entries=>{
      entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }});
    },{threshold:.12});
  }
  document.querySelectorAll(".reveal:not(.in)").forEach(el=>io.observe(el));
}
observeReveals();

const secs = [...document.querySelectorAll("section[id]")];
addEventListener("scroll",()=>{
  let cur="home";
  secs.forEach(s=>{ if(scrollY>=s.offsetTop-120) cur=s.id; });
  menu.querySelectorAll("a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+cur));
});

document.getElementById("year").textContent = new Date().getFullYear();
