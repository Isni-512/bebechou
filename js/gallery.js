const gallery = document.querySelector('.gallery-masonry');
if(gallery){
  gallery.addEventListener('click', e=>{
    const fig = e.target.closest('figure'); if(!fig) return;
    const src = fig.querySelector('img').src;
    const overlay = document.createElement('div');
    overlay.style = 'position:fixed;inset:0;background:rgba(0,0,0,0.9);display:flex;align-items:center;justify-content:center;z-index:9999';
    overlay.addEventListener('click', ()=>overlay.remove());
    const img = document.createElement('img'); img.src = src; img.style='max-width:90%;max-height:90%;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,0.6)';
    overlay.appendChild(img);
    document.body.appendChild(overlay);
  });
}
