/* =========================================================
   SCRIPT.JS — HUT RI KE-81 SMK NEGERI 1 ADIWERNA
   Semua logika interaktif situs: preloader, navbar, hero,
   countdown, galeri + lightbox, budaya (tabs), kuis merdeka,
   scroll-reveal, dan efek kembang api perayaan.
   Ditulis dalam vanilla JS, tanpa dependensi eksternal.
   ========================================================= */

(function () {
  "use strict";

  /* ---------------------------------------------------------
     0. UTIL
  --------------------------------------------------------- */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const pad2 = (n) => String(Math.max(0, n)).padStart(2, "0");

  /* ---------------------------------------------------------
     1. PRELOADER
  --------------------------------------------------------- */
  window.addEventListener("load", () => {
    const pre = $("#preloader");
    if (!pre) return;
    setTimeout(() => pre.classList.add("done"), 500);
  });
  // Jaring pengaman: jika event 'load' lambat/tak terpicu, tetap sembunyikan.
  setTimeout(() => {
    const pre = $("#preloader");
    if (pre) pre.classList.add("done");
  }, 3500);

  /* ---------------------------------------------------------
     2. NAVBAR: toggle mobile, active link, progress bar
  --------------------------------------------------------- */
  const navToggle = $("#navToggle");
  const navLinks = $("#navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    $$(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const sections = $$("section[id]");
  const navLinkEls = $$(".nav-link");
  const navProgress = $("#navProgress");

  function onScrollNav() {
    // progress bar
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (navProgress) navProgress.style.width = pct + "%";

    // active section highlight
    let currentId = sections.length ? sections[0].id : "";
    const probe = scrollTop + window.innerHeight * 0.3;
    sections.forEach((sec) => {
      if (sec.offsetTop <= probe) currentId = sec.id;
    });
    navLinkEls.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  }
  document.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  /* ---------------------------------------------------------
     3. SCROLL REVEAL (IntersectionObserver)
  --------------------------------------------------------- */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    $$(".reveal-up").forEach((el) => io.observe(el));
  } else {
    $$(".reveal-up").forEach((el) => el.classList.add("in"));
  }

  /* ---------------------------------------------------------
     4. COUNTDOWN MENUJU HUT RI BERIKUTNYA (17 Agustus)
  --------------------------------------------------------- */
  function getNextIndependenceDay(now) {
    const year = now.getFullYear();
    let target = new Date(year, 7, 17, 0, 0, 0); // bulan 7 = Agustus (0-index)
    if (now.getTime() >= target.getTime()) {
      target = new Date(year + 1, 7, 17, 0, 0, 0);
    }
    return target;
  }
  function getPreviousIndependenceDay(nextDate) {
    return new Date(nextDate.getFullYear() - 1, 7, 17, 0, 0, 0);
  }

  const cdHari = $("#cdHari"), cdJam = $("#cdJam"), cdMenit = $("#cdMenit"), cdDetik = $("#cdDetik");
  const countdownNote = $("#countdownNote");
  const milestoneFill = $("#milestoneFill");
  const lastAnnivEl = $("#lastAnniv");
  const nextAnnivEl = $("#nextAnniv");
  const heroNumberEl = $("#heroNumber");

  const BULAN_ID = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  function formatTanggalID(d){
    return d.getDate() + " " + BULAN_ID[d.getMonth()] + " " + d.getFullYear();
  }

  function tickCountdown() {
    const now = new Date();
    const next = getNextIndependenceDay(now);
    const prev = getPreviousIndependenceDay(next);
    const editionNumber = next.getFullYear() - 1945;

    const diff = next.getTime() - now.getTime();
    const totalRange = next.getTime() - prev.getTime();
    const elapsed = now.getTime() - prev.getTime();
    const pct = Math.min(100, Math.max(0, (elapsed / totalRange) * 100));

    const oneSecond = 1000, oneMinute = 60 * oneSecond, oneHour = 60 * oneMinute, oneDay = 24 * oneHour;
    const hari = Math.floor(diff / oneDay);
    const jam = Math.floor((diff % oneDay) / oneHour);
    const menit = Math.floor((diff % oneHour) / oneMinute);
    const detik = Math.floor((diff % oneMinute) / oneSecond);

    if (cdHari) cdHari.textContent = pad2(hari);
    if (cdJam) cdJam.textContent = pad2(jam);
    if (cdMenit) cdMenit.textContent = pad2(menit);
    if (cdDetik) cdDetik.textContent = pad2(detik);
    if (milestoneFill) milestoneFill.style.width = pct.toFixed(2) + "%";
    if (lastAnnivEl) lastAnnivEl.textContent = formatTanggalID(prev) + " (ke-" + (prev.getFullYear() - 1945) + ")";
    if (nextAnnivEl) nextAnnivEl.textContent = formatTanggalID(next) + " (ke-" + editionNumber + ")";
    if (countdownNote) {
      countdownNote.textContent =
        hari === 0 && jam === 0 && menit === 0 && detik <= 1
          ? "🎉 Selamat Hari Kemerdekaan Indonesia! Dirgahayu Republik Indonesia!"
          : "Menuju HUT RI ke-" + editionNumber + " pada " + formatTanggalID(next) + ".";
    }
    if (heroNumberEl) heroNumberEl.textContent = String(prev.getFullYear() - 1945);
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  /* ---------------------------------------------------------
     5. GALERI NUSANTARA (render kartu + lightbox)
  --------------------------------------------------------- */
  const galleryGrid = $("#galleryGrid");
  if (galleryGrid && Array.isArray(window.LANDMARKS)) {
    window.LANDMARKS.forEach((item, idx) => {
      const card = document.createElement("figure");
      card.className = "gallery-card";
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", "Lihat foto " + item.name);
      card.dataset.index = String(idx);
      card.innerHTML =
        '<img src="' + item.img + '" alt="' + item.name + ', ' + item.province + '" loading="lazy">' +
        '<figcaption class="gallery-overlay">' +
          '<span class="prov">' + item.province + '</span>' +
          '<h3>' + item.name + '</h3>' +
          '<p>' + item.desc + '</p>' +
        '</figcaption>';
      galleryGrid.appendChild(card);
    });
  }

  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightboxImg");
  const lightboxCaption = $("#lightboxCaption");
  const lightboxClose = $("#lightboxClose");

  function openLightbox(idx) {
    const item = window.LANDMARKS[idx];
    if (!item || !lightbox) return;
    lightboxImg.src = item.img;
    lightboxImg.alt = item.name;
    lightboxCaption.textContent = item.name + " — " + item.province;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }
  if (galleryGrid) {
    galleryGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".gallery-card");
      if (card) openLightbox(Number(card.dataset.index));
    });
    galleryGrid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".gallery-card");
        if (card) {
          e.preventDefault();
          openLightbox(Number(card.dataset.index));
        }
      }
    });
  }
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

  /* ---------------------------------------------------------
     6. BUDAYA NUSANTARA (tabs wilayah)
  --------------------------------------------------------- */
  const regionTabs = $("#regionTabs");
  const regionPanel = $("#regionPanel");

  function renderRegion(id) {
    if (!Array.isArray(window.REGIONS) || !regionPanel) return;
    const region = window.REGIONS.find((r) => r.id === id) || window.REGIONS[0];
    regionPanel.innerHTML =
      '<div class="region-panel-kawung"><svg width="100%" height="100%"><rect width="100%" height="100%" fill="url(#kawungPattern)"/></svg></div>' +
      '<h3 class="region-title">' + region.label + '</h3>' +
      '<p class="region-fact">💡 ' + region.fun + '</p>' +
      '<div class="region-grid">' +
        '<div class="region-item"><span>Rumah Adat</span><p>' + region.rumah + '</p></div>' +
        '<div class="region-item"><span>Tarian Khas</span><p>' + region.tari + '</p></div>' +
        '<div class="region-item"><span>Alat Musik</span><p>' + region.musik + '</p></div>' +
        '<div class="region-item"><span>Kuliner Khas</span><p>' + region.kuliner + '</p></div>' +
        '<div class="region-item"><span>Busana Adat</span><p>' + region.pakaian + '</p></div>' +
      '</div>';
  }

  if (regionTabs && Array.isArray(window.REGIONS)) {
    window.REGIONS.forEach((region, idx) => {
      const tab = document.createElement("button");
      tab.className = "region-tab" + (idx === 0 ? " active" : "");
      tab.textContent = region.label;
      tab.type = "button";
      tab.setAttribute("role", "tab");
      tab.dataset.id = region.id;
      regionTabs.appendChild(tab);
    });
    regionTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".region-tab");
      if (!tab) return;
      $$(".region-tab", regionTabs).forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderRegion(tab.dataset.id);
    });
    renderRegion(window.REGIONS[0].id);
  }

  /* ---------------------------------------------------------
     7. KEGIATAN SEKOLAH (render list)
  --------------------------------------------------------- */
  const sekolahList = $("#sekolahList");
  if (sekolahList && Array.isArray(window.SEKOLAH_KEGIATAN)) {
    window.SEKOLAH_KEGIATAN.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = item;
      sekolahList.appendChild(li);
    });
  }

  /* ---------------------------------------------------------
     8. KUIS MERDEKA
  --------------------------------------------------------- */
  const quizStart = $("#quizStart");
  const quizPlay = $("#quizPlay");
  const quizResult = $("#quizResult");
  const startQuizBtn = $("#startQuizBtn");
  const quizQuestion = $("#quizQuestion");
  const quizOptions = $("#quizOptions");
  const quizFeedback = $("#quizFeedback");
  const quizNextBtn = $("#quizNextBtn");
  const quizProgressFill = $("#quizProgressFill");
  const quizProgressText = $("#quizProgressText");
  const quizScoreLive = $("#quizScoreLive");
  const quizResultRing = $("#quizResultRing");
  const quizResultScore = $("#quizResultScore");
  const quizResultTitle = $("#quizResultTitle");
  const quizResultDesc = $("#quizResultDesc");
  const retryQuizBtn = $("#retryQuizBtn");
  const shareScoreBtn = $("#shareScoreBtn");
  const bestScoreText = $("#bestScoreText");

  const BEST_SCORE_KEY = "hutri81_best_score";
  let quizState = { order: [], current: 0, score: 0, answered: false };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getBestScore() {
    try {
      const v = window.localStorage.getItem(BEST_SCORE_KEY);
      return v ? parseInt(v, 10) : null;
    } catch (e) {
      return null;
    }
  }
  function setBestScore(score) {
    try {
      const current = getBestScore();
      if (current === null || score > current) {
        window.localStorage.setItem(BEST_SCORE_KEY, String(score));
      }
    } catch (e) { /* localStorage tidak tersedia — abaikan secara diam-diam */ }
  }
  function refreshBestScoreText() {
    if (!bestScoreText) return;
    const best = getBestScore();
    const total = (window.QUIZ_QUESTIONS || []).length;
    bestScoreText.textContent = best === null ? "Belum ada" : best + " / " + total;
  }
  refreshBestScoreText();

  function showView(view) {
    [quizStart, quizPlay, quizResult].forEach((v) => v && v.classList.add("hidden"));
    if (view) view.classList.remove("hidden");
  }

  function startQuiz() {
    const total = (window.QUIZ_QUESTIONS || []).length;
    quizState = { order: shuffle(Array.from({ length: total }, (_, i) => i)), current: 0, score: 0, answered: false };
    showView(quizPlay);
    renderQuestion();
  }

  function renderQuestion() {
    const questions = window.QUIZ_QUESTIONS || [];
    const total = questions.length;
    const qIndex = quizState.order[quizState.current];
    const q = questions[qIndex];
    if (!q) return;

    quizState.answered = false;
    if (quizQuestion) quizQuestion.textContent = q.q;
    if (quizProgressText) quizProgressText.textContent = "Soal " + (quizState.current + 1) + "/" + total;
    if (quizProgressFill) quizProgressFill.style.width = ((quizState.current) / total) * 100 + "%";
    if (quizScoreLive) quizScoreLive.textContent = String(quizState.score);
    if (quizFeedback) quizFeedback.textContent = "";
    if (quizNextBtn) quizNextBtn.classList.add("hidden");

    if (quizOptions) {
      quizOptions.innerHTML = "";
      q.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.textContent = opt;
        btn.addEventListener("click", () => handleAnswer(i, q, btn));
        quizOptions.appendChild(btn);
      });
    }
  }

  function handleAnswer(selectedIdx, q, btnEl) {
    if (quizState.answered) return;
    quizState.answered = true;
    const correct = selectedIdx === q.answer;
    if (correct) quizState.score += 1;

    $$(".quiz-option", quizOptions).forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.answer) btn.classList.add("correct");
      if (i === selectedIdx && !correct) btn.classList.add("wrong");
    });

    if (quizFeedback) {
      quizFeedback.textContent = (correct ? "✅ Benar! " : "❌ Kurang tepat. ") + q.note;
    }
    if (quizScoreLive) quizScoreLive.textContent = String(quizState.score);
    if (quizNextBtn) {
      quizNextBtn.classList.remove("hidden");
      quizNextBtn.textContent = quizState.current + 1 >= quizState.order.length ? "Lihat Hasil" : "Lanjut";
    }
  }

  function nextQuestion() {
    quizState.current += 1;
    if (quizState.current >= quizState.order.length) {
      finishQuiz();
    } else {
      renderQuestion();
    }
  }

  function finishQuiz() {
    const total = quizState.order.length;
    const score = quizState.score;
    setBestScore(score);
    refreshBestScoreText();

    const pct = Math.round((score / total) * 100);
    if (quizResultRing) quizResultRing.style.setProperty("--pct", String(pct));
    if (quizResultScore) quizResultScore.textContent = score + "/" + total;
    if (quizProgressFill) quizProgressFill.style.width = "100%";

    let title = "Perlu belajar lagi, nih!";
    let desc = "Yuk pelajari lagi kisah perjuangan para pahlawan kita.";
    if (pct >= 80) { title = "Luar biasa, Pejuang Digital! 🏆"; desc = "Wawasan kemerdekaanmu sangat tajam. Merdeka!"; celebrate(); }
    else if (pct >= 50) { title = "Kerja bagus! 🎉"; desc = "Sedikit lagi menuju predikat pahlawan wawasan kebangsaan."; }
    if (quizResultTitle) quizResultTitle.textContent = title;
    if (quizResultDesc) quizResultDesc.textContent = desc;

    showView(quizResult);
  }

  if (startQuizBtn) startQuizBtn.addEventListener("click", startQuiz);
  if (quizNextBtn) quizNextBtn.addEventListener("click", nextQuestion);
  if (retryQuizBtn) retryQuizBtn.addEventListener("click", startQuiz);
  if (shareScoreBtn) {
    shareScoreBtn.addEventListener("click", async () => {
      const text = quizResultScore ? quizResultScore.textContent : "";
      const total = (window.QUIZ_QUESTIONS || []).length;
      const message = "Skorku di Kuis Merdeka HUT RI ke-81 SMK Negeri 1 Adiwerna: " + text + " (dari " + total + " soal)! Yuk coba juga 🇮🇩";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(message);
          shareScoreBtn.textContent = "Tersalin ✓";
          setTimeout(() => (shareScoreBtn.textContent = "Salin Hasil"), 1800);
        }
      } catch (e) {
        /* clipboard tidak tersedia — abaikan secara diam-diam */
      }
    });
  }

  /* ---------------------------------------------------------
     9. FIREWORKS CANVAS (efek perayaan saat skor tinggi)
  --------------------------------------------------------- */
  const canvas = $("#fireworksCanvas");
  let fwCtx = null;
  let fwParticles = [];
  let fwRunning = false;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);

  function spawnBurst(x, y) {
    const colors = ["#C8102E", "#E7C766", "#FFFDF7", "#C9A227"];
    for (let i = 0; i < 46; i++) {
      const angle = (Math.PI * 2 * i) / 46;
      const speed = 2 + Math.random() * 3.5;
      fwParticles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function fwLoop() {
    if (!fwCtx || !canvas) return;
    fwCtx.clearRect(0, 0, canvas.width, canvas.height);
    fwParticles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.life -= 0.012;
    });
    fwParticles = fwParticles.filter((p) => p.life > 0);
    fwParticles.forEach((p) => {
      fwCtx.globalAlpha = Math.max(p.life, 0);
      fwCtx.fillStyle = p.color;
      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, 2.6, 0, Math.PI * 2);
      fwCtx.fill();
    });
    fwCtx.globalAlpha = 1;

    if (fwParticles.length > 0) {
      requestAnimationFrame(fwLoop);
    } else {
      fwRunning = false;
      if (canvas) canvas.style.opacity = "0";
    }
  }

  function celebrate() {
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !canvas || !canvas.getContext) return;
    resizeCanvas();
    fwCtx = canvas.getContext("2d");
    canvas.style.opacity = "1";

    let bursts = 0;
    const burstInterval = setInterval(() => {
      spawnBurst(
        canvas.width * (0.2 + Math.random() * 0.6),
        canvas.height * (0.2 + Math.random() * 0.35)
      );
      bursts += 1;
      if (bursts >= 5) clearInterval(burstInterval);
    }, 350);

    if (!fwRunning) {
      fwRunning = true;
      requestAnimationFrame(fwLoop);
    }
  }


  /* ---------------------------------------------------------
     10. FITUR TAMBAHAN: peta, twibbon, wishes, game, leaderboard, musik
  --------------------------------------------------------- */
  const mapInfo = $("#mapInfo");
  $$("#indoMap .island").forEach((btn) => btn.addEventListener("click", () => {
    const r = (window.REGIONS || []).find((x) => x.id === btn.dataset.region);
    if (!r || !mapInfo) return;
    mapInfo.innerHTML = "<h3>" + r.label + "</h3><p><strong>🏠 Rumah:</strong> " + r.rumah + "</p><p><strong>💃 Tari:</strong> " + r.tari + "</p><p><strong>🎵 Musik:</strong> " + r.musik + "</p><p><strong>🍽️ Kuliner:</strong> " + r.kuliner + "</p><p><em>" + r.fun + "</em></p>";
  }));

  // Twibbon canvas: semua pemrosesan dilakukan lokal di browser.
  const twCanvas = $("#twibbonCanvas"), photoInput=$("#photoInput"), photoZoom=$("#photoZoom"), photoX=$("#photoX"), photoY=$("#photoY");
  let twCtx = twCanvas && twCanvas.getContext ? twCanvas.getContext("2d") : null, twImage=null;
  function drawTwibbon(){
    if(!twCtx||!twCanvas) return;
    const w=twCanvas.width,h=twCanvas.height; twCtx.clearRect(0,0,w,h); twCtx.fillStyle="#f8f1e8"; twCtx.fillRect(0,0,w,h);
    if(twImage){ const z=parseFloat(photoZoom.value)||1, x=parseFloat(photoX.value)||0, y=parseFloat(photoY.value)||0; const ratio=Math.max(w/twImage.width,h/twImage.height)*z; const iw=twImage.width*ratio, ih=twImage.height*ratio; twCtx.drawImage(twImage,(w-iw)/2+x,(h-ih)/2+y,iw,ih); }
    else { twCtx.fillStyle="#ddd"; twCtx.fillRect(0,0,w,h); twCtx.fillStyle="#555"; twCtx.font="700 34px Plus Jakarta Sans"; twCtx.textAlign="center"; twCtx.fillText("UNGGAH FOTOMU",w/2,h/2); }
    twCtx.fillStyle="rgba(200,16,46,.96)"; twCtx.fillRect(0,0,w,105); twCtx.fillStyle="#fff"; twCtx.fillRect(0,h-105,w,105);
    twCtx.strokeStyle="#e7c766"; twCtx.lineWidth=22; twCtx.strokeRect(11,11,w-22,h-22);
    twCtx.textAlign="center"; twCtx.fillStyle="#fff"; twCtx.font="800 34px Plus Jakarta Sans"; twCtx.fillText("DIRGAHAYU REPUBLIK INDONESIA",w/2,55); twCtx.font="900 68px Fraunces"; twCtx.fillText("81",w/2,130); twCtx.fillStyle="#c8102e"; twCtx.font="700 27px Plus Jakarta Sans"; twCtx.fillText("SMK NEGERI 1 ADIWERNA • 2026",w/2,h-43);
  }
  if(twCanvas){ drawTwibbon(); [photoZoom,photoX,photoY].forEach((el)=>el&&el.addEventListener("input",drawTwibbon)); }
  if(photoInput) photoInput.addEventListener("change",()=>{ const file=photoInput.files&&photoInput.files[0]; if(!file)return; if(!file.type.startsWith("image/"))return; const reader=new FileReader(); reader.onload=()=>{twImage=new Image();twImage.onload=drawTwibbon;twImage.src=reader.result}; reader.readAsDataURL(file); });
  const downloadTwibbon=$("#downloadTwibbon"); if(downloadTwibbon) downloadTwibbon.addEventListener("click",()=>{ if(!twCanvas)return; const a=document.createElement("a");a.download="twibbon-hut-ri-81-smkn1-adiwerna.png";a.href=twCanvas.toDataURL("image/png");a.click(); });

  const WISH_KEY="hut81_wishes_v1", wishForm=$("#wishForm"), wishGrid=$("#wishGrid");
  function getWishes(){try{return JSON.parse(localStorage.getItem(WISH_KEY)||"[]")}catch(e){return[]}}
  function renderWishes(){if(!wishGrid)return;wishGrid.innerHTML="";getWishes().slice(0,24).forEach((w)=>{const d=document.createElement("article");d.className="wish";const p=document.createElement("p");p.textContent="“"+w.text+"”";const sm=document.createElement("small");sm.textContent="— "+w.name;d.append(p,sm);wishGrid.appendChild(d)});}
  renderWishes();
  if(wishForm)wishForm.addEventListener("submit",(e)=>{e.preventDefault();const name=($("#wishName").value.trim()||"Warga Indonesia").slice(0,30),text=$("#wishText").value.trim().slice(0,180);if(!text)return;const a=getWishes();a.unshift({name,text});localStorage.setItem(WISH_KEY,JSON.stringify(a.slice(0,24)));wishForm.reset();renderWishes();});

  // Mini game tangkap bendera.
  const gameField=$("#gameField"),gameScore=$("#gameScore"),gameTime=$("#gameTime"),startGame=$("#startGame"); let gameTimer=null,gamePoints=0;
  function spawnFlag(){if(!gameField||!gameTimer)return;const b=document.createElement("button");b.className="flag";b.type="button";b.style.left=Math.random()*Math.max(0,gameField.clientWidth-60)+"px";b.style.top=Math.random()*Math.max(0,gameField.clientHeight-45)+"px";b.addEventListener("click",()=>{gamePoints++;if(gameScore)gameScore.textContent=gamePoints;b.remove();});gameField.appendChild(b);setTimeout(()=>b.remove(),850);}
  if(startGame)startGame.addEventListener("click",()=>{if(gameTimer)return;gamePoints=0;if(gameScore)gameScore.textContent="0";if(gameField)gameField.innerHTML="";let left=20;if(gameTime)gameTime.textContent=left;startGame.disabled=true;const sp=setInterval(spawnFlag,520);gameTimer=setInterval(()=>{left--;if(gameTime)gameTime.textContent=left;if(left<=0){clearInterval(sp);clearInterval(gameTimer);gameTimer=null;startGame.disabled=false;if(gameField)gameField.innerHTML='<span class="game-hint">Selesai! Skormu: '+gamePoints+' 🇮🇩</span>';}} ,1000);});

  // Leaderboard lokal yang aman untuk GitHub Pages.
  const LB_KEY="hut81_leaderboard_v1", lbList=$("#leaderboardList");
  function addLeaderboard(score,total){const name=(prompt("Masukkan nama untuk leaderboard (opsional):")||"Pejuang Digital").trim().slice(0,30)||"Pejuang Digital";let a=[];try{a=JSON.parse(localStorage.getItem(LB_KEY)||"[]")}catch(e){}a.push({name,score,total,time:Date.now()});a.sort((x,y)=>y.score-x.score||x.time-y.time);localStorage.setItem(LB_KEY,JSON.stringify(a.slice(0,10)));renderLeaderboard();}
  function renderLeaderboard(){if(!lbList)return;let a=[];try{a=JSON.parse(localStorage.getItem(LB_KEY)||"[]")}catch(e){}lbList.innerHTML="";if(!a.length){lbList.innerHTML="<li><span>Belum ada skor. Jadilah yang pertama!</span></li>";return;}a.forEach((x)=>{const li=document.createElement("li"),n=document.createElement("span"),v=document.createElement("strong");n.textContent=x.name;v.textContent=x.score+"/"+x.total;li.append(n,v);lbList.appendChild(li);});}
  renderLeaderboard();
  const originalFinishQuiz=finishQuiz; finishQuiz=function(){const score=quizState.score,total=quizState.order.length;originalFinishQuiz();setTimeout(()=>addLeaderboard(score,total),50);};

  // Musik instrumental sederhana via Web Audio, default OFF (tanpa file eksternal).
  const musicBtn=$("#musicBtn");let audioCtx=null,musicOn=false,musicInterval=null,noteIndex=0;const notes=[261.63,329.63,392,523.25,392,329.63,293.66,349.23];
  function playTone(freq){if(!audioCtx)return;const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=freq;o.type="sine";g.gain.setValueAtTime(.025,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.38);o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.4);}
  if(musicBtn)musicBtn.addEventListener("click",()=>{musicOn=!musicOn;musicBtn.setAttribute("aria-pressed",String(musicOn));musicBtn.textContent=musicOn?"♫ Musik: ON":"♫ Musik: OFF";if(musicOn){audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();audioCtx.resume();playTone(notes[noteIndex++%notes.length]);musicInterval=setInterval(()=>playTone(notes[noteIndex++%notes.length]),500);}else{clearInterval(musicInterval);musicInterval=null;}});

})();
