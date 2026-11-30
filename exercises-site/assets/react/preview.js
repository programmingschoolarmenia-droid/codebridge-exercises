// Preview helpers for React targets: alerts become toasts, console.log and document.title show in a small panel, prompt answers come from the example.
(function () {
  var panel = null, list = null;
  function box() {
    if (panel) return list;
    panel = document.createElement("div");
    panel.setAttribute("style", "position:fixed;right:10px;bottom:10px;max-width:60%;max-height:45%;overflow:auto;background:#1b1f25;color:#eee;font:13px/1.45 ui-monospace,Menlo,monospace;border-radius:8px;padding:6px 10px;box-shadow:0 4px 16px rgba(0,0,0,.25);z-index:99999");
    list = document.createElement("div");
    panel.appendChild(list);
    document.body.appendChild(panel);
    return list;
  }
  function add(icon, text) {
    var l = box(), row = document.createElement("div");
    row.textContent = icon + " " + text;
    l.appendChild(row);
    while (l.children.length > 8) l.removeChild(l.firstChild);
    panel.scrollTop = panel.scrollHeight;
  }
  var show = function (v) { return typeof v === "object" ? JSON.stringify(v) : String(v); };
  var realLog = console.log.bind(console);
  console.log = function () { realLog.apply(null, arguments); add("›", [].map.call(arguments, show).join(" ")); };
  window.alert = function (v) { add("🔔", String(v)); };
  window.prompt = function () { var a = window.__inputs || []; return a.length ? a.shift() : ""; };
  var lastTitle = document.title;
  setInterval(function () { if (document.title !== lastTitle) { lastTitle = document.title; add("📄", "title: " + lastTitle); } }, 200);
})();
