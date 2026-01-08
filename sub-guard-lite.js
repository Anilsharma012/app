(function(){
  if (/^\/(?:profile|my-profile|user)\/subscription(?:$|[?#])?$/i.test(location.pathname)) {
    location.replace('/subscription');
  }
})();
