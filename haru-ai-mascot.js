/* ==========================================================================
   HARU AI — 4-FRAME CRISP PIXEL-ART CHIBI MASCOT & PLAYFUL COMPANION
   Sprite sheet: haru-chibi-sheet.png (272x84 -> 4 frames of 68x84)
     Frame 0: Idle   | Frame 1: Happy Blink (^ ^)
     Frame 2: Wave   | Frame 3: Happy Jump + Sparkles
   ========================================================================== */
(function () {
  if (window.__HARU_AI_MASCOT_LOADED__) return;
  window.__HARU_AI_MASCOT_LOADED__ = true;

  const isSubdir = /\/(rublox|haquiz)\//i.test(window.location.pathname);
  const ROOT = isSubdir ? "../" : "./";
  const SHEET_URL = ROOT + "haru-chibi-sheet.png?v=2";
  const SINGLE_URL = ROOT + "haru-chibi-mascot.png?v=2";

  function getLang() {
    const htmlLang = (document.documentElement.lang || "").toLowerCase();
    if (htmlLang.startsWith("en")) return "en";
    if (htmlLang.startsWith("vi")) return "vi";
    const saved = (localStorage.getItem("haruki_lang") || localStorage.getItem("haruki_dash_lang") || "vi").toLowerCase();
    return saved.startsWith("en") ? "en" : "vi";
  }

  let playerName = localStorage.getItem("haru_ai_player_name") || "";
  let rpsWins = Number(localStorage.getItem("haru_ai_rps_wins") || 0);
  let activeRiddle = null;

  const RIDDLES_VI = [
    { q: "Con gì càng chạy càng đứng yên một chỗ? 🤔", opts: ["Con đường", "Đồng hồ", "Cây quạt"], ans: 1, ok: "Chuẩn luôn! Kim đồng hồ chạy suốt mà vẫn đứng yên một chỗ đó 😆" },
    { q: "Trong Haru Ecosystem, app nào chạy lõi Native Rust chỉ ~2 MB RAM giúp treo nhiều acc Roblox? ⚡", opts: ["Rublox", "Harune", "Haquiz AI"], ans: 0, ok: "Đỉnh quá! Chính là <strong>Rublox v4.8.4</strong> (hỗ trợ cả Windows & macOS) luôn nha!" },
    { q: "Cái gì càng chia sẻ nhiều thì càng còn nguyên vẹn? 💙", opts: ["Tiền lì xì", "Niềm vui", "Pin điện thoại"], ans: 1, ok: "Đúng rồi nè~ Chia sẻ niềm vui thì ai cũng vui thêm hết! ✨" },
    { q: "Bot nào trong hệ sinh thái Haru có bẫy Honeypot & Anti-Nuke bảo vệ server 24/7? 🛡️", opts: ["HaruBot", "HaruMod", "HR Rejoin"], ans: 1, ok: "Chính xác! <strong>HaruMod</strong> là lá chắn thép bảo vệ Garden Of Dream đó!" }
  ];

  const RIDDLES_EN = [
    { q: "What has hands and a face, yet can't hold anything or smile? 🤔", opts: ["A clock", "A robot", "A mirror"], ans: 0, ok: "Spot on! A clock ticks all day with hands and a face 😆" },
    { q: "Which Haru Ecosystem app uses a Native Rust core (~2 MB RAM) for multi-account Roblox? ⚡", opts: ["Rublox", "Harune", "Haquiz AI"], ans: 0, ok: "Nailed it! <strong>Rublox v4.8.4</strong> for Windows & macOS!" },
    { q: "Which bot guards Discord servers 24/7 with Anti-Nuke & Honeypot traps? 🛡️", opts: ["HaruBot", "HaruMod", "HR Rejoin"], ans: 1, ok: "Correct! <strong>HaruMod</strong> keeps servers rock-solid 24/7!" }
  ];

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /* ==================== PLAYFUL CONVERSATIONAL AI ENGINE ==================== */
  function buildReply(rawText, lang) {
    const original = (rawText || "").trim();
    const q = original.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const vi = lang !== "en";
    const you = playerName ? `<strong>${playerName}</strong>` : (vi ? "bạn" : "friend");

    // 0. Check if user is introducing their name
    const nameMatch = original.match(/(?:mình tên|tên mình là|tôi tên|tôi là|gọi mình là|my name is|call me|i'm|im)\s+([A-Za-zÀ-ỹ0-9_]{2,20})/i);
    if (nameMatch && nameMatch[1]) {
      const cleanName = nameMatch[1].replace(/[<>"]/g, "");
      playerName = cleanName;
      localStorage.setItem("haru_ai_player_name", cleanName);
      return {
        anim: "jump",
        emote: "💙",
        text: vi
          ? `Áaa chào <strong>${cleanName}</strong> nha! Haru ghi nhớ tên bạn rồi đó ✨ Từ giờ cứ rủ Haru nói chuyện, chơi <em>oẳn tù tì</em>, <em>gacha nhân phẩm</em> hay hỏi gì về Haru Ecosystem cũng được hết!`
          : `Yay, nice to meet you <strong>${cleanName}</strong>! ✨ I'll remember your name! Want to play <em>Rock-Paper-Scissors</em>, roll your <em>daily luck</em>, or explore Haru Ecosystem?`,
        quick: vi ? ["Chơi oẳn tù tì", "Bói nhân phẩm", "Đố vui đi Haru"] : ["Play RPS", "Roll my luck", "Give me a riddle"]
      };
    }

    // 1. Mini-Game: Oẳn tù tì (Rock-Paper-Scissors)
    if (/(oan tu ti|rps|rock paper|choi keo bua bao)/.test(q)) {
      return {
        anim: "wave",
        emote: "✌️",
        text: vi
          ? `Chơi luôn ${you} ơi! Haru sẵn sàng rồi nè — bạn chọn <strong>Kéo ✌️</strong>, <strong>Búa ✊</strong> hay <strong>Bao ✋</strong> nào?`
          : `Let's go ${you}! Pick <strong>Scissors ✌️</strong>, <strong>Rock ✊</strong>, or <strong>Paper ✋</strong>!`,
        quick: vi ? ["Kéo ✌️", "Búa ✊", "Bao ✋"] : ["Scissors ✌️", "Rock ✊", "Paper ✋"]
      };
    }

    const rpsMove = /^(keo|scissors|✌️)/.test(q) ? 0 : (/^(bua|rock|✊)/.test(q) ? 1 : (/^(bao|paper|✋)/.test(q) ? 2 : -1));
    if (rpsMove !== -1) {
      const botMove = Math.floor(Math.random() * 3);
      const names = vi ? ["Kéo ✌️", "Búa ✊", "Bao ✋"] : ["Scissors ✌️", "Rock ✊", "Paper ✋"];
      if (rpsMove === botMove) {
        return {
          anim: "wave",
          emote: "😮",
          text: vi
            ? `Haru cũng ra <strong>${names[botMove]}</strong> luôn! Hòa rồi nè ${you} 😆 Làm lại ván nữa không?`
            : `Haru also picked <strong>${names[botMove]}</strong>! It's a tie 😆 Rematch?`,
          quick: vi ? ["Kéo ✌️", "Búa ✊", "Bao ✋"] : ["Scissors ✌️", "Rock ✊", "Paper ✋"]
        };
      }
      const userWon = (rpsMove === 0 && botMove === 2) || (rpsMove === 1 && botMove === 0) || (rpsMove === 2 && botMove === 1);
      if (userWon) {
        rpsWins++;
        localStorage.setItem("haru_ai_rps_wins", String(rpsWins));
        return {
          anim: "poke",
          emote: "😤",
          text: vi
            ? `Haru ra <strong>${names[botMove]}</strong>... Ơ kìa ${you} thắng Haru rồi!! 😤 (Tổng thắng: <strong>${rpsWins}</strong> ván). Hmph, ván sau Haru phục thù đó nha!`
            : `Haru picked <strong>${names[botMove]}</strong>... Wait, ${you} beat me!! 😤 (Total wins: <strong>${rpsWins}</strong>). Rematch!`,
          quick: vi ? ["Kéo ✌️", "Búa ✊", "Bao ✋", "Bói nhân phẩm"] : ["Scissors ✌️", "Rock ✊", "Paper ✋", "Roll my luck"]
        };
      }
      return {
        anim: "jump",
        emote: "✨",
        text: vi
          ? `Haha Haru ra <strong>${names[botMove]}</strong> — Haru thắng rồi nha ${you}!! 🎉 Nhảy ăn mừng một cái nè~ Chơi tiếp không?`
          : `Hehe Haru picked <strong>${names[botMove]}</strong> — Haru wins!! 🎉 Want another round?`,
        quick: vi ? ["Kéo ✌️", "Búa ✊", "Bao ✋"] : ["Scissors ✌️", "Rock ✊", "Paper ✋"]
      };
    }

    // 2. Mini-Game: Gacha Nhân Phẩm / Bói May Mắn
    if (/(boi|nhan pham|gacha|may man|luck|roll|xuc xac|dice)/.test(q)) {
      const score = Math.floor(Math.random() * 101);
      let tier = "R", msgVi = "", msgEn = "";
      if (score >= 90) {
        tier = "SSR 🌈";
        msgVi = "Nhân phẩm cực đỉnh!! Hôm nay mở gacha hay săn đồ là nổ vàng chắc luôn đó!";
        msgEn = "Legendary luck!! Today is your golden day!";
      } else if (score >= 65) {
        tier = "SR ✨";
        msgVi = "Khá hên luôn nha! Năng lượng hôm nay rất tốt, làm gì cũng suôn sẻ~";
        msgEn = "Super solid luck today! Everything's going smoothly~";
      } else if (score >= 35) {
        tier = "R 💙";
        msgVi = "Ổn áp bình yên~ Bật chút nhạc 48kHz trên HaruBot hoặc Harune chill cho lên mood nhé!";
        msgEn = "Chill vibes today~ Put on some Hi-Fi music on Harune to boost your mood!";
      } else {
        tier = "N 🍀";
        msgVi = "Hơi xui nhẹ xíu thui, để Haru thổi bùa may mắn từ cánh bướm xanh cho bạn nha 🦋✨";
        msgEn = "A tiny bit unlucky, let Haru cast a cyan butterfly luck charm on you 🦋✨";
      }
      return {
        anim: score >= 65 ? "jump" : "wave",
        emote: score >= 90 ? "🌟" : "🦋",
        text: vi
          ? `🔮 <strong>Gacha Nhân Phẩm của ${you}</strong>: <code>${score}% · ${tier}</code><br>${msgVi}`
          : `🔮 <strong>${you}'s Daily Luck</strong>: <code>${score}% · ${tier}</code><br>${msgEn}`,
        quick: vi ? ["Bói lại lần nữa", "Đố vui đi Haru", "Chơi oẳn tù tì"] : ["Roll again", "Give me a riddle", "Play RPS"]
      };
    }

    // 3. Mini-Game: Đố vui (Trivia / Riddles)
    if (activeRiddle) {
      const idx = activeRiddle.opts.findIndex((o) => o.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === q);
      if (idx !== -1) {
        const solved = activeRiddle;
        activeRiddle = null;
        if (idx === solved.ans) {
          return {
            anim: "jump",
            emote: "🎉",
            text: solved.ok,
            quick: vi ? ["Đố câu khác đi!", "Bói nhân phẩm", "Chơi oẳn tù tì"] : ["Another riddle!", "Roll my luck", "Play RPS"]
          };
        }
        return {
          anim: "wave",
          emote: "😆",
          text: vi
            ? `Gần đúng rồi á! Đáp án thật là <strong>${solved.opts[solved.ans]}</strong> cơ 😆 Chơi câu tiếp không ${you}?`
            : `Almost! The answer was <strong>${solved.opts[solved.ans]}</strong> 😆 Want another one?`,
          quick: vi ? ["Đố câu khác đi!", "Chơi oẳn tù tì"] : ["Another riddle!", "Play RPS"]
        };
      }
    }
    if (/(do vui|cau do|riddle|quiz|choi game|tro choi)/.test(q) && !/haquiz/.test(q)) {
      const pool = vi ? RIDDLES_VI : RIDDLES_EN;
      activeRiddle = pick(pool);
      return {
        anim: "wave",
        emote: "💡",
        text: (vi ? "🧩 <strong>Câu đố của Haru nè:</strong><br>" : "🧩 <strong>Haru's Riddle:</strong><br>") + activeRiddle.q,
        quick: activeRiddle.opts
      };
    }

    // 4. Moods, Daily Chat & Friendly Banter
    if (/(buon|chan|met|stress|ap luc|co don|sad|tired|bored)/.test(q)) {
      return {
        anim: "wave",
        emote: "💙",
        text: vi
          ? `Ôi thương ${you} quá... Đừng buồn nữa nha 💙 Ngồi nghỉ xíu, mở <strong>Harune Hi-Fi</strong> nghe nhạc chill hoặc chơi <strong>oẳn tù tì</strong> với Haru cho đỡ chán nè!`
          : `Aww hang in there ${you} 💙 Take a little breather, listen to chill tracks on <strong>Harune Hi-Fi</strong>, or play a quick game with Haru!`,
        actions: [{ label: "Harune Hi-Fi", href: "https://haruki070909.github.io/harune/", ext: true }],
        quick: vi ? ["Chơi oẳn tù tì", "Kể chuyện vui đi", "Bói nhân phẩm"] : ["Play RPS", "Tell me a joke", "Roll my luck"]
      };
    }

    if (/(ke chuyen|truyen cuoi|joke|vui di|funny)/.test(q)) {
      const jokesVi = [
        "Lập trình viên đi mua sữa: Vợ dặn 'Mua 1 hộp sữa, nếu có trứng thì mua 6'. Kết quả anh ta mang về... 6 hộp sữa 🤣",
        "Tại sao con ma thích dùng HaruMod? Vì nó có bẫy Honeypot bắt hết đám spammer làm nó khỏi mất ngủ! 👻🛡️",
        "Hỏi: Cách tốt nhất để máy tính chạy nhanh hơn là gì? Đáp: Dùng Rublox lõi Rust chỉ 2 MB RAM, đỡ phải ném máy qua cửa sổ 😆"
      ];
      const jokesEn = [
        "Why do programmers prefer dark mode? Because light attracts bugs! 🐛😆",
        "Haru tried to catch a bug in the code... turns out it was just my cyan butterfly hairclip! 🦋✨"
      ];
      return {
        anim: "jump",
        emote: "😆",
        text: pick(vi ? jokesVi : jokesEn),
        quick: vi ? ["Kể thêm câu nữa", "Chơi oẳn tù tì", "Bói nhân phẩm"] : ["Another joke", "Play RPS", "Roll my luck"]
      };
    }

    if (/(doi|an gi|food|hungry|tra sua|com|pho)/.test(q)) {
      return {
        anim: "jump",
        emote: "🍰",
        text: vi
          ? `Nhắc đồ ăn là Haru cũng thèm bánh kem dâu với trà sữa luôn á 🍰🧋 ${you} mau đi ăn cho có sức đi nha, đừng có cày game quên ăn đó!`
          : `Ooh now Haru wants strawberry cake and boba too 🍰🧋 Go grab a bite ${you}, don't game on an empty stomach!`,
        quick: vi ? ["Kể chuyện vui đi", "Bói nhân phẩm"] : ["Tell me a joke", "Roll my luck"]
      };
    }

    if (/(ngu ngon|good night|di ngu|khuya|sleep)/.test(q)) {
      return {
        anim: "wave",
        emote: "🌙",
        text: vi
          ? `Chúc ${you} ngủ thật ngon và mơ đẹp nhé 🌙✨ Mai dậy nhớ ghé <strong>Garden Of Dream</strong> chơi với Haru tiếp nha~`
          : `Sweet dreams ${you} 🌙✨ See you tomorrow at <strong>Garden Of Dream</strong>~`
      };
    }

    if (/(cam on|thank|tks|ty|ok|hay qua|tuyet|gioi)/.test(q)) {
      return {
        anim: "jump",
        emote: "✨",
        text: vi
          ? `Hehe không có gì đâu ${you} ơi! Được giúp bạn là Haru vui cả ngày rồi nè ✨ Cần gì cứ gọi Haru nha~`
          : `Hehe anytime ${you}! Helping you makes Haru's day ✨ Call me whenever you need!`
      };
    }

    // 5. Haru Ecosystem Knowledge (with lively personality!)
    if (/(robux|shop|store|mua|nap|sepay|vietqr|nitro|netflix|spotify|chatgpt|youtube|gia|rate|via|stock)/.test(q)) {
      return {
        anim: "jump",
        emote: "🛍️",
        text: vi
          ? `Ở <strong>Haru Store</strong> có sẵn <strong>27 gói</strong> (Nitro, Netflix, Spotify, ChatGPT, YouTube...) thanh toán <strong>SePay VietQR 24/7</strong> tự động siêu nhanh, kèm bảng <strong>Robux Live</strong> cập nhật kho &amp; rate thực luôn đó ${you}!`
          : `<strong>Haru Store</strong> has <strong>27 automated plans</strong> (Nitro, Netflix, Spotify, ChatGPT, YouTube) via <strong>24/7 SePay VietQR</strong>, plus a real-time <strong>Robux Live</strong> showroom!`,
        actions: [
          { label: vi ? "Mở Haru Store" : "Open Haru Store", href: ROOT + "shop.html", primary: true },
          { label: "Robux Live 24/7", href: ROOT + "shop.html?tab=robux" }
        ]
      };
    }

    if (/(rublox|hablox|roblox|multi|executor|standard|mac|macos|xattr|rust|afk|tile)/.test(q)) {
      return {
        anim: "jump",
        emote: "⚡",
        text: vi
          ? `<strong>Rublox v4.8.4</strong> lõi <strong>Native Rust (~2 MB RAM)</strong> siêu mượt cho cả <strong>Windows 10/11</strong> lẫn <strong>macOS Universal (M1–M4 / Intel)</strong>! Miễn phí 4 acc, có bản <em>Standard</em> sạch 100% và <em>Executor</em> (Lua Script Manager). Trên Mac nhớ chạy <code>xattr -cr</code> theo hướng dẫn ở trang Rublox nha!`
          : `<strong>Rublox v4.8.4</strong> runs on a <strong>Native Rust core (~2 MB RAM)</strong> for <strong>Windows 10/11</strong> &amp; <strong>macOS Universal</strong>! 4 free slots with <em>Standard</em> and <em>Executor</em> editions.`,
        actions: [
          { label: vi ? "Mở trang Rublox v4.8.4" : "Open Rublox v4.8.4", href: ROOT + "rublox/", primary: true },
          { label: "Win Standard (.zip)", href: "https://github.com/Haruki070909/haruki-legal/releases/download/hablox-v4.8.4/Rublox-Standard-v4.8.4.zip", ext: true }
        ]
      };
    }

    if (/(harumod|mod|nuke|honeypot|raid|ticket|log|bao mat|security|dashboard)/.test(q)) {
      return {
        anim: "jump",
        emote: "🛡️",
        text: vi
          ? `<strong>HaruMod</strong> là vệ sĩ 24/7 cực gắt: <strong>Anti-Nuke</strong>, bẫy <strong>Honeypot</strong> khóa raid tức thì, <strong>36 kênh Action Log</strong> và <strong>Ticket V2</strong>. Chỉnh mọi thứ trực tiếp trên <strong>HaruMod Dashboard</strong> giao diện Obsidian mới cực mượt nha!`
          : `<strong>HaruMod</strong> guards your server 24/7 with <strong>Anti-Nuke</strong>, instant <strong>Honeypot</strong> traps, <strong>36 Action Logs</strong>, and <strong>Ticket V2</strong> on the Obsidian Web Dashboard!`,
        actions: [
          { label: "HaruMod Dashboard", href: ROOT + "dashboard.html", primary: true },
          { label: vi ? "Xem HaruMod" : "Explore HaruMod", href: ROOT + "harumod.html" }
        ]
      };
    }

    if (/(harubot|nhac|music|fx|radio|fishing|cau ca|acs|level)/.test(q)) {
      return {
        anim: "jump",
        emote: "🎵",
        text: vi
          ? `<strong>HaruBot v4 Ultra</strong> phát nhạc <strong>48kHz Opus</strong> với <strong>14 Studio FX</strong>, Radio 24/7, hệ thống <strong>ACS 1–20 Roles</strong> và minigame <strong>Fishing RPG hơn 40 loài cá</strong> — câu cá giải trí cuốn cực kỳ luôn!`
          : `<strong>HaruBot v4 Ultra</strong> streams <strong>48kHz Opus</strong> music with <strong>14 Studio FX</strong>, 24/7 Radio, <strong>ACS 1–20 Roles</strong>, and a <strong>40+ species Fishing RPG</strong>!`,
        actions: [
          { label: vi ? "Xem HaruBot" : "Explore HaruBot", href: ROOT + "harubot.html", primary: true },
          { label: "Fishing RPG", href: ROOT + "fishing.html" }
        ]
      };
    }

    if (/(rejoin|cloudphone|ugphone|redfinger|ldcloud|hwid|termux|android)/.test(q)) {
      return {
        anim: "wave",
        emote: "📱",
        text: vi
          ? `<strong>HR Rejoin</strong> sinh ra cho anh em treo <strong>Cloudphone (UgPhone, Redfinger, LDCloud)</strong>: Watchdog 3 lớp tự vào lại, quản lý Key/HWID và <strong>Reset HWID 24/7</strong> ngay trên Web Portal!`
          : `<strong>HR Rejoin</strong> is built for <strong>Android Cloudphones (UgPhone, Redfinger, LDCloud)</strong> with 3-layer auto-rejoin and <strong>24/7 Web HWID Reset</strong>!`,
        actions: [{ label: vi ? "Mở HR Rejoin Portal" : "Open HR Rejoin Portal", href: ROOT + "hr-rejoin.html", primary: true }]
      };
    }

    if (/(haquiz|hoc|bai tap|toan|ly|hoa|anh|alt\+q|extension|study)/.test(q)) {
      return {
        anim: "jump",
        emote: "📚",
        text: vi
          ? `<strong>Haquiz AI v1.3.0</strong> giải nhanh Toán, Lý, Hóa, Anh bằng phím tắt <code>Alt+Q</code> / <code>Alt+A</code>, tặng sẵn <strong>15 lượt miễn phí</strong> cho cả Desktop (.exe) lẫn Chrome Extension!`
          : `<strong>Haquiz AI v1.3.0</strong> solves Math, Physics, Chemistry &amp; English via <code>Alt+Q</code> / <code>Alt+A</code> with <strong>15 free credits</strong>!`,
        actions: [{ label: vi ? "Mở Haquiz AI" : "Open Haquiz AI", href: ROOT + "haquiz/", primary: true }]
      };
    }

    if (/(harune|hifi|hi-fi|jam|karaoke|wave|dj)/.test(q)) {
      return {
        anim: "jump",
        emote: "🎧",
        text: vi
          ? `<strong>Harune Hi-Fi</strong> nghe nhạc sạch không quảng cáo 24/7 trên Cloudflare Edge: <strong>Wave 60 FPS</strong>, <strong>AI DJ</strong>, <strong>Karaoke</strong> và <strong>phòng Jam</strong> nghe chung siêu vui!`
          : `<strong>Harune Hi-Fi</strong> plays ad-free 24/7 Hi-Fi music with a <strong>60 FPS Wave Stage</strong>, <strong>AI DJ</strong>, <strong>Karaoke</strong>, and shared <strong>Jam Rooms</strong>!`,
        actions: [{ label: vi ? "Mở Harune Web App" : "Open Harune Web App", href: "https://haruki070909.github.io/harune/", primary: true, ext: true }]
      };
    }

    if (/(garden|dream|owner|haruki|kino|discord|support|ho tro|lien he|chu|admin|tac gia)/.test(q)) {
      return {
        anim: "jump",
        emote: "🦋",
        text: vi
          ? `<strong>Garden Of Dream</strong> là nhà chung của hệ sinh thái Haru do <strong>Owner Haruki (@haruki_kino)</strong> sáng lập! Vào server giao lưu, nghe nhạc 24/7, nhận hỗ trợ Ticket và săn giveaway cực vui luôn nha~`
          : `<strong>Garden Of Dream</strong> is our official community founded by <strong>Owner Haruki (@haruki_kino)</strong>! Join for 24/7 support, music rooms, and giveaways~`,
        actions: [
          { label: vi ? "Vào Garden Of Dream" : "Join Garden Of Dream", href: "https://discord.gg/gardenofdream", primary: true, ext: true },
          { label: "Owner Profile", href: "https://discord.com/users/1028500296059596961", ext: true }
        ]
      };
    }

    if (/(dieu khoan|phap ly|bao mat|terms|privacy|legal|hoan tien|refund|bao hanh)/.test(q)) {
      return {
        anim: "wave",
        emote: "⚖️",
        text: vi
          ? `Mọi điều khoản dịch vụ, bảo mật <strong>Nghị định 13/2023</strong> và chính sách hoàn tiền của cả 7 app đều minh bạch tại Trung Tâm Pháp Lý nhé!`
          : `All 7 apps' Terms, <strong>Decree 13/2023</strong> Privacy Policies, and refund terms are available in the Legal Center!`,
        actions: [{ label: vi ? "Mở Trung Tâm Pháp Lý" : "Open Legal Center", href: ROOT + "legal.html", primary: true }]
      };
    }

    if (/(xinh|de thuong|cute|yeu|iu|love|choc|gian|pout|chao|hello|hi|hey|alo|la ai|who are you|ten gi)/.test(q)) {
      const isTease = /(choc|gian|pout|yeu|iu|love|xinh|cute)/.test(q);
      return {
        anim: isTease ? "poke" : "wave",
        emote: isTease ? "💢" : "💙",
        text: vi
          ? (isTease
              ? `Hmph!! ${you} cứ khen với chọc Haru hoài làm Haru ngại quá đi à! 😤 Thôi chơi <strong>oẳn tù tì</strong> hay <strong>bói nhân phẩm</strong> với Haru không nè?`
              : `Chào ${you} nha!! Mình là <strong>Haru</strong> — linh vật pixel của Haru Ecosystem 🦋 Bạn có thể tán gẫu, chơi <em>oẳn tù tì</em>, <em>bói nhân phẩm</em>, <em>đố vui</em> hoặc hỏi bất kỳ app nào ở đây nhé!`)
          : (isTease
              ? `Hmph!! Stop teasing Haru already ${you}, you're making me blush! 😤 Wanna play <strong>Rock-Paper-Scissors</strong> or <strong>roll your luck</strong>?`
              : `Hey ${you}!! I'm <strong>Haru</strong> — the pixel mascot of Haru Ecosystem 🦋 Chat with me, play <em>RPS</em>, <em>roll daily luck</em>, or ask about any Haru app!`),
        quick: vi ? ["Chơi oẳn tù tì", "Bói nhân phẩm", "Đố vui đi Haru", "Haru Store & Robux"] : ["Play RPS", "Roll my luck", "Give me a riddle", "Haru Store & Robux"]
      };
    }

    return {
      anim: "wave",
      emote: "🦋",
      text: vi
        ? `Haru nghe nè ${you}! Bạn muốn <strong>tám chuyện / chơi mini-game</strong> (oẳn tù tì, bói nhân phẩm, đố vui, kể chuyện cười) hay cần tìm nhanh <strong>Haru Store, Rublox, HaruBot, HaruMod, Garden Of Dream</strong>? Chọn nhanh bên dưới nha~ ✨`
        : `I'm listening ${you}! Want to <strong>hang out &amp; play mini-games</strong> (RPS, daily luck, riddles, jokes) or jump straight to <strong>Haru Store, Rublox, HaruBot, HaruMod, Garden Of Dream</strong>? ✨`,
      quick: vi ? ["Chơi oẳn tù tì", "Bói nhân phẩm", "Đố vui đi Haru", "Haru Store & Robux"] : ["Play RPS", "Roll my luck", "Give me a riddle", "Haru Store & Robux"]
    };
  }

  /* ==================== INJECT STYLES ==================== */
  const style = document.createElement("style");
  style.id = "haru-ai-mascot-styles";
  style.textContent = `
    .haru-ai-root {
      position: fixed;
      right: 16px;
      bottom: 12px;
      z-index: 95;
      font-family: 'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 10px;
      pointer-events: none;
    }
    .haru-ai-root * { box-sizing: border-box; }

    .haru-ai-dock {
      display: flex;
      align-items: center;
      gap: 6px;
      pointer-events: none;
    }

    /* Clean Shyun-style Side Speech Pill */
    .haru-ai-bubble {
      pointer-events: auto;
      position: relative;
      padding: 9px 15px;
      border-radius: 14px 14px 3px 14px;
      background: rgba(15, 18, 28, 0.92);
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
      border-color: rgba(56, 232, 212, 0.7);
    }
    .haru-ai-bubble.hidden {
      opacity: 0;
      pointer-events: none;
      transform: translateX(8px) scale(0.95);
    }

    /* Frameless 4-Frame Crisp Pixel Sprite Launcher (68x84 native -> 102x126 crisp pixelated!) */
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
    .haru-pixel-actor {
      width: 102px;
      height: 126px;
      background-image: url('${SHEET_URL}');
      background-repeat: no-repeat;
      background-size: 408px 126px;
      background-position: 0px 0px;
      image-rendering: pixelated;
      image-rendering: crisp-edges;
      filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.65)) drop-shadow(0 0 14px rgba(56, 189, 248, 0.28));
      transform-origin: bottom center;
      animation: haruPixBreathe 2.8s ease-in-out infinite;
      transition: filter 0.2s ease;
    }
    .haru-pixel-actor.frame-0 { background-position: 0px 0px; }
    .haru-pixel-actor.frame-1 { background-position: -102px 0px; }
    .haru-pixel-actor.frame-2 { background-position: -204px 0px; }
    .haru-pixel-actor.frame-3 { background-position: -306px 0px; }

    .haru-pixel-actor.is-jumping {
      animation: haruPixJump 0.52s cubic-bezier(0.22, 1, 0.36, 1) 2 !important;
      filter: drop-shadow(0 12px 20px rgba(0, 0, 0, 0.68)) drop-shadow(0 0 22px rgba(56, 232, 212, 0.55));
    }
    .haru-pixel-actor.is-poked {
      animation: haruPixPoke 0.42s ease !important;
    }
    .haru-ai-launcher:hover .haru-pixel-actor {
      filter: drop-shadow(0 12px 20px rgba(0, 0, 0, 0.68)) drop-shadow(0 0 22px rgba(56, 232, 212, 0.52));
    }
    @keyframes haruPixBreathe {
      0%, 100% { transform: translateY(0px) scale(1, 1); }
      50% { transform: translateY(-3px) scale(1.015, 1.02); }
    }
    @keyframes haruPixJump {
      0%, 100% { transform: translateY(0px) scale(1, 1); }
      25% { transform: translateY(2px) scale(1.06, 0.92); }
      55% { transform: translateY(-12px) scale(0.97, 1.04); }
      85% { transform: translateY(1px) scale(1.03, 0.96); }
    }
    @keyframes haruPixPoke {
      0%, 100% { transform: translateX(0) scale(1, 1); }
      20% { transform: translateX(-4px) scale(1.07, 0.92); }
      50% { transform: translateX(4px) scale(0.95, 1.04); }
      80% { transform: translateX(-2px) scale(1.02, 0.98); }
    }

    .haru-ai-emote {
      position: absolute;
      top: 0px;
      right: 4px;
      font-size: 1.1rem;
      pointer-events: none;
      opacity: 0;
      transform: translateY(8px) scale(0.65);
      transition: opacity 0.2s ease, transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .haru-ai-emote.show {
      opacity: 1;
      transform: translateY(-6px) scale(1.1);
    }

    /* Chat Drawer Panel */
    .haru-ai-panel {
      pointer-events: auto;
      width: min(382px, calc(100vw - 24px));
      height: min(530px, calc(100vh - 156px));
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
    .haru-ai-head-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
    .haru-ai-mini-box {
      width: 44px;
      height: 44px;
      border-radius: 14px;
      background: radial-gradient(circle at 50% 35%, rgba(56, 189, 248, 0.24), rgba(6, 8, 14, 0.88));
      border: 1px solid rgba(139, 216, 255, 0.4);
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
      font-size: 0.59rem;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(56, 232, 212, 0.16);
      border: 1px solid rgba(56, 232, 212, 0.38);
      color: #5eead4;
      white-space: nowrap;
    }
    .haru-ai-sub { font-size: 0.71rem; color: #94a3b8; margin-top: 2px; }
    .haru-ai-head-btns { display: inline-flex; align-items: center; gap: 6px; }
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
      max-width: 89%;
      padding: 10px 13px;
      border-radius: 15px;
      font-size: 0.82rem;
      line-height: 1.55;
      word-break: break-word;
    }
    .haru-msg.bot {
      align-self: flex-start;
      background: rgba(255, 255, 255, 0.048);
      border: 1px solid rgba(255, 255, 255, 0.085);
      border-bottom-left-radius: 5px;
      color: #e2e8f0;
    }
    .haru-msg.bot code {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.74rem;
      padding: 1px 6px;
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
    .haru-msg-actions { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 9px; }
    .haru-msg-act,
    .haru-msg-quick {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 10px;
      border-radius: 9px;
      font-family: inherit;
      font-size: 0.73rem;
      font-weight: 700;
      text-decoration: none;
      white-space: nowrap;
      cursor: pointer;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.06);
      color: #e2e8f0;
      transition: background 0.15s ease, transform 0.15s ease, border-color 0.15s ease;
    }
    .haru-msg-act:hover,
    .haru-msg-quick:hover {
      background: rgba(56, 189, 248, 0.18);
      border-color: rgba(56, 189, 248, 0.45);
      color: #ffffff;
      transform: translateY(-1px);
    }
    .haru-msg-act.primary {
      background: linear-gradient(135deg, #38bdf8, #2dd4bf);
      border-color: rgba(125, 211, 252, 0.5);
      color: #04131c;
    }
    .haru-msg-act.primary:hover { filter: brightness(1.07); color: #04131c; }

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
    .haru-chip:hover { background: rgba(56, 189, 248, 0.2); border-color: rgba(56, 189, 248, 0.55); color: #ffffff; }

    .haru-ai-form { padding: 10px 12px 12px; display: flex; align-items: center; gap: 8px; }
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
    .haru-ai-input:focus { border-color: rgba(56, 189, 248, 0.6); box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.14); }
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
      .haru-ai-root { right: 8px; bottom: 8px; }
      .haru-pixel-actor {
        width: 85px;
        height: 105px;
        background-size: 340px 105px;
      }
      .haru-pixel-actor.frame-1 { background-position: -85px 0px; }
      .haru-pixel-actor.frame-2 { background-position: -170px 0px; }
      .haru-pixel-actor.frame-3 { background-position: -255px 0px; }
      .haru-ai-bubble { font-size: 0.75rem; padding: 7px 12px; }
    }
  `;
  document.head.appendChild(style);

  /* ==================== BUILD DOM ==================== */
  const root = document.createElement("div");
  root.className = "haru-ai-root";
  root.innerHTML = `
    <div id="haruAiPanel" class="haru-ai-panel" role="dialog" aria-label="Haru AI Pixel Chat">
      <div class="haru-ai-head">
        <div class="haru-ai-head-left">
          <button id="haruAiPokeBtn" type="button" class="haru-ai-mini-box" title="Chọc Haru!">
            <img src="${SINGLE_URL}" alt="Haru Pixel" class="haru-ai-mini-img" />
          </button>
          <div style="min-width:0;">
            <div class="haru-ai-name">
              <span>Haru AI</span>
              <span class="haru-ai-pill">PIXEL CHIBI</span>
            </div>
            <div id="haruAiSub" class="haru-ai-sub">Bạn đồng hành · Trực tuyến 24/7</div>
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
        <input id="haruAiInput" class="haru-ai-input" type="text" placeholder="Nhắn gì với Haru nè..." />
        <button class="haru-ai-send" type="submit" aria-label="Send">➤</button>
      </form>
    </div>

    <div class="haru-ai-dock">
      <button id="haruAiBubble" type="button" class="haru-ai-bubble">cần hỗ trợ gì nè?</button>
      <button id="haruAiLauncher" type="button" class="haru-ai-launcher" aria-label="Mở trò chuyện cùng Haru AI">
        <span id="haruAiEmote" class="haru-ai-emote">✨</span>
        <div id="haruPixelActor" class="haru-pixel-actor frame-0" role="img" aria-label="Haru Pixel Chibi"></div>
      </button>
    </div>
  `;
  document.body.appendChild(root);

  const panel = document.getElementById("haruAiPanel");
  const launcher = document.getElementById("haruAiLauncher");
  const actor = document.getElementById("haruPixelActor");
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
  let animLockUntil = 0;
  let isHovering = false;

  function setFrame(idx) {
    actor.classList.remove("frame-0", "frame-1", "frame-2", "frame-3");
    actor.classList.add("frame-" + idx);
  }

  function popEmote(symbol) {
    emoteEl.textContent = symbol || "✨";
    emoteEl.classList.add("show");
    if (emoteTimer) clearTimeout(emoteTimer);
    emoteTimer = setTimeout(() => emoteEl.classList.remove("show"), 1600);
  }

  function playAnim(type, durationMs = 1200) {
    animLockUntil = Date.now() + durationMs;
    actor.classList.remove("is-jumping", "is-poked");
    void actor.offsetWidth;
    if (type === "jump") {
      setFrame(3);
      actor.classList.add("is-jumping");
      setTimeout(() => {
        actor.classList.remove("is-jumping");
        if (!isHovering) setFrame(0);
      }, durationMs);
    } else if (type === "wave") {
      setFrame(2);
      setTimeout(() => { if (!isHovering) setFrame(0); }, durationMs);
    } else if (type === "poke") {
      setFrame(1);
      actor.classList.add("is-poked");
      setTimeout(() => {
        actor.classList.remove("is-poked");
        if (!isHovering) setFrame(0);
      }, durationMs);
    }
  }

  // Natural living pixel animation loop: eye blinks + occasional cute wave / hop
  let idleStep = 0;
  setInterval(() => {
    idleStep++;
    if (isHovering || Date.now() < animLockUntil) return;
    if (idleStep % 5 === 0) {
      // Natural happy blink (^ ^)
      setFrame(1);
      setTimeout(() => {
        if (!isHovering && Date.now() >= animLockUntil) setFrame(0);
      }, 210);
    } else if (idleStep % 17 === 0) {
      // Cute spontaneous wave hello!
      playAnim("wave", 950);
    }
  }, 850);

  launcher.addEventListener("pointerenter", () => {
    isHovering = true;
    setFrame(2); // Cheerful wave on hover!
  });
  launcher.addEventListener("pointerleave", () => {
    isHovering = false;
    if (Date.now() >= animLockUntil) setFrame(0);
  });

  function renderChipsAndCopy() {
    const vi = getLang() !== "en";
    subEl.textContent = vi ? "Bạn đồng hành · Trực tuyến 24/7" : "Pixel Companion · Online 24/7";
    input.placeholder = vi ? "Nhắn gì với Haru nè..." : "Chat with Haru...";
    bubble.textContent = vi ? "cần hỗ trợ gì nè?" : "need support ?";

    const chips = vi
      ? ["Chơi oẳn tù tì ✌️", "Bói nhân phẩm 🔮", "Đố vui 🧩", "Haru Store & Robux", "Tải Rublox v4.8.4", "Garden Of Dream"]
      : ["Play RPS ✌️", "Roll my luck 🔮", "Riddle 🧩", "Haru Store & Robux", "Download Rublox", "Garden Of Dream"];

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

  function appendMessage(role, html, actions, quick) {
    const div = document.createElement("div");
    div.className = "haru-msg " + role;
    div.innerHTML = html;

    if ((Array.isArray(actions) && actions.length) || (Array.isArray(quick) && quick.length)) {
      const actWrap = document.createElement("div");
      actWrap.className = "haru-msg-actions";
      (actions || []).forEach((a) => {
        const link = document.createElement("a");
        link.className = "haru-msg-act" + (a.primary ? " primary" : "");
        link.href = a.href;
        if (a.ext) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
        link.textContent = a.label;
        actWrap.appendChild(link);
      });
      (quick || []).forEach((qLabel) => {
        const qb = document.createElement("button");
        qb.type = "button";
        qb.className = "haru-msg-quick";
        qb.textContent = qLabel;
        qb.onclick = () => sendUserMessage(qLabel);
        actWrap.appendChild(qb);
      });
      div.appendChild(actWrap);
    }

    msgsEl.appendChild(div);
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function resetChat() {
    msgsEl.innerHTML = "";
    activeRiddle = null;
    const vi = getLang() !== "en";
    const greet = playerName
      ? (vi ? `Chào mừng <strong>${playerName}</strong> quay lại nè! 🦋` : `Welcome back <strong>${playerName}</strong>! 🦋`)
      : (vi ? "Chào bạn nha! Mình là <strong>Haru</strong> 🦋" : "Hey there! I'm <strong>Haru</strong> 🦋");

    appendMessage(
      "bot",
      vi
        ? `${greet} Bạn muốn <strong>tám chuyện, chơi oẳn tù tì, bói nhân phẩm</strong> hay tìm nhanh <strong>Haru Store, Rublox, HaruBot, HaruMod</strong> cứ nhắn Haru nhé~ ✨`
        : `${greet} Want to <strong>chat, play RPS, roll daily luck</strong>, or jump to <strong>Haru Store, Rublox, HaruBot, HaruMod</strong>? Just ask~ ✨`,
      [{ label: "Haru Store", href: ROOT + "shop.html", primary: true }],
      vi ? ["Chơi oẳn tù tì", "Bói nhân phẩm", "Đố vui đi Haru"] : ["Play RPS", "Roll my luck", "Give me a riddle"]
    );
  }

  function sendUserMessage(text) {
    const clean = (text || "").trim();
    if (!clean) return;
    const esc = clean.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    appendMessage("user", esc);
    input.value = "";
    playAnim("wave", 400);

    setTimeout(() => {
      const reply = buildReply(clean, getLang());
      playAnim(reply.anim || "jump", 1050);
      popEmote(reply.emote || "✨");
      appendMessage("bot", reply.text, reply.actions, reply.quick);
    }, 260);
  }

  function togglePanel(forceState) {
    const willOpen = typeof forceState === "boolean" ? forceState : !panel.classList.contains("open");
    panel.classList.toggle("open", willOpen);
    bubble.classList.toggle("hidden", willOpen);
    if (willOpen) {
      renderChipsAndCopy();
      if (!msgsEl.children.length) resetChat();
      playAnim("jump", 1050);
      popEmote("✨");
      setTimeout(() => input.focus(), 120);
    }
  }

  launcher.addEventListener("click", () => togglePanel());
  bubble.addEventListener("click", () => togglePanel(true));
  document.getElementById("haruAiCloseBtn").addEventListener("click", () => togglePanel(false));
  document.getElementById("haruAiClearBtn").addEventListener("click", () => {
    resetChat();
    playAnim("jump", 900);
    popEmote("✨");
  });
  pokeBtn.addEventListener("click", () => {
    pokeCount++;
    playAnim("poke", 700);
    popEmote("💢");
    const vi = getLang() !== "en";
    const linesVi = [
      "Hmph! Sao lại chọc má Haru thế hả?! 😤",
      "Chọc nữa là Haru giận thật đó nha... chơi oẳn tù tì phân thắng thua đi! 💢",
      "Thôi được rồi, Haru không giận nữa~ Bạn cần Haru giúp gì nào? ✨"
    ];
    const linesEn = [
      "Hmph! Why are you poking Haru's cheek?! 😤",
      "Keep poking and Haru's challenging you to Rock-Paper-Scissors! 💢",
      "Okay okay, Haru forgives you~ What's up? ✨"
    ];
    const arr = vi ? linesVi : linesEn;
    appendMessage("bot", arr[(pokeCount - 1) % arr.length], null, vi ? ["Chơi oẳn tù tì"] : ["Play RPS"]);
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
