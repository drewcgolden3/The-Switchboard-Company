/* Signature Fitness: immersive film + 3D tour section, injected after the hero. */
(function () {
  var hero = document.querySelector(".hero");
  if (!hero) return;
  var VIDEO = "ztTNFIKdkVM";
  var TOUR = "https://my.mpskin.com/en/tour/1fgrmawny";

  var css = document.createElement("style");
  css.textContent =
    ".watch{background:#0d0d0d;color:#fff;padding:clamp(56px,8vw,110px) 0;position:relative;overflow:hidden}" +
    ".watch::before{content:'';position:absolute;inset:0;background:radial-gradient(900px 400px at 85% -10%,rgba(228,28,45,.28),transparent 70%);pointer-events:none}" +
    ".watch .wrap{position:relative}" +
    ".watch__head{max-width:720px;margin-bottom:34px}" +
    ".watch__head h2{font-size:clamp(38px,6vw,72px);line-height:.95;margin-top:10px}" +
    ".watch__head p{color:rgba(255,255,255,.72);font-size:18px;margin:16px 0 0}" +
    ".watch .eyebrow{color:#ff5b69}" +
    ".film{position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#000;box-shadow:0 40px 90px -30px rgba(228,28,45,.45);border:1px solid rgba(255,255,255,.1)}" +
    ".film iframe,.tourbox iframe{position:absolute;inset:0;width:100%;height:100%;border:0}" +
    ".stills{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:10px}" +
    ".stills figure{margin:0;border-radius:10px;overflow:hidden;aspect-ratio:16/9}" +
    ".stills img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(1.05)}" +
    ".film-cap{color:rgba(255,255,255,.55);font-size:13px;margin:12px 2px 0}" +
    ".tour{display:grid;grid-template-columns:1fr 1.5fr;gap:clamp(20px,4vw,48px);align-items:center;margin-top:clamp(48px,7vw,90px)}" +
    ".tour h3{font-size:clamp(30px,4vw,48px);line-height:1}" +
    ".tour p{color:rgba(255,255,255,.72);margin:14px 0 22px}" +
    ".tour__links{display:flex;gap:12px;flex-wrap:wrap;align-items:center}" +
    ".tour__links a.alt{color:#fff;opacity:.8;font-size:14px;text-decoration:underline;text-underline-offset:3px}" +
    ".tourbox{position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.1);background:#000}" +
    ".tourbox>button{position:absolute;inset:0;width:100%;border:0;padding:0;cursor:pointer;background:#000 url(img/tour.jpg) center/cover;display:grid;place-items:center;color:#fff;font:inherit}" +
    ".tourbox>button::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.55))}" +
    ".tourbox>button span{position:relative;display:inline-flex;align-items:center;gap:10px;background:var(--accent);padding:14px 24px;border-radius:999px;font-weight:700;letter-spacing:.02em;transition:transform .25s}" +
    ".tourbox>button:hover span{transform:scale(1.05)}" +
    "@media(max-width:820px){.tour{grid-template-columns:1fr}.stills{grid-template-columns:1fr 1fr 1fr}}";
  document.head.appendChild(css);

  var sec = document.createElement("section");
  sec.className = "watch";
  sec.id = "watch";
  sec.innerHTML =
    '<div class="wrap">' +
      '<div class="watch__head"><div class="eyebrow">Film &amp; 3D tour</div>' +
      '<h2>Watch it. Then walk it.</h2>' +
      '<p>Meet the people behind Signature in the club\'s own film, then step through the front door in 3D, from wherever you are.</p></div>' +
      '<div class="film"><iframe src="https://www.youtube-nocookie.com/embed/' + VIDEO + '?rel=0&modestbranding=1" title="Signature Fitness Gym Belleville, NJ" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>' +
      '<div class="stills"><figure><img src="img/film2.jpg" alt="A team member in the Signature Fitness film" loading="lazy"></figure>' +
      '<figure><img src="img/film1.jpg" alt="Juice bar team member in the film" loading="lazy"></figure>' +
      '<figure><img src="img/film3.jpg" alt="A trainer in the film" loading="lazy"></figure></div>' +
      '<p class="film-cap">Stills from the Signature Fitness film.</p>' +
      '<div class="tour"><div><div class="eyebrow">3D virtual tour</div><h3>Step inside, any hour.</h3>' +
      '<p>Look around the facility at your own pace, then book a visit in person or ask the chat anything you spotted.</p>' +
      '<div class="tour__links"><a class="btn" href="#book">Book a visit</a><a class="alt" href="' + TOUR + '" target="_blank" rel="noopener">Open the tour full screen</a></div></div>' +
      '<div class="tourbox" id="tourbox"><button type="button" aria-label="Start the 3D virtual tour"><span>Start the 3D tour</span></button></div></div>' +
    '</div>';
  var next = hero.nextElementSibling;
  hero.parentNode.insertBefore(sec, next);

  document.querySelector("#tourbox button").addEventListener("click", function () {
    var box = document.getElementById("tourbox");
    box.innerHTML = '<iframe src="' + TOUR + '" title="Signature Fitness 3D virtual tour" allow="fullscreen; xr-spatial-tracking; gyroscope; accelerometer" allowfullscreen></iframe>';
  });
})();
