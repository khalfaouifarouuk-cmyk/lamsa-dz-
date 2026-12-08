const WHATSAPP = "213XXXXXXXXX";

const PRODUCTS = [
  { brand: "Valentino", name: "Born in Roma Intense", size: "100 ml", price: "3500 DA", img: "🖼️" },
  { brand: "Kayali", name: "Khamrah | 82", size: "100 ml", price: "3400 DA", img: "🖼️" },
  { brand: "Kayali", name: "Yum Pistachio Gelato | 33", size: "100 ml", price: "3200 DA", img: "🖼️" },
  { brand: "Louis Vuitton", name: "Imagination", size: "100 ml", price: "🔥 Prix", img: "🖼️" },
  { brand: "Prada", name: "Paradoxe", size: "90 ml", price: "🔥 Prix", img: "🖼️" },
  { brand: "Jean Paul Gaultier", name: "La Belle", size: "100 ml", price: "🔥 Prix", img: "🖼️" }
];

const grid = document.getElementById("grid");

PRODUCTS.forEach(p => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="card__media">${p.img}</div>
    <div class="card__body">
      <span class="card__brand">${p.brand}</span>
      <h3>${p.name}</h3>
      <span class="card__meta">${p.size}</span>
      <div class="card__foot">
        <span class="card__price">${p.price}</span>
        <button class="card__buy" onclick="order('${p.brand}', '${p.name}', '${p.price}')">Commander</button>
      </div>
    </div>
  `;
  grid.appendChild(card);
});

function order(brand, name, price) {
  const msg = `Bonjour LAMSA DZ 👋\nJe souhaite commander:\n• ${brand} - ${name}\n• Prix: ${price}\n\nMerci!`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
}
