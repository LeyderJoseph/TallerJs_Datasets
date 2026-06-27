"use strict";

/* =============================================
   DELICIAS DEL AYER — app.js
   Vanilla JS · sin frameworks
   ============================================= */

// ---- DATA ----
const PRODUCTOS = {
  calientes: [
    {
      id: "c1",
      nombre: "Croissant de Mantequilla",
      precio: "2.80",
      desc: "Laminado a mano con mantequilla de creamería. Capas crujientes, corazón suave y un aroma que llena el local.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjjbMs6sFKZMtj083cLoI3ZoJ4VKMPlGhWr-2raOFEO7nJRclCzDPXHVBZcTbxOInqisI0dPWXOpP30GTLY1gEpIZyI4Xe7X4wrWPoLbH5ABzFfEcRtGaihH5KF1G-XHaWDVlRanhXtiotiz_UFQW3-19eSKdSjqGqPeSd9e0tCi7TTOYbpO6H-v2i-K2-hTyKePJlVoge5a9B-TDRuaC5Tnfr3Y6s0jiSOwCDMG2ScX_YaauAwR4hSpEflP172pUBNawCuQ2L-Z8",
      ingredientes: ["Harina T55", "Mantequilla AOC", "Leche entera", "Levadura fresca"],
      tipo: "caliente",
      estrellas: 5
    },
    {
      id: "c2",
      nombre: "Roll de Canela Recién Horneado",
      precio: "3.50",
      desc: "Espiral de masa enriquecida, canela vietnamita y glaseado de queso crema. Caliente, pegajoso, perfecto.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDon0M4VSod0XVKcR4HtjOI1dl0iSjr1YR-T-laoWZTRnL3rI_gMR-HBXsl0YUlRysSgMlqGWvlSmg8NEN7SUSa1nOCvWEwMl82NbaKnnZmEQzEH8260uz8fUjooYzNXVoolffMQvfujPJq0YEOCaR7taSGTL8yg5Q1eF8Gjxug0aXUCf8jFaEEIOHq2x-paaakAOQtKSUjtNdTkLATOQGQAptsy3Sv6Gsi0dVl12H77YP81qmUo-ok6OLgVUS0r7-jW1MnXAlgfnQ",
      ingredientes: ["Masa brioche", "Canela vietnamita", "Azúcar moreno", "Queso crema"],
      tipo: "caliente",
      estrellas: 5
    },
    {
      id: "c3",
      nombre: "Pan de Chocolate",
      precio: "2.60",
      desc: "Napolitana hojaldrada con dos barritas de chocolate negro 72%. Clásico de la bollería francesa.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMbncYOUZAOvA8xWg5O_siIvEmi7lmn7YyWKarIhBrVim5EifXRFSJwQFY0AlwZseCShcG7Q-Y-ljzPBXb-RvD-tJI4E0AD1xYoarWJ8u2YU_tYFyKRV519Cdue0td3wmqerlC2G80KZHh82WqT_qE8VgU_jLcbmlZxKECQBQdjsM0TdqjeqTKWrBI2wFDk2bfSbWIEmf8fLQQz16BOLuxFUvjRQWu0jORPy8MjsiSuyIrgvzyCJh8eQ44PJYIYnfWUysuVk-H5Ns",
      ingredientes: ["Masa hojaldre", "Chocolate negro 72%", "Mantequilla", "Yema de huevo"],
      tipo: "caliente",
      estrellas: 4
    },
    {
      id: "c4",
      nombre: "Quiche de Espinacas",
      precio: "4.20",
      desc: "Base de pasta brisa crujiente, relleno de espinacas frescas y ricotta. Horneada al momento.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvNJguZE9teYbM5JkbcRHCKZpzYJ-yUGEJ-YCspyBaQsQJcLyE5NcxjwuDdDeqT1IzhkNfis2fUC_W_3BJE32ZPNcWkdbybR4UNQ67P-NnnQhhzQwOrPWbbEvZpg2TDN4WrNgi1tl9H6IvFhpVeXTAmjOFmyWVp-cAgexMG5V3nHbM2tFiqtRe5RyhCGt7nM7NHPgKn4uSEEs8YONkXWjdMiSrxbTI6D4nPm_A4DvPZxMnqgUVZV8V3XJtc9Tj-I9Cptc4rdBK0Ug",
      ingredientes: ["Pasta brisa", "Espinacas frescas", "Ricotta", "Huevos camperos", "Nuez moscada"],
      tipo: "caliente",
      estrellas: 4
    },
    {
      id: "c5",
      nombre: "Pan de Campo",
      precio: "5.50",
      desc: "Hogaza de masa madre con fermentación de 72 horas. Corteza profunda, miga alveolada y sabor ácido equilibrado.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBVfPUJed_ZaOruDhnUZ5yMkqr-6MZKadWKdcgrSzohxnTrlY5xuq-5JGtKhgBuLhFyQoy2MoUzO--9JZaUz2VXN0hLirqAB6A9uK_bDypS2Ojy5CgXRtppNodb4JhaMHnFr5dCekEswgjc7x2E7t72w4FzHEtxGRh4fg3jvxq6dWLaUTbhLFnEyMA4cIf-i1x_cP_FO5_G4lR1ZMS7eyFDUqIeVRIS6kaBYJvW9jackIvBHBW6Zt0f3E1t_79y-avz5EC0RrmTULw",
      ingredientes: ["Harina integral", "Masa madre", "Agua de manantial", "Sal marina"],
      tipo: "caliente",
      estrellas: 5
    },
    {
      id: "c6",
      nombre: "Brioche Toastado",
      precio: "3.10",
      desc: "Rebanada gruesa de brioche dorado en plancha con mantequilla. Suave por dentro, caramelizado por fuera.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAb3USuluMj0hmADkHg_7ZRG0nvDqh8HFiE2dvHkkhr3a2i4QUF6EApVa-QgFqzAcZQxCXUeIrveJyHBQQIwLjtuB4PUSBfG1FYJX5WIGj43ABL3JUh9YSa7bNbQZTFtlO-TPZveF1OQjC3RQwvw2LhfKrb3jPkixBSV0XMGkozqMPbFmJ7PzjaAh2Sa-S7sSBO9fXfT5w2ciEPSVclIaifxIoWyj8QIAIZmZdw6uBaSkxRSmMm2O67HuB5ggd00E_I6R-N_jmLrn4",
      ingredientes: ["Brioche artesano", "Mantequilla normandía", "Azúcar vainillado"],
      tipo: "caliente",
      estrellas: 4
    }
  ],
  frios: [
    {
      id: "f1",
      nombre: "Hojaldre de Manzana",
      precio: "3.90",
      desc: "Manzanas golden caramelizadas sobre masa hojaldre crujiente con canela y azúcar turbinado.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB38H24f-u0Hyk19ivqsgBq94zL4-d7LyEqzP_szyD4v3_yLD4uaKZgefJqtmMZL2lIT12O2_HKkOVr10eNbN0N-ZOWohnYLGtha3gCsHyCVltcHrzoe-WX-g0f1S_aZqrj_RxzYRmPwNwuu40xAmBesnSZvv_D7xKZVvoMyLSw1Rz6TuTC1Dv4GdIYX7QQuxmN_S0pETH63Jlg1ICdqQzDI7BftOasw5OmNXPUrdW1PcEiFz3UM1Ey5ve3HRAW3zh6o07ALqHT9L4",
      ingredientes: ["Hojaldre", "Manzana golden", "Canela", "Azúcar turbinado"],
      tipo: "frío",
      estrellas: 5
    },
    {
      id: "f2",
      nombre: "Trufas de Cacao",
      precio: "4.80",
      desc: "Ganache de chocolate negro 80% rebozada en cacao en polvo puro. Caja de 4 unidades.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuALBJ5htU756iQjcWMsJJF_eJreeCKvg-3jbAP2h92fqUe5tH8O5B5oabqe24ykSbbDSO57Hv__BYmnoojGAnjBJDFe489DaCHSR73U0ZGSw2AKRo1RdjVL6VLNtN1cMdfxzF8vB1geecABCJc3XcScc6d4geMDbHyS3RExK7ouRj604NFxIKh2lVGiljzRPQhuQ4iJYLyaMCFR2xGapf6PswdYNZL929WHudgZm1Y4vFbgPaLr8V7U4JOYEMaObfFWi6XG__PD1e4",
      ingredientes: ["Chocolate negro 80%", "Nata fresca", "Mantequilla", "Cacao puro"],
      tipo: "frío",
      estrellas: 5
    },
    {
      id: "f3",
      nombre: "Tarta de Frambuesa",
      precio: "5.20",
      desc: "Base de masa sablée, crema pastelera de vainilla y frambuesas frescas de temporada. Porción individual.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuADNgJiFasLt8ytGm5Twx6Ezg3Xbyj-Ijv8-GBMXpTzQLPeTdKfu_jbNsXXfqoYqkySHUiVlS7rYQ1Kr2LYfIzST50QjzD7JXLeuWQRg7yczp3CJm_I-OIxZkzyfrDtfUUaioHaJEZ_oXcK4I2G_6B1u6SvGBTf8eIHXTsXff6mT9ChQ42mvbV7oOK1eMjz5Gfp0bmoxmdNSvOlu7ADQkpNRdl6j5X4DauWygBwZwD_9Cbm8OHiGvRfxv30EIumuf9XQElYtqkn2ts",
      ingredientes: ["Masa sablée", "Crema de vainilla", "Frambuesas frescas", "Brillo de albaricoque"],
      tipo: "frío",
      estrellas: 5
    },
    {
      id: "f4",
      nombre: "Éclair de Café",
      precio: "3.70",
      desc: "Pasta choux esponjosa rellena de crema de café de especialidad y bañada en fondant brillante.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXOAp72cvf_dpX-Zw1VR_WCFoAqNzFDclIy7OdLJpI-NhgQbTzgTXO0so4CYzKaod_VJnhuHmYyhUCeLXjKdgvv9w90con92BreWkqTQ9ib0KPTNuorWLpew8y8RoCPa_FLk5AJU6nXwBQ4A40t6cd7yQ1QPdXcO8n9bz8D5Tp0zfqcd-b9m17070rm3x0_09dNDR_kMnOFnn5LPSsTfG0Y8byHBcxP2RJF2c9hGzsA2UV7cG6KzLUM_WQEXNiuS4pLGEg0jeb-is",
      ingredientes: ["Pasta choux", "Café de especialidad", "Crema pastelera", "Fondant"],
      tipo: "frío",
      estrellas: 4
    },
    {
      id: "f5",
      nombre: "Ensaimada Mallorquina",
      precio: "3.30",
      desc: "Espiral etérea de masa enriquecida con manteca de cerdo ibérico. Receta tradicional de Mallorca.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCSl5eD2-gl6DO6Xj5nGJKCSuJsa4Lsod6_YhMlWRAGR6MbWZFJx_D-mjliUhvtQMWbEOJ4qB4LfrDzYUJTA44TIhR-X8ikCL9bWqRqUFXe_eA50_2AlDmeXc1FdV1wjDtkMK-p5N6ReA0KBu9fGB4D8M3QCXMAnAIIMftfpE0raTF4YOQRpyTn0scuvCkJSVW0pkNbpkgF4CJ0OEKMGFcDMsC2dVryAeV4aDQzNJnoln6fE0LYwB8lQXkCIJrnvesmFTgfWfcIcXY",
      ingredientes: ["Harina de fuerza", "Manteca ibérica", "Azúcar glass", "Huevos"],
      tipo: "frío",
      estrellas: 4
    },
    {
      id: "f6",
      nombre: "Financier de Almendra",
      precio: "2.90",
      desc: "Bizcocho húmedo de mantequilla tostada y almendra molida. Crujiente por fuera, fundente por dentro.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9fb2gWlxL0x6mskQcW03WuXvqdcocTjJuByLb6OB6eduoO71C_EYtLqi2w9Dn9BJRp0jIr_q_c5oC3T1muVcQT1HZQCONJ73g_JsiIK5gSbpE5lU_Ro99E9e-apFKviXxXqvwToLss-7y59S5wBLrCJEz1gaWHJx5mIOXCn_ZumocTNxmiwZvTnbFK0vDwkdBhpbEXoC2jJLf2rgktjX1VDScuIEo47GyhWH44D2RxrvPuO-53qgPlTWhA5aw-dWqJK4l_M85Nco",
      ingredientes: ["Almendra molida", "Mantequilla noisette", "Clara de huevo", "Harina"],
      tipo: "frío",
      estrellas: 5
    }
  ]
};

const RESENAS_INICIALES = [
  { nombre: "Ana M.", estrellas: 5, texto: "El croissant más bueno que he probado en mi vida. Ya no puedo ir a otra panadería." },
  { nombre: "Carlos R.", estrellas: 5, texto: "El pan de masa madre es extraordinario. Se nota que está hecho con tiempo y amor." },
  { nombre: "Laura S.", estrellas: 5, texto: "El roll de canela es adictivo. Lo pido cada sábado y nunca me decepciona." },
  { nombre: "Miguel T.", estrellas: 4, texto: "Ambiente precioso y todo muy rico. La tarta de frambuesa es una obra de arte." },
  { nombre: "Elena P.", estrellas: 5, texto: "Cada visita es un placer. Los ingredientes se notan de calidad superior." },
  { nombre: "David F.", estrellas: 5, texto: "Por fin una panadería que sabe a lo que tenía que saber el pan cuando era niño." }
];

// ---- STATE ----
let currentPage = "inicio";
let previousMenuPage = "menu-calientes";
let cart = JSON.parse(localStorage.getItem("dda_cart") || "[]");
let currentProductoId = null;
let qtyValue = 1;
let selectedStars = 0;
let resenas = JSON.parse(localStorage.getItem("dda_resenas") || JSON.stringify(RESENAS_INICIALES));
let sheetsCargado = false; // bandera: true cuando el sheet ya respondió al menos una vez

// ---- DOM REFS ----
const $app         = document.getElementById("app");
const $sideMenu    = document.getElementById("side-menu");
const $menuOpenBtn = document.getElementById("menu-open-btn");
const $sideClose   = document.getElementById("side-menu-close");
const $sideOverlay = document.getElementById("side-menu-overlay");
const $bottomNav   = document.getElementById("bottom-nav");
const $cartBtn     = document.getElementById("cart-btn");
const $cartCount   = document.getElementById("cart-count");
const $cartToast   = document.getElementById("cart-toast");
const $cartToastMsg= document.getElementById("cart-toast-msg");

// ---- NAVIGATION ----
function navigateTo(page) {
  // Hide current
  document.querySelectorAll(".page.active").forEach(p => p.classList.remove("active"));
  // Show new
  const target = document.getElementById(`page-${page}`);
  if (!target) return;
  target.classList.add("active");
  target.scrollIntoView({ behavior: "instant" });
  window.scrollTo(0, 0);
  currentPage = page;

  // Update active states
  updateNavActive(page);

  // Render page content if needed
  if (page === "menu-frios")       renderProductos("frios-products", PRODUCTOS.frios);
  if (page === "menu-calientes")   renderProductos("calientes-products", PRODUCTOS.calientes);
  if (page === "resenas")          renderSkeletonResenas(); // muestra skeleton mientras llega el sheet
}

function updateNavActive(page) {
  // Desktop nav
  document.querySelectorAll(".topbar-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === page);
  });
  // Side nav
  document.querySelectorAll(".side-nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === page);
  });
  // Bottom nav
  document.querySelectorAll(".bottom-nav__item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === page);
  });
}

// ---- SIDE MENU ----
function openSideMenu() { $sideMenu.classList.remove("hidden"); }
function closeSideMenu() { $sideMenu.classList.add("hidden"); }

$menuOpenBtn.addEventListener("click", openSideMenu);
$sideClose.addEventListener("click", closeSideMenu);
$sideOverlay.addEventListener("click", closeSideMenu);

document.querySelectorAll(".side-nav-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const page = link.dataset.page;
    closeSideMenu();
    setTimeout(() => navigateTo(page), 100);
  });
});

// ---- DESKTOP NAV ----
document.querySelectorAll(".topbar-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    navigateTo(link.dataset.page);
  });
});

// ---- BOTTOM NAV ----
document.querySelectorAll(".bottom-nav__item").forEach(btn => {
  btn.addEventListener("click", () => navigateTo(btn.dataset.page));
});

// ---- HERO BUTTONS ----
document.querySelectorAll("[data-page]").forEach(el => {
  if (el.tagName === "BUTTON") {
    el.addEventListener("click", () => {
      const page = el.dataset.page;
      if (page) navigateTo(page);
    });
  }
});

// ---- RENDER PRODUCTS ----
function renderProductos(containerId, productos) {
  const container = document.getElementById(containerId);
  if (!container || container.dataset.rendered) return;
  container.dataset.rendered = "1";

  container.innerHTML = productos.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-card__img">
        <img src="${p.img}" alt="${p.nombre}" loading="lazy">
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name">${p.nombre}</h3>
        <p class="product-card__desc">${p.desc}</p>
        <div class="product-card__footer">
          <span class="product-card__price">€${p.precio}</span>
          <button class="product-card__add" data-id="${p.id}" aria-label="Ver detalle">
            <span class="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>
    </article>
  `).join("");

  // Click on card → detalle
  container.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", () => {
      const id = card.dataset.id;
      mostrarDetalle(id);
    });
  });
}

// ---- FEATURED PRODUCTS (inicio) ----
function renderFeatured() {
  const featured = [
    PRODUCTOS.calientes[1], // roll canela
    PRODUCTOS.frios[2],     // tarta frambuesa
    PRODUCTOS.calientes[0], // croissant
    PRODUCTOS.frios[0]      // hojaldre manzana
  ];
  const container = document.getElementById("featured-products");
  if (!container) return;
  container.innerHTML = featured.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-card__img">
        <img src="${p.img}" alt="${p.nombre}" loading="lazy">
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name">${p.nombre}</h3>
        <p class="product-card__desc">${p.desc}</p>
        <div class="product-card__footer">
          <span class="product-card__price">€${p.precio}</span>
          <button class="product-card__add" data-id="${p.id}" aria-label="Ver detalle">
            <span class="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>
    </article>
  `).join("");
  container.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", () => mostrarDetalle(card.dataset.id));
  });
}

// ---- DETALLE PRODUCTO ----
function getProductoById(id) {
  return [...PRODUCTOS.calientes, ...PRODUCTOS.frios].find(p => p.id === id);
}

function mostrarDetalle(id) {
  const p = getProductoById(id);
  if (!p) return;
  currentProductoId = id;
  qtyValue = 1;

  // Track which menu we came from
  if (currentPage === "menu-frios" || currentPage === "menu-calientes") {
    previousMenuPage = currentPage;
  } else {
    previousMenuPage = p.tipo === "frío" ? "menu-frios" : "menu-calientes";
  }

  // Fill data
  document.getElementById("detalle-img").src   = p.img;
  document.getElementById("detalle-img").alt   = p.nombre;
  document.getElementById("detalle-nombre").textContent = p.nombre;
  document.getElementById("detalle-precio").textContent = `€${p.precio}`;
  document.getElementById("detalle-desc").textContent   = p.desc;
  document.getElementById("detalle-badge").textContent  = p.tipo === "frío" ? "🧊 Frío" : "🔥 Caliente";
  document.getElementById("detalle-stars").textContent  = "★".repeat(p.estrellas) + "☆".repeat(5 - p.estrellas);
  document.getElementById("qty-val").textContent = "1";

  const $ingList = document.getElementById("detalle-ingredientes");
  $ingList.innerHTML = p.ingredientes.map(i => `<li>${i}</li>`).join("");

  // Related products
  const all = p.tipo === "frío" ? PRODUCTOS.frios : PRODUCTOS.calientes;
  const related = all.filter(r => r.id !== p.id).slice(0, 4);
  const $related = document.getElementById("related-products");
  $related.innerHTML = related.map(r => `
    <article class="product-card" data-id="${r.id}">
      <div class="product-card__img">
        <img src="${r.img}" alt="${r.nombre}" loading="lazy">
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name">${r.nombre}</h3>
        <p class="product-card__desc">${r.desc}</p>
        <div class="product-card__footer">
          <span class="product-card__price">€${r.precio}</span>
          <button class="product-card__add" aria-label="Ver">
            <span class="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>
    </article>
  `).join("");
  $related.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", () => mostrarDetalle(card.dataset.id));
  });

  navigateTo("detalle");
}

// Qty controls
document.getElementById("qty-minus").addEventListener("click", () => {
  if (qtyValue > 1) {
    qtyValue--;
    document.getElementById("qty-val").textContent = qtyValue;
  }
});
document.getElementById("qty-plus").addEventListener("click", () => {
  qtyValue++;
  document.getElementById("qty-val").textContent = qtyValue;
});

// Add to cart
document.getElementById("add-to-cart-btn").addEventListener("click", () => {
  const p = getProductoById(currentProductoId);
  if (!p) return;
  for (let i = 0; i < qtyValue; i++) {
    cart.push({ id: p.id, nombre: p.nombre, precio: p.precio });
  }
  localStorage.setItem("dda_cart", JSON.stringify(cart));
  updateCartCount();
  showToast(`${p.nombre} añadido al carrito`);
});

// Back button
document.getElementById("back-btn").addEventListener("click", () => {
  navigateTo(previousMenuPage);
});

// ---- CART ----
function updateCartCount() {
  const count = cart.length;
  $cartCount.textContent = count;
  $cartCount.classList.toggle("hidden", count === 0);
}

function showToast(msg) {
  $cartToast.classList.remove("hidden");
  $cartToastMsg.textContent = msg;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => $cartToast.classList.add("show"));
  });
  setTimeout(() => {
    $cartToast.classList.remove("show");
    setTimeout(() => $cartToast.classList.add("hidden"), 300);
  }, 2500);
}

$cartBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Tu carrito está vacío");
  } else {
    showToast(`${cart.length} producto${cart.length > 1 ? "s" : ""} en el carrito`);
  }
});

// ---- RESEÑAS: SKELETON (se muestra mientras carga el sheet) ----
function renderSkeletonResenas() {
  const container = document.getElementById("reviews-grid");
  if (!container) return;
  // Si el sheet ya respondió al menos una vez, no mostrar skeleton
  // para evitar el flash de datos incorrectos
  if (sheetsCargado) return;
  // Muestra 3 tarjetas vacías animadas mientras llega el fetch
  container.innerHTML = Array(3).fill(`
    <div class="review-card review-card--skeleton">
      <div class="review-card__header">
        <div class="skeleton-circle"></div>
        <div style="flex:1">
          <div class="skeleton-line" style="width:60%"></div>
          <div class="skeleton-line" style="width:40%;margin-top:6px"></div>
        </div>
      </div>
      <div class="skeleton-line" style="width:100%;margin-top:12px"></div>
      <div class="skeleton-line" style="width:80%;margin-top:8px"></div>
    </div>
  `).join("");
}

// ---- RESEÑAS (localStorage) — solo se usa como fallback si el sheet falla ----
function renderResenas() {
  const container = document.getElementById("reviews-grid");
  if (!container) return;
  container.innerHTML = resenas.map(r => `
    <div class="review-card">
      <div class="review-card__header">
        <div class="review-card__avatar">${r.nombre.charAt(0)}</div>
        <div>
          <p class="review-card__name">${r.nombre}</p>
          <div class="stars" style="font-size:.8rem">${"★".repeat(r.estrellas)}${"☆".repeat(5 - r.estrellas)}</div>
        </div>
      </div>
      <p class="review-card__text">${r.texto}</p>
    </div>
  `).join("");
}

// ---- RESEÑAS DESDE GOOGLE SHEETS ----
// Esta función es llamada por consumo_api.js cada 5 segundos
// con los datos frescos del sheet: { nombre, foto, estrellas, texto }
function renderResenasSheets(datos) {
  const container = document.getElementById("reviews-grid");
  if (!container) return;
  sheetsCargado = true; // el sheet ya respondió: bloquea el skeleton en navegaciones futuras

  container.innerHTML = datos.map(r => {
    const estrellas    = Number(r.estrellas) || 0;
    const estrellasOn  = "★".repeat(estrellas);
    const estrellasOff = "☆".repeat(5 - estrellas);

    // Si el sheet trae foto, usamos <img>; si no, mostramos la inicial
    const avatarHtml = r.foto
      ? `<img src="${r.foto}" alt="${r.nombre}" class="review-card__avatar-img">`
      : `<div class="review-card__avatar">${r.nombre ? r.nombre.charAt(0) : "?"}</div>`;

    return `
      <div class="review-card">
        <div class="review-card__header">
          ${avatarHtml}
          <div>
            <p class="review-card__name">${r.nombre || "Anónimo"}</p>
            <div class="stars" style="font-size:.8rem">${estrellasOn}${estrellasOff}</div>
          </div>
        </div>
        <p class="review-card__text">${r.texto || ""}</p>
      </div>
    `;
  }).join("");
}

// Review Modal
const $reviewModal     = document.getElementById("review-modal");
const $openReviewForm  = document.getElementById("open-review-form");
const $closeReviewModal= document.getElementById("close-review-modal");
const $modalBackdrop   = document.getElementById("modal-backdrop");
const $starPicker      = document.getElementById("star-picker");
const $submitReview    = document.getElementById("submit-review");

function openReviewModal() { $reviewModal.classList.remove("hidden"); }
function closeReviewModal() { $reviewModal.classList.add("hidden"); resetReviewForm(); }

$openReviewForm.addEventListener("click", openReviewModal);
$closeReviewModal.addEventListener("click", closeReviewModal);
$modalBackdrop.addEventListener("click", closeReviewModal);

// Star picker
$starPicker.querySelectorAll(".star-pick").forEach(star => {
  star.addEventListener("click", () => {
    selectedStars = parseInt(star.dataset.val, 10);
    $starPicker.querySelectorAll(".star-pick").forEach((s, i) => {
      s.classList.toggle("active", i < selectedStars);
    });
  });
  star.addEventListener("mouseenter", () => {
    const hoverVal = parseInt(star.dataset.val, 10);
    $starPicker.querySelectorAll(".star-pick").forEach((s, i) => {
      s.style.color = i < hoverVal ? "#c0835a" : "";
    });
  });
  star.addEventListener("mouseleave", () => {
    $starPicker.querySelectorAll(".star-pick").forEach((s, i) => {
      s.style.color = "";
      s.classList.toggle("active", i < selectedStars);
    });
  });
});

$submitReview.addEventListener("click", () => {
  const nombre = document.getElementById("review-name").value.trim();
  const texto  = document.getElementById("review-text").value.trim();
  if (!nombre) { alert("Por favor escribe tu nombre."); return; }
  if (selectedStars === 0) { alert("Por favor elige una puntuación."); return; }
  if (!texto) { alert("Por favor escribe tu comentario."); return; }

  const nuevaResena = { nombre, estrellas: selectedStars, texto };
  resenas.unshift(nuevaResena);
  localStorage.setItem("dda_resenas", JSON.stringify(resenas));
  closeReviewModal();
  renderResenas();
  showToast("¡Gracias por tu reseña!");
});

function resetReviewForm() {
  document.getElementById("review-name").value = "";
  document.getElementById("review-text").value = "";
  selectedStars = 0;
  $starPicker.querySelectorAll(".star-pick").forEach(s => {
    s.classList.remove("active");
    s.style.color = "";
  });
}

// ---- INIT ----
function init() {
  renderFeatured();
  renderProductos("calientes-products", PRODUCTOS.calientes);
  renderProductos("frios-products", PRODUCTOS.frios);
  updateCartCount();
  navigateTo("inicio");
}

init();