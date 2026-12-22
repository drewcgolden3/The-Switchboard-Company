/* Monterey-only sections, placed around the ones demo.js draws. */
(function () {
  var C = window.CLUB, X = C.extra;
  var app = document.getElementById("app");
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function list(a) { return "<ul>" + a.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>"; }
  function node(html) { var t = document.createElement("template"); t.innerHTML = html; return t.content.firstChild; }
  function before(ref, html) { app.insertBefore(node(html), ref); }
  var services = app.querySelector("#services"), about = app.querySelector("#about");

  before(services,
    '<section class="hours" aria-label="Opening hours"><div class="wrap">' + X.hours.map(function (h) {
      return '<div><h2>' + esc(h.name) + '</h2><dl>' + h.rows.map(function (r) {
        return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
      }).join("") + '</dl></div>';
    }).join("") + '</div></section>');

  /* Each by-appointment row links to the form with its topic chosen. */
  app.querySelectorAll(".service").forEach(function (row, i) {
    var topic = C.services.items[i].meta;
    var a = row.querySelector(".service__k");
    a.innerHTML = '<a href="#book" aria-label="Ask about ' + esc(topic) + '">Ask about this</a>';
    a.firstChild.addEventListener("click", function () {
      var sel = document.querySelector('#leadform select[name="topic"]');
      if (sel) sel.value = topic;
    });
  });

  var P = X.pool, G = X.gym, K = X.classes, F = X.family;
  before(about, '<section class="pool" id="pool"><div class="wrap"><div><h2>' + esc(P.title) + '</h2><p>' + esc(P.text) + '</p></div>' + list(P.rules) + '</div></section>');
  before(about, '<section class="floor" id="gym"><img src="' + G.image + '" alt="' + esc(G.alt) + '" loading="lazy"><div class="wrap"><div class="floor__head"><h2>' + esc(G.title) + '</h2><p>' + esc(G.text) + '</p></div>' +
    G.lists.map(function (l) { return '<div><h3>' + esc(l[0]) + '</h3>' + list(l[1]) + '</div>'; }).join("") + '</div></section>');
  before(about, '<section class="classes" id="classes"><div class="wrap"><div><h2>' + esc(K.title) + '</h2><p>' + esc(K.text) + '</p></div>' + list(K.list) + '</div></section>');
  before(about, '<section class="family" id="family"><div class="wrap"><img src="' + F.image + '" alt="' + esc(F.alt) + '" loading="lazy"><div><h2>' + esc(F.title) + '</h2><p>' + esc(F.text) + '</p><p class="family__note">' + esc(F.note) + '</p></div></div></section>');

  var call = document.querySelector(".hero__meta");
  if (call) call.innerHTML = 'Front desk <a href="tel:+12129968200">212.996.8200</a>';

  /* A link opened straight to a section lands there once these are in place. */
  if (location.hash) { var at = document.querySelector(location.hash); if (at) at.scrollIntoView(); }
})();
