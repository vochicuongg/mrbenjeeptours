/* ============================================================
   MR. BEN JEEP TOURS – Blog generator
   Doc js/blog-data.js, sinh blog.html + blog/<slug>.html (SEO)
   va cap nhat sitemap.xml. Chay: node tools/generate-blog.js
   ============================================================ */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://www.mrbenjeeptours.com';

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/blog-data.js'), 'utf8'), sandbox);
const ARTICLES = sandbox.window.BLOG_ARTICLES;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/modules/translations.js'), 'utf8'), sandbox);
const TRANS = sandbox.window.__MRB_TRANS;
const NAV_UI = {};
for (const lang of Object.keys(TRANS)) {
  NAV_UI[lang] = {};
  for (const [k, v] of Object.entries(TRANS[lang])) {
    if (k.startsWith('nav.') || k.startsWith('footer.')) NAV_UI[lang][k] = v;
  }
}
const UI = sandbox.window.BLOG_UI;
const TAGS = sandbox.window.BLOG_TAGS || {};
const LANGS = ['vi', 'en', 'ru', 'zh', 'ko', 'de'];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmtDate = iso => { const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}`; };

function loaderHead(prefix) {
  return `    <!-- Site Loader: inline ngay dau head de hien som nhat khi vao web -->
    <style>
        html { background: radial-gradient(120% 90% at 50% 38%, #2a1c0e 0%, #171009 55%, #100a05 100%); }
        html::before, html::after { content: ''; position: fixed; left: 50%; z-index: 99999; pointer-events: none; }
        html::after { top: calc(50% - 14.5px); width: 148px; height: 148px; margin: -74px 0 0 -74px; border-radius: 50%; border: 2px solid rgba(201,164,92,.18); border-top-color: #e5c57a; border-right-color: rgba(229,197,122,.55); animation: siteLoaderSpin 1.15s linear infinite; }
        html::before { top: calc(50% + 87px); width: 176px; height: 3px; margin: -1.5px 0 0 -88px; border-radius: 99px; background: rgba(201,164,92,.16); }
        html.site-loader-done { background: #171009; }
        html.site-loader-done::before, html.site-loader-done::after { display: none; }
        html.site-loading { overflow: hidden; }
        #site-loader { position: fixed; inset: 0; z-index: 100000; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 26px; background: radial-gradient(120% 90% at 50% 38%, #2a1c0e 0%, #171009 55%, #100a05 100%); opacity: 1; visibility: visible; transition: opacity .45s ease, visibility .45s ease; animation: siteLoaderFailsafe .6s ease 6s forwards; }
        #site-loader.site-loader-hide { opacity: 0; visibility: hidden; pointer-events: none; }
        .site-loader-badge { position: relative; width: 148px; height: 148px; display: flex; align-items: center; justify-content: center; animation: siteLoaderIn .7s ease both; }
        .site-loader-badge img { width: 128px; height: 128px; border-radius: 50%; box-shadow: 0 18px 44px rgba(0,0,0,.55), 0 0 0 1px rgba(201,164,92,.35), 0 0 42px rgba(201,164,92,.22); }
        .site-loader-ring { position: absolute; inset: 0; border-radius: 50%; border: 2px solid rgba(201,164,92,.18); border-top-color: #e5c57a; border-right-color: rgba(229,197,122,.55); animation: siteLoaderSpin 1.15s linear infinite; }
        .site-loader-bar { width: 176px; height: 3px; border-radius: 99px; background: rgba(201,164,92,.16); overflow: hidden; }
        .site-loader-bar i { display: block; height: 100%; width: 42%; border-radius: 99px; background: linear-gradient(90deg, #b98a3e, #e5c57a, #b98a3e); animation: siteLoaderSweep 1.25s ease-in-out infinite; }
        @keyframes siteLoaderSpin { to { transform: rotate(360deg); } }
        @keyframes siteLoaderSweep { 0% { transform: translateX(-110%); } 100% { transform: translateX(260%); } }
        @keyframes siteLoaderIn { from { opacity: 0; transform: scale(.94) translateY(8px); } to { opacity: 1; transform: none; } }
        @keyframes siteLoaderFailsafe { to { opacity: 0; visibility: hidden; } }
        @media (prefers-reduced-motion: reduce) { .site-loader-ring, .site-loader-bar i, .site-loader-badge, html::after { animation: none; } }
    </style>
    <link rel="preload" as="image" href="${prefix}assets/images/logo/logo-mr.ben.webp" fetchpriority="high" />`;
}

function loaderBody(prefix) {
  return `    <div id="site-loader" role="status" aria-label="Loading Mr. Ben Jeep Tours">
        <div class="site-loader-badge">
            <span class="site-loader-ring" aria-hidden="true"></span>
            <img src="${prefix}assets/images/logo/logo-mr.ben.webp" alt="" width="128" height="128" fetchpriority="high" decoding="async">
        </div>
        <div class="site-loader-bar" aria-hidden="true"><i></i></div>
    </div>
    <noscript><style>#site-loader { display: none !important; } html::before, html::after { display: none !important; } html { background: #171009; }</style></noscript>
    <script>
        (function () {
            var l = document.getElementById('site-loader');
            if (!l) return;
            var d = document.documentElement;
            d.classList.add('site-loading');
            var t0 = Date.now(), done = false;
            function hide() {
                if (done) return;
                done = true;
                var wait = Math.max(0, 500 - (Date.now() - t0));
                setTimeout(function () {
                    l.classList.add('site-loader-hide');
                    d.classList.remove('site-loading');
                    d.classList.add('site-loader-done');
                    setTimeout(function () { if (l.parentNode) l.parentNode.removeChild(l); }, 500);
                }, wait);
            }
            if (document.readyState === 'complete') hide();
            else window.addEventListener('load', hide);
            setTimeout(hide, 2800);
        })();
    </script>`;
}

/* Header/footer dong bo tu index.html: trich xuat truc tiep,
   doi link neo thanh /#... va data-i18n thanh data-nav */
function extractBlock(tag) {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const m = html.match(new RegExp('    <' + tag + '[\\s\\S]*?</' + tag + '>'));
  if (!m) throw new Error(tag + ' not found in index.html');
  return m[0];
}
function syncBlock(html, prefix) {
  return html
    .replace(/href="#home"/g, 'href="/"')
    .replace(/href="#/g, 'href="/#')
    .replace(/src="assets\//g, `src="${prefix}assets/`)
    .replace(/data-flag="assets\//g, `data-flag="${prefix}assets/`)
    .replace(/data-i18n=/g, 'data-nav=');
}
function topbar(prefix) {
  return syncBlock(extractBlock('header'), prefix)
    .replace('<a href="/blog" class="nav-link"', '<a href="/blog" class="nav-link active"');
}
function footer(prefix) {
  return syncBlock(extractBlock('footer'), prefix);
}

function langScript(extra) {
  return `    <script>
        var BLOG_UI = ${JSON.stringify(UI)};
        var BLOG_TAGS = ${JSON.stringify(TAGS)};
        function tagLabel(tag, lang) { var t = BLOG_TAGS[tag]; return (t && t[lang]) || tag; }
        var NAV_UI = ${JSON.stringify(NAV_UI)};
        function blogLang() {
            var l = localStorage.getItem('mrben-lang') || 'vi';
            return BLOG_UI[l] ? l : 'vi';
        }
        function applyBlogLang(lang) {
            localStorage.setItem('mrben-lang', lang);
            document.documentElement.lang = lang;
            var u = BLOG_UI[lang];
            document.querySelectorAll('[data-ui]').forEach(function (el) {
                var k = el.getAttribute('data-ui');
                if (u[k]) el.textContent = u[k];
            });
            var nav = NAV_UI[lang] || {};
            document.querySelectorAll('[data-nav]').forEach(function (el) {
                var k = el.getAttribute('data-nav');
                if (nav[k]) el.textContent = nav[k];
            });
            document.querySelectorAll('.lang-option').forEach(function (o) {
                var on = o.getAttribute('data-lang') === lang;
                o.classList.toggle('active', on);
                if (on) {
                    document.getElementById('langFlagActive').src = o.getAttribute('data-flag');
                    document.getElementById('langCodeActive').textContent = o.getAttribute('data-label');
                }
            });
            ${extra || ''}
        }
        var langBtn = document.getElementById('langBtn');
        var langDropdown = document.getElementById('langDropdown');
        langBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            var open = langDropdown.classList.toggle('open');
            langBtn.classList.toggle('open', open);
            document.getElementById('langArrow').classList.toggle('rotated', open);
        });
        document.addEventListener('click', function () {
            langDropdown.classList.remove('open');
            langBtn.classList.remove('open');
            document.getElementById('langArrow').classList.remove('rotated');
        });
        document.querySelectorAll('.lang-option').forEach(function (o) {
            o.addEventListener('click', function () { applyBlogLang(o.getAttribute('data-lang')); });
        });
        var navbar = document.getElementById('navbar');
        var navTicking = false;
        function onNavScroll() {
            if (navTicking) return;
            navTicking = true;
            window.requestAnimationFrame(function () {
                navbar.classList.toggle('scrolled', window.scrollY > 60);
                navTicking = false;
            });
        }
        window.addEventListener('scroll', onNavScroll, { passive: true });
        onNavScroll();
        var hamburger = document.getElementById('hamburger');
        var navLinks = document.getElementById('navLinks');
        hamburger.addEventListener('click', function () {
            navLinks.classList.toggle('open');
            hamburger.classList.toggle('active');
        });
        applyBlogLang(blogLang());
    </script>`;
}

function card(a, lang, prefix) {
  return `            <a class="blog-card" href="/blog/${a.slug}">
                <img src="${prefix}${a.cover}" alt="${esc(a.title[lang])}" loading="lazy">
                <div class="blog-card-body">
                    <div class="blog-meta"><span class="blog-tag">${esc(a.tag)}</span><time datetime="${a.date}">${fmtDate(a.date)}</time></div>
                    <h2>${esc(a.title[lang])}</h2>
                    <p>${esc(a.excerpt[lang])}</p>
                    <span class="blog-readmore">${UI[lang].readMore} →</span>
                </div>
            </a>`;
}

/* ---------- blog.html (listing) ---------- */
function listingPage() {
  const u = UI.vi;
  const cards = ARTICLES.map(a => card(a, 'vi', '')).join('\n');
  const itemList = {
    '@context': 'https://schema.org', '@type': 'Blog',
    name: 'Blog Mr. Ben Jeep Tours', url: SITE + '/blog',
    blogPost: ARTICLES.map(a => ({
      '@type': 'BlogPosting', headline: a.title.vi,
      url: `${SITE}/blog/${a.slug}`, datePublished: a.date,
      image: `${SITE}/${a.cover}`
    }))
  };
  return `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
${loaderHead('')}
    <title>Blog | Mr. Ben Jeep Tours Mũi Né</title>
    <meta name="description" content="${esc(u.sub)}" />
    <link rel="canonical" href="${SITE}/blog" />
    <meta name="theme-color" content="#1A0F0A" />
    <link rel="icon" type="image/png" sizes="48x48" href="${SITE}/assets/images/logo/logo_circle_gold.png" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Blog | Mr. Ben Jeep Tours Mũi Né" />
    <meta property="og:description" content="${esc(u.sub)}" />
    <meta property="og:url" content="${SITE}/blog" />
    <meta property="og:image" content="${SITE}/assets/images/destinations/white-sand-dune.webp" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
    <link rel="stylesheet" href="css/style.min.css" />
    <script type="application/ld+json">${JSON.stringify(itemList)}</script>
</head>
<body class="blog-page">
${loaderBody('')}
${topbar('')}
    <section class="blog-hero">
        <h1 data-ui="heading">${u.heading}</h1>
        <p data-ui="sub">${u.sub}</p>
    </section>
    <main class="blog-main">
        <div class="blog-grid" id="blogGrid">
${cards}
        </div>
    </main>
${footer('')}
    <script src="js/blog-data.js"></script>
${langScript(`
            var grid = document.getElementById('blogGrid');
            grid.innerHTML = window.BLOG_ARTICLES.map(function (a) {
                var d = a.date.split('-');
                return '<a class="blog-card" href="/blog/' + a.slug + '">' +
                    '<img src="' + a.cover + '" alt="" loading="lazy">' +
                    '<div class="blog-card-body">' +
                    '<div class="blog-meta"><span class="blog-tag">' + tagLabel(a.tag, lang) + '</span><time datetime="' + a.date + '">' + d[2] + '/' + d[1] + '/' + d[0] + '</time></div>' +
                    '<h2>' + a.title[lang] + '</h2><p>' + a.excerpt[lang] + '</p>' +
                    '<span class="blog-readmore">' + u.readMore + ' →</span></div></a>';
            }).join('');`)}
</body>
</html>
`;
}

/* ---------- blog/<slug>.html (article) ---------- */
function articlePage(a) {
  const u = UI.vi;
  const related = ARTICLES.filter(x => x.slug !== a.slug).slice(0, 3);
  const schema = {
    '@context': 'https://schema.org', '@type': 'BlogPosting',
    headline: a.title.vi, description: a.excerpt.vi,
    image: `${SITE}/${a.cover}`,
    datePublished: a.date, dateModified: a.date,
    author: { '@type': 'Organization', name: 'Mr. Ben Jeep Tours' },
    publisher: {
      '@type': 'Organization', name: 'Mr. Ben Jeep Tours',
      logo: { '@type': 'ImageObject', url: `${SITE}/assets/images/logo/logo-mr.ben.webp` }
    },
    mainEntityOfPage: `${SITE}/blog/${a.slug}`
  };
  const breadcrumb = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang Chủ', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blog' },
      { '@type': 'ListItem', position: 3, name: a.title.vi, item: `${SITE}/blog/${a.slug}` }
    ]
  };
  const relCards = related.map(r => card(r, 'vi', '../')).join('\n');
  return `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
${loaderHead('../')}
    <title>${esc(a.title.vi)} | Mr. Ben Jeep Tours</title>
    <meta name="description" content="${esc(a.excerpt.vi)}" />
    <link rel="canonical" href="${SITE}/blog/${a.slug}" />
    <meta name="theme-color" content="#1A0F0A" />
    <link rel="icon" type="image/png" sizes="48x48" href="${SITE}/assets/images/logo/logo_circle_gold.png" />
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${esc(a.title.vi)}" />
    <meta property="og:description" content="${esc(a.excerpt.vi)}" />
    <meta property="og:url" content="${SITE}/blog/${a.slug}" />
    <meta property="og:image" content="${SITE}/${a.cover}" />
    <meta property="og:locale" content="vi_VN" />
    <meta property="og:locale:alternate" content="en_US" />
    <meta property="og:locale:alternate" content="ru_RU" />
    <meta property="og:locale:alternate" content="zh_CN" />
    <meta property="og:locale:alternate" content="ko_KR" />
    <meta property="og:locale:alternate" content="de_DE" />
    <meta property="article:published_time" content="${a.date}" />
    <meta property="article:section" content="${esc(a.tag)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(a.title.vi)}" />
    <meta name="twitter:description" content="${esc(a.excerpt.vi)}" />
    <meta name="twitter:image" content="${SITE}/${a.cover}" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
    <link rel="stylesheet" href="../css/style.min.css" />
    <script type="application/ld+json">${JSON.stringify(schema)}</script>
    <script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>
</head>
<body class="blog-page">
${loaderBody('../')}
${topbar('../')}
    <section class="article-hero">
        <div class="article-wrap">
            <a class="article-back" href="/blog" data-ui="back">${u.back}</a>
            <div class="blog-meta"><span class="blog-tag" id="articleTag">${esc(a.tag)}</span><time datetime="${a.date}">${fmtDate(a.date)}</time></div>
            <h1 id="articleTitle">${esc(a.title.vi)}</h1>
        </div>
    </section>
    <main class="blog-main article-main">
        <article class="article-wrap">
            <img class="article-cover" src="../${a.cover}" alt="${esc(a.title.vi)}" fetchpriority="high">
            <div class="article-body" id="articleBody">${a.body.vi}</div>
            <div class="article-cta">
                <h3 data-ui="ctaTitle">${u.ctaTitle}</h3>
                <p data-ui="ctaText">${u.ctaText}</p>
                <a href="/#tours" data-ui="ctaBtn">${u.ctaBtn}</a>
            </div>
        </article>
        <section class="blog-related">
            <h2 data-ui="related">${u.related}</h2>
            <div class="blog-grid" id="relatedGrid">
${relCards}
            </div>
        </section>
    </main>
${footer('../')}
    <script>
        var ARTICLE = ${JSON.stringify({ title: a.title, body: a.body, tag: a.tag })};
        var RELATED = ${JSON.stringify(related.map(r => ({ slug: r.slug, date: r.date, cover: r.cover, tag: r.tag, title: r.title, excerpt: r.excerpt })))};
    </script>
${langScript(`
            document.getElementById('articleTitle').textContent = ARTICLE.title[lang];
            document.getElementById('articleTag').textContent = tagLabel(ARTICLE.tag, lang);
            document.getElementById('articleBody').innerHTML = ARTICLE.body[lang];
            document.title = ARTICLE.title[lang] + ' | Mr. Ben Jeep Tours';
            document.getElementById('relatedGrid').innerHTML = RELATED.map(function (r) {
                var d = r.date.split('-');
                return '<a class="blog-card" href="/blog/' + r.slug + '">' +
                    '<img src="../' + r.cover + '" alt="" loading="lazy">' +
                    '<div class="blog-card-body">' +
                    '<div class="blog-meta"><span class="blog-tag">' + tagLabel(r.tag, lang) + '</span><time datetime="' + r.date + '">' + d[2] + '/' + d[1] + '/' + d[0] + '</time></div>' +
                    '<h2>' + r.title[lang] + '</h2><p>' + r.excerpt[lang] + '</p>' +
                    '<span class="blog-readmore">' + u.readMore + ' →</span></div></a>';
            }).join('');`)}
</body>
</html>
`;
}

/* ---------- write files + sitemap ---------- */
fs.writeFileSync(path.join(ROOT, 'blog.html'), listingPage());
fs.mkdirSync(path.join(ROOT, 'blog'), { recursive: true });
for (const a of ARTICLES) {
  fs.writeFileSync(path.join(ROOT, 'blog', a.slug + '.html'), articlePage(a));
}
const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: SITE + '/', lastmod: today, freq: 'weekly', pri: '1.0' },
  { loc: SITE + '/blog', lastmod: ARTICLES[0].date, freq: 'weekly', pri: '0.8' },
  ...ARTICLES.map(a => ({ loc: `${SITE}/blog/${a.slug}`, lastmod: a.date, freq: 'monthly', pri: '0.7' }))
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.pri}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap);
console.log(`blog generated: blog.html + ${ARTICLES.length} articles + sitemap.xml`);
