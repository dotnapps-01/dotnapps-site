/* Dotnapps website: forms, the services search and the live settings from the admin. */
(function () {

    /* lead capture: post to /api/lead (saved in the admin, forwarded to the CRM). If that is not available, fall back to opening an email. */
    /* the questions people answer by picking: the admin and the CRM have no field for them, so they go under the message, one line each */
    function picked(form) {
      return [].map.call(form.querySelectorAll("fieldset[data-ask]"), function (f) {
        var v = [].map.call(f.querySelectorAll("input:checked"), function (i) { return i.value; });
        return v.length ? f.getAttribute("data-ask") + ": " + v.join(", ") : "";
      }).filter(Boolean);
    }
    function sendLead(form, source, d) {
      var hp = form.querySelector('input[name="website"]');
      var p = {
        source: source, page: location.pathname,
        name: d.get("name") || "", email: d.get("email") || "",
        message: [d.get("message") || d.get("detail") || d.get("note") || (d.get("role") ? "Application for " + d.get("role") : "")].concat(picked(form).join("\n")).filter(Boolean).join("\n\n"),
        company: d.get("company") || "", role: d.get("role") || "", link: d.get("link") || "", phone: d.get("phone") || "",
        website: hp ? hp.value : ""
      };
      return fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(p) })
        .then(function (r) {
          /* tell Analytics a form was sent (only if the visitor accepted it): which form, nothing personal */
          if (r.ok && window.__dnGa && typeof window.gtag === "function") { try { window.gtag("event", "generate_lead", { form: source }); } catch (e) {} }
          return r.ok;
        }).catch(function () { return false; });
    }
    function addHoneypot(form) {
      var i = document.createElement("input");
      i.type = "text"; i.name = "website"; i.tabIndex = -1; i.autocomplete = "off"; i.setAttribute("aria-hidden", "true");
      i.style.cssText = "position:absolute;left:-9999px;width:1px;height:1px;opacity:0";
      form.appendChild(i);
    }
    var DN_MAIL = function () { return window.__DN_EMAIL || "hello@dotnapps.com"; };

    /* brief form */
    var bf = document.getElementById("brief-form");
    if (bf) {
      addHoneypot(bf);
      bf.addEventListener("submit", function (e) {
        e.preventDefault();
        var d = new FormData(bf), done = document.getElementById("brief-done"), keep = done ? done.innerHTML : "";
        sendLead(bf, "brief", d).then(function (ok) {
          if (ok) {
            if (done) { done.textContent = ((window.__DN_FORMS || {}).brief || {}).done || "Thanks \u2014 we\u2019ve got your brief and will reply by email soon."; done.hidden = false; }
            bf.reset();
            return;
          }
          var body = "Name: " + (d.get("name") || "") + "\nEmail: " + (d.get("email") || "") + (d.get("phone") ? "\nPhone: " + d.get("phone") : "") + "\n\nWhat they're building:\n" + (d.get("detail") || "");
          var href = "mailto:" + DN_MAIL() + "?subject=" + encodeURIComponent("Project brief \u2014 " + (d.get("name") || "new")) + "&body=" + encodeURIComponent(body);
          if (done) { done.innerHTML = keep; done.hidden = false; }
          window.location.href = href;
        });
      });
    }

    /* dedicated form modals (careers / Orkha / general contact) */
    var fm = document.getElementById("formModal");
    if (fm && typeof fm.showModal === "function") {
      var FORMS = {
        project:    { title: "Start a project",    sub: "Tell us what you’re building — we reply by email.",     to: "hello@dotnapps.com",   subj: function (d) { return "Project — " + (d.get("name") || "new enquiry"); } },
        contact:    { title: "Say hello",          sub: "A short note — we read every one.",                     to: "hello@dotnapps.com",   subj: function () { return "Hello from dotnapps.com"; } },
        careers:    { title: "Join the team",       sub: "Senior engineers and product designers who like shipping.",  to: "careers@dotnapps.com", subj: function (d) { return "Application — " + (d.get("role") || "role"); } },
        businessos: { title: "Orkha access",  sub: "Tell us what you'd run on it.",                              to: "hello@dotnapps.com",   subj: function () { return "Orkha — access request"; } }
      };
      var mTitle = fm.querySelector("[data-modal-title]");
      var mSub = fm.querySelector("[data-modal-sub]");
      var mPanels = fm.querySelectorAll(".mform");
      var mTrigger = null;

      var openModal = function (key, trigger) {
        var cfg = FORMS[key];
        if (!cfg) return;
        mTrigger = trigger || null;
        mTitle.textContent = cfg.title;
        mSub.textContent = cfg.sub;
        var ov = (window.__DN_FORMS || {})[key];                       /* heading and intro edited in the admin */
        if (ov) { if (ov.title) mTitle.textContent = ov.title; if (ov.sub) mSub.textContent = ov.sub; }
        mPanels.forEach(function (p) {
          var on = p.getAttribute("data-form") === key;
          p.hidden = !on;
          if (on) { p.querySelector(".mform-done").hidden = true; p.dispatchEvent(new Event("input", { bubbles: true })); p.reset(); }
        });
        fm.showModal();
        var first = fm.querySelector(".mform:not([hidden]) input, .mform:not([hidden]) textarea");
        if (first) setTimeout(function () { first.focus(); }, 40);
      };

      document.querySelectorAll("[data-modal]").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          openModal(btn.getAttribute("data-modal"), btn);
          var pf = btn.getAttribute("data-prefill");
          var pform = fm.querySelector(".mform:not([hidden])");
          if (pform) pform.dataset.src = pf ? "enquiry" : "";          /* opened from a service card: the admin files it as a service enquiry */
          var eo = (window.__DN_FORMS || {}).enquiry;
          if (pf && eo) { if (eo.title) mTitle.textContent = eo.title; if (eo.sub) mSub.textContent = eo.sub; }
          if (pf) {
            var ta = fm.querySelector(".mform:not([hidden]) textarea");
            if (ta) { ta.value = pf + "\n\n"; try { ta.setSelectionRange(ta.value.length, ta.value.length); } catch (er) {} setTimeout(function () { ta.dispatchEvent(new Event("input", { bubbles: true })); }); }
          }
        });
      });
      fm.querySelectorAll("[data-modal-close]").forEach(function (b) {
        b.addEventListener("click", function () { fm.close(); });
      });
      fm.addEventListener("click", function (e) { if (e.target === fm) fm.close(); });
      fm.addEventListener("close", function () { if (mTrigger) { try { mTrigger.focus(); } catch (e) {} } });

      /* the Contact and Careers pages have their form on the page itself */
      document.querySelectorAll(".mform").forEach(function (form) {
        addHoneypot(form);
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          var key = form.getAttribute("data-form"), cfg = FORMS[key];
          var d = new FormData(form), doneEl = form.querySelector(".mform-done"), keep = doneEl.innerHTML;
          var src = key === "contact" && form.dataset.src === "enquiry" ? "enquiry" : key;
          var send = form.querySelector("[type=submit]"); send.disabled = true;      /* one tap, one message */
          sendLead(form, src, d).then(function (ok) {
            send.disabled = false;
            var FF = window.__DN_FORMS || {};
            if (ok) { doneEl.textContent = (FF[src] && FF[src].done) || (src === "enquiry" && FF.contact && FF.contact.done) || "Thanks \u2014 we\u2019ve got it and will reply by email soon."; doneEl.hidden = false; doneEl.scrollIntoView({ block: "nearest" }); form.dispatchEvent(new Event("dn:sent")); form.reset(); return; }
            var lines = [];
            d.forEach(function (v, k) { if (v && k !== "website" && !form.querySelector('fieldset[data-ask][data-name="' + k + '"]')) lines.push(k.charAt(0).toUpperCase() + k.slice(1) + ": " + v); });
            lines = lines.concat(picked(form));
            var to = key === "careers" ? cfg.to : DN_MAIL();
            var href = "mailto:" + to + "?subject=" + encodeURIComponent(cfg.subj(d)) + "&body=" + encodeURIComponent(lines.join("\n"));
            doneEl.innerHTML = keep; doneEl.hidden = false; doneEl.scrollIntoView({ block: "nearest" });
            window.location.href = href;
          });
        });
      });
    }

    /* services: type what you need, see only the services that match */
    var find = document.getElementById("find");
    if (find) {
      var items = [].slice.call(document.querySelectorAll(".rows > li")), groups = [].slice.call(document.querySelectorAll(".svc-group")), count = document.querySelector(".find-n"), none = document.querySelector(".find-none");
      var before = groups.map(function (g) { return g.open; }), searching = false;
      var words = items.map(function (li) { return li.textContent.toLowerCase(); });
      var run = function () {
        var q = find.value.trim().toLowerCase().split(/\s+/).filter(Boolean), n = 0;
        if (q.length && !searching) before = groups.map(function (g) { return g.open; });
        items.forEach(function (li, i) { var ok = q.every(function (w) { return words[i].indexOf(w) > -1; }); li.hidden = !ok; if (ok) n++; });
        groups.forEach(function (g, i) { var any = !!g.querySelector(".rows > li:not([hidden])"); g.hidden = !any; g.open = q.length ? any : before[i]; var ct = g.querySelector(".ct"); if (ct) ct.hidden = q.length > 0; });
        [].forEach.call(document.querySelectorAll(".dfy-sector"), function (h) { h.hidden = !h.nextElementSibling.querySelector("li:not([hidden])"); });
        [].forEach.call(document.querySelectorAll("[data-found]"), function (s) { s.hidden = !s.querySelector(".rows > li:not([hidden])"); });
        count.textContent = q.length ? (n === 1 ? "1 service matches" : n + " services match") : count.dataset.all;
        none.hidden = n > 0; searching = q.length > 0;
      };
      find.addEventListener("input", run);
      /* a link to a service clears the search, so its row is there to land on */
      window.addEventListener("hashchange", function () { if (find.value) { find.value = ""; run(); } });
    }
})();

/* live settings from /api/config — taglines, copy edits, links, banner. The page is complete without it; this only layers edits on top. */
window.dnConfig = (function () {
  var ctl = typeof AbortController !== "undefined" ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 3500);
  function txt(el, t) { if (el && typeof t === "string" && t) el.textContent = t; }
  function slugs(c) {
    var sv = c.services || {}, pr = c.products || {};
    Object.keys(sv).forEach(function (k) {
      var li = document.getElementById(k); if (!li || !li.querySelector(".svc-lead")) return;
      var s = sv[k]; txt(li.querySelector(".svc-lead"), s.lead);
      if (s.inc && s.inc.length) { var ul = li.querySelector(".svc-inc"); if (ul) { ul.innerHTML = ""; s.inc.forEach(function (x) { var l = document.createElement("li"); l.textContent = x; ul.appendChild(l); }); } }
      if (s.fit) { var f = li.querySelector(".svc-fit"); if (f) { var b = f.querySelector("b"); f.textContent = ""; if (b) f.appendChild(b); f.appendChild(document.createTextNode(s.fit)); } }
    });
    Object.keys(pr).forEach(function (k) { var card = document.getElementById(k); if (card && card.classList.contains("pc")) txt(card.querySelector("p"), pr[k].desc); });
  }
  /* the words on each form, as edited in the admin: button, field labels and hints, hidden optional fields; the modal heading, intro and thank-you are read from window.__DN_FORMS when a form opens or is sent */
  function setText(el, t) {
    if (!el || typeof t !== "string" || !t) return;
    for (var i = 0; i < el.childNodes.length; i++) { var n = el.childNodes[i]; if (n.nodeType === 3 && n.nodeValue.trim()) { n.nodeValue = t; return; } }
    el.insertBefore(document.createTextNode(t), el.firstChild);
  }
  function forms(c) {
    var F = c.forms; if (!F || typeof F !== "object") return;
    window.__DN_FORMS = F;
    Object.keys(F).forEach(function (k) {
      var cfg = F[k] || {}, list = k === "brief" ? [document.getElementById("brief-form")] : document.querySelectorAll('.mform[data-form="' + k + '"]');
      [].forEach.call(list, function (form) {
      if (!form) return;
      var sb = form.querySelector('button[type="submit"]');        /* buttons carry two text layers (.bt and .bt2) for the hover effect: change both */
      if (sb) { var layers = sb.querySelectorAll(".bt, .bt2"); if (layers.length) [].forEach.call(layers, function (x) { setText(x, cfg.button); }); else setText(sb, cfg.button); }
      var fl = cfg.fields || {};
      Object.keys(fl).forEach(function (n) {
        if (!/^[a-z]+$/.test(n)) return;
        var ctl = form.querySelector('[name="' + n + '"]'); if (!ctl) return;
        var lab = ctl.type === "radio" ? ctl.closest("fieldset").querySelector("legend span") : ctl.closest("label"), f = fl[n] || {};
        if (lab) setText(lab, f.label);
        if (f.placeholder && "placeholder" in ctl) ctl.placeholder = f.placeholder;
        if (f.show === false && lab) { lab.hidden = true; ctl.disabled = true; ctl.required = false; }
      });
      });
    });
  }
  /* the short privacy note under every form: its wording, or switched off, from the admin */
  function formNote(c) {
    var n = c.formNote; if (!n || typeof n !== "object") return;
    [].forEach.call(document.querySelectorAll(".form-note"), function (p) { if (n.on === false) p.hidden = true; else if (n.text) p.textContent = n.text; });
  }
  /* Google Analytics. Only when the admin has set a Measurement ID, and only after the visitor accepts: until then nothing is sent to Google and no
     Analytics cookie is set. The choice is remembered for a year; a "Cookie settings" link in the footer reopens it. A browser that sends the
     Global Privacy Control signal is treated as having declined. */
  var CONSENT_KEY = "dn-consent";
  function consentState() {
    try { var v = JSON.parse(localStorage.getItem(CONSENT_KEY) || "null"); if (v && (v.a === "granted" || v.a === "denied") && Date.now() - (v.t || 0) < 365 * 864e5) return v.a; } catch (e) {}
    return "";
  }
  function rememberConsent(a) { try { localStorage.setItem(CONSENT_KEY, JSON.stringify({ a: a, t: Date.now() })); } catch (e) {} }
  function clearGaCookies() {
    var parts = location.hostname.split("."), doms = ["", "; domain=" + location.hostname, "; domain=." + location.hostname];
    for (var i = 1; i < parts.length - 1; i++) doms.push("; domain=." + parts.slice(i).join("."));
    document.cookie.split(";").forEach(function (c) {
      var n = c.split("=")[0].trim();
      if (/^_ga($|_)/.test(n)) doms.forEach(function (d) { document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d; });
    });
  }
  function loadGa(id) {
    window["ga-disable-" + id] = false;
    if (window.__dnGa) return;
    window.__dnGa = id; window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date()); window.gtag("config", id);
    var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id); document.head.appendChild(s);
  }
  function showConsent(id) {
    var old = document.querySelector(".dn-consent"); if (old) old.remove();
    var FULL = "We use Google Analytics to count visits and see which pages help. It sets cookies. The site works the same if you decline.";
    var box = document.createElement("div"); box.className = "dn-consent"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Cookies. " + FULL); box.title = FULL;
    var q = document.createElement("span"); q.className = "dn-consent-q"; q.innerHTML = '<span class="dn-consent-a">Analytics </span>cookies?';
    var row = document.createElement("div"); row.className = "dn-consent-btns";
    [["denied", "No thanks"], ["granted", "OK"]].forEach(function (b) {
      var btn = document.createElement("button"); btn.type = "button"; btn.textContent = b[1];
      btn.setAttribute("aria-label", b[0] === "granted" ? "Accept analytics cookies" : "Decline analytics cookies");
      btn.addEventListener("click", function () {
        rememberConsent(b[0]); document.documentElement.classList.remove("dn-consent-on");
        if (b[0] === "granted") loadGa(id); else { window["ga-disable-" + id] = true; clearGaCookies(); }
        box.classList.remove("in"); box.classList.add("out"); setTimeout(function () { box.remove(); }, 360);
      });
      row.appendChild(btn);
    });
    box.appendChild(q); box.appendChild(row); document.body.appendChild(box);
    document.documentElement.classList.add("dn-consent-on");
    setTimeout(function () { void box.offsetWidth; box.classList.add("in"); }, document.readyState === "complete" ? 60 : 900);
  }
  function analytics(a) {
    if (!a || a.on === false || !/^G-[A-Z0-9]{4,14}$/.test(a.id || "")) return;
    if (/[?&]cookies=ask\b/.test(location.search)) { try { localStorage.removeItem(CONSENT_KEY); } catch (e) {} showConsent(a.id); }   /* dotnapps.com/?cookies=ask shows the choice again */
    var st = consentState();
    if (st === "granted") loadGa(a.id);
    else if (!st) { if (navigator.globalPrivacyControl === true) rememberConsent("denied"); else showConsent(a.id); }
    var nav = document.querySelector(".foot-links");
    if (nav && !nav.querySelector(".cookie-settings")) {
      var l = document.createElement("a"); l.href = "#"; l.className = "cookie-settings"; l.textContent = "Cookie settings";
      l.addEventListener("click", function (e) { e.preventDefault(); showConsent(a.id); });
      nav.appendChild(l);
    }
  }
  function apply(c) {
    var s = c.settings || {};
    forms(c); formNote(c); analytics(c.analytics);
    if (s.email) { window.__DN_EMAIL = s.email; document.querySelectorAll(".menu-mail").forEach(function (m) { m.textContent = s.email; }); }
    var soc = s.social || {}, map = { instagram: "Instagram", linkedin: "LinkedIn", whatsapp: "WhatsApp", pinterest: "Pinterest" };
    Object.keys(map).forEach(function (k) { if (soc[k]) document.querySelectorAll('.foot-social a[aria-label$="' + map[k] + '"]').forEach(function (a) { a.href = soc[k]; }); });
    var b = s.banner;
    if (b && b.on && b.text) {
      var seen = ""; try { seen = sessionStorage.getItem("dn-banner") || ""; } catch (e) {}
      if (seen !== b.text) {
        var bar = document.createElement("div"); bar.className = "dn-banner"; bar.setAttribute("role", "status");
        var span = document.createElement("span"); span.textContent = b.text;
        if (b.link) { var a = document.createElement("a"); a.href = b.link; a.appendChild(span); bar.appendChild(a); } else bar.appendChild(span);
        var x = document.createElement("button"); x.type = "button"; x.setAttribute("aria-label", "Dismiss"); x.textContent = "×";
        x.onclick = function () { bar.remove(); try { sessionStorage.setItem("dn-banner", b.text); } catch (e) {} };
        bar.appendChild(x); document.body.appendChild(bar);
      }
    }
    slugs(c);
  }
  return fetch("/api/config", { headers: { Accept: "application/json" }, signal: ctl ? ctl.signal : undefined })
    .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    .then(function (c) { clearTimeout(to); if (c && typeof c === "object" && !Array.isArray(c) && Object.keys(c).length) { try { window.dispatchEvent(new CustomEvent("dn:config", { detail: c })); apply(c); } catch (e) { if (window.console) console.warn("dnConfig apply failed:", e && e.message); } return c; } return null; });
})();

/* services page: open the collapsed practice that a link or the address points at */
(function () {
  if (!document.querySelector("details.svc-group")) return;
  function openFor() {
    var h = ""; try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
    var el = h && document.getElementById(h), g = el && el.closest("details.svc-group");
    if (g && !g.open) { g.open = true; setTimeout(function () { el.scrollIntoView(); }, 30); }
  }
  openFor(); window.addEventListener("hashchange", openFor);
})();

/* visit counter: one anonymous "this page was opened" signal to /api/hit. No cookie, nothing stored on the visitor's device,
   skipped for Do Not Track and Global Privacy Control. The totals show in the admin's Analytics tab. */
(function () {
  try {
    if (navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;
    var ref = ""; try { var u = new URL(document.referrer); if (u.host !== location.host) ref = u.host; } catch (e) {}
    var utm = ""; try { utm = new URLSearchParams(location.search).get("utm_source") || ""; } catch (e) {}
    var body = JSON.stringify({ p: location.pathname, r: ref, u: utm, w: window.innerWidth });
    var send = function () {
      if (navigator.sendBeacon) { try { if (navigator.sendBeacon("/api/hit", new Blob([body], { type: "application/json" }))) return; } catch (e) {} }
      fetch("/api/hit", { method: "POST", headers: { "Content-Type": "application/json" }, body: body, keepalive: true }).catch(function () {});
    };
    if (document.readyState === "complete") send(); else window.addEventListener("load", send, { once: true });
  } catch (e) {}
})();

