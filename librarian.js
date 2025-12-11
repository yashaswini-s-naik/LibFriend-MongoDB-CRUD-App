document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  if (!token || role !== 'librarian') { alert('Please login as librarian'); location.href = '/login.html'; return; }

  const booksContainer = document.getElementById('books');
  const form = document.getElementById('bookForm');
  const search = document.getElementById('search');
  const addBookSection = document.getElementById('addBookSection');

  document.getElementById('logout').addEventListener('click', () => { localStorage.removeItem('token'); localStorage.removeItem('role'); location.href='/'; });

  document.getElementById('btnSearch').addEventListener('click', load);
  search.addEventListener('keyup', (e) => { if (e.key==='Enter') load(); });
  
  document.getElementById('btnAddNew').addEventListener('click', () => {
    resetForm();
    addBookSection.style.display = 'block';
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('bookId').value;
    const payload = {
      title: document.getElementById('title').value,
      author: document.getElementById('author').value,
      isbn: document.getElementById('isbn').value,
      description: document.getElementById('description').value,
      quantity: Number(document.getElementById('quantity').value || 0)
    };
    const opts = { method: id ? 'PUT' : 'POST', headers: { 'Content-Type':'application/json', 'Authorization':'Bearer '+token }, body: JSON.stringify(payload) };
    const url = '/api/books' + (id ? '/' + id : '');
    const res = await fetch(url, opts);
    const data = await res.json();
    if (res.ok) { addBookSection.style.display = 'none'; resetForm(); load(); } else alert(data.message || 'Error');
  });

  document.getElementById('cancelEdit').addEventListener('click', () => {
    resetForm();
    addBookSection.style.display = 'none';
  });

  async function load(){
    try {
      const q = search.value || '';
      const url = '/api/books' + (q ? '?search='+encodeURIComponent(q) : '');
      const res = await fetch(url);
      const books = await res.json();
      if (!Array.isArray(books)) {
        booksContainer.innerHTML = '<p>Error loading books: ' + (books.message || 'Unknown error') + '</p>';
        return;
      }
      booksContainer.innerHTML = '';
      if (books.length === 0) {
        booksContainer.innerHTML = '<p>No books found.</p>';
        return;
      }
      books.forEach(b => {
        const d = document.createElement('div'); d.className='book';
        d.innerHTML = `<strong>${escapeHtml(b.title)}</strong> <div class="meta">by ${escapeHtml(b.author)}</div>
          <div>${escapeHtml(b.description||'')}</div>
          <div class="meta">Quantity: ${b.quantity||0}</div>
          <div class="actions">
            <button data-id="${b._id}" class="edit">Edit</button>
            <button data-id="${b._id}" class="delete">Delete</button>
          </div>`;
        booksContainer.appendChild(d);
      });
      booksContainer.querySelectorAll('.edit').forEach(btn => btn.addEventListener('click', onEdit));
      booksContainer.querySelectorAll('.delete').forEach(btn => btn.addEventListener('click', onDelete));
    } catch (err) {
      console.error('Load error:', err);
      booksContainer.innerHTML = '<p>Error loading books: ' + err.message + '</p>';
    }
  }

  async function onEdit(evt){
    const id = evt.target.dataset.id;
    const res = await fetch('/api/books/' + id);
    const b = await res.json();
    document.getElementById('bookId').value = b._id;
    document.getElementById('title').value = b.title;
    document.getElementById('author').value = b.author;
    document.getElementById('isbn').value = b.isbn || '';
    document.getElementById('description').value = b.description || '';
    document.getElementById('quantity').value = b.quantity || 0;
    // Show form and scroll to it
    addBookSection.style.display = 'block';
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    form.querySelector('button[type="submit"]').textContent = 'Update Book';
  }

  async function onDelete(evt){
    if (!confirm('Delete this book?')) return;
    const id = evt.target.dataset.id;
    const res = await fetch('/api/books/' + id, { method: 'DELETE', headers: { 'Authorization':'Bearer '+token } });
    const data = await res.json();
    if (res.ok) load(); else alert(data.message || 'Error');
  }

  function resetForm(){ 
    form.reset(); 
    document.getElementById('bookId').value=''; 
    form.querySelector('button[type="submit"]').textContent = 'Save';
  }

  load();
});

function escapeHtml(s){ if(!s) return ''; return String(s).replace(/[&<>"']/g, (c)=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;" })[c]); }
