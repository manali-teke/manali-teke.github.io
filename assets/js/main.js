/* Builds every page from content.js. You normally don't need to edit this file. */
(function () {
  "use strict";

  var S = window.SITE;
  var main = document.getElementById("main");
  if (!S) {
    main.innerHTML = '<p class="load-error">content.js could not be loaded. It probably has a missing comma or quote. Open the browser console (F12) to see the line number.</p>';
    return;
  }

  /* ---------------- helpers ---------------- */
  var P = S.profile || {};
  var SET = S.settings || {};
  var page = document.body.getAttribute("data-page") || "about";
  var fullName = (P.firstName || "") + " " + (P.lastName || "");

  function has(v) { return Array.isArray(v) ? v.length > 0 : !!(v && String(v).trim()); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function isExt(u) { return /^https?:\/\//.test(u); }
  function link(url, label, cls, title) {
    return '<a href="' + esc(url) + '"' + (cls ? ' class="' + cls + '"' : "") + (title ? ' title="' + esc(title) + '" aria-label="' + esc(title) + '"' : "") +
      (isExt(url) || /\.pdf$/i.test(url) ? ' target="_blank" rel="noopener"' : "") + ">" + label + "</a>";
  }
  function maybeLink(url, label) { return has(url) ? link(url, label) : label; }
  function ul(items, cls) { return has(items) ? '<ul class="' + (cls || "") + '">' + items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : ""; }
  function pubById(id) { return (S.publications || []).filter(function (p) { return p.id === id; })[0]; }
  function placeholder(label, path, cls) {
    if (!SET.showPlaceholders) return "";
    return '<div class="placeholder ' + (cls || "") + '"><span>' + esc(label) + (path ? "<br><code>" + esc(path) + "</code>" : "") + "</span></div>";
  }
  function pageTitle(title, desc) {
    return '<header class="post-header"><h1 class="post-title">' + title + "</h1>" + (has(desc) ? '<p class="post-description">' + desc + "</p>" : "") + "</header>";
  }

  var LABELS = {
    pdf: "PDF", doi: "DOI", preprint: "Preprint", arxiv: "arXiv", code: "Code", demo: "Demo", video: "Video",
    slides: "Slides", poster: "Poster", website: "Website", data: "Data", thesis: "Thesis"
  };
  var SOCIAL = {
    email:   ["fa-solid fa-envelope", "Email"],
    scholar: ["ai ai-google-scholar", "Google Scholar"],
    orcid:   ["ai ai-orcid", "ORCID"],
    github:  ["fa-brands fa-github", "GitHub"],
    linkedin:["fa-brands fa-linkedin", "LinkedIn"],
    bluesky: ["fa-brands fa-bluesky", "Bluesky"],
    twitter: ["fa-brands fa-x-twitter", "X"],
    cv:      ["ai ai-cv", "CV"]
  };
  function socialIcons() {
    var L = P.links || {};
    var items = [];
    if (has(P.email)) items.push(["email", "mailto:" + P.email]);
    ["scholar", "orcid", "github", "linkedin", "bluesky", "twitter"].forEach(function (k) { if (has(L[k])) items.push([k, L[k]]); });
    if (has(P.cv)) items.push(["cv", P.cv]);
    return '<div class="social">' + items.map(function (it) {
      return link(it[1], '<i class="' + SOCIAL[it[0]][0] + '" aria-hidden="true"></i>', "", SOCIAL[it[0]][1]);
    }).join("") + "</div>";
  }

  /* ---------------- header / nav ---------------- */
  var TABS = [
    ["about", "index.html", "about"],
    ["publications", "publications.html", "publications"],
    ["research", "research.html", "research"],
    ["experience", "experience.html", "experience"],
    ["teaching", "teaching.html", "teaching"]
  ];
  var activeTab = page === "project" ? "research" : page;
  document.getElementById("site-header").innerHTML =
    '<nav class="navbar" aria-label="Main"><div class="container nav-inner">' +
    '<a class="brand' + (page === "about" ? " brand-hidden" : "") + '" href="index.html"><span class="first">' + esc(P.firstName) + "</span> " + esc(P.lastName) + "</a>" +
    '<div class="nav-links">' + TABS.map(function (t) {
      return '<a href="' + t[1] + '"' + (t[0] === activeTab ? ' class="active" aria-current="page"' : "") + ">" + t[2] + "</a>";
    }).join("") +
    (has(P.cv) ? '<a href="' + esc(P.cv) + '" target="_blank" rel="noopener">cv</a>' : "") +
    "</div></div></nav>";

  /* ---------------- theme (auto / light / dark) ---------------- */
  var THEMES = [["auto", "fa-solid fa-circle-half-stroke", "Auto"], ["light", "fa-solid fa-sun", "Light"], ["dark", "fa-solid fa-moon", "Dark"]];

  function storedTheme() {
    var t = null;
    try { t = localStorage.getItem("theme"); } catch (e) {}
    return t === "light" || t === "dark" ? t : "auto";
  }
  function setTheme(t) {
    if (t === "light" || t === "dark") {
      document.documentElement.setAttribute("data-theme", t);
      try { localStorage.setItem("theme", t); } catch (e) {}
    } else {
      document.documentElement.removeAttribute("data-theme");
      try { localStorage.removeItem("theme"); } catch (e) {}
    }
    markTheme();
  }
  function markTheme() {
    var cur = storedTheme();
    document.querySelectorAll("[data-theme-set]").forEach(function (b) {
      var on = b.getAttribute("data-theme-set") === cur;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  /* ---------------- footer / contact ---------------- */
  (function () {
    var C = S.contact || {};
    document.getElementById("site-footer").innerHTML =
      '<div class="container footer-inner">' +
      socialIcons() +
      '<p class="contact-line">' + (has(P.email) ? link("mailto:" + P.email, esc(P.email)) : "") +
      (has(C.office) ? "<br>" + C.office : "") + "</p>" +
      (has(C.note) ? '<p class="contact-note">' + C.note + "</p>" : "") +
      '<p class="copyright">© Copyright ' + new Date().getFullYear() + " " + esc(fullName) +
      (has(SET.lastUpdated) ? ". Last updated " + esc(SET.lastUpdated) + "." : ".") + "</p>" +
      '<div class="theme-switch" role="group" aria-label="Color theme">' +
      THEMES.map(function (t) {
        return '<button type="button" class="btn theme-btn" data-theme-set="' + t[0] + '">' +
          '<i class="' + t[1] + '" aria-hidden="true"></i> ' + t[2] + "</button>";
      }).join("") + "</div>" +
      "</div>";
    markTheme();
  })();

  /* ---------------- publication entry (al-folio style) ---------------- */
  function pubEntry(p) {
    var me = P.authorNames || [];
    var authors = (p.authors || []).map(function (n) {
      return me.indexOf(n) >= 0 ? '<em class="me">' + esc(n) + "</em>" : esc(n);
    }).join(", ");
    var L = p.links || {};
    var btns = [];
    if (has(L.doi)) btns.push(link(L.doi, "DOI", "btn"));
    Object.keys(L).forEach(function (k) { if (k !== "doi" && has(L[k])) btns.push(link(L[k], LABELS[k] || k, "btn")); });
    if (has(p.bibtex)) btns.push('<button class="btn" data-bib="' + esc(p.id) + '" aria-expanded="false">Bib</button>');
    return '<li class="pub" id="' + esc(p.id) + '">' +
      '<div class="pub-body">' +
      '<div class="pub-title">' + esc(p.title) + "</div>" +
      '<div class="pub-author">' + authors + "</div>" +
      '<div class="periodical"><em>' + p.venue + "</em>" + (p.status === "published" && has(p.year) ? ", " + esc(p.year) : "") + "</div>" +
      (has(p.summary) ? '<p class="pub-summary">' + p.summary + "</p>" : "") +
      (btns.length ? '<div class="links">' + btns.join("") + "</div>" : "") +
      (has(p.bibtex) ? '<div class="bibtex" id="bib-' + esc(p.id) + '" hidden><pre>' + esc(p.bibtex) + '</pre><button class="btn copy" data-copy="' + esc(p.id) + '">Copy</button></div>' : "") +
      "</div></li>";
  }

  /* ================================================================
     ABOUT (home)
     ================================================================ */
  function renderAbout() {
    var A = S.about || {};
    var photo = has(P.photo)
      ? '<img src="' + esc(P.photo) + '" alt="Photo of ' + esc(fullName) + '">'
      : (SET.showPlaceholders ? placeholder("Your photo", "assets/img/profile.jpg", "photo-ph") : "");
    var html =
      '<header class="post-header">' +
      '<h1 class="post-title name"><span class="first">' + esc(P.firstName) + "</span> " + esc(P.lastName) +
      (has(P.pronouns) ? ' <span class="pronouns">(' + esc(P.pronouns) + ")</span>" : "") + "</h1>" +
      '<p class="post-description">' + (P.subtitle || "") + "</p></header>" +
      '<article class="about">' +
      (photo ? '<figure class="profile">' + photo + (has(P.photoCaption) ? '<figcaption class="more-info">' + P.photoCaption + "</figcaption>" : "") + "</figure>" : "") +
      '<div class="bio">' + (A.bio || []).map(function (p) { return "<p>" + p + "</p>"; }).join("") +
      (has(A.seeking) ? '<p class="seeking">' + A.seeking + "</p>" : "") + "</div>" +
      "</article>";

    var news = S.news || [];
    if (has(news)) {
      var n = SET.newsShown || 5;
      html += '<section class="news"><h2><a href="#news" id="news">news</a></h2><table>' +
        news.map(function (x, i) {
          return "<tr" + (i >= n ? ' class="extra" hidden' : "") + '><th scope="row">' + esc(x.date) + "</th><td>" + x.text + "</td></tr>";
        }).join("") + "</table>" +
        (news.length > n ? '<button class="btn more" data-toggle-news aria-expanded="false">Show all news</button>' : "") + "</section>";
    }

    main.innerHTML = html;
  }

  /* ================================================================
     PUBLICATIONS
     ================================================================ */
  function renderPublications() {
    var pubs = S.publications || [];
    var html = pageTitle("publications", "Peer-reviewed papers and work under review, each with a short summary." +
      (has(P.links && P.links.scholar) ? " The full list is on " + link(P.links.scholar, "Google Scholar") + "." : ""));
    var groups = [];
    var years = [];
    pubs.filter(function (p) { return p.status === "published"; }).forEach(function (p) { if (years.indexOf(p.year) < 0) years.push(p.year); });
    years.sort().reverse().forEach(function (y) {
      groups.push([y, pubs.filter(function (p) { return p.status === "published" && p.year === y; })]);
    });
    var pre = pubs.filter(function (p) { return p.status === "preprint"; });
    var review = pubs.filter(function (p) { return p.status === "review"; });
    if (pre.length) groups.push(["preprints", pre]);
    if (review.length) groups.push(["under review", review]);
    html += '<div class="publications">' + groups.map(function (g) {
      return '<h2 class="year">' + esc(g[0]) + '</h2><ol class="bibliography">' + g[1].map(pubEntry).join("") + "</ol>";
    }).join("") + "</div>";
    main.innerHTML = html;
  }

  /* ================================================================
     RESEARCH (project cards)
     ================================================================ */
  function renderResearch() {
    var R = S.research || [];
    var html = pageTitle("research", "Projects I'm working on or have worked on. Select a project to read more.");
    html += '<div class="projects">' + R.map(function (r) {
      var img = has(r.image) ? '<img src="' + esc(r.image) + '" alt="" loading="lazy">' : placeholder("Add a figure", "assets/img/" + r.id + ".png", "card-ph");
      return '<a class="card" href="project.html?id=' + encodeURIComponent(r.id) + '">' + img +
        '<div class="card-body"><h2 class="card-title">' + esc(r.title) + "</h2>" +
        '<p class="card-text">' + r.description + "</p>" +
        (has(r.status) ? '<p class="card-meta">' + esc(r.status) + "</p>" : "") +
        "</div></a>";
    }).join("") + "</div>";
    main.innerHTML = html;
  }

  /* ================================================================
     PROJECT DETAIL (project.html?id=...)
     ================================================================ */
  function renderProject() {
    var id = new URLSearchParams(location.search).get("id");
    var r = (S.research || []).filter(function (x) { return x.id === id; })[0];
    if (!r) {
      main.innerHTML = pageTitle("Project not found", 'Check the link, or go back to the ' + link("research.html", "research page") + ".");
      return;
    }
    document.title = r.title + " | " + fullName;
    var img = has(r.image) ? '<figure class="project-figure"><img src="' + esc(r.image) + '" alt="' + esc(r.title) + '"></figure>'
      : placeholder("Add a figure or screenshot", "assets/img/" + r.id + ".png", "project-figure");
    var papers = (r.papers || []).map(pubById).filter(Boolean);
    var L = r.links || {};
    var btns = Object.keys(L).filter(function (k) { return has(L[k]); }).map(function (k) { return link(L[k], LABELS[k] || k, "btn"); });
    var html =
      '<p class="back">' + link("research.html", "All research") + "</p>" +
      pageTitle(esc(r.title), r.description) +
      '<p class="project-meta">' + [esc(r.status), has(r.role) ? "Role: " + esc(r.role) : ""].filter(has).join("<br>") + "</p>" +
      img +
      '<div class="project-body">' +
      (has(r.problem) ? "<h2>The problem</h2><p>" + r.problem + "</p>" : "") +
      (has(r.approach) ? "<h2>What I did</h2>" + ul(r.approach) : "") +
      (has(r.findings) ? "<h2>What we found</h2>" + ul(r.findings) : "") +
      (has(r.tags) ? '<ul class="tags">' + r.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "") +
      (btns.length ? '<div class="links">' + btns.join("") + "</div>" : "") +
      "</div>" +
      (papers.length ? '<section class="publications"><h2>related publications</h2><ol class="bibliography">' + papers.map(pubEntry).join("") + "</ol></section>" : "");
    main.innerHTML = html;
  }

  /* ================================================================
     TEACHING
     ================================================================ */
  function entries(items) {
    return '<ul class="entries">' + items.map(function (t) {
      return '<li><div class="entry-date"><span class="date-badge">' + esc(t.dates) + "</span></div><div>" +
        '<div class="entry-title">' + esc(t.role || t.title) + "</div>" +
        (has(t.org) ? '<div class="entry-org">' + t.org + "</div>" : "") +
        (has(t.text) ? '<p class="entry-text">' + t.text + "</p>" : "") +
        (has(t.courses) ? ul(t.courses, "entry-list") : "") +
        (has(t.details) ? ul(t.details, "entry-list") : "") +
        (has(t.points) ? ul(t.points, "entry-list") : "") +
        "</div></li>";
    }).join("") + "</ul>";
  }
  function renderTeaching() {
    var html = pageTitle("teaching", "Teaching, mentoring, and outreach.");
    if (has(S.teaching)) html += '<section class="cv-section"><h2>Teaching</h2>' + entries(S.teaching) + "</section>";
    if (has(S.outreach)) html += '<section class="cv-section"><h2>Mentoring & outreach</h2>' + entries(S.outreach) + "</section>";
    main.innerHTML = html;
  }

  /* ================================================================
     EXPERIENCE
     ================================================================ */
  function renderExperience() {
    var html = pageTitle("experience", "Research and industry experience outside my PhD lab.");
    if (has(S.experience)) html += '<section class="cv-section">' + entries(S.experience) + "</section>";
    main.innerHTML = html;
  }

  /* ---------------- route ---------------- */
  var R = { about: renderAbout, publications: renderPublications, research: renderResearch, project: renderProject, teaching: renderTeaching, experience: renderExperience };
  try { (R[page] || renderAbout)(); }
  catch (e) { console.error(e); main.innerHTML = '<p class="load-error">Something in content.js could not be displayed: ' + esc(e.message) + "</p>"; }

  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) setTimeout(function () { target.scrollIntoView(); }, 0);
  }

  /* ---------------- interactions ---------------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("button");
    if (!t) return;
    if (t.hasAttribute("data-theme-set")) { setTheme(t.getAttribute("data-theme-set")); return; }
    if (t.hasAttribute("data-toggle-news")) {
      var open = t.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".news .extra").forEach(function (r) { r.hidden = open; });
      t.setAttribute("aria-expanded", String(!open));
      t.textContent = open ? "Show all news" : "Show less";
    }
    if (t.hasAttribute("data-bib")) {
      var box = document.getElementById("bib-" + t.getAttribute("data-bib"));
      box.hidden = !box.hidden;
      t.setAttribute("aria-expanded", String(!box.hidden));
    }
    if (t.hasAttribute("data-copy")) {
      var p = pubById(t.getAttribute("data-copy"));
      if (p && navigator.clipboard) navigator.clipboard.writeText(p.bibtex).then(function () {
        t.textContent = "Copied"; setTimeout(function () { t.textContent = "Copy"; }, 1500);
      });
    }
  });
})();
