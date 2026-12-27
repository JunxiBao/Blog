// Language Manager — apply language immediately (before DOM renders) to reduce flash
(function () {
  var supported = ["en", "zh"];

  function detectLang() {
    // 1. URL param takes priority (user explicitly chose)
    try {
      var urlLang = new URLSearchParams(location.search).get("lang");
      if (urlLang && supported.indexOf(urlLang) !== -1) return urlLang;
    } catch (e) { }
    // 2. No URL param → follow system language
    try {
      var nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
      if (nav.indexOf('zh') === 0) return 'zh';
    } catch (e) { }
    return 'en';
  }

  var currentLang = detectLang();
  document.documentElement.setAttribute("data-lang", currentLang);
  document.documentElement.setAttribute(
    "lang",
    currentLang === "zh" ? "zh-CN" : "en",
  );

  // ─── Translations ────────────────────────────────────────────────────────────
  var T = {
    // Page titles
    "page.title.home": {
      en: "Home - JunxiBao's Blog",
      zh: "主页 - 鲍俊希的博客",
    },
    "page.title.passage": {
      en: "Articles - JunxiBao's Blog",
      zh: "文章 - 鲍俊希的博客",
    },

    // Shared nav
    "nav.about": { en: "About", zh: "关于我" },
    "nav.articles": { en: "Articles", zh: "文章" },
    "nav.apps": { en: "Apps", zh: "应用中心" },
    "nav.email": { en: "Email", zh: "邮件联系" },
    "home.picks": { en: "From the journal", zh: "几篇随笔" },
    "home.pick.apps": { en: "Making apps", zh: "开发" },
    "home.pick.exams": { en: "Exams", zh: "考试" },
    "home.pick.daily": { en: "Daily life", zh: "日常" },

    // Shared modals / buttons
    "modal.close": { en: "Close", zh: "关闭" },
    "btn.backToTop": { en: "Back to top", zh: "返回顶部" },

    // ── home.html ─────────────────────────────────────────────────────────────
    "home.hero.title": { en: "Welcome to My Website", zh: "欢迎来到我的网站" },
    "home.hero.subtitle": {
      en: "In this page, I will record my study life, welcome to watch",
      zh: "在这里，我会记录我的学习生活，欢迎观看",
    },

    "home.profile.h2": { en: "Hello, I'm Junxi Bao", zh: "你好，我是鲍俊希" },
    "home.profile.p1": { en: "I keep this journal for the little things I’d like to remember, from everyday moments to ideas that turn into projects.", zh: "我把想留住的日常写在这里，也记下那些从一个念头慢慢变成现实的小项目。" },
    "home.profile.p2": { en: "Sometimes it’s a photo. Other times it’s a few notes on building an app or getting the lights in my room to turn on at just the right time.", zh: "有时是一张照片，有时是几页笔记，写写一个应用是怎么做出来的，或是怎样让房间里的灯在合适的时候亮起来。" },
    "home.profile.p3": {
      en: "Join me as I explore the intersection of creativity and technology, sharing insights, challenges, and discoveries along the way.",
      zh: "欢迎与我一起探索创意与技术的交汇处，共同分享见解、挑战与发现。",
    },


    "home.skills.h2": { en: "Craft & Explorations", zh: "探索与创作领域" },

    "skill.app-dev.name": { en: "Application development", zh: "应用开发" },
    "skill.app-dev.desc": {
      en: "SQL database, Capacitor Framework, API keys, Network Request",
      zh: "SQL数据库，Capacitor框架，API密钥，网络请求",
    },
    "skill.smart-home.name": { en: "Smart Home", zh: "智能家居" },
    "skill.smart-home.desc": {
      en: "Home Assistant, IoT, Automation",
      zh: "Home Assistant，物联网，自动化",
    },
    "skill.web-dev.name": { en: "Web Development", zh: "网页开发" },
    "skill.web-dev.desc": {
      en: "HTML, CSS, JavaScript",
      zh: "HTML，CSS，JavaScript",
    },
    "skill.raspberry-pi.name": { en: "Raspberry Pi", zh: "树莓派" },
    "skill.raspberry-pi.desc": {
      en: "Embedded Systems, Linux, Face Recognition",
      zh: "嵌入式系统，Linux，人脸识别",
    },
    "skill.web3.name": { en: "Web 3", zh: "Web 3" },
    "skill.web3.desc": {
      en: "Blockchain, Smart Contracts, DApps",
      zh: "区块链，智能合约，去中心化应用",
    },

    "home.apps.h2": { en: "Handcrafted Apps", zh: "独立开发作品" },
    "home.apps.subtitle": {
      en: "Discover the software and tools I've built",
      zh: "探索我开发的应用软件和实用工具",
    },
    "home.apps.btn": { en: "<i data-lucide='smartphone'></i> Open App List", zh: "<i data-lucide='smartphone'></i> 打开应用列表" },
    "home.apps.modal.title": { en: "Application list", zh: "应用列表" },
    "home.apps.purpura.title": { en: "Purpura Elf", zh: "紫癜精灵" },
    "home.apps.purpura.desc": { en: "A classmate who lives with purpura and I built this app to keep a record of symptoms and track changes over time.", zh: "我和一位患有紫癜的同学一起做了这款应用，用它记录症状，追踪病情变化。" },
    "home.apps.seasons.title": { en: "The Four Seasons", zh: "人间四季" },
    "home.apps.seasons.desc": { en: "On a walk, my mother told me she wanted a simple calendar with lunar dates and no ads. I made one for her.", zh: "散步时，妈妈说想要一个简单、能看农历，又没有广告的日历。于是我动手做了一个。" },
    "home.apps.easyagent.title": { en: "Easy Agent", zh: "Easy Agent" },
    "home.apps.easyagent.desc": { en: "I built a shortcut for the AI tools I use. Option + Space opens a chat with a local or remote agent over ACP.", zh: "我给常用的 AI 工具做了一个快捷入口。按下 Option + 空格，就能通过 ACP 和本地或远程助手对话。" },
    "home.apps.wechatautoreply.title": { en: "WeChatAutoReply", zh: "微信AI自动回复 (WeChatAutoReply)" },
    "home.apps.wechatautoreply.desc": { en: "A native macOS tool that uses the accessibility API to read incoming WeChat messages and reply automatically.", zh: "一个用 macOS 原生无障碍接口读取微信新消息、自动回复的工具。" },

    "home.cta.h2": {
      en: "Ready to Explore My Projects?",
      zh: "准备探索我的项目了吗？",
    },
    "home.cta.p": {
      en: "Discover the fascinating world of technology through my articles and projects",
      zh: "通过我的文章和项目，探索精彩的科技世界",
    },
    "home.cta.articles": { en: "<i data-lucide='book-open'></i> Read Articles", zh: "<i data-lucide='book-open'></i> 阅读文章" },
    "home.cta.github": { en: "<i data-lucide='github'></i> View GitHub", zh: "<i data-lucide='github'></i> 查看 GitHub" },
    "home.cta.email": { en: "<i data-lucide='mail'></i> Get in Touch", zh: "<i data-lucide='mail'></i> 联系我" },

    // Uptime (shared)
    "uptime.label": { en: "Quietly recording for", zh: "小站已静静记录" },
    "uptime.days": { en: "days", zh: "天" },
    "uptime.hours": { en: "hours", zh: "小时" },
    "uptime.mins": { en: "mins", zh: "分钟" },
    "uptime.secs": { en: "secs", zh: "秒" },

    // ── passage.html ──────────────────────────────────────────────────────────
    "passage.hero.title": { en: "Articles", zh: "文章随笔" },
    "passage.hero.subtitle": {
      en: "Exploring technology, sharing insights, building the future",
      zh: "探索技术，分享见解，构建未来",
    },

    "passage.stats.h2": { en: "Article Statistics", zh: "文章数据概览" },
    "passage.stats.total": { en: "articles", zh: "篇随笔" },
    "passage.stats.updated": { en: "Last updated", zh: "最近更新于" },

    "passage.filter.h3": { en: "Filter by Category", zh: "按分类筛选" },
    "passage.filter.all": { en: "All", zh: "全部" },
    "passage.filter.projects": { en: "Projects", zh: "项目" },
    "passage.filter.daily": { en: "Daily", zh: "日常" },
    "passage.filter.app-development": { en: "App development", zh: "应用开发" },
    "passage.search.placeholder": { en: "Search titles, topics and summaries", zh: "搜索标题、分类或摘要" },
    "passage.article.read": { en: "Read Article →", zh: "阅读文章 →" },

    "article.college-apps.title": {
      en: "My college application season",
      zh: "大学申请的那段时间",
    },
    "article.college-apps.desc": {
      en: "Over twenty drafts of the Common App essay, a BU supplement rewritten five days before the deadline, and weeks of asking AI for my odds.",
      zh: "大文书改了二十多版，BU 的小文书在截止前五天推倒重写。交完申请每天找 AI 算概率，最后等来了 Penn State 的 offer，和 BU 的一封 defer。",
    },

    "article.ai_agent_apps.title": {
      en: "Two little Mac apps I made for myself",
      zh: "最近给自己写了两个小工具，Easy Agent 和 WeChatAutoReply",
    },
    "article.ai_agent_apps.desc": {
      en: "I wanted a keyboard shortcut for OpenClaw and Hermes. Then I got curious about how VoiceOver reads WeChat messages. That’s how I ended up with Easy Agent and WeChatAutoReply.",
      zh: "一个是按快捷键就能叫出来的 Easy Agent，另一个是从苹果旁白想到的 WeChatAutoReply。",
    },

    // Article titles & descriptions
    "article.obsidian.title": {
      en: "Why I switched to Obsidian",
      zh: "我怎么又换了个记笔记的软件，这次是 Obsidian",
    },
    "article.obsidian.desc": {
      en: "I thought I’d miss my Apple Pencil in math class. Then I tried typing fractions with LaTeX Suite in Obsidian.",
      zh: "本来觉得上理科课记公式还是得用 Apple Pencil，后来在 Obsidian 里试了下 LaTeX Suite。",
    },
    "article.tangem.title": {
      en: "I paid over 200 yuan for a plastic card? Unboxing Tangem",
      zh: "花了两百多元买了张塑料卡？开箱 Tangem",
    },
    "article.tangem.desc": {
      en: "My first purchase with BTC was a wallet. The package took ten days to arrive and the cards took minutes to set up.",
      zh: "第一次用 BTC 买东西，买的是个钱包。快递等了 10 天，激活两张卡只花了几分钟。",
    },
    "article.web3.title": {
      en: "I only meant to pay for ChatGPT. Then I lost 500 yuan.",
      zh: "本来只想给 ChatGPT 续费，结果亏了 500 元",
    },
    "article.web3.desc": {
      en: "I went looking for a way to pay for ChatGPT, found a virtual card and made a very short-lived ETH trade.",
      zh: "为了订阅 ChatGPT 去找虚拟卡，后来拿了 500 元买 ETH。第一次开合约就爆仓了。",
    },
    "article.mywebsite.title": {
      en: "My Website, My Rules",
      zh: "我的网站，我的规则",
    },
    "article.mywebsite.desc": {
      en: "After making websites for a few classmates, I realized I didn’t have one of my own. This was my first post.",
      zh: "帮同学做了好几个网站，才想起来我自己还没有一个。于是就有了这里和这篇文章。",
    },
    "article.editor.title": {
      en: "Why I still use two code editors",
      zh: "换了这么多编辑器，最后我留下了两个",
    },
    "article.editor.desc": {
      en: "I thought I was done looking for an editor. Then I connected to my Raspberry Pi.",
      zh: "从 DEV C++ 换到 Neovim，本以为折腾完了。连上树莓派，我又打开了 VS Code。",
    },
    "article.smarthome.title": {
      en: "How I automated my room",
      zh: "我房间里的智能之路",
    },
    "article.smarthome.desc": {
      en: "A smart plug, three sensors and a way to open my curtains without replacing the rail.",
      zh: "从一个智能插座开始，后来装了三个人体传感器，还给窗帘找到了不用换轨道的办法。",
    },
    "article.cloudflare.title": {
      en: "How my blog ended up on Cloudflare",
      zh: "互联网大善人 Cloudflare",
    },
    "article.cloudflare.desc": {
      en: "I came across Cloudflare while setting up Home Assistant and ended up moving my blog there.",
      zh: "原本在给 Home Assistant 折腾内网穿透，最后把自己的博客也搬了过去。",
    },
    "article.email.title": {
      en: "Why my email filters stopped working when I replied",
      zh: "一回信，邮箱里的分类怎么就乱了？",
    },
    "article.email.desc": {
      en: "My Cloudflare forwarding rules worked perfectly until I replied to the first message.",
      zh: "用 Cloudflare 转发到 Gmail，第一封邮件分得好好的。怎么一回信就乱了？",
    },
    "article.app1.title": {
      en: "Making Purpura Elf, part 1. A summer project",
      zh: "我做 App 的过程（一）暑假开工了",
    },
    "article.app1.desc": {
      en: "I spent more time getting a username to show up on the home page than I expected. My first summer working on Purpura Elf.",
      zh: "暑假和同学一起做紫癜精灵。写到现在，花时间最多的事居然是在首页显示用户名。",
    },
    "article.raspi.title": {
      en: "Developing an automatic vision measurement system using Raspberry Pi",
      zh: "基于树莓派开发自动视力测量系统",
    },
    "article.raspi.desc": {
      en: "This is a notion from a project I did. My project was to build an automatic vision test system based on gesture recognition and face recognition on a Raspberry Pi.",
      zh: "这是我做的一个项目的Notion文档。该项目旨在基于树莓派，通过手势识别和人脸识别构建一套自动视力测量系统。",
    },
    "article.app2.title": {
      en: "Making Purpura Elf, part 2. Getting into the App Store",
      zh: "我做 App 的过程（二）总算上架了",
    },
    "article.app2.desc": {
      en: "The server stopped responding just before bed. Later I got up at 1 a.m. to find another App Store rejection. <a href=\"./articles/App_Making.html\">Part one</a>",
      zh: "睡觉前后端又没反应了。后来交了 App Store，半夜起来还看到了拒审通知。 <a href=\"./articles/App_Making.html\">第一篇</a>",
    },
    "article.calendar.title": {
      en: "How I ended up making a calendar for my mom",
      zh: "陪妈妈散了个步，回来做了个日历",
    },
    "article.calendar.desc": {
      en: "My mom wanted to check holidays without sitting through ads. I had a developer account and had never written Swift.",
      zh: "我妈看个日历还得看广告。我有苹果开发者账号，就是没写过 Swift。",
    },
    "article.router.title": {
      en: "Setting up mesh Wi-Fi at home",
      zh: "我在家里折腾 Mesh 的那几天",
    },
    "article.router.desc": {
      en: "I thought I’d finished setting up the mesh network. Then my parents asked why everything was so slow.",
      zh: "Mesh 组好了，我自己试着没问题。过了几天，爸妈问我家里的网怎么这么慢。",
    },
    "article.app3.title": {
      en: "Making Purpura Elf, part 3. What I fixed after release",
      zh: "我做 App 的过程（三）上架以后还得接着改",
    },
    "article.app3.desc": {
      en: "Photos, reminders, the app disappearing from search and a check-in animation I couldn’t get to play. My notes from September through December. <a href=\"./articles/App_Making.html\">Part one</a>",
      zh: "照片刚塞进 JSON 又被我拿了出来，App 上架后又搜不到了。从 9 月到 12 月，边改边记。 <a href=\"./articles/App_Making.html\">第一篇</a>",
    },
    "article.app4.title": {
      en: "Making Purpura Elf, part 4. Waiting for my copyright certificate",
      zh: "我做 App 的过程（四）等了三个半月的软著",
    },
    "article.app4.desc": {
      en: "My assistant forgot what I’d just told it, and the copyright office wanted two more characters in the name of my app. <a href=\"./articles/App_Making.html\">Part one</a>",
      zh: "AI 连今天几号都不知道。软著又一次被打回来的时候，居然只让我在名字后面加两个字。 <a href=\"./articles/App_Making.html\">第一篇</a>",
    },
    "article.toefl.title": {
      en: "I got a 3 on my first TOEFL reading test",
      zh: "我的托福阅读，第一次考了 3 分",
    },
    "article.toefl.desc": {
      en: "I spent a semester preparing. My friend guessed his way through a practice reading test in under a minute and scored three times as much as I did.",
      zh: "我学了一个学期，阅读 3 分。朋友当着我的面乱点了一套模考，9 分。后来总分怎么考到 94 的，记在这里了。",
    },
    "article.ctb.title": {
      en: "A few days in Shanghai for the CTB finals",
      zh: "去上海参加 CTB 全国赛的那几天",
    },
    "article.ctb.desc": {
      en: "I made the poster as a web page, cut my presentation as I spoke and waited through almost the entire awards ceremony to hear our name.",
      zh: "用网页做了张海报，答辩的时候临时删稿。最后颁奖，二、三等奖都念完了，还是没有我们。",
    },
    "article.vpn-darkweb.title": {
      en: "What I did with my new VPS",
      zh: "租了台海外服务器之后，我折腾了些什么",
    },
    "article.vpn-darkweb.desc": {
      en: "Two days after I rented a VPS, the connection stopped working. I also finally put my own site on Tor.",
      zh: "等了好久才抢到补货的服务器，用了两天又连不上了。顺便把以前一直想做的 Tor 小站也搭了起来。",
    },
    "article.youth.title": {
      en: "Taking Purpura Elf to the 2025 Youth Challenge",
      zh: "带着紫癜精灵去参加 2025 青年挑战赛",
    },
    "article.youth.desc": {
      en: "I knew what we’d spend the prize money on before I’d even finished my first set of slides. The part I hadn’t figured out was how to explain the app.",
      zh: "报名前我就把 4000 元奖金能交几年的开发者费用算好了。轮到我试讲的时候，老师却没听懂我在讲什么。",
    },
    "article.ap-exams.title": {
      en: "My AP exams this year",
      zh: "AP 考试的那些事",
    },
    "article.ap-exams.desc": {
      en: "I never got a 5 on a Physics C mock. Guess which exam I barely had time to finish in May?",
      zh: "物理 C 模考一次 5 分都没拿过。结果真到考试，平时能剩 20 多分钟检查的统计差点没写完。",
    },

    "index.title": { en: "Junxi Bao", zh: "鲍俊希的笔记本" },
    "index.greeting": { en: "Hello, glad you’re here", zh: "你好，见字如面" },
    "index.about": { en: "A journal of everyday moments, things I make and small discoveries along the way.", zh: "在这里，记下日常的片段、动手做过的东西，还有一路上的小发现。" },
    "index.btn.enter": { en: "Enter Journal", zh: "翻开手账" },
    "index.btn.articles": { en: "Essays", zh: "文章随笔" },
    "index.btn.apps": { en: "Apps", zh: "应用作品" },
    "nav.menu": { en: "Menu", zh: "菜单" },
    "theme.dark": { en: "Dark mode", zh: "切换到深色模式" },
    "theme.light": { en: "Light mode", zh: "切换到浅色模式" },
    "reading.back": { en: "Back", zh: "返回文章列表" },
    "reading.article": { en: "Back to article", zh: "返回原文" },
    "reading.contents": { en: "Contents", zh: "目录" },
    "reading.sequence": { en: "Browse articles", zh: "翻阅文章" },
    "reading.prev": { en: "Previous", zh: "上一篇" },
    "reading.next": { en: "Next", zh: "下一篇" },
    "reading.enlarge": { en: "Enlarge image", zh: "放大图片" },
    "reading.original": { en: "Open original", zh: "查看原图" },
    "reading.close": { en: "Close", zh: "关闭" },
    "home.apps.story": { en: "Read the story", zh: "开发手记" },
    "passage.view.grid": { en: "Grid view", zh: "网格视图" },
    "passage.view.list": { en: "List view", zh: "列表视图" },
    "passage.empty": { en: "No matching articles", zh: "没有找到匹配的文章" },
    "passage.reset": { en: "Clear filters", zh: "清除筛选" },

    // ── Article category tags ─────────────────────────────────────────────────
    "tag.daily": { en: "daily", zh: "日常" },
    "tag.app-development": { en: "app-development", zh: "APP开发" },
    "tag.projects": { en: "projects", zh: "项目" },
  };

  // ─── Helpers ─────────────────────────────────────────────────────────────────
  function get(key) {
    var t = T[key];
    if (!t) return null;
    return t[currentLang] !== undefined
      ? t[currentLang]
      : t["en"] !== undefined
        ? t["en"]
        : null;
  }

  function updateLinks(root = document) {
    root.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      if (!href || /^(https?:|mailto:|javascript:|tel:|#)/.test(href)) return;
      try {
        var u = new URL(href, location.href);
        if (u.origin !== location.origin || !/\.html?$/.test(u.pathname)) return;
        const theme = window.ThemeManager?.get();
        if (theme) u.searchParams.set("theme", theme);
        u.searchParams.set("lang", currentLang);
        a.setAttribute("href", u.pathname + (u.search || "") + (u.hash || ""));
      } catch (e) { }
    });
  }

  function applyTranslations() {
    // Update html lang attribute
    document.documentElement.setAttribute(
      "lang",
      currentLang === "zh" ? "zh-CN" : "en",
    );

    // Translate elements with data-i18n
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var t = get(key);
      if (t === null) return;
      if (el.tagName === "TITLE") {
        document.title = t;
      } else {
        el.innerHTML = t;
      }
    });

    // Translate placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      var t = get(key);
      if (t !== null) el.placeholder = t;
    });

    // Translate aria-labels
    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria-label");
      var t = get(key);
      if (t !== null) el.setAttribute("aria-label", t);
    });

    // Propagate lang param to all internal links
    updateLinks();

    window.dispatchEvent(
      new CustomEvent("langchange", { detail: { lang: currentLang } }),
    );

  }

  // ─── Public API ───────────────────────────────────────────────────────────────
  window.LangManager = {
    get: function () {
      return currentLang;
    },
    set: function (lang) {
      if (supported.indexOf(lang) === -1) return;

      currentLang = lang;
      document.documentElement.dataset.lang = lang;
      const url = new URL(location.href);
      url.searchParams.set("lang", lang);
      // Local files can navigate with query parameters but may not rewrite them in place.
      if (location.protocol !== "file:") history.replaceState(history.state, "", url);
      applyTranslations();
    },
    cycle: function () {
      this.set(currentLang === "zh" ? "en" : "zh");
    },
    translate: get,
    updateLinks,
  };

  window.addEventListener("themechange", () => updateLinks());
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyTranslations);
  } else {
    applyTranslations();
  }
})();
