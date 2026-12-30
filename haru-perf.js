/* Haru Ecosystem — Global Performance / Low-FX Mode (Chế độ máy yếu) */
(function () {
  const KEY = "haru_low_fx";

  const css = `
    html.low-fx *, html.low-fx *::before, html.low-fx *::after {
      animation: none !important;
      transition: none !important;
      scroll-behavior: auto !important;
    }
    html.low-fx header,
    html.low-fx .topbar,
    html.low-fx .modal-backdrop,
    html.low-fx .modal-card,
    html.low-fx .auth-card,
    html.low-fx .eco-card,
    html.low-fx .card,
    html.low-fx .glass,
    html.low-fx .product-card,
    html.low-fx .cat-showcase,
    html.low-fx .hub-card {
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }
    html.low-fx .glow-blob,
    html.low-fx .sparkles,
    html.low-fx .bg-grid,
    html.low-fx .hero-glow,
    html.low-fx canvas.matrix-bg,
    html.low-fx .sc-vinyl-glow,
    html.low-fx .sc-eq-bar {
      display: none !important;
    }
    html.low-fx .sc-bw,
    html.low-fx .sc-pop {
      opacity: 1 !important;
      filter: none !important;
      transform: none !important;
    }
    html.low-fx .mascot-sprite,
    html.low-fx #haruAiMascotSprite {
      filter: none !important;
    }
    .fx-toggle-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 36px;
      padding: 0 11px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: #cbd5e1;
      font-family: "JetBrains Mono", monospace;
      font-size: 0.72rem;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
    }
    .fx-toggle-btn:hover {
      border-color: rgba(56, 189, 248, 0.48);
      color: #ffffff;
    }
    html.low-fx .fx-toggle-btn {
      background: rgba(245, 158, 11, 0.15);
      border-color: rgba(245, 158, 11, 0.48);
      color: #fde68a;
    }
  `;

  const style = document.createElement("style");
  style.id = "haru-perf-style";
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  function isLowFx() {
    try { return localStorage.getItem(KEY) === "1"; } catch (_) { return false; }
  }

  function syncButtons() {
    const low = isLowFx();
    const en = (localStorage.getItem("haru_lang") || "vi") === "en";
    document.querySelectorAll("[data-fx-toggle]").forEach(btn => {
      btn.setAttribute("aria-pressed", low ? "true" : "false");
      btn.title = low
        ? (en ? "Low-FX Mode ON (click to restore animations)" : "Chế độ máy yếu ĐANG BẬT (bấm để bật lại hiệu ứng)")
        : (en ? "Effects ON (click for Low-FX mode)" : "Hiệu ứng đang bật (bấm để tắt cho máy yếu)");
      const lbl = btn.querySelector("[data-fx-label]");
      const ico = btn.querySelector("i");
      if (ico) ico.className = low ? "fa-solid fa-bolt" : "fa-solid fa-wand-magic-sparkles";
      if (lbl) lbl.textContent = low ? (en ? "Low FX" : "Máy yếu") : (en ? "FX: On" : "FX: Bật");
    });
  }

  function applyLowFx(val) {
    document.documentElement.classList.toggle("low-fx", !!val);
    syncButtons();
  }

  window.toggleHaruLowFx = function () {
    const next = !isLowFx();
    try { localStorage.setItem(KEY, next ? "1" : "0"); } catch (_) {}
    applyLowFx(next);
    if (typeof window.showToast === "function") {
      const en = (localStorage.getItem("haru_lang") || "vi") === "en";
      window.showToast(
        next
          ? (en ? "Low-FX Mode enabled (lighter & faster)" : "Đã bật Chế độ máy yếu (tắt hiệu ứng nặng)")
          : (en ? "Visual effects restored!" : "Đã bật lại hiệu ứng mượt mà!")
      );
    }
  };

  window.syncHaruLowFxButtons = syncButtons;

  // Apply immediately to avoid flash
  applyLowFx(isLowFx());
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncButtons);
  }
})();
