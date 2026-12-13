
"use strict";

/* =========================================
   1. DATA PRODUK
========================================= */


const fallbackImage = "https://placehold.co/600x600/f0eee8/252722?text=VELORA";

const products = [
    // RUNNING
    {
        id: 1,
        name: "Velocity Runner",
        category: "Running",
        price: 589000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 2,
        name: "Air Flex Trainer",
        category: "Running",
        price: 649000,
        image: "https://ul.postcrest.com/page_contents/three-quarter-sneaker-hero-shot-on-glossy-black-acrylic-with-strip-softbox-texture-and-msvqbp6k.png?format=webp&width=1600"
    },
    {
        id: 3,
        name: "Pace Motion",
        category: "Running",
        price: 559000,
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 4,
        name: "Cloud Sprint",
        category: "Running",
        price: 729000,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 5,
        name: "Road Runner X",
        category: "Running",
        price: 679000,
        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=800&q=85"
    },

    // LIFESTYLE
    {
        id: 6,
        name: "Street Classic",
        category: "Lifestyle",
        price: 499000,
        image: "https://media.maxfashion.com/i/max/VS701-23001BLACKMEDIUM-VS701-23001-MXSS24042924_01-2100.jpg"
    },
    {
        id: 7,
        name: "Mono Essential",
        category: "Lifestyle",
        price: 529000,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 8,
        name: "Retro Low",
        category: "Lifestyle",
        price: 579000,
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 9,
        name: "Urban Vintage",
        category: "Lifestyle",
        price: 619000,
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 10,
        name: "Daily Form",
        category: "Lifestyle",
        price: 549000,
        image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=800&q=85"
    },

    // BASKET
    {
        id: 11,
        name: "Court High",
        category: "Basket",
        price: 799000,
        image: "https://sneakerpolitics.com/cdn/shop/articles/Del_Sol-6530.jpg"
    },
    {
        id: 12,
        name: "Dunk Street",
        category: "Basket",
        price: 749000,
        image: "https://contents.mediadecathlon.com/p2067212/k%24cb8febde8771670d18f089225c40b95c/picture.jpg"
    },
    {
        id: 13,
        name: "Jump Pro",
        category: "Basket",
        price: 829000,
        image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 14,
        name: "Air Court",
        category: "Basket",
        price: 879000,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 15,
        name: "Hoop Legacy",
        category: "Basket",
        price: 759000,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=85&v=2"
    },

    // CASUAL
    {
        id: 16,
        name: "Daily Canvas",
        category: "Casual",
        price: 329000,
        image: "https://gunriseonline.in/assets/images/myproduct/1767295198-6956c8de56f79.png"
    },
    {
        id: 17,
        name: "Weekend Walk",
        category: "Casual",
        price: 389000,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85&v=3"
    },
    {
        id: 18,
        name: "Urban Ease",
        category: "Casual",
        price: 419000,
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=85&v=2"
    },
    {
        id: 19,
        name: "Canvas Walk",
        category: "Casual",
        price: 349000,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=85&v=2"
    },
    {
        id: 20,
        name: "Easy Move",
        category: "Casual",
        price: 399000,
        image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=800&q=85&v=2"
    },

    // FORMAL
    {
        id: 21,
        name: "Leather Oxford",
        category: "Formal",
        price: 899000,
        image: "https://cdn.shopify.com/s/files/1/0976/1305/4258/files/Oxfords.png?v=1777198802"
    },
    {
        id: 22,
        name: "Classic Derby",
        category: "Formal",
        price: 849000,
        image: "https://stanleyandcooper.com/cdn/shop/files/20260126_1655_ImageGeneration_remix_01kfy4tz5bf9x9ajsx5nvhwm6y_1.png?v=1769465212&width=2048"
    },
    {
        id: 23,
        name: "Office Leather",
        category: "Formal",
        price: 929000,
        image: "https://godfathershoes.ph/cdn/shop/files/DSCF0023_1_94cf7086-bf60-4186-be59-964d73eaa49b.jpg?v=1779432673&width=1500"
    },
    {
        id: 24,
        name: "Oxford Prime",
        category: "Formal",
        price: 999000,
        image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 25,
        name: "Executive Leather",
        category: "Formal",
        price: 949000,
        image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=85"
    }
];



/* =========================================
   2. FORMAT HARGA
========================================= */

function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);
}


/* =========================================
   3. NOTIFIKASI
========================================= */

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}


/* =========================================
   4. NAVIGASI
========================================= */

const pageNames = [
  "home",
  "koleksi",
  "tentang",
  "kontak",
  "keranjang",
  "checkout"
];

function navigateTo(page) {
  if (!pageNames.includes(page)) return;

  if (page === "checkout" && cart.length === 0) {
    showToast("Keranjang masih kosong!");
    return;
  }

  if (location.hash !== "#" + page) {
    history.pushState(null, "", "#" + page);
  }

  showPage(page);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showPage(page) {
  document.querySelectorAll(".page").forEach(section => {
    section.classList.remove("active");
  });

  const target = document.getElementById(page);

  if (target) {
    target.classList.add("active");
  }

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + page
    );
  });

  const nav = document.querySelector(".nav");

  if (nav) nav.classList.remove("open");

  if (page === "keranjang") renderCart();
  if (page === "checkout") renderCheckout();
}

function handleNavigation() {
  let page = location.hash.replace("#", "") || "home";

  if (!pageNames.includes(page)) {
    page = "home";
  }

  showPage(page);
}

window.addEventListener("hashchange", handleNavigation);
window.addEventListener("popstate", handleNavigation);


/* =========================================
   5. MENU MOBILE
========================================= */

const menuToggle = document.getElementById("menuToggle");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    document.querySelector(".nav").classList.toggle("open");
  });
}


/* =========================================
   6. SLIDER
========================================= */

const slides = [
  {
    image: products[0].image,
    title: "Running Collection"
  },
  {
    image: products[3].image,
    title: "Lifestyle Collection"
  },
  {
    image: products[6].image,
    title: "Basketball Collection"
  }
];

let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;

  const image = document.getElementById("heroImage");
  const title = document.getElementById("heroTitle");

  if (image) image.src = slides[currentSlide].image;
  if (title) title.textContent = slides[currentSlide].title;

  document.querySelectorAll("#sliderDots button").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });
}

function changeSlide(direction) {
  showSlide(currentSlide + direction);
}

function createDots() {
  const container = document.getElementById("sliderDots");

  if (!container) return;

  container.innerHTML = slides.map((slide, index) => `
    <button
      class="${index === 0 ? "active" : ""}"
      onclick="showSlide(${index})"
      aria-label="Slide ${index + 1}">
    </button>
  `).join("");
}

createDots();

setInterval(() => {
  const home = document.getElementById("home");

  if (home && home.classList.contains("active")) {
    changeSlide(1);
  }
}, 6000);


/* =========================================
   7. KARTU PRODUK
========================================= */

function productCard(product) {
  return `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='https://placehold.co/600x500/f0eee8/252722?text=VELORA';">

        <span class="product-tag">${product.tag}</span>
      </div>

      <div class="product-info">
        <p class="product-category">${product.category}</p>

        <h3>${product.name}</h3>

        <p class="product-description">
          ${product.description}
        </p>

        <p class="product-price">
          ${formatRupiah(product.price)}
        </p>

        <div class="size-selector">
          <label for="size-${product.id}">Pilih Ukuran</label>

          <select id="size-${product.id}" class="size-select">
            <option value="">Pilih ukuran</option>
            ${Array.from({ length: 10 }, (_, i) => i + 36)
              .map(size => `<option value="${size}">EU ${size}</option>`)
              .join("")}
          </select>
        </div>

        <button class="add-cart" onclick="addToCart(${product.id})">
          Tambah ke Keranjang
        </button>
      </div>
    </article>
  `;
}


/* =========================================
   8. PRODUK UNGGULAN
========================================= */

function renderFeatured() {
  const container = document.getElementById("featuredProducts");

  if (!container) return;

  container.innerHTML = products
    .slice(0, 4)
    .map(productCard)
    .join("");
}

renderFeatured();


/* =========================================
   9. FILTER DAN PENCARIAN
========================================= */

let selectedCategory = "Semua";

function renderProducts() {
  const container = document.getElementById("allProducts");

  if (!container) return;

  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");

  const search = searchInput.value.toLowerCase().trim();
  const sort = sortSelect.value;

  let filtered = products.filter(product => {
    const matchSearch =
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    const matchCategory =
      selectedCategory === "Semua" ||
      product.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  if (sort === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  document.getElementById("resultCount").textContent =
    `${filtered.length} produk ditemukan`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <h3>Produk tidak ditemukan</h3>
        <p>Coba kata kunci atau kategori lainnya.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(productCard).join("");
}

document.getElementById("searchInput")
  .addEventListener("input", renderProducts);

document.getElementById("sortSelect")
  .addEventListener("change", renderProducts);

document.querySelectorAll(".category-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-btn").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    selectedCategory = button.dataset.category;

    renderProducts();
  });
});

function filterCategory(category) {
  selectedCategory = category;

  document.querySelectorAll(".category-btn").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === category
    );
  });

  const searchInput = document.getElementById("searchInput");

  if (searchInput) searchInput.value = "";

  renderProducts();
  navigateTo("koleksi");
}

renderProducts();


/* =========================================
   10. KERANJANG
========================================= */

let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("veloraCart")) || [];
} catch (error) {
  cart = [];
}

function saveCart() {
  localStorage.setItem("veloraCart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const countElement = document.getElementById("cartCount");

  if (!countElement) return;

  const count = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  countElement.textContent = count;
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  const sizeSelect = document.getElementById(`size-${id}`);

  if (!product || !sizeSelect) return;

  const selectedSize = sizeSelect.value;

  if (!selectedSize) {
    showToast("Pilih ukuran sepatu terlebih dahulu.");
    sizeSelect.focus();
    return;
  }

  const existing = cart.find(item =>
    item.id === id && String(item.size) === selectedSize
  );

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      size: selectedSize,
      quantity: 1
    });
  }

  saveCart();

  showToast(
    `${product.name} ukuran EU ${selectedSize} ditambahkan.`
  );
}

function changeQuantity(id, size, amount) {
  const item = cart.find(product =>
    product.id === id &&
    String(product.size) === String(size)
  );

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product =>
      !(product.id === id &&
        String(product.size) === String(size))
    );
  }

  saveCart();
  renderCart();
}

function removeFromCart(id, size) {
  cart = cart.filter(item =>
    !(item.id === id &&
      String(item.size) === String(size))
  );

  saveCart();
  renderCart();

  showToast("Produk dihapus dari keranjang.");
}

function getCartTotal() {
  return cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}


/* =========================================
   11. TAMPILAN KERANJANG
========================================= */

function renderCart() {
  const container = document.getElementById("cartItems");
  const totalElement = document.getElementById("cartTotal");

  if (!container || !totalElement) return;

  totalElement.textContent = formatRupiah(getCartTotal());

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <h3>Keranjang masih kosong</h3>
        <p>Pilih sepatu yang kamu inginkan.</p>

        <button class="btn-primary" onclick="navigateTo('koleksi')">
          Lihat Koleksi
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-row">
      <img src="${item.image}" alt="${item.name}">

      <div class="cart-product">
        <h4>${item.name}</h4>
        <p>${formatRupiah(item.price)}</p>

        <small class="cart-size">
          Ukuran EU ${item.size}
        </small>
      </div>

      <div class="quantity">
        <button onclick="changeQuantity(${item.id}, '${item.size}', -1)">−</button>

        <span>${item.quantity}</span>

        <button onclick="changeQuantity(${item.id}, '${item.size}', 1)">+</button>
      </div>

      <button class="remove-btn"
        onclick="removeFromCart(${item.id}, '${item.size}')">
        Hapus
      </button>
    </div>
  `).join("");
}


/* =========================================
   12. CHECKOUT
========================================= */

function openCheckout() {
  if (cart.length === 0) {
    showToast("Keranjang masih kosong.");
    return;
  }

  navigateTo("checkout");
}

function renderCheckout() {
  const container = document.getElementById("checkoutItems");

  if (!container) return;

  container.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <div class="checkout-product-info">
        <span>${item.name} × ${item.quantity}</span>
        <small class="checkout-size">
          Ukuran EU ${item.size}
        </small>
      </div>

      <strong>
        ${formatRupiah(item.price * item.quantity)}
      </strong>
    </div>
  `).join("");

  document.getElementById("checkoutTotal").textContent =
    formatRupiah(getCartTotal());
}


/* =========================================
   13. MODAL PEMBELIAN BERHASIL
========================================= */

function createSuccessModal() {
  if (document.getElementById("successModal")) return;

  const modal = document.createElement("div");
  modal.id = "successModal";

  modal.innerHTML = `
    <div class="success-card">
      <div class="success-icon">✓</div>

      <h2>Pesanan Berhasil Dibuat</h2>

      <p class="success-message">
        Terima kasih telah berbelanja di VELORA.
        Detail pesanan kamu sudah dicatat.
      </p>

      <div class="success-details" id="successDetails"></div>

      <button class="btn-primary" id="successClose">
        Kembali ke Beranda
      </button>
    </div>
  `;

  document.body.appendChild(modal);

  document.getElementById("successClose").addEventListener("click", () => {
    modal.classList.remove("show");
    navigateTo("home");
  });
}

function showPurchaseSuccess(order) {
  createSuccessModal();

  const details = document.getElementById("successDetails");

  const rows = [
    ["Nomor Pesanan", order.orderNumber],
    ["Nama", order.name],
    ["Jumlah Produk", order.totalItems + " item"],
    [
      "Detail Produk",
      order.products.map(item =>
        `${item.name} (EU ${item.size}) × ${item.quantity}`
      ).join(", ")
    ],
    ["Total Pembayaran", formatRupiah(order.total)],
    ["Alamat", order.address]
  ];

  details.replaceChildren();

  rows.forEach(([label, value]) => {
    const paragraph = document.createElement("p");
    const strong = document.createElement("strong");

    strong.textContent = label + ": ";

    paragraph.appendChild(strong);
    paragraph.appendChild(document.createTextNode(value));

    details.appendChild(paragraph);
  });

  document.getElementById("successModal").classList.add("show");
}


/* =========================================
   14. PROSES PEMBELIAN
========================================= */

document.getElementById("checkoutForm")
  .addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
      showToast("Keranjang masih kosong.");
      navigateTo("koleksi");
      return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const note = document.getElementById("customerNote").value.trim();

    if (!name || !phone || !address) {
      showToast("Lengkapi informasi pengiriman.");
      return;
    }

    const totalItems = cart.reduce(
      (total, item) => total + item.quantity,
      0
    );

    const order = {
      orderNumber: "VLR-" + Date.now().toString().slice(-8),
      name,
      phone,
      address,
      note,
      totalItems,
      total: getCartTotal(),
      products: cart.map(item => ({ ...item })),
      date: new Date().toLocaleString("id-ID")
    };

    let orderHistory = [];

    try {
      orderHistory =
        JSON.parse(localStorage.getItem("veloraOrders")) || [];
    } catch (error) {
      orderHistory = [];
    }

    orderHistory.push(order);

    localStorage.setItem(
      "veloraOrders",
      JSON.stringify(orderHistory)
    );

    cart = [];
    saveCart();

    this.reset();

    showPurchaseSuccess(order);
  });


/* =========================================
   15. FORM KONTAK
========================================= */

document.getElementById("contactForm")
  .addEventListener("submit", function(event) {
    event.preventDefault();

    this.reset();

    showToast("Pesan berhasil dicatat. Terima kasih!");
  });


/* =========================================
   16. INISIALISASI
========================================= */

updateCartCount();
handleNavigation();
