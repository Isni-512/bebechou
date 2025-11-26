document.getElementById('addEv').addEventListener('click', ()=>{
  const date = document.getElementById('evDate').value;
  const label = document.getElementById('evLabel').value.trim();
  const img = document.getElementById('evImg').value.trim();
  if(!date || !label || !img) return alert('Complète date, titre et nom d\'image');
  const start = new Date('2024-11-26').getTime();
  const end = new Date('2025-11-26').getTime();
  const d = new Date(date).getTime();
  let pct = 4 + ((d - start)/(end - start))*92;
  if(isNaN(pct)) pct = 50;
  pct = Math.max(4, Math.min(96,pct));
  const events = document.getElementById('events');
  const el = document.createElement('div'); el.className='ev';
  el.style.left = pct + '%';
  el.innerHTML = `<img src="images/${img}" alt=""><div class="ev-meta"><strong>${date}</strong><p>${label}</p></div>`;
  events.appendChild(el);
  document.getElementById('legend').value += `\n${date} — ${label}`;
  document.getElementById('evDate').value=''; document.getElementById('evLabel').value=''; document.getElementById('evImg').value='';
});
