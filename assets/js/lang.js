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
    "nav.apps": { en: "Apps", zh: "应用" },
    "nav.email": { en: "Email", zh: "邮箱" },
    "modal.close": { en: "Close", zh: "关闭" },
    "btn.backToTop": { en: "Back to top", zh: "返回顶部" },

    "home.profile.h2": { en: "Hi, I’m Junxi Bao", zh: "你好，我是鲍俊希" },
    "home.profile.p1": { en: "I’d built a few websites for my classmates before it occurred to me that I didn’t have one of my own. So I made this one.", zh: "帮几个同学做完网站，我突然想到，我怎么连个自己的网站都没有？于是就有了这个博客。" },
    "home.profile.p2": { en: "I wrote about my AP exams here. I also wrote about the time I went for a walk with my mom and came home with a calendar app to make.", zh: "考完 AP 我来这儿写了一篇。和我妈出去散了个步，回来给她做了个日历，这事我也写了一篇。" },
    "home.cta.articles": { en: "All articles", zh: "所有文章" },
    "home.cta.email": { en: "Email me", zh: "给我写信" },
    "home.skills.h2": { en: "Things I’ve tried", zh: "平时在折腾什么" },
    "skill.app-dev.name": { en: "Writing apps", zh: "写 App" },
    "skill.app-dev.desc": { en: "A summer spent getting Purpura Elf into the App Store", zh: "和同学做了一个暑假的紫癜精灵" },
    "skill.smart-home.name": { en: "My room", zh: "智能家居" },
    "skill.smart-home.desc": { en: "I just wanted the curtains to open on their own", zh: "为了开个窗帘，买了一堆东西" },
    "skill.web-dev.name": { en: "This blog", zh: "这个网站" },
    "skill.web-dev.desc": { en: "From my Raspberry Pi to Cloudflare", zh: "从家里的树莓派搬到 Cloudflare" },
    "skill.raspberry-pi.name": { en: "Raspberry Pi", zh: "树莓派" },
    "skill.raspberry-pi.desc": { en: "An eye test that reads hand gestures", zh: "用手比划方向就能测视力" },
    "skill.web3.name": { en: "Web3", zh: "Web3" },
    "skill.web3.desc": { en: "A ChatGPT subscription and a 500 yuan loss", zh: "给 ChatGPT 续费，怎么还亏了 500 元" },
    "home.apps.h2": { en: "My apps", zh: "我做的应用" },
    "home.apps.subtitle": { en: "The first two are for phones. I wrote the other two for my Mac.", zh: "最早写的是紫癜精灵。后面两个是我自己在 Mac 上用的小工具。" },
    "home.apps.purpura.title": { en: "Purpura Elf", zh: "紫癜精灵" },
    "home.apps.purpura.desc": { en: "A classmate who has purpura asked me to make an app with them. It keeps symptoms and photos together by date.", zh: "暑假的时候，班上一位患有紫癜的同学来找我一起写 App。每天的症状和照片都可以按日期记在里面。" },
    "home.apps.seasons.title": { en: "The Four Seasons", zh: "人间四季" },
    "home.apps.seasons.desc": { en: "My mom wanted to see lunar dates and holiday schedules without sitting through an ad. This is the calendar I made her.", zh: "我妈说看个日历还得先看广告。我就给她写了一个，能查农历，也能看哪天放假、哪天调休。" },
    "home.apps.easyagent.title": { en: "Easy Agent", zh: "Easy Agent" },
    "home.apps.easyagent.desc": { en: "I kept losing the terminal window where I’d left Hermes running. Now I press Option + Space to bring it up.", zh: "每次用 Hermes 都要找刚才开着的终端。现在按一下 Option + 空格，聊天窗口就出来了。" },
    "home.apps.wechatautoreply.title": { en: "WeChatAutoReply", zh: "微信自动回复" },
    "home.apps.wechatautoreply.desc": { en: "VoiceOver can read WeChat messages aloud. I used the same accessibility API to get the text and let AI reply on my Mac.", zh: "苹果的旁白都能把微信消息念出来，那我应该也能拿到这几行字。后来还真用这个接口做了个 AI 自动回复。" },
    "home.apps.story": { en: "How I made it", zh: "开发过程" },
    "uptime.label": { en: "Online for", zh: "网站已运行" },
    "uptime.days": { en: "days", zh: "天" },
    "uptime.hours": { en: "hrs", zh: "小时" },
    "uptime.mins": { en: "min", zh: "分" },
    "uptime.secs": { en: "sec", zh: "秒" },
    "index.title": { en: "Junxi’s Notebook", zh: "鲍俊希的笔记本" },
    "index.about": { en: "Well, the site’s up. I suppose I should write something.", zh: "网站搭好了，总得往里面写点东西吧。" },

    "passage.hero.title": { en: "Articles", zh: "文章" },
    "passage.stats.total": { en: "articles", zh: "篇文章" },
    "passage.stats.updated": { en: "Updated", zh: "更新于" },
    "passage.filter.h3": { en: "Filter by category", zh: "按分类筛选" },
    "passage.filter.all": { en: "All", zh: "全部" },
    "passage.filter.projects": { en: "Projects", zh: "项目" },
    "passage.filter.daily": { en: "Daily life", zh: "日常" },
    "passage.filter.app-development": { en: "Apps", zh: "写 App" },
    "passage.search.placeholder": { en: "Search articles", zh: "搜索文章" },
    "passage.external": { en: "Elsewhere", zh: "站外" },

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
      en: "I used a Raspberry Pi to recognize faces and hand gestures for an eye test. My project notes are on Notion.",
      zh: "我用树莓派做了个测视力的项目，要用到人脸识别和手势识别。当时的记录放在了 Notion 上。",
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

    "nav.menu": { en: "Menu", zh: "菜单" },
    "theme.dark": { en: "Dark mode", zh: "切换到深色模式" },
    "theme.light": { en: "Light mode", zh: "切换到浅色模式" },
    "reading.back": { en: "Articles", zh: "文章列表" },
    "reading.article": { en: "Back to article", zh: "返回原文" },
    "reading.contents": { en: "Contents", zh: "目录" },
    "reading.sequence": { en: "Browse articles", zh: "更多文章" },
    "reading.prev": { en: "Previous", zh: "上一篇" },
    "reading.next": { en: "Next", zh: "下一篇" },
    "reading.enlarge": { en: "Enlarge image", zh: "放大图片" },
    "reading.original": { en: "Open original", zh: "查看原图" },
    "reading.close": { en: "Close", zh: "关闭" },
    "passage.view.grid": { en: "Grid view", zh: "网格视图" },
    "passage.view.list": { en: "List view", zh: "列表视图" },
    "passage.empty": { en: "No matching articles", zh: "没有找到匹配的文章" },
    "passage.reset": { en: "Clear filters", zh: "清除筛选" },

  };

  // ─── Helpers ─────────────────────────────────────────────────────────────────
  function get(key, lang = currentLang) {
    var t = T[key];
    if (!t) return null;
    return t[lang] !== undefined
      ? t[lang]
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
