(function () {
  // ── Custom cursor (pointer devices only) ──────────────────────────────
  if (window.matchMedia("(pointer:fine)").matches) {
    var cur = document.getElementById("cur");
    var ring = document.getElementById("ring");
    var mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener("mousemove", function (e) { mx = e.clientX; my = e.clientY; });
    (function tick() {
      cur.style.left = mx + "px"; cur.style.top = my + "px";
      rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
      ring.style.left = rx + "px"; ring.style.top = ry + "px";
      requestAnimationFrame(tick);
    })();
    document.querySelectorAll("a, button, .sk-tag, .faq-q").forEach(function (el) {
      el.addEventListener("mouseenter", function () { ring.style.width = "56px"; ring.style.height = "56px"; ring.style.opacity = "0.8"; });
      el.addEventListener("mouseleave", function () { ring.style.width = "36px"; ring.style.height = "36px"; ring.style.opacity = "0.5"; });
    });
  }

  // ── Hamburger / mobile drawer ──────────────────────────────────────────
  var burger = document.getElementById("burger");
  var drawer = document.getElementById("drawer");
  window.closeDrawer = function () {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };
  if (burger) {
    burger.addEventListener("click", function () {
      var o = drawer.classList.toggle("open");
      drawer.setAttribute("aria-hidden", String(!o));
      burger.setAttribute("aria-expanded", String(o));
      burger.classList.toggle("open", o);
      document.body.style.overflow = o ? "hidden" : "";
    });
  }

  // ── Scroll-reveal (progressive enhancement) ────────────────────────────
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, i) {
      if (entry.isIntersecting) {
        setTimeout(function () { entry.target.classList.add("vis"); }, i * 80);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".will-animate").forEach(function (el) { io.observe(el); });

  // ── Active nav on scroll ────────────────────────────────────────────────
  var secs = Array.prototype.slice.call(document.querySelectorAll("section[id]"));
  var navAs = Array.prototype.slice.call(document.querySelectorAll(".nav-list a"));
  window.addEventListener("scroll", function () {
    var y = window.scrollY + 140, cur2 = "";
    secs.forEach(function (s) { if (y >= s.offsetTop) cur2 = s.id; });
    navAs.forEach(function (a) {
      var act = a.getAttribute("href") === "/#" + cur2 || a.getAttribute("href") === "#" + cur2;
      a.classList.toggle("active", act);
      a.setAttribute("aria-current", act ? "page" : "false");
    });
  }, { passive: true });

  // ── FAQ accordion ───────────────────────────────────────────────────────
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.closest(".faq-item");
      var wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(function (i) { i.classList.remove("open"); });
      if (!wasOpen) item.classList.add("open");
    });
    q.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); q.click(); }
    });
  });
})();
