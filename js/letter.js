document.getElementById('downloadLetter').addEventListener('click', ()=>{
  const content = document.getElementById('letterText').innerText;
  const w = window.open('','_blank');
  const style = `<style>body{font-family:Patrick Hand, cursive;font-size:18px;padding:40px;white-space:pre-wrap}</style>`;
  w.document.write(style + `<pre>${content}</pre>`);
  w.document.close();
  w.print();
});
document.getElementById('resetLetter').addEventListener('click', ()=>{
  if(!confirm('Réinitialiser le texte ?')) return;
  document.getElementById('letterText').innerText = 'Mon amour,\\n\\nJe me souviens encore du premier jour...\\n\\nAvec tout mon coeur,\\nEunice';
});

