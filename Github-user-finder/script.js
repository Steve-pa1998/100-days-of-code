const form = document.getElementById('searchForm');
const input = document.getElementById('searchInput');
const loading = document.getElementById('loading');
const errorEl = document.getElementById('error');
const profile = document.getElementById('profile');
const reposEl = document.getElementById('repos');
const reposTitle = document.getElementById('reposTitle');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const username = input.value.trim();
  if (!username) return;

  // Reset
  profile.hidden = true;
  reposEl.innerHTML = '';
  reposTitle.hidden = true;
  errorEl.hidden = true;
  loading.hidden = false;

  try {
    // 1. Fetch user
    const userRes = await fetch(`https://api.github.com/users/${username}`);

    if (userRes.status === 404) {
      loading.hidden = true;
      errorEl.textContent = `El usuario "${username}" no existe en GitHub.`;
      errorEl.hidden = false;
      return;
    }

    if (!userRes.ok) throw new Error('Error de API');

    const user = await userRes.json();

    // Render profile
    document.getElementById('avatar').src = user.avatar_url;
    document.getElementById('name').textContent = user.name || user.login;
    document.getElementById('username').textContent = `@${user.login}`;
    document.getElementById('bio').textContent = user.bio || 'Sin descripción';
    document.getElementById('followers').textContent = user.followers;
    document.getElementById('following').textContent = user.following;
    document.getElementById('repos').textContent = user.public_repos;
    document.getElementById('location').textContent = user.location || 'N/A';
    document.getElementById('company').textContent = user.company || 'N/A';
    document.getElementById('joined').textContent = new Date(user.created_at).toLocaleDateString('es-MX', { month: 'long', year: 'numeric' });

    const blog = document.getElementById('blog');
    if (user.blog) {
      blog.hidden = false;
      blog.href = user.blog.startsWith('http') ? user.blog : `https://${user.blog}`;
    } else {
      blog.hidden = true;
    }

    profile.hidden = false;

    // 2. Fetch top repos (sorted by stars)
    const reposRes = await fetch(
      `https://api.github.com/users/${username}/repos?sort=stars&per_page=6`
    );
    const repos = await reposRes.json();

    if (Array.isArray(repos) && repos.length > 0) {
      reposTitle.hidden = false;
      reposEl.innerHTML = repos
        .map(
          (repo) => `
          <div class="repo-card">
            <h4><i class="fas fa-code-branch"></i> ${repo.name}</h4>
            <p>${repo.description || 'Sin descripción'}</p>
            <div class="repo-meta">
              <span><i class="fas fa-star"></i> ${repo.stargazers_count}</span>
              <span><i class="fas fa-code-fork"></i> ${repo.forks_count}</span>
            </div>
          </div>
        `
        )
        .join('');
    }

    loading.hidden = true;
  } catch (err) {
    loading.hidden = true;
    errorEl.textContent = 'Error de conexión. Verifica tu internet e intenta de nuevo.';
    errorEl.hidden = false;
  }
});   
