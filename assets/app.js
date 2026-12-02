const Blog = (() => {
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  async function load() {
    const res = await fetch('content.json', { cache: 'no-cache' });
    const data = await res.json();
    data.posts.sort((a, b) => b.date.localeCompare(a.date));
    document.querySelectorAll('[data-site]').forEach((el) => { el.textContent = data.site[el.dataset.site] ?? ''; });
    $('#year').textContent = new Date().getFullYear();
    return data;
  }

  const meta = (p) => `<time datetime="${esc(p.date)}">${esc(p.date)}</time>${(p.tags || []).map((t) => `<span class="card__tag">${esc(t)}</span>`).join('')}`;

  function renderPosts(posts) {
    $('#post-list').innerHTML = posts.length ? posts.map((p) => `
      <a class="card" href="post.html?p=${encodeURIComponent(p.slug)}">
        <div class="card__meta">${meta(p)}</div>
        <h3 class="card__title">${esc(p.title)}</h3>
        <p class="card__summary">${esc(p.summary)}</p>
        <span class="card__more link-more">阅读全文</span>
      </a>`).join('') : '<p class="empty">还没有文章。</p>';
  }

  function renderResources(items) {
    const cats = ['全部', ...new Set(items.map((r) => r.category))];
    const show = (cat) => {
      document.querySelectorAll('.chip').forEach((t) => t.setAttribute('aria-selected', t.dataset.cat === cat));
      const list = cat === '全部' ? items : items.filter((r) => r.category === cat);
      $('#resource-list').innerHTML = list.map((r) => `
        <a class="resource" href="${esc(r.url)}" target="_blank" rel="noopener">
          <span class="resource__logo">${esc(r.name.slice(0, 1))}</span>
          <span class="resource__name">${esc(r.name)}</span>
          <span class="resource__desc">${esc(r.desc)}</span>
          <span class="resource__url link-more">${esc(r.category)} · 访问</span>
        </a>`).join('');
    };
    $('#resource-tabs').innerHTML = cats.map((c) => `<button class="chip" role="tab" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
    $('#resource-tabs').addEventListener('click', (e) => { const t = e.target.closest('.chip'); if (t) show(t.dataset.cat); });
    show('全部');
  }

  function renderDownloads(items) {
    $('#download-list').innerHTML = items.length ? items.map((d) => {
      const ext = d.file.split('.').pop().toUpperCase().slice(0, 4);
      return `
      <div class="download">
        <span class="download__icon">${esc(ext)}</span>
        <div class="download__body"><div class="download__name">${esc(d.name)}</div><div class="download__desc">${esc(d.desc)} · ${esc(d.size)}</div></div>
        <a class="btn btn--primary" href="${esc(d.file)}" download="${esc(d.saveAs || '')}">下载</a>
      </div>`;
    }).join('') : '<p class="empty">暂无文件。</p>';
  }

  async function home() {
    const data = await load();
    renderPosts(data.posts);
    renderResources(data.resources);
    renderDownloads(data.downloads);
    $('#count-posts').textContent = data.posts.length;
    $('#count-resources').textContent = data.resources.length;
    $('#count-downloads').textContent = data.downloads.length;
  }

  async function post() {
    const data = await load();
    const slug = new URLSearchParams(location.search).get('p');
    const p = data.posts.find((x) => x.slug === slug);
    if (!p) {
      $('#post-title').textContent = '找不到这篇文章';
      $('#post-body').innerHTML = '<p>链接可能有误。<a href="./#posts">回到文章列表</a></p>';
      return;
    }
    document.title = `${p.title} · ${data.site.name}`;
    $('#post-title').textContent = p.title;
    $('#post-meta').innerHTML = meta(p);
    const res = await fetch(`posts/${encodeURIComponent(p.slug)}.md`, { cache: 'no-cache' });
    $('#post-body').innerHTML = res.ok ? marked.parse(await res.text()) : '<p>文章文件不存在：请检查 posts 文件夹里的文件名是否与 slug 一致。</p>';
  }

  return { home, post };
})();
