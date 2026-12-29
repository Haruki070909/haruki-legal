/* ==========================================================================
   HARU AI CHIBI PIXEL MASCOT COMPANION — Haru Ecosystem
   Frameless floating transparent chibi pixel-art Haru sprite + minimal
   side speech pill ("need support ?") + smart bilingual VI/EN AI chat drawer.
   ========================================================================== */
(function () {
  if (window.__HARU_AI_MASCOT_LOADED__) return;
  window.__HARU_AI_MASCOT_LOADED__ = true;

  const isSubdir = /\/(rublox|haquiz)\//i.test(window.location.pathname);
  const ROOT = isSubdir ? "../" : "./";
  const SPRITE_URL = ROOT + "haru-chibi-mascot.png";

  function getLang() {
    const htmlLang = (document.documentElement.lang || "").toLowerCase();
    if (htmlLang.startsWith("en")) return "en";
    if (htmlLang.startsWith("vi")) return "vi";
    const saved = (localStorage.getItem("haruki_lang") || localStorage.getItem("haruki_dash_lang") || "vi").toLowerCase();
    return saved.startsWith("en") ? "en" : "vi";
  }

  /* ==================== KNOWLEDGE & CONVERSATION ENGINE ==================== */
  function buildReply(rawText, lang) {
    const q = (rawText || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const vi = lang !== "en";

    if (/(robux|shop|store|mua|nap|sepay|vietqr|nitro|netflix|spotify|chatgpt|youtube|gia|rate|via|stock)/.test(q)) {
      return {
        emote: "✨",
        text: vi
          ? "Ở <strong>Haru Store</strong> có sẵn <strong>27 gói</strong> (Discord Nitro, Netflix, Spotify, ChatGPT, YouTube...) thanh toán tự động <strong>SePay VietQR 24/7</strong>, cộng thêm bảng <strong>Robux Live</strong> cập nhật kho &amp; rate USD/VNĐ theo thời gian thực luôn nha!"
          : "<strong>Haru Store</strong> offers <strong>27 automated plans</strong> (Discord Nitro, Netflix, Spotify, ChatGPT, YouTube) via <strong>24/7 SePay VietQR</strong>, plus a live <strong>Robux Showroom</strong> with real-time stock &amp; USD/VND rates!",
        actions: [
          { label: vi ? "Mở Haru Store" : "Open Haru Store", href: ROOT + "shop.html", primary: true },
          { label: "Robux Live 24/7", href: ROOT + "shop.html?tab=robux" }
        ]
      };
    }

    if (/(rublox|hablox|roblox|multi|executor|standard|mac|macos|xattr|rust|afk|tile)/.test(q)) {
      return {
        emote: "⚡",
        text: vi
          ? "<strong>Rublox v4.8.4</strong> dùng lõi <strong>Native Rust (~2 MB RAM)</strong>, chạy mượt cả <strong>Windows 10/11</strong> lẫn <strong>macOS Universal (M1–M4 / Intel)</strong>! Miễn phí 4 tài khoản, có bản <em>Standard</em> (Zero-Injection sạch 100%) và <em>Executor</em> (Lua Script Manager + Autoexec). Trên macOS chỉ cần chạy <code>xattr -cr</code> ở trang Rublox là mở ngay!"
          : "<strong>Rublox v4.8.4</strong> runs on a lightweight <strong>Native Rust core (~2 MB RAM)</strong> for both <strong>Windows 10/11</strong> and <strong>macOS Universal (M1–M4 / Intel)</strong>! 4 free slots, clean <em>Standard</em> edition or <em>Executor</em> edition with Lua Script Manager.",
        actions: [
          { label: vi ? "Mở trang Rublox v4.8.4" : "Open Rublox v4.8.4", href: ROOT + "rublox/", primary: true },
          { label: "Win Standard (.zip)", href: "https://github.com/Haruki070909/haruki-legal/releases/download/hablox-v4.8.4/Rublox-Standard-v4.8.4.zip", ext: true }
        ]
      };
    }

    if (/(harumod|mod|nuke|honeypot|raid|ticket|log|bao mat|security|dashboard)/.test(q)) {
      return {
        emote: "🛡️",
        text: vi
          ? "<strong>HaruMod</strong> là lá chắn bảo mật Discord chạy 24/7 với <strong>Anti-Nuke</strong>, bẫy <strong>Honeypot</strong> tự khóa raid trong tích tắc, <strong>36 kênh Action Log</strong> và <strong>Ticket V2</strong> xuất transcript. Bạn chỉnh trực tiếp trên <strong>HaruMod Dashboard</strong> giao diện Obsidian mới nhé!"
          : "<strong>HaruMod</strong> protects your Discord server 24/7 with <strong>Anti-Nuke</strong>, instant <strong>Honeypot</strong> raid traps, <strong>36 Action Logs</strong>, and <strong>Ticket V2</strong> transcripts — all configurable live on the Obsidian Web Dashboard!",
        actions: [
          { label: "HaruMod Dashboard", href: ROOT + "dashboard.html", primary: true },
          { label: vi ? "Xem chi tiết HaruMod" : "Explore HaruMod", href: ROOT + "harumod.html" }
        ]
      };
    }

    if (/(harubot|nhac|music|fx|radio|fishing|cau ca|acs|level)/.test(q)) {
      return {
        emote: "🎵",
        text: vi
          ? "<strong>HaruBot v4 Ultra</strong> phát nhạc <strong>48kHz Opus</strong> với <strong>14 Studio FX</strong> (Bassboost, Nightcore, 8D...), Radio Top 50 VN 24/7, hệ thống <strong>ACS 1–20 Roles</strong> tự động và minigame <strong>Fishing RPG hơn 40 loài cá</strong> siêu cuốn!"
          : "<strong>HaruBot v4 Ultra</strong> streams <strong>48kHz Opus</strong> audio with <strong>14 Studio FX</strong>, 24/7 Radio, automatic <strong>ACS 1–20 Roles</strong>, and a <strong>40+ species Fishing RPG</strong>!",
        actions: [
          { label: vi ? "Xem HaruBot" : "Explore HaruBot", href: ROOT + "harubot.html", primary: true },
          { label: "Fishing RPG", href: ROOT + "fishing.html" }
        ]
      };
    }

    if (/(rejoin|cloudphone|ugphone|redfinger|ldcloud|hwid|termux|android)/.test(q)) {
      return {
        emote: "📱",
        text: vi
          ? "<strong>HR Rejoin</strong> dành riêng cho treo Roblox trên <strong>Cloudphone (UgPhone, Redfinger, LDCloud)</strong> với Watchdog 3 lớp tự vào lại, quản lý Key/HWID và <strong>Reset HWID 24/7</strong> trực tiếp trên Web Portal!"
          : "<strong>HR Rejoin</strong> is built for <strong>Android Cloudphones (UgPhone, Redfinger, LDCloud)</strong> with a 3-layer auto-rejoin watchdog, Key/HWID management, and <strong>24/7 Web HWID Reset</strong>!",
        actions: [
          { label: vi ? "Mở HR Rejoin Portal" : "Open HR Rejoin Portal", href: ROOT + "hr-rejoin.html", primary: true }
        ]
      };
    }

    if (/(haquiz|hoc|bai tap|toan|ly|hoa|anh|alt\+q|extension|quiz|study)/.test(q)) {
      return {
        emote: "📚",
        text: vi
          ? "<strong>Haquiz AI v1.3.0</strong> giúp giải nhanh Toán, Lý, Hóa, Anh chỉ bằng phím tắt <code>Alt+Q</code> / <code>Alt+A</code> ngay trên màn hình. Đăng nhập nhận ngay <strong>15 lượt miễn phí</strong>, hỗ trợ cả Desktop (.exe) lẫn Chrome Extension!"
          : "<strong>Haquiz AI v1.3.0</strong> solves Math, Physics, Chemistry, and English via instant <code>Alt+Q</code> / <code>Alt+A</code> overlays with <strong>15 free credits</strong> on Windows Desktop &amp; Chrome Extension!",
        actions: [
          { label: vi ? "Mở trang Haquiz AI" : "Open Haquiz AI", href: ROOT + "haquiz/", primary: true }
        ]
      };
    }

    if (/(harune|hifi|hi-fi|jam|karaoke|wave|dj)/.test(q)) {
      return {
        emote: "🎧",
        text: vi
          ? "<strong>Harune Hi-Fi</strong> là app nghe nhạc không quảng cáo chạy trên Cloudflare Edge 24/7: sân khấu <strong>Wave 60 FPS</strong>, <strong>AI DJ</strong>, <strong>Karaoke</strong> và <strong>phòng Jam</strong> nghe chung thời gian thực trên Web, iOS, Android và Windows!"
          : "<strong>Harune Hi-Fi</strong> is an ad-free 24/7 music app on Cloudflare Edge featuring a <strong>60 FPS Wave Stage</strong>, <strong>AI DJ</strong>, synced <strong>Karaoke</strong>, and real-time <strong>Jam Rooms</strong>!",
        actions: [
          { label: vi ? "Mở Harune Web App" : "Open Harune Web App", href: "https://haruki070909.github.io/harune/", primary: true, ext: true }
        ]
      };
    }

    if (/(garden|dream|owner|haruki|kino|discord|support|ho tro|lien he|chu|admin|tac gia)/.test(q)) {
      return {
        emote: "🦋",
        text: vi
          ? "<strong>Garden Of Dream</strong> là cộng đồng chính thức do <strong>Owner Haruki (@haruki_kino)</strong> sáng lập! Vào server để nhận hỗ trợ Ticket 24/7, nghe nhạc, săn giveaway và xem cập nhật trực tiếp nhé~"
          : "<strong>Garden Of Dream</strong> is the official community founded by <strong>Owner Haruki (@haruki_kino)</strong>! Join for 24/7 ticket support, Hi-Fi music rooms, giveaways, and early access updates!",
        actions: [
          { label: vi ? "Vào Garden Of Dream" : "Join Garden Of Dream", href: "https://discord.gg/gardenofdream", primary: true, ext: true },
          { label: "Owner Profile", href: "https://discord.com/users/1028500296059596961", ext: true }
        ]
      };
    }

    if (/(dieu khoan|phap ly|bao mat|terms|privacy|legal|hoan tien|refund|bao hanh|warranty)/.test(q)) {
      return {
        emote: "⚖️",
        text: vi
          ? "Toàn bộ 7 sản phẩm của Haru Ecosystem đều có <strong>Điều khoản Dịch vụ, Chính sách Bảo mật (Nghị định 13/2023)</strong> và quy định bảo hành/hoàn tiền minh bạch tại Trung Tâm Pháp Lý nhé!"
          : "All 7 Haru Ecosystem apps have transparent <strong>Terms of Service, Privacy Policies (Decree 13/2023)</strong>, and warranty/refund policies in the unified Legal Center!",
        actions: [
          { label: vi ? "Mở Trung Tâm Pháp Lý" : "Open Legal Center", href: ROOT + "legal.html", primary: true }
        ]
      };
    }

    if (/(xinh|de thuong|cute|yeu|iu|love|chao|hello|hi|hey|alo|la ai|who are you|ten gi|choc|gian|pout)/.test(q)) {
      const isTease = /(choc|gian|pout|yeu|iu|love|xinh|cute)/.test(q);
      return {
        emote: isTease ? "💢" : "💙",
        text: vi
          ? (isTease
              ? "Hmph! Đừng có khen hay chọc Haru nữa mà... ngại chết đi được! 😤 Thôi nói đi, bạn đang cần tìm <strong>Haru Store</strong>, tải <strong>Rublox</strong> hay cấu hình <strong>Bot Discord</strong> nào?"
              : "Chào bạn nha! Mình là <strong>Haru AI</strong> — linh vật trợ lý của <strong>Haru Ecosystem</strong> ✨ Bạn cứ hỏi mình về <em>Haru Store, Robux Live, Rublox, HaruBot, HaruMod, HR Rejoin, Haquiz</em> hay server <em>Garden Of Dream</em> nhé!")
          : (isTease
              ? "Hmph! Stop teasing Haru already... 😤 Anyway, tell me what you need: <strong>Haru Store</strong>, <strong>Rublox</strong>, or <strong>Discord Bots</strong>?"
              : "Hey there! I'm <strong>Haru AI</strong> — the chibi mascot assistant of <strong>Haru Ecosystem</strong> ✨ Ask me anything about <em>Haru Store, Robux Live, Rublox, HaruBot, HaruMod, HR Rejoin, Haquiz</em>, or <em>Garden Of Dream</em>!"),
        actions: [
          { label: "Haru Store", href: ROOT + "shop.html" },
          { label: "Garden Of Dream", href: "https://discord.gg/gardenofdream", ext: true }
        ]
      };
    }

    return {
      emote: "🦋",
      text: vi
        ? "Haru nghe rõ nè! Mình có thể chỉ nhanh giúp bạn về <strong>Haru Store (27 gói &amp; Robux Live)</strong>, <strong>Rublox v4.8.4 (Win/Mac)</strong>, <strong>HaruBot / HaruMod</strong>, <strong>HR Rejoin</strong>, <strong>Haquiz AI</strong> hoặc kết nối <strong>Garden Of Dream</strong>. Bạn bấm thử gợi ý bên dưới hoặc gõ tên app bạn cần nha!"
        : "Got it! I can instantly guide you to <strong>Haru Store (27 plans &amp; Robux Live)</strong>, <strong>Rublox v4.8.4 (Win/Mac)</strong>, <strong>HaruBot / HaruMod</strong>, <strong>HR Rejoin</strong>, <strong>Haquiz AI</strong>, or <strong>Garden Of Dream</strong>. Try a quick chip below or type any app name!",
      actions: [
        { label: "Haru Store", href: ROOT + "shop.html", primary: true },
        { label: "Rublox v4.8.4", href: ROOT + "rublox/" },
        { label: "Garden Of Dream", href: "https://discord.gg/gardenofdream", ext: true }
      ]
    };
  }

  /* ==================== INJECT STYLES ==================== */
  const style = document.createElement("style");
  style.id = "haru-ai-mascot-styles";
  style.textContent = `
    .haru-ai-root {
      position: fixed;
      right: 18px;
      bottom: 14px;
      z-index: 95;
      font-family: 'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 10px;
      pointer-events: none;
    }
    .haru-ai-root * { box-sizing: border-box; }

    /* Dock Row: Speech Pill on the Left + Frameless Floating Chibi on the Right */
    .haru-ai-dock {
      display: flex;
      align-items: center;
      gap: 8px;
      pointer-events: none;
    }

    /* Minimal Clean Shyun-Style Speech Pill */
    .haru-ai-bubble {
      pointer-events: auto;
      position: relative;
      padding: 9px 15px;
      border-radius: 14px 14px 3px 14px;
      background: rgba(16, 19, 29, 0.92);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(139, 216, 255, 0.34);
      color: #f8fafc;
      font-size: 0.84rem;
      font-weight: 700;
      letter-spacing: -0.01em;
      white-space: nowrap;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.56), 0 0 18px rgba(56, 189, 248, 0.12);
      cursor: pointer;
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, opacity 0.22s ease;
    }
    .haru-ai-bubble:hover {
      transform: translateY(-2px);
      border-color: rgba(56, 232, 212, 0.65);
    }
    .haru-ai-bubble.hidden {
      opacity: 0;
      pointer-events: none;
      transform: translateX(8px) scale(0.95);
    }

    /* Frameless Floating Chibi Sprite Button (NO Box!) */
    .haru-ai-launcher {
      pointer-events: auto;
      position: relative;
      background: transparent;
      border: 0;
      padding: 0;
      margin: 0;
      cursor: pointer;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      outline: none;
      -webkit-tap-highlight-color: transparent;
    }
    .haru-ai-sprite {
      height: 114px;
      width: auto;
      display: block;
      user-select: none;
      -webkit-user-drag: none;
      filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.62)) drop-shadow(0 0 16px rgba(56, 189, 248, 0.28));
      transform-origin: bottom center;
      animation: haruChibiIdle 3.2s ease-in-out infinite;
      transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), filter 0.22s ease;
    }
    .haru-ai-launcher:hover .haru-ai-sprite {
      animation-play-state: paused;
      transform: translateY(-5px) scale(1.06);
      filter: drop-shadow(0 12px 22px rgba(0, 0, 0, 0.68)) drop-shadow(0 0 24px rgba(56, 232, 212, 0.5));
    }
    .haru-ai-launcher:active .haru-ai-sprite {
      transform: translateY(1px) scale(0.95, 0.91);
    }
    @keyframes haruChibiIdle {
      0%, 100% { transform: translateY(0px) scale(1, 1); }
      50% { transform: translateY(-5px) scale(1.01, 1.02); }
    }

    /* Floating Emote Pop on Poke / Reply */
    .haru-ai-emote {
      position: absolute;
      top: -6px;
      right: 4px;
      font-size: 1.05rem;
      pointer-events: none;
      opacity: 0;
      transform: translateY(6px) scale(0.7);
      transition: opacity 0.22s ease, transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .haru-ai-emote.show {
      opacity: 1;
      transform: translateY(-6px) scale(1.08);
    }

    /* Chat Drawer Panel */
    .haru-ai-panel {
      pointer-events: auto;
      width: min(378px, calc(100vw - 24px));
      height: min(520px, calc(100vh - 148px));
      background: linear-gradient(180deg, rgba(13, 17, 27, 0.96) 0%, rgba(8, 10, 16, 0.98) 100%);
      backdrop-filter: blur(22px) saturate(140%);
      -webkit-backdrop-filter: blur(22px) saturate(140%);
      border: 1px solid rgba(139, 216, 255, 0.26);
      border-radius: 22px;
      box-shadow:
        0 32px 80px rgba(0, 0, 0, 0.84),
        0 0 44px rgba(56, 189, 248, 0.14),
        inset 0 1px 0 rgba(255, 255, 255, 0.09);
      display: none;
      flex-direction: column;
      overflow: hidden;
      transform-origin: bottom right;
    }
    .haru-ai-panel.open {
      display: flex;
      animation: haruPanelOpen 0.26s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes haruPanelOpen {
      from { opacity: 0; transform: translateY(14px) scale(0.95); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .haru-ai-head {
      padding: 12px 15px;
      background: linear-gradient(135deg, rgba(56, 189, 248, 0.15) 0%, rgba(45, 212, 191, 0.08) 100%);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .haru-ai-head-left {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .haru-ai-mini-box {
      width: 44px;
      height: 44px;
      border-radius: 14px;
      background: radial-gradient(circle at 50% 35%, rgba(56, 189, 248, 0.22), rgba(6, 8, 14, 0.85));
      border: 1px solid rgba(139, 216, 255, 0.38);
      overflow: hidden;
      padding: 2px 0 0;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: transform 0.15s ease;
    }
    .haru-ai-mini-box:active { transform: scale(0.9); }
    .haru-ai-mini-img {
      width: 42px;
      height: auto;
      display: block;
      object-fit: contain;
    }
    .haru-ai-name {
      font-size: 0.92rem;
      font-weight: 800;
      color: #ffffff;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .haru-ai-pill {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.59rem;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(56, 232, 212, 0.16);
      border: 1px solid rgba(56, 232, 212, 0.38);
      color: #5eead4;
      white-space: nowrap;
    }
    .haru-ai-sub {
      font-size: 0.71rem;
      color: #94a3b8;
      margin-top: 2px;
    }
    .haru-ai-head-btns {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .haru-ai-icon-btn {
      width: 30px;
      height: 30px;
      border-radius: 9px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      background: rgba(255, 255, 255, 0.05);
      color: #cbd5e1;
      cursor: pointer;
      display: grid;
      place-items: center;
      font-size: 0.78rem;
      transition: background 0.15s ease, color 0.15s ease;
    }
    .haru-ai-icon-btn:hover { background: rgba(255, 255, 255, 0.12); color: #ffffff; }

    /* Messages Stream */
    .haru-ai-msgs {
      flex: 1;
      overflow-y: auto;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 11px;
      scrollbar-width: thin;
      scrollbar-color: rgba(148, 163, 184, 0.25) transparent;
    }
    .haru-msg {
      max-width: 88%;
      padding: 10px 13px;
      border-radius: 15px;
      font-size: 0.82rem;
      line-height: 1.55;
      word-break: break-word;
    }
    .haru-msg.bot {
      align-self: flex-start;
      background: rgba(255, 255, 255, 0.045);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-bottom-left-radius: 5px;
      color: #e2e8f0;
    }
    .haru-msg.bot code {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.74rem;
      padding: 1px 5px;
      border-radius: 5px;
      background: rgba(56, 189, 248, 0.14);
      color: #7dd3fc;
    }
    .haru-msg.user {
      align-self: flex-end;
      background: linear-gradient(135deg, #38bdf8, #0284c7);
      color: #03131d;
      font-weight: 600;
      border-bottom-right-radius: 5px;
    }
    .haru-msg-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 9px;
    }
    .haru-msg-act {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 10px;
      border-radius: 9px;
      font-size: 0.73rem;
      font-weight: 700;
      text-decoration: none;
      white-space: nowrap;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.06);
      color: #e2e8f0;
      transition: background 0.15s ease, transform 0.15s ease;
    }
    .haru-msg-act:hover { background: rgba(255, 255, 255, 0.14); color: #ffffff; transform: translateY(-1px); }
    .haru-msg-act.primary {
      background: linear-gradient(135deg, #38bdf8, #2dd4bf);
      border-color: rgba(125, 211, 252, 0.5);
      color: #04131c;
    }
    .haru-msg-act.primary:hover { filter: brightness(1.07); color: #04131c; }

    /* Quick Prompt Chips */
    .haru-ai-chips {
      padding: 8px 14px 4px;
      display: flex;
      gap: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
    }
    .haru-ai-chips::-webkit-scrollbar { display: none; }
    .haru-chip {
      flex-shrink: 0;
      padding: 5px 10px;
      border-radius: 999px;
      background: rgba(56, 189, 248, 0.09);
      border: 1px solid rgba(56, 189, 248, 0.25);
      color: #bae6fd;
      font-size: 0.72rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
    }
    .haru-chip:hover {
      background: rgba(56, 189, 248, 0.2);
      border-color: rgba(56, 189, 248, 0.55);
      color: #ffffff;
    }

    /* Input Bar */
    .haru-ai-form {
      padding: 10px 12px 12px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .haru-ai-input {
      flex: 1;
      min-width: 0;
      padding: 9px 13px;
      border-radius: 12px;
      background: #06080e;
      border: 1px solid rgba(255, 255, 255, 0.11);
      color: #f8fafc;
      font-family: inherit;
      font-size: 0.82rem;
      outline: none;
      transition: border-color 0.16s ease, box-shadow 0.16s ease;
    }
    .haru-ai-input:focus {
      border-color: rgba(56, 189, 248, 0.6);
      box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.14);
    }
    .haru-ai-send {
      width: 38px;
      height: 38px;
      border-radius: 11px;
      border: 0;
      background: linear-gradient(135deg, #38bdf8, #2dd4bf);
      color: #04131c;
      font-weight: 800;
      cursor: pointer;
      display: grid;
      place-items: center;
      flex-shrink: 0;
      transition: transform 0.15s ease, filter 0.15s ease;
    }
    .haru-ai-send:hover { filter: brightness(1.08); transform: translateY(-1px); }

    @media (max-width: 560px) {
      .haru-ai-root { right: 10px; bottom: 10px; }
      .haru-ai-sprite { height: 88px; }
      .haru-ai-bubble { font-size: 0.76rem; padding: 7px 12px; }
    }
  `;
  document.head.appendChild(style);

  /* ==================== BUILD DOM ==================== */
  const root = document.createElement("div");
  root.className = "haru-ai-root";
  root.innerHTML = `
    <div id="haruAiPanel" class="haru-ai-panel" role="dialog" aria-label="Haru AI Mascot Chat">
      <div class="haru-ai-head">
        <div class="haru-ai-head-left">
          <button id="haruAiPokeBtn" type="button" class="haru-ai-mini-box" title="Chọc Haru!">
            <img src="${SPRITE_URL}" alt="Haru Chibi" class="haru-ai-mini-img" />
          </button>
          <div style="min-width:0;">
            <div class="haru-ai-name">
              <span>Haru AI</span>
              <span class="haru-ai-pill">CHIBI MASCOT</span>
            </div>
            <div id="haruAiSub" class="haru-ai-sub">Trợ lý linh vật · Trực tuyến 24/7</div>
          </div>
        </div>
        <div class="haru-ai-head-btns">
          <button id="haruAiClearBtn" type="button" class="haru-ai-icon-btn" title="Làm mới trò chuyện">↺</button>
          <button id="haruAiCloseBtn" type="button" class="haru-ai-icon-btn" title="Đóng">✕</button>
        </div>
      </div>
      <div id="haruAiMsgs" class="haru-ai-msgs"></div>
      <div id="haruAiChips" class="haru-ai-chips"></div>
      <form id="haruAiForm" class="haru-ai-form" autocomplete="off">
        <input id="haruAiInput" class="haru-ai-input" type="text" placeholder="Hỏi Haru về Shop, Rublox, Bot..." />
        <button class="haru-ai-send" type="submit" aria-label="Send">➤</button>
      </form>
    </div>

    <div class="haru-ai-dock">
      <button id="haruAiBubble" type="button" class="haru-ai-bubble">cần hỗ trợ gì nè?</button>
      <button id="haruAiLauncher" type="button" class="haru-ai-launcher" aria-label="Mở trò chuyện cùng Haru AI">
        <span id="haruAiEmote" class="haru-ai-emote">✨</span>
        <img src="${SPRITE_URL}" alt="Haru AI Chibi" class="haru-ai-sprite" />
      </button>
    </div>
  `;
  document.body.appendChild(root);

  const panel = document.getElementById("haruAiPanel");
  const launcher = document.getElementById("haruAiLauncher");
  const bubble = document.getElementById("haruAiBubble");
  const emoteEl = document.getElementById("haruAiEmote");
  const msgsEl = document.getElementById("haruAiMsgs");
  const chipsEl = document.getElementById("haruAiChips");
  const form = document.getElementById("haruAiForm");
  const input = document.getElementById("haruAiInput");
  const subEl = document.getElementById("haruAiSub");
  const pokeBtn = document.getElementById("haruAiPokeBtn");

  let pokeCount = 0;
  let emoteTimer = null;

  function popEmote(symbol) {
    if (!emoteEl) return;
    emoteEl.textContent = symbol || "✨";
    emoteEl.classList.add("show");
    if (emoteTimer) clearTimeout(emoteTimer);
    emoteTimer = setTimeout(() => emoteEl.classList.remove("show"), 1600);
  }

  function renderChipsAndCopy() {
    const vi = getLang() !== "en";
    subEl.textContent = vi ? "Trợ lý linh vật · Trực tuyến 24/7" : "Chibi Mascot Assistant · Online 24/7";
    input.placeholder = vi ? "Hỏi Haru về Shop, Rublox, Bot..." : "Ask Haru about Store, Rublox, Bots...";
    bubble.textContent = vi ? "cần hỗ trợ gì nè?" : "need support ?";

    const chips = vi
      ? ["Haru Store & Robux", "Tải Rublox v4.8.4", "HaruMod Dashboard", "HaruBot & Fishing", "Garden Of Dream"]
      : ["Haru Store & Robux", "Download Rublox", "HaruMod Dashboard", "HaruBot & Fishing", "Garden Of Dream"];

    chipsEl.innerHTML = "";
    chips.forEach((label) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "haru-chip";
      btn.textContent = label;
      btn.onclick = () => sendUserMessage(label);
      chipsEl.appendChild(btn);
    });
  }

  function appendMessage(role, html, actions) {
    const div = document.createElement("div");
    div.className = "haru-msg " + role;
    div.innerHTML = html;
    if (Array.isArray(actions) && actions.length) {
      const actWrap = document.createElement("div");
      actWrap.className = "haru-msg-actions";
      actions.forEach((a) => {
        const link = document.createElement("a");
        link.className = "haru-msg-act" + (a.primary ? " primary" : "");
        link.href = a.href;
        if (a.ext) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        link.textContent = a.label;
        actWrap.appendChild(link);
      });
      div.appendChild(actWrap);
    }
    msgsEl.appendChild(div);
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function resetChat() {
    msgsEl.innerHTML = "";
    const vi = getLang() !== "en";
    appendMessage(
      "bot",
      vi
        ? "Chào bạn nha! Mình là <strong>Haru AI</strong> — linh vật chibi của hệ sinh thái Haru ✨ Bạn cần xem <strong>Haru Store</strong>, tải <strong>Rublox v4.8.4</strong>, mở <strong>Dashboard</strong> hay vào <strong>Garden Of Dream</strong> cứ nhắn mình nhé!"
        : "Hi there! I'm <strong>Haru AI</strong> — the chibi mascot of Haru Ecosystem ✨ Ask me about <strong>Haru Store</strong>, <strong>Rublox v4.8.4</strong>, <strong>Dashboards</strong>, or <strong>Garden Of Dream</strong>!",
      [
        { label: "Haru Store", href: ROOT + "shop.html", primary: true },
        { label: "Garden Of Dream", href: "https://discord.gg/gardenofdream", ext: true }
      ]
    );
  }

  function sendUserMessage(text) {
    const clean = (text || "").trim();
    if (!clean) return;
    const esc = clean.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    appendMessage("user", esc);
    input.value = "";

    setTimeout(() => {
      const reply = buildReply(clean, getLang());
      popEmote(reply.emote || "✨");
      appendMessage("bot", reply.text, reply.actions);
    }, 280);
  }

  function togglePanel(forceState) {
    const willOpen = typeof forceState === "boolean" ? forceState : !panel.classList.contains("open");
    panel.classList.toggle("open", willOpen);
    bubble.classList.toggle("hidden", willOpen);
    if (willOpen) {
      renderChipsAndCopy();
      if (!msgsEl.children.length) resetChat();
      popEmote("✨");
      setTimeout(() => input.focus(), 120);
    }
  }

  launcher.addEventListener("click", () => togglePanel());
  bubble.addEventListener("click", () => togglePanel(true));
  document.getElementById("haruAiCloseBtn").addEventListener("click", () => togglePanel(false));
  document.getElementById("haruAiClearBtn").addEventListener("click", () => {
    resetChat();
    popEmote("✨");
  });
  pokeBtn.addEventListener("click", () => {
    pokeCount++;
    popEmote("💢");
    const vi = getLang() !== "en";
    const linesVi = [
      "Hmph! Sao lại chọc má Haru thế hả?! 😤",
      "Chọc nữa là Haru giận thật đó nha... hỏi việc chính đi nè! 💢",
      "Thôi được rồi, Haru không giận nữa~ Bạn cần giúp gì nào? ✨"
    ];
    const linesEn = [
      "Hmph! Why are you poking Haru's cheek?! 😤",
      "Keep poking and Haru is getting pouty... ask a question already! 💢",
      "Okay okay, Haru forgives you~ What do you need help with? ✨"
    ];
    const arr = vi ? linesVi : linesEn;
    appendMessage("bot", arr[(pokeCount - 1) % arr.length]);
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendUserMessage(input.value);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("open")) togglePanel(false);
  });

  const langObserver = new MutationObserver(() => renderChipsAndCopy());
  langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  renderChipsAndCopy();
})();
