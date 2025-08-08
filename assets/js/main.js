
(function initTheme() {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const stored = localStorage.getItem('theme');
  if (stored === 'light') document.documentElement.classList.add('light');
  else if (stored === 'dark') document.documentElement.classList.remove('light');
  else if (!prefersDark) document.documentElement.classList.add('light');
})();

const toggleBtn = document.getElementById('themeToggle');
if (toggleBtn) {
  toggleBtn.addEventListener('click', function() {
    const isLight = document.documentElement.classList.toggle('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

function loadProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  fetch('/projects.json')
    .then(r => r.json())
    .then(projects => {
      projects.forEach(p => {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <div class="tags">${(p.tags||[]).map(t => `<span class="tag">${t}</span>`).join('')}</div>
          <div>${p.link ? `<a class="btn" href="${p.link}" target="_blank" rel="noopener">View</a>` : ''}</div>`;
        grid.appendChild(card);
      });
    })
    .catch(() => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = '<h3>Add your projects</h3><p>Edit <code>projects.json</code> to list your work.</p>';
      grid.appendChild(card);
    });
}
loadProjects();

function loadPostsIndex() {
  const list = document.getElementById('postsList');
  if (!list) return;
  fetch('/blog/posts.json')
    .then(r => r.json())
    .then(posts => {
      posts.forEach(p => {
        const item = document.createElement('div');
        item.className = 'card';
        item.innerHTML = `<a href="${p.url}"><strong>${p.title}</strong></a><div class="muted small">${p.date}</div><p>${p.excerpt}</p>`;
        list.appendChild(item);
      });
    })
    .catch(() => {
      const item = document.createElement('div');
      item.className = 'card';
      item.innerHTML = '<p>No posts yet. Add entries to <code>/blog/posts.json</code>.</p>';
      list.appendChild(item);
    });
}
window.loadPostsIndex = loadPostsIndex;
