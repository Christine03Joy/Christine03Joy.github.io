// =====================================================================
//  Portfolio scripts
//  1. Click any gallery image to see it larger (Esc or click to close).
//  2. Owner-only "Show originals" button for blurred student photos.
//     - Visitors only ever receive the blurred photos.
//     - The clear originals are stored locked (encrypted) in assets/private/
//       and can only be opened with the owner's password.
//     - The button appears only if you open a page with #owner at the end
//       of the address, e.g.  .../esl.html#owner  (remembered on that device).
// =====================================================================

document.addEventListener("DOMContentLoaded", function () {
  setupLightbox();
  setupOwnerUnlock();
  setupTyping();
  setupReveal();
  setupCounters();
  setupMenu();
  setupWeChat();
  setupFaqToggle();
  setupTheme();
});

// Day / night mode: a button in the menu bar. The choice is remembered on the visitor's device.
// Default is day (light) mode. The page starts in the saved mode via a tiny script in each page's <head>.
function setupTheme() {
  var nav = document.querySelector("nav .container");
  if (!nav) return;
  var root = document.documentElement;
  var b = document.createElement("button");
  b.type = "button"; b.className = "theme-toggle";
  b.innerHTML = '<svg class="moon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
    '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
  nav.appendChild(b);
  function label() {
    var dark = root.getAttribute("data-theme") === "dark";
    b.setAttribute("aria-label", dark ? "Switch to day mode" : "Switch to night mode");
    b.title = dark ? "Day mode" : "Night mode";
  }
  label();
  b.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.classList.add("theme-anim");
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    label();
    setTimeout(function () { root.classList.remove("theme-anim"); }, 450);
  });
}

// FAQ: questions stay hidden until the visitor clicks "View FAQs".
function setupFaqToggle() {
  document.querySelectorAll(".faq-section").forEach(function (sec) {
    var list = sec.querySelector(".faq-list");
    if (!list) return;
    var count = list.querySelectorAll(".faq-item").length;
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "btn btn-primary faq-toggle";
    btn.setAttribute("aria-expanded", "false");
    var label = function (open) { return (open ? "Hide FAQs" : "View FAQs (" + count + ")") + ' <span class="faq-arrow">&#9662;</span>'; };
    btn.innerHTML = label(false);
    list.classList.add("faq-collapsed");
    list.before(btn);
    btn.addEventListener("click", function () {
      var open = list.classList.toggle("faq-collapsed") === false;
      btn.setAttribute("aria-expanded", open);
      btn.innerHTML = label(open);
      btn.classList.toggle("open", open);
      if (!open) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

// WeChat button: shows the QR code in a popup. To change it, replace assets/wechat-qr.png.
function setupWeChat() {
  var btns = document.querySelectorAll("[data-wechat]");
  if (!btns.length) return;
  var m = document.createElement("div");
  m.className = "qr-modal";
  m.innerHTML = '<div class="qr-card"><button type="button" class="qr-close" aria-label="Close">&times;</button>' +
    '<h3>Add me on WeChat</h3><p>Open WeChat, tap <strong>+</strong> → <strong>Scan</strong>, and scan this code.</p>' +
    '<img alt="WeChat QR code"><p>On your phone? Take a screenshot, then scan it from your photos in WeChat.</p></div>';
  document.body.appendChild(m);
  btns.forEach(function (b) { b.addEventListener("click", function () { m.querySelector("img").src = b.dataset.wechat; m.classList.add("open"); }); });
  m.addEventListener("click", function (e) { if (e.target === m || e.target.classList.contains("qr-close")) m.classList.remove("open"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") m.classList.remove("open"); });
}

// Phone menu: a ☰ button that opens/closes the page links on small screens.
function setupMenu() {
  var nav = document.querySelector("nav"), ul = nav && nav.querySelector("ul");
  if (!ul) return;
  var b = document.createElement("button");
  b.className = "menu-toggle"; b.type = "button"; b.setAttribute("aria-label", "Menu"); b.innerHTML = "<span></span>";
  ul.before(b);
  b.addEventListener("click", function () { nav.classList.toggle("open"); });
  ul.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); }); });
}

var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Rotating job titles in the home banner. Edit the words in index.html (data-words="A|B|C").
function setupTyping() {
  var el = document.querySelector(".typing");
  if (!el || reduceMotion) return;
  var words = el.dataset.words.split("|"), w = 0, i = words[0].length, deleting = true;
  function tick() {
    var word = words[w];
    el.textContent = word.slice(0, i);
    if (deleting) {
      i--;
      if (i < 0) { deleting = false; w = (w + 1) % words.length; i = 0; }
      setTimeout(tick, i === word.length - 1 ? 1800 : 35);   // pause on full word, then erase fast
    } else {
      i++;
      if (i > words[w].length) { deleting = true; i = words[w].length; setTimeout(tick, 0); return; }
      setTimeout(tick, 70);
    }
  }
  setTimeout(tick, 2200);
}

// Cards, photos, and sections gently fade up as you scroll to them.
function setupReveal() {
  if (reduceMotion || !("IntersectionObserver" in window)) return;
  var items = document.querySelectorAll(".section-title, .card, .quote, .gallery figure, .job, .stat, .tag, .about, .privacy-note, .gallery-note, .why-card, .step");
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) {
    // small stagger for items in the same row/grid
    var sibs = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.transitionDelay = Math.min(sibs, 6) * 70 + "ms";
    el.classList.add("reveal");
    io.observe(el);
  });
}

// Numbers in the stats row count up (e.g. 0 → 14) when they come into view.
function setupCounters() {
  var nums = document.querySelectorAll(".stat strong");
  if (!nums.length || reduceMotion || !("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      var m = e.target.textContent.match(/^(\d+)(.*)$/);
      if (!m) return;                                // e.g. "LPT" stays as is
      var end = +m[1], suffix = m[2], start = performance.now();
      (function step(now) {
        var p = Math.min((now - start) / 1400, 1);
        e.target.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(step);
      })(start);
    });
  }, { threshold: 0.5 });
  nums.forEach(function (n) { io.observe(n); });
}

function setupLightbox() {
  var box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = '<img alt=""><p></p>';
  document.body.appendChild(box);

  document.querySelectorAll(".gallery figure").forEach(function (fig) {
    fig.addEventListener("click", function () {
      var img = fig.querySelector("img");
      var cap = fig.querySelector("figcaption");
      box.querySelector("img").src = img.src;
      box.querySelector("img").alt = img.alt;
      box.querySelector("p").textContent = cap ? cap.textContent : "";
      box.classList.add("open");
    });
  });

  box.addEventListener("click", function () { box.classList.remove("open"); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") box.classList.remove("open");
  });
}

// ---------- Owner unlock ----------

function setupOwnerUnlock() {
  var privateImgs = document.querySelectorAll("img[data-private]");
  if (!privateImgs.length) return;

  if (location.hash === "#owner") localStorage.setItem("portfolioOwner", "yes");
  if (localStorage.getItem("portfolioOwner") !== "yes") return;   // visitors never see the button

  var bar = document.createElement("div");
  bar.className = "owner-bar";
  bar.innerHTML =
    '<button type="button" class="btn btn-outline owner-btn">🔒 Show original photos</button>' +
    '<button type="button" class="owner-forget" title="Hide this button on this device">Hide owner button</button>' +
    '<span class="owner-msg"></span>';
  var firstGallery = privateImgs[0].closest("section").querySelector(".section-title");
  firstGallery.after(bar);

  var btn = bar.querySelector(".owner-btn");
  var msg = bar.querySelector(".owner-msg");
  var showing = false;

  bar.querySelector(".owner-forget").addEventListener("click", function () {
    localStorage.removeItem("portfolioOwner");
    sessionStorage.removeItem("portfolioPw");
    bar.remove();
  });

  btn.addEventListener("click", async function () {
    if (showing) {                                   // switch back to blurred
      privateImgs.forEach(function (img) { img.src = img.dataset.blurred; });
      showing = false;
      btn.textContent = "🔒 Show original photos";
      msg.textContent = "";
      return;
    }
    var pw = sessionStorage.getItem("portfolioPw") || prompt("Owner password:");
    if (!pw) return;
    msg.textContent = "Unlocking…";
    try {
      for (const img of privateImgs) {
        if (!img.dataset.blurred) img.dataset.blurred = img.getAttribute("src");
        const res = await fetch(img.dataset.private);
        if (!res.ok) throw new Error("missing " + img.dataset.private);
        const bytes = await decryptFile(new Uint8Array(await res.arrayBuffer()), pw);
        img.src = URL.createObjectURL(new Blob([bytes], { type: "image/jpeg" }));
      }
      sessionStorage.setItem("portfolioPw", pw);
      showing = true;
      btn.textContent = "🙈 Blur student photos again";
      msg.textContent = "Showing originals (only on this screen).";
    } catch (e) {
      sessionStorage.removeItem("portfolioPw");
      privateImgs.forEach(function (img) { if (img.dataset.blurred) img.src = img.dataset.blurred; });
      msg.textContent = String(e).indexOf("missing") > -1
        ? "Locked original not found: " + String(e).split("missing ")[1]
        : "Wrong password. Please try again.";
    }
  });
}

// File format (shared with tools/photo-privacy.html):
//   "PFE1" (4 bytes) | salt (16) | iv (16) | AES-256-CBC ciphertext
//   key = PBKDF2-SHA256(password, salt, 150000 iterations)
async function decryptFile(data, password) {
  var magic = String.fromCharCode(data[0], data[1], data[2], data[3]);
  if (magic !== "PFE1") throw new Error("not a locked photo");
  var salt = data.slice(4, 20), iv = data.slice(20, 36), body = data.slice(36);
  var baseKey = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  var key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: salt, iterations: 150000, hash: "SHA-256" },
    baseKey, { name: "AES-CBC", length: 256 }, false, ["decrypt"]);
  return crypto.subtle.decrypt({ name: "AES-CBC", iv: iv }, key, body);
}
