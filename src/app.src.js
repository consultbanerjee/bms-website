/* Bharatiya Mazdoor Sangh – site script (no dependencies) */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  var I18N = {
    en: { media: "Media", home: "Home", about: "About", whos: "Who's Who", kk: "Karya Karini", fed: "Federations", press: "Press", blog: "Blog", videos: "Videos", gallery: "Gallery", dl: "Downloads", contact: "Contact", library: "Library", mail: "Mail", eoffice: "eOffice",
      heroEyebrow: "India's largest trade union", heroH: "Industrialise the Nation. Labourise the Industry. Nationalise the Labour.", heroP: "Bharatiya Mazdoor Sangh, the organised voice of Indian workers since 1955, with federations in every major industry and affiliated unions across the country.",
      ctaA: "Latest Press Notifications", ctaB: "Know Our Leadership", latest: "Latest Press Notifications", all: "View all →", whosH: "Who's Who — National Office Bearers", kkH: "National Karya Karini", fedH: "Federations", galH: "From Our Gallery", minH: "With Union Ministers", contactH: "Contact Us", aboutH: "About BMS", blogH: "From the Blog", vidH: "Videos & Reels", quickH: "Quick Links", dirH: "Directories", connH: "Connect with BMS", newsH: "News & Spotlight", search: "Search BMS…" },
    hi: { media: "मीडिया", home: "मुख्य पृष्ठ", about: "परिचय", whos: "हू'ज़ हू", kk: "राष्ट्रीय कार्यकारिणी", fed: "महासंघ", press: "प्रेस", blog: "ब्लॉग", videos: "वीडियो", gallery: "गैलरी", dl: "डाउनलोड", contact: "संपर्क", library: "पुस्तकालय", mail: "मेल", eoffice: "ई-ऑफिस",
      heroEyebrow: "भारत का सबसे बड़ा श्रमिक संगठन", heroH: "राष्ट्र का औद्योगीकरण। उद्योगों का श्रमिकीकरण। श्रमिकों का राष्ट्रीयकरण।", heroP: "भारतीय मज़दूर संघ — 1955 से भारतीय श्रमिकों की संगठित आवाज़; प्रत्येक प्रमुख उद्योग में महासंघ और देशभर में सम्बद्ध यूनियनें।",
      ctaA: "ताज़ा प्रेस विज्ञप्तियाँ", ctaB: "हमारा नेतृत्व", latest: "ताज़ा प्रेस विज्ञप्तियाँ", all: "सभी देखें →", whosH: "हू'ज़ हू — राष्ट्रीय पदाधिकारी", kkH: "राष्ट्रीय कार्यकारिणी", fedH: "महासंघ", galH: "हमारी गैलरी", minH: "केंद्रीय मंत्रियों के साथ", contactH: "संपर्क करें", aboutH: "भारतीय मज़दूर संघ के बारे में", blogH: "ब्लॉग से", vidH: "वीडियो एवं रील्स", quickH: "त्वरित लिंक", dirH: "निर्देशिकाएँ", connH: "हमसे जुड़ें", newsH: "समाचार एवं विशेष", search: "खोजें…" }
  };
  var LANGS = [["en","English"],["hi","हिन्दी"],["bn","বাংলা"],["mr","मराठी"],["gu","ગુજરાતી"],["ta","தமிழ்"],["te","తెలుగు"],["kn","ಕನ್ನಡ"],["ml","മലയാളം"],["or","ଓଡ଼ିଆ"],["pa","ਪੰਜਾਬੀ"],["as","অসমীয়া"],["ur","اردو"],["ne","नेपाली"], ["sd","سنڌي"], ["sa","संस्कृतम्"], ["kok","कोंकणी"], ["doi","डोगरी"], ["mai","मैथिली"], ["mni-Mtei","ꯃꯤꯇꯩꯂꯣꯟ"], ["sat","ᱥᱟᱱᱛᱟᱲᱤ"], ["ar","العربية"], ["zh-CN","简体中文"], ["zh-TW","繁體中文"], ["es","Español"], ["fr","Français"], ["de","Deutsch"], ["pt","Português"], ["ru","Русский"], ["ja","日本語"], ["ko","한국어"], ["id","Bahasa Indonesia"], ["ms","Bahasa Melayu"], ["th","ไทย"], ["vi","Tiếng Việt"], ["tr","Türkçe"], ["fa","فارسی"], ["he","עברית"], ["it","Italiano"], ["nl","Nederlands"], ["pl","Polski"], ["uk","Українська"], ["ro","Română"], ["el","Ελληνικά"], ["cs","Čeština"], ["sv","Svenska"], ["da","Dansk"], ["fi","Suomi"], ["no","Norsk"], ["hu","Magyar"], ["bg","Български"], ["sr","Српски"], ["hr","Hrvatski"], ["sk","Slovenčina"], ["sl","Slovenščina"], ["lt","Lietuvių"], ["lv","Latviešu"], ["et","Eesti"], ["sq","Shqip"], ["mk","Македонски"], ["be","Беларуская"], ["ka","ქართული"], ["hy","Հայերեն"], ["az","Azərbaycan"], ["kk","Қазақ"], ["uz","Oʻzbek"], ["ky","Кыргызча"], ["tg","Тоҷикӣ"], ["tk","Türkmen"], ["mn","Монгол"], ["ps","پښتو"], ["ku","Kurdî"], ["si","සිංහල"], ["my","မြန်မာ"], ["km","ខ្មែរ"], ["lo","ລາວ"], ["tl","Filipino"], ["jw","Basa Jawa"], ["su","Basa Sunda"], ["ceb","Cebuano"], ["sw","Kiswahili"], ["am","አማርኛ"], ["ha","Hausa"], ["yo","Yorùbá"], ["ig","Igbo"], ["zu","isiZulu"], ["xh","isiXhosa"], ["af","Afrikaans"], ["so","Soomaali"], ["mg","Malagasy"], ["rw","Kinyarwanda"], ["sn","chiShona"], ["st","Sesotho"], ["ny","Chichewa"], ["ln","Lingála"], ["om","Oromoo"], ["ti","ትግርኛ"], ["ca","Català"], ["eu","Euskara"], ["gl","Galego"], ["cy","Cymraeg"], ["ga","Gaeilge"], ["gd","Gàidhlig"], ["is","Íslenska"], ["mt","Malti"], ["lb","Lëtzebuergesch"], ["fy","Frysk"], ["eo","Esperanto"], ["la","Latina"], ["ht","Kreyòl ayisyen"], ["haw","ʻŌlelo Hawaiʻi"], ["mi","Māori"], ["sm","Gagana Samoa"], ["yi","ייִדיש"], ["ug","ئۇيغۇرچە"], ["bho","भोजपुरी"], ["gom","कोंकणी"], ["ckb","کوردیی ناوەندی"], ["dv","ދިވެހި"], ["qu","Runasimi"], ["gn","Avañe'ẽ"]];
  var cur = "en"; try { cur = localStorage.getItem("bms-lang") || "en"; } catch (e) {}
  var curLang = cur;
  var lang = cur === "hi" ? "hi" : "en"; // built-in UI strings exist for en/hi; everything else uses Google Translate
  function cookieDomains() { var h = location.hostname, parts = h.split("."), out = ["", h, "." + h]; if (parts.length > 2) { var root = parts.slice(-2).join("."); out.push(root, "." + root); } else { out.push("." + h, "www." + h); } return out; }
  function writeCk(v, exp) { cookieDomains().forEach(function (d) { document.cookie = "googtrans=" + v + "; path=/" + (d ? "; domain=" + d : "") + (exp ? "; expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0" : ""); }); }
  function clearTranslate() { writeCk("/en/en", true); writeCk("/auto/en", true); writeCk("", true); }
  function setTranslate(code) { writeCk("/en/" + code, false); }
  function hasTranslateCookie() { return /(?:^|;\s*)googtrans=/.test(document.cookie); }
  function applyTranslate() {
    if (cur === "en") {
      // English is the default: wipe every trace of an old translation; reload once if a stale cookie was found
      var stale = hasTranslateCookie(); clearTranslate();
      var b = document.body; if (b) { b.style.top = ""; b.classList.remove("translated-ltr", "translated-rtl"); }
      document.documentElement.classList.remove("translated-ltr", "translated-rtl"); document.documentElement.lang = "en";
      if (stale && !hasTranslateCookie() && !sessionStorage.getItem("bms-rl")) { try { sessionStorage.setItem("bms-rl", "1"); } catch (e) {} location.reload(); }
      else { try { sessionStorage.removeItem("bms-rl"); } catch (e) {} }
      return;
    }
    setTranslate(cur);
    if (!$("#gt")) { var g = document.createElement("div"); g.id = "gt"; g.className = "notranslate"; g.style.display = "none"; document.body.appendChild(g); }
    window.gtInit = function () { new google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false, includedLanguages: LANGS.map(function (l) { return l[0]; }).filter(function (c) { return c !== "en"; }).join(",") }, "gt"); };
    var s = document.createElement("script"); s.src = "https://translate.google.com/translate_a/element.js?cb=gtInit"; s.async = true; document.head.appendChild(s);
  }
  function chooseLang(code) {
    try { localStorage.setItem("bms-lang", code); sessionStorage.removeItem("bms-rl"); } catch (e) {}
    if (code === "en") clearTranslate(); else setTranslate(code);
    setTimeout(function () { location.reload(); }, 60);
  }
  /* accessibility prefs */
  var fs = 100, hc = false; try { fs = +localStorage.getItem("bms-fs") || 100; hc = localStorage.getItem("bms-hc") === "1"; } catch (e) {}
  function applyA11y() { document.documentElement.style.fontSize = fs + "%"; document.body.classList.toggle("hc", hc); try { localStorage.setItem("bms-fs", fs); localStorage.setItem("bms-hc", hc ? "1" : "0"); } catch (e) {} }
  var t = function (k) { return (I18N[lang] || I18N.en)[k] || I18N.en[k] || k; };

  var data = {};
  function load(names) {
    return Promise.all(names.map(function (n) {
      return fetch("data/" + n + ".json", { cache: "no-cache" }).then(function (r) { return r.json(); }).then(function (j) { data[n] = j; }).catch(function () { data[n] = {}; });
    }));
  }

  function initials(name) {
    var w = name.replace(/^(Shri|Smt\.?|Miss|Dr\.?)\s+/i, "").split(/\s+/).filter(Boolean);
    return ((w[0] || "")[0] || "") + ((w.length > 1 ? w[w.length - 1][0] : "") || "");
  }
  function fmtDate(d, approx) {
    var dt = new Date(d + "T00:00:00"); if (isNaN(dt)) return "";
    var o = approx ? { month: "short", year: "numeric" } : { day: "numeric", month: "short", year: "numeric" };
    return dt.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", o);
  }
  function logo() {
    return '<span class="plate"><img class="logo" src="assets/brand/bms-logo.webp" width="220" height="55" alt="Bharatiya Mazdoor Sangh" onerror="this.outerHTML=\'<b>भारतीय मजदूर संघ</b>\'"></span>';
  }

  /* ---------- shell ---------- */
  var NAV = [["index.html", "home"], ["whos-who.html", "whos", [["whos-who.html", "whos"], ["karya-karini.html", "kk"], ["federations.html", "fed"]]], ["press.html", "press"], ["blog.html", "blog"], ["videos.html", "media", [["videos.html", "videos"], ["gallery.html", "gallery"], ["downloads.html", "dl"]]], ["index.html#contact", "contact"]];
  function shell() {
    var cur = (location.pathname.split("/").pop() || "index.html");
    var site = data.site || {};
    var XL = (site.logins || {}), XM = { "@library": "digital", "@mail": "email", "@eoffice": "eoffice" };
    var nav = NAV.map(function (n) {
      if (XM[n[0]]) { var xu = (XL[XM[n[0]]] || {}).url; return xu ? '<li><a href="' + esc(xu) + '" target="_blank" rel="noopener">' + t(n[1]) + "</a></li>" : ""; }
      var kids = n[2], on = n[0] === cur || (kids && kids.some(function (k) { return k[0] === cur; })) ? ' aria-current="page"' : "";
      if (!kids) return '<li><a href="' + n[0] + '"' + on + ">" + t(n[1]) + "</a></li>";
      return '<li class="dd"><a href="' + n[0] + '"' + on + ' aria-haspopup="true">' + t(n[1]) + ' <i class="cv" aria-hidden="true">▾</i></a><ul class="sub">' + kids.map(function (k) { return '<li><a href="' + k[0] + '"' + (k[0] === cur ? ' aria-current="page"' : "") + ">" + t(k[1]) + "</a></li>"; }).join("") + "</ul></li>";
    }).join("");
    var dn = null; try { dn = new Intl.DisplayNames(["en"], { type: "language" }); } catch (e) {}
    function langLabel(l) { var en = ""; try { en = dn ? dn.of(l[0]) : ""; } catch (e) {} return l[1] + (en && en !== l[1] && en !== l[0] ? " \u2014 " + en : ""); }
    var LL = LANGS.map(function (l) { return { c: l[0], t: langLabel(l) }; });
    var curLabel = (LL.filter(function (x) { return x.c === curLang; })[0] || LL[0]).t;
    var langOpts = LL.map(function (x) { return '<option value="' + esc(x.t) + '"></option>'; }).join("");
    $("#hdr").innerHTML =
      '<div class="topbar"><div class="wrap"><a href="#main" class="skiplink">Skip to main content</a><span class="l"></span><span class="r">' +
      '<span class="a11y" role="group" aria-label="Accessibility tools"><button id="fm" aria-label="Decrease text size">A−</button><button id="fz" aria-label="Reset text size">A</button><button id="fp" aria-label="Increase text size">A+</button><button id="hc" aria-label="High contrast" aria-pressed="false">◐</button></span>' +
      '<label class="langsel notranslate" translate="no"><span class="vh">Language</span><input id="langSel" type="search" list="langList" autocomplete="off" spellcheck="false" aria-label="Type to search language" placeholder="Search language" value="' + esc(curLabel) + '"><datalist id="langList">' + langOpts + "</datalist></label>" +
      '<span class="soc"><a class="fb" href="' + esc(site.facebook) + '" rel="noopener" target="_blank" aria-label="BMS on Facebook" title="Facebook">' + FBI + '</a><a class="yt" href="' + esc(site.youtube) + '" rel="noopener" target="_blank" aria-label="BMS on YouTube" title="YouTube">' + YTI + '</a><a class="xx" href="' + esc(site.twitter) + '" rel="noopener" target="_blank" aria-label="BMS on X (Twitter)" title="X (Twitter)"><svg class="soi" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a><a class="ap" href="' + esc(site.app) + '" rel="noopener" target="_blank" aria-label="BMS Android app" title="BMS App"><svg class="soi" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M3.6 2.2c-.3.3-.5.8-.5 1.4v16.8c0 .6.2 1.1.5 1.4l9.4-9.8zM14 11.9l2.6-2.7L5.2 2.6c-.4-.2-.8-.3-1.1-.1zM14 12.1l-9.9 9.4c.3.1.7.1 1.1-.1l11.4-6.6zM20.2 10.8l-2.6-1.5-2.8 2.7 2.8 2.7 2.600-1.500c.9-.5.9-1.900 0-2.400z"/></svg></a></span>' + '<a class="hide-sm" href="tel:' + esc((site.phone || "").replace(/[^0-9+]/g, "")) + '">☎ ' + esc(site.phone) + '</a><a class="hide-sm" href="https://wa.me/91' + esc(site.whatsapp) + '" rel="noopener" aria-label="Chat on WhatsApp">' + WA + 'WhatsApp</a><span class="lgn"><button id="lgnB" aria-haspopup="true" aria-expanded="false">🔒 Login ▾</button><div class="lgm" id="lgnM" hidden>' + loginLinks("lgi") + '</div></span></span></div></div>' +
      '<header class="site"><div class="wrap"><a class="brand notranslate" translate="no" href="index.html">' + logo() + '<em class="bslog">राष्ट्रहित <u>•</u> उद्योगहित <u>•</u> मजदूरहित</em></a>' +
      '<button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button><nav class="main" id="nav" aria-label="Primary"><ul>' + nav + "</ul></nav></div></header>" +
      '<div class="searchstrip"><div class="wrap"><form id="sf" role="search" autocomplete="off"><input id="sq" type="search" placeholder="' + t("search") + '" aria-label="Search the site"><button class="btn sm" type="submit">Search</button><div id="sr" class="sres" hidden></div></form>' +
      '<div class="trend"><b>Trending:</b> <a href="press.html">Press notifications</a><a href="whos-who.html">Who\'s Who</a><a href="federations.html">Federations</a><a href="https://www.bms.org.in/labour-codes/" rel="noopener">Labour Codes</a><a href="gallery.html">Gallery</a></div></div></div>';
    (function () {
      var inp = $("#langSel");
      function pick() { var v = inp.value.trim().toLowerCase(); if (!v) return false; var m = LL.filter(function (x) { return x.t.toLowerCase() === v; })[0] || LL.filter(function (x) { return x.t.toLowerCase().indexOf(v) === 0 || x.t.toLowerCase().split(/[ \u2014-]+/).indexOf(v) > -1 || x.c.toLowerCase() === v; })[0]; if (!m) return false; inp.value = m.t; if (m.c !== curLang) chooseLang(m.c); else inp.blur(); return true; }
      inp.addEventListener("focus", function () { inp.select(); });
      inp.addEventListener("change", pick);
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); pick(); } });
      inp.addEventListener("blur", function () { setTimeout(function () { if (!pick()) inp.value = curLabel; }, 150); });
    })();
    $("#fm").onclick = function () { fs = Math.max(85, fs - 10); applyA11y(); };
    $("#fp").onclick = function () { fs = Math.min(150, fs + 10); applyA11y(); };
    $("#fz").onclick = function () { fs = 100; applyA11y(); };
    $("#hc").onclick = function () { hc = !hc; this.setAttribute("aria-pressed", hc); applyA11y(); };
    applyA11y();
    $("#lgnB").onclick = function (e) { e.stopPropagation(); var m = $("#lgnM"); m.hidden = !m.hidden; this.setAttribute("aria-expanded", !m.hidden); };
    document.addEventListener("click", function () { var m = $("#lgnM"); if (m) m.hidden = true; });
    setupSearch();
    var d = new Date().getFullYear();
    $("#ftr").innerHTML =
      '<div class="motto"><span>Nationalise the Labour</span><span>·</span><span>Labourise the Industry</span><span>·</span><span>Industrialise the Nation</span></div>' +
      '<footer class="site"><div class="wrap"><div class="cols"><div class="fone"><h4>Bharatiya Mazdoor Sangh</h4><p><a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(site.address || "") + '" rel="noopener">' + esc(site.address) + "</a></p></div>" +
      '</div>' +
      '<div class="bot">© ' + d + " Bharatiya Mazdoor Sangh. All rights reserved.<br>Translation disclaimer: pages shown in languages other than English and Hindi are machine-translated by Google Translate and may be inaccurate; the English text is authoritative.</div></div></footer>" +
      '<div class="bar"><a href="index.html"><b>⌂</b>' + t("home") + '</a><a href="press.html"><b>📰</b>Press</a><a href="whos-who.html"><b>👥</b>Who\'s Who</a><a href="tel:' + esc((site.phone || "").replace(/[^0-9+]/g, "")) + '"><b>☎</b>Call</a></div>';
    $("#burger").onclick = function () { var o = $("#nav").classList.toggle("open"); this.classList.toggle("open", o); this.setAttribute("aria-expanded", o); };
    $$("#nav a").forEach(function (a) { a.addEventListener("click", function () { $("#nav").classList.remove("open"); $("#burger").classList.remove("open"); }); });
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
  }

  function loginLinks(cls) {
    var L = (data.site || {}).logins || {}, ic = { eoffice: "🏢", digital: "📚", email: "✉", admin: "🔐" };
    return ["eoffice", "digital", "email", "admin"].map(function (k) {
      var x = L[k]; if (!x) return "";
      return x.url ? '<a class="' + cls + '" href="' + esc(x.url) + '" rel="noopener"><i>' + ic[k] + "</i><span><b>" + esc(x.label) + "</b><small>" + esc(x.title) + "</small></span></a>"
        : '<span class="' + cls + ' off" aria-disabled="true"><i>' + ic[k] + "</i><span><b>" + esc(x.label) + "</b><small>" + esc(x.title) + " · Coming soon</small></span></span>";
    }).join("") + (cls === "lcard" ? '<a class="lcard" href="members.html"><i>👤</i><span><b>Member area</b><small>Important dates and members-only information</small></span></a>' : "");
  }
  var FBI = '<svg class="soi" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.52c-1.49 0-1.96.93-1.96 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07"/></svg>', YTI = '<svg class="soi" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8M9.6 15.6V8.4l6.2 3.6z"/></svg>';
  var WA = '<svg class="wai" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
  function mapHtml(s) {
    var q = encodeURIComponent("Dattopant Thengadi Bhawan, 27 Deendayal Upadhyay Marg, New Delhi 110002");
    return '<div class="map"><iframe title="Map: Dattopant Thengadi Bhawan, New Delhi" src="https://maps.google.com/maps?q=' + q + '&hl=en&z=16&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>' +
      '<p class="maplinks"><a class="btn sm" href="https://www.google.com/maps/search/?api=1&query=' + q + '" rel="noopener">Open in Google Maps</a> <a class="btn sm ghost" href="https://www.google.com/maps/dir/?api=1&destination=' + q + '" rel="noopener">Get directions</a></p>';
  }
  function setupSearch() {
    var idx = [];
    ((data.press || {}).items || []).forEach(function (p) { idx.push({ t: p.title, k: "Press", u: p.url }); });
    ((data.leaders || {}).people || []).forEach(function (p) { idx.push({ t: p.name + " — " + p.role, k: "Who's Who", u: "whos-who.html" }); });
    ((data.federations || {}).federations || []).forEach(function (f) { idx.push({ t: f.name, k: "Federation", u: "federation.html?id=" + f.no }); });
    pubd((data.blogs || {}).items).forEach(function (b) { idx.push({ t: b.title, k: "Blog", u: "blog.html#" + b.slug }); });
    ((data.videos || {}).items || []).forEach(function (v) { idx.push({ t: v.title, k: v.type === "reel" ? "Reel" : "Video", u: "videos.html" }); });
    [["Labour Notice Board — notices, circulars, gazette", "notices.html"], ["Downloads — brand kit & programme banner", "downloads.html"], ["Dattopant Thengadi Ji — weekly story", "story.html"], ["Who's Who", "whos-who.html"], ["National Karya Karini", "karya-karini.html"], ["Federations", "federations.html"], ["Press Notifications", "press.html"], ["Gallery", "gallery.html"], ["Contact", "index.html#contact"]].forEach(function (x) { idx.push({ t: x[0], k: "Page", u: x[1] }); });
    var box = $("#sr"), inp = $("#sq");
    function run() {
      var q = inp.value.trim().toLowerCase(); if (q.length < 2) { box.hidden = true; return; }
      var r = idx.filter(function (x) { return x.t.toLowerCase().indexOf(q) > -1; }).slice(0, 8);
      box.innerHTML = r.length ? r.map(function (x) { return '<a href="' + esc(x.u) + '"><small>' + esc(x.k) + "</small> " + esc(x.t) + "</a>"; }).join("") : "<p>No results</p>"; box.hidden = false;
    }
    inp.addEventListener("input", run);
    $("#sf").addEventListener("submit", function (e) { e.preventDefault(); run(); var a = box.querySelector("a"); if (a) location.href = a.getAttribute("href"); });
    document.addEventListener("click", function (e) { if (!e.target.closest("#sf")) box.hidden = true; });
  }

  /* tiny safe markdown */
  function md(src) {
    var s = esc(src || "").replace(/\r/g, "");
    var inl = function (t) { return t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>").replace(/!\[([^\]]*)\]\(((?:https?:|assets\/)[^)\s]+)\)/g, '<figure><img loading="lazy" decoding="async" src="$2" alt="$1"><figcaption>$1</figcaption></figure>').replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" rel="noopener">$1</a>'); };
    var out = [], list = null;
    s.split(/\n/).forEach(function (l) {
      var m;
      if ((m = l.match(/^(#{1,3})\s+(.*)$/))) { if (list) { out.push("</ul>"); list = null; } out.push("<h" + (m[1].length + 1) + ">" + inl(m[2]) + "</h" + (m[1].length + 1) + ">"); }
      else if ((m = l.match(/^[-*]\s+(.*)$/))) { if (!list) { out.push("<ul>"); list = 1; } out.push("<li>" + inl(m[1]) + "</li>"); }
      else if (!l.trim()) { if (list) { out.push("</ul>"); list = null; } }
      else { if (list) { out.push("</ul>"); list = null; } out.push("<p>" + inl(l) + "</p>"); }
    });
    if (list) out.push("</ul>"); return out.join("");
  }
  function pubd(items) {
    var n = new Date(Date.now() + 19800000), d = n.toISOString().slice(0, 10), tm = n.toISOString().slice(11, 16);
    return (items || []).filter(function (b) { return b.date < d || (b.date === d && tm >= (b.time || "00:00")); });
  }
  function blogCard(b) {
    return '<article class="card"><a class="im" href="blog.html#' + esc(b.slug) + '">' + ('<img loading="lazy" src="' + esc(b.cover || blogArt(b)) + '" alt="" onerror="this.onerror=null;this.src=\'assets/img/blog-general.svg\'">') + '</a><div class="bd"><time>' + fmtDate(b.date, false) + (b.category ? " · " + esc(b.category) : "") + '</time><h3><a href="blog.html#' + esc(b.slug) + '">' + esc(b.title) + "</a></h3><p>" + esc(b.summary || "") + '</p><span class="src">By ' + esc(b.author || "BMS") + "</span></div></article>";
  }
  function vidCard(v, i) {
    return '<button class="card vid' + (v.type === "reel" ? " reel" : "") + '" data-i="' + i + '" aria-label="Play ' + esc(v.title) + '"><span class="im">' + (v.thumb ? '<img loading="lazy" src="' + esc(v.thumb) + '" alt="" onerror="this.remove()">' : "") + '<b class="play">▶</b>' + (v.type === "reel" ? '<em class="rl">REEL</em>' : "") + '</span><span class="bd"><time>' + (v.date ? fmtDate(v.date, false) : (v.source === "facebook" ? "Facebook" : "YouTube")) + "</time><h3>" + esc(v.title) + "</h3></span></button>";
  }
  function embedUrl(v) {
    if (v.source === "youtube") return "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.ref) + "?autoplay=1&rel=0";
    return "https://www.facebook.com/plugins/video.php?href=" + encodeURIComponent(v.ref) + "&show_text=false&autoplay=true&width=" + (v.type === "reel" ? 360 : 800);
  }
  function wireVideos(root, items) {
    var m = $("#vm");
    root.addEventListener("click", function (e) { var b = e.target.closest(".vid"); if (!b) return; var v = items[+b.getAttribute("data-i")]; if (!v) return;
      $("#vmBox").className = "vbox" + (v.type === "reel" ? " reel" : ""); $("#vmFrame").innerHTML = '<iframe title="' + esc(v.title) + '" src="' + esc(embedUrl(v)) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>';
      $("#vmCap").innerHTML = esc(v.title) + (v.source === "facebook" ? ' · <a href="' + esc(v.ref) + '" rel="noopener">Open on Facebook</a>' : ' · <a href="https://www.youtube.com/watch?v=' + esc(v.ref) + '" rel="noopener">Open on YouTube</a>'); m.classList.add("on"); });
    function close() { m.classList.remove("on"); $("#vmFrame").innerHTML = ""; }
    $("#vmX").onclick = close; m.addEventListener("click", function (e) { if (e.target === m) close(); }); document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }
  function vmHtml() { return '<div class="lb" id="vm" role="dialog" aria-modal="true"><button id="vmX" aria-label="Close">×</button><div id="vmBox" class="vbox"><div id="vmFrame"></div></div><p id="vmCap"></p></div>'; }
  /* ---------- components ---------- */
  var sorted = function (a) { return (a || []).slice().sort(function (x, y) { return (y.date || "") > (x.date || "") ? 1 : -1; }); };
  function pressCard(p) {
    return '<article class="card"><a class="im" href="' + esc(p.url) + '" rel="noopener">' + (p.image ? '<img loading="lazy" decoding="async" src="' + esc(p.image) + '" alt="" onerror="this.remove()">' : "") + '</a><div class="bd"><time>' + fmtDate(p.date, p.approx) + "</time><h3><a href=\"" + esc(p.url) + '" rel="noopener">' + esc(p.title) + "</a></h3><p>" + esc(p.summary || "") + '</p><span class="src">Source: ' + esc(p.source || "BMS") + "</span></div></article>";
  }
  function personCard(p, big) {
    var av = p.photo ? '<img class="avatar" loading="lazy" src="' + esc(p.photo) + '" alt="' + esc(p.name) + '">' : '<div class="avatar" aria-hidden="true">' + esc(initials(p.name)) + "</div>";
    var ph = p.phone ? '<a href="tel:' + esc(p.phone.replace(/[^0-9+]/g, "")) + '">☎ ' + esc(p.phone) + "</a>" : "";
    var em = p.email ? '<a href="mailto:' + esc(p.email) + '">✉ ' + esc(p.email) + "</a>" : "";
    return '<article class="card person' + (big ? " pres" : "") + '">' + av + '<div class="role">' + esc(p.role) + "</div><h3>" + esc(p.name) + "</h3>" + (p.state ? '<div class="pst">' + esc(p.state) + "</div>" : "") + '<div class="c">' + ph + em + "</div></article>";
  }
  function kkTbl(head, rows) { return '<div class="tw"><table class="kt"><thead><tr>' + head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" + rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + esc(c || "—") + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>"; }
  function kkSections(k) {
    if (!k || !k.zonal) return "";
    var h = '<p class="kknote">' + esc((k.meta || {}).title || "") + " — adopted at the " + esc((k.meta || {}).adopted || "") + ".</p>";
    h += '<h2 class="grp">Zonal Organising Secretaries</h2>' + kkTbl(["Zone", "Name", "Headquarters"], k.zonal.map(function (x) { return [x.zone, x.name, x.place]; })) + '<p class="kknote">' + esc(k.notes.zonal) + "</p>";
    h += '<h2 class="grp">Sector In-charges</h2>' + kkTbl(["Sector", "Name", "Place"], k.sector.map(function (x) { return [x.sector, x.name, x.place]; }));
    h += '<h2 class="grp">State Organising Secretaries</h2>' + kkTbl(["State", "Name", "Place"], k.states.map(function (x) { return [x.state, x.name, x.place]; })) + '<p class="kknote">' + esc(k.notes.states) + "</p>";
    h += '<h2 class="grp">Udyog Prabhari &amp; Saha Udyog Prabhari</h2>' + kkTbl(["Sector", "Industry / area", "Udyog Prabhari", "Saha Udyog Prabhari"], k.udyog.map(function (x) { return [x.sector, x.area, x.prabhari ? x.prabhari.name : "(see note)", (x.saha || []).map(function (s) { return s.name + (s.label ? " (" + s.label + ")" : ""); }).join(", ")]; }));
    h += '<h2 class="grp">Department In-charges</h2>' + kkTbl(["Department", "Prabhari", "Saha Prabhari"], k.depts.map(function (x) { return [x.dept, x.prabhari, x.saha]; }));
    h += '<h2 class="grp">KKS — Mahila Members</h2>' + kkTbl(["Name", "State", "Representing"], k.mahila.map(function (x) { return [x.name, x.state, x.representing]; }));
    h += '<h2 class="grp">Kendriya Karya Samithi Members</h2>' + kkTbl(["Name", "Place", "State"], k.kks.map(function (x) { return [x.name, x.place, x.state]; }));
    h += '<h2 class="grp">Auditing Team</h2>' + kkTbl(["Name", "Place", "Area"], k.audit.map(function (x) { return [x.name, x.place, x.area]; }));
    h += '<h2 class="grp">Legal Cell</h2>' + kkTbl(["Name", "Place", "Role"], k.legal.map(function (x) { return [x.name, x.place, x.role]; }));
    return h;
  }

  /* ---------- pages ---------- */
  function thIndex(t) {
    var n = (t.stories || []).length || 1, cyc = Math.min(t.cycle_weeks || n, n);
    var ist = new Date(Date.now() + 19800000), e = Date.parse((t.epoch || "2026-01-05") + "T00:00:00Z");
    var days = Math.floor((Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate()) - e) / 864e5);
    var w = Math.floor(days / 7);
    return ((w % cyc) + cyc) % cyc;
  }
  function thLinks(s, max) { return '<ul class="thl">' + (s.links || []).slice(0, max || 9).map(function (l) { return '<li><a href="' + esc(l.url) + '" rel="noopener" target="_blank">' + esc(l.label) + " ↗</a></li>"; }).join("") + "</ul>"; }
  function thPhoto(t) { return '<div class="thph"><img src="' + esc(t.photo) + '" alt="' + esc(t.name) + '" onerror="this.parentNode.classList.add(\'nophoto\');this.remove()"><span class="thfb" aria-hidden="true"><img src="assets/brand/emblem-96.webp" alt=""></span></div>'; }
  function ntNew(x, d) { var a = Date.parse(x.added || x.date); return a && (d - a) < 8 * 864e5; }
  function ntCard(x, d, full) {
    var dt = x.approx ? new Date(x.date).toLocaleDateString("en-IN", { month: "short", year: "numeric" }) : fmtDate(x.date, true);
    return '<article class="nt' + (x.urgent ? " urg" : "") + '"><div class="ntm"><span class="chip j-' + esc(x.jurisdiction) + '">' + esc(x.jurisdiction) + "</span>" + (x.state ? '<span class="chip st">' + esc(x.state) + "</span>" : "") + '<span class="chip cat">' + esc(x.category) + "</span><time>" + esc(dt) + "</time>" + (ntNew(x, d) ? '<span class="newb">NEW</span>' : "") + (x.auto ? '<span class="autob" title="Detected automatically — verify with the official source">Auto</span>' : "") + "</div><h3>" + esc(x.title) + "</h3><p>" + esc(x.summary) + '</p><div class="nta"><a class="btn sm" href="' + esc(x.source) + '" target="_blank" rel="noopener">Open notice ↗</a>' + (x.pdf ? '<a class="btn sm ghost" href="' + esc(x.pdf) + '" target="_blank" rel="noopener">PDF ↗</a>' : "") + (full && x.official ? '<a class="lnk" href="' + esc(x.official) + '" target="_blank" rel="noopener">Official portal ↗</a>' : "") + "</div></article>";
  }
  function ntDeadlines(nt, d) {
    var up = (nt.deadlines || []).filter(function (x) { return Date.parse(x.end || x.date) + 864e5 > d; }).sort(function (a, b) { return a.date > b.date ? 1 : -1; }).slice(0, 6);
    return "<h3>Important dates</h3><ul>" + (up.map(function (x) { var s = Date.parse(x.date), n = Math.ceil((s - d) / 864e5), when = s <= d && Date.parse(x.end || x.date) + 864e5 > d ? "Ongoing" : n <= 0 ? "Today" : n === 1 ? "Tomorrow" : "in " + n + " days"; return "<li><b>" + esc(fmtDate(x.date, true)) + (x.end ? " – " + esc(fmtDate(x.end, true)) : "") + '</b> <em class="' + (n <= 7 ? "soon" : "") + '">' + when + "</em><span>" + esc(x.label) + "</span></li>"; }).join("") || "<li>No upcoming dates.</li>") + "</ul>";
  }
  function ntNext() { var n = new Date(Date.now() + 19800000), x = new Date(n); x.setUTCHours(22, 0, 0, 0); if (x <= n) x = new Date(x.getTime() + 864e5); return new Date(x.getTime() - 19800000).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }); }
  var MEMH = "8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918";
  function memOn() { try { return sessionStorage.getItem("bms-mem") === "1"; } catch (e) { return false; } }
  function sha(t) { return crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }); }
  function gate(box, render) {
    if (!box) return;
    if (memOn()) { render(); return; }
    box.innerHTML = '<form id="memF" class="ntf" style="max-width:380px;display:grid;gap:10px"><p style="margin:0"><b>Members only.</b> Sign in to view this section.</p><label>User ID<input id="mu" autocomplete="username" required></label><label>Password<input id="mp" type="password" autocomplete="current-password" required></label><button class="btn" type="submit">Sign in</button><p id="me" style="color:#a5281a;margin:0" role="alert"></p><p style="font-size:13px;color:#777;margin:0">Demo sign-in.</p></form>';
    $("#memF").onsubmit = function (e) { e.preventDefault(); Promise.all([sha($("#mu").value.trim()), sha($("#mp").value)]).then(function (h) { if (h[0] === MEMH && h[1] === MEMH) { try { sessionStorage.setItem("bms-mem", "1"); } catch (x) {} box.innerHTML = ""; render(); } else $("#me").textContent = "Incorrect user ID or password."; }); };
  }
  function gallery(host, slides, ms, onchange) {
    var n = slides.length, i = 0, tm, raf, red = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
    host.classList.add("gl");
    host.innerHTML = '<div class="gt" tabindex="0" aria-roledescription="carousel">' + slides.map(function (h, k) { return '<div class="gs" aria-label="' + (k + 1) + " / " + n + '">' + h + "</div>"; }).join("") + "</div>" +
      (n > 1 ? '<button type="button" class="gb gp" aria-label="Previous">&#8249;</button><button type="button" class="gb gn" aria-label="Next">&#8250;</button><div class="gd">' + slides.map(function (_, k) { return '<button type="button" aria-label="Go to ' + (k + 1) + '" data-i="' + k + '"></button>'; }).join("") + "</div>" : "");
    var t = host.querySelector(".gt"), dots = host.querySelectorAll(".gd button");
    function mark() { dots.forEach(function (d, k) { d.classList.toggle("on", k === i); }); if (onchange) onchange(i); }
    function go(k) { i = (k + n) % n; t.scrollTo({ left: i * t.clientWidth, behavior: red ? "auto" : "smooth" }); mark(); }
    t.addEventListener("scroll", function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(function () { var k = Math.round(t.scrollLeft / (t.clientWidth || 1)); if (k !== i && k >= 0 && k < n) { i = k; mark(); } }); }, { passive: true });
    function play() { clearInterval(tm); if (n > 1 && !red) tm = setInterval(function () { if (!document.hidden) go(i + 1); }, ms); }
    function stop() { clearInterval(tm); }
    if (n > 1) {
      host.querySelector(".gp").addEventListener("click", function () { go(i - 1); play(); });
      host.querySelector(".gn").addEventListener("click", function () { go(i + 1); play(); });
      dots.forEach(function (d) { d.addEventListener("click", function () { go(+d.dataset.i); play(); }); });
      t.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { go(i + 1); play(); } if (e.key === "ArrowLeft") { go(i - 1); play(); } });
      host.addEventListener("mouseenter", stop); host.addEventListener("mouseleave", play);
      host.addEventListener("touchstart", stop, { passive: true }); host.addEventListener("touchend", play, { passive: true });
      window.addEventListener("resize", function () { t.scrollLeft = i * t.clientWidth; });
    }
    mark(); play();
  }
  function lightEmbeds() {
    $$("iframe").forEach(function (f) {
      if (!/facebook\.com/.test(f.src || "")) return;
      var src = f.src, box = f.parentNode, b = document.createElement("button");
      b.type = "button"; b.className = "btn ghost dk"; b.textContent = "Load Facebook feed";
      b.addEventListener("click", function () { var n = document.createElement("iframe"); n.title = "BMS on Facebook"; n.src = src; n.width = "100%"; n.height = "520"; n.style.border = "none"; n.loading = "lazy"; box.replaceChild(n, b); });
      f.remove(); box.insertBefore(b, box.firstChild);
    });
  }
  function appShell() {
    var h = document.head, add = function (tag, at) { var e = document.createElement(tag); for (var k in at) e.setAttribute(k, at[k]); h.appendChild(e); };
    if (!document.querySelector('link[rel="manifest"]')) add("link", { rel: "manifest", href: "manifest.webmanifest" });
    add("link", { rel: "apple-touch-icon", href: "assets/img/icon-192.png" });
    add("meta", { name: "apple-mobile-web-app-capable", content: "yes" }); add("meta", { name: "mobile-web-app-capable", content: "yes" });
    add("meta", { name: "apple-mobile-web-app-title", content: "BMS" }); add("meta", { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" });
    if (!document.querySelector('meta[name="theme-color"]')) add("meta", { name: "theme-color", content: "#7A1F0B" });
    var cur = (location.pathname.split("/").pop() || "index.html"), items = [["index.html", "🏠", "Home"], ["press.html", "📰", "Press"], ["notices.html", "📢", "Notices"], ["downloads.html", "⬇", "Downloads"], ["index.html#contact", "☎", "Contact"]];
    var bar = document.createElement("nav"); bar.id = "abar"; bar.setAttribute("aria-label", "App navigation");
    bar.innerHTML = items.map(function (x) { var on = x[0] === cur || (cur === "" && x[0] === "index.html"); return '<a href="' + x[0] + '"' + (on ? ' class="on" aria-current="page"' : "") + "><i>" + x[1] + "</i><span>" + x[2] + "</span></a>"; }).join("");
    document.body.appendChild(bar);
    if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(function () {});
  }
  function writeInit() {
    var f = $("#wf"), site = data.site || {}, B64 = function (str) { return btoa(unescape(encodeURIComponent(str))); };
    function slugify(s) { return (s || "post").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "post"; }
    function obj() { var v = function (n) { return f.elements[n].value.trim(); }; var title = v("title"); var o = { slug: v("slug") || slugify(title), title: title, author: v("author") || "Editorial Desk", date: v("date") || new Date().toISOString().slice(0, 10), category: v("category"), lang: v("lang"), cover: v("cover"), summary: v("summary"), share_to_facebook: f.elements.fb.checked, body: f.elements.body.value }; if (v("time")) o.time = v("time"); return o; }
    function upd() { var o = obj(); $("#wp").innerHTML = "<h2>" + esc(o.title) + "</h2>" + md(o.body); $("#wj").textContent = JSON.stringify(o, null, 1); }
    function say(m, bad) { var e = $("#wmsg"); e.textContent = m; e.style.color = bad ? "#b3261e" : ""; }
    f.addEventListener("input", upd); f.elements.date.value = new Date().toISOString().slice(0, 10); upd();
    try { $("#wt").value = localStorage.getItem("bms-gh") || ""; } catch (e) {}
    function api(path, opt) { var tk = $("#wt").value.trim(); if (!tk) { say("Paste the GitHub token first.", 1); return Promise.reject(); } try { localStorage.setItem("bms-gh", tk); } catch (e) {} opt = opt || {}; opt.headers = { Authorization: "Bearer " + tk, Accept: "application/vnd.github+json" }; return fetch("https://api.github.com/repos/" + site.repo + "/contents/" + path, opt); }
    function put(path, b64, msg) {
      return api(path).then(function (r) { return r.ok ? r.json().then(function (j) { return j.sha; }) : null; }).then(function (sha) {
        var body = { message: msg, content: b64 }; if (sha) body.sha = sha;
        return api(path, { method: "PUT", body: JSON.stringify(body) });
      }).then(function (r) { if (!r.ok) return r.json().then(function (j) { throw new Error(j.message || r.status); }); return r.json(); });
    }
    function shrink(file) {
      return new Promise(function (res, rej) {
        var im = new Image(); im.onload = function () { var k = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); c.toBlob(function (b) { var r = new FileReader(); r.onload = function () { res(String(r.result).split(",")[1]); }; r.readAsDataURL(b); }, "image/webp", 0.8); }; im.onerror = rej; im.src = URL.createObjectURL(file);
      });
    }
    function sendImage(file, cb) {
      var o = obj(), path = "assets/blog/" + o.slug + "-" + Date.now().toString(36) + ".webp"; say("Uploading photo…");
      shrink(file).then(function (b64) { return put(path, b64, "Blog photo " + o.slug); }).then(function () { say("Photo uploaded."); cb(path); }).catch(function (e) { say("Photo upload failed: " + (e && e.message || "check the token"), 1); });
    }
    $("#wcf").onchange = function () { var fl = this.files[0]; if (fl) sendImage(fl, function (p) { f.elements.cover.value = p; upd(); }); };
    $("#wif").onchange = function () { var fl = this.files[0]; if (!fl) return; var cap = prompt("Caption for this photo (e.g. BMS delegation at ILO, Geneva):", "") || ""; sendImage(fl, function (p) { var t = f.elements.body, a = t.selectionStart || t.value.length; t.value = t.value.slice(0, a) + "\n\n![" + cap + "](" + p + ")\n\n" + t.value.slice(a); upd(); }); };
    $("#wc").onclick = function () { var t = $("#wj").textContent; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { say("Copied."); }, function () { say("Select the text and copy it manually."); }); };
    $("#wd").onclick = function () { var o = obj(), b = new Blob([JSON.stringify(o, null, 1)], { type: "application/json" }), a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = o.slug + ".json"; a.click(); };
    $("#wpub").onclick = function () {
      var o = obj(); if (!o.title || !o.body.trim()) { say("Title and article are required.", 1); return; }
      say("Publishing…"); put("data/blogs/" + o.slug + ".json", B64(JSON.stringify(o, null, 1) + "\n"), "Blog post: " + o.title).then(function () { say("Published. The blog list updates within about 2 minutes."); }).catch(function (e) { say("Could not publish: " + (e && e.message || "check the token"), 1); });
    };
  }

  function blogArt(b) {
    var c = String(b.category || "").toLowerCase(), m = [["law|social security|safety", "law"], ["government|institution|announce", "gov"], ["federation|organisation|history|year in review", "fed"], ["philosoph|thengadi|guide", "phil"], ["scheme|unorganised|gig|employment|industry|labour", "workers"], ["ilo|international", "world"]];
    for (var i = 0; i < m.length; i++) if (new RegExp(m[i][0]).test(c)) return "assets/img/blog-" + m[i][1] + ".svg";
    return "assets/img/blog-general.svg";
  }
  function ea(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function adminInit() {
    var site = data.site || {}, panel = $("#apanel"), cache = {}, GROUPS = ["President", "Vice Presidents", "General Secretary", "Secretaries", "Finance Secretary", "Organising Secretary", "Office Secretary", "Karyalay Pramukh"];
    function say(m, bad) { var e = $("#amsg"); e.textContent = m; e.style.color = bad ? "#b3261e" : "#1b6e2d"; }
    try { $("#at").value = localStorage.getItem("bms-gh") || ""; } catch (e) {}
    function api(path, opt) { var tk = $("#at").value.trim(); if (!tk) { say("Paste the GitHub token first (top of this page).", 1); return Promise.reject(new Error("no token")); } try { localStorage.setItem("bms-gh", tk); } catch (e) {} opt = opt || {}; opt.headers = { Authorization: "Bearer " + tk, Accept: "application/vnd.github+json" }; return fetch("https://api.github.com/repos/" + site.repo + "/contents/" + path + (opt.method ? "" : "?ref=main&t=" + Date.now()), opt); }
    function getFile(name) {
      return api("data/" + name + ".json").then(function (r) { if (!r.ok) throw new Error("Could not read data/" + name + ".json (" + r.status + ") - check the token"); return r.json(); }).then(function (j) {
        var txt = decodeURIComponent(escape(atob(j.content.replace(/\n/g, "")))); cache[name] = { sha: j.sha, obj: JSON.parse(txt) }; return cache[name].obj;
      });
    }
    function saveFile(name, obj, msg) {
      var c = cache[name]; var body = { message: msg || ("Admin: update " + name), content: btoa(unescape(encodeURIComponent(JSON.stringify(obj, null, 1) + "\n"))), sha: c && c.sha };
      return api("data/" + name + ".json", { method: "PUT", body: JSON.stringify(body) }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.message || r.status); cache[name].sha = j.content.sha; cache[name].obj = obj; say("Saved. The live site updates in 1–2 minutes."); }); });
    }
    function shrink(file) { return new Promise(function (res, rej) { var im = new Image(); im.onload = function () { var k = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); c.toBlob(function (b) { var r = new FileReader(); r.onload = function () { res(String(r.result).split(",")[1]); }; r.readAsDataURL(b); }, "image/webp", 0.8); }; im.onerror = rej; im.src = URL.createObjectURL(file); }); }
    function fail(e) { say("Failed: " + (e && e.message || e), 1); }
    function inp(label, k, v, extra) { return '<label>' + label + '<input data-k="' + k + '" value="' + ea(v) + '" ' + (extra || "") + '></label>'; }
    var tabs = {
      who: function () {
        say("Loading…"); getFile("leaders").then(function (L) {
          say("");
          function row(p, i) {
            return '<div class="box arow" data-i="' + i + '"><div class="grid g3">' + inp("Name", "name", p.name) + inp("Role / title", "role", p.role) +
              '<label>Group<select data-k="group">' + GROUPS.map(function (g) { return '<option' + (g === p.group ? " selected" : "") + ">" + g + "</option>"; }).join("") + "</select></label>" +
              inp("Phone", "phone", p.phone) + inp("Email", "email", p.email) + inp("Photo (path or URL)", "photo", p.photo) + '</div><button type="button" class="btn sm ghost dk adel">Remove</button></div>';
          }
          panel.innerHTML = '<p class="note">Edit office-bearers. The Who\'s Who page and the Home page both read this list, in the order President, Vice Presidents, General Secretary, Secretaries, Finance, Organising, Office, Karyalay Pramukh.</p><div id="rows">' + L.people.map(row).join("") + '</div><p><button class="btn sm ghost dk" id="aadd" type="button">+ Add person</button> <button class="btn" id="asave" type="button">Save Who\'s Who</button></p>';
          $("#aadd").onclick = function () { L.people.push({ id: "p" + Date.now().toString(36), name: "", role: "", group: "Secretaries", phone: "", email: "", photo: "", photo_locked: false, aliases: [] }); collect(); tabs.who2(L); };
          function collect() { var rs = panel.querySelectorAll(".arow"); Array.prototype.forEach.call(rs, function (r) { var p = L.people[+r.getAttribute("data-i")]; if (!p) return; Array.prototype.forEach.call(r.querySelectorAll("[data-k]"), function (el) { p[el.getAttribute("data-k")] = el.value.trim(); }); if (p.photo) p.photo_locked = true; }); }
          panel.onclick = function (e) { if (e.target.classList.contains("adel")) { collect(); var i = +e.target.closest(".arow").getAttribute("data-i"); L.people.splice(i, 1); tabs.who2(L); } };
          $("#asave").onclick = function () { collect(); L.people.forEach(function (p) { if (!p.id) p.id = "p" + Date.now().toString(36); }); say("Saving…"); saveFile("leaders", L, "Admin: update Who's Who").catch(fail); };
          tabs.who2 = function (LL) { cache.leaders.obj = LL; tabs.who(); };
        }).catch(fail);
      },
        fed: function () {
        say("Loading…"); getFile("federations").then(function (F) {
          say(""); var list = F.federations;
          function box(f, i) {
            var iss = (f.issues || []).join("\n");
            return '<details class="box afed" data-i="' + i + '"><summary><b>' + f.no + ". " + esc(f.name || "(new)") + '</b></summary><div class="grid g2">' + inp("Federation name", "name", f.name) + inp("Sector", "sector", f.sector) + inp("President", "president", f.president) + inp("General Secretary", "gensec", f.gensec) + inp("Phone", "phone", f.phone) + inp("Email", "email", f.email) + inp("Website", "website", f.website) + inp("Facebook", "facebook", f.facebook) + inp("Founded (year)", "founded", f.founded) + inp("Membership", "members", f.members) + inp("Photo / logo (path or URL)", "image", f.image) + inp("Address", "address", f.address) + '</div><label>About (simple formatting allowed: **bold**, - list, [link](https://…))<textarea data-k="about" rows="6">' + esc(f.about || "") + '</textarea></label><label>Main issues (one per line)<textarea data-k="issues" rows="4">' + esc(iss) + '</textarea></label><p><a href="federation.html?id=' + f.no + '" target="_blank" rel="noopener">View public page ↗</a></p></details>';
          }
          panel.innerHTML = '<p class="note">Each federation has its own public page (opened by clicking its name). Change any detail here and press Save.</p><div id="rows">' + list.map(box).join("") + '</div><p><button class="btn sm ghost dk" id="aadd" type="button">+ Add federation</button> <button class="btn" id="asave" type="button">Save Federations</button></p>';
          function collect() { Array.prototype.forEach.call(panel.querySelectorAll(".afed"), function (d) { var f = list[+d.getAttribute("data-i")]; if (!f) return; Array.prototype.forEach.call(d.querySelectorAll("[data-k]"), function (el) { var k = el.getAttribute("data-k"), v = el.value; if (k === "issues") f.issues = v.split("\n").map(function (s) { return s.trim(); }).filter(Boolean); else if (k === "about") f.about = v.trim(); else f[k] = v.trim(); }); }); }
          $("#aadd").onclick = function () { collect(); var mx = 0; list.forEach(function (f) { mx = Math.max(mx, +f.no || 0); }); list.push({ no: mx + 1, name: "New Federation" }); tabs.fed(); };
          $("#asave").onclick = function () { collect(); say("Saving…"); saveFile("federations", F, "Admin: update Federations").catch(fail); };
        }).catch(fail);
      },
      site: function () {
        say("Loading…"); getFile("site").then(function (S) {
          say(""); var keys = Object.keys(S).filter(function (k) { return typeof S[k] === "string" && k.indexOf("_note") < 0; });
          panel.innerHTML = '<p class="note">Contact details and links shown across the site (footer, Contact section).</p><div class="grid g2">' + keys.map(function (k) { return inp(k, k, S[k]); }).join("") + '</div><p><button class="btn" id="asave" type="button">Save Site details</button></p>';
          $("#asave").onclick = function () { Array.prototype.forEach.call(panel.querySelectorAll("[data-k]"), function (el) { S[el.getAttribute("data-k")] = el.value.trim(); }); say("Saving…"); saveFile("site", S, "Admin: update site details").catch(fail); };
        }).catch(fail);
      },
      min: function () {
        say("Loading…"); Promise.all([getFile("ministers").catch(function () { cache.ministers = { sha: undefined, obj: { hide: [], items: [] } }; return cache.ministers.obj; }), fetch("data/gallery.json", { cache: "no-cache" }).then(function (r) { return r.json(); })]).then(function (r) {
          var M = r[0]; M.hide = M.hide || []; M.items = M.items || []; say("");
          var auto = ministerList((r[1].items || []), "union").filter(function (x) { return !x.manual; });
          var allAuto = (r[1].items || []).filter(function (x) { return x.ministers; });
          function draw() {
            panel.innerHTML = '<p class="note">The <b>With Union Ministers</b> section on the home page fills itself from the BMS Facebook page, press releases and YouTube, and never shows the same photo twice. Here you can add your own photographs, or hide an automatic one.</p><h3>Your own entries</h3><div id="mrows">' + M.items.map(function (x, i) { return '<div class="box arow" data-i="' + i + '"><div class="grid g2">' + inp("Title", "title", x.title) + inp("Date", "date", x.date, 'type="date"') + inp("Photo (path or URL)", "image", x.image) + inp("Link (optional)", "url", x.url) + '</div><label>Upload photo<input type="file" accept="image/*" class="mup"></label>' + (x.image ? '<img src="' + ea(x.image) + '" alt="" style="max-height:110px;border-radius:8px" onerror="this.remove()">' : "") + ' <button type="button" class="btn sm ghost dk adel">Remove</button></div>'; }).join("") + '</div><p><button class="btn sm ghost dk" id="aadd" type="button">+ Add photo / news</button></p><h3>Automatic photographs (tick to hide)</h3><div class="grid g3">' + allAuto.map(function (x) { return '<label class="box" style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" class="hid" data-s="' + ea(x.src) + '"' + (M.hide.indexOf(x.src) > -1 ? " checked" : "") + ' style="width:auto"><span>' + esc((x.caption || "").slice(0, 90)) + "</span></label>"; }).join("") + '</div><p><button class="btn" id="asave" type="button">Save this section</button></p>';
            $("#aadd").onclick = function () { collect(); M.items.unshift({ title: "", date: new Date().toISOString().slice(0, 10), image: "", url: "" }); draw(); };
            panel.onclick = function (e) { if (e.target.classList.contains("adel")) { collect(); M.items.splice(+e.target.closest(".arow").getAttribute("data-i"), 1); draw(); } };
            Array.prototype.forEach.call(panel.querySelectorAll(".mup"), function (el) { el.onchange = function () { var row = el.closest(".arow"), i = +row.getAttribute("data-i"), fl = el.files[0]; if (!fl) return; collect(); var path = "assets/ministers/" + Date.now().toString(36) + ".webp"; say("Uploading photo…"); shrink(fl).then(function (b64) { return api(path, { method: "PUT", body: JSON.stringify({ message: "Admin: ministers photo", content: b64 }) }); }).then(function (r) { if (!r.ok) throw new Error("upload " + r.status); M.items[i].image = path; say("Photo uploaded - now press Save."); draw(); }).catch(fail); }; });
          }
          function collect() { Array.prototype.forEach.call(panel.querySelectorAll(".arow"), function (row) { var x = M.items[+row.getAttribute("data-i")]; if (!x) return; Array.prototype.forEach.call(row.querySelectorAll("[data-k]"), function (el) { x[el.getAttribute("data-k")] = el.value.trim(); }); }); M.hide = Array.prototype.map.call(panel.querySelectorAll(".hid:checked"), function (c) { return c.getAttribute("data-s"); }); }
          draw();
          panel.addEventListener("click", function (e) { if (e.target.id === "asave") { collect(); M.items = M.items.filter(function (x) { return x.image || x.title; }); say("Saving…"); cache.ministers = cache.ministers || { obj: M }; saveFile("ministers", M, "Admin: update With Union Ministers").catch(fail); } });
        }).catch(fail);
      },
      raw: function () {
        var names = ["structure", "press", "gallery", "videos", "notices", "downloads", "thengadi", "federations", "leaders", "kks", "site"];
        panel.innerHTML = '<p class="note">Advanced: edit any data file directly as JSON (Karya Karini structure, press, gallery, videos, notices, downloads…). The file is checked before saving.</p><label>File<select id="rf">' + names.map(function (n) { return "<option>" + n + "</option>"; }).join("") + '</select></label><textarea id="rt" rows="22" style="width:100%;font-family:monospace;font-size:13px"></textarea><p><button class="btn" id="asave" type="button">Save file</button></p>';
        function loadSel() { say("Loading…"); getFile($("#rf").value).then(function (o) { $("#rt").value = JSON.stringify(o, null, 1); say(""); }).catch(fail); }
        $("#rf").onchange = loadSel; loadSel();
        $("#asave").onclick = function () { var o; try { o = JSON.parse($("#rt").value); } catch (e) { say("Not valid JSON: " + e.message, 1); return; } say("Saving…"); saveFile($("#rf").value, o, "Admin: update " + $("#rf").value).catch(fail); };
      },
      log: function () {
        panel.innerHTML = '<p class="note">Automatic updates run every day at 10:00 pm IST (GitHub Actions) - nothing needs to be done by hand. Latest runs first.</p><div id="lgbox">Loading…</div>';
        function dt(s) { try { return new Date(s).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); } catch (e) { return s; } }
        var x = new XMLHttpRequest(); x.open("GET", "data/updatelog.json?x=" + Date.now()); x.onload = function () {
          var j; try { j = JSON.parse(x.responseText); } catch (e) { $("#lgbox").innerHTML = "<p>No automatic run has been logged yet. The first entry appears after the next 10:00 pm update.</p>"; return; }
          $("#lgbox").innerHTML = (j.runs || []).map(function (r) {
            var a = r.added || {}, t = r.totals || {};
            return '<div class="arow" style="margin:0 0 10px"><b>' + ea(dt(r.at)) + '</b> &nbsp;' + (r.ok ? "✅ Completed" : "⚠ Completed with notes") + '<br>New: ' + (a.press || 0) + ' press, ' + (a.photos || 0) + ' photos, ' + (a.videos || 0) + ' videos, ' + (a.notices || 0) + ' notices · Home slider: ' + (t.slides || 0) + ' of 25 slides · Totals: ' + (t.press || 0) + ' press, ' + (t.photos || 0) + ' photos' +
              ((r["new"] || []).length ? "<ul>" + r["new"].map(function (n) { return "<li>" + ea(n) + "</li>"; }).join("") + "</ul>" : "") +
              ((r.problems || []).length ? '<div style="color:#b3261e">' + r.problems.map(ea).join("<br>") + "</div>" : "") + "</div>";
          }).join("") || "<p>No runs logged yet.</p>";
        }; x.onerror = function () { $("#lgbox").textContent = "Could not load the log."; }; x.send();
      },
      blog: function () { panel.innerHTML = '<p>Posts are written, photographed and published from the <a class="btn sm" href="write.html">Write a Blog</a> page. A new article is also published automatically every Sunday at 7:00 am.</p>'; }
    };
    var bar = $("#atabs");
    bar.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; Array.prototype.forEach.call(bar.querySelectorAll("button"), function (x) { x.classList.toggle("on", x === b); }); panel.onclick = null; say(""); tabs[b.getAttribute("data-t")](); };
    if ($("#at").value.trim()) bar.querySelector("button").click(); else say("Paste your GitHub token above, then choose a tab.");
  }

  function uniqEvents(items, n) {
    function grp(c) { c = String(c || "").toLowerCase(); return /demonstration|dharna|demands day|प्रदर्शन/.test(c) ? "demo" : /textile/.test(c) ? "textile" : /education|शिक्षा/.test(c) ? "education" : /labour|श्रम|mandaviya|मांडविया/.test(c) ? "labour" : "other"; }
    function day(d) { return Date.parse(d || "") / 864e5; }
    var pool = items.filter(function (x) { return /^assets\/gallery/.test(x.src); }).concat(items.filter(function (x) { return !/^assets\/gallery/.test(x.src); })), kept = [];
    pool.forEach(function (x) { var g = grp(x.caption); if (!kept.some(function (k) { return k.src === x.src || (g !== "other" && grp(k.caption) === g && Math.abs(day(k.date) - day(x.date)) <= 3); })) kept.push(x); });
    kept.sort(function (a, b) { return (b.date || "") < (a.date || "") ? -1 : 1; });
    return kept.slice(0, n);
  }
  var FOR_RE = /\bILO\b|international labour|ITUC|ambassador|embassy|foreign|BRICS|director[- ]general|\bIOE\b|OECD|delegates? from|दूतावास|राजदूत/i, STA_RE = /chief minister|state minister|\bcm\b|मुख्यमंत्री|state labour minister/i;
  function catOf(x) { if (x.cat) return x.cat; var c = String(x.caption || x.title || ""); if (FOR_RE.test(c)) return "foreign"; if (STA_RE.test(c) && !/union|central|केंद्र/i.test(c)) return "state"; return x.ministers ? "union" : ""; }
  function ministerList(allg, cat) {
    cat = cat || "union";
    var M = data.ministers || {}, hide = M.hide || [], out = [], kept = [];
    function grp(c) { c = String(c || "").toLowerCase(); return /textile/.test(c) ? "textile" : /education|शिक्षा/.test(c) ? "education" : /labour|श्रम|mandaviya|मांडविया/.test(c) ? "labour" : /finance|वित्त/.test(c) ? "finance" : /health|स्वास्थ्य/.test(c) ? "health" : "other"; }
    function day(d) { return Date.parse(d || "") / 864e5; }
    var manual = (M.items || []).filter(function (x) { return (x.cat || "union") === cat; }).map(function (x) { return { src: x.image, caption: x.title, date: x.date, url: x.url, manual: 1, ministers: 1, cat: cat }; });
    var auto = allg.filter(function (x) { return catOf(x) === cat && !x.dup && hide.indexOf(x.src) < 0; });
    var vids = (((data.videos || {}).items) || []).filter(function (v) { return /minister|मंत्री|ILO|ambassador|delegat/i.test(v.title || "") && v.thumb && catOf({ caption: v.title, ministers: 1 }) === cat; }).map(function (v) { return { src: v.thumb, caption: v.title, date: v.date, url: v.source === "youtube" || v.ref ? "https://www.youtube.com/watch?v=" + v.ref : v.url, ministers: 1, vid: 1 }; });
    var pool = manual.concat(auto.filter(function (x) { return /^assets\/gallery/.test(x.src); }), auto.filter(function (x) { return !/^assets\/gallery/.test(x.src); }), vids);
    pool.forEach(function (x) {
      if (!x.src) return;
      var g = grp(x.caption), dup = kept.some(function (k) { return k.src === x.src || (!x.manual && !k.manual && grp(k.caption) === g && g !== "other" && Math.abs(day(k.date) - day(x.date)) <= 3); });
      if (!dup) kept.push(x);
    });
    kept.sort(function (a, b) { return (b.date || "") < (a.date || "") ? -1 : 1; });
    return kept.slice(0, 12);
  }
  var pages = {
    home: function () {
      var press = sorted((data.press || {}).items), f = press[0];
      $("#ticker").innerHTML = press.slice(0, 8).map(function (p) { return '<a href="' + esc(p.url) + '" rel="noopener">' + esc(p.title) + "</a>"; }).join("");
      var loc = function (u) { return u && !/^https?:/i.test(u); }, seen = {}, hs = [];
      press.filter(function (x) { return loc(x.image); }).concat(sorted((data.gallery || {}).items).filter(function (g) { return loc(g.src); }).map(function (g) { return { url: g.link || "gallery.html", image: g.src, date: g.date, approx: g.approx, title: g.caption || "BMS", summary: "" }; })).forEach(function (x) { if (hs.length < 25 && x.image && !seen[x.image]) { seen[x.image] = 1; hs.push(x); } });
      hs.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
      if (!hs.length) hs = press.slice(0, 25);
      if (hs.length) {
        var hc = $("#heroCard");
        gallery(hc, hs.map(function (x, k) { return '<a class="gsl" href="' + esc(x.url) + '" rel="noopener">' + (x.image ? '<img ' + (k ? 'loading="lazy" ' : 'fetchpriority="high" ') + 'decoding="async" src="' + esc(x.image) + '" alt="" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add(\'noimg\');this.remove()">' : "") + '<span class="gcap"><small>Latest · ' + fmtDate(x.date, x.approx) + "</small><b>" + esc(x.title) + "</b></span></a>"; }), 5000);
      }
      var feds = (data.federations || {}).federations || [];
      $("#stats").innerHTML = [["1955", "Founded 23 July 1955"], ["~4 crore", "Membership"], ["5,000+", "Affiliate Unions"], [feds.length, "Federation"]].map(function (s) { return '<div class="stat"><b>' + s[0] + "</b><span>" + s[1] + "</span></div>"; }).join("");
      $("#quick").innerHTML = [["👥", "Who's Who", "whos-who.html"], ["🏛", "Karya Karini", "karya-karini.html"], ["🏭", "Federations", "federations.html"], ["📰", "Press Notifications", "press.html"], ["📢", "Notice Board", "notices.html"], ["⬇", "Downloads", "downloads.html"], ["🖼", "Gallery", "gallery.html"], ["⚖", "Labour Codes", "https://www.bms.org.in/labour-codes/"], ["📖", "Vishwakarma Sanket", "https://www.bms.org.in/read-vishwakarma-sanket/"], ["📚", "Digital Library", "https://repository.bharatiyamazdoorsangh.org"], ["✅", "eShram Registration", "https://register.eshram.gov.in/#/user/self"], ["☎", "Contact", "#contact"]].map(function (q) { return '<a class="tile" href="' + esc(q[2]) + '"' + (q[2].indexOf("http") === 0 ? ' rel="noopener"' : "") + "><i>" + q[0] + "</i><span>" + esc(q[1]) + "</span></a>"; }).join("");
      var sp = press[0], rest = press.slice(1, 7);
      if (sp) {
        var ss = press.filter(function (x) { return x.image; }).slice(0, 10).map(function (x) { x.src = x.image; x.caption = x.title; return x; });
        var mn = ministerList(sorted((data.gallery || {}).items), "union").concat(ministerList(sorted((data.gallery || {}).items), "state")).slice(0, 8).map(function (m) { return { url: m.url || "gallery.html", image: m.src, src: m.src, date: m.date, title: m.caption, caption: m.caption, summary: "With Union & State Ministers" }; });
        ss = uniqEvents(ss.concat(mn), 8); if (!ss.length) ss = [sp];
        $("#spot").innerHTML = '<div class="spsl"></div><ul class="splist">' + rest.map(function (p) { return '<li><time>' + fmtDate(p.date, true) + '</time><a href="' + esc(p.url) + '" rel="noopener">' + esc(p.title) + "</a></li>"; }).join("") + "</ul>";
        gallery($("#spot .spsl"), ss.map(function (x) { return '<a class="spf" href="' + esc(x.url) + '" rel="noopener">' + '<span class="spi">' + (x.image ? '<img loading="lazy" decoding="async" src="' + esc(x.image) + '" alt="" referrerpolicy="no-referrer" onerror="this.remove()">' : "") + '</span><div class="spb"><time>' + fmtDate(x.date, x.approx) + "</time><h3>" + esc(x.title) + "</h3><p>" + esc(x.summary || "") + '</p></div></a>'; }), 5500);
      }
      var vi = sorted((data.videos || {}).items).slice(0, 6);
      $("#vidGrid").innerHTML = vi.map(vidCard).join(""); $("#vmHost").innerHTML = vmHtml(); wireVideos($("#vidGrid"), vi);
      var bl = pubd((data.blogs || {}).items).slice(0, 3);
      $("#blogGrid").innerHTML = bl.map(blogCard).join("") || '<p class="empty">No posts yet.</p>';
      var SL = ["Tyag, Tapasya aur Balidan", "Workers Unite the World", "Bharat Mata Ki Jai"], si = 0; $("#slogan").textContent = SL[0];
      setInterval(function () { si = (si + 1) % SL.length; $("#slogan").textContent = SL[si]; }, 4000);
      var people = (data.leaders || {}).people || [];
      var rows = [[], [], []], wg = $("#whoGrid");
      people.forEach(function (p) {
        if (p.group === "President" || p.group === "General Secretary" || p.group === "Finance Secretary" || (p.group === "Organising Secretary" && !/deputy/i.test(p.role || ""))) rows[0].push(p);
        else if (p.group === "Vice Presidents") rows[1].push(p);
        else if (p.group === "Secretaries") rows[2].push(p);
      });
      var rk = { "President": 0, "General Secretary": 1, "Organising Secretary": 2, "Finance Secretary": 3 };
      rows[0].sort(function (x, y) { return rk[x.group] - rk[y.group]; });
      wg.className = "whorows";
      wg.innerHTML = rows.map(function (r) { return r.length ? '<div class="wr"><button type="button" class="wb wl" aria-label="Scroll left">❮</button><div class="wrow">' + r.map(function (p) { return personCard(p, p.group === "President" || p.group === "General Secretary"); }).join("") + '</div><button type="button" class="wb wn" aria-label="Scroll right">❯</button></div>' : ""; }).join("");
      Array.prototype.forEach.call(wg.querySelectorAll(".wr"), function (w) {
        var rw = w.querySelector(".wrow"), l = w.querySelector(".wl"), n = w.querySelector(".wn");
        function upd() { var m = rw.scrollWidth - rw.clientWidth; l.style.display = rw.scrollLeft > 4 ? "" : "none"; n.style.display = (m > 4 && rw.scrollLeft < m - 4) ? "" : "none"; }
        l.onclick = function () { rw.scrollBy({ left: -rw.clientWidth * 0.8, behavior: "smooth" }); };
        n.onclick = function () { rw.scrollBy({ left: rw.clientWidth * 0.8, behavior: "smooth" }); };
        rw.addEventListener("scroll", upd); window.addEventListener("resize", upd); setTimeout(upd, 50); setTimeout(upd, 600);
      });
      var st = (data.structure || {}).tiers || [];
      $("#kkChips").innerHTML = st.map(function (s) { return '<span class="chip">' + esc(s.title) + ' <b>' + s.count + "</b></span>"; }).join("");
      $("#fedChips").innerHTML = feds.slice(0, 14).map(function (f) { return '<a class="chip n" href="federation.html?id=' + f.no + '">' + esc(f.name) + "</a>"; }).join("") + '<a class="chip" href="federations.html">+ ' + Math.max(0, feds.length - 14) + " more</a>";
      var nt = data.notices, nbl = $("#nbList");
      if (!memOn() && $("#noticeboard")) $("#noticeboard").remove();
      if (nbl && nt && memOn()) {
        var nd = Date.now(), its = sorted(nt.items);
        nbl.innerHTML = its.slice(0, 6).map(function (x) { return ntCard(x, nd, false); }).join("");
        $("#nbDates").innerHTML = '<p class="chk">Checked daily at 10:00 pm IST · next check ' + ntNext() + ' IST</p><a class="btn sm" href="notices.html">All notices →</a>';
      }
      var ib = $("#insp");
      if (ib) ib.innerHTML = ((data.site || {}).inspirations || []).map(function (p, i) { return '<figure class="ins"><div class="frame"><img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><span class="fb" aria-hidden="true">' + ["🔨", "🇮🇳", "<img src=assets/brand/emblem-96.webp alt=>"][i % 3] + '</span></div><figcaption><b class="notranslate" translate="no">' + esc(p.name_hi) + "</b><span>" + esc(p.name) + "</span><small>" + esc(p.note) + "</small></figcaption></figure>"; }).join("");
      load(["thengadi"]).then(function () {
      var th = data.thengadi, tb = $("#thBox");
      if (tb && th && th.stories) {
        var cs = th.stories[thIndex(th)];
        tb.innerHTML = thPhoto(th) + '<div class="thtx"><span class="eyebrow">Remembering the founder · Week ' + cs.week + " of " + th.cycle_weeks + '</span><h2 class="thname notranslate" translate="no">' + esc(th.name_hi) + " <small>" + esc(th.name) + " · " + esc(th.years) + '</small></h2><blockquote class="thsl"><p class="hi notranslate" translate="no">' + esc(th.slogan_hi) + '</p><p>“' + th.slogan_en.map(esc).join(". ") + '.”</p></blockquote><div class="thst"><h3>' + esc(cs.title) + "</h3><p>" + esc(cs.summary) + '</p></div><div class="thact"><a class="btn" href="story.html?w=' + cs.week + '">Read the full story →</a><a class="btn ghost" href="story.html#all">All ' + th.cycle_weeks + " stories</a></div>" + thLinks(cs, 3) + "</div>";
      }
      });
      var allg = sorted((data.gallery || {}).items);
      [["#minRow", "union"], ["#minRow2", "state"], ["#minRow3", "foreign"]].forEach(function (rw) {
        var mins = ministerList(allg, rw[1]), mr = $(rw[0]);
        if (!mr) return;
        mr.innerHTML = mins.map(function (x, i) { return '<figure role="listitem" tabindex="0" data-i="' + i + '"><img loading="lazy" src="' + esc(x.src) + '" alt="' + esc(x.caption) + '" onerror="this.parentNode.remove()"><figcaption><b>' + esc(x.caption) + "</b><small>" + (x.date ? esc(fmtDate(x.date, true)) : "") + "</small></figcaption></figure>"; }).join("") || '<p class="empty">Photographs will appear here after the next daily update.</p>';
        var lbm = $("#lb");
        var openm = function (i) { var x = mins[i]; if (x && x.vid && x.url) { window.open(x.url, "_blank", "noopener"); return; } if (!x || !lbm) return; $("#lbImg").src = x.src; $("#lbCap").textContent = x.caption + (x.date ? " — " + fmtDate(x.date, true) : ""); lbm.classList.add("on"); };
        mr.addEventListener("click", function (e) { var f = e.target.closest("figure"); if (f) openm(+f.getAttribute("data-i")); });
        mr.addEventListener("keydown", function (e) { if (e.key === "Enter") { var f = e.target.closest("figure"); if (f) openm(+f.getAttribute("data-i")); } });
      });
      var g = uniqEvents(((data.gallery || {}).items || []).filter(function (x) { return !x.dup; }).slice(0, 40), 6);
      if ($("#galStrip")) $("#galStrip").innerHTML = g.map(function (x) { return '<figure><img loading="lazy" src="' + esc(x.src) + '" alt="' + esc(x.caption) + '" onerror="this.parentNode.remove()"><figcaption>' + esc(x.caption) + "</figcaption></figure>"; }).join("");
      var s = data.site || {};
      if ($("#contactBox")) $("#contactBox").innerHTML = "<h3>Head Office, New Delhi</h3><p>" + esc(s.address) + '</p><p>☎ <a href="tel:' + esc((s.phone || "").replace(/[^0-9+]/g, "")) + '">' + esc(s.phone) + "</a> · Fax " + esc(s.fax) + '<br>✉ <a href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a></p><p><a class="btn" href="https://wa.me/91' + esc(s.whatsapp) + '" rel="noopener" aria-label="Chat on WhatsApp">' + WA + 'WhatsApp ' + esc(s.whatsapp) + "</a></p>" + mapHtml(s);
    },
    whos: function () {
      var people = (data.leaders || {}).people || [], order = ["President", "Vice Presidents", "General Secretary", "Secretaries", "Finance Secretary", "Organising Secretary", "Office Secretary", "Karyalay Pramukh"], h = "";
      order.forEach(function (g) {
        var l = people.filter(function (p) { return p.group === g; }); if (!l.length) return;
        h += '<h2 class="grp">' + esc(g) + '</h2><div class="grid g4 pp">' + l.map(function (p) { return personCard(p, g === "President" || g === "General Secretary"); }).join("") + "</div>";
      });
      var k = data.kks || {}; if (k.zonal) { h += '<h2 class="grp">Zonal Organising Secretaries</h2>' + kkTbl(["Zone", "Name", "Headquarters"], k.zonal.map(function (x) { return [x.zone, x.name, x.place]; })) + '<h2 class="grp">State Organising Secretaries</h2>' + kkTbl(["State", "Name", "Place"], k.states.map(function (x) { return [x.state, x.name, x.place]; })) + '<p class="kknote"><a class="btn" href="karya-karini.html">Full KKS 2026-29 list →</a></p>'; }
      $("#people").innerHTML = h || '<p class="empty">No data.</p>';
    },
    kk: function () {
      var st = (data.structure || {}).tiers || [];
      $("#org").innerHTML = st.map(function (s, i) {
        var chips = (s.items || []).map(function (x) { return '<span class="chip">' + esc(x) + "</span>"; }).join("");
        var sec = (s.sectors || []).map(function (x) { return '<div class="sector"><b>' + esc(x.name) + '</b><div class="chips">' + x.areas.map(function (a) { return '<span class="chip n">' + esc(a) + "</span>"; }).join("") + "</div></div>"; }).join("");
        return (i ? '<div class="link"></div>' : "") + '<div class="tier"><h3>' + esc(s.title) + '<span class="cnt">' + s.count + "</span></h3><p>" + esc(s.desc || "") + "</p>" + (chips ? '<div class="chips">' + chips + "</div>" : "") + sec + "</div>";
      }).join("") + kkSections(data.kks);
    },
    fedone: function () {
      var feds = (data.federations || {}).federations || [], id = new URLSearchParams(location.search).get("id"), f = feds.filter(function (x) { return String(x.no) === String(id); })[0], box = $("#fedBox");
      if (!f) { box.innerHTML = '<p class="empty">Federation not found. <a href="federations.html">See all federations</a>.</p>'; return; }
      document.title = f.name + " | Bharatiya Mazdoor Sangh"; $("#fedTitle").textContent = f.name; $("#fedCrumb").textContent = f.name; $("#fedSub").textContent = f.sector ? f.sector : "Federation of Bharatiya Mazdoor Sangh";
      function lnk(k, v) { v = String(v); if (k === "Email") return '<a href="mailto:' + ea(v) + '">' + esc(v) + "</a>"; if (k === "Phone") return '<a href="tel:' + ea(v.replace(/[^+\d]/g, "")) + '">' + esc(v) + "</a>"; if (k === "Website" || k === "Facebook") return '<a href="' + ea(/^https?:/.test(v) ? v : "https://" + v) + '" rel="noopener" target="_blank">' + esc(v.replace(/^https?:\/\//, "")) + "</a>"; return esc(v); }
      var rows = [["President", f.president], ["General Secretary", f.gensec], ["Phone", f.phone], ["Email", f.email], ["Address", f.address], ["Website", f.website], ["Facebook", f.facebook], ["Founded", f.founded], ["Membership", f.members]].filter(function (r) { return r[1]; });
      var info = '<aside class="box"><h3>Federation details</h3>' + (f.image ? '<img src="' + ea(f.image) + '" alt="' + ea(f.name) + '" style="max-width:100%;border-radius:12px;margin-bottom:10px" onerror="this.remove()">' : "") + (rows.length ? '<dl class="fdl">' + rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + lnk(r[0], r[1]) + "</dd>"; }).join("") + "</dl>" : '<p class="note">Contact details will be added soon.</p>') + '<p class="note"><a href="federations.html">← All federations</a></p></aside>';
      var main = '<div>' + (f.about ? '<div class="md">' + md(f.about) + "</div>" : '<p class="note">The detailed profile of this federation will be added soon.</p>') + ((f.issues || []).length ? '<h2 style="margin-top:22px">Main issues</h2><ul>' + f.issues.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") + "</div>";
      var km = (data.kks || {}), ix = (km.fedmap || {})[String(f.no)] || [], pr = ix.map(function (i) { return km.udyog[i]; }).filter(Boolean);
      if (pr.length) main += '<h2 style="margin-top:22px">Udyog Prabhari (KKS 2026-29)</h2><ul>' + pr.map(function (x) { return "<li><b>" + esc(x.area) + ":</b> " + esc(x.prabhari ? x.prabhari.name : "Convenor to be named") + ((x.saha || []).length ? " — Saha: " + esc(x.saha.map(function (s) { return s.name; }).join(", ")) : "") + "</li>"; }).join("") + "</ul>";
      box.innerHTML = '<div class="stgrid">' + main + info + "</div>";
    },
    admin: function () {
      gate($("#agate"), function () { $("#abox").hidden = false; adminInit(); });
    },
    fed: function () {
      var feds = (data.federations || {}).federations || [];
      function draw(q) {
        var l = feds.filter(function (f) { return f.name.toLowerCase().indexOf(q.toLowerCase()) > -1; });
        $("#fedList").innerHTML = l.map(function (f) { return '<a class="card fed" href="federation.html?id=' + f.no + '"><i>' + f.no + "</i><span>" + esc(f.name) + "</span></a>"; }).join("") || '<p class="empty">No federation found.</p>';
        $("#fedCount").textContent = l.length + " of " + feds.length;
      }
      $("#q").addEventListener("input", function (e) { draw(e.target.value); }); draw("");
    },
    press: function () {
      var items = sorted((data.press || {}).items), years = [];
      items.forEach(function (p) { var y = p.date.slice(0, 4); if (years.indexOf(y) < 0) years.push(y); });
      $("#filters").innerHTML = '<button class="on" data-y="">All</button>' + years.map(function (y) { return '<button data-y="' + y + '">' + y + "</button>"; }).join("");
      function draw(y) { var l = items.filter(function (p) { return !y || p.date.slice(0, 4) === y; }); $("#pressList").innerHTML = l.map(pressCard).join("") || '<p class="empty">Nothing here yet.</p>'; }
      $("#filters").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; $$("#filters button").forEach(function (x) { x.classList.toggle("on", x === b); }); draw(b.getAttribute("data-y")); });
      var u = (data.press || {}).updated; if (u) $("#upd").textContent = "Last updated: " + u;
      draw("");
    },
    blog: function () {
      var items = pubd((data.blogs || {}).items), root = $("#blogRoot");
      function list() {
        document.title = "Blog | Bharatiya Mazdoor Sangh";
        var cats = []; items.forEach(function (b) { if (b.category && cats.indexOf(b.category) < 0) cats.push(b.category); });
        root.innerHTML = '<div class="filters" id="bf"><button class="on" data-c="">All</button>' + cats.map(function (c) { return '<button data-c="' + esc(c) + '">' + esc(c) + "</button>"; }).join("") + '</div><div class="grid g3" id="bl"></div><p class="note">Want to contribute? <a href="write.html">Write a blog</a>.</p>';
        function draw(c) { $("#bl").innerHTML = items.filter(function (b) { return !c || b.category === c; }).map(blogCard).join("") || '<p class="empty">No posts yet.</p>'; }
        $("#bf").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; $$("#bf button").forEach(function (x) { x.classList.toggle("on", x === b); }); draw(b.getAttribute("data-c")); }); draw("");
      }
      function post(slug) {
        fetch("data/blogs/" + encodeURIComponent(slug) + ".json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (p) {
          document.title = p.title + " | Bharatiya Mazdoor Sangh";
          var u = encodeURIComponent(location.href.split("#")[0] + "#" + p.slug);
          root.innerHTML = '<article class="post"><p><a href="blog.html">← All posts</a></p><time>' + fmtDate(p.date, false) + (p.category ? " · " + esc(p.category) : "") + "</time><h1>" + esc(p.title) + '</h1><p class="by">By ' + esc(p.author || "BMS") + "</p>" + (p.cover ? '<img class="cover" src="' + esc(p.cover) + '" alt="" onerror="this.remove()">' : "") + '<div class="md">' + md(p.body) + '</div><div class="share"><b>Share:</b> <a class="btn sm" href="https://www.facebook.com/sharer/sharer.php?u=' + u + '" rel="noopener">Facebook</a> <a class="btn sm ghost dk" href="https://wa.me/?text=' + encodeURIComponent(p.title) + "%20" + u + '" rel="noopener">WhatsApp</a></div></article>'; window.scrollTo(0, 0);
        }).catch(function () { root.innerHTML = '<p class="empty">Post not found. <a href="blog.html">Back to blog</a></p>'; });
      }
      function route() { var h = location.hash.slice(1); h ? post(h) : list(); }
      window.addEventListener("hashchange", route); route();
    },
    videos: function () {
      var items = sorted((data.videos || {}).items), cur = "";
      $("#vmHost").innerHTML = vmHtml();
      function draw() { var l = items.filter(function (v) { return !cur || v.type === cur; }); $("#vl").innerHTML = l.map(function (v) { return vidCard(v, items.indexOf(v)); }).join("") || '<p class="empty">Nothing here yet.</p>'; }
      $("#vf").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; $$("#vf button").forEach(function (x) { x.classList.toggle("on", x === b); }); cur = b.getAttribute("data-t"); draw(); });
      wireVideos($("#vl"), items); draw();
    },
    write: function () {
      gate($("#wgate"), function () { $("#wbox").hidden = false; writeInit(); });
    },
    members: function () {
      var box = $("#memArea");
      gate(box, function () {
        box.innerHTML = '<p style="text-align:right"><button class="btn ghost sm" id="memOut" type="button">Sign out</button></p><p><a class="btn sm" href="notices.html">Labour Notice Board →</a></p><aside class="nbr" id="memDates">Loading…</aside>';
        $("#memOut").onclick = function () { try { sessionStorage.removeItem("bms-mem"); } catch (e) {} location.reload(); };
        fetch("data/member-deadlines.json").then(function (r) { return r.json(); }).then(function (d) { $("#memDates").innerHTML = ntDeadlines(d, Date.now()); }).catch(function () { $("#memDates").textContent = "Could not load."; });
      });
    },
    login: function () { $("#loginPage").innerHTML = loginLinks("lcard"); },
    notices: function () { gate($("#ntRoot"), pages._notices); },
    _notices: function () {
      var nt = data.notices || {}, items = sorted(nt.items), root = $("#ntRoot"), d = Date.now();
      var states = []; items.forEach(function (x) { if (x.state && states.indexOf(x.state) < 0) states.push(x.state); }); states.sort();
      var cats = []; items.forEach(function (x) { if (cats.indexOf(x.category) < 0) cats.push(x.category); });
      var chk = nt.last_check ? new Date(nt.last_check).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) + " IST" : "—";
      root.innerHTML = '<div class="ntbar"><div class="chkbox"><b>Daily check</b><span>Runs automatically every day at 10:00 pm IST</span><span>Last check: ' + esc(chk) + " · Next: " + ntNext() + ' IST</span>' + ((data.site || {}).repo ? '<a class="lnk" href="https://github.com/' + esc(data.site.repo) + '/actions/workflows/daily-sync.yml" target="_blank" rel="noopener">Run check now ↗</a>' : "") + '</div><div class="ntstat"><b>' + items.length + "</b> notices<br><b>" + items.filter(function (x) { return ntNew(x, d); }).length + "</b> new this week</div></div>" +
        '<div class="ntf"><input id="ntq" type="search" placeholder="Search notices (e.g. minimum wages, EPFO, Maharashtra)…" aria-label="Search notices"><select id="ntj" aria-label="Jurisdiction"><option value="">Central + State</option><option>Central</option><option>State</option></select><select id="nts" aria-label="State"><option value="">All states</option>' + states.map(function (s) { return "<option>" + esc(s) + "</option>"; }).join("") + '</select><select id="ntc" aria-label="Category"><option value="">All categories</option>' + cats.map(function (s) { return "<option>" + esc(s) + "</option>"; }).join("") + '</select></div><div class="ntmain"><div id="ntList"></div><aside class="nbr">' + ntDeadlines(nt, d) + '<p class="chk">Notices are summarised from public sources and the official portals linked on each card. Always confirm in the Gazette before acting. <a href="https://egazette.gov.in" target="_blank" rel="noopener">eGazette ↗</a> · <a href="https://labour.gov.in" target="_blank" rel="noopener">Ministry of Labour ↗</a> · <a href="https://clc.gov.in" target="_blank" rel="noopener">Chief Labour Commissioner ↗</a></p></aside></div>';
      function draw() {
        var q = $("#ntq").value.toLowerCase(), j2 = $("#ntj").value, s2 = $("#nts").value, c2 = $("#ntc").value;
        var r = items.filter(function (x) { return (!j2 || x.jurisdiction === j2) && (!s2 || x.state === s2) && (!c2 || x.category === c2) && (!q || (x.title + " " + x.summary + " " + x.state + " " + x.category + " " + (x.tags || []).join(" ")).toLowerCase().indexOf(q) >= 0); });
        $("#ntList").innerHTML = r.map(function (x) { return ntCard(x, d, true); }).join("") || '<p class="empty">No notices match.</p>';
      }
      ["ntq", "ntj", "nts", "ntc"].forEach(function (i) { $("#" + i).addEventListener("input", draw); }); draw();
    },
    downloads: function () {
      var dl = data.downloads || { items: [] }, root = $("#dlRoot"), groups = [];
      dl.items.forEach(function (x) { if (groups.indexOf(x.group) < 0) groups.push(x.group); });
      var feat = dl.items.filter(function (x) { return x.featured; });
      root.innerHTML = '<div class="dlfeat">' + feat.map(function (x) { return '<a class="dlf" href="' + esc(x.file) + '" download><span class="dlt">' + esc(x.type) + "</span><b>" + esc(x.title) + "</b><span>" + esc(x.desc) + "</span><em>⬇ Download · " + esc(x.size) + "</em></a>"; }).join("") + "</div>" +
        '<div class="dlprev"><h3>Common programme banner</h3><img src="assets/brand/bms-programme-banner-3200px.png" alt="BMS common programme banner" loading="lazy"><p>Open the SVG in Canva, Inkscape or Illustrator and replace “Programme Title”, venue, date and time. Keep the emblem, name, slogan and address strip unchanged.</p></div>' +
        groups.map(function (g) { return "<h3 class=\"dlh\">" + esc(g) + '</h3><div class="dlgrid">' + dl.items.filter(function (x) { return x.group === g; }).map(function (x) { return '<div class="dlc"><span class="dlt">' + esc(x.type) + "</span><b>" + esc(x.title) + "</b><p>" + esc(x.desc) + '</p><a class="btn sm" href="' + esc(x.file) + '" download>Download · ' + esc(x.size) + "</a></div>"; }).join("") + "</div>"; }).join("") +
        '<h3 class="dlh">Other resources</h3><div class="dlgrid">' + (dl.links || []).map(function (x) { return '<div class="dlc"><b>' + esc(x.title) + '</b><a class="btn sm ghost" href="' + esc(x.url) + '">Open →</a></div>'; }).join("") + '</div><p class="chk">Use the logo only for official BMS work. Photographs of leaders and events are available on the Gallery page; add further files to <code>assets/downloads/</code> and list them in <code>data/downloads.json</code>.</p>';
    },
    story: function () {
      var t = data.thengadi || {}, S = t.stories || [], root = $("#stRoot");
      if (!S.length) { root.innerHTML = '<p class="empty">Stories are not available yet.</p>'; return; }
      var cur = thIndex(t), q = parseInt((location.search.match(/[?&]w=(\d+)/) || [])[1], 10);
      var idx = q >= 1 && q <= S.length ? q - 1 : cur, s = S[idx];
      document.title = s.title + " | Dattopant Thengadi Ji | Bharatiya Mazdoor Sangh";
      var prev = S[(idx + S.length - 1) % S.length], next = S[(idx + 1) % S.length];
      root.innerHTML = '<div class="stgrid"><article class="post"><p><a href="index.html">← Home</a></p><span class="eyebrow dk">' + esc(s.tag) + " · Week " + s.week + " of " + S.length + (idx === cur ? " · This week" : "") + "</span><h1>" + esc(s.title) + '</h1><p class="lead2">' + esc(s.summary) + '</p><div class="md">' + md(s.body) + '</div><h3>Relevant links</h3>' + thLinks(s) + '<p class="stnav"><a class="btn ghost" href="story.html?w=' + prev.week + '">← ' + esc(prev.title) + '</a><a class="btn" href="story.html?w=' + next.week + '">' + esc(next.title) + ' →</a></p></article><aside>' + thPhoto(t) + '<h2 class="thname notranslate" translate="no">' + esc(t.name_hi) + "<small>" + esc(t.name) + "<br>" + esc(t.years) + '</small></h2><blockquote class="thsl"><p class="hi notranslate" translate="no">' + esc(t.slogan_hi) + "</p><p>“" + (t.slogan_en || []).map(esc).join(". ") + '.”</p></blockquote><p class="note">A new story is shown every week (Monday, IST). The ' + S.length + ' stories cover six months and are then repeated from the first.</p></aside></div><section id="all"><h2>All ' + S.length + ' stories</h2><ol class="starch">' + S.map(function (x, i) { return '<li class="' + (i === cur ? "now" : "") + '"><a href="story.html?w=' + x.week + '"><b>' + x.week + "</b> " + esc(x.title) + (i === cur ? " <em>this week</em>" : "") + "</a></li>"; }).join("") + "</ol></section>";
    },
    gallery: function () {
      var items = sorted((data.gallery || {}).items);
      $("#mason").innerHTML = items.map(function (x, i) { return '<figure data-i="' + i + '" tabindex="0"><img loading="lazy" src="' + esc(x.src) + '" alt="' + esc(x.caption) + '" onerror="this.parentNode.remove()"><figcaption>' + esc(x.caption) + "</figcaption></figure>"; }).join("") || '<p class="empty">No photos yet.</p>';
      var lb = $("#lb");
      function open(i) { var x = items[i]; if (!x) return; $("#lbImg").src = x.src; $("#lbCap").textContent = x.caption + (x.date ? " — " + fmtDate(x.date, true) : ""); lb.classList.add("on"); }
      $("#mason").addEventListener("click", function (e) { var f = e.target.closest("figure"); if (f) open(+f.getAttribute("data-i")); });
      $("#mason").addEventListener("keydown", function (e) { if (e.key === "Enter") { var f = e.target.closest("figure"); if (f) open(+f.getAttribute("data-i")); } });
      $("#lbX").onclick = function () { lb.classList.remove("on"); };
      lb.addEventListener("click", function (e) { if (e.target === lb) lb.classList.remove("on"); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("on"); });
    }
  };

  var page = document.body.getAttribute("data-page");
  load(page === "home" ? ["site", "press", "leaders", "structure", "federations", "gallery", "videos", "blogs", "ministers"].concat(memOn() ? ["notices"] : []) : ["site", "press", "leaders", "structure", "federations", "gallery", "videos", "blogs", "thengadi", "notices", "downloads", "kks"]).then(function () {
    shell(); appShell(); lightEmbeds(); if (pages[page]) pages[page](); applyTranslate();
  });
})();
