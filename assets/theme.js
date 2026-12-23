// Tema claro/oscuro (compartido entre las páginas). Se carga en <head> para que no parpadee.
(function(){
  var root=document.documentElement, saved=null;
  try{saved=localStorage.getItem('theme')}catch(e){}
  root.setAttribute('data-theme', saved||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'));
  document.addEventListener('DOMContentLoaded',function(){
    var btn=document.getElementById('theme'); if(!btn) return;
    function paint(){ btn.textContent=root.getAttribute('data-theme')==='light'?'☾':'☀' }
    paint();
    btn.addEventListener('click',function(){
      var t=root.getAttribute('data-theme')==='light'?'dark':'light';
      root.setAttribute('data-theme',t); try{localStorage.setItem('theme',t)}catch(e){}
      paint(); document.dispatchEvent(new CustomEvent('tema'));
    });
  });
})();
