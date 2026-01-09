// ===============================
//  CONFIG (GANTI NOMOR ADMIN WA)
// ===============================
const ADMIN_WA = "6285161456483"; // <-- GANTI (tanpa +)

// ========= MOCK DATA (bisa kamu edit kapan saja) =========
const MOCK = {
  stats: { active_member: 128, active_admin: 7 },

  gallery: [
    {
      id: "g1",
      category: "roblox",
      image_url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=70",
      caption: "Dirgahayu virtual bersama Reforge Team!"
    },
    {
      id: "g2",
      category: "ml",
      image_url: "https://images.unsplash.com/photo-1556438064-2d7646166914?auto=format&fit=crop&w=1200&q=70",
      caption: "Scrim night & strategy session bareng RFG!"
    },
    {
      id: "g3",
      category: "roblox",
      image_url: "https://images.unsplash.com/photo-1520975693416-35a5f4f7cd0f?auto=format&fit=crop&w=1200&q=70",
      caption: "Mini games + hangout komunitas RFG!"
    }
  ],

  awards: [
    { id: "a1", name: "Community Growth Milestone", year: 2025, description: "Pertumbuhan member aktif konsisten dan engagement tinggi." },
    { id: "a2", name: "Best Creative Documentation", year: 2025, description: "Dokumentasi event yang rapi, modern, dan enak dilihat." },
    { id: "a3", name: "Collaboration Highlight", year: 2026, description: "Kolaborasi prioritas dengan eksekusi profesional." }
  ],

  products: [
    { id: "p1", category: "joki_ml", title: "Jasa Joki Mobile Legends", icon: "🎮", description: "Push rank aman, cepat, dan terjadwal. Cocok untuk season goals.", cta_label: "Order / Contact" },
    { id: "p2", category: "joki_ff", title: "Jasa Joki Free Fire", icon: "🔥", description: "Rank up dengan sistem transparan dan komunikasi jelas.", cta_label: "Order / Contact" },
    { id: "p3", category: "editing", title: "Jasa Editing Konten", icon: "✂️", description: "Reels/TikTok/Shorts: cut, sync, subtitle, pacing modern.", cta_label: "Order / Contact" },
    { id: "p4", category: "cameramen_3d_salon", title: "Cameramen 3D Salon", icon: "📷", description: "Ambil footage 3D salon untuk showcase & promosi.", cta_label: "Order / Contact" },
    { id: "p5", category: "kebutuhan_editing", title: "Kebutuhan Editing", icon: "🧩", description: "Template, assets, dan motion pack sesuai kebutuhan.", cta_label: "Order / Contact" }
  ],

  calendarEvents: [
    { id: "c1", title: "RFG Roblox Community Event", start: "2026-01-10", kind: "EVENT" },
    { id: "c2", title: "RFG ML Custom Room", start: "2026-01-17", kind: "EVENT" },
    { id: "c3", title: "Available for Collaboration", start: "2026-01-24", kind: "AVAILABLE" }
  ]
};

// ========= DOM helpers =========
const $ = (id) => document.getElementById(id);

function animateCount(el, toValue, duration = 700) {
  const start = 0;
  const startTime = performance.now();
  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const current = Math.floor(start + (toValue - start) * progress);
    el.textContent = current;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function toWhatsApp(phoneNumber, message) {
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// ========= INIT =========
let galleryFilter = "all";
let productFilter = "all";

document.addEventListener("DOMContentLoaded", () => {
  AOS.init({ duration: 800, easing: "ease-out-cubic", once: true, offset: 60 });

  // hero intro
  gsap.fromTo("#heroTitle", { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" });

  $("yearNow").textContent = new Date().getFullYear();

  // initial render
  renderStats(MOCK.stats);
  renderGallery();
  renderAwards();
  renderProducts();
  initCalendar();

  // simulate stats update
  $("btnMockUpdate")?.addEventListener("click", () => {
    MOCK.stats.active_member += Math.floor(Math.random() * 15) + 1;
    MOCK.stats.active_admin += Math.random() > 0.7 ? 1 : 0;
    renderStats(MOCK.stats);
  });

  initGalleryFilters();
  initProductFilters();
});

function renderStats(stats) {
  animateCount($("statMember"), stats.active_member);
  animateCount($("statAdmin"), stats.active_admin);
  animateCount($("statMember2"), stats.active_member);
  animateCount($("statAdmin2"), stats.active_admin);
}

// ========= GALLERY =========
function initGalleryFilters() {
  const btns = document.querySelectorAll(".galleryFilter");
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      galleryFilter = btn.getAttribute("data-filter");

      btns.forEach((b) => {
        b.classList.remove("bg-rfgPurple", "text-white");
        b.classList.add("border", "border-gray-200");
      });
      btn.classList.add("bg-rfgPurple", "text-white");
      btn.classList.remove("border", "border-gray-200");

      renderGallery(true);
    });
  });
}

function renderGallery(withFade = false) {
  const grid = $("galleryGrid");
  const items = galleryFilter === "all"
    ? MOCK.gallery
    : MOCK.gallery.filter((x) => x.category === galleryFilter);

  if (withFade) grid.style.opacity = "0";

  setTimeout(() => {
    grid.innerHTML = items.map((item) => {
      const catLabel = item.category === "roblox" ? "Event Roblox" : "Event Mobile Legends";
      return `
        <article class="rounded-3xl bg-white shadow-soft border border-gray-100 overflow-hidden hover:-translate-y-0.5 transition-transform"
                 data-aos="fade-up">
          <div class="aspect-[16/10] bg-gray-50 overflow-hidden">
            <img src="${escapeHtml(item.image_url)}" alt="${escapeHtml(item.caption)}"
                 class="h-full w-full object-cover" loading="lazy"/>
          </div>
          <div class="p-5">
            <span class="text-xs font-semibold rounded-full px-3 py-1 bg-rfgOrange/10 text-rfgOrange">${catLabel}</span>
            <p class="mt-3 font-semibold text-rfgInk">${escapeHtml(item.caption)}</p>
          </div>
        </article>
      `;
    }).join("");

    grid.style.opacity = "1";
  }, withFade ? 140 : 0);
}

// ========= AWARDS =========
function renderAwards() {
  const grid = $("awardsGrid");
  grid.innerHTML = MOCK.awards.map((a) => `
    <article class="rounded-3xl bg-white shadow-soft border border-gray-100 p-6" data-aos="fade-up">
      <div class="flex items-start justify-between gap-4">
        <div>
          <h3 class="font-black text-rfgPurple text-lg">${escapeHtml(a.name)}</h3>
          <p class="text-sm text-gray-500 mt-1">${a.year}</p>
        </div>
        <div class="h-11 w-11 rounded-2xl bg-rfgOrange/10 flex items-center justify-center">
          <span class="text-rfgOrange text-lg">🏆</span>
        </div>
      </div>
      <p class="text-sm text-gray-700 mt-3 leading-relaxed">${escapeHtml(a.description)}</p>
    </article>
  `).join("");
}

// ========= PRODUCTS =========
function initProductFilters() {
  const btns = document.querySelectorAll(".productFilter");
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      productFilter = btn.getAttribute("data-pfilter");

      btns.forEach((b) => {
        b.classList.remove("bg-rfgOrange", "text-white");
        b.classList.add("border", "border-gray-200");
      });
      btn.classList.add("bg-rfgOrange", "text-white");
      btn.classList.remove("border", "border-gray-200");

      renderProducts(true);
    });
  });
}

function renderProducts(withFade = false) {
  const grid = $("productsGrid");
  const items = productFilter === "all"
    ? MOCK.products
    : MOCK.products.filter((x) => x.category === productFilter);

  if (withFade) grid.style.opacity = "0";

  setTimeout(() => {
    grid.innerHTML = items.map((p) => `
      <article class="rounded-3xl bg-white shadow-soft border border-gray-100 p-6 hover:-translate-y-0.5 transition-transform"
               data-aos="fade-up">
        <div class="flex items-start justify-between gap-4">
          <div class="h-12 w-12 rounded-2xl bg-rfgPurple/10 flex items-center justify-center">
            <span class="text-rfgOrange text-lg">${escapeHtml(p.icon || "✨")}</span>
          </div>
          <span class="text-xs font-semibold rounded-full px-3 py-1 bg-rfgOrange/10 text-rfgOrange">
            ${labelProductCategory(p.category)}
          </span>
        </div>

        <h3 class="mt-4 font-black text-rfgInk text-lg">${escapeHtml(p.title)}</h3>
        <p class="mt-2 text-sm text-gray-600 leading-relaxed">${escapeHtml(p.description)}</p>

        <button data-order="${escapeHtml(p.title)}"
          class="mt-5 inline-flex w-full items-center justify-center rounded-2xl px-5 py-3 font-semibold bg-rfgOrange text-white shadow-soft hover:opacity-95 rfg-focus-ring">
          ${escapeHtml(p.cta_label || "Order / Contact")}
        </button>
      </article>
    `).join("");

    grid.querySelectorAll("button[data-order]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const productName = btn.getAttribute("data-order");
        const msg =
`Halo Admin RFG, saya mau order.
Produk/Layanan: ${productName}

Nama:
Kontak (WA/IG):
Detail kebutuhan:
Budget (optional):
Deadline (optional):`;
        toWhatsApp(ADMIN_WA, msg);
      });
    });

    grid.style.opacity = "1";
  }, withFade ? 140 : 0);
}

function labelProductCategory(cat) {
  switch (cat) {
    case "joki_ml": return "Joki Mobile Legends";
    case "joki_ff": return "Joki Free Fire";
    case "editing": return "Jasa Editing";
    case "cameramen_3d_salon": return "Cameramen 3D Salon";
    case "kebutuhan_editing": return "Kebutuhan Editing";
    default: return "All Product";
  }
}

// ========= CALENDAR =========
function initCalendar() {
  const el = $("calendarEl");
  if (!el) return;

  const events = MOCK.calendarEvents.map((x) => {
    const isEvent = x.kind === "EVENT";
    return {
      id: x.id,
      title: x.title,
      start: x.start,
      allDay: true,
      backgroundColor: isEvent ? "rgba(109, 40, 217, 0.22)" : "rgba(17, 24, 39, 0.08)",
      borderColor: isEvent ? "rgba(109, 40, 217, 0.35)" : "rgba(17, 24, 39, 0.12)",
      textColor: "#111827",
    };
  });

  const calendar = new FullCalendar.Calendar(el, {
    initialView: "dayGridMonth",
    headerToolbar: { left: "prev,next today", center: "title", right: "dayGridMonth,listMonth" },
    events,
    selectable: false,
    editable: false,
    navLinks: false,
    height: "auto",
    fixedWeekCount: false,
    expandRows: false,
    dayMaxEvents: true,
    dayCellDidMount: function(arg) {
      if (arg.date.getDay() === 5) arg.el.classList.add("rfg-friday"); // Friday
    },
    eventClick: function(info) { info.jsEvent.preventDefault(); },
  });

  calendar.render();

  setTimeout(() => {
    const titleEl = el.querySelector(".fc-toolbar-title");
    if (titleEl) titleEl.classList.add("text-rfgPurple", "font-black");
  }, 50);
}
