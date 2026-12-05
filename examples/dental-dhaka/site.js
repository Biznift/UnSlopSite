// Board: picking a slot or a treatment updates "Your visit" and the WhatsApp message. Book form: builds the message.
(() => {
  const taka = n => '৳' + (n >= 100000 ? String(n).replace(/(\d+)(\d{2})(\d{3})$/, '$1,$2,$3') : Number(n).toLocaleString('en-IN'));
  const board = document.getElementById('board');
  if (board) {
    const $ = id => document.getElementById(id);
    const send = board.querySelector('button[type=submit]');
    const update = () => {
      const s = board.querySelector('input[name=slot]:checked'); const o = $('treat').selectedOptions[0];
      const [time, doc] = s ? s.value.split('|') : ['—', '—'];
      $('p-time').textContent = time; $('p-doc').textContent = doc; $('p-len').textContent = o.dataset.time;
      $('p-price').textContent = taka(o.dataset.price); $('p-from').textContent = o.dataset.from === '1' ? 'Price from' : 'Price';
      send.value = `Hello Nirbhoy Dental, I would like ${time} with ${doc} for: ${o.textContent}.`;
    };
    board.addEventListener('change', update); update();
  }
  const book = document.getElementById('book');
  if (book) {
    const q = new URLSearchParams(location.search).get('t'); if (q && book.t.querySelector(`option[value="${q}"]`)) book.t.value = q;
    book.addEventListener('submit', e => {
      e.preventDefault();
      const err = document.getElementById('b-err'); const miss = [...book.querySelectorAll('[required]')].filter(f => !f.value.trim());
      book.querySelectorAll('[aria-invalid]').forEach(f => f.removeAttribute('aria-invalid'));
      if (miss.length) { miss.forEach(f => f.setAttribute('aria-invalid', 'true')); err.textContent = 'Please add: ' + miss.map(f => book.querySelector(`label[for="${f.id}"]`).firstChild.textContent.trim()).join(', ') + '.'; miss[0].focus(); return; }
      const d = new FormData(book);
      const text = `Booking request\nTreatment: ${book.t.selectedOptions[0].textContent}\nDay: ${d.get('day') || 'any'}\nTime: ${d.get('time')}\nName: ${d.get('name')}\nPhone: ${d.get('phone')}${d.get('note') ? '\nNote: ' + d.get('note') : ''}`;
      location.href = book.action.split('?')[0] + '?text=' + encodeURIComponent(text);
    });
  }
})();
(() => {
  const book = document.getElementById('book'); const prev = document.getElementById('b-prev'); if (!book || !prev) return;
  const draw = () => { const d = new FormData(book); const lines = ['Booking request', 'Treatment: ' + book.t.selectedOptions[0].textContent, 'Day: ' + (d.get('day') || 'any'), 'Time: ' + d.get('time')];
    if (d.get('name')) lines.push('Name: ' + d.get('name')); if (d.get('phone')) lines.push('Phone: ' + d.get('phone')); if (d.get('note')) lines.push('Note: ' + d.get('note'));
    prev.innerHTML = lines.map(l => l.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))).join('<br>') + '<time>preview</time>'; };
  book.addEventListener('input', draw); book.addEventListener('change', draw); draw();
})();
