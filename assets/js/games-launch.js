/* Tiny vanilla launcher for the Our Games header. No dependencies. */
(function () {
  var btn = document.getElementById("games-launch");
  var panel = document.getElementById("games-panel");
  var wrap = btn && btn.closest(".games-launch-wrap");
  if (!btn || !panel) return;

  function isOpen() {
    return btn.getAttribute("aria-expanded") === "true";
  }

  function setOpen(open) {
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    panel.hidden = !open;
    if (open) {
      var first = panel.querySelector("a");
      if (first) first.focus();
    }
  }

  function toggle(ev) {
    ev.preventDefault();
    ev.stopPropagation();
    setOpen(!isOpen());
  }

  btn.addEventListener("click", toggle);

  document.addEventListener("click", function (ev) {
    if (!isOpen()) return;
    if (wrap && wrap.contains(ev.target)) return;
    setOpen(false);
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && isOpen()) {
      ev.preventDefault();
      setOpen(false);
      btn.focus();
    }
  });

  panel.addEventListener("keydown", function (ev) {
    if (ev.key !== "Tab" || !isOpen()) return;
    var links = Array.prototype.slice.call(panel.querySelectorAll("a"));
    if (!links.length) return;
    var first = links[0];
    var last = links[links.length - 1];
    if (ev.shiftKey && document.activeElement === first) {
      ev.preventDefault();
      last.focus();
    } else if (!ev.shiftKey && document.activeElement === last) {
      ev.preventDefault();
      first.focus();
    }
  });
})();
