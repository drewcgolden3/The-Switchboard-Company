/* Riverside demo add-ons: the club's own video as an interactive hero, and
   membership cards that connect straight to the club's own online signup. */
(function () {
  var C = window.CLUB, id = C.videoId, join = C.signupUrl;
  var hero = document.querySelector(".hero");
  if (!hero) return;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var q = function (s, r) { return (r || document).querySelector(s); };

  // Hero video, muted and looping behind the headline.
  if (!reduced) {
    var wrap = document.createElement("div");
    wrap.className = "rv-bg";
    wrap.innerHTML = '<iframe title="Riverside Health & Fitness Center video" tabindex="-1" aria-hidden="true" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" ' +
      'src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&mute=1&controls=0&loop=1&playlist=' + id + '&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1"></iframe>';
    var slot = q(".hero__img", hero);
    slot.appendChild(wrap);
  }

  // Primary hero button goes straight to online signup; add a watch-with-sound button.
  var actions = q(".hero__actions", hero);
  var primary = q("a.btn", actions);
  primary.href = join; primary.target = "_blank"; primary.rel = "noopener";
  var watch = document.createElement("button");
  watch.type = "button"; watch.className = "btn btn--ghost rv-watch";
  watch.innerHTML = "&#9654;&nbsp; Watch with sound";
  actions.appendChild(watch);

  var modal = document.createElement("div");
  modal.className = "rv-modal"; modal.hidden = true;
  modal.innerHTML = '<div class="rv-modal__box"><button type="button" class="rv-modal__x" aria-label="Close video">&times;</button>' +
    '<div class="rv-modal__frame"></div>' +
    '<div class="rv-modal__bar"><span>Take a look inside Riverside</span><a class="btn" href="' + join + '" target="_blank" rel="noopener">Join online</a></div></div>';
  document.body.appendChild(modal);
  var frame = q(".rv-modal__frame", modal);
  function open() { frame.innerHTML = '<iframe title="Riverside Health & Fitness Center video" allow="autoplay; encrypted-media; fullscreen" allowfullscreen src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1"></iframe>'; modal.hidden = false; document.body.style.overflow = "hidden"; }
  function close() { modal.hidden = true; frame.innerHTML = ""; document.body.style.overflow = ""; }
  watch.addEventListener("click", open);
  modal.addEventListener("click", function (e) { if (e.target === modal || e.target.className === "rv-modal__x") close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) close(); });

  // Offer banner and nav button: join online.
  [].forEach.call(document.querySelectorAll('.nav a.btn, .offer a.btn, [class*="offer"] a.btn'), function (a) {
    a.href = join; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Join online";
  });

  // Membership cards: each plan gets a join button.
  [].forEach.call(document.querySelectorAll("#pricing .price-group"), function (g) {
    var name = (q("h3", g) || {}).textContent || "";
    var a = document.createElement("a");
    a.className = "btn rv-join"; a.href = join; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = "Join " + name + " online";
    g.appendChild(a);
  });
  var fine = q("#pricing .wrap");
  if (fine) {
    var tour = document.createElement("p");
    tour.className = "rv-tour";
    tour.innerHTML = 'Rather see it first? <a href="#book">Book a tour</a> or call <a href="tel:9088508778">908-850-8778</a>.';
    fine.appendChild(tour);
  }
})();
