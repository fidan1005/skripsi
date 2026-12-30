/* PKKB website (dummy) – interaksi dasar tanpa dependensi */
(function () {
  "use strict";

  // ===== Konfigurasi (ganti dengan data asli sanggar) =====
  var SITE = {
    whatsapp: "6282324361533", // nomor WhatsApp pengurus, format internasional tanpa tanda +
    nama: "Sanggar Seni PKKB"
  };

  // ===== Data artikel contoh (ganti dengan tulisan asli) =====
  var ARTICLES = {
    erau: { tag: "Adat & Tradisi", title: "Mengenal Tradisi Erau Adat Kutai: Perayaan Budaya Tertua di Nusantara", body: ["Erau adalah upacara adat Kutai Kartanegara yang dikenal digelar di Tenggarong.", "[Isi artikel selengkapnya. Ganti dengan tulisan asli dari sanggar.]"] },
    jepen: { tag: "Seni Tari", title: "Tari Jepen Kutai: Harmoni Gerak Pesisir Mahakam dan Pengaruh Melayu", body: ["Tari Jepen termasuk kesenian Kutai yang masih dapat dinikmati hingga kini.", "[Isi artikel selengkapnya.]"] },
    mandau: { tag: "Kriya & Senjata", title: "Filosofi dan Proses Pembuatan Mandau Tradisional Kutai", body: ["[Ringkasan tentang bilah, ukiran, dan proses tempa tradisional.]", "[Isi artikel selengkapnya.]"] },
    pameran: { tag: "Agenda Tahunan Sanggar", title: "Pameran Bilah Nusantara: Merawat Warisan Kriya dan Tempa Tradisional", body: ["Pameran Bilah Nusantara merupakan agenda tahunan yang diinisiasi oleh Sanggar Seni Pandji Keroan Koetai Bersatoe (PKKB) di Samarinda.", "[Isi artikel selengkapnya.]"] },
    musik: { tag: "Musik Tradisional", title: "[Judul artikel tentang musik tradisional Kutai]", body: ["[Isi artikel selengkapnya.]"] },
    sejarah: { tag: "Sejarah", title: "[Judul artikel tentang sejarah negeri Kutai]", body: ["[Isi artikel selengkapnya.]"] },
    "festival-nasional": { tag: "Festival Nasional", title: "Festival Seni Samarinda & Jakarta", body: ["[Deskripsi festival, tahun, dan dokumentasi.]"] },
    "festival-bangkok": { tag: "Festival Internasional", title: "Festival Budaya Bangkok", body: ["Sanggar mengikuti festival di Bangkok, Thailand, sebanyak dua kali.", "[Deskripsi festival dan dokumentasi.]"] }
  };

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function waLink(text) { return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text); }

  // ===== Tahun pada footer =====
  qsa("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // ===== Menu navigasi (ponsel) =====
  var toggle = qs(".nav-toggle");
  var nav = qs("#nav-utama");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { toggle.click(); toggle.focus(); }
    });
  }

  // ===== Filter kategori (artikel dan galeri) =====
  qsa("[data-filter-group]").forEach(function (group) {
    var target = qs(group.getAttribute("data-filter-group"));
    if (!target) return;
    group.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      qsa("button[data-filter]", group).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      var f = btn.getAttribute("data-filter");
      qsa("[data-category]", target).forEach(function (item) {
        item.hidden = !(f === "semua" || item.getAttribute("data-category") === f);
      });
    });
  });

  // ===== Muat lebih banyak =====
  qsa("[data-load-more]").forEach(function (btn) {
    var target = qs(btn.getAttribute("data-load-more"));
    btn.addEventListener("click", function () {
      qsa(".is-extra[hidden]", target).forEach(function (el) { el.hidden = false; });
      btn.hidden = true;
    });
  });

  // ===== Modal detail artikel =====
  var modal = qs("#article-modal");
  var lastTrigger = null;
  function openArticle(id, trigger) {
    if (!modal || typeof modal.showModal !== "function") return;
    var a = ARTICLES[id] || { tag: "Artikel", title: "[Judul artikel]", body: ["[Isi artikel selengkapnya.]"] };
    qs("#modal-tag").textContent = a.tag;
    qs("#modal-title").textContent = a.title;
    qs("#modal-meta").textContent = SITE.nama + " Samarinda  •  Dokumentasi Budaya";
    var body = qs("#modal-body");
    body.innerHTML = "";
    a.body.forEach(function (t) { var p = document.createElement("p"); p.textContent = t; body.appendChild(p); });
    qs("#modal-wa").setAttribute("href", waLink("Halo " + SITE.nama + ", saya ingin bertanya tentang: " + a.title));
    lastTrigger = trigger || null;
    modal.showModal();
  }
  qsa("[data-open-article]").forEach(function (b) {
    b.addEventListener("click", function () { openArticle(b.getAttribute("data-open-article"), b); });
  });
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target.closest("[data-close]")) modal.close();
    });
    modal.addEventListener("close", function () { if (lastTrigger) lastTrigger.focus(); });
  }

  // ===== Kontak: pilihan keperluan dan tombol WhatsApp =====
  var needs = qs("[data-needs]");
  var waBtn = qs("#wa-chat");
  if (needs && waBtn) {
    var keperluan = "Pendaftaran Latihan";
    function updateWa() { waBtn.setAttribute("href", waLink("Halo " + SITE.nama + ", saya ingin bertanya tentang: " + keperluan)); }
    needs.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-need]");
      if (!btn) return;
      keperluan = btn.getAttribute("data-need");
      qsa("button[data-need]", needs).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      updateWa();
    });
    updateWa();
  }
})();
