/* =========================================================
   Depot Second Glow — Interactions
   ========================================================= */

// ---------- Catalogue de produits ----------
const PRODUCTS = [
  // Vêtements
  { id: 1, cat: "vetements", name: "Robe florale d'été", desc: "Taille S, coton léger, état impeccable", price: 18, old: 45, tag: "promo", icon: "👗" },
  { id: 2, cat: "vetements", name: "Veste en jean oversize", desc: "Taille M, coupe vintage, très bon état", price: 25, old: null, tag: "new", icon: "🧥" },
  { id: 3, cat: "vetements", name: "Pull en maille beige", desc: "Taille L, laine douce, parfait pour l'automne", price: 22, old: 55, tag: "promo", icon: "🧶" },
  { id: 4, cat: "vetements", name: "Chemise blanche cintrée", desc: "Taille S, coton, état neuf", price: 14, old: null, tag: null, icon: "👚" },
  { id: 5, cat: "vetements", name: "Pantalon taille haute", desc: "Taille 38, tissu fluide, très bon état", price: 19, old: 40, tag: null, icon: "👖" },
  { id: 6, cat: "vetements", name: "Blazer noir élégant", desc: "Taille M, parfait pour le travail", price: 30, old: 70, tag: "promo", icon: "🧥" },
  { id: 7, cat: "vetements", name: "Short en lin blanc", desc: "Taille M, frais et léger", price: 12, old: null, tag: "new", icon: "🩳" },
  { id: 8, cat: "vetements", name: "Robe longue bohème", desc: "Taille S, motif floral, état excellent", price: 28, old: 60, tag: null, icon: "👗" },

  // Accessoires
  { id: 9, cat: "accessoires", name: "Sac à main cuir marron", desc: "Vintage, très bon état, bandoulière", price: 35, old: 80, tag: "promo", icon: "👜" },
  { id: 10, cat: "accessoires", name: "Ceinture en cuir tressé", desc: "Taille ajustable, couleur camel", price: 10, old: null, tag: null, icon: "🪢" },
  { id: 11, cat: "accessoires", name: "Lunettes de soleil rondes", desc: "Style rétro, verres UV400", price: 12, old: 25, tag: "new", icon: "🕶️" },
  { id: 12, cat: "accessoires", name: "Collier doré fin", desc: "Acier inoxydable, hypoallergénique", price: 8, old: null, tag: null, icon: "📿" },
  { id: 13, cat: "accessoires", name: "Sac banane noir", desc: "Tissu imperméable, pratique et tendance", price: 15, old: 30, tag: "promo", icon: "👛" },
  { id: 14, cat: "accessoires", name: "Foulard en soie", desc: "Motif élégant, couleurs douces", price: 11, old: null, tag: null, icon: "🧣" },

  // Maison
  { id: 15, cat: "maison", name: "Vase en céramique", desc: "Couleur terracotta, style bohème", price: 16, old: 35, tag: "promo", icon: "🏺" },
  { id: 16, cat: "maison", name: "Coussin déco velours", desc: "45x45 cm, couleur blush", price: 12, old: null, tag: "new", icon: "🛋️" },
  { id: 17, cat: "maison", name: "Bougie parfumée vanille", desc: "Longue durée, parfum délicat", price: 9, old: 18, tag: null, icon: "🕯️" },
  { id: 18, cat: "maison", name: "Plateau en bois", desc: "Service à dessert, finition naturelle", price: 14, old: null, tag: null, icon: "🍽️" },
  { id: 19, cat: "maison", name: "Cadre photo doré", desc: "Format 20x30 cm, style vintage", price: 13, old: 28, tag: "promo", icon: "🖼️" },
  { id: 20, cat: "maison", name: "Couverture en laine", desc: "Douce et chaude, couleur crème", price: 24, old: null, tag: "new", icon: "🛏️" },

  // Meubles
  { id: 21, cat: "meubles", name: "Table d'appoint scandinave", desc: "Bois clair, très bon état", price: 45, old: 90, tag: "promo", icon: "🪑" },
  { id: 22, cat: "meubles", name: "Chaise en rotin", desc: "Assise confortable, style bohème", price: 38, old: null, tag: "new", icon: "💺" },
  { id: 23, cat: "meubles", name: "Étagère murale", desc: "Bois et métal, 3 niveaux", price: 30, old: 65, tag: null, icon: "📚" },
  { id: 24, cat: "meubles", name: "Miroir rond doré", desc: "Diamètre 60 cm, déco murale", price: 40, old: null, tag: "promo", icon: "🪞" },

  // Chaussures
  { id: 25, cat: "chaussures", name: "Baskets blanches", desc: "Taille 38, cuir, très bon état", price: 28, old: 60, tag: "promo", icon: "👟" },
  { id: 26, cat: "chaussures", name: "Sandales en cuir", desc: "Taille 39, plates, confortables", price: 18, old: null, tag: "new", icon: "👡" },
  { id: 27, cat: "chaussures", name: "Bottines noires", desc: "Taille 37, talon bloc, élégantes", price: 32, old: 70, tag: null, icon: "🥾" },
  { id: 28, cat: "chaussures", name: "Mocassins camel", desc: "Taille 40, cuir souple", price: 26, old: null, tag: null, icon: "👞" },

  // Beauté
  { id: 29, cat: "beaute", name: "Crème hydratante visage", desc: "Flacon neuf, non ouvert, 50ml", price: 12, old: 24, tag: "promo", icon: "🧴" },
  { id: 30, cat: "beaute", name: "Palette de fards à paupières", desc: "12 couleurs, peu utilisée", price: 14, old: null, tag: "new", icon: "🎨" },
];

const CAT_LABELS = {
  vetements: "Vêtements",
  accessoires: "Accessoires",
  maison: "Maison",
  meubles: "Meubles",
  chaussures: "Chaussures",
  beaute: "Beauté",
};

// ---------- État ----------
const state = {
  filter: "all",
  search: "",
  sort: "recent",
  visibleCount: 8,
};

const grid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const searchInput = document.getElementById("searchInput");
const searchForm = document.getElementById("searchForm");
const filtersEl = document.getElementById("filters");
const sortSelect = document.getElementById("sortSelect");
const mainNav = document.getElementById("mainNav");
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const yearEl = document.getElementById("year");

// ---------- Rendu ----------
function getFilteredProducts() {
  let list = PRODUCTS.slice();

  if (state.filter !== "all") {
    list = list.filter((p) => p.cat === state.filter);
  }

  if (state.search.trim()) {
    const q = state.search.toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        CAT_LABELS[p.cat].toLowerCase().includes(q)
    );
  }

  switch (state.sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "name":
      list.sort((a, b) => a.name.localeCompare(b.name, "fr"));
      break;
    default:
      list.sort((a, b) => b.id - a.id);
  }

  return list;
}

function tagBadge(tag) {
  if (tag === "promo") return `<span class="product-tag promo">-50%</span>`;
  if (tag === "new") return `<span class="product-tag">Nouveau</span>`;
  return "";
}

function renderProducts() {
  const list = getFilteredProducts();
  const shown = list.slice(0, state.visibleCount);

  if (shown.length === 0) {
    grid.innerHTML = "";
    emptyState.hidden = false;
    loadMoreBtn.hidden = true;
    return;
  }

  emptyState.hidden = true;
  grid.innerHTML = shown
    .map(
      (p) => `
    <div class="col-6 col-md-4 col-xl-3" data-cat="${p.cat}">
      <article class="product-card card h-100">
        <div class="product-media card-img-top">
          ${tagBadge(p.tag)}
          <span>${p.icon}</span>
        </div>
        <div class="product-body card-body">
          <span class="product-cat">${CAT_LABELS[p.cat]}</span>
          <h3 class="product-name card-title">${p.name}</h3>
          <p class="product-desc card-text">${p.desc}</p>
          <div class="product-foot mt-auto">
            <span class="product-price">${p.price} €${p.old ? `<span class="old">${p.old} €</span>` : ""}</span>
            <a href="https://instagram.com/depot_second_glow" target="_blank" rel="noopener" class="product-btn btn btn-sm btn-primary">Commander</a>
          </div>
        </div>
      </article>
    </div>`
    )
    .join("");

  loadMoreBtn.hidden = shown.length >= list.length;
}

// ---------- Filtres & recherche ----------
function setFilter(filter) {
  state.filter = filter;
  state.visibleCount = 8;

  document.querySelectorAll(".chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.filter === filter);
  });
  document.querySelectorAll(".category-card").forEach((c) => {
    c.classList.toggle("active", c.dataset.filter === filter);
  });

  renderProducts();
  document.getElementById("nouveautes").scrollIntoView({ behavior: "smooth", block: "start" });
}

filtersEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  setFilter(btn.dataset.filter);
});

document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => setFilter(card.dataset.filter));
});

document.querySelectorAll('[data-filter="all"]').forEach((el) => {
  el.addEventListener("click", () => setFilter("all"));
});

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  state.search = searchInput.value;
  state.visibleCount = 8;
  renderProducts();
  document.getElementById("nouveautes").scrollIntoView({ behavior: "smooth", block: "start" });
});

searchInput.addEventListener("input", () => {
  state.search = searchInput.value;
  state.visibleCount = 8;
  renderProducts();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  renderProducts();
});

loadMoreBtn.addEventListener("click", () => {
  state.visibleCount += 8;
  renderProducts();
});

// ---------- Menu mobile (Bootstrap Collapse) ----------
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.bootstrap && mainNav.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(mainNav).hide();
    }
  });
});

// ---------- Lien actif au scroll ----------
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 120;
  let current = "";
  sections.forEach((sec) => {
    if (sec.offsetTop <= scrollPos) current = sec.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
});

// ---------- Formulaire de contact ----------
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("cfName").value.trim();
  const email = document.getElementById("cfEmail").value.trim();
  const msg = document.getElementById("cfMsg").value.trim();

  if (!name || !email || !msg) return;

  // Simulation d'envoi (à remplacer par un vrai backend / service email)
  formNote.hidden = false;
  contactForm.reset();
  setTimeout(() => (formNote.hidden = true), 5000);
});

// ---------- Année footer ----------
yearEl.textContent = new Date().getFullYear();

// ---------- Initialisation ----------
renderProducts();
