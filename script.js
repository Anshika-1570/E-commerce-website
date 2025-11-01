/* ========== SAMPLE PRODUCTS DATA ==========
   In a real app you'd fetch from backend. For demo we keep array locally.
   Images use unsplash source links (hotlink-friendly).
*/
const PRODUCTS = [
  {
    id: "p1",
    title: "Classic White T-Shirt",
    price: 399,
    rating: 4.2,
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200&q=60&auto=format&fit=crop",
    desc: "Comfortable cotton t-shirt, everyday basic."
  },
  {
    id: "p2",
    title: "Slim Fit Jeans",
    price: 1299,
    rating: 4.5,
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15d7f36b1?w=1200&q=60&auto=format&fit=crop",
    desc: "Stylish slim fit jeans with stretch fabric."
  },
  {
    id: "p3",
    title: "Running Sneakers",
    price: 2499,
    rating: 4.6,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1519741491377-0aa32a7a8d5b?w=1200&q=60&auto=format&fit=crop",
    desc: "Lightweight sneakers for daily exercise."
  },
  {
    id: "p4",
    title: "Wireless Headphones",
    price: 3199,
    rating: 4.4,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1518444027035-9a0ef8ffb18e?w=1200&q=60&auto=format&fit=crop",
    desc: "Noise-cancelling over-ear headphones."
  },
  {
    id: "p5",
    title: "Smartwatch Pro",
    price: 5999,
    rating: 4.1,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1516578873871-cbf9e6b164f8?w=1200&q=60&auto=format&fit=crop",
    desc: "Track your health, calls, and notifications."
  },
  {
    id: "p6",
    title: "Leather Wallet",
    price: 699,
    rating: 4.0,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1542293787938-c9e299b8802d?w=1200&q=60&auto=format&fit=crop",
    desc: "Premium leather wallet with RFID protection."
  },
  {
    id: "p7",
    title: "Formal Shirt",
    price: 799,
    rating: 3.9,
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1541099649101-2b3b2f3c7c4b?w=1200&q=60&auto=format&fit=crop",
    desc: "Sharp formal shirt for office and interviews."
  },
  {
    id: "p8",
    title: "Backpack 25L",
    price: 1799,
    rating: 4.3,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1520975911089-3d3b6aee6e03?w=1200&q=60&auto=format&fit=crop",
    desc: "Durable travel backpack with laptop sleeve."
  }
];

/* ========== STATE & DOM ========== */
const productsGrid = document.getElementById("productsGrid");
const categorySelect = document.getElementById("categorySelect");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");
const minRatingSelect = document.getElementById("minRating");
const applyFiltersBtn = document.getElementById("applyFilters");
const clearFiltersBtn = document.getElementById("clearFilters");
const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const cartItemsNode = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const subtotalNode = document.getElementById("subtotal");
const shippingNode = document.getElementById("shipping");
const totalNode = document.getElementById("total");
const clearCartBtn = document.getElementById("clearCart");
const checkoutBtn = document.getElementById("checkoutBtn");

const productModal = document.getElementById("productModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalPrice = document.getElementById("modalPrice");
const modalRating = document.getElementById("modalRating");
const modalCategory = document.getElementById("modalCategory");
const modalQty = document.getElementById("modalQty");
const modalAddBtn = document.getElementById("modalAdd");
const closeModalBtn = document.getElementById("closeModal");

const checkoutModal = document.getElementById("checkoutModal");
const closeCheckout = document.getElementById("closeCheckout");
const checkoutForm = document.getElementById("checkoutForm");

const yearNode = document.getElementById("year");

/* CART is stored as object: { productId: qty } */
let CART = loadCartFromStorage();
let CURRENT_MODAL_PRODUCT = null;

/* ========== INITIAL SETUP ========== */
document.addEventListener("DOMContentLoaded", () => {
  yearNode.textContent = new Date().getFullYear();
  populateCategories();
  renderProducts(PRODUCTS);
  updateCartUI();
});

/* ========== HELPERS ========= */
function saveCartToStorage() {
  localStorage.setItem("shoply_cart", JSON.stringify(CART));
}
function loadCartFromStorage() {
  try {
    return JSON.parse(localStorage.getItem("shoply_cart")) || {};
  } catch {
    return {};
  }
}
function currency(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}

/* ========== RENDER PRODUCTS ========== */
function renderProducts(list) {
  productsGrid.innerHTML = "";
  if (!list.length) {
    productsGrid.innerHTML = <div class="card"><p>No products found.</p></div>;
    return;
  }

  list.forEach(p => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}" loading="lazy" />
      <h4>${p.title}</h4>
      <div class="meta-row">
        <div>${currency(p.price)}</div>
        <div>⭐ ${p.rating.toFixed(1)}</div>
      </div>
      <p style="color:var(--muted);font-size:13px">${p.desc}</p>
      <div class="actions">
        <button class="btn view-btn" data-id="${p.id}">View</button>
        <button class="btn" data-id="${p.id}" data-action="add">Add to cart</button>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

/* ========== CATEGORIES ========= */
function populateCategories() {
  const cats = ["All categories", ...new Set(PRODUCTS.map(p => p.category))];
  categorySelect.innerHTML = "";
  cats.forEach(c => {
    const value = c === "All categories" ? "all" : c;
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = c;
    categorySelect.appendChild(opt);
  });
}

/* ========== EVENT LISTENERS: Products Grid (delegation) ========= */
productsGrid.addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  const action = e.target.dataset.action || "view";
  if (action === "add") {
    addToCart(id, 1);
  } else {
    openProductModal(id);
  }
});

/* ========== PRODUCT MODAL ========= */
function openProductModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  CURRENT_MODAL_PRODUCT = p;
  modalImage.src = p.image;
  modalTitle.textContent = p.title;
  modalDesc.textContent = p.desc;
  modalPrice.textContent = currency(p.price);
  modalRating.textContent = p.rating.toFixed(1);
  modalCategory.textContent = p.category;
  modalQty.value = 1;
  productModal.classList.remove("hidden");
  productModal.setAttribute("aria-hidden","false");
}
closeModalBtn.addEventListener("click", closeProductModal);
productModal.addEventListener("click", (ev) => {
  if (ev.target === productModal) closeProductModal();
});
function closeProductModal(){
  productModal.classList.add("hidden");
  productModal.setAttribute("aria-hidden","true");
  CURRENT_MODAL_PRODUCT = null;
}

/* add from modal */
modalAddBtn.addEventListener("click", () => {
  if (!CURRENT_MODAL_PRODUCT) return;
  const q = Math.max(1, Number(modalQty.value || 1));
  addToCart(CURRENT_MODAL_PRODUCT.id, q);
  closeProductModal();
});

/* ========== CART FUNCTIONS ========= */
function addToCart(id, qty = 1) {
  CART[id] = (CART[id] || 0) + qty;
  saveCartToStorage();
  updateCartUI();
  flashCart(); // small UI feedback
}
function removeFromCart(id) {
  delete CART[id];
  saveCartToStorage();
  updateCartUI();
}
function updateQuantity(id, qty) {
  if (qty <= 0) {
    removeFromCart(id);
  } else {
    CART[id] = qty;
    saveCartToStorage();
    updateCartUI();
  }
}
function clearCart() {
  CART = {};
  saveCartToStorage();
  updateCartUI();
}
/* compute totals */
function computeTotals() {
  let sub = 0, count = 0;
  Object.keys(CART).forEach(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const q = CART[id];
    sub += p.price * q;
    count += q;
  });
  const shipping = sub > 2000 || sub === 0 ? 0 : 99; // free shipping over 2000
  const total = sub + shipping;
  return {sub, shipping, total, count};
}

/* update cart UI */
function updateCartUI() {
  const {sub, shipping, total, count} = computeTotals();
  cartCount.textContent = count;
  subtotalNode.textContent = currency(sub);
  shippingNode.textContent = currency(shipping);
  totalNode.textContent = currency(total);

  cartItemsNode.innerHTML = "";
  if (!Object.keys(CART).length) {
    cartItemsNode.innerHTML = <div style="padding:18px;color:var(--muted)">Your cart is empty.</div>;
    return;
  }

  Object.entries(CART).forEach(([id, qty]) => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const item = document.createElement("div");
    item.className = "cart-item";
    item.innerHTML = `
      <img src="${p.image}" alt="${p.title}" />
      <div class="info">
        <div style="font-weight:600">${p.title}</div>
        <div style="color:var(--muted);font-size:13px">${currency(p.price)} • ⭐ ${p.rating.toFixed(1)}</div>
        <div class="qty-control">
          <button data-id="${id}" class="btn qty-decr">-</button>
          <input class="qty-input" data-id="${id}" value="${qty}" type="number" min="1" style="width:58px;padding:6px;border-radius:8px;border:1px solid rgba(255,255,255,0.04);background:transparent;color:inherit"/>
          <button data-id="${id}" class="btn qty-incr">+</button>
          <button data-id="${id}" class="btn btn-ghost remove">Remove</button>
        </div>
      </div>
    `;
    cartItemsNode.appendChild(item);
  });
}

/* cart button open/close */
cartBtn.addEventListener("click", () => {
  cartDrawer.classList.toggle("hidden");
});
closeCart.addEventListener("click", () => cartDrawer.classList.add("hidden"));

/* cart item controls (delegation) */
cartItemsNode.addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  if (e.target.classList.contains("qty-decr")) {
    updateQuantity(id, (CART[id] || 1) - 1);
  } else if (e.target.classList.contains("qty-incr")) {
    updateQuantity(id, (CART[id] || 0) + 1);
  } else if (e.target.classList.contains("remove")) {
    removeFromCart(id);
  }
});
cartItemsNode.addEventListener("change", (e) => {
  if (!e.target.classList.contains("qty-input")) return;
  const id = e.target.dataset.id;
  const val = Math.max(1, Number(e.target.value || 1));
  updateQuantity(id, val);
});

/* clear cart */
clearCartBtn.addEventListener("click", () => {
  if (!confirm("Clear all items from cart?")) return;
  clearCart();
});

/* checkout open */
checkoutBtn.addEventListener("click", () => {
  const totals = computeTotals();
  if (totals.count === 0) {
    alert("Your cart is empty.");
    return;
  }
  checkoutModal.classList.remove("hidden");
});
closeCheckout.addEventListener("click", () => {
  checkoutModal.classList.add("hidden");
});

/* checkout simulation */
checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  // simple validation already enforced by required attributes
  // "Place order" simulated
  const orderId = "ORD" + Math.floor(Math.random() * 900000 + 100000);
  alert('Order placed! ID: ${orderId}\n( This is a simulation — no real payment )');
  clearCart()
  checkoutModal.classList.add("hidden");
});

/* ========== SEARCH / FILTER / SORT ========== */
function applyAllFilters() {
  const q = searchInput.value.trim().toLowerCase();
  const cat = categorySelect.value;
  const sort = sortSelect.value;
  const minP = Number(minPriceInput.value || 0);
  const maxP = Number(maxPriceInput.value || 0);
  const minR = Number(minRatingSelect.value || 0);

  let list = PRODUCTS.filter(p => {
    const matchesSearch = !q || p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
    const matchesCat = cat === "all" || p.category === cat;
    const matchesPrice = (minP === 0 || p.price >= minP) && (maxP === 0 || p.price <= maxP);
    const matchesRating = p.rating >= minR;
    return matchesSearch && matchesCat && matchesPrice && matchesRating;
  });

  // sort
  if (sort === "price-asc") list.sort((a,b)=>a.price-b.price);
  if (sort === "price-desc") list.sort((a,b)=>b.price-a.price);
  if (sort === "rating-desc") list.sort((a,b)=>b.rating-b.rating);

  renderProducts(list);
}

/* UI events */
searchInput.addEventListener("input", () => applyAllFilters());
categorySelect.addEventListener("change", () => applyAllFilters());
sortSelect.addEventListener("change", () => applyAllFilters());
applyFiltersBtn.addEventListener("click", () => applyAllFilters());
clearFiltersBtn.addEventListener("click", () => {
  minPriceInput.value = ""; maxPriceInput.value = ""; minRatingSelect.value = "0";
  categorySelect.value = "all"; searchInput.value = ""; sortSelect.value = "default";
  applyAllFilters();
});

/* ========== small UX helpers ========== */
function flashCart(){
  cartBtn.animate([{transform:"scale(1)"},{transform:"scale(1.06)"},{transform:"scale(1)"}],{duration:300});
}

/* keyboard accessibility: Esc closes modals/drawer */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!productModal.classList.contains("hidden")) closeProductModal();
    if (!cartDrawer.classList.contains("hidden")) cartDrawer.classList.add("hidden");
    if (!checkoutModal.classList.contains("hidden")) checkoutModal.classList.add("hidden");
  }
});

/* close clicks outside handled by modal listeners already for product modal */
/* final render */
applyAllFilters();
updateCartUI();