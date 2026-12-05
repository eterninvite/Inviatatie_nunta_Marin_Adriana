(function () {
  "use strict";

  var CFG = window.InvitationConfig || {};
  var venuePlace =
    CFG.venue.address && CFG.venue.address !== CFG.venue.name
      ? CFG.venue.name + ", " + CFG.venue.address
      : CFG.venue.name;
  var EVENT = {
    start: CFG.event.start,
    end: CFG.event.end,
    title: CFG.event.title,
    place: venuePlace,
    map: CFG.venue.mapQuery || CFG.venue.address || CFG.venue.name,
    namesAt: CFG.event.namesAt || 2.2,
  };

  function $(id) {
    return document.getElementById(id);
  }

  function setText(id, value) {
    var el = $(id);
    if (el && value != null) el.textContent = value;
  }

  function setHtml(id, value) {
    var el = $(id);
    if (el && value != null) el.innerHTML = value;
  }

  function showSection(id, on) {
    var el = $(id);
    if (!el) return;
    el.hidden = !on;
  }

  function applyConfig() {
    var couple = CFG.couple || {};
    var names = (couple.bride || "") + " & " + (couple.groom || "");
    var title = CFG.event.title || names;
    document.title = title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", title);
    document.querySelectorAll('meta[property="og:title"], meta[property="og:description"]').forEach(function (m) {
      m.setAttribute("content", title);
    });

    setText("introFor", CFG.intro.forText);
    setText("introMono", couple.initials);
    setText("introBlow", CFG.intro.tapText || CFG.intro.blowText);
    setText("introOr", CFG.intro.orText);
    setText("heroFor", CFG.intro.together);
    setText("heroBride", couple.bride);
    setText("heroGroom", couple.groom);
    setText("heroInv", CFG.intro.inviteLine);
    setText("heroDate", CFG.event.dateShort);
    setText("heroPlace", venuePlace);
    setText("dear", CFG.letter.greeting);
    setText("letterMsg", CFG.letter.message);
    if ($("letterGodparents") && CFG.letter.godparents) {
      $("letterGodparents").innerHTML =
        "<span>" + (CFG.letter.godparentsLabel || "Alături de nănașii") + "</span><strong>" + CFG.letter.godparents + "</strong>";
    }
    setText("letterSig", names);
    setText("calHeading", CFG.calendar.heading);
    setText("calSub", CFG.calendar.subtitle);
    setText("deskHead", couple.initials);
    setText("calLong", CFG.event.dateLong);
    setText("calNote", CFG.event.dateNote);
    setText("calAdd", CFG.calendar.addLabel);
    setText("progHeading", CFG.programme.heading);
    setText("progSub", CFG.programme.subtitle);
    setText("venueName", CFG.venue.name);
    if ($("venueAddr")) {
      var showAddr = CFG.venue.address && CFG.venue.address !== CFG.venue.name;
      $("venueAddr").hidden = !showAddr;
      if (showAddr) $("venueAddr").textContent = CFG.venue.address;
    }
    setText("route", CFG.venue.directionsLabel);
    setText("dressHeading", CFG.dress.heading);
    setText("dressDetail", CFG.dress.detail);
    setText("wishHeading", CFG.wishes.heading);
    setText("faqHeading", CFG.faq.heading);
    setText("closeHeading", CFG.closing.heading);
    setText("loveLead", CFG.closing.love);
    setHtml("loveNames", couple.bride + "<em>&amp;</em>" + couple.groom);
    setText("rsvpHeading", CFG.rsvp.heading);
    setText("rsvpDemoNote", CFG.rsvp.demoNote);
    setText("tkDate", CFG.event.dateLong);
    setText("tkPlace", CFG.venue.name);
    if ($("made") && CFG.credit) {
      $("made").innerHTML = CFG.credit.prefix + '<a href="' + CFG.credit.href + '" id="madeLink">' + CFG.credit.label + "</a>";
    }

    ["introBlur", "introStill"].forEach(function (id) {
      var el = $(id);
      if (el) el.src = CFG.intro.firstFrame;
    });
    var last = $("introLast");
    if (last) last.src = CFG.intro.lastFrame;
    var film = $("film");
    if (film) film.setAttribute("poster", CFG.intro.firstFrame);
    var vImg = $("venueImg");
    if (vImg) {
      vImg.src = CFG.venue.image;
      vImg.alt = CFG.venue.imageAlt || "";
    }

    var intro = $("intro");
    intro.setAttribute(
      "aria-label",
      "Un perete de sclipici roșu. Atinge ecranul de 3 ori pentru a deschide invitația de la " + names
    );

    var list = $("progList");
    list.innerHTML = (CFG.programme.items || [])
      .map(function (item) {
        return (
          "<li><time>" +
          item.time +
          "</time><div class=\"eve__tx\"><b>" +
          item.title +
          "</b><span>" +
          item.detail +
          "</span></div></li>"
        );
      })
      .join("");

    var how = $("venueHow");
    how.innerHTML = (CFG.venue.how || [])
      .map(function (row) {
        return "<div><b>" + row.title + "</b><p>" + row.text + "</p></div>";
      })
      .join("");
    how.hidden = !CFG.sections.venueHow;

    var fab = $("fabGrid");
    fab.innerHTML = (CFG.dress.fabrics || [])
      .map(function (f) {
        return (
          "<figure><img src=\"" +
          f.src +
          "\" alt=\"" +
          f.alt +
          "\" loading=\"lazy\"><figcaption>" +
          f.caption +
          "</figcaption></figure>"
        );
      })
      .join("");
    fab.hidden = !CFG.dress.showFabrics;

    var pal = $("sw");
    pal.innerHTML = (CFG.dress.palette || [])
      .map(function (p) {
        return (
          "<li><button type=\"button\" style=\"--c:" +
          p.color +
          "\" aria-pressed=\"false\" data-n=\"" +
          p.name +
          "\" aria-label=\"" +
          p.name +
          "\"></button><span>" +
          p.name +
          "</span></li>"
        );
      })
      .join("");
    pal.hidden = !CFG.dress.showPalette;

    if ($("wishList")) {
      $("wishList").innerHTML = (CFG.wishes.items || [])
        .map(function (w) {
          return (
            "<article class=\"wcard rv\"><h3>" +
            w.title +
            "</h3><p dir=\"auto\">" +
            w.text +
            "</p></article>"
          );
        })
        .join("");
    }

    if ($("faqList")) {
      $("faqList").innerHTML = (CFG.faq.items || [])
        .map(function (item) {
          return "<details><summary>" + item.q + "</summary><p>" + item.a + "</p></details>";
        })
        .join("");
    }

    var parts = $("rsvpParts");
    parts.innerHTML =
      "<legend>La ce momente vei participa?</legend><div class=\"choice\">" +
      (CFG.programme.items || [])
        .map(function (item) {
          return (
            "<label><input type=\"checkbox\" name=\"parts\" value=\"" +
            item.title +
            "\"><span> " +
            item.title +
            "</span></label>"
          );
        })
        .join("") +
      "</div>";

    showSection("letter", CFG.sections.letter !== false);
    showSection("date", CFG.sections.calendar !== false);
    showSection("programme", CFG.sections.programme !== false);
    showSection("venue", CFG.sections.venue !== false);
    showSection("dress", CFG.sections.dress !== false);
    showSection("wishes", CFG.sections.wishes !== false);
    showSection("rsvp", !!(CFG.rsvp.enabled && CFG.sections.rsvp));
    showSection("faq", CFG.sections.faq !== false);
    showSection("closing", CFG.sections.closing !== false);
    showSection("dock", !!(CFG.rsvp.enabled && CFG.sections.dock));
  }

  applyConfig();

  var applySurfaceImages = function () {};
  (function lockLightSurfaces() {
    try {
      var size = 320;
      var c = document.createElement("canvas");
      c.width = size;
      c.height = size;
      var ctx = c.getContext("2d");
      if (!ctx) return;

      function makeSmoothPng(c1, c2) {
        ctx.clearRect(0, 0, size, size);
        var grad = ctx.createLinearGradient(0, 0, size * 0.35, size);
        grad.addColorStop(0, c1);
        grad.addColorStop(1, c2);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);
        return c.toDataURL("image/png");
      }

      var paperSrc = makeSmoothPng("#fdfaf6", "#f4ebe1");
      var pearlSrc = makeSmoothPng("#faf3ec", "#f1e5da");
      var pgBackSrc = makeSmoothPng("#ebe1d6", "#dfd2c4");
      var panelSrc = makeSmoothPng("#fefcfa", "#f8f1e9");
      var rubyBtnSrc = makeSmoothPng("#9b182c", "#7f1021");
      var inkPng = makeSmoothPng("#3b0710", "#470a15");
      var rubyPng = makeSmoothPng("#8f1426", "#9e192d");
      var phPng = makeSmoothPng("#9b6a72", "#8d5d65");
      var pearlTextPng = makeSmoothPng("#fbf5ef", "#f3e7dc");

      var root = document.documentElement.style;
      root.setProperty("--ink-jpeg", 'url("' + inkPng + '")');
      root.setProperty("--ruby-jpeg", 'url("' + rubyPng + '")');
      root.setProperty("--ph-jpeg", 'url("' + phPng + '")');
      root.setProperty("--pearl-text-jpeg", 'url("' + pearlTextPng + '")');

      function ensureBgImg(el, src, wrapClass) {
        if (!el) return;
        for (var i = 0; i < el.children.length; i++) {
          var ch = el.children[i];
          if (ch.classList.contains("surface-bg")) {
            ch.src = src;
            return;
          }
          if (wrapClass && ch.classList.contains(wrapClass)) {
            var inner = ch.querySelector(".surface-bg");
            if (inner) inner.src = src;
            return;
          }
        }
        var img = document.createElement("img");
        img.className = "surface-bg";
        img.alt = "";
        img.setAttribute("aria-hidden", "true");
        img.decoding = "sync";
        img.src = src;
        if (wrapClass) {
          var w = document.createElement("div");
          w.className = wrapClass;
          w.setAttribute("aria-hidden", "true");
          w.appendChild(img);
          el.insertBefore(w, el.firstChild);
        } else {
          el.insertBefore(img, el.firstChild);
        }
      }

      applySurfaceImages = function () {
        document.querySelectorAll(".s-pearl").forEach(function (el) {
          ensureBgImg(el, pearlSrc, "pearl-bg");
        });
        document.querySelectorAll(".note, .wcard, .pg__f").forEach(function (el) {
          ensureBgImg(el, paperSrc);
        });
        document.querySelectorAll(".pg__b").forEach(function (el) {
          ensureBgImg(el, pgBackSrc);
        });
        document.querySelectorAll(".gift-panel").forEach(function (el) {
          ensureBgImg(el, panelSrc);
        });
        document.querySelectorAll(".btn--ruby").forEach(function (el) {
          ensureBgImg(el, rubyBtnSrc);
        });
        document.documentElement.classList.add("has-tex");
      };

      applySurfaceImages();
    } catch (e) {}
  })();

  (function initFullscreen() {
    var isMobile =
      (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    if (!isMobile) return;

    var requested = false;
    function enterFullscreen() {
      if (requested) return;
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        requested = true;
        return;
      }
      var el = document.documentElement;
      var fn = el.requestFullscreen || el.webkitRequestFullscreen;
      if (!fn) return;
      try {
        var res = el.requestFullscreen
          ? el.requestFullscreen({ navigationUI: "hide" })
          : el.webkitRequestFullscreen();
        if (res && res.then) {
          res
            .then(function () {
              requested = true;
            })
            .catch(function () {});
        } else {
          requested = true;
        }
      } catch (e) {}
    }

    ["touchend", "click"].forEach(function (ev) {
      document.addEventListener(ev, enterFullscreen, { capture: true, passive: true });
    });
  })();

  (function initMusic() {
    var musicCfg = CFG.music || {};
    var audio = $("bgMusic");
    var btn = $("musicBtn");
    if (!audio || !btn) return;
    if (musicCfg.enabled === false) {
      btn.hidden = true;
      return;
    }
    if (musicCfg.src) audio.src = musicCfg.src;
    audio.loop = true;
    audio.volume = musicCfg.volume != null ? musicCfg.volume : 0.5;
    btn.classList.add("is-visible");

    var retryEvents = ["pointerdown", "touchstart", "click", "keydown"];
    function cleanupRetry() {
      retryEvents.forEach(function (ev) {
        document.removeEventListener(ev, tryPlay, true);
      });
    }
    function tryPlay() {
      var play = audio.play();
      if (play && play.then) {
        play.then(cleanupRetry).catch(function () {
          retryEvents.forEach(function (ev) {
            document.addEventListener(ev, tryPlay, { capture: true, passive: true, once: true });
          });
        });
      }
    }
    tryPlay();

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (audio.paused) {
        audio.muted = false;
        tryPlay();
      } else {
        audio.muted = !audio.muted;
      }
      btn.classList.toggle("is-muted", audio.muted || audio.paused);
      btn.setAttribute("aria-label", audio.muted || audio.paused ? "Activează muzica" : "Dezactivează muzica");
    });

    var awayPaused = false;
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        if (!audio.paused && !audio.muted) {
          awayPaused = true;
          audio.pause();
        }
      } else if (awayPaused) {
        awayPaused = false;
        tryPlay();
      }
    });
  })();

  (function () {
    var H = document.documentElement;
    var q = new URLSearchParams(location.search);
    var still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    var clamp = function (v) {
      return Math.max(0, Math.min(1, v));
    };
    function buzz(ms) {
      try {
        navigator.vibrate && navigator.vibrate(ms);
      } catch (e) {}
    }

    var guest = (q.get("g") || "").trim().slice(0, 60);
    if (guest) {
      setText("introFor", guest + ", invitația ta se ascunde sub sclipici");
      setText("heroFor", "Dragă " + guest + ",");
      setText("dear", "Dragă " + guest);
      if ($("gName")) $("gName").value = guest;
      if ($("dName")) $("dName").value = guest;
    }

    var intro = $("intro");
    var film = $("film");
    var meter = $("meter");
    var cv = $("anim");
    var opened = false;
    var named = false;
    var taps = 0;
    var TAPS_NEEDED = 3;
    var vidReady = false;
    var mode = "";
    var autoOK = null;
    var VID = CFG.intro.video;
    var DECODE_JSON = CFG.intro.decodeJson;

    film.muted = true;
    film.defaultMuted = true;
    film.setAttribute("muted", "");
    film.src = VID;
    try {
      film.load();
    } catch (e) {}
    film.addEventListener("canplaythrough", function () {
      if (!vidReady) vidReady = true;
    });
    try {
      var wp = film.play();
      if (wp && wp.then)
        wp.then(
          function () {
            autoOK = true;
            if (!opened) {
              film.pause();
              try {
                film.currentTime = 0;
              } catch (e) {}
            }
            vidReady = true;
          },
          function (e) {
            if (e && e.name === "NotAllowedError") {
              autoOK = false;
              prepDecode();
              vidReady = true;
            }
          }
        );
    } catch (e) {}

    var DEC = null;
    function prepDecode() {
      if (DEC || !window.VideoDecoder || !window.fetch) return DEC;
      DEC = Promise.all([
        fetch(VID).then(function (r) {
          return r.arrayBuffer();
        }),
        fetch(DECODE_JSON).then(function (r) {
          return r.json();
        }),
      ]).then(function (x) {
        var m = x[1];
        var d = atob(m.desc);
        var desc = new Uint8Array(d.length);
        for (var i = 0; i < d.length; i++) desc[i] = d.charCodeAt(i);
        var cfg = { codec: m.codec, codedWidth: m.w, codedHeight: m.h, description: desc };
        return VideoDecoder.isConfigSupported(cfg).then(function (r) {
          if (!r.supported) throw 0;
          return { buf: new Uint8Array(x[0]), m: m, cfg: cfg };
        });
      });
      DEC.catch(function () {});
      return DEC;
    }

    function playDecoded() {
      if (mode === "dec" || named) return;
      mode = "dec";
      try {
        film.pause();
      } catch (e) {}
      var p = prepDecode();
      if (!p) {
        stillEnd();
        return;
      }
      p.then(
        function (D) {
          if (named) return;
          var r = cv.getBoundingClientRect();
          var dpr = Math.min(2, devicePixelRatio || 1);
          var W = (cv.width = Math.round(r.width * dpr));
          var Hc = (cv.height = Math.round(r.height * dpr));
          var g = cv.getContext("2d");
          var sc = Math.max(W / D.m.w, Hc / D.m.h);
          var dw = D.m.w * sc;
          var dh = D.m.h * sc;
          var dx = (W - dw) / 2;
          var dy = (Hc - dh) / 2;
          var F = D.m.f;
          var q = [];
          var i = 0;
          var t0 = 0;
          var last = F[F.length - 1][2];
          var done = false;
          var dec = new VideoDecoder({
            output: function (fr) {
              q.push(fr);
            },
            error: function () {
              if (!done) {
                done = true;
                stillEnd();
              }
            },
          });
          dec.configure(D.cfg);
          function feed() {
            while (i < F.length && q.length + dec.decodeQueueSize < 12) {
              var f = F[i++];
              dec.decode(
                new EncodedVideoChunk({
                  type: f[3] ? "key" : "delta",
                  timestamp: f[2],
                  data: D.buf.subarray(f[0], f[0] + f[1]),
                })
              );
            }
            if (i >= F.length) dec.flush().catch(function () {});
          }
          feed();
          (function step(now) {
            if (done) return;
            if (!t0 && q.length) {
              t0 = now;
              intro.classList.add("is-seq", "is-playing");
            }
            if (t0) {
              var t = (now - t0) * 1000;
              var fr = null;
              while (q.length && q[0].timestamp <= t) {
                if (fr) fr.close();
                fr = q.shift();
              }
              if (fr) {
                g.drawImage(fr, dx, dy, dw, dh);
                fr.close();
              }
              if (t >= EVENT.namesAt * 1e6) showNames();
              if (t > last + 40000 && i >= F.length && !q.length) {
                done = true;
                intro.classList.add("is-still");
                showNames();
                markVideoDone();
                try {
                  dec.close();
                } catch (e) {}
                return;
              }
            }
            feed();
            requestAnimationFrame(step);
          })(performance.now());
        },
        function () {
          stillEnd();
        }
      );
      setTimeout(function () {
        if (!named && !intro.classList.contains("is-seq")) stillEnd();
      }, 9000);
    }

    function setProgress(v) {
      if (meter) meter.style.setProperty("--blow", v.toFixed(3));
    }

    function open(byTap) {
      if (opened) return;
      opened = true;
      buzz([20, 30, 40]);
      setProgress(1);
      intro.classList.add("is-go");
      intro.removeAttribute("role");
      intro.removeAttribute("tabindex");
      intro.setAttribute("aria-label", (CFG.couple.bride || "") + " & " + (CFG.couple.groom || ""));
      if (!byTap && autoOK === false) {
        playDecoded();
        return;
      }
      mode = "video";
      try {
        film.currentTime = 0;
      } catch (e) {}
      var fail = function () {
        if (byTap) stillEnd();
        else playDecoded();
      };
      try {
        var p = film.play();
        if (p && p.then) p.then(function () {}, fail);
      } catch (e) {
        fail();
      }
      setTimeout(function () {
        if (mode === "video" && !named && film.currentTime < 0.05) {
          if (byTap) return;
          try {
            film.pause();
          } catch (e) {}
          playDecoded();
        }
      }, 4000);
      setTimeout(function () {
        if (mode === "video" && !named && film.currentTime < 0.3) stillEnd();
      }, 10000);
    }

    function stillEnd() {
      if (named) return;
      try {
        film.pause();
      } catch (e) {}
      intro.classList.add("is-still", "is-playing");
      showNames();
      markVideoDone();
    }

    function markVideoDone() {
      if (window.scrollY > 10) {
        intro.classList.add("is-scrolled");
        return;
      }
      intro.classList.add("is-video-done");
    }

    function onFirstScroll() {
      if (window.scrollY > 10) {
        intro.classList.add("is-scrolled");
        removeEventListener("scroll", onFirstScroll);
      }
    }
    addEventListener("scroll", onFirstScroll, { passive: true });

    function showNames() {
      if (named) return;
      named = true;
      intro.classList.add("is-names");
      H.classList.remove("is-intro");
      dockSync();
    }

    film.addEventListener("playing", function () {
      if (mode === "video") intro.classList.add("is-playing");
    });
    film.addEventListener("timeupdate", function () {
      if (mode === "video" && film.currentTime >= EVENT.namesAt) showNames();
    });
    film.addEventListener("ended", function () {
      if (mode === "video") {
        showNames();
        markVideoDone();
      }
    });
    film.addEventListener("error", function () {
      if (!vidReady) vidReady = true;
      if (opened && mode === "video") playDecoded();
    });

    function registerTap() {
      if (opened) return;
      taps += 1;
      setProgress(taps / TAPS_NEEDED);
      var left = TAPS_NEEDED - taps;
      if (left > 0) {
        buzz(15);
        setText("introOr", left === 1 ? "încă o atingere" : "încă " + left + " atingeri");
        return;
      }
      open(true);
    }

    intro.addEventListener("click", function () {
      registerTap();
    });
    intro.addEventListener("keydown", function (e) {
      if (!opened && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        registerTap();
      }
    });

    var rv = [].slice.call(document.querySelectorAll(".rv"));
    if (still || !("IntersectionObserver" in window)) {
      rv.forEach(function (el) {
        el.classList.add("is-in");
      });
    } else {
      var rio = new IntersectionObserver(
        function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              rio.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -10% 0px" }
      );
      rv.forEach(function (el) {
        rio.observe(el);
      });
    }

    var venueArch = $("venueArch");
    if (venueArch) {
      if (still || !("IntersectionObserver" in window)) venueArch.classList.add("is-in");
      else
        new IntersectionObserver(
          function (es, o) {
            if (es[0].isIntersecting) {
              venueArch.classList.add("is-in");
              o.disconnect();
            }
          },
          { threshold: 0.35 }
        ).observe(venueArch);
    }

    var env = $("env");
    var note = $("note");
    var risen = false;
    function envLayout() {
      var eh = env.offsetHeight;
      var nh = note.offsetHeight;
      var top = eh * 0.145;
      var sigEl = $("letterSig");
      var contentBottom = sigEl ? sigEl.offsetTop + sigEl.offsetHeight + 10 : nh - 100;
      var lift = Math.max(0, top + contentBottom - eh * 0.545);
      env.style.marginTop = Math.max(0, lift - top + 28) + "px";
      note.style.setProperty("--rise", (risen ? -lift : 0) + "px");
      var curTop = risen ? top - lift : top;
      note.style.setProperty("--cut", Math.max(0, curTop + nh - eh + 28) + "px");
    }
    function rise() {
      if (risen) return;
      risen = true;
      envLayout();
      var t0 = performance.now();
      (function loop(n) {
        var er = env.getBoundingClientRect();
        var nr = note.getBoundingClientRect();
        note.style.setProperty("--cut", Math.max(0, nr.bottom - er.bottom + 28) + "px");
        if (n - t0 < 2800) requestAnimationFrame(loop);
      })(t0);
    }
    envLayout();
    addEventListener("resize", envLayout);
    if (document.fonts) document.fonts.ready.then(envLayout);
    if (still || !("IntersectionObserver" in window)) rise();
    else
      new IntersectionObserver(
        function (es, o) {
          if (es[0].isIntersecting) {
            rise();
            o.disconnect();
          }
        },
        { threshold: 0.6 }
      ).observe(env);

    var MONTHS = [
      "Ianuarie",
      "Februarie",
      "Martie",
      "Aprilie",
      "Mai",
      "Iunie",
      "Iulie",
      "August",
      "Septembrie",
      "Octombrie",
      "Noiembrie",
      "Decembrie",
    ];
    var W0 = new Date(EVENT.start);
    var wy = W0.getFullYear();
    var wm = W0.getMonth();
    var wd = W0.getDate();
    var list = [];
    for (var k = 4; k >= 0; k--) {
      var dd = new Date(wy, wm - k, 1);
      list.push([dd.getFullYear(), dd.getMonth()]);
    }
    function grid(y, m) {
      var h = "<b>L</b><b>M</b><b>M</b><b>J</b><b>V</b><b>S</b><b>D</b>";
      var lead = (new Date(y, m, 1).getDay() + 6) % 7;
      var n = new Date(y, m + 1, 0).getDate();
      for (var i = 0; i < lead; i++) h += "<span></span>";
      for (var d = 1; d <= n; d++) {
        var wkd = (lead + d - 1) % 7;
        var me = y === wy && m === wm && d === wd;
        h +=
          "<span class=\"" +
          (me ? "day" : wkd > 4 ? "is-we" : "") +
          "\">" +
          (me
            ? "<i>" + d + '</i><svg class="ring" viewBox="0 0 100 80"><path pathLength="1" d="M60 10C38 4 12 14 10 38s22 36 46 34 38-16 34-36S66 2 40 12"/></svg>'
            : d) +
          "</span>";
      }
      return h;
    }
    var pagesEl = $("pages");
    var N = list.length;
    pagesEl.innerHTML = list
      .map(function (it, i) {
        return (
          '<div class="pg" style="z-index:' +
          (50 - i) +
          '"><div class="pg__f"><p class="pg__m">' +
          MONTHS[it[1]] +
          '</p><p class="pg__y">' +
          it[0] +
          '</p><div class="pg__g">' +
          grid(it[0], it[1]) +
          "</div></div><div class=\"pg__b\"></div></div>"
        );
      })
      .join("");
    var pgs = [].slice.call(pagesEl.children);
    applySurfaceImages();
    var dsec = $("date");
    var dstage = $("dstage");
    var desk = $("desk");
    var landed = false;
    dsec.style.setProperty("--n", N - 1);
    function ease(x) {
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    }
    function calTick() {
      var r = dsec.getBoundingClientRect();
      var span = r.height - innerHeight;
      var p = still ? 1 : clamp(-r.top / Math.max(1, span));
      var flips = N - 1;
      var f = clamp(p / 0.8) * flips;
      pgs.forEach(function (pg, i) {
        if (i >= flips) return;
        var l = ease(clamp(f - i));
        pg.style.setProperty("--a", (-l * 178).toFixed(2));
        pg.style.setProperty("--o", l > 0.42 ? Math.max(0, 1 - (l - 0.42) / 0.2).toFixed(3) : 1);
        pg.style.visibility = l > 0.62 ? "hidden" : "";
        var nx = pgs[i + 1];
        if (nx) nx.firstChild.style.setProperty("--sh", (Math.sin(l * Math.PI) * 0.3).toFixed(3));
      });
      var L = p > 0.84;
      if (L !== landed) {
        landed = L;
        desk.classList.toggle("is-landed", L);
        dstage.classList.toggle("is-landed", L);
        if (L) buzz(20);
      }
    }
    addEventListener(
      "scroll",
      function () {
        requestAnimationFrame(calTick);
      },
      { passive: true }
    );
    addEventListener("resize", calTick);
    calTick();

    var eve = $("eve");
    var lis = [].slice.call(eve.querySelectorAll("li"));
    var plSm = 0;
    var plT = 0;
    var plRaf = 0;
    function eveDraw() {
      plSm += (plT - plSm) * 0.1;
      if (Math.abs(plT - plSm) < 0.001) plSm = plT;
      eve.style.setProperty("--pl", plSm.toFixed(4));
      lis.forEach(function (li, k) {
        li.classList.toggle("is-lit", plSm >= (k + 0.2) / lis.length - 0.05);
      });
      plRaf = plSm !== plT ? requestAnimationFrame(eveDraw) : 0;
    }
    function eveTick() {
      if (still) plT = 1;
      else {
        var r = eve.getBoundingClientRect();
        plT = clamp((innerHeight * 0.65 - r.top) / r.height);
      }
      if (!plRaf) plRaf = requestAnimationFrame(eveDraw);
    }
    addEventListener("scroll", eveTick, { passive: true });
    eveTick();

    var swName = $("swName");
    var swBase = swName.textContent;
    $("sw").addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      var on = b.getAttribute("aria-pressed") !== "true";
      this.querySelectorAll("button").forEach(function (x) {
        x.setAttribute("aria-pressed", "false");
      });
      b.setAttribute("aria-pressed", on ? "true" : "false");
      swName.textContent = on ? b.dataset.n + " este una dintre culorile noastre" : swBase;
      buzz(10);
    });

    var mq = encodeURIComponent(EVENT.map || EVENT.place);
    var mapEl = $("map");
    mapEl.addEventListener("load", function () {
      if (mapEl.src.indexOf("google") > -1) mapEl.classList.add("is-ready");
    });
    function loadMap() {
      if (mapEl.dataset.on) return;
      mapEl.dataset.on = 1;
      mapEl.src = "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s" + mq + "!6i13";
    }
    if ("IntersectionObserver" in window)
      new IntersectionObserver(
        function (es, o) {
          if (es[0].isIntersecting) {
            loadMap();
            o.disconnect();
          }
        },
        { rootMargin: "1200px 0px" }
      ).observe(mapEl);
    else loadMap();
    $("route").href = "https://www.google.com/maps/dir/?api=1&destination=" + mq;
    var isApple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
    var gd = function (d) {
      return d.replace(/[-:]/g, "").slice(0, 15);
    };
    var gUrl =
      "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
      encodeURIComponent(EVENT.title) +
      "&dates=" +
      gd(EVENT.start) +
      "/" +
      gd(EVENT.end) +
      "&location=" +
      encodeURIComponent(EVENT.place) +
      "&details=" +
      encodeURIComponent("Invitația noastră de nuntă: " + location.href.split(/[?#]/)[0]);
    $("calAdd").addEventListener("click", function () {
      if (isApple) window.downloadInviteCalendar(EVENT);
      else window.open(gUrl, "_blank", "noopener");
    });

    var tEv = new Date(EVENT.start).getTime();
    var cells = {};
    document.querySelectorAll("[data-cd]").forEach(function (b) {
      cells[b.dataset.cd] = b;
    });
    function cdTick() {
      var s = Math.max(0, Math.floor((tEv - Date.now()) / 1000));
      cells.d.textContent = Math.floor(s / 86400);
      cells.h.textContent = Math.floor((s % 86400) / 3600);
      cells.m.textContent = Math.floor((s % 3600) / 60);
    }
    cdTick();
    setInterval(cdTick, 15000);

    var box = $("rsvpBox");
    var form = $("form");
    function field(id, bad) {
      $(id + "Err").hidden = !bad;
    }
    form.addEventListener("change", function (e) {
      if (e.target.name === "come") {
        box.dataset.come = e.target.value;
        field("come", false);
      }
    });
    form.name.addEventListener("input", function () {
      if (form.name.value.trim()) {
        field("gName", false);
        form.name.setAttribute("aria-invalid", "false");
      }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var come = (form.querySelector("[name=come]:checked") || {}).value;
      form.name.setAttribute("aria-invalid", name ? "false" : "true");
      field("gName", !name);
      field("come", !come);
      if (!name) {
        form.name.focus();
        return;
      }
      if (!come) {
        form.querySelector("[name=come]").focus();
        return;
      }
      var data = { name: name, come: come, at: new Date().toISOString() };
      new FormData(form).forEach(function (v, k) {
        if (k === "name" || k === "come" || !v) return;
        data[k] = data[k] ? [].concat(data[k], v) : v;
      });
      try {
        localStorage.setItem("invitation:rsvp", JSON.stringify(data));
      } catch (err) {}
      box.querySelector(".t").textContent =
        come === "yes" ? "Ne vedem acolo" : come === "no" ? "Ne va fi dor de tine" : "Te așteptăm cu răspunsul";
      $("doneP").textContent =
        come === "no"
          ? "Îți mulțumim că ne-ai anunțat."
          : "Răspunsul tău a fost salvat pe acest dispozitiv.";
      var tk = $("ticket");
      var yes = come === "yes";
      tk.hidden = !yes;
      if (yes) {
        $("tkName").textContent = name;
        $("tkPlus").textContent = data.plus ? "împreună cu " + data.plus : "";
        buzz([20, 40, 20]);
      }
      box.classList.add("is-sent");
      dockSync();
      $("done").focus();
    });
    $("again").addEventListener("click", function () {
      box.classList.remove("is-sent");
      box.querySelector(".t").textContent = CFG.rsvp.heading;
      dockSync();
      form.name.focus();
    });

    var dock = $("dock");
    var rsvp = $("rsvp");
    var rsvpVis = false;
    function dockSync() {
      if (!CFG.rsvp.enabled || !CFG.sections.dock) {
        dock.classList.remove("is-on");
        return;
      }
      var past = intro.getBoundingClientRect().bottom < innerHeight * 0.3;
      var dr = dsec.getBoundingClientRect();
      var lr = $("letter").getBoundingClientRect();
      var inDate = (dr.top < innerHeight && dr.bottom > 0) || (lr.top < innerHeight && lr.bottom > 0);
      dock.classList.toggle("is-on", named && past && !rsvpVis && !inDate && !box.classList.contains("is-sent"));
    }
    addEventListener(
      "scroll",
      function () {
        requestAnimationFrame(dockSync);
      },
      { passive: true }
    );
    if ("IntersectionObserver" in window && rsvp)
      new IntersectionObserver(function (es) {
        rsvpVis = es[0].isIntersecting;
        dockSync();
      }).observe(rsvp);

    (function initDetailsForm() {
      var dForm = $("detailsForm");
      if (!dForm) return;
      var sheetUrl = ((CFG.wishes && CFG.wishes.googleSheetUrl) || "").trim();
      var dName = $("dName");
      var dPersonsWrap = $("dPersonsWrap");
      var dAdults = $("dAdults");
      var dMinors = $("dMinors");
      var dTransportCard = $("dTransportCard");
      var dTransportFromWrap = $("dTransportFromWrap");
      var dTransportFrom = $("dTransportFrom");
      var dGiftCard = $("dGiftCard");
      var toggleGames = $("toggleGames");
      var panelGames = $("panelGames");
      var toggleBooks = $("toggleBooks");
      var panelBooks = $("panelBooks");
      var dGame = $("dGame");
      var dGameDup = $("dGameDup");
      var gamesList = $("gamesList");
      var gamesEmpty = $("gamesEmpty");
      var dBook = $("dBook");
      var dBookDup = $("dBookDup");
      var booksList = $("booksList");
      var booksEmpty = $("booksEmpty");
      var submitBtn = $("detailsSubmit");
      var submitLabel = (submitBtn && submitBtn.querySelector("span")) || submitBtn;
      var detailsErr = $("detailsErr");
      var detailsDone = $("detailsDone");
      var detailsDoneMsg = $("detailsDoneMsg");
      var detailsAgain = $("detailsAgain");

      var chosenGames = [];
      var chosenBooks = [];
      var isLoadingLists = false;

      function normalizeItem(str) {
        return String(str || "")
          .trim()
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/\s+/g, " ");
      }

      function mergeUnique(list) {
        var seen = {};
        var out = [];
        (list || []).forEach(function (item) {
          var clean = String(item || "").trim();
          if (!clean) return;
          var key = normalizeItem(clean);
          if (!seen[key]) {
            seen[key] = true;
            out.push(clean);
          }
        });
        return out;
      }

      function renderList(ul, emptyEl, items, emptyText) {
        if (!ul || !emptyEl) return;
        ul.innerHTML = "";
        if (!items.length) {
          emptyEl.textContent = emptyText;
          emptyEl.hidden = false;
          return;
        }
        emptyEl.hidden = true;
        items.forEach(function (item) {
          var li = document.createElement("li");
          li.textContent = item;
          ul.appendChild(li);
        });
      }

      function renderAllLists(gamesFallback, booksFallback) {
        renderList(gamesList, gamesEmpty, chosenGames, gamesFallback || "Momentan nu a fost ales niciun joc. Fii primul!");
        renderList(booksList, booksEmpty, chosenBooks, booksFallback || "Momentan nu a fost aleasă nicio carte. Fii primul!");
      }

      function checkDuplicate(inputEl, warnEl, items) {
        if (!inputEl || !warnEl) return false;
        var val = normalizeItem(inputEl.value);
        if (!val) {
          warnEl.hidden = true;
          return false;
        }
        var exists = items.some(function (it) {
          return normalizeItem(it) === val;
        });
        warnEl.hidden = !exists;
        return exists;
      }

      function loadLists() {
        if (!sheetUrl) {
          chosenGames = [];
          chosenBooks = [];
          renderAllLists("Lista nu este conectată încă la Google Sheets.", "Lista nu este conectată încă la Google Sheets.");
          return;
        }
        if (isLoadingLists) return;
        isLoadingLists = true;
        var sep = sheetUrl.indexOf("?") > -1 ? "&" : "?";
        fetch(sheetUrl + sep + "t=" + Date.now(), { cache: "no-store" })
          .then(function (r) {
            if (!r.ok) throw new Error("HTTP " + r.status);
            return r.json();
          })
          .then(function (data) {
            if (!data || data.ok === false) throw new Error("Invalid response");
            chosenGames = Array.isArray(data.games) ? mergeUnique(data.games) : [];
            chosenBooks = Array.isArray(data.books) ? mergeUnique(data.books) : [];
            renderAllLists();
            checkDuplicate(dGame, dGameDup, chosenGames);
            checkDuplicate(dBook, dBookDup, chosenBooks);
          })
          .catch(function () {
            chosenGames = [];
            chosenBooks = [];
            renderAllLists("Nu s-a putut încărca lista acum.", "Nu s-a putut încărca lista acum.");
          })
          .finally(function () {
            isLoadingLists = false;
          });
      }

      function bindPanelToggle(btn, panel, focusInput) {
        if (!btn || !panel) return;
        btn.addEventListener("click", function () {
          var willOpen = panel.hidden;
          panel.hidden = !willOpen;
          btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
          if (willOpen) {
            loadLists();
            if (focusInput) {
              setTimeout(function () {
                focusInput.focus();
              }, 60);
            }
          }
        });
      }
      bindPanelToggle(toggleGames, panelGames, dGame);
      bindPanelToggle(toggleBooks, panelBooks, dBook);

      function syncVisibility() {
        var comeEl = dForm.querySelector('input[name="dCome"]:checked');
        var come = comeEl ? comeEl.value : "";
        var isNo = come === "Nu";
        if (dPersonsWrap) dPersonsWrap.hidden = isNo;
        if (dTransportCard) dTransportCard.hidden = isNo;
        if (dGiftCard) dGiftCard.hidden = isNo;

        var trEl = dForm.querySelector('input[name="dTransport"]:checked');
        var needTr = !isNo && trEl && trEl.value === "Da";
        if (dTransportFromWrap) dTransportFromWrap.hidden = !needTr;
        if (!needTr && $("dTransportFromErr")) $("dTransportFromErr").hidden = true;
      }

      dForm.addEventListener("change", function (e) {
        if (e.target.name === "dCome") {
          $("dComeErr").hidden = true;
          syncVisibility();
        } else if (e.target.name === "dTransport") {
          syncVisibility();
          if (e.target.value === "Da" && dTransportFrom) {
            setTimeout(function () {
              dTransportFrom.focus();
            }, 60);
          }
        }
      });

      var mirroredInputs = [].slice.call(dForm.querySelectorAll(".in--mirrored"));
      function syncMirror(inp) {
        if (!inp || !inp.parentElement) return;
        var m = inp.parentElement.querySelector(".in-mirror");
        if (!m) return;
        var ph = inp.dataset.ph != null ? inp.dataset.ph : inp.getAttribute("placeholder") || "";
        if (inp.dataset.ph == null) {
          inp.dataset.ph = ph;
          inp.setAttribute("placeholder", "");
        }
        var v = inp.value;
        if (v) {
          m.textContent = v;
          m.classList.remove("is-ph");
        } else {
          m.textContent = ph;
          m.classList.add("is-ph");
        }
        m.scrollLeft = inp.scrollLeft;
      }
      function syncAllMirrors() {
        mirroredInputs.forEach(syncMirror);
      }
      mirroredInputs.forEach(function (inp) {
        syncMirror(inp);
        ["input", "change", "keyup", "scroll"].forEach(function (ev) {
          inp.addEventListener(ev, function () {
            syncMirror(inp);
          });
        });
      });

      function setStepperVal(id, val) {
        var inp = $(id);
        var disp = $(id + "Val");
        if (inp) inp.value = String(val);
        if (disp) disp.textContent = String(val);
      }
      dForm.querySelectorAll(".stepper").forEach(function (st) {
        var targetId = st.getAttribute("data-for");
        var min = targetId === "dAdults" ? 1 : 0;
        var max = 15;
        st.querySelectorAll(".stepper__btn").forEach(function (b) {
          b.addEventListener("click", function () {
            var inp = $(targetId);
            var cur = parseInt(inp ? inp.value : min, 10);
            if (isNaN(cur)) cur = min;
            var next = Math.max(min, Math.min(max, cur + parseInt(b.getAttribute("data-step"), 10)));
            setStepperVal(targetId, next);
            if ($(targetId + "Err")) $(targetId + "Err").hidden = true;
            buzz(8);
          });
        });
      });

      dName.addEventListener("input", function () {
        if (dName.value.trim()) $("dNameErr").hidden = true;
      });
      if (dTransportFrom) {
        dTransportFrom.addEventListener("input", function () {
          if (dTransportFrom.value.trim()) $("dTransportFromErr").hidden = true;
        });
      }
      dGame.addEventListener("input", function () {
        checkDuplicate(dGame, dGameDup, chosenGames);
      });
      dBook.addEventListener("input", function () {
        checkDuplicate(dBook, dBookDup, chosenBooks);
      });

      function finishSubmit(payload) {
        renderAllLists();
        detailsDoneMsg.textContent =
          payload.confirmare === "Nu"
            ? "Îți mulțumim că ne-ai anunțat! Ne va fi dor de tine."
            : "Răspunsul tău a fost salvat. Abia așteptăm să sărbătorim împreună!";

        dForm.hidden = true;
        detailsDone.hidden = false;
        detailsDone.focus();
        buzz([20, 40, 20]);
      }

      dForm.addEventListener("submit", function (e) {
        e.preventDefault();
        detailsErr.hidden = true;

        var nume = dName.value.trim();
        var comeEl = dForm.querySelector('input[name="dCome"]:checked');
        var confirmare = comeEl ? comeEl.value : "";
        var mature = parseInt(dAdults.value, 10);
        var minori = dMinors.value === "" ? 0 : parseInt(dMinors.value, 10);
        var trEl = dForm.querySelector('input[name="dTransport"]:checked');
        var transport = confirmare === "Da" && trEl ? trEl.value : "";
        var transportDeUnde = confirmare === "Da" && transport === "Da" && dTransportFrom ? dTransportFrom.value.trim() : "";
        var joc = confirmare === "Da" ? dGame.value.trim() : "";
        var carte = confirmare === "Da" ? dBook.value.trim() : "";

        var ok = true;
        $("dNameErr").hidden = !!nume;
        if (!nume) ok = false;

        $("dComeErr").hidden = !!confirmare;
        if (!confirmare) ok = false;

        if (confirmare === "Da") {
          var validA = !isNaN(mature) && mature >= 1 && mature <= 15;
          $("dAdultsErr").hidden = validA;
          if (!validA) ok = false;

          var validM = !isNaN(minori) && minori >= 0 && minori <= 15;
          $("dMinorsErr").hidden = validM;
          if (!validM) ok = false;

          if (transport === "Da") {
            $("dTransportFromErr").hidden = !!transportDeUnde;
            if (!transportDeUnde) ok = false;
          }
        }

        if (!ok) {
          var firstErr = dForm.querySelector(".err:not([hidden])");
          if (firstErr) firstErr.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }

        if (!sheetUrl) {
          detailsErr.textContent = "Formularul nu este conectat încă la Google Sheets.";
          detailsErr.hidden = false;
          return;
        }

        var payload = {
          nume: nume,
          confirmare: confirmare,
          mature: confirmare === "Da" ? mature : 0,
          minori: confirmare === "Da" ? minori : 0,
          joc: joc,
          carte: carte,
          transport: transport,
          transportDeUnde: transportDeUnde,
          at: new Date().toISOString(),
        };

        submitBtn.disabled = true;
        submitLabel.textContent = "Se trimite…";

        fetch(sheetUrl, {
          method: "POST",
          cache: "no-store",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        })
          .then(function (r) {
            if (!r.ok) throw new Error("HTTP " + r.status);
            return r.json();
          })
          .then(function (data) {
            if (!data || data.ok === false) throw new Error((data && data.error) || "Eroare la salvare");
            chosenGames = Array.isArray(data.games) ? mergeUnique(data.games) : [];
            chosenBooks = Array.isArray(data.books) ? mergeUnique(data.books) : [];
            finishSubmit(payload);
          })
          .catch(function () {
            detailsErr.textContent = "Nu am putut salva răspunsul acum. Verifică conexiunea la internet și încearcă din nou.";
            detailsErr.hidden = false;
          })
          .finally(function () {
            submitBtn.disabled = false;
            submitLabel.textContent = "Trimite răspunsul";
          });
      });

      detailsAgain.addEventListener("click", function () {
        dForm.reset();
        setStepperVal("dAdults", 1);
        setStepperVal("dMinors", 0);
        syncAllMirrors();
        syncVisibility();
        dGameDup.hidden = true;
        dBookDup.hidden = true;
        detailsErr.hidden = true;
        detailsDone.hidden = true;
        dForm.hidden = false;
        dName.focus();
      });

      syncVisibility();
      loadLists();
    })();
  })();
})();
