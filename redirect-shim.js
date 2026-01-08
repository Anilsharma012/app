(function () {
  function onReady(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  onReady(function () {
    try {
      function safeOn(sel, evt, handler) {
        var el = document.querySelector(sel);
        if (el) el.addEventListener(evt, handler);
      }

      // abhi only crash guard
    } catch (e) {
      console.log("[redirect-shim] error:", e && (e.stack || e));
    }
  });
})();
