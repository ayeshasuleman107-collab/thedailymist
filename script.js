// The Daily Mist — shared JS
const PRODUCTS = [
  { id: "linen-hour", name: "Linen Hour", tagline: "Sun-warmed sage and dried herbs", notes: ["Sage", "White Tea", "Cedar"], family: "woody", mood: "calm", price: 128, image: "assets/perfume-1.jpg" },
  { id: "soft-bloom", name: "Soft Bloom", tagline: "Peony petals on cool morning skin", notes: ["Peony", "Lychee", "White Musk"], family: "floral", mood: "fresh", price: 132, image: "assets/perfume-2.jpg" },
  { id: "garden-veil", name: "Garden Veil", tagline: "Crushed eucalyptus and silken air", notes: ["Eucalyptus", "Iris", "Vetiver"], family: "woody", mood: "calm", price: 142, image: "assets/perfume-3.jpg" },
  { id: "sun-citron", name: "Sun Citron", tagline: "Neroli and bitter orange in golden light", notes: ["Neroli", "Bergamot", "Amber"], family: "citrus", mood: "bright", price: 124, image: "assets/perfume-4.jpg" },
];

const CART_KEY = "tdm-cart";
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch { return []; }
}
function saveCart(items) { localStorage.setItem(CART_KEY, JSON.stringify(items)); updateCartCount(); }
function cartCount() { return getCart().reduce((s, i) => s + i.qty, 0); }
function updateCartCount() {
  const el = document.querySelector(".cart-count");
  const n = cartCount();
  if (!el) return;
  if (n > 0) { el.style.display = "flex"; el.textContent = n; }
  else { el.style.display = "none"; }
}
function addToCart(id) {
  const items = getCart();
  const found = items.find((i) => i.id === id);
  if (found) found.qty += 1; else items.push({ id, qty: 1 });
  saveCart(items);
  const p = PRODUCTS.find((x) => x.id === id);
  if (p) showToast(p.name + " added to your bag");
}

let toastTimer;
function showToast(msg) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}

function setupHeader() {
  const btn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".mobile-nav");
  if (btn && nav) btn.addEventListener("click", () => nav.classList.toggle("open"));
  updateCartCount();
}

function renderProductCard(p) {
  return `
    <a class="card" href="product.html?id=${p.id}">
      <div class="card-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <button class="card-add" aria-label="Add ${p.name} to cart" data-add="${p.id}">+</button>
      </div>
      <div class="card-meta">
        <div>
          <h3>${p.name}</h3>
          <p class="tag">${p.tagline}</p>
        </div>
        <p class="price">$${p.price}</p>
      </div>
    </a>`;
}

function bindAddButtons(root = document) {
  root.querySelectorAll("[data-add]").forEach((b) => {
    b.addEventListener("click", (e) => {
      e.preventDefault(); e.stopPropagation();
      addToCart(b.getAttribute("data-add"));
      b.textContent = "✓";
      setTimeout(() => { b.textContent = "+"; }, 1400);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupHeader();
  bindAddButtons();
});
