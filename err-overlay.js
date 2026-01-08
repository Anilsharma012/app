(function () {
  function ensureBox() {
    var box = document.getElementById("errbox");
    if (box) return box;
    box = document.createElement("pre");
    box.id = "errbox";
    box.style.cssText =
      "position:fixed;left:8px;right:8px;bottom:8px;max-height:45vh;overflow:auto;z-index:999999;" +
      "background:#111;color:#0f0;padding:10px;border:2px solid #0f0;border-radius:10px;" +
      "white-space:pre-wrap;font:12px/1.4 monospace;";
    box.textContent = "✅ Error overlay active. Reload to capture the real error...\\n";
    document.documentElement.appendChild(box);
    return box;
  }

  function show(label, msg, stack) {
    var box = ensureBox();
    var out = "\\n========== " + label + " ==========\\n" + (msg || "") + "\\n";
    if (stack) out += "\\n--- stack ---\\n" + stack + "\\n";
    box.textContent += out;
  }

  window.addEventListener("error", function (e) {
    try { show("window.error", e.message, e.error && e.error.stack); } catch (_) {}
  });

  window.addEventListener("unhandledrejection", function (e) {
    try {
      var r = e.reason;
      var msg = (r && (r.message || r.toString())) || "Unhandled promise rejection";
      var st = r && r.stack;
      show("unhandledrejection", msg, st);
    } catch (_) {}
  });

  try { ensureBox().textContent += "\\n[overlay] loaded on: " + location.href + "\\n"; } catch (_) {}
})();