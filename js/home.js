// HOME PAGE JS

function switchTab(btn, tab) {
  document.querySelectorAll('.stab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function doSearch(e) {
  e.preventDefault();
  const loc   = document.getElementById('searchLoc').value;
  const type  = document.getElementById('searchType').value;
  const price = document.getElementById('searchPrice').value;
  const beds  = document.getElementById('searchBeds').value;
  const tab   = document.querySelector('.stab.active').dataset.tab;
  const params = new URLSearchParams();
  if (tab)   params.set('type', tab);
  if (loc)   params.set('loc', loc);
  if (type)  params.set('propType', type);
  if (price) params.set('price', price);
  if (beds)  params.set('beds', beds);
  window.location.href = `pages/properties.html?${params.toString()}`;
}

document.addEventListener('DOMContentLoaded', () => {
  // Render featured properties
  const featured = PROPERTIES.filter(p => p.featured).slice(0, 3);
  document.getElementById('featuredGrid').innerHTML = featured.map(renderPropCard).join('');

  // Category counts
  document.getElementById('saleCount').textContent       = PROPERTIES.filter(p=>p.type==='sale').length + ' listings available';
  document.getElementById('rentCount').textContent       = PROPERTIES.filter(p=>p.type==='rent').length + ' listings available';
  document.getElementById('commercialCount').textContent = PROPERTIES.filter(p=>p.type==='commercial').length + ' listings available';

  // Render agents preview
  document.getElementById('agentsPreview').innerHTML = AGENTS.map(a => `
    <div class="agent-card reveal">
      <div class="agent-avatar">${a.initials}</div>
      <div class="agent-name">${a.name}</div>
      <div class="agent-role">${a.role}</div>
      <div class="agent-bio">${a.bio}</div>
      <div class="agent-stats">
        <div class="agent-stat"><div class="n">${a.deals}</div><div class="l">Deals</div></div>
        <div class="agent-stat"><div class="n">${a.years}yr</div><div class="l">Experience</div></div>
        <div class="agent-stat"><div class="n">${a.volume}</div><div class="l">Volume</div></div>
      </div>
      <div style="display:flex;gap:8px;margin-top:4px;">
        <a href="pages/contact.html" class="btn btn-gold" style="flex:1;justify-content:center;font-size:11px;padding:11px 0;">Contact</a>
        <a href="pages/agents.html" class="btn btn-outline" style="flex:1;justify-content:center;font-size:11px;padding:11px 0;">Profile</a>
      </div>
    </div>`).join('');

  // Re-init reveal for dynamically inserted cards
  setTimeout(() => initReveal(), 100);
});
