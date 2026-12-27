---
name: publish-blog-post
description: >-
  Publish, polish, translate, or update a bilingual (Chinese + English) article
  in this HTML blog repository. Use whenever the user asks to add a new blog
  post, polish a draft in the site's personal journal style, translate a post to
  English/Chinese, or register an article across pages/articles/,
  pages/passage.html, assets/js/lang.js, and assets/js/reading.js.
  触发场景：新增文章、发博客、润色并发布文章、更新博客文章、把草稿整理成中英双语文章。
---

# Publish Blog Post

End-to-end workflow for turning a raw draft into a polished, bilingual article page and registering it across the blog.

## 1. Gather Inputs & Match Site Voice

Before writing, confirm or infer:
- **Draft content** (Chinese or English) and **title**.
- **Filename slug** under `pages/articles/` (PascalCase or snake_case, e.g. `College_Applications.html`).
- **i18n key** (kebab-case or snake_case, e.g. `college-apps` → `article.college-apps.title` / `article.college-apps.desc`).
- **Publish date** (default to today's date).
- **Category** (`daily`, `projects`, `app-development`, or comma-separated like `app-development,projects`).
- **Lucide icon name** for the archive card (e.g. `graduation-cap`, `bot`, `book-open`, `trophy`, `smartphone`, `mail`, `globe`).
- **Images/files** (if any, stored under `assets/images/<topic>/` or `assets/files/`).

Read 1–2 recent articles in `pages/articles/` (such as `AP_Exams.html` or `CTB_National_Championship.html`) if you need a refresher on the blog's voice.

## 2. Polish & Translate (Personal Journal Style)

Follow the blog's established bilingual journal voice:

### Chinese (`.lang-zh`)
- **Tone**: Natural, candid, first-person journal voice—conversational, understated, relatable, and slightly self-deprecating when appropriate. Avoid stiff essay clichés or overly dramatic AI phrasing.
- **Structure**: Short, readable paragraphs; split into 2–5 natural `<section>` chapters with casual, concrete `<h2>` headings.
- **Cleanup**: Fix typos, grammar slips, and obvious date/timeline typos, while keeping 100% of the author's real facts and feelings. Always note any date/factual fixes in your final reply so the author can double-check.
- **Formatting**: Put a space between Chinese characters and English words/numbers (e.g. `改了 20 多版`, `ED BU`, `12 月 15 日`).

### English (`.lang-en`)
- **Tone**: Natural, idiomatic American English in the same personal-journal voice—never a stiff literal translation.
- **Style**: Use natural contractions (`I'd`, `didn't`, `wasn't`, `couldn't`), crisp sentences, and authentic terminology (e.g. `Common App personal statement`, `supplemental essays`, `counselor`, `portal`).
- **Parity**: Match the section structure and emotional beats of the Chinese version.

### Archive Title & Description
- Keep titles grounded and specific.
- Write `desc` as 1–2 punchy sentences with a concrete hook (matching existing entries in `assets/js/lang.js`).

## 3. Create the Article Page

Create `pages/articles/<Slug>.html` using this exact structure:

```html
<!DOCTYPE html>
<html lang="en">

<head>
  <meta http-equiv="onion-location" content="http://junxibao7eqtslsmrjdwz7kxjym5a66omxd43tew6vy3fcp34wzeueyd.onion/index.html" />
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title><!-- English Title --></title>
  <script src="../../assets/js/theme.js"></script>
  <script src="../../assets/js/lang.js"></script>
  <link rel="stylesheet" href="../../assets/css/geek-theme.css" />
  <link rel="stylesheet" href="../../assets/css/template.css" />
  <link rel="stylesheet" href="../../assets/css/enhance.css" />
  <link rel="icon" type="image/png" href="../../assets/images/favicon.png" />
  <link rel="shortcut icon" href="../../assets/images/favicon.ico" />
  <link rel="apple-touch-icon" href="../../assets/images/favicon.png" />
</head>

<body class="reading-page">
  <div class="watercolor-hero-bg" aria-hidden="true">
    <picture><source type="image/webp" srcset="../../assets/images/optimized/illustrations/twilight-lighthouse-900.webp 900w, ../../assets/images/optimized/illustrations/twilight-lighthouse-1440.webp 1440w, ../../assets/images/optimized/illustrations/twilight-lighthouse-2000.webp 2000w" sizes="100vw"><img alt="" src="../../assets/images/illustrations/twilight-lighthouse.png" width="2000" height="720" decoding="async" fetchpriority="low"></picture>
  </div>
  <div class="reading-toolbar">
    <a href="../passage.html" class="back-button">
      <i data-lucide="arrow-left" aria-hidden="true"></i>
      <span data-i18n="reading.back">Back</span>
    </a>
  </div>
  <main class="article-wrapper">
      <article class="article-card">

        <!-- English -->
        <div class="lang-en">
          <h1 class="article-title"><!-- English Title --></h1>
          <p class="article-date"><!-- Mon DD YYYY, e.g. Dec 27 2026 --></p>
          <div class="article-content">
            <h2>Table of Contents</h2>
            <nav class="toc">
              <ul>
                <li><a href="#section-1"><!-- Section 1 --></a></li>
              </ul>
            </nav>

            <section>
              <h2 id="section-1"><!-- Section 1 --></h2>
              <p>...</p>
            </section>
          </div>
        </div>

        <!-- 中文 -->
        <div class="lang-zh">
          <h1 class="article-title"><!-- 中文标题 --></h1>
          <p class="article-date"><!-- YYYY年M月D日, e.g. 2026年12月27日 --></p>
          <div class="article-content">
            <h2>目录</h2>
            <nav class="toc">
              <ul>
                <li><a href="#section-1-zh"><!-- 第一节 --></a></li>
              </ul>
            </nav>

            <section>
              <h2 id="section-1-zh"><!-- 第一节 --></h2>
              <p>...</p>
            </section>
          </div>
        </div>

      </article>
  </main>

  <script defer src="../../assets/js/lucide.min.js"></script>
  <script defer src="../../assets/js/geek-theme.js"></script>
  <script defer src="../../assets/js/reading.js"></script>
</body>

</html>
```

### Important Details
- **TOC & Anchors**: Keep English IDs as `#<id>` and Chinese IDs as `#<id>-zh`. `assets/js/reading.js` automatically converts `.toc` into a floating sidebar, maps `#id` ↔ `#id-zh` on language switch, adds copy-link buttons to `h2[id]`/`h3[id]`, estimates reading time, and animates blocks on scroll.
- **Images (optional)**: If the post includes photos, place originals in `assets/images/<topic>/`, generate responsive WebP variants in `assets/images/optimized/<topic>/` (`720w`, `1440w`) if applicable, and wrap `<img>` inside `<picture>` with `loading="lazy" decoding="async"`. `reading.js` automatically attaches the click-to-zoom lightbox to `<picture>` elements inside `.article-content`.

## 4. Register the Article Across Site Files

Update these three files (all required so the archive, i18n, and prev/next navigation stay in sync):

1. **`pages/passage.html`** — Insert a new card at the top of `<div class="article-grid">` (newest first):
   ```html
      <article class="article-card" data-category="daily">
        <span class="article-icon" aria-hidden="true"><i data-lucide="graduation-cap"></i></span>
        <time class="article-date" datetime="YYYY-MM-DD">Mon DD, YYYY</time>
        <h2 class="article-title"><a href="./articles/<Slug>.html" data-i18n="article.<key>.title">English Title</a></h2>
        <p class="article-description" data-i18n="article.<key>.desc">English description.</p>
      </article>
   ```
   *(Article count and last-updated date are calculated automatically from `time.article-date`.)*

2. **`assets/js/lang.js`** — Add bilingual title and description to `T`:
   ```js
    "article.<key>.title": {
      en: "...",
      zh: "...",
    },
    "article.<key>.desc": {
      en: "...",
      zh: "...",
    },
   ```

3. **`assets/js/reading.js`** — Prepend the entry to the `articles` array at the top of the file (matching archive order) so the `01 / N` folio counter and Previous/Next page-turn links work:
   ```js
  const articles = [
    ['<Slug>.html', '<key>'],
    ...
   ```

4. **`pages/home.html` (optional)** — Only update the `picks` list or `contentMap` skill modals if the user wants the new post featured on the home page.

## 5. Verify Before Reporting

Run a quick consistency check:

```bash
rg -n "<Slug>\.html|article\.<key>|<key>" pages/passage.html assets/js/lang.js assets/js/reading.js
```

Confirm:
- `pages/articles/<Slug>.html` has matching `.lang-en` and `.lang-zh` sections, valid TOC `#id` / `#id-zh` pairs, and proper date formats.
- `pages/passage.html`, `assets/js/lang.js`, and `assets/js/reading.js` all use the exact same `<Slug>.html` and `<key>`.
- Report all created/modified file paths and highlight any typo/date corrections made to the user's draft.
