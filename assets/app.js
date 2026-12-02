const Blog = (() => {
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  async function load() {
    const res = await fetch(`content.json?t=${Date.now()}`, { cache: 'no-store' });
    const data = await res.json();
    data.posts.sort((a, b) => b.date.localeCompare(a.date));
    document.querySelectorAll('[data-site]').forEach((el) => { el.textContent = data.site[el.dataset.site] ?? ''; });
    $('#year').textContent = new Date().getFullYear();
    return data;
  }

  /* ---------- Motion helpers ---------- */
  // Each character becomes its own span for the blur-in; Latin words are wrapped so a line never breaks inside one.
  function splitChars(el) {
    const text = el.textContent;
    let i = 0;
    el.textContent = '';
    for (const token of text.match(/[A-Za-z0-9.+#-]+|./gsu) || []) {
      const host = token.length > 1 ? el.appendChild(Object.assign(document.createElement('span'), { className: 'word' })) : el;
      for (const ch of token) {
        const s = document.createElement('span');
        s.className = 'char';
        s.style.setProperty('--i', i++);
        s.textContent = ch;
        host.appendChild(s);
      }
    }
    el.setAttribute('aria-label', text);
  }

  const observer = 'IntersectionObserver' in window && !calm
    ? new IntersectionObserver((entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        observer.unobserve(e.target);
      }), { rootMargin: '0px 0px -8% 0px' })
    : null;

  // Staggered reveal; once in place the element drops the reveal classes so hover effects work normally.
  function reveal(els, step = 0.09) {
    els.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.setProperty('--d', `${(i % 6) * step}s`);
      el.addEventListener('transitionend', function done(ev) {
        if (ev.propertyName !== 'transform') return;
        el.classList.remove('reveal', 'in');
        el.style.removeProperty('--d');
        el.removeEventListener('transitionend', done);
      });
      if (observer) observer.observe(el); else el.classList.add('in');
    });
  }

  function countUp(el, to) {
    if (calm) { el.textContent = to; return; }
    const start = performance.now() + 1900, dur = 900;
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - start) / dur));
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    el.textContent = 0;
    requestAnimationFrame(tick);
  }

  function heroParallax() {
    const inner = $('.hero .wrap');
    if (!inner || calm) return;
    let ticking = false;
    addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(scrollY, 700);
        inner.style.transform = `translateY(${y * 0.25}px) scale(${1 - y / 3500})`;
        inner.style.opacity = String(1 - y / 750);
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Home ---------- */
  const meta = (p) => `<time datetime="${esc(p.date)}">${esc(p.date)}</time>${(p.tags || []).map((t) => `<span class="card__tag">${esc(t)}</span>`).join('')}`;

  const catName = (data, id) => (data.categories.find((c) => c.id === id) || {}).name || id;

  function card(p) {
    return `
      <a class="card" href="post.html?p=${encodeURIComponent(p.slug)}">
        ${p.cover ? `<div class="card__cover"${p.cover.endsWith(".svg") ? ` data-svg="${esc(p.cover)}"` : ""}><img src="${esc(p.cover)}" alt=""></div>` : ''}
        <h3 class="card__title">${esc(p.title)}</h3>
        <p class="card__summary">${esc(p.summary)}</p>
        <div class="card__meta">${meta(p)}</div>
        <span class="card__more link-more">查看说明与下载</span>
      </a>`;
  }

  // A card that opens a tool directly instead of its write-up.
  function shortcut(t) {
    return `
      <a class="card" href="${esc(t.href)}">
        <div class="card__cover" data-svg="${esc(t.cover)}"><img src="${esc(t.cover)}" alt=""></div>
        <h3 class="card__title">${esc(t.title)}</h3>
        <p class="card__summary">${esc(t.summary)}</p>
        <div class="card__meta">${(t.tags || []).map((x) => `<span class="card__tag">${esc(x)}</span>`).join('')}</div>
        <span class="card__more link-more">直接打开使用</span>
      </a>`;
  }

  // One shelf per category, like the Apple Store: a gradient label, then a row of cards that scrolls sideways.
  function renderSections(data) {
    $('#content').innerHTML = data.categories.map((c) => {
      const items = data.posts.filter((p) => p.category === c.id);
      const tools = (data.shortcuts || []).filter((t) => t.category === c.id);
      const body = items.length || tools.length ? `${tools.map(shortcut).join('')}${items.map(card).join('')}
        <div class="card card--empty"><span class="card__title">更多内容</span><p class="card__summary">正在整理中，敬请期待。</p></div>` : `
        <div class="card card--empty"><span class="card__title">即将上线</span><p class="card__summary">这个分区正在整理中，敬请期待。</p></div>`;
      return `
      <section class="shelf" id="${esc(c.id)}">
        <div class="wrap">
          <h2 class="shelf__head"><span class="shelf__label">${esc(c.name)}</span> <span class="shelf__desc">${esc(c.desc)}</span></h2>
        </div>
        <div class="shelf__row">${body}</div>
        <div class="wrap shelf__nav">
          <button class="shelf__btn" type="button" aria-label="上一个" data-dir="-1"><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M20.5 11.5 14 18l6.5 6.5"/></svg></button>
          <button class="shelf__btn" type="button" aria-label="下一个" data-dir="1"><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M15.5 11.5 22 18l-6.5 6.5"/></svg></button>
        </div>
      </section>`;
    }).join('');
  }

  function shelves() {
    document.querySelectorAll('.shelf').forEach((s) => {
      const row = s.querySelector('.shelf__row');
      const [prev, next] = s.querySelectorAll('.shelf__btn');
      s.querySelectorAll('.card').forEach((c, i) => c.style.setProperty('--i', i));
      const update = () => {
        const max = row.scrollWidth - row.clientWidth;
        s.classList.toggle('shelf--fits', max < 4);
        prev.disabled = row.scrollLeft < 4;
        next.disabled = row.scrollLeft > max - 4;
      };
      s.querySelectorAll('.shelf__btn').forEach((b) => b.addEventListener('click', () => row.scrollBy({ left: b.dataset.dir * row.clientWidth * 0.8, behavior: 'smooth' })));
      row.addEventListener('scroll', update, { passive: true });
      addEventListener('resize', update);
      update();
      if (observer) observer.observe(s); else s.classList.add('in');
    });
  }

  // Cards lean toward the pointer, with a soft highlight following it.
  function tilt() {
    if (calm || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const root = document;
    root.addEventListener('pointermove', (e) => {
      const c = e.target.closest('.shelf .card:not(.card--empty)');
      if (!c) return;
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-4px)`;
      c.style.setProperty('--mx', `${x * 100}%`);
      c.style.setProperty('--my', `${y * 100}%`);
    });
    root.addEventListener('pointerout', (e) => {
      const c = e.target.closest('.shelf .card');
      if (c && !c.contains(e.relatedTarget)) c.style.transform = '';
    });
  }

  function renderNav(data, prefix = '') {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.innerHTML = data.categories.map((c) => `<a href="${prefix}#${esc(c.id)}">${esc(c.name)}</a>`).join('');
    });
  }

  function renderDownloads(data) {
    $('#download-list').innerHTML = data.categories.flatMap((cat, ci) => data.downloads.filter((d) => d.category === cat.id).map((d) => {
      const ext = d.file.split('.').pop().toLowerCase();
      const post = data.posts.find((p) => p.slug === d.post);
      const still = /^(jpe?g|png|webp)$/.test(ext);
      const cover = d.cover || (still ? d.file : post && post.cover);
      const guide = d.post ? `<a href="post.html?p=${encodeURIComponent(d.post)}">使用说明</a>` : '';
      return `
      <div class="card dl-card">
        <div class="card__cover${still ? ' card__cover--pan' : ''}"${cover && cover.endsWith('.svg') ? ` data-svg="${esc(cover)}"` : ''}>${cover ? `<img src="${esc(cover)}" alt="" loading="lazy">` : ''}</div>
        <div class="dl-card__tags"><span class="card__cat dl-card__cat dl-card__cat--${ci % 3}">${esc(cat.name)}</span><span class="dl-card__type dl-card__type--${esc(ext.slice(0, 4))}">${esc(ext.toUpperCase().slice(0, 4))}</span></div>
        <h3 class="card__title">${esc(d.name)}</h3>
        <div class="dl-card__foot"><a class="btn btn--primary dl-card__btn" href="${esc(d.file)}" download="${esc(d.saveAs || '')}">下载</a>${guide}</div>
      </div>`;
    })).join('');
  }

  // Animated covers sit still on a finished frame and play only while the pointer is on the card.
  function hoverCovers() {
    document.querySelectorAll('[data-svg]').forEach(async (box) => {
      const text = await (await fetch(box.dataset.svg)).text();
      box.innerHTML = text;
      const svg = box.querySelector('svg');
      svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
      const still = 0.85 * Math.max(...[...text.matchAll(/dur="([\d.]+)s"/g)].map((m) => +m[1]));
      const rest = () => { svg.pauseAnimations(); svg.setCurrentTime(still); };
      rest();
      if (calm) return;
      const card = box.closest('.card');
      card.addEventListener('mouseenter', () => { svg.setCurrentTime(0); svg.unpauseAnimations(); });
      card.addEventListener('mouseleave', rest);
    });
  }

  // The top bar's link for the section in view takes that section's colours.
  function navSpy() {
    const links = [...document.querySelectorAll('.subnav__links a:not(.btn)')];
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      const hit = links.filter((a) => a.hash === `#${e.target.id}`);
      if (e.isIntersecting) {
        links.forEach((a) => a.removeAttribute('aria-current'));
        const g = getComputedStyle(e.target.querySelector('.shelf__label')).getPropertyValue('--g');
        hit.forEach((a) => { a.setAttribute('aria-current', 'true'); a.style.setProperty('--g', g); });
      } else hit.forEach((a) => a.removeAttribute('aria-current'));
    }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.shelf').forEach((s) => io.observe(s));
  }

  async function home() {
    const data = await load();
    splitChars($('#hero-title'));
    $('#hero-stats').innerHTML = `<span><b data-n="${data.posts.length}">0</b>项内容</span><span><b data-n="${data.categories.length}">0</b>个分区</span><span><b data-n="${data.downloads.length}">0</b>份下载</span>`;
    document.querySelectorAll('#hero-stats b').forEach((b) => countUp(b, +b.dataset.n));
    renderNav(data);
    renderSections(data);
    renderDownloads(data);
    hoverCovers();
    shelves();
    tilt();
    navSpy();
    heroParallax();
  }

  /* ---------- Article ---------- */
  async function post() {
    const data = await load();
    const slug = new URLSearchParams(location.search).get('p');
    const p = data.posts.find((x) => x.slug === slug);
    if (!p) {
      $('#post-title').textContent = '找不到这篇文章';
      $('#post-body').innerHTML = '<p>链接可能有误。<a href="./#content">回到主页</a></p>';
      return;
    }
    document.title = `${p.title} · ${data.site.name}`;
    $('#post-title').textContent = p.title;
    splitChars($('#post-title'));
    $('#post-meta').innerHTML = `<a class="card__cat" href="./#${esc(p.category)}">${esc(catName(data, p.category))}</a>${meta(p)}`;
    if (p.cover) {
      const fig = $('#post-cover');
      fig.innerHTML = `<img src="${esc(p.cover)}" alt="${esc(p.title)} 封面">`;
      fig.hidden = false;
    }
    const res = await fetch(`posts/${encodeURIComponent(p.slug)}.md?t=${Date.now()}`, { cache: 'no-store' });
    $('#post-body').innerHTML = res.ok ? marked.parse(await res.text()) : '<p>文章文件不存在：请检查 posts 文件夹里的文件名是否与 slug 一致。</p>';
    document.querySelectorAll('#post-body table').forEach((t) => {
      const wrap = document.createElement('div');
      wrap.className = 'table-wrap';
      t.replaceWith(wrap);
      wrap.appendChild(t);
    });
    buildToc();
    addCopyButtons();
    renderArticleDownload(data, p);
    renderPager(data, p);
    reveal([...$('#post-body').children, $('#post-download'), $('#post-pager')].filter((el) => !el.hidden), 0.06);
  }

  function buildToc() {
    const heads = [...document.querySelectorAll('#post-body h2')];
    if (heads.length < 2) return;
    heads.forEach((h, i) => { h.id = h.id || `s${i + 1}`; });
    $('#toc-list').innerHTML = heads.map((h) => `<li><a href="#${h.id}">${esc(h.textContent)}</a></li>`).join('');
    $('#post-toc').hidden = false;
    const links = new Map([...document.querySelectorAll('#toc-list a')].map((a) => [a.hash.slice(1), a]));
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.removeAttribute('aria-current'));
      links.get(e.target.id).setAttribute('aria-current', 'true');
    }), { rootMargin: '-64px 0px -70% 0px' });
    heads.forEach((h) => io.observe(h));
  }

  function addCopyButtons() {
    document.querySelectorAll('#post-body pre').forEach((pre) => {
      const btn = document.createElement('button');
      btn.className = 'copy-btn';
      btn.type = 'button';
      btn.textContent = '复制';
      btn.addEventListener('click', async () => {
        const code = pre.querySelector('code') || pre;
        try {
          await navigator.clipboard.writeText(code.innerText.replace(/\n$/, ''));
          btn.textContent = '已复制 ✓';
        } catch {
          getSelection().selectAllChildren(code);
          btn.textContent = '已选中，按 Ctrl/⌘ + C';
        }
        btn.classList.add('done');
        setTimeout(() => { btn.textContent = '复制'; btn.classList.remove('done'); }, 2000);
      });
      pre.appendChild(btn);
    });
  }

  function renderArticleDownload(data, p) {
    const items = data.downloads.filter((d) => d.post === p.slug);
    if (!items.length) return;
    const box = $('#post-download');
    box.innerHTML = `<h2 class="article__download-title">下载</h2>${items.map((d) => `
      <div class="download">
        <span class="download__icon">${esc(d.file.split('.').pop().toUpperCase().slice(0, 4))}</span>
        <div class="download__body"><div class="download__name">${esc(d.name)}</div><div class="download__desc">${esc(d.size)}</div></div>
        <a class="btn btn--primary" href="${esc(d.file)}" download="${esc(d.saveAs || '')}">下载</a>
      </div>`).join('')}`;
    box.hidden = false;
  }

  function renderPager(data, p) {
    const i = data.posts.indexOf(p);
    const prev = data.posts[i - 1], next = data.posts[i + 1];
    if (!prev && !next) return;
    const link = (q, label, cls) => (q ? `<a class="pager__link ${cls}" href="post.html?p=${encodeURIComponent(q.slug)}"><span class="pager__label">${label}</span><span class="pager__title">${esc(q.title)}</span></a>` : '<span></span>');
    const pager = $('#post-pager');
    pager.innerHTML = link(prev, '‹ 上一篇', 'pager__link--prev') + link(next, '下一篇 ›', 'pager__link--next');
    pager.hidden = false;
  }

  // Top bar turns frosted once the page scrolls, on every page.
  const bar = $('.subnav');
  const stick = () => bar.classList.toggle('is-stuck', scrollY > 8);
  addEventListener('scroll', stick, { passive: true });
  stick();

  // Download buttons confirm the click, on every page.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[download]');
    if (!a || a.classList.contains('is-done')) return;
    const label = a.textContent;
    a.textContent = '已开始下载 ✓';
    a.classList.add('is-done');
    setTimeout(() => { a.textContent = label; a.classList.remove('is-done'); }, 2500);
  });

  return { home, post };
})();
