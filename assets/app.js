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
  function splitChars(el) {
    [...el.textContent].forEach((ch, i, arr) => {
      if (i === 0) el.textContent = '';
      const s = document.createElement('span');
      s.className = 'char';
      s.style.setProperty('--i', i);
      s.textContent = ch;
      el.appendChild(s);
    });
    el.setAttribute('aria-label', el.textContent);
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
    const start = performance.now() + 1100, dur = 900;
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

  function renderPosts(data, cat, animate) {
    const list = cat === '全部' ? data.posts : data.posts.filter((p) => p.category === cat);
    $('#post-list').innerHTML = list.map((p, i) => `
      <a class="card${animate ? ' pop' : ''}" style="--i:${i}" href="post.html?p=${encodeURIComponent(p.slug)}">
        ${p.cover ? `<div class="card__cover"><img src="${esc(p.cover)}" alt=""></div>` : ''}
        <span class="card__cat">${esc(p.category)}</span>
        <h3 class="card__title">${esc(p.title)}</h3>
        <p class="card__summary">${esc(p.summary)}</p>
        <div class="card__meta">${meta(p)}</div>
        <span class="card__more link-more">查看说明与下载</span>
      </a>`).join('') || '<p class="empty">这个分类还没有内容。</p>';
    return [...$('#post-list').children];
  }

  function renderTabs(data) {
    const cats = ['全部', ...data.categories];
    const count = (c) => (c === '全部' ? data.posts.length : data.posts.filter((p) => p.category === c).length);
    $('#post-tabs').innerHTML = cats.map((c) => `<button class="chip" role="tab" data-cat="${esc(c)}" aria-selected="${c === '全部'}">${esc(c)}<span class="chip__count">${count(c)}</span></button>`).join('');
    $('#post-tabs').addEventListener('click', (e) => {
      const t = e.target.closest('.chip');
      if (!t || t.getAttribute('aria-selected') === 'true') return;
      document.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-selected', c === t));
      renderPosts(data, t.dataset.cat, !calm);
    });
  }

  function renderDownloads(data) {
    $('#download-list').innerHTML = data.categories.map((cat) => {
      const items = data.downloads.filter((d) => d.category === cat);
      if (!items.length) return '';
      return `<div class="dl-group"><h3 class="dl-group__title">${esc(cat)}</h3>${items.map((d) => {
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
    $('#hero-stats').innerHTML = `<span><b data-n="${data.posts.length}">0</b>项内容</span><span><b data-n="${data.categories.length}">0</b>个分类</span><span><b data-n="${data.downloads.length}">0</b>份下载</span>`;
    document.querySelectorAll('#hero-stats b').forEach((b) => countUp(b, +b.dataset.n));
    renderTabs(data);
    reveal(renderPosts(data, '全部', false));
    renderDownloads(data);
    reveal([...document.querySelectorAll('.dl-group__title, .download')], 0.08);
    reveal([...document.querySelectorAll('.tile h2.reveal, .tile p.reveal, .chips.reveal')], 0.12);
    heroParallax();
  }

  /* ---------- Article ---------- */
  async function post() {
    const data = await load();
    const slug = new URLSearchParams(location.search).get('p');
    const p = data.posts.find((x) => x.slug === slug);
    if (!p) {
      $('#post-title').textContent = '找不到这篇文章';
      $('#post-body').innerHTML = '<p>链接可能有误。<a href="./#posts">回到主页</a></p>';
      return;
    }
    document.title = `${p.title} · ${data.site.name}`;
    $('#post-title').textContent = p.title;
    splitChars($('#post-title'));
    $('#post-meta').innerHTML = `<span class="card__cat">${esc(p.category)}</span>${meta(p)}`;
    if (p.cover) {
      const fig = $('#post-cover');
      fig.innerHTML = `<img src="${esc(p.cover)}" alt="${esc(p.title)} 封面">`;
      fig.hidden = false;
    }
    const res = await fetch(`posts/${encodeURIComponent(p.slug)}.md?t=${Date.now()}`, { cache: 'no-store' });
    $('#post-body').innerHTML = res.ok ? marked.parse(await res.text()) : '<p>文章文件不存在：请检查 posts 文件夹里的文件名是否与 slug 一致。</p>';
    reveal([...$('#post-body').children], 0.06);
  }

  return { home, post };
})();
