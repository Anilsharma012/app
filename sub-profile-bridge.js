(function(){
  // Already on /subscription? Then do nothing.
  function atSub(){ return /^\/subscription(?:$|[?#])/.test(location.pathname); }

  // Only enable on Profile (or root/home) pages
  function onProfile(){
    return /^\/(?:$|profile(?:\/.*)?)$/i.test(location.pathname);
  }

  function handleClick(e){
    try{
      if (atSub() || !onProfile()) return;

      // Closest clickable container
      var el = e.target && e.target.closest('a,button,li,div,span');
      if (!el) return;

      // Text we can see (row label + aria)
      var text = ((el.textContent||'') + ' ' + (el.getAttribute && (el.getAttribute('aria-label')||''))).toLowerCase();

      // Some UIs keep label on parent row
      var row = el.closest('li,div,button,a');
      if (row && row !== el) text += ' ' + (row.textContent||'').toLowerCase();

      // If it looks like the “Subscription” row, hijack to our page
      if (/\bsubscription\b/.test(text)) {
        e.preventDefault(); e.stopPropagation();
        location.assign('/subscription');
      }
    }catch(_) {}
  }

  // Turn on/off based on SPA navigation
  var enabled = false, lastPath = '';
  function applyState(){
    var now = location.pathname + location.hash;
    if (now === lastPath) return;
    lastPath = now;

    var want = onProfile() && !atSub();
    if (want && !enabled){
      document.addEventListener('click', handleClick, true);
      enabled = true;
    } else if (!want && enabled){
      document.removeEventListener('click', handleClick, true);
      enabled = false;
    }
  }

  // Watch for SPA route changes
  setInterval(applyState, 400);
  applyState();
})();
