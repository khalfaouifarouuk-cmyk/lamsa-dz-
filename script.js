const WHATSAPP = "213XXXXXXXXX";

const PRODUCTS = [
  {
    brand: "Valentino",
    name: "Born in Roma Intense",
    size: "Eau de Parfum · 100 ml",
    price: "3500 DA",
    color: "#8B1A4A",
    img: "https://placehold.co/400x400/1a1a1d/c8a24b?text=Valentino&font=playfair-display"
  },
  {
    brand: "Kayali",
    name: "Khamrah | 82",
    size: "Eau de Parfum · 100 ml",
    price: "3400 DA",
    color: "#4A2C1A",
    img: "https://placehold.co/400x400/1a1a1d/c8a24b?text=Kayali&font=playfair-display"
  },
  {
    brand: "Kayali",
    name: "Yum Pistachio Gelato | 33",
    size: "Eau de Parfum · 100 ml",
    price: "3200 DA",
    color: "#7BA05B",
    img: "https://placehold.co/400x400/1a1a1d/c8a24b?text=Kayali+33&font=playfair-display"
  },
  {
    brand: "Louis Vuitton",
    name: "Imagination",
    size: "Eau de Parfum · 100 ml",
    price: "🔥 Prix",
    color: "#1A3A5C",
    img: "https://placehold.co/400x400/1a1a1d/c8a24b?text=LV+Imagination&font=playfair-display"
  },
  {
    brand: "Prada",
    name: "Paradoxe",
    size: "Eau de Parfum · 90 ml",
    price: "🔥 Prix",
    color: "#C4785A",
    img: "https://placehold.co/400x400/1a1a1d/c8a24b?text=Prada&font=playfair-display"
  },
  {
    brand: "Jean Paul Gaultier",
    name: "La Belle",
    size: "Eau de Parfum · 100 ml",
    price: "🔥 Prix",
    color: "#2D5A3D",
    img: "https://placehold.co/400x400/1a1a1d/c8a24b?text=JPG+La+Belle&font=playfair-display"
  }
];

const grid = document.getElementById("products-grid");

PRODUCTS.forEach(p => {
  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${p.img}" alt="${p.brand} ${p.name}" class="product-image" loading="lazy">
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
  const msg = `Bonjour LAMSA DZ 👋\nJe souhaite commander:\n• ${brand} - ${p.name}\n• Prix: ${price}\n\nMerci!`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
}

const qrUrl = window.location.href;
const qrApi = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrUrl)}`;
const qrContainer = document.getElementById("qr-code");
if (qrContainer) {
  qrContainer.innerHTML = `<img src="${qrApi}" alt="QR Code">`;
}
