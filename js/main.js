(function () {
  var C = window.BERG, LOGO = window.BERG_LOGO, NS = "http://www.w3.org/2000/svg";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function path(d, cls) {
    var p = document.createElementNS(NS, "path");
    p.setAttribute("d", d);
    if (cls) p.setAttribute("class", cls);
    return p;
  }

  // ---------- Woordmerk ----------
  var wm = document.getElementById("wordmark");
  LOGO.letters.forEach(function (d) { wm.appendChild(path(d)); });

  // ---------- Banner ----------
  var vid = document.getElementById("showreel");
  if (C.showreel) {
    var sr = C.showreel, small = window.matchMedia("(max-width: 820px)").matches;
    if (sr.poster) vid.poster = sr.poster;
    vid.src = (small && sr.mobile) ? sr.mobile : sr.desktop;
    if (reduce) { vid.removeAttribute("autoplay"); vid.pause(); }
  }

  // ---------- Logo + laadanimatie ----------
  var logo = document.getElementById("logo");
  var loader = document.getElementById("loader");

  function ready() {
    loader.classList.add("is-done");
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");
    setTimeout(function () { loader.remove(); }, 900);
  }

  if (!C.loader || reduce) {
    logo.appendChild(path(LOGO.mountain));
    LOGO.letters.forEach(function (d) { logo.appendChild(path(d)); });
    ready();
  } else {
    // berg tekent zich van links naar rechts in
    var defs = document.createElementNS(NS, "defs");
    var clip = document.createElementNS(NS, "clipPath");
    clip.setAttribute("id", "wipe");
    var rect = document.createElementNS(NS, "rect");
    rect.setAttribute("x", 20); rect.setAttribute("y", 20);
    rect.setAttribute("height", 300); rect.setAttribute("width", 0);
    clip.appendChild(rect); defs.appendChild(clip); logo.appendChild(defs);

    var m = path(LOGO.mountain);
    m.setAttribute("clip-path", "url(#wipe)");
    logo.appendChild(m);

    var letters = LOGO.letters.map(function (d) { var p = path(d, "ltr"); logo.appendChild(p); return p; });
    // volgorde: eerst BERG, dan VISUALS, van links naar rechts
    letters.sort(function (a, b) {
      var A = a.getBBox(), B = b.getBBox();
      return ((A.y > 395) - (B.y > 395)) || (A.x - B.x);
    });

    var t0 = null, D = 1300;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / D);
      var e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      rect.setAttribute("width", 640 * e);
      if (k < 1) requestAnimationFrame(step);
      else m.removeAttribute("clip-path");
    }
    requestAnimationFrame(step);
    letters.forEach(function (p, i) {
      p.style.animationDelay = (1.25 + i * 0.07) + "s";
      p.classList.add("pop");
    });
    setTimeout(ready, 2800);
    loader.addEventListener("click", ready);
  }

  // ---------- Video's ----------
  var grid = document.getElementById("grid");
  var playIcon = '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>';
  var iconSvg = '<svg viewBox="40 20 620 320"><path d="' + LOGO.mountain + '"/></svg>';

  C.videos.forEach(function (v) {
    var el;
    if (v.youtube || v.file) {
      el = document.createElement("button");
      el.className = "tile reveal";
      el.setAttribute("aria-label", "Bekijk " + v.title);
      var img = document.createElement("img");
      img.alt = v.title; img.loading = "lazy";
      if (v.poster) {
        img.src = v.poster;
      } else if (v.youtube) {
        img.src = "https://i.ytimg.com/vi/" + v.youtube + "/maxresdefault.jpg";
        img.onerror = function () { this.onerror = null; this.src = "https://i.ytimg.com/vi/" + v.youtube + "/hqdefault.jpg"; };
      }
      el.appendChild(img);
      el.insertAdjacentHTML("beforeend", '<span class="tile__play"><span>' + playIcon + "</span></span>");
      el.addEventListener("click", function () { openPlayer(v); });
    } else {
      el = document.createElement("div");
      el.className = "tile tile--empty reveal";
      el.innerHTML = iconSvg;
    }
    grid.appendChild(el);
  });

  // binnenkomen bij scrollen
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { threshold: .15 }) : null;
  document.querySelectorAll(".reveal").forEach(function (el, i) {
    el.style.transitionDelay = (i % 2) * 0.08 + "s";
    io ? io.observe(el) : el.classList.add("is-in");
  });

  // ---------- Speler ----------
  var player = document.getElementById("player"), frame = document.getElementById("playerFrame");
  function openPlayer(v) {
    if (v.youtube) {
      frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + v.youtube +
        '?autoplay=1&rel=0&modestbranding=1&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="' + v.title + '"></iframe>';
    } else {
      var el = document.createElement("video");
      el.src = v.file; el.controls = true; el.autoplay = true; el.playsInline = true;
      if (v.poster) el.poster = v.poster;
      el.setAttribute("aria-label", v.title);
      frame.innerHTML = ""; frame.appendChild(el);
      el.play().catch(function () {});
    }
    player.hidden = false;
    document.body.style.overflow = "hidden";
    vid.pause();
  }
  function closePlayer() {
    player.hidden = true; frame.innerHTML = "";
    document.body.style.overflow = "";
    if (!reduce) vid.play().catch(function () {});
  }
  document.getElementById("playerClose").addEventListener("click", closePlayer);
  player.addEventListener("click", function (e) { if (e.target === player) closePlayer(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !player.hidden) closePlayer(); });

  // ---------- Footer ----------
  var ct = C.contact || {};
  document.getElementById("footerIcon").innerHTML = '<path d="' + LOGO.mountain + '"/>';
  var fMail = document.getElementById("fMail"), fPhone = document.getElementById("fPhone");
  if (ct.email) { fMail.href = "mailto:" + ct.email; fMail.textContent = ct.email; } else fMail.remove();
  if (ct.phone) { fPhone.href = "tel:+31" + ct.phone.replace(/\D/g, "").replace(/^0/, ""); fPhone.textContent = ct.phone; } else fPhone.remove();
  document.getElementById("fAddress").textContent = [ct.address, ct.city].filter(Boolean).join(", ");
  var fInsta = document.getElementById("fInsta");
  if (ct.instagram) fInsta.href = ct.instagram; else fInsta.remove();

  // ---------- WhatsApp ----------
  var wa = document.getElementById("whatsapp");
  if (C.whatsapp && C.whatsapp.number) {
    wa.href = "https://wa.me/" + C.whatsapp.number + "?text=" + encodeURIComponent(C.whatsapp.message || "");
  } else {
    wa.addEventListener("click", function (e) { e.preventDefault(); });
  }
})();
