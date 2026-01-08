(function(){
  function atSub(){ return /^\/subscription(?:$|[?#])?$/i.test(location.pathname); }
  function go(){ if (!atSub()) location.assign('/subscription'); }

  function isSubApi(u){
    if (!u) return false;
    u = String(u);
    // sirf hamare API endpoints (kuch bhi aur capture nahi)
    return /https?:\/\/admin\.posttrr\.com\/api\/get-(?:categories|package|payment-settings)\b/i.test(u);
  }

  // -------- fetch hook (non-blocking) --------
  var _fetch = window.fetch;
  if (_fetch){
    window.fetch = function(input, init){
      try{
        var url = typeof input === 'string' ? input : (input && input.url) || '';
        if (!atSub() && isSubApi(url)) setTimeout(go, 0);
      }catch(_){}
      return _fetch.apply(this, arguments);
    };
  }

  // -------- XHR hook (non-blocking) --------
  var _open = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function(method, url){
    try{ this.__sub_url = url; }catch(_){}
    return _open.apply(this, arguments);
  };
  var _send = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.send = function(body){
    try{
      if (!atSub() && isSubApi(this.__sub_url)) setTimeout(go, 0);
    }catch(_){}
    return _send.apply(this, arguments);
  };

  // -------- Hash/History guard (hash based routes) --------
  function check(){
    var full = location.pathname + location.search + location.hash;
    if (!atSub() && /subscription(?:-plan)?/i.test(full)) go();
  }
  addEventListener('hashchange', check, true);
  addEventListener('popstate', check, true);
  setTimeout(check, 0);
})();
