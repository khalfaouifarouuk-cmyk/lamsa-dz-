const WHATSAPP = "213XXXXXXXXX";

const PRODUCTS = [
  {
    brand: "Valentino",
    name: "Born in Roma Intense",
    size: "Eau de Parfum · 100 ml",
    price: "3500 DA",
    img: "https://fimgs.net/mdimg/perfume/375x500.65568.jpg"
  },
  {
    brand: "Kayali",
    name: "Khamrah | 82",
    size: "Eau de Parfum · 100 ml",
    price: "3400 DA",
    img: "https://fimgs.net/mdimg/perfume/375x500.74893.jpg"
  },
  {
    brand: "Kayali",
    name: "Yum Pistachio Gelato | 33",
    size: "Eau de Parfum · 100 ml",
    price: "3200 DA",
    img: "https://fimgs.net/mdimg/perfume/375x500.84077.jpg"
  },
  {
    brand: "Louis Vuitton",
    name: "Imagination",
    size: "Eau de Parfum · 100 ml",
    price: "🔥 Prix",
    img: "https://fimgs.net/mdimg/perfume/375x500.48692.jpg"
  },
  {
    brand: "Prada",
    name: "Paradoxe",
    size: "Eau de Parfum · 90 ml",
    price: "🔥 Prix",
    img: "https://fimgs.net/mdimg/perfume/375x500.73785.jpg"
  },
  {
    brand: "Jean Paul Gaultier",
    name: "La Belle",
    size: "Eau de Parfum · 100 ml",
    price: "🔥 Prix",
    img: "https://fimgs.net/mdimg/perfume/375x500.58547.jpg"
  }
];

const grid = document.getElementById("products-grid");

PRODUCTS.forEach(p => {
  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${p.img}" alt="${p.brand} ${p.name}" class="product-image" loading="lazy" onerror="this.src='https://placehold.co/400x400/1a1a1d/c8a24b?text=${encodeURIComponent(p.brand)}'">
    <div class="product-info">
      <div class="product-brand">${p.brand}</div>
      <h3 class="product-name">${p.name}</h3>
      <div class="product-size">${p.size}</div>
      <div class="product-footer">
        <div class="product-price">${p.price}</div>
        <button class="btn-order" onclick="order('${p.brand}', '${p.name}', '${p.price}')">Commander</button>
      </div>
    </div>
  `;
  grid.appendChild(card);
});

function order(brand, name, price) {
  const msg = `Bonjour LAMSA DZ 👋\nJe souhaite commander:\n• ${brand} - ${name}\n• Prix: ${price}\n\nMerci!`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
}

const qrUrl = window.location.href;
const qrApi = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrUrl)}`;
const qrContainer = document.getElementById("qr-code");
if (qrContainer) {
  qrContainer.innerHTML = `<img src="${qrApi}" alt="QR Code">`;
}
