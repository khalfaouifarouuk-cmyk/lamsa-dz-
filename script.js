// رقم واتساب صاحب الصفحة (بدله بالرقم الحقيقي)
const WHATSAPP = "213XXXXXXXXX";

// المنتجات مع صور حقيقية
const PRODUCTS = [
  {
    brand: "Valentino",
    name: "Born in Roma Intense",
    size: "Eau de Parfum · 100 ml",
    price: "3500 DA",
    img: "https://images.unsplash.com/photo-1594035910387-fea081ae7aec?w=600&q=80"
  },
  {
    brand: "Kayali",
    name: "Khamrah | 82",
    size: "Eau de Parfum · 100 ml",
    price: "3400 DA",
    img: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&q=80"
  },
  {
    brand: "Kayali",
    name: "Yum Pistachio Gelato | 33",
    size: "Eau de Parfum · 100 ml",
    price: "3200 DA",
    img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80"
  },
  {
    brand: "Louis Vuitton",
    name: "Imagination",
    size: "Eau de Parfum · 100 ml",
    price: "🔥 Prix",
    img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&q=80"
  },
  {
    brand: "Prada",
    name: "Paradoxe",
    size: "Eau de Parfum · 90 ml",
    price: "🔥 Prix",
    img: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600&q=80"
  },
  {
    brand: "Jean Paul Gaultier",
    name: "La Belle",
    size: "Eau de Parfum · 100 ml",
    price: "🔥 Prix",
    img: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600&q=80"
  }
];

// عرض المنتجات
const grid = document.getElementById("products-grid");

PRODUCTS.forEach(p => {
  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${p.img}" alt="${p.brand} ${p.name}" class="product-image" loading="lazy" onerror="this.src='https://via.placeholder.com/400x400/1a1a1d/c8a24b?text=${encodeURIComponent(p.brand)}'">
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

// طلب عبر واتساب
function order(brand, name, price) {
  const msg = `Bonjour LAMSA DZ 👋\nJe souhaite commander:\n• ${brand} - ${p.name}\n• Prix: ${price}\n\nMerci!`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
}

// QR Code
const qrUrl = window.location.href;
const qrApi = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrUrl)}`;
const qrContainer = document.getElementById("qr-code");
if (qrContainer) {
  qrContainer.innerHTML = `<img src="${qrApi}" alt="QR Code">`;
}
