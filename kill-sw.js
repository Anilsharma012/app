(function(){
  try{
    var needKill = location.search.indexOf('kill-sw=1')!==-1 || location.hash.indexOf('kill-sw')!==-1;
    if(!needKill) return;
    if('serviceWorker' in navigator){
      navigator.serviceWorker.getRegistrations().then(function(rs){
        rs.forEach(function(r){ r.unregister(); });
        // clear caches
        if (window.caches) caches.keys().then(function(keys){ keys.forEach(function(k){ caches.delete(k); });});
        setTimeout(function(){ location.replace(location.pathname || '/'); }, 150);
      });
    }
  }catch(e){}
})();
