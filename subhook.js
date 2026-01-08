(function(){
  function routeGuard(){
    try{
      var p = location.pathname;
      if (p !== "/subscription" && /subscription/i.test(p)) {
        location.replace("/subscription");
        return true;
      }
    }catch(e){}
    return false;
  }

  if (!routeGuard()){
    var TARGET_TEXTS = ["Subscription","SUBSCRIPTION","subscription","Subscription Plan","SUBSCRIPTION PLAN"];
    function isSubNode(el){
      if(!el) return false;
      var t = (el.textContent || "").trim();
      return TARGET_TEXTS.indexOf(t) !== -1;
    }
    function hook(){
      if (routeGuard()) return;
      var nodes = document.querySelectorAll("div,span,a,button,li");
      nodes.forEach(function(el){
        if (isSubNode(el)) {
          var btn = el.closest("a,button,li,div") || el;
          if (btn.__sub_hooked) return;
          btn.__sub_hooked = true;
          btn.addEventListener("click", function(ev){
            try{ ev.preventDefault(); ev.stopPropagation(); }catch(e){}
            window.location.href = "/subscription";
          }, true);
        }
      });
    }
    hook();
    var obs = new MutationObserver(hook);
    obs.observe(document.documentElement, {childList:true, subtree:true});
    var _ps = history.pushState;
    history.pushState = function(){ _ps.apply(this, arguments); setTimeout(function(){ hook(); routeGuard(); }, 30); };
    window.addEventListener("popstate", function(){ setTimeout(function(){ hook(); routeGuard(); }, 30); });
  }
})();
