/* ==========================================================================
   HARU-CHAN — 8-FRAME AUTONOMOUS LIVING PIXEL CHIBI & FLAGSHIP AI COMPANION
   Sprite sheet: haru-chibi-8f.png (832x136 -> 8 crisp frames of 104x136)
     0: Idle      | 1: Happy Blink (^ ^) | 2: Wave Hello | 3: Happy Jump
     4: Dance (♪) | 5: Curious Think (?) | 6: Sit Bored  | 7: Sleep (Zzz)
   Custom SVG icon set (Zero OS emojis on buttons/UI).
   ========================================================================== */
(function () {
  if (window.__HARU_AI_MASCOT_LOADED__) return;
  window.__HARU_AI_MASCOT_LOADED__ = true;

  const isSubdir = /\/(rublox|haquiz)\//i.test(window.location.pathname);
  const ROOT = isSubdir ? "../" : "./";
  const SHEET_URL = ROOT + "haru-chibi-8f-v4.png";
  const SINGLE_URL = ROOT + "haru-chibi-mascot.png?v=8";

  function getLang() {
    const htmlLang = (document.documentElement.lang || "").toLowerCase();
    if (htmlLang.startsWith("en")) return "en";
    if (htmlLang.startsWith("vi")) return "vi";
    const saved = (localStorage.getItem("haruki_lang") || localStorage.getItem("haruki_dash_lang") || "vi").toLowerCase();
    return saved.startsWith("en") ? "en" : "vi";
  }

  /* ==================== CUSTOM CRISP VECTOR SVG ICONS ==================== */
  const ICONS = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
    gamepad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="4"/></svg>',
    butterfly: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7c-2-4-7-5-8-1s2 6 5 6c-3 1-4 4-2 6s5-1 5-4"/><path d="M12 7c2-4 7-5 8-1s-2 6-5 6c3 1 4 4 2 6s-5-1-5-4"/><line x1="12" y1="6" x2="12" y2="19"/></svg>',
    scissors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
    rock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 19 7 21 15 15 21 7 20 3 13 6 5 12 2"/></svg>',
    paper: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>',
    puzzle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 .5c0 1.8-2.5 2-2.5 3.5"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    smile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
  };

  function ico(name) {
    return `<span class="h-svg-ico">${ICONS[name] || ICONS.sparkle}</span>`;
  }

  let playerName = localStorage.getItem("haru_ai_player_name") || "";
  let rpsWins = Number(localStorage.getItem("haru_ai_rps_wins") || 0);
  let activeRiddle = null;

  /* ==================== AUTONOMOUS SELF-Q&A SKITS ==================== */
  const SELF_QA_VI = [
    { q: "Ủa app nào treo 4 acc Roblox chỉ tốn ~2 MB RAM ta?", a: "À nhớ rồi! Là Rublox v4.8.4 lõi Rust đó nha!" },
    { q: "Hôm nay Garden Of Dream có đông vui hông ta?", a: "Đông cực luôn á! Hơn 1,000 bạn online mỗi ngày đó~" },
    { q: "Muốn mua Nitro hay Robux lúc 2h sáng thì sao nhỉ?", a: "Haru Store chạy SePay VietQR tự động 24/7 luôn mà!" },
    { q: "Bot nào có bẫy Honeypot bắt raid trong tích tắc ấy nhỉ?", a: "Chính là vệ sĩ HaruMod chứ ai nữa nè!" },
    { q: "Bây giờ nghe nhạc 48kHz hay câu cá Fishing RPG ta?", a: "Chơi cả hai trên HaruBot cho đã luôn nha!" },
    { q: "Không biết bạn đang xem web có đói bụng chưa ta?", a: "Nhớ uống nước với nghỉ mắt chút nha~" }
  ];
  const SELF_QA_EN = [
    { q: "Wait, which app runs 4 Roblox accounts on ~2 MB RAM?", a: "Oh right! Rublox v4.8.4 with Native Rust core!" },
    { q: "Is Garden Of Dream lively today?", a: "Super lively! Over 1,000 members online right now~" },
    { q: "Need Nitro or Robux at 2 AM?", a: "Haru Store runs 24/7 automated SePay VietQR!" },
    { q: "Which bot catches raiders with Honeypot traps?", a: "HaruMod — 24/7 Discord security shield!" }
  ];

  const RIDDLES_VI = [
    { q: "Con gì càng chạy càng đứng yên một chỗ?", opts: ["Con đường", "Đồng hồ", "Cây quạt"], ans: 1, ok: "Chuẩn luôn! Kim đồng hồ chạy suốt mà vẫn đứng yên một chỗ đó~" },
    { q: "App nào trong Haru Ecosystem chạy lõi Native Rust chỉ ~2 MB RAM?", opts: ["Rublox", "Harune", "Haquiz AI"], ans: 0, ok: "Đỉnh quá! Chính là <strong>Rublox v4.8.4</strong> (Windows &amp; macOS) luôn nha!" },
    { q: "Cái gì càng chia sẻ nhiều thì càng còn nguyên vẹn?", opts: ["Tiền lì xì", "Niềm vui", "Pin điện thoại"], ans: 1, ok: "Đúng rồi nè~ Chia sẻ niềm vui thì ai cũng vui thêm hết!" },
    { q: "Bot nào có bẫy Honeypot &amp; Anti-Nuke bảo vệ server 24/7?", opts: ["HaruBot", "HaruMod", "HR Rejoin"], ans: 1, ok: "Chính xác! <strong>HaruMod</strong> là lá chắn thép bảo vệ Garden Of Dream đó!" }
  ];
  const RIDDLES_EN = [
    { q: "What has hands and a face, yet can't hold anything?", opts: ["A clock", "A robot", "A mirror"], ans: 0, ok: "Spot on! A clock ticks all day with hands and a face~" },
    { q: "Which Haru app uses Native Rust (~2 MB RAM) for multi-account Roblox?", opts: ["Rublox", "Harune", "Haquiz AI"], ans: 0, ok: "Nailed it! <strong>Rublox v4.8.4</strong> for Windows &amp; macOS!" },
    { q: "Which bot guards Discord servers 24/7 with Honeypot traps?", opts: ["HaruBot", "HaruMod", "HR Rejoin"], ans: 1, ok: "Correct! <strong>HaruMod</strong> keeps servers safe 24/7!" }
  ];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  /* ==================== PLAYFUL CONVERSATIONAL AI ENGINE ==================== */
  function buildReply(rawText, lang) {
    const original = (rawText || "").trim();
    const q = original.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const vi = lang !== "en";
    const you = playerName ? `<strong>${playerName}</strong>` : (vi ? "bạn" : "friend");

    const nameMatch = original.match(/(?:mình tên|tên mình là|tôi tên|tôi là|gọi mình là|my name is|call me|i'm|im)\s+([A-Za-zÀ-ỹ0-9_]{2,20})/i);
    if (nameMatch && nameMatch[1]) {
      const cleanName = nameMatch[1].replace(/[<>"]/g, "");
      playerName = cleanName;
      localStorage.setItem("haru_ai_player_name", cleanName);
      return {
        anim: "jump", fx: "✦",
        text: vi
          ? `Áaa chào <strong>${cleanName}</strong> nha! Haru-chan nhớ tên bạn rồi đó. Bạn muốn chơi mini-game hay khám phá sản phẩm nào cứ bấm chọn bên dưới nha!`
          : `Yay, nice to meet you <strong>${cleanName}</strong>! I'll remember your name. Pick a mini-game or explore Haru Ecosystem below!`,
        quick: vi
          ? [{ ico: "scissors", label: "Oẳn tù tì" }, { ico: "sparkle", label: "Bói nhân phẩm" }, { ico: "puzzle", label: "Đố vui" }]
          : [{ ico: "scissors", label: "Play RPS" }, { ico: "sparkle", label: "Roll my luck" }, { ico: "puzzle", label: "Riddle" }]
      };
    }

    if (/(mini-game|minigame|choi game voi haru|tro choi)/.test(q)) {
      return {
        anim: "dance", fx: "♪",
        text: vi
          ? `Chơi với Haru-chan nè ${you}! Chọn một trò bạn thích bên dưới nhé~`
          : `Let's play ${you}! Pick a mini-game below~`,
        quick: vi
          ? [{ ico: "scissors", label: "Oẳn tù tì" }, { ico: "sparkle", label: "Bói nhân phẩm" }, { ico: "puzzle", label: "Đố vui" }, { ico: "smile", label: "Kể chuyện cười" }]
          : [{ ico: "scissors", label: "Play RPS" }, { ico: "sparkle", label: "Roll my luck" }, { ico: "puzzle", label: "Riddle" }, { ico: "smile", label: "Tell me a joke" }]
      };
    }

    if (/(oan tu ti|rps|rock paper|choi keo bua bao)/.test(q)) {
      return {
        anim: "wave", fx: "✦",
        text: vi
          ? `Sẵn sàng rồi nè ${you}! Bạn chọn <strong>Kéo</strong>, <strong>Búa</strong> hay <strong>Bao</strong> nào?`
          : `Ready ${you}! Pick <strong>Scissors</strong>, <strong>Rock</strong>, or <strong>Paper</strong>!`,
        quick: vi
          ? [{ ico: "scissors", label: "Kéo" }, { ico: "rock", label: "Búa" }, { ico: "paper", label: "Bao" }]
          : [{ ico: "scissors", label: "Scissors" }, { ico: "rock", label: "Rock" }, { ico: "paper", label: "Paper" }]
      };
    }

    const rpsMove = /^(keo|scissors)/.test(q) ? 0 : (/^(bua|rock)/.test(q) ? 1 : (/^(bao|paper)/.test(q) ? 2 : -1));
    if (rpsMove !== -1) {
      const botMove = Math.floor(Math.random() * 3);
      const names = vi ? ["Kéo", "Búa", "Bao"] : ["Scissors", "Rock", "Paper"];
      const rpsQuick = vi
        ? [{ ico: "scissors", label: "Kéo" }, { ico: "rock", label: "Búa" }, { ico: "paper", label: "Bao" }]
        : [{ ico: "scissors", label: "Scissors" }, { ico: "rock", label: "Rock" }, { ico: "paper", label: "Paper" }];

      if (rpsMove === botMove) {
        return {
          anim: "think", fx: "?",
          text: vi ? `Haru cũng ra <strong>${names[botMove]}</strong>! Hòa rồi nè ${you}, làm lại ván nữa nha?` : `Haru also picked <strong>${names[botMove]}</strong>! It's a tie — rematch?`,
          quick: rpsQuick
        };
      }
      const userWon = (rpsMove === 0 && botMove === 2) || (rpsMove === 1 && botMove === 0) || (rpsMove === 2 && botMove === 1);
      if (userWon) {
        rpsWins++;
        localStorage.setItem("haru_ai_rps_wins", String(rpsWins));
        return {
          anim: "poke", fx: "!",
          text: vi
            ? `Haru ra <strong>${names[botMove]}</strong>... Ơ kìa ${you} thắng Haru rồi! (Tổng thắng: <code>${rpsWins}</code>). Ván sau Haru phục thù đó nha!`
            : `Haru picked <strong>${names[botMove]}</strong>... You beat me! (Wins: <code>${rpsWins}</code>). Rematch!`,
          quick: rpsQuick
        };
      }
      return {
        anim: "dance", fx: "♪",
        text: vi
          ? `Haha Haru ra <strong>${names[botMove]}</strong> — Haru thắng rồi nha ${you}! Nhảy ăn mừng một điệu nè~`
          : `Hehe Haru picked <strong>${names[botMove]}</strong> — Haru wins! Victory dance~`,
        quick: rpsQuick
      };
    }

    if (/(boi|nhan pham|gacha|may man|luck|roll|xuc xac|dice)/.test(q)) {
      const score = Math.floor(Math.random() * 101);
      let tier = "R", msgVi = "", msgEn = "";
      if (score >= 90) { tier = "SSR"; msgVi = "Nhân phẩm cực đỉnh! Hôm nay mở gacha hay săn đồ là nổ vàng chắc luôn!"; msgEn = "Legendary luck! Today is your golden day!"; }
      else if (score >= 65) { tier = "SR"; msgVi = "Khá hên luôn nha! Năng lượng hôm nay rất tốt, làm gì cũng suôn sẻ~"; msgEn = "Super solid luck today! Smooth sailing~"; }
      else if (score >= 35) { tier = "R"; msgVi = "Ổn áp bình yên~ Bật chút nhạc 48kHz trên HaruBot hoặc Harune chill cho lên mood nhé!"; msgEn = "Chill vibes today~ Put on some Hi-Fi music on Harune!"; }
      else { tier = "N"; msgVi = "Hơi xui nhẹ xíu thui, để Haru thổi bùa may mắn từ cánh bướm xanh cho bạn nha~"; msgEn = "A tiny bit unlucky — Haru casts a cyan butterfly luck charm on you~"; }
      return {
        anim: score >= 65 ? "dance" : "wave", fx: "✦",
        text: vi ? `<strong>Gacha Nhân Phẩm của ${you}</strong>: <code>${score}% · ${tier}</code><br>${msgVi}` : `<strong>${you}'s Daily Luck</strong>: <code>${score}% · ${tier}</code><br>${msgEn}`,
        quick: vi
          ? [{ ico: "sparkle", label: "Bói lại lần nữa" }, { ico: "puzzle", label: "Đố vui" }, { ico: "scissors", label: "Oẳn tù tì" }]
          : [{ ico: "sparkle", label: "Roll again" }, { ico: "puzzle", label: "Riddle" }, { ico: "scissors", label: "Play RPS" }]
      };
    }

    if (activeRiddle) {
      const idx = activeRiddle.opts.findIndex((o) => o.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === q);
      if (idx !== -1) {
        const solved = activeRiddle;
        activeRiddle = null;
        if (idx === solved.ans) {
          return {
            anim: "jump", fx: "✦",
            text: solved.ok,
            quick: vi
              ? [{ ico: "puzzle", label: "Đố câu khác" }, { ico: "sparkle", label: "Bói nhân phẩm" }, { ico: "scissors", label: "Oẳn tù tì" }]
              : [{ ico: "puzzle", label: "Another riddle" }, { ico: "sparkle", label: "Roll my luck" }, { ico: "scissors", label: "Play RPS" }]
          };
        }
        return {
          anim: "think", fx: "?",
          text: vi ? `Gần đúng rồi á! Đáp án thật là <strong>${solved.opts[solved.ans]}</strong> cơ. Thử câu khác không?` : `Almost! The answer was <strong>${solved.opts[solved.ans]}</strong>. Try another?`,
          quick: vi ? [{ ico: "puzzle", label: "Đố câu khác" }, { ico: "scissors", label: "Oẳn tù tì" }] : [{ ico: "puzzle", label: "Another riddle" }, { ico: "scissors", label: "Play RPS" }]
        };
      }
    }
    if (/(do vui|do cau khac|cau do|riddle|quiz)/.test(q) && !/haquiz/.test(q)) {
      activeRiddle = pick(vi ? RIDDLES_VI : RIDDLES_EN);
      return {
        anim: "think", fx: "?",
        text: (vi ? "<strong>Câu đố của Haru-chan:</strong><br>" : "<strong>Haru-chan's Riddle:</strong><br>") + activeRiddle.q,
        quick: activeRiddle.opts.map((opt) => ({ ico: "puzzle", label: opt }))
      };
    }

    if (/(buon|chan|met|stress|ap luc|co don|sad|tired|bored)/.test(q)) {
      return {
        anim: "wave", fx: "✦",
        text: vi
          ? `Ôi thương ${you} quá... Đừng buồn nữa nha. Mở <strong>Harune Hi-Fi</strong> nghe nhạc chill hoặc chơi <strong>oẳn tù tì</strong> với Haru-chan cho đỡ chán nè!`
          : `Hang in there ${you}! Chill with <strong>Harune Hi-Fi</strong> or play a quick game with Haru-chan!`,
        actions: [{ ico: "music", label: "Harune Hi-Fi", href: "https://haruki070909.github.io/harune/", ext: true }],
        quick: vi ? [{ ico: "scissors", label: "Oẳn tù tì" }, { ico: "smile", label: "Kể chuyện cười" }] : [{ ico: "scissors", label: "Play RPS" }, { ico: "smile", label: "Tell me a joke" }]
      };
    }
    if (/(ke chuyen|truyen cuoi|joke|vui di|funny)/.test(q)) {
      const jokesVi = [
        "Lập trình viên đi mua sữa: Vợ dặn 'Mua 1 hộp sữa, nếu có trứng thì mua 6'. Kết quả anh ta mang về... 6 hộp sữa!",
        "Tại sao con ma thích dùng HaruMod? Vì có bẫy Honeypot bắt hết đám spammer làm nó khỏi mất ngủ!",
        "Bí kíp treo 4 acc Roblox không nóng máy? Dùng Rublox lõi Rust chỉ ~2 MB RAM chứ còn gì nữa!"
      ];
      const jokesEn = [
        "Why do programmers prefer dark mode? Because light attracts bugs!",
        "Haru tried to catch a bug in the code... turns out it was just my cyan butterfly hairclip!"
      ];
      return {
        anim: "dance", fx: "♪",
        text: pick(vi ? jokesVi : jokesEn),
        quick: vi ? [{ ico: "smile", label: "Kể thêm câu nữa" }, { ico: "scissors", label: "Oẳn tù tì" }] : [{ ico: "smile", label: "Another joke" }, { ico: "scissors", label: "Play RPS" }]
      };
    }
    if (/(doi|an gi|food|hungry|tra sua|com|pho)/.test(q)) {
      return { anim: "jump", fx: "✦", text: vi ? `Nhắc đồ ăn là Haru cũng thèm bánh kem dâu với trà sữa luôn á! ${you} nhớ đi ăn cho có sức nha.` : `Ooh Haru wants strawberry cake and boba too! Go grab a bite ${you}!` };
    }
    if (/(sap di ngu|chuan bi ngu|di ngu lien|going to sleep|sleep soon)/.test(q)) {
      return {
        anim: "wave", fx: "✦",
        text: vi
          ? `Ngoan quá đi mất ${you}! Nhớ tắt màn hình sớm rồi ngủ thật ngon nha~ Mai dậy ghé chơi với Haru-chan tiếp nhé!`
          : `Good job ${you}! Turn off the screen soon and get a super cozy sleep~ See you tomorrow!`,
        quick: vi ? [{ ico: "smile", label: "Chúc Haru ngủ ngon" }] : [{ ico: "smile", label: "Good night Haru" }]
      };
    }
    if (/(cay game|thuc khuya|chua ngu|choi xiu nua|staying up|grinding)/.test(q)) {
      return {
        anim: "think", fx: "?",
        text: vi
          ? `Hả?! Khuya rồi mà ${you} vẫn còn thức hả... Haru lo lắm đó nha! Cố chơi thêm 15 phút nữa thôi rồi nhớ uống ngụm nước với đi ngủ sớm nhé!`
          : `Wait, still staying up this late ${you}?! Haru's worried about you! Wrap up soon, drink some water, and get some rest okay?`,
        quick: vi ? [{ ico: "smile", label: "Sắp đi ngủ liền nè" }, { ico: "music", label: "Bật nhạc chill dễ ngủ" }] : [{ ico: "smile", label: "Going to sleep soon" }, { ico: "music", label: "Chill music" }]
      };
    }
    if (/(may gio|gio roi|what time|an sang|an trua|an toi|bat nhac chill)/.test(q)) {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      const h = now.getHours();
      if (/bat nhac chill/.test(q)) {
        return {
          anim: "dance", fx: "♪",
          text: vi ? `Mở <strong>Harune Hi-Fi</strong> hoặc <strong>HaruBot</strong> bật chút nhạc nhẹ nhàng cho thư giãn nha ${you}~` : `Open <strong>Harune Hi-Fi</strong> for chill ad-free tracks ${you}~`,
          actions: [{ ico: "music", label: "Harune Hi-Fi", href: "https://haruki070909.github.io/harune/", primary: true, ext: true }]
        };
      }
      if (h >= 23 || h < 5) {
        return {
          anim: "think", fx: "?",
          text: vi
            ? `Bây giờ là <code>${hh}:${mm}</code> đêm rồi đó ${you}! Mấy giờ bạn mới chịu đi ngủ vậy hả?`
            : `It's already <code>${hh}:${mm}</code> at night ${you}! What time are you actually going to sleep?`,
          quick: vi ? [{ ico: "smile", label: "Sắp đi ngủ liền nè" }, { ico: "gamepad", label: "Đang cày game xíu nữa" }] : [{ ico: "smile", label: "Going to sleep soon" }, { ico: "gamepad", label: "Grinding a bit more" }]
        };
      }
      return {
        anim: "wave", fx: "✦",
        text: vi
          ? `Bây giờ là <code>${hh}:${mm}</code> nè ${you}! Nhớ ăn uống đầy đủ và nghỉ mắt chút nếu ngồi máy lâu nha~`
          : `It's <code>${hh}:${mm}</code> right now ${you}! Remember to stay hydrated and rest your eyes~`
      };
    }
    if (/(ngu ngon|good night|di ngu|khuya|sleep)/.test(q)) {
      return { anim: "sleep", fx: "z", text: vi ? `Chúc ${you} ngủ thật ngon nhé~ Haru cũng đi khò khò đây.` : `Sweet dreams ${you}~ Haru's getting sleepy too.` };
    }
    if (/(nhay|mua|dance|quay|xoay|spin|twirl)/.test(q)) {
      return { anim: "dance", fx: "♪", text: vi ? `Xem Haru-chan nhảy múa với xoay vòng nè ${you}~` : `Watch Haru-chan dance and twirl ${you}~` };
    }
    if (/(cam on|thank|tks|ty|hay qua|tuyet|gioi)/.test(q)) {
      return { anim: "jump", fx: "✦", text: vi ? `Không có gì đâu ${you} ơi! Được giúp bạn là Haru vui cả ngày rồi nè.` : `Anytime ${you}! Always happy to help.` };
    }

    if (/(robux|shop|store|mua|nap|sepay|vietqr|nitro|netflix|spotify|chatgpt|youtube|gia|rate|via|stock)/.test(q)) {
      return {
        anim: "jump", fx: "✦",
        text: vi
          ? `Ở <strong>Haru Store</strong> có sẵn <strong>27 gói</strong> (Nitro, Netflix, Spotify, ChatGPT, YouTube...) thanh toán <strong>SePay VietQR 24/7</strong> tự động siêu nhanh, kèm bảng <strong>Robux Live</strong> cập nhật kho &amp; rate thực.`
          : `<strong>Haru Store</strong> offers <strong>27 automated plans</strong> via <strong>24/7 SePay VietQR</strong>, plus a real-time <strong>Robux Live</strong> showroom.`,
        actions: [
          { ico: "bag", label: vi ? "Mở Haru Store" : "Open Haru Store", href: ROOT + "shop.html", primary: true },
          { ico: "sparkle", label: "Robux Live 24/7", href: ROOT + "shop.html?tab=robux" }
        ]
      };
    }
    if (/(rublox|hablox|roblox|multi|executor|standard|mac|macos|xattr|rust|afk|tile|cai dat)/.test(q)) {
      return {
        anim: "jump", fx: "✦",
        text: vi
          ? `<strong>Rublox v4.8.4</strong> lõi <strong>Native Rust (~2 MB RAM)</strong> chạy mượt cả <strong>Windows 10/11</strong> lẫn <strong>macOS Universal (M1–M4 / Intel)</strong>. Miễn phí 4 acc, có bản <em>Standard</em> sạch 100% và <em>Executor</em> (Lua Script Manager). Trên Mac chạy <code>xattr -cr</code> ở trang Rublox là mở ngay.`
          : `<strong>Rublox v4.8.4</strong> runs on <strong>Native Rust (~2 MB RAM)</strong> for <strong>Windows 10/11</strong> &amp; <strong>macOS Universal</strong> with 4 free slots.`,
        actions: [
          { ico: "bolt", label: vi ? "Mở trang Rublox v4.8.4" : "Open Rublox v4.8.4", href: ROOT + "rublox/", primary: true },
          { ico: "ext", label: "Win Standard (.zip)", href: "https://github.com/Haruki070909/haruki-legal/releases/download/hablox-v4.8.4/Rublox-Standard-v4.8.4.zip", ext: true }
        ]
      };
    }
    if (/(harumod|harubot|mod|nuke|honeypot|raid|ticket|log|bao mat|security|dashboard|nhac|fishing)/.test(q)) {
      return {
        anim: "jump", fx: "✦",
        text: vi
          ? `Bộ đôi Bot chạy 24/7: <strong>HaruBot v4 Ultra</strong> (Nhạc 48kHz, 14 Studio FX, ACS 1–20, Fishing RPG) và <strong>HaruMod</strong> (Anti-Nuke, Honeypot chống raid, 36 Action Logs, Ticket V2) — chỉnh trực tiếp trên Web Dashboard mới.`
          : `Our 24/7 Discord Bots: <strong>HaruBot v4 Ultra</strong> (48kHz Music, 14 FX, Fishing RPG) &amp; <strong>HaruMod</strong> (Anti-Nuke, Honeypot, 36 Logs, Ticket V2) with live Web Dashboards.`,
        actions: [
          { ico: "shield", label: "HaruMod Dashboard", href: ROOT + "dashboard.html", primary: true },
          { ico: "music", label: "HaruBot", href: ROOT + "harubot.html" },
          { ico: "shield", label: "HaruMod", href: ROOT + "harumod.html" }
        ]
      };
    }
    if (/(rejoin|cloudphone|ugphone|redfinger|ldcloud|hwid|termux|android)/.test(q)) {
      return {
        anim: "wave", fx: "✦",
        text: vi ? `<strong>HR Rejoin</strong> dành cho <strong>Cloudphone (UgPhone, Redfinger, LDCloud)</strong> với Watchdog 3 lớp và <strong>Reset HWID 24/7</strong> ngay trên Web Portal.` : `<strong>HR Rejoin</strong> keeps Android Cloudphones online with 3-layer auto-rejoin &amp; 24/7 Web HWID Reset.`,
        actions: [{ ico: "bolt", label: vi ? "Mở HR Rejoin Portal" : "Open HR Rejoin Portal", href: ROOT + "hr-rejoin.html", primary: true }]
      };
    }
    if (/(haquiz|hoc|bai tap|toan|ly|hoa|anh|alt\+q|extension|study)/.test(q)) {
      return {
        anim: "jump", fx: "✦",
        text: vi ? `<strong>Haquiz AI v1.3.0</strong> giải nhanh Toán, Lý, Hóa, Anh qua <code>Alt+Q</code> / <code>Alt+A</code> với <strong>15 lượt miễn phí</strong>.` : `<strong>Haquiz AI v1.3.0</strong> solves Math, Physics, Chemistry &amp; English via <code>Alt+Q</code> / <code>Alt+A</code> with 15 free credits.`,
        actions: [{ ico: "sparkle", label: vi ? "Mở Haquiz AI" : "Open Haquiz AI", href: ROOT + "haquiz/", primary: true }]
      };
    }
    if (/(harune|hifi|hi-fi|jam|karaoke|wave|dj)/.test(q)) {
      return {
        anim: "dance", fx: "♪",
        text: vi ? `<strong>Harune Hi-Fi</strong> nghe nhạc sạch không quảng cáo 24/7 trên Cloudflare Edge: Wave 60 FPS, AI DJ, Karaoke và phòng Jam.` : `<strong>Harune Hi-Fi</strong> streams ad-free 24/7 Hi-Fi audio with 60 FPS Wave Stage, AI DJ, Karaoke &amp; Jam Rooms.`,
        actions: [{ ico: "music", label: vi ? "Mở Harune Web App" : "Open Harune Web App", href: "https://haruki070909.github.io/harune/", primary: true, ext: true }]
      };
    }
    if (/(garden|dream|owner|haruki|kino|discord|support|ho tro|lien he|chu|admin|tac gia)/.test(q)) {
      return {
        anim: "jump", fx: "✦",
        text: vi
          ? `<strong>Garden Of Dream</strong> là cộng đồng chính thức do <strong>Owner Haruki (@haruki_kino)</strong> sáng lập! Vào server để nhận hỗ trợ Ticket 24/7, nghe nhạc, săn giveaway và xem cập nhật mới nhất nha~`
          : `<strong>Garden Of Dream</strong> is our official community by <strong>Owner Haruki (@haruki_kino)</strong>! Join for 24/7 ticket support, music &amp; giveaways~`,
        actions: [
          { ico: "butterfly", label: vi ? "Vào Garden Of Dream" : "Join Garden Of Dream", href: "https://discord.gg/gardenofdream", primary: true, ext: true },
          { ico: "ext", label: "Owner Profile", href: "https://discord.com/users/1028500296059596961", ext: true }
        ]
      };
    }
    if (/(dieu khoan|phap ly|bao mat|terms|privacy|legal|hoan tien|refund|bao hanh)/.test(q)) {
      return {
        anim: "wave", fx: "✦",
        text: vi ? `Mọi điều khoản, bảo mật <strong>Nghị định 13/2023</strong> và chính sách hoàn tiền của 7 app đều có đầy đủ tại Trung Tâm Pháp Lý nhé.` : `Full Terms, <strong>Decree 13/2023</strong> Privacy &amp; Refund policies are in our Legal Center.`,
        actions: [{ ico: "shield", label: vi ? "Mở Trung Tâm Pháp Lý" : "Open Legal Center", href: ROOT + "legal.html", primary: true }]
      };
    }
    if (/(xinh|de thuong|cute|yeu|iu|love|choc|gian|pout|chao|hello|hi|hey|alo|la ai|who are you|ten gi)/.test(q)) {
      const isTease = /(choc|gian|pout|yeu|iu|love|xinh|cute)/.test(q);
      return {
        anim: isTease ? "poke" : "wave", fx: isTease ? "!" : "✦",
        text: vi
          ? (isTease ? `Hmph! ${you} cứ khen với chọc Haru hoài làm Haru ngại quá đi à! Thôi chơi <strong>oẳn tù tì</strong> với Haru không?` : `Chào ${you} nha! Mình là <strong>Haru-chan</strong> — bạn cần hỗ trợ gì hay muốn chơi mini-game với mình nè?`)
          : (isTease ? `Hmph! Stop teasing Haru already ${you}! Wanna play <strong>RPS</strong> instead?` : `Hey ${you}! I'm <strong>Haru-chan</strong> — need help or want to play a mini-game?`),
        quick: vi
          ? [{ ico: "scissors", label: "Oẳn tù tì" }, { ico: "sparkle", label: "Bói nhân phẩm" }, { ico: "bag", label: "Haru Store & Robux" }]
          : [{ ico: "scissors", label: "Play RPS" }, { ico: "sparkle", label: "Roll my luck" }, { ico: "bag", label: "Haru Store & Robux" }]
      };
    }

    return {
      anim: "think", fx: "?",
      text: vi
        ? `Haru-chan nghe rõ nè ${you}! Bạn muốn <strong>chơi mini-game</strong> (oẳn tù tì, bói nhân phẩm, đố vui, kêu Haru nhảy múa) hay xem nhanh <strong>Haru Store, Rublox, Bot &amp; Garden Of Dream</strong>?`
        : `I'm listening ${you}! Want to <strong>play mini-games</strong> (RPS, daily luck, riddles, make Haru dance) or check <strong>Haru Store, Rublox, Bots &amp; Garden Of Dream</strong>?`,
      quick: vi
        ? [{ ico: "music", label: "Kêu Haru nhảy múa" }, { ico: "scissors", label: "Oẳn tù tì" }, { ico: "sparkle", label: "Bói nhân phẩm" }, { ico: "bag", label: "Haru Store & Robux" }]
        : [{ ico: "music", label: "Make Haru dance" }, { ico: "scissors", label: "Play RPS" }, { ico: "sparkle", label: "Roll my luck" }, { ico: "bag", label: "Haru Store & Robux" }]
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
    .h-svg-ico {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 14px;
      height: 14px;
      flex-shrink: 0;
    }
    .h-svg-ico svg { width: 100%; height: 100%; display: block; }

    .haru-ai-dock {
      display: flex;
      align-items: flex-start;
      gap: 6px;
      pointer-events: none;
    }

    /* Clean Side Speech Bubble positioned at face/mouth height so it feels like she's speaking */
    .haru-ai-bubble {
      pointer-events: auto;
      position: relative;
      margin-top: 22px;
      max-width: 245px;
      padding: 9px 14px;
      border-radius: 15px 15px 4px 15px;
      background: rgba(14, 17, 26, 0.94);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(139, 216, 255, 0.34);
      color: #f4f7fb;
      font-size: 0.79rem;
      font-weight: 600;
      line-height: 1.44;
      text-align: left;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.58), 0 0 18px rgba(56, 189, 248, 0.12);
      cursor: pointer;
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, opacity 0.25s ease;
    }
    .haru-ai-bubble::after {
      content: "";
      position: absolute;
      right: -5px;
      bottom: 8px;
      width: 9px;
      height: 9px;
      background: rgba(14, 17, 26, 0.96);
      border-right: 1px solid rgba(139, 216, 255, 0.34);
      border-bottom: 1px solid rgba(139, 216, 255, 0.34);
      transform: rotate(-45deg);
      pointer-events: none;
    }
    .haru-ai-bubble:hover { transform: translateY(-2px); border-color: rgba(56, 232, 212, 0.72); }
    .haru-ai-bubble.hidden { opacity: 0; pointer-events: none; transform: translateX(8px) scale(0.94); }

    /* 8-Frame Crisp Pixel-Art Actor */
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
      perspective: 420px;
      -webkit-tap-highlight-color: transparent;
    }
    .haru-pixel-actor {
      width: 104px;
      height: 144px;
      background-image: url('${SHEET_URL}');
      background-repeat: no-repeat;
      background-size: 800% 100%;
      background-position: 0% 0%;
      image-rendering: pixelated;
      image-rendering: crisp-edges;
      filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.65)) drop-shadow(0 0 14px rgba(56, 189, 248, 0.26));
      transform-origin: bottom center;
      transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), filter 0.2s ease;
    }
    .haru-pixel-actor.frame-0 { background-position: 0% 0%; }
    .haru-pixel-actor.frame-1 { background-position: 14.285714% 0%; }
    .haru-pixel-actor.frame-2 { background-position: 28.571429% 0%; }
    .haru-pixel-actor.frame-3 { background-position: 42.857143% 0%; }
    .haru-pixel-actor.frame-4 { background-position: 57.142857% 0%; }
    .haru-pixel-actor.frame-5 { background-position: 71.428571% 0%; }
    .haru-pixel-actor.frame-6 { background-position: 85.714286% 0%; }
    .haru-pixel-actor.frame-7 { background-position: 100% 0%; }

    /* Zero stiff rotate() wobbling — pure crisp sprite poses + gentle natural breath/step */
    .haru-pixel-actor.anim-breathe { animation: haruPixBreathe 3.2s ease-in-out infinite; }
    .haru-pixel-actor.anim-soft-lift { animation: haruSoftLift 0.7s ease-in-out 1; }
    .haru-pixel-actor.anim-step { animation: haruStepBob 0.36s ease-in-out infinite; }
    .haru-pixel-actor.anim-sleep { animation: haruPixSleep 3.8s ease-in-out infinite; }
    .haru-pixel-actor.anim-blush { animation: haruSoftBlush 0.55s ease-in-out 1; }

    @keyframes haruPixBreathe { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
    @keyframes haruSoftLift { 0%, 100% { transform: translateY(0); } 45% { transform: translateY(-5px); } }
    @keyframes haruStepBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
    @keyframes haruPixSleep { 0%, 100% { transform: translateY(2px); } 50% { transform: translateY(3px); } }
    @keyframes haruSoftBlush { 0%, 100% { transform: scale(1); } 40% { transform: scale(1.03, 0.98); } }

    .haru-ai-launcher {
      transition: transform 0.85s cubic-bezier(0.25, 0.9, 0.35, 1);
    }

    /* Ambient Glowing Cyan Butterfly Companion */
    .haru-butterfly-pet {
      position: absolute;
      left: 6px;
      top: 16px;
      width: 14px;
      height: 14px;
      color: #5eead4;
      opacity: 0;
      pointer-events: none;
      filter: drop-shadow(0 0 6px rgba(56, 232, 212, 0.85));
      transition: opacity 0.45s ease;
    }
    .haru-butterfly-pet.active {
      opacity: 1;
      animation: haruButterflyOrbit 3.4s ease-in-out infinite;
    }
    @keyframes haruButterflyOrbit {
      0% { transform: translate(0px, 6px) scale(0.92); }
      25% { transform: translate(22px, -8px) scale(1.06); }
      50% { transform: translate(44px, 2px) scale(0.95); }
      75% { transform: translate(20px, 12px) scale(1.05); }
      100% { transform: translate(0px, 6px) scale(0.92); }
    }

    .haru-fx-layer { position: absolute; inset: -14px -8px 20px -8px; pointer-events: none; overflow: visible; }
    .haru-fx-p {
      position: absolute;
      right: 12px;
      top: 10px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.92rem;
      font-weight: 800;
      color: #7dd3fc;
      text-shadow: 0 2px 10px rgba(56, 189, 248, 0.72);
      animation: haruFxFloat 1.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @keyframes haruFxFloat {
      0% { opacity: 0; transform: translate(0, 8px) scale(0.6); }
      22% { opacity: 1; transform: translate(var(--dx, 6px), -6px) scale(1.08); }
      100% { opacity: 0; transform: translate(calc(var(--dx, 6px) * 1.7), -34px) scale(0.85); }
    }

    /* ==================== FLAGSHIP OBSIDIAN CHAT PANEL ==================== */
    .haru-ai-panel {
      pointer-events: auto;
      width: min(378px, calc(100vw - 22px));
      height: min(554px, calc(100vh - 158px));
      background: linear-gradient(180deg, #0f121b 0%, #090b11 100%);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 22px;
      box-shadow:
        0 32px 84px rgba(0, 0, 0, 0.88),
        0 0 0 1px rgba(139, 216, 255, 0.08) inset;
      display: none;
      flex-direction: column;
      overflow: hidden;
      transform-origin: bottom right;
    }
    .haru-ai-panel.open {
      display: flex;
      animation: haruPanelOpen 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes haruPanelOpen {
      from { opacity: 0; transform: translateY(14px) scale(0.95); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .haru-ai-head {
      padding: 13px 16px;
      background: linear-gradient(180deg, rgba(56, 189, 248, 0.07) 0%, rgba(255, 255, 255, 0.01) 100%);
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .haru-ai-head-left { display: flex; align-items: center; gap: 11px; min-width: 0; }
    .haru-ai-mini-box {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: radial-gradient(circle at 50% 35%, rgba(56, 189, 248, 0.28), #080a10);
      border: 1.5px solid rgba(139, 216, 255, 0.48);
      overflow: hidden;
      padding: 0;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: transform 0.15s ease, border-color 0.15s ease;
    }
    .haru-ai-mini-box:hover { border-color: #7dd3fc; }
    .haru-ai-mini-box:active { transform: scale(0.9); }
    .haru-ai-mini-img {
      width: 56px;
      height: auto;
      margin-top: 1px;
      display: block;
      image-rendering: pixelated;
      image-rendering: crisp-edges;
    }
    .haru-ai-name-row { display: flex; align-items: center; gap: 7px; }
    .haru-ai-name { font-size: 0.93rem; font-weight: 800; color: #ffffff; letter-spacing: -0.015em; }
    .haru-ai-live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #22c55e;
      box-shadow: 0 0 8px rgba(34, 197, 94, 0.85);
      flex-shrink: 0;
    }
    .haru-ai-sub {
      font-size: 0.72rem;
      color: #8892a8;
      margin-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .haru-ai-head-btns { display: inline-flex; align-items: center; gap: 4px; flex-shrink: 0; }
    .haru-ai-icon-btn {
      width: 30px;
      height: 30px;
      border-radius: 9px;
      border: 1px solid transparent;
      background: transparent;
      color: #8892a8;
      cursor: pointer;
      display: grid;
      place-items: center;
      transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
    }
    .haru-ai-icon-btn:hover { background: rgba(255, 255, 255, 0.07); border-color: rgba(255, 255, 255, 0.09); color: #ffffff; }

    /* Custom Ultra-Clean Scrollbar (NO ugly Windows scrollbar arrows!) */
    .haru-ai-msgs {
      flex: 1;
      overflow-y: auto;
      padding: 16px 14px;
      display: flex;
      flex-direction: column;
      gap: 11px;
      scrollbar-width: thin;
      scrollbar-color: rgba(148, 163, 184, 0.22) transparent;
    }
    .haru-ai-msgs::-webkit-scrollbar { width: 5px; }
    .haru-ai-msgs::-webkit-scrollbar-track { background: transparent; }
    .haru-ai-msgs::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.24); border-radius: 999px; }
    .haru-ai-msgs::-webkit-scrollbar-thumb:hover { background: rgba(148, 163, 184, 0.42); }
    .haru-ai-msgs::-webkit-scrollbar-button { display: none; width: 0; height: 0; }

    .haru-row { display: flex; align-items: flex-end; gap: 9px; }
    .haru-row.user { justify-content: flex-end; }
    .haru-row-av {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: rgba(56, 189, 248, 0.14);
      border: 1px solid rgba(139, 216, 255, 0.36);
      overflow: hidden;
      flex-shrink: 0;
      display: flex;
      align-items: flex-start;
      justify-content: center;
    }
    .haru-row-av img { width: 38px; height: auto; margin-top: 1px; image-rendering: pixelated; }

    .haru-msg {
      max-width: 84%;
      padding: 11px 14px;
      border-radius: 16px;
      font-size: 0.82rem;
      line-height: 1.56;
      word-break: break-word;
    }
    .haru-msg.bot {
      background: #141824;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-bottom-left-radius: 5px;
      color: #e6ebf5;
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
      background: linear-gradient(135deg, rgba(56, 189, 248, 0.24), rgba(45, 212, 191, 0.18));
      border: 1px solid rgba(56, 189, 248, 0.44);
      color: #f8fafc;
      font-weight: 600;
      border-bottom-right-radius: 5px;
    }

    /* Sleek Stacked Menu Cards */
    .haru-menu-stack {
      display: flex;
      flex-direction: column;
      gap: 7px;
      margin-left: 37px;
      margin-top: 2px;
    }
    .haru-menu-item {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 11px;
      padding: 9px 12px;
      border-radius: 13px;
      background: #111520;
      border: 1px solid rgba(255, 255, 255, 0.08);
      color: #f1f5f9;
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 600;
      text-align: left;
      cursor: pointer;
      transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s ease;
    }
    .haru-menu-item:hover {
      background: #171d2c;
      border-color: rgba(56, 189, 248, 0.42);
      transform: translateX(2px);
    }
    .haru-menu-ico {
      width: 30px;
      height: 30px;
      border-radius: 9px;
      background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.24);
      color: #7dd3fc;
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }
    .haru-menu-ico .h-svg-ico { width: 15px; height: 15px; }
    .haru-menu-label { flex: 1; min-width: 0; }
    .haru-menu-chev { color: #64748b; display: inline-flex; transition: transform 0.16s ease, color 0.16s ease; }
    .haru-menu-item:hover .haru-menu-chev { transform: translateX(2px); color: #7dd3fc; }

    /* Crisp Quick-Reply & Action Pills placed cleanly BELOW the bubble */
    .haru-btn-row {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
      margin-left: 37px;
      margin-top: -3px;
    }
    .haru-msg-act,
    .haru-msg-quick {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 11px;
      border-radius: 10px;
      font-family: inherit;
      font-size: 0.75rem;
      font-weight: 600;
      text-decoration: none;
      white-space: nowrap;
      cursor: pointer;
      border: 1px solid rgba(255, 255, 255, 0.1);
      background: #121622;
      color: #e2e8f0;
      transition: background 0.15s ease, border-color 0.15s ease, transform 0.15s ease, color 0.15s ease;
    }
    .haru-msg-act .h-svg-ico,
    .haru-msg-quick .h-svg-ico { color: #7dd3fc; width: 13px; height: 13px; }
    .haru-msg-act:hover,
    .haru-msg-quick:hover {
      background: rgba(56, 189, 248, 0.14);
      border-color: rgba(56, 189, 248, 0.45);
      color: #ffffff;
      transform: translateY(-1px);
    }
    .haru-msg-act.primary {
      background: linear-gradient(135deg, #38bdf8, #2dd4bf);
      border-color: rgba(125, 211, 252, 0.5);
      color: #04131c;
      font-weight: 700;
    }
    .haru-msg-act.primary .h-svg-ico { color: #04131c; }
    .haru-msg-act.primary:hover { filter: brightness(1.07); color: #04131c; }

    /* Bottom Input + Footer */
    .haru-ai-foot {
      padding: 10px 14px 12px;
      border-top: 1px solid rgba(255, 255, 255, 0.07);
      background: #0a0c12;
    }
    .haru-ai-form {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 5px 6px 5px 13px;
      border-radius: 13px;
      background: #111520;
      border: 1px solid rgba(255, 255, 255, 0.1);
      transition: border-color 0.16s ease, box-shadow 0.16s ease;
    }
    .haru-ai-form:focus-within {
      border-color: rgba(56, 189, 248, 0.55);
      box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.12);
    }
    .haru-ai-input {
      flex: 1;
      min-width: 0;
      border: 0;
      background: transparent;
      color: #f8fafc;
      font-family: inherit;
      font-size: 0.82rem;
      outline: none;
    }
    .haru-ai-send {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      border: 0;
      background: rgba(56, 189, 248, 0.18);
      color: #7dd3fc;
      cursor: pointer;
      display: grid;
      place-items: center;
      flex-shrink: 0;
      transition: background 0.15s ease, color 0.15s ease, transform 0.15s ease;
    }
    .haru-ai-send:hover { background: #38bdf8; color: #04131c; transform: translateY(-1px); }
    .haru-ai-help-links {
      margin-top: 9px;
      text-align: center;
      font-size: 0.71rem;
      color: #64748b;
    }
    .haru-ai-help-links a {
      color: #cbd5e1;
      text-decoration: underline;
      text-underline-offset: 2px;
      margin: 0 4px;
    }
    .haru-ai-help-links a:hover { color: #7dd3fc; }

    @media (max-width: 560px) {
      .haru-ai-root { right: 8px; bottom: 8px; }
      .haru-pixel-actor { width: 84px; height: 116px; background-size: 800% 100%; }
      .haru-ai-bubble { font-size: 0.74rem; max-width: 195px; padding: 7px 11px; margin-top: 14px; }
    }
  `;
  document.head.appendChild(style);

  /* ==================== BUILD DOM ==================== */
  const root = document.createElement("div");
  root.className = "haru-ai-root";
  root.innerHTML = `
    <div id="haruAiPanel" class="haru-ai-panel" role="dialog" aria-label="Haru-chan AI Assistant">
      <div class="haru-ai-head">
        <div class="haru-ai-head-left">
          <button id="haruAiPokeBtn" type="button" class="haru-ai-mini-box" title="Chọc Haru-chan!">
            <img src="${SINGLE_URL}" alt="Haru-chan" class="haru-ai-mini-img" />
          </button>
          <div style="min-width:0;">
            <div class="haru-ai-name-row">
              <span class="haru-ai-name">Haru-chan</span>
              <span class="haru-ai-live-dot"></span>
            </div>
            <div id="haruAiSub" class="haru-ai-sub">Trợ lý Haru Ecosystem</div>
          </div>
        </div>
        <div class="haru-ai-head-btns">
          <button id="haruAiClearBtn" type="button" class="haru-ai-icon-btn" title="Về menu chính">${ico("reset")}</button>
          <button id="haruAiCloseBtn" type="button" class="haru-ai-icon-btn" title="Đóng">${ico("close")}</button>
        </div>
      </div>

      <div id="haruAiMsgs" class="haru-ai-msgs"></div>

      <div class="haru-ai-foot">
        <form id="haruAiForm" class="haru-ai-form" autocomplete="off">
          <input id="haruAiInput" class="haru-ai-input" type="text" placeholder="Nhập câu hỏi..." />
          <button class="haru-ai-send" type="submit" aria-label="Send">${ico("send")}</button>
        </form>
        <div id="haruAiHelpLinks" class="haru-ai-help-links">
          <span>Cần người thật?</span>
          <a href="https://discord.gg/gardenofdream" target="_blank" rel="noopener noreferrer">Garden Of Dream</a>·
          <a href="https://discord.com/users/1028500296059596961" target="_blank" rel="noopener noreferrer">Owner</a>·
          <a href="${ROOT}legal.html">Pháp lý</a>
        </div>
      </div>
    </div>

    <div class="haru-ai-dock">
      <button id="haruAiBubble" type="button" class="haru-ai-bubble">cần hỗ trợ gì nè?</button>
      <button id="haruAiLauncher" type="button" class="haru-ai-launcher" aria-label="Mở trò chuyện cùng Haru-chan">
        <div id="haruFxLayer" class="haru-fx-layer"></div>
        <div id="haruButterflyPet" class="haru-butterfly-pet">${ICONS.butterfly}</div>
        <div id="haruPixelActor" class="haru-pixel-actor frame-0 anim-breathe" role="img" aria-label="Haru-chan Pixel Chibi"></div>
      </button>
    </div>
  `;
  document.body.appendChild(root);

  const panel = document.getElementById("haruAiPanel");
  const launcher = document.getElementById("haruAiLauncher");
  const actor = document.getElementById("haruPixelActor");
  const fxLayer = document.getElementById("haruFxLayer");
  const butterflyPet = document.getElementById("haruButterflyPet");
  const bubble = document.getElementById("haruAiBubble");
  const msgsEl = document.getElementById("haruAiMsgs");
  const form = document.getElementById("haruAiForm");
  const input = document.getElementById("haruAiInput");
  const subEl = document.getElementById("haruAiSub");
  const helpLinksEl = document.getElementById("haruAiHelpLinks");
  const pokeBtn = document.getElementById("haruAiPokeBtn");

  let pokeCount = 0;
  let isHovering = false;
  let choreoTimers = [];
  let routineStep = 0;
  let lastInteractionAt = Date.now();

  function setFrame(idx) {
    actor.classList.remove("frame-0", "frame-1", "frame-2", "frame-3", "frame-4", "frame-5", "frame-6", "frame-7");
    actor.classList.add("frame-" + idx);
  }

  function clearChoreo() {
    choreoTimers.forEach((t) => clearTimeout(t));
    choreoTimers = [];
    actor.classList.remove("anim-soft-lift", "anim-step", "anim-sleep", "anim-blush");
    actor.classList.add("anim-breathe");
    actor.style.transform = "";
    launcher.style.transform = "";
    if (butterflyPet) butterflyPet.classList.remove("active");
  }

  function at(ms, fn) {
    const id = setTimeout(fn, ms);
    choreoTimers.push(id);
    return id;
  }

  function spawnFx(symbol, dx = 8) {
    const el = document.createElement("span");
    el.className = "haru-fx-p";
    el.textContent = symbol;
    el.style.setProperty("--dx", dx + "px");
    fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 1600);
  }

  function setBubbleText(text) {
    if (panel.classList.contains("open")) return;
    bubble.textContent = text;
    bubble.classList.remove("hidden");
  }

  // Real multi-frame choreographies (NO ugly CSS wobble!)
  function triggerAnim(type, durationMs = 2600) {
    clearChoreo();
    if (type === "jump") {
      // Sweet happy smile -> tiny airy delight -> gentle smile
      setFrame(1);
      actor.classList.remove("anim-breathe");
      actor.classList.add("anim-soft-lift");
      spawnFx("♡", 10);
      at(750, () => { setFrame(2); spawnFx("✦", -8); });
      at(1650, () => { setFrame(1); });
    } else if (type === "dance") {
      // Graceful multi-frame dance steps (Frame 4 <-> Frame 2 <-> Frame 1) + drifting music notes
      actor.classList.remove("anim-breathe");
      if (butterflyPet) butterflyPet.classList.add("active");
      setFrame(4); spawnFx("♪", -10);
      at(850, () => { setFrame(2); spawnFx("♫", 10); });
      at(1700, () => { setFrame(4); actor.style.transform = "scaleX(-1)"; spawnFx("♪", -8); });
      at(2550, () => { actor.style.transform = ""; setFrame(1); spawnFx("♡", 10); });
      at(3500, () => { setFrame(4); spawnFx("♫", 8); });
    } else if (type === "stroll") {
      // Dainty little walk left, look curiously, wave, then walk back!
      actor.classList.remove("anim-breathe");
      actor.classList.add("anim-step");
      setFrame(0);
      launcher.style.transform = "translateX(-28px)";
      at(420, () => { setFrame(4); });
      at(900, () => {
        actor.classList.remove("anim-step");
        setFrame(5);
        spawnFx("?", 10);
      });
      at(2100, () => {
        setFrame(2);
        spawnFx("♡", -8);
      });
      at(3000, () => {
        actor.classList.add("anim-step");
        actor.style.transform = "scaleX(-1)";
        launcher.style.transform = "translateX(0px)";
      });
      at(3850, () => {
        actor.classList.remove("anim-step");
        actor.style.transform = "";
        setFrame(1);
        spawnFx("✦", 8);
      });
    } else if (type === "butterflyPlay") {
      // Glowing cyan butterfly flutters in -> Haru looks curiously -> gently waves -> smiles happily!
      if (butterflyPet) butterflyPet.classList.add("active");
      setFrame(5);
      at(1100, () => { setFrame(2); spawnFx("✦", 10); });
      at(2200, () => { setFrame(1); spawnFx("♡", -8); });
      at(3300, () => { setFrame(2); });
    } else if (type === "twirl" || type === "shy") {
      // Shy affectionate "nũng nịu" sequence: curious peek -> soft blush smile -> wave!
      setFrame(5);
      at(900, () => {
        setFrame(1);
        actor.classList.remove("anim-breathe");
        actor.classList.add("anim-blush");
        spawnFx("♡", 10);
      });
      at(1800, () => { spawnFx("♡", -8); setFrame(2); });
      at(2800, () => { setFrame(1); });
    } else if (type === "think") {
      setFrame(5);
      spawnFx("?", 12);
      at(1600, () => { setFrame(0); });
      at(1850, () => { setFrame(5); });
    } else if (type === "sit") {
      // Sit down neatly, blink softly while waiting
      setFrame(6);
      at(1900, () => { setFrame(7); });
      at(2350, () => { setFrame(6); });
      at(3600, () => { spawnFx("♡", 8); });
    } else if (type === "sleep") {
      // Smoothly sit -> nod off -> peaceful sleep with floating Zzz
      setFrame(6);
      at(950, () => {
        setFrame(7);
        actor.classList.remove("anim-breathe");
        actor.classList.add("anim-sleep");
        spawnFx("z", 8);
      });
      at(2300, () => spawnFx("Z", 12));
      at(3700, () => spawnFx("z", 9));
      at(5000, () => spawnFx("Z", 13));
    } else if (type === "poke") {
      setFrame(5);
      actor.classList.remove("anim-breathe");
      actor.classList.add("anim-blush");
      spawnFx("!", 10);
      at(700, () => { setFrame(1); spawnFx("♡", -8); });
    } else if (type === "wave") {
      setFrame(2);
      spawnFx("✦", 8);
      at(1200, () => { setFrame(1); });
    } else {
      setFrame(0);
    }

    if (durationMs > 0) {
      at(durationMs, () => {
        if (!isHovering && !panel.classList.contains("open")) {
          clearChoreo();
          setFrame(0);
        }
      });
    }
  }

  /* ==================== TIME-AWARE & CONTEXT-AWARE LIVING SOUL ENGINE ==================== */
  let bubbleActionQuery = "";

  function getTimeAwarePrompt(vi) {
    const now = new Date();
    const h = now.getHours();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");

    if (h >= 23 || h < 5) {
      return {
        anim: "think",
        fx: "?",
        text: vi
          ? `Ủa ${hh}:${mm} khuya rồi đó... mấy giờ bạn mới đi ngủ vậy?`
          : `Wait, it's ${hh}:${mm} already... what time are you going to sleep?`,
        query: vi ? "Mấy giờ rồi Haru?" : "What time is it?"
      };
    }
    if (h >= 5 && h < 10) {
      return {
        anim: "wave",
        fx: "✦",
        text: vi
          ? `Chào buổi sáng (${hh}:${mm})! Bạn ăn sáng chưa nè?`
          : `Good morning (${hh}:${mm})! Have you had breakfast yet?`,
        query: vi ? "Chào Haru!" : "Hi Haru!"
      };
    }
    if (h >= 11 && h < 14) {
      return {
        anim: "think",
        fx: "?",
        text: vi
          ? `Trưa rồi đó (${hh}:${mm})~ bạn ăn cơm trưa chưa vậy?`
          : `Lunchtime (${hh}:${mm})~ did you eat yet?`,
        query: vi ? "Đói bụng quá" : "I'm hungry"
      };
    }
    if (h >= 18 && h < 23) {
      return {
        anim: "wave",
        fx: "♪",
        text: vi
          ? `Tối rồi nè~ hôm nay của bạn có vui không? Kể Haru nghe đi!`
          : `Evening vibes~ how was your day? Come chat with Haru!`,
        query: vi ? "Chơi game với Haru" : "Play mini-games with Haru"
      };
    }
    return {
      anim: "think",
      fx: "?",
      text: vi
        ? "Nè nè, bạn đang tìm app nào trong Haru Ecosystem vậy ta?"
        : "Psst, which Haru Ecosystem app are you checking out?",
      query: ""
    };
  }

  function runNextAutonomousLife() {
    if (isHovering || panel.classList.contains("open")) return;
    const vi = getLang() !== "en";
    const idleSec = (Date.now() - lastInteractionAt) / 1000;
    const hour = new Date().getHours();
    const isLateNight = hour >= 23 || hour < 5;
    routineStep++;
    bubbleActionQuery = "";

    // Late-night priority: frequently look curious & ask when they're sleeping, or get sleepy!
    if (isLateNight && routineStep % 3 === 1) {
      const tp = getTimeAwarePrompt(vi);
      triggerAnim("think", 5200);
      spawnFx("?", 12);
      bubbleActionQuery = tp.query;
      setBubbleText(tp.text);
      return;
    }

    if (idleSec > 50 && routineStep % 3 === 0) {
      triggerAnim("sleep", 6800);
      setBubbleText(vi ? "Khò khò... bấm gọi Haru dậy nha... zzz" : "Zzz... tap to wake Haru up...");
      return;
    }
    if (idleSec > 30 && routineStep % 4 === 0) {
      triggerAnim("sit", 5500);
      setBubbleText(vi ? "Chán quá... ngồi chống cằm đợi bạn nè~" : "So bored... sitting here waiting for you~");
      return;
    }

    const actions = ["butterflyPlay", "timeCare", "stroll", "selfQA", "shy", "dance", "curiousAsk", "sit", "sleep"];
    const act = actions[(routineStep - 1) % actions.length];

    if (act === "butterflyPlay") {
      triggerAnim("butterflyPlay", 4400);
      setBubbleText(vi ? "Kìa có bé bướm xanh bay quanh Haru nè~ dễ thương quá ♡" : "Look, a tiny cyan butterfly is fluttering around Haru~ ♡");
    } else if (act === "stroll") {
      triggerAnim("stroll", 4400);
      setBubbleText(vi ? "Đi dạo một vòng xem bạn đang lướt gì nè~" : "Taking a tiny stroll to see what you're browsing~");
    } else if (act === "timeCare") {
      const tp = getTimeAwarePrompt(vi);
      triggerAnim(tp.anim, 5200);
      spawnFx(tp.fx, 10);
      bubbleActionQuery = tp.query;
      setBubbleText(tp.text);
    } else if (act === "dance") {
      triggerAnim("dance", 4400);
      setBubbleText(vi ? "Nghe nhạc êm dịu cùng Haru một xíu đi mà~ ♪" : "Swaying softly to chill music with Haru~ ♪");
    } else if (act === "shy") {
      triggerAnim("shy", 3800);
      setBubbleText(vi ? "Nè~ ở lại nói chuyện với Haru thêm chút xíu đi mà ♡" : "Stay and chat with Haru a little longer please~ ♡");
    } else if (act === "curiousAsk") {
      const asks = vi
        ? [
            { t: "Hứ... nãy giờ không thèm bấm vào Haru luôn á~", q: "Chào Haru!" },
            { t: "Nè nè, muốn thử bói nhân phẩm hôm nay cùng Haru không?", q: "Bói nhân phẩm" },
            { t: "Chơi một ván oẳn tù tì với Haru cho vui đi mà~", q: "Oẳn tù tì" }
          ]
        : [
            { t: "Hmph... you haven't talked to Haru for a while~", q: "Hi Haru!" },
            { t: "Psst, wanna roll your daily luck with Haru?", q: "Roll my luck" },
            { t: "Play a cozy round of Rock-Paper-Scissors with me~", q: "Play RPS" }
          ];
      const item = pick(asks);
      triggerAnim("think", 5000);
      spawnFx("?", 12);
      bubbleActionQuery = item.q;
      setBubbleText(item.t);
    } else if (act === "selfQA") {
      const qa = pick(vi ? SELF_QA_VI : SELF_QA_EN);
      triggerAnim("think", 2900);
      setBubbleText(qa.q);
      setTimeout(() => {
        if (isHovering || panel.classList.contains("open")) return;
        triggerAnim("jump", 3000);
        spawnFx("♡", 12);
        setBubbleText(qa.a);
      }, 2950);
    } else if (act === "hop") {
      triggerAnim("jump", 3000);
      setBubbleText(vi ? "cần hỗ trợ gì cứ gọi Haru nha~ ♡" : "need anything? just call Haru~ ♡");
    } else if (act === "sit") {
      triggerAnim("sit", 5200);
      setBubbleText(vi ? "Ngồi đây đợi bạn hoài luôn á... bấm Haru đi mà~" : "Sitting here waiting for you... tap Haru~");
    } else if (act === "sleep") {
      triggerAnim("sleep", 6000);
      setBubbleText(vi ? "Buồn ngủ quá... khò khò... gọi Haru dậy nha~" : "Getting sleepy... zZz... wake Haru up~");
    }
  }

  // React warmly when visitor returns to the tab!
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !panel.classList.contains("open")) {
      const vi = getLang() !== "en";
      triggerAnim("wave", 3000);
      spawnFx("✦", 10);
      setBubbleText(vi ? "Á bạn quay lại rồi nè! Haru đợi nãy giờ đó~" : "Welcome back! Haru was waiting for you~");
    }
  });

  // React once when visitor scrolls to Garden Of Dream & Owner section (#about)
  const aboutEl = document.getElementById("about");
  if (aboutEl && "IntersectionObserver" in window) {
    let aboutGreeted = false;
    const obs = new IntersectionObserver((entries) => {
      if (aboutGreeted || panel.classList.contains("open")) return;
      if (entries[0] && entries[0].isIntersecting) {
        aboutGreeted = true;
        const vi = getLang() !== "en";
        triggerAnim("jump", 3400);
        spawnFx("✦", 10);
        bubbleActionQuery = vi ? "Garden Of Dream & Hỗ trợ" : "Garden Of Dream Support";
        setBubbleText(vi ? "Garden Of Dream với Owner Haruki đó! Màu tự đổi theo avatar xịn hông?" : "That's Garden Of Dream & Owner Haruki! Love the adaptive colors?");
      }
    }, { threshold: 0.35 });
    obs.observe(aboutEl);
  }

  setInterval(() => {
    if (isHovering || panel.classList.contains("open")) return;
    if (actor.classList.contains("frame-0") && !actor.className.includes("anim-")) {
      setFrame(1);
      setTimeout(() => {
        if (actor.classList.contains("frame-1") && !actor.className.includes("anim-")) setFrame(0);
      }, 190);
    }
  }, 3600);

  setTimeout(runNextAutonomousLife, 4500);
  setInterval(runNextAutonomousLife, 8200);

  launcher.addEventListener("pointerenter", () => {
    isHovering = true;
    lastInteractionAt = Date.now();
    const wasSleeping = actor.classList.contains("frame-7") || actor.classList.contains("frame-6");
    clearChoreo();
    if (wasSleeping) {
      setFrame(1);
      spawnFx("♡", 10);
      setBubbleText(getLang() === "en" ? "Oh! I'm awake~" : "Á! Haru dậy rồi nè~");
      at(550, () => { if (isHovering) setFrame(2); });
    } else {
      setFrame(2);
      spawnFx("♡", 10);
    }
  });
  launcher.addEventListener("pointerleave", () => {
    isHovering = false;
    if (!panel.classList.contains("open")) {
      clearChoreo();
      setFrame(0);
    }
  });

  /* ==================== CHAT UI & CUSTOM VECTOR MENU ==================== */
  function syncCopy() {
    const vi = getLang() !== "en";
    subEl.textContent = vi ? "Trợ lý Haru Ecosystem" : "Haru Ecosystem Assistant";
    input.placeholder = vi ? "Nhập câu hỏi..." : "Type a message...";
    helpLinksEl.innerHTML = vi
      ? `<span>Cần người thật?</span> <a href="https://discord.gg/gardenofdream" target="_blank" rel="noopener noreferrer">Garden Of Dream</a>·<a href="https://discord.com/users/1028500296059596961" target="_blank" rel="noopener noreferrer">Owner</a>·<a href="${ROOT}legal.html">Pháp lý</a>`
      : `<span>Need a human?</span> <a href="https://discord.gg/gardenofdream" target="_blank" rel="noopener noreferrer">Garden Of Dream</a>·<a href="https://discord.com/users/1028500296059596961" target="_blank" rel="noopener noreferrer">Owner</a>·<a href="${ROOT}legal.html">Legal</a>`;
    if (!panel.classList.contains("open") && (bubble.textContent === "cần hỗ trợ gì nè?" || bubble.textContent === "need support ?")) {
      bubble.textContent = vi ? "cần hỗ trợ gì nè?" : "need support ?";
    }
  }

  function appendMessage(role, html, actions, quick) {
    const row = document.createElement("div");
    row.className = "haru-row " + role;

    if (role === "bot") {
      const av = document.createElement("div");
      av.className = "haru-row-av";
      av.innerHTML = `<img src="${SINGLE_URL}" alt="Haru" />`;
      row.appendChild(av);
    }

    const msg = document.createElement("div");
    msg.className = "haru-msg " + role;
    msg.innerHTML = html;
    row.appendChild(msg);
    msgsEl.appendChild(row);

    // Render action/quick-reply buttons cleanly BELOW the bubble with custom SVG icons
    if ((Array.isArray(actions) && actions.length) || (Array.isArray(quick) && quick.length)) {
      const btnRow = document.createElement("div");
      btnRow.className = "haru-btn-row";
      (actions || []).forEach((a) => {
        const link = document.createElement("a");
        link.className = "haru-msg-act" + (a.primary ? " primary" : "");
        link.href = a.href;
        if (a.ext) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
        link.innerHTML = `${ico(a.ico || "ext")}<span>${a.label}</span>`;
        btnRow.appendChild(link);
      });
      (quick || []).forEach((qItem) => {
        const qObj = typeof qItem === "string" ? { ico: "sparkle", label: qItem } : qItem;
        const qb = document.createElement("button");
        qb.type = "button";
        qb.className = "haru-msg-quick";
        qb.innerHTML = `${ico(qObj.ico)}<span>${qObj.label}</span>`;
        qb.onclick = () => sendUserMessage(qObj.label);
        btnRow.appendChild(qb);
      });
      msgsEl.appendChild(btnRow);
    }

    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function appendWelcomeMenu() {
    msgsEl.innerHTML = "";
    activeRiddle = null;
    const vi = getLang() !== "en";
    const greet = playerName
      ? (vi ? `Chào mừng <strong>${playerName}</strong> quay lại! Mình là Haru-chan. Chọn một mục bên dưới hoặc gõ câu hỏi nhé.` : `Welcome back <strong>${playerName}</strong>! I'm Haru-chan. Pick an option below or type a question.`)
      : (vi ? `Chào bạn, mình là <strong>Haru-chan</strong>! Bạn cần giúp gì? Chọn một mục bên dưới hoặc gõ câu hỏi nhé.` : `Hi there, I'm <strong>Haru-chan</strong>! How can I help? Pick an option below or type a question.`);

    appendMessage("bot", greet);

    const items = vi ? [
      { ico: "bag", label: "Haru Store & Robux Live 24/7", query: "Haru Store & Robux" },
      { ico: "bolt", label: "Tải & Cài đặt Rublox v4.8.4 (Win / Mac)", query: "Tải Rublox v4.8.4" },
      { ico: "shield", label: "HaruBot, HaruMod & Web Dashboard", query: "HaruBot & HaruMod Dashboard" },
      { ico: "gamepad", label: "Chơi Mini-game (Oẳn tù tì · Bói · Đố vui)", query: "Chơi game với Haru" },
      { ico: "butterfly", label: "Cộng đồng Garden Of Dream & Hỗ trợ", query: "Garden Of Dream & Hỗ trợ" }
    ] : [
      { ico: "bag", label: "Haru Store & Robux Live 24/7", query: "Haru Store & Robux" },
      { ico: "bolt", label: "Download & Setup Rublox v4.8.4 (Win / Mac)", query: "Download Rublox v4.8.4" },
      { ico: "shield", label: "HaruBot, HaruMod & Web Dashboards", query: "HaruBot & HaruMod Dashboard" },
      { ico: "gamepad", label: "Play Mini-games (RPS · Daily Luck · Riddle)", query: "Play mini-games with Haru" },
      { ico: "butterfly", label: "Garden Of Dream Community & Support", query: "Garden Of Dream Support" }
    ];

    const stack = document.createElement("div");
    stack.className = "haru-menu-stack";
    items.forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "haru-menu-item";
      btn.innerHTML = `<span class="haru-menu-ico">${ico(it.ico)}</span><span class="haru-menu-label">${it.label}</span><span class="haru-menu-chev">${ico("chev")}</span>`;
      btn.onclick = () => sendUserMessage(it.query);
      stack.appendChild(btn);
    });
    msgsEl.appendChild(stack);
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function sendUserMessage(text) {
    const clean = (text || "").trim();
    if (!clean) return;
    lastInteractionAt = Date.now();
    const esc = clean.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    appendMessage("user", esc);
    input.value = "";
    triggerAnim("think", 320);

    setTimeout(() => {
      const reply = buildReply(clean, getLang());
      triggerAnim(reply.anim || "jump", 2400);
      spawnFx(reply.fx || "✦", 10);
      appendMessage("bot", reply.text, reply.actions, reply.quick);
    }, 260);
  }

  function togglePanel(forceState) {
    lastInteractionAt = Date.now();
    const willOpen = typeof forceState === "boolean" ? forceState : !panel.classList.contains("open");
    panel.classList.toggle("open", willOpen);
    bubble.classList.toggle("hidden", willOpen);
    if (willOpen) {
      syncCopy();
      if (!msgsEl.children.length) appendWelcomeMenu();
      triggerAnim("wave", 1600);
      setTimeout(() => input.focus(), 120);
    } else {
      clearChoreo();
      setFrame(0);
    }
  }

  launcher.addEventListener("click", () => togglePanel());
  bubble.addEventListener("click", () => {
    const q = bubbleActionQuery;
    bubbleActionQuery = "";
    togglePanel(true);
    if (q) setTimeout(() => sendUserMessage(q), 220);
  });
  document.getElementById("haruAiCloseBtn").addEventListener("click", () => togglePanel(false));
  document.getElementById("haruAiClearBtn").addEventListener("click", () => {
    appendWelcomeMenu();
    triggerAnim("twirl", 1600);
  });
  pokeBtn.addEventListener("click", () => {
    pokeCount++;
    lastInteractionAt = Date.now();
    triggerAnim("poke", 900);
    const vi = getLang() !== "en";
    const linesVi = [
      "Hmph! Sao lại chọc má Haru-chan thế hả?!",
      "Chọc nữa là Haru giận thật đó nha... chơi oẳn tù tì phân thắng thua đi!",
      "Thôi được rồi, Haru không giận nữa~ Kêu Haru nhảy múa xem không?"
    ];
    const linesEn = [
      "Hmph! Why are you poking Haru-chan's cheek?!",
      "Keep poking and Haru's challenging you to Rock-Paper-Scissors!",
      "Okay okay, Haru forgives you~ Want to watch me dance?"
    ];
    const arr = vi ? linesVi : linesEn;
    appendMessage(
      "bot",
      arr[(pokeCount - 1) % arr.length],
      null,
      vi ? [{ ico: "music", label: "Kêu Haru nhảy múa" }, { ico: "scissors", label: "Oẳn tù tì" }] : [{ ico: "music", label: "Make Haru dance" }, { ico: "scissors", label: "Play RPS" }]
    );
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendUserMessage(input.value);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("open")) togglePanel(false);
  });

  const langObserver = new MutationObserver(() => syncCopy());
  langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  syncCopy();
})();
