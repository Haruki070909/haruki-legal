/* ==========================================================================
   HARU AI PIXEL MASCOT COMPANION — Haru Ecosystem
   Hand-crafted 24x24 pixel-art Haru sprite (sky-blue hair, side braid,
   teal butterfly clip, sapphire eyes, puff-sleeve dress) + smart bilingual
   VI/EN interactive AI chat assistant.
   ========================================================================== */
(function () {
  if (window.__HARU_AI_MASCOT_LOADED__) return;
  window.__HARU_AI_MASCOT_LOADED__ = true;

  // Resolve root path so the widget works on both root pages and /rublox/, /haquiz/
  const isSubdir = /\/(rublox|haquiz)\//i.test(window.location.pathname);
  const ROOT = isSubdir ? "../" : "./";

  function getLang() {
    const htmlLang = (document.documentElement.lang || "").toLowerCase();
    if (htmlLang.startsWith("en")) return "en";
    if (htmlLang.startsWith("vi")) return "vi";
    const saved = (localStorage.getItem("haruki_lang") || localStorage.getItem("haruki_dash_lang") || "vi").toLowerCase();
    return saved.startsWith("en") ? "en" : "vi";
  }

  /* ==================== 24x24 PIXEL-ART HARU SPRITE ==================== */
  // Palette faithfully matched to haru-avatar.webp
  const PAL = {
    ".": null,
    "O": "#18243a", // Deep navy-indigo outline
    "H": "#8bd8ff", // Main sky-blue hair
    "h": "#5cb8f5", // Shaded sky-blue hair
    "L": "#d8f3ff", // Bright ice-blue hair highlight
    "B": "#38e8d4", // Glowing teal butterfly wing
    "b": "#14b8a6", // Butterfly wing inner shade
    "W": "#ffffff", // Pure white sparkle / hairpin / eye shine
    "S": "#ffe4d6", // Fair warm skin
    "s": "#f5c2ad", // Skin shadow
    "P": "#fda4af", // Rosy cheek blush
    "E": "#1e3a8a", // Deep sapphire eye upper
    "e": "#38bdf8", // Bright sky eye lower
    "D": "#1e5670", // Deep teal princess dress
    "d": "#2d7596", // Lighter teal puff sleeve
    "R": "#bae6fd", // Ice-blue dress ruffle trim
    "A": "#ef4444", // Iconic tsundere red anger mark
    "M": "#9f4a54", // Cute mouth color
  };

  // Base 24x24 frame (head, braided sky-blue hair, butterfly clip, hairpins, puff-sleeve dress)
  const BASE_GRID = [
    "........................",
    "........OOOOOOO.........",
    "......OOHLLLLLHOO.......",
    "....OOOHHHHHLLHHHOO.....",
    "..OOOBBOHWWLHHHHHHHO....",
    ".OBBBOHOHHWWLHHHHHHHO...",
    ".OBbBOHOHHHLHHHHHHHHO...",
    "..OOOBOHhHHHHHHHHhHHO...",
    "...OOBOHhHSSSSSShHHHO...",
    "...OOOHhHSSSSSSSSHHHO...",
    "..OOhHHhHSOESSSOESHHHO..",
    "..OOHHHhHSWeSSSWWeSHHO..",
    "..OOhHHhHSPSMMMSPSHHHO..",
    "...OOHHhHSSssssSSHhHO...",
    "...OOhHhhOSSSSSSOOhHO...",
    "...OOHHhOORRRRRROOhHO...",
    "....OOhOOdDDDDDDdOOHO...",
    "....OHOOdDDSSSSDDdOO....",
    "....OHOORdDDDDDDdRO.....",
    ".....O..ODDRRRRDDO......",
    "........ODDRRRRDDO......",
    ".......OODDRRRRDDOO.....",
    "........OOOOOOOOOO......",
    "........................",
  ];

  function drawHaruPixel(canvas, mood, frameTick) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = 24, H = 24;
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    ctx.clearRect(0, 0, W, H);

    // Clone mutable grid
    const g = BASE_GRID.map((row) => row.split(""));

    // Butterfly wing subtle flutter on odd ticks
    if (frameTick % 2 === 1) {
      g[4][2] = "O"; g[4][3] = "B"; g[4][4] = "b";
      g[5][1] = "."; g[5][2] = "O"; g[5][3] = "B";
      g[6][1] = "."; g[6][2] = "O"; g[6][3] = "B";
    }

    // Expressions
    if (mood === "blink") {
      // Closed happy eyes
      g[10][10] = "S"; g[10][11] = "S"; g[10][15] = "S"; g[10][16] = "S";
      g[11][10] = "O"; g[11][11] = "O"; g[11][15] = "O"; g[11][16] = "O";
    } else if (mood === "pout") {
      // Iconic pouty cheeks + tiny red anger mark on top right!
      g[2][17] = "A"; g[2][19] = "A";
      g[3][18] = "A";
      g[4][17] = "A"; g[4][19] = "A";
      // Extra blush & pout mouth
      g[12][10] = "P"; g[12][11] = "P";
      g[12][15] = "P"; g[12][16] = "P";
      g[12][12] = "S"; g[12][13] = "M"; g[12][14] = "S";
    } else if (mood === "talk") {
      // Animated cute talking mouth
      if (frameTick % 2 === 0) {
        g[12][12] = "S"; g[12][13] = "M"; g[12][14] = "S";
        g[13][13] = "P";
      } else {
        g[12][12] = "M"; g[12][13] = "P"; g[12][14] = "M";
      }
    } else if (mood === "sparkle") {
      // Starlight happy eyes
      g[10][11] = "W"; g[10][16] = "W";
      g[11][10] = "e"; g[11][15] = "e";
      // Floating mini cyan butterfly top right
      g[3][20] = "B"; g[4][19] = "B"; g[4][21] = "B";
    } else {
      // Happy default smile
      g[12][12] = "S"; g[12][13] = "M"; g[12][14] = "S";
    }

    // Floating tiny ambient cyan butterfly particle bottom-right
    const fy = frameTick % 2 === 0 ? 18 : 17;
    g[fy][21] = "B";
    g[fy + 1][22] = "L";

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const ch = g[y][x];
        const color = PAL[ch];
        if (!color) continue;
        ctx.fillStyle = color;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  /* ==================== KNOWLEDGE & CONVERSATION ENGINE ==================== */
  function buildReply(rawText, lang) {
    const q = (rawText || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const vi = lang !== "en";

    // 1. Store / Robux / Buying / Payment
    if (/(robux|shop|store|mua|nap|sepay|vietqr|nitro|netflix|spotify|chatgpt|youtube|gia|rate|via|stock)/.test(q)) {
      return {
        mood: "sparkle",
        text: vi
          ? "Ở <strong>Haru Store</strong> có sẵn <strong>27 gói</strong> (Discord Nitro, Netflix, Spotify, ChatGPT, YouTube...) thanh toán tự động <strong>SePay VietQR 24/7</strong>, cộng thêm bảng <strong>Robux Live</strong> cập nhật kho & rate USD/VNĐ theo thời gian thực luôn nha!"
          : "<strong>Haru Store</strong> offers <strong>27 automated plans</strong> (Discord Nitro, Netflix, Spotify, ChatGPT, YouTube) via <strong>24/7 SePay VietQR</strong>, plus a live <strong>Robux Showroom</strong> with real-time stock & USD/VND rates!",
        actions: [
          { label: vi ? "Mở Haru Store" : "Open Haru Store", href: ROOT + "shop.html", primary: true },
          { label: "Robux Live 24/7", href: ROOT + "shop.html?tab=robux" }
        ]
      };
    }

    // 2. Rublox / Multi-account / macOS / Executor
    if (/(rublox|hablox|roblox|multi|executor|standard|mac|macos|xattr|rust|afk|tile)/.test(q)) {
      return {
        mood: "sparkle",
        text: vi
          ? "<strong>Rublox v4.8.4</strong> dùng lõi <strong>Native Rust (~2 MB RAM)</strong>, chạy mượt cả <strong>Windows 10/11</strong> lẫn <strong>macOS Universal (M1–M4 / Intel)</strong>! Miễn phí 4 tài khoản, có bản <em>Standard</em> (Zero-Injection sạch 100%) và <em>Executor</em> (Lua Script Manager + Autoexec). Trên macOS nếu gặp cảnh báo lần đầu, chỉ cần chạy <code>xattr -cr</code> ở trang Rublox là mở ngay!"
          : "<strong>Rublox v4.8.4</strong> runs on a lightweight <strong>Native Rust core (~2 MB RAM)</strong> for both <strong>Windows 10/11</strong> and <strong>macOS Universal (M1–M4 / Intel)</strong>! 4 free slots, clean <em>Standard</em> edition or <em>Executor</em> edition with Lua Script Manager.",
        actions: [
          { label: vi ? "Mở trang Rublox v4.8.4" : "Open Rublox v4.8.4", href: ROOT + "rublox/", primary: true },
          { label: "Win Standard (.zip)", href: "https://github.com/Haruki070909/haruki-legal/releases/download/hablox-v4.8.4/Rublox-Standard-v4.8.4.zip", ext: true }
        ]
      };
    }

    // 3. HaruMod / Anti-Nuke / Dashboard / Security
    if (/(harumod|mod|nuke|honeypot|raid|ticket|log|bao mat|security|dashboard)/.test(q)) {
      return {
        mood: "sparkle",
        text: vi
          ? "<strong>HaruMod</strong> là lá chắn bảo mật Discord chạy 24/7 với <strong>Anti-Nuke</strong>, bẫy <strong>Honeypot</strong> tự khóa raid trong tích tắc, <strong>36 kênh Action Log</strong> và <strong>Ticket V2</strong> xuất transcript. Bạn chỉnh toàn bộ trực tiếp trên <strong>HaruMod Dashboard</strong> giao diện Obsidian mới luôn nhé!"
          : "<strong>HaruMod</strong> protects your Discord server 24/7 with <strong>Anti-Nuke</strong>, instant <strong>Honeypot</strong> raid traps, <strong>36 Action Logs</strong>, and <strong>Ticket V2</strong> transcripts — all configurable live on the new Obsidian Web Dashboard!",
        actions: [
          { label: "HaruMod Dashboard", href: ROOT + "dashboard.html", primary: true },
          { label: vi ? "Xem chi tiết HaruMod" : "Explore HaruMod", href: ROOT + "harumod.html" }
        ]
      };
    }

    // 4. HaruBot / Music / Fishing RPG
    if (/(harubot|nhac|music|fx|radio|fishing|cau ca|acs|level)/.test(q)) {
      return {
        mood: "sparkle",
        text: vi
          ? "<strong>HaruBot v4 Ultra</strong> phát nhạc <strong>48kHz Opus</strong> với <strong>14 Studio FX</strong> (Bassboost, Nightcore, 8D...), Radio Top 50 VN 24/7, hệ thống <strong>ACS 1–20 Roles</strong> tự động và minigame <strong>Fishing RPG hơn 40 loài cá</strong> siêu cuốn!"
          : "<strong>HaruBot v4 Ultra</strong> streams <strong>48kHz Opus</strong> audio with <strong>14 Studio FX</strong>, 24/7 Radio, automatic <strong>ACS 1–20 Roles</strong>, and a <strong>40+ species Fishing RPG</strong>!",
        actions: [
          { label: vi ? "Xem HaruBot" : "Explore HaruBot", href: ROOT + "harubot.html", primary: true },
          { label: "Fishing RPG", href: ROOT + "fishing.html" }
        ]
      };
    }

    // 5. HR Rejoin / Cloudphone
    if (/(rejoin|cloudphone|ugphone|redfinger|ldcloud|hwid|termux|android)/.test(q)) {
      return {
        mood: "sparkle",
        text: vi
          ? "<strong>HR Rejoin</strong> dành riêng cho treo Roblox trên <strong>Cloudphone (UgPhone, Redfinger, LDCloud)</strong> với Watchdog 3 lớp tự vào lại, quản lý Key/HWID và <strong>Reset HWID 24/7</strong> trực tiếp trên Web Portal!"
          : "<strong>HR Rejoin</strong> is built for <strong>Android Cloudphones (UgPhone, Redfinger, LDCloud)</strong> with a 3-layer auto-rejoin watchdog, Key/HWID management, and <strong>24/7 Web HWID Reset</strong>!",
        actions: [
          { label: vi ? "Mở HR Rejoin Portal" : "Open HR Rejoin Portal", href: ROOT + "hr-rejoin.html", primary: true }
        ]
      };
    }

    // 6. Haquiz AI / Study
    if (/(haquiz|hoc|bai tap|toan|ly|hoa|anh|alt\+q|extension|quiz|study)/.test(q)) {
      return {
        mood: "sparkle",
        text: vi
          ? "<strong>Haquiz AI v1.3.0</strong> giúp giải nhanh Toán, Lý, Hóa, Anh chỉ bằng phím tắt <code>Alt+Q</code> / <code>Alt+A</code> ngay trên màn hình. Đăng nhập nhận ngay <strong>15 lượt miễn phí</strong>, hỗ trợ cả Desktop (.exe) lẫn Chrome Extension!"
          : "<strong>Haquiz AI v1.3.0</strong> solves Math, Physics, Chemistry, and English via instant <code>Alt+Q</code> / <code>Alt+A</code> overlays with <strong>15 free credits</strong> on Windows Desktop & Chrome Extension!",
        actions: [
          { label: vi ? "Mở trang Haquiz AI" : "Open Haquiz AI", href: ROOT + "haquiz/", primary: true }
        ]
      };
    }

    // 7. Harune Hi-Fi
    if (/(harune|hifi|hi-fi|jam|karaoke|wave|dj)/.test(q)) {
      return {
        mood: "sparkle",
        text: vi
          ? "<strong>Harune Hi-Fi</strong> là app nghe nhạc không quảng cáo chạy trên Cloudflare Edge 24/7: sân khấu <strong>Wave 60 FPS</strong>, <strong>AI DJ</strong>, <strong>Karaoke</strong> và <strong>phòng Jam</strong> nghe chung thời gian thực trên Web, iOS, Android và Windows!"
          : "<strong>Harune Hi-Fi</strong> is an ad-free 24/7 music app on Cloudflare Edge featuring a <strong>60 FPS Wave Stage</strong>, <strong>AI DJ</strong>, synced <strong>Karaoke</strong>, and real-time <strong>Jam Rooms</strong>!",
        actions: [
          { label: vi ? "Mở Harune Web App" : "Open Harune Web App", href: "https://haruki070909.github.io/harune/", primary: true, ext: true }
        ]
      };
    }

    // 8. Garden Of Dream / Owner / Support / Contact
    if (/(garden|dream|owner|haruki|kino|discord|support|ho tro|lien he|chu|admin|tac gia)/.test(q)) {
      return {
        mood: "sparkle",
        text: vi
          ? "<strong>Garden Of Dream</strong> là cộng đồng chính thức do <strong>Owner Haruki (@haruki_kino)</strong> sáng lập! Vào server để nhận hỗ trợ Ticket 24/7, nghe nhạc, săn giveaway và xem cập nhật trực tiếp nhé~"
          : "<strong>Garden Of Dream</strong> is the official community founded by <strong>Owner Haruki (@haruki_kino)</strong>! Join for 24/7 ticket support, Hi-Fi music rooms, giveaways, and early access updates!",
        actions: [
          { label: vi ? "Vào Garden Of Dream" : "Join Garden Of Dream", href: "https://discord.gg/gardenofdream", primary: true, ext: true },
          { label: "Owner Profile", href: "https://discord.com/users/1028500296059596961", ext: true }
        ]
      };
    }

    // 9. Legal / Terms / Privacy / Refund
    if (/(dieu khoan|phap ly|bao mat|terms|privacy|legal|hoan tien|refund|bao hanh|warranty)/.test(q)) {
      return {
        mood: "happy",
        text: vi
          ? "Toàn bộ 7 sản phẩm của Haru Ecosystem đều có <strong>Điều khoản Dịch vụ, Chính sách Bảo mật (Nghị định 13/2023)</strong> và quy định bảo hành/hoàn tiền minh bạch tại Trung Tâm Pháp Lý nhé!"
          : "All 7 Haru Ecosystem apps have transparent <strong>Terms of Service, Privacy Policies (Decree 13/2023)</strong>, and warranty/refund policies in the unified Legal Center!",
        actions: [
          { label: vi ? "Mở Trung Tâm Pháp Lý" : "Open Legal Center", href: ROOT + "legal.html", primary: true }
        ]
      };
    }

    // 10. Cute / Tsundere / Playful banter
    if (/(xinh|de thuong|cute|yeu|iu|love|chao|hello|hi|hey|alo|la ai|who are you|ten gi|choc|gian|pout)/.test(q)) {
      const isTease = /(choc|gian|pout|yeu|iu|love|xinh|cute)/.test(q);
      return {
        mood: isTease ? "pout" : "happy",
        text: vi
          ? (isTease
              ? "Hmph! Đừng có khen hay chọc Haru nữa mà... ngại chết đi được! 😤 Thôi nói đi, bạn đang cần tìm <strong>Haru Store</strong>, tải <strong>Rublox</strong> hay cấu hình <strong>Bot Discord</strong> nào?"
              : "Chào bạn nha! Mình là <strong>Haru AI</strong> — linh vật trợ lý của <strong>Haru Ecosystem</strong> ✨ Bạn cứ hỏi mình về <em>Haru Store, Robux Live, Rublox, HaruBot, HaruMod, HR Rejoin, Haquiz</em> hay server <em>Garden Of Dream</em> nhé!")
          : (isTease
              ? "Hmph! Stop teasing Haru already... 😤 Anyway, tell me what you need: <strong>Haru Store</strong>, <strong>Rublox</strong>, or <strong>Discord Bots</strong>?"
              : "Hey there! I'm <strong>Haru AI</strong> — the pixel mascot assistant of <strong>Haru Ecosystem</strong> ✨ Ask me anything about <em>Haru Store, Robux Live, Rublox, HaruBot, HaruMod, HR Rejoin, Haquiz</em>, or <em>Garden Of Dream</em>!"),
        actions: [
          { label: "Haru Store", href: ROOT + "shop.html" },
          { label: "Garden Of Dream", href: "https://discord.gg/gardenofdream", ext: true }
        ]
      };
    }

    // 11. Smart Default Fallback
    return {
      mood: "happy",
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
      right: 20px;
      bottom: 20px;
      z-index: 95;
      font-family: 'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 10px;
      pointer-events: none;
    }
    .haru-ai-root * { box-sizing: border-box; }

    /* Floating Greeting Speech Bubble */
    .haru-ai-bubble {
      pointer-events: auto;
      position: relative;
      max-width: 248px;
      padding: 10px 30px 10px 13px;
      border-radius: 14px 14px 4px 14px;
      background: rgba(11, 14, 22, 0.92);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(139, 216, 255, 0.34);
      color: #f1f5f9;
      font-size: 0.78rem;
      line-height: 1.48;
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.6), 0 0 22px rgba(56, 189, 248, 0.14);
      cursor: pointer;
      animation: haruBubbleIn 0.38s cubic-bezier(0.22, 1, 0.36, 1);
      transition: opacity 0.25s ease, transform 0.25s ease;
    }
    .haru-ai-bubble.hidden {
      opacity: 0;
      transform: translateY(8px) scale(0.96);
      pointer-events: none;
      display: none;
    }
    .haru-ai-bubble-x {
      position: absolute;
      top: 6px;
      right: 7px;
      width: 19px;
      height: 19px;
      border: 0;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.08);
      color: #94a3b8;
      font-size: 0.7rem;
      cursor: pointer;
      display: grid;
      place-items: center;
      line-height: 1;
    }
    .haru-ai-bubble-x:hover { background: rgba(255, 255, 255, 0.16); color: #fff; }
    @keyframes haruBubbleIn {
      from { opacity: 0; transform: translateY(10px) scale(0.94); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    /* Pixel Mascot Launcher Button */
    .haru-ai-launcher {
      pointer-events: auto;
      position: relative;
      width: 74px;
      height: 74px;
      border-radius: 22px;
      border: 1.5px solid rgba(139, 216, 255, 0.48);
      background: radial-gradient(circle at 50% 30%, rgba(56, 189, 248, 0.24), rgba(10, 13, 22, 0.94) 72%);
      box-shadow:
        0 14px 36px rgba(0, 0, 0, 0.68),
        0 0 28px rgba(56, 189, 248, 0.28),
        inset 0 1px 0 rgba(255, 255, 255, 0.22);
      cursor: pointer;
      padding: 0;
      display: grid;
      place-items: center;
      transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, box-shadow 0.22s ease;
    }
    .haru-ai-launcher:hover {
      transform: translateY(-4px) scale(1.04);
      border-color: rgba(56, 232, 212, 0.8);
      box-shadow:
        0 18px 42px rgba(0, 0, 0, 0.75),
        0 0 36px rgba(56, 232, 212, 0.42),
        inset 0 1px 0 rgba(255, 255, 255, 0.3);
    }
    .haru-ai-launcher:active { transform: translateY(-1px) scale(0.97); }
    .haru-ai-pixel-canvas {
      width: 64px;
      height: 64px;
      image-rendering: pixelated;
      image-rendering: crisp-edges;
      display: block;
      animation: haruPixelBob 2.8s ease-in-out infinite;
      filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.55));
    }
    @keyframes haruPixelBob {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-3px); }
    }
    .haru-ai-tag {
      position: absolute;
      bottom: -7px;
      left: 50%;
      transform: translateX(-50%);
      padding: 2px 8px;
      border-radius: 999px;
      background: linear-gradient(135deg, #38bdf8, #2dd4bf);
      color: #04131c;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.58rem;
      font-weight: 800;
      letter-spacing: 0.05em;
      white-space: nowrap;
      box-shadow: 0 4px 12px rgba(56, 189, 248, 0.45);
    }
    .haru-ai-online-dot {
      position: absolute;
      top: -3px;
      right: -3px;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #22c55e;
      border: 2.5px solid #090b12;
      box-shadow: 0 0 10px rgba(34, 197, 94, 0.8);
    }

    /* Chat Drawer Panel */
    .haru-ai-panel {
      pointer-events: auto;
      width: min(378px, calc(100vw - 24px));
      height: min(530px, calc(100vh - 118px));
      background: linear-gradient(180deg, rgba(13, 17, 27, 0.96) 0%, rgba(8, 10, 16, 0.98) 100%);
      backdrop-filter: blur(22px) saturate(140%);
      -webkit-backdrop-filter: blur(22px) saturate(140%);
      border: 1px solid rgba(139, 216, 255, 0.24);
      border-radius: 22px;
      box-shadow:
        0 32px 80px rgba(0, 0, 0, 0.82),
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
      padding: 13px 15px;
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
      border-radius: 13px;
      background: rgba(6, 8, 14, 0.72);
      border: 1px solid rgba(139, 216, 255, 0.38);
      display: grid;
      place-items: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: transform 0.15s ease;
    }
    .haru-ai-mini-box:active { transform: scale(0.92); }
    .haru-ai-mini-canvas {
      width: 38px;
      height: 38px;
      image-rendering: pixelated;
      image-rendering: crisp-edges;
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
      font-size: 0.6rem;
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
      .haru-ai-root { right: 12px; bottom: 14px; }
      .haru-ai-launcher { width: 64px; height: 64px; border-radius: 18px; }
      .haru-ai-pixel-canvas { width: 54px; height: 54px; }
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
            <canvas id="haruAiMiniCanvas" class="haru-ai-mini-canvas" width="24" height="24"></canvas>
          </button>
          <div style="min-width:0;">
            <div class="haru-ai-name">
              <span>Haru AI</span>
              <span class="haru-ai-pill">PIXEL MASCOT</span>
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

    <div id="haruAiBubble" class="haru-ai-bubble">
      <span id="haruAiBubbleTxt">Chào bạn! Cần tìm gói ở <strong>Haru Store</strong>, tải <strong>Rublox</strong> hay hỏi gì cứ bấm vào Haru nè~ ✨</span>
      <button id="haruAiBubbleClose" type="button" class="haru-ai-bubble-x" aria-label="Dismiss">✕</button>
    </div>

    <button id="haruAiLauncher" type="button" class="haru-ai-launcher" aria-label="Mở trò chuyện cùng Haru AI">
      <span class="haru-ai-online-dot"></span>
      <canvas id="haruAiCanvas" class="haru-ai-pixel-canvas" width="24" height="24"></canvas>
      <span class="haru-ai-tag">HARU AI</span>
    </button>
  `;
  document.body.appendChild(root);

  const panel = document.getElementById("haruAiPanel");
  const launcher = document.getElementById("haruAiLauncher");
  const bubble = document.getElementById("haruAiBubble");
  const bubbleTxt = document.getElementById("haruAiBubbleTxt");
  const bubbleClose = document.getElementById("haruAiBubbleClose");
  const mainCanvas = document.getElementById("haruAiCanvas");
  const miniCanvas = document.getElementById("haruAiMiniCanvas");
  const msgsEl = document.getElementById("haruAiMsgs");
  const chipsEl = document.getElementById("haruAiChips");
  const form = document.getElementById("haruAiForm");
  const input = document.getElementById("haruAiInput");
  const subEl = document.getElementById("haruAiSub");
  const pokeBtn = document.getElementById("haruAiPokeBtn");

  let mood = "happy";
  let moodLockUntil = 0;
  let tick = 0;
  let pokeCount = 0;
  let bubbleDismissed = sessionStorage.getItem("haru_ai_bubble_closed") === "1";

  if (bubbleDismissed) bubble.classList.add("hidden");

  function setMood(nextMood, durationMs = 2400) {
    mood = nextMood;
    moodLockUntil = Date.now() + durationMs;
    drawHaruPixel(mainCanvas, mood, tick);
    drawHaruPixel(miniCanvas, mood, tick);
  }

  // Smooth pixel animation loop (butterfly flutter + natural eye blinks)
  setInterval(() => {
    tick++;
    const now = Date.now();
    let activeMood = mood;
    if (now > moodLockUntil) {
      mood = "happy";
      activeMood = tick % 9 === 0 ? "blink" : "happy";
    }
    drawHaruPixel(mainCanvas, activeMood, tick);
    drawHaruPixel(miniCanvas, activeMood, tick);
  }, 420);

  function renderChipsAndCopy() {
    const vi = getLang() !== "en";
    subEl.textContent = vi ? "Trợ lý linh vật · Trực tuyến 24/7" : "Pixel Mascot Assistant · Online 24/7";
    input.placeholder = vi ? "Hỏi Haru về Shop, Rublox, Bot..." : "Ask Haru about Store, Rublox, Bots...";
    bubbleTxt.innerHTML = vi
      ? "Chào bạn! Cần tìm gói ở <strong>Haru Store</strong>, tải <strong>Rublox</strong> hay hỏi gì cứ bấm vào Haru nè~ ✨"
      : "Hi! Need <strong>Haru Store</strong>, <strong>Rublox</strong>, or quick help? Tap Haru to chat~ ✨";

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
        ? "Chào bạn nha! Mình là <strong>Haru AI</strong> — linh vật pixel của hệ sinh thái Haru ✨ Bạn cần xem <strong>Haru Store</strong>, tải <strong>Rublox v4.8.4</strong>, mở <strong>Dashboard</strong> hay vào <strong>Garden Of Dream</strong> cứ nhắn mình nhé!"
        : "Hi there! I'm <strong>Haru AI</strong> — the pixel mascot of Haru Ecosystem ✨ Ask me about <strong>Haru Store</strong>, <strong>Rublox v4.8.4</strong>, <strong>Dashboards</strong>, or <strong>Garden Of Dream</strong>!",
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
    setMood("talk", 900);

    setTimeout(() => {
      const reply = buildReply(clean, getLang());
      setMood(reply.mood || "happy", 2600);
      appendMessage("bot", reply.text, reply.actions);
    }, 320);
  }

  function togglePanel(forceState) {
    const willOpen = typeof forceState === "boolean" ? forceState : !panel.classList.contains("open");
    panel.classList.toggle("open", willOpen);
    if (willOpen) {
      bubble.classList.add("hidden");
      renderChipsAndCopy();
      if (!msgsEl.children.length) resetChat();
      setMood("sparkle", 1500);
      setTimeout(() => input.focus(), 120);
    }
  }

  launcher.addEventListener("click", () => togglePanel());
  bubble.addEventListener("click", (e) => {
    if (e.target === bubbleClose) return;
    togglePanel(true);
  });
  bubbleClose.addEventListener("click", (e) => {
    e.stopPropagation();
    bubble.classList.add("hidden");
    sessionStorage.setItem("haru_ai_bubble_closed", "1");
  });
  document.getElementById("haruAiCloseBtn").addEventListener("click", () => togglePanel(false));
  document.getElementById("haruAiClearBtn").addEventListener("click", () => {
    resetChat();
    setMood("sparkle", 1200);
  });
  pokeBtn.addEventListener("click", () => {
    pokeCount++;
    setMood("pout", 3000);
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

  // React to language switches dynamically
  const langObserver = new MutationObserver(() => renderChipsAndCopy());
  langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  renderChipsAndCopy();
  drawHaruPixel(mainCanvas, "happy", 0);
  drawHaruPixel(miniCanvas, "happy", 0);
})();
