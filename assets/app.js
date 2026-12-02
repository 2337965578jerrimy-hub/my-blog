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
        ${p.cover ? `<div class="card__cover"><img src="${esc(p.cover)}" alt=""></div>` : ''}
        <h3 class="card__title">${esc(p.title)}</h3>
        <p class="card__summary">${esc(p.summary)}</p>
        <div class="card__meta">${meta(p)}</div>
        <span class="card__more link-more">查看说明与下载</span>
      </a>`;
  }

  // One full-width tile per category, alternating parchment / white like Apple's product pages.
  function renderSections(data) {
    $('#content').innerHTML = data.categories.map((c, i) => {
      const items = data.posts.filter((p) => p.category === c.id);
      const body = items.length ? items.map(card).join('') : `
        <div class="card card--empty"><span class="card__title">即将上线</span><p class="card__summary">这个分区正在整理中，敬请期待。</p></div>`;
      return `
      <section class="tile tile--${i % 2 ? 'light' : 'parchment'} section" id="${esc(c.id)}">
        <div class="wrap">
          <p class="tagline section__count reveal">${items.length ? `${items.length} 项` : '整理中'}</p>
          <h2 class="display-lg reveal">${esc(c.name)}</h2>
          <p class="lead reveal">${esc(c.desc)}</p>
          <div class="tile__body posts">${body}</div>
        </div>
      </section>`;
    }).join('');
  }

  function renderNav(data, prefix = '') {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.innerHTML = data.categories.map((c) => `<a href="${prefix}#${esc(c.id)}">${esc(c.name)}</a>`).join('');
    });
  }

  function renderDownloads(data) {
    $('#download-list').innerHTML = data.categories.map((cat) => {
      const items = data.downloads.filter((d) => d.category === cat.id);
      if (!items.length) return '';
      return `<div class="dl-group"><h3 class="dl-group__title">${esc(cat.name)}</h3>${items.map((d) => {
        const ext = d.file.split('.').pop().toUpperCase().slice(0, 4);
        const guide = d.post ? ` · <a href="post.html?p=${encodeURIComponent(d.post)}">使用说明</a>` : '';
        return `
        <div class="download">
          <span class="download__icon">${esc(ext)}</span>
          <div class="download__body"><div class="download__name">${esc(d.name)}</div><div class="download__desc">${esc(d.desc)} · ${esc(d.size)}${guide}</div></div>
          <a class="btn btn--primary" href="${esc(d.file)}" download="${esc(d.saveAs || '')}">下载</a>
        </div>`;
      }).join('')}</div>`;
    }).join('');
  }

  async function home() {
    const data = await load();
    splitChars($('#hero-title'));
    $('#hero-stats').innerHTML = `<span><b data-n="${data.posts.length}">0</b>项内容</span><span><b data-n="${data.categories.length}">0</b>个分区</span><span><b data-n="${data.downloads.length}">0</b>份下载</span>`;
    document.querySelectorAll('#hero-stats b').forEach((b) => countUp(b, +b.dataset.n));
    renderNav(data);
    renderSections(data);
    document.querySelectorAll('.section').forEach((sec) => reveal([...sec.querySelectorAll('.card')]));
    renderDownloads(data);
    reveal([...document.querySelectorAll('.dl-group__title, .download')], 0.08);
    reveal([...document.querySelectorAll('.tile .reveal')], 0.12);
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
