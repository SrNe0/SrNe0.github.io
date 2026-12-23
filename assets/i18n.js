// Idioma ES/EN. El HTML está en español; cada texto traducible lleva su versión en data-en.
// Prioridad: ?lang=en en la URL, lo elegido antes, idioma del navegador.
(function(){
  var ATTRS=[['data-en',null],['data-en-alt','alt'],['data-en-label','aria-label'],['data-en-title','title'],['data-en-content','content']];
  var saved=null; try{saved=localStorage.getItem('lang')}catch(e){}
  var query=new URLSearchParams(location.search).get('lang');
  var lang=query||saved||((navigator.language||'es').toLowerCase().indexOf('es')===0?'es':'en');
  lang=lang==='en'?'en':'es';

  function apply(){
    document.documentElement.lang=lang;
    ATTRS.forEach(function(pair){
      var en=pair[0], target=pair[1];
      document.querySelectorAll('['+en+']').forEach(function(el){
        var es=en.replace('data-en','data-es');
        if(!el.hasAttribute(es)) el.setAttribute(es, target ? el.getAttribute(target) : el.innerHTML);
        var value=el.getAttribute(lang==='en'?en:es);
        if(target) el.setAttribute(target,value); else el.innerHTML=value;
      });
    });
    var btn=document.getElementById('lang');
    if(btn){
      btn.textContent=lang==='en'?'ES':'EN';
      btn.setAttribute('aria-label',lang==='en'?'Cambiar a español':'Switch to English');
    }
    document.dispatchEvent(new CustomEvent('idioma'));
  }

  // t('texto','text') para lo que se escribe desde JavaScript
  window.t=function(es,en){return lang==='en'?en:es};
  apply();
  var btn=document.getElementById('lang');
  if(btn) btn.addEventListener('click',function(){
    lang=lang==='en'?'es':'en';
    try{localStorage.setItem('lang',lang)}catch(e){}
    var url=new URL(location.href); url.searchParams.delete('lang'); history.replaceState(null,'',url);
    apply();
  });
})();
