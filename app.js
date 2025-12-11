const apiGet = async (path) => {
  const res = await fetch(path);
  return res.json();
};

async function loadBooks(containerId = 'books'){
  const q = document.getElementById('search')?.value || '';
  const url = '/api/books' + (q ? '?search='+encodeURIComponent(q) : '');
  const books = await apiGet(url);
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  if (!Array.isArray(books)) { container.innerText = books.message || 'Error loading books'; return; }
  books.forEach(b => {
    const el = document.createElement('div'); el.className='book';
    el.innerHTML = `<strong>${escapeHtml(b.title)}</strong> <div class="meta">by ${escapeHtml(b.author)} | ISBN: ${escapeHtml(b.isbn||'')}</div>
      <div>${escapeHtml(b.description||'')}</div>
      <div class="meta">Quantity: ${b.quantity || 0}</div>
    `;
    container.appendChild(el);
  })
}

function escapeHtml(s){ if(!s) return ''; return String(s).replace(/[&<>"']/g, (c)=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;" })[c]); }
