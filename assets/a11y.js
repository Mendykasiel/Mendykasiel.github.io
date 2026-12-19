/* MK Flow — תפריט נגישות. קוד מקומי בלבד; ההעדפות נשמרות בדפדפן (localStorage) ואינן נשלחות לשום מקום. */
(function () {
  var KEY = "mk-a11y";
  var root = document.documentElement;
  var state = { size: 0, contrast: false, links: false, font: false };
  try { var s = JSON.parse(localStorage.getItem(KEY) || "{}"); for (var k in state) if (k in s) state[k] = s[k]; } catch (e) {}
  state.size = Math.max(0, Math.min(2, parseInt(state.size, 10) || 0));
  state.contrast = state.contrast === true; state.links = state.links === true; state.font = state.font === true;

  function apply() {
    root.classList.remove("a11y-size-1", "a11y-size-2");
    if (state.size > 0) root.classList.add("a11y-size-" + state.size);
    root.classList.toggle("a11y-contrast", !!state.contrast);
    root.classList.toggle("a11y-links", !!state.links);
    root.classList.toggle("a11y-font", !!state.font);
  }
  function save() {
    try {
      if (!state.size && !state.contrast && !state.links && !state.font) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {}
  }
  apply();

  document.addEventListener("DOMContentLoaded", function () {
    var statement = document.querySelector('link[rel="stylesheet"][href*="site.css"]');
    var href = statement ? statement.getAttribute("href").replace("assets/site.css", "accessibility.html") : "accessibility.html";

    var box = document.createElement("div");
    box.className = "a11y";
    box.innerHTML =
      '<button type="button" class="a11y-toggle" aria-expanded="false" aria-controls="a11y-panel" aria-label="תפריט נגישות" title="נגישות"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false"><circle cx="16" cy="5" r="2.8" fill="currentColor"/><path d="M14.5 9.5v8h7.2l3.6 7.2" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.5 13.2h6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M11.3 13.6a7.6 7.6 0 1 0 10.4 9.8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button>' +
      '<div class="a11y-panel" id="a11y-panel" role="group" aria-label="הגדרות נגישות" hidden>' +
      '<p class="a11y-title">הגדרות נגישות</p>' +
      '<button type="button" data-act="bigger">הגדלת טקסט</button>' +
      '<button type="button" data-act="smaller">הקטנת טקסט</button>' +
      '<button type="button" data-act="contrast" aria-pressed="false">ניגודיות גבוהה</button>' +
      '<button type="button" data-act="links" aria-pressed="false">הדגשת קישורים</button>' +
      '<button type="button" data-act="font" aria-pressed="false">גופן קריא</button>' +
      '<button type="button" data-act="reset">איפוס הגדרות</button>' +
      '<a href="' + href + '">הצהרת נגישות</a>' +
      '</div>';
    document.body.appendChild(box);

    var toggle = box.querySelector(".a11y-toggle");
    var panel = box.querySelector(".a11y-panel");
    function sync() {
      ["contrast", "links", "font"].forEach(function (a) {
        box.querySelector('[data-act="' + a + '"]').setAttribute("aria-pressed", state[a] ? "true" : "false");
      });
    }
    function open(v) {
      panel.hidden = !v;
      toggle.setAttribute("aria-expanded", v ? "true" : "false");
    }
    sync();
    toggle.addEventListener("click", function () { open(panel.hidden); });
    panel.addEventListener("click", function (ev) {
      var b = ev.target.closest("button");
      if (!b) return;
      var a = b.getAttribute("data-act");
      if (a === "bigger") state.size = Math.min(2, state.size + 1);
      else if (a === "smaller") state.size = Math.max(0, state.size - 1);
      else if (a === "reset") state = { size: 0, contrast: false, links: false, font: false };
      else state[a] = !state[a];
      apply(); save(); sync();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !panel.hidden) { open(false); toggle.focus(); }
    });
    document.addEventListener("click", function (ev) {
      if (!panel.hidden && !box.contains(ev.target)) open(false);
    });
  });
})();
