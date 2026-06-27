const API = 'https://library-production-6f87.up.railway.app';

async function fetchJSON(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  if (!res.ok) throw new Error(`API Error: ${res.status}`);
  return res.json();
}

// Dashboard
if (document.getElementById('totalBooks')) {
  fetchJSON(`${API}/dashboard`).then(data => {
    if (totalBooks) totalBooks.textContent = data.totalBooks ?? 0;
    if (availableBooks) availableBooks.textContent = data.availableBooks ?? 0;
    if (issuedBooks) issuedBooks.textContent = data.issuedBooks ?? 0;
    if (returnedToday) returnedToday.textContent = data.returnedToday ?? 0;
    if (totalStudents) totalStudents.textContent = data.totalStudents ?? 0;
  }).catch(err => console.error('Dashboard error:', err));
}

// Books Table View
if (document.getElementById('booksTable')) {
  const loadBooks = async (q = '') => {
    try {
      const data = await fetchJSON(`${API}/books?search=${encodeURIComponent(q)}`);
      const tbody = document.getElementById('booksList');
      
      if (!data || data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 20px;">📚 No books found</td></tr>';
        return;
      }

      tbody.innerHTML = data.map(b => `
        <tr>
          <td><strong>${escapeHtml(b.title)}</strong></td>
          <td>${escapeHtml(b.author)}</td>
          <td><span class="badge">${escapeHtml(b.category)}</span></td>
          <td>${b.isbn}</td>
          <td>${b.year}</td>
          <td style="text-align: center; font-weight: 600;">${b.quantity}</td>
          <td style="text-align: center;">
            <span class="status ${b.available > 0 ? 'available' : 'unavailable'}">
              ${b.available} / ${b.quantity}
            </span>
          </td>
        </tr>
      `).join('');
    } catch (err) {
      console.error('Error loading books:', err);
      document.getElementById('booksList').innerHTML = '<tr><td colspan="7" style="text-align: center; color: red; padding: 20px;">⚠️ Error loading books</td></tr>';
    }
  };

  loadBooks();
  
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener('input', e => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => loadBooks(e.target.value), 300);
    });
  }
}

// Add Book Form
const addBookForm = document.getElementById('addBookForm');
if (addBookForm) {
  addBookForm.addEventListener('submit', async e => {
    e.preventDefault();
    try {
      const formData = Object.fromEntries(new FormData(addBookForm).entries());
      formData.year = Number(formData.year);
      formData.quantity = Number(formData.quantity);
      
      const data = await fetchJSON(`${API}/books`, {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      
      const messageEl = document.getElementById('message');
      messageEl.textContent = '✅ ' + (data.message || 'Book added successfully!');
      messageEl.classList.add('success');
      messageEl.classList.remove('error');
      
      addBookForm.reset();
      
     
      setTimeout(() => {
        window.location.href = 'books.html';
      }, 1500);
    } catch (err) {
      const messageEl = document.getElementById('message');
      messageEl.textContent = '❌ ' + (err.message || 'Error adding book');
      messageEl.classList.add('error');
      messageEl.classList.remove('success');
    }
  });
}


function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}