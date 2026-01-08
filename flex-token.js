(function(){
  function isLikelyToken(v){
    if(!v) return false;
    v=String(v).trim();
    if(/^Bearer\s+/i.test(v)) v=v.replace(/^Bearer\s+/i,'');
    // JWT OR long opaque token (>= 40 chars, A–Z a–z 0–9 . _ -)
    if(/^[A-Za-z0-9._-]{40,}$/.test(v)) return true;
    return false;
  }
  function hunt(){
    try{
      const stores=[localStorage,sessionStorage];
      for(const s of stores){
        for(let i=0;i<s.length;i++){
          const val=s.getItem(s.key(i));
          if(isLikelyToken(val)) return val.replace(/^Bearer\s+/i,'');
          try{
            const o=JSON.parse(val);
            for(const k in o){
              const vv=o[k];
              if(isLikelyToken(vv)) return String(vv).replace(/^Bearer\s+/i,'');
            }
          }catch(e){}
        }
      }
      (document.cookie||"").split(";").forEach(p=>{
        const v=decodeURIComponent(p.split("=")[1]||"");
        if(!this._t && isLikelyToken(v)) this._t=v.replace(/^Bearer\s+/i,'');
      });
      return this._t||null;
    }catch(e){ return null; }
  }
  function applyToken(tok){
    if(!tok) return;
    window.authToken = tok.replace(/^Bearer\s+/i,'');
    try{ window.setAuthUI && setAuthUI(); }catch(e){}
    try{ window.loadCategories && loadCategories(); }catch(e){}
  }
  function boot(){
    // auto-pick from storage/cookies
    const t=hunt(); if(t) applyToken(t);

    // make "Use this token" accept opaque tokens too
    var btn=document.getElementById('saveTokenBtn');
    var inp=document.getElementById('manualToken');
    if(btn && inp){
      btn.addEventListener('click', function(ev){
        try{ ev.preventDefault(); ev.stopPropagation(); }catch(e){}
        var v=inp.value.trim();
        if(isLikelyToken(v)){ applyToken(v); }
        else{ alert('Invalid token'); }
      }, true);
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
