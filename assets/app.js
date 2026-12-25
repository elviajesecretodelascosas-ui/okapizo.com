// OKAPIZO — interacción mínima, sin autoplay ni rastreo.
const btn=document.querySelector('.menu-btn'),menu=document.querySelector('#menu');
if(btn&&menu)btn.addEventListener('click',()=>{const open=menu.classList.toggle('open');btn.setAttribute('aria-expanded',open)});
const dialog=document.querySelector('#lightbox');
if(dialog){const img=dialog.querySelector('img');
document.querySelectorAll('.sample').forEach(s=>s.addEventListener('click',()=>{img.src=s.dataset.full;dialog.showModal()}));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});}
// Solo un fragmento suena a la vez.
document.querySelectorAll('audio').forEach(a=>a.addEventListener('play',()=>document.querySelectorAll('audio').forEach(o=>{if(o!==a)o.pause()})));
