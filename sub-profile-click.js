(function(){
  function onProfile(){
    try{
      const h = document.querySelector('h1,h2');
      const ht = (h && h.textContent || '').toLowerCase();
      const txt = (document.body && document.body.innerText || '').toLowerCase();
      // Profile page detection (heuristic)
      return ht.includes('my profile') || (txt.includes('my featured ads') && txt.includes('transaction history'));
    }catch(e){ return false; }
  }
  document.addEventListener('click', function(e){
    const el = e.target && e.target.closest('a,button,li,div,span');
    if(!el) return;
    const t = (el.textContent||'').trim().toLowerCase();
    if(onProfile() && /\bsubscription\b/.test(t)){
      try{ e.preventDefault(); e.stopPropagation(); }catch(_){}
      window.location.assign('/subscription');
    }
  }, true);
})();
