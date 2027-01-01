(() => {
  'use strict';

  const PAGES = ['welcome', 'distance', 'khushi', 'letter', 'safe', 'always', 'surprises', 'finale'];
  const STORAGE_KEYS = {
    smiles: 'divya_2027_smiles',
    coupons: 'divya_2027_coupons',
    wishes: 'divya_2027_wishes',
  };

  const WHISPERS = [
    'Over a thousand kilometers away, yet one honest text from you still fixes my whole mood.',
    'Friendship does not measure distance in kilometers—only in trust, care, and showing up.',
    'Lucknow and Ahmedabad, Gujarat may be two different skies, but my bestie stays right at the center of my prayers.',
    'Some people leave when things get quiet; true besties stay steady from miles away.',
    'Every time you smile in Ahmedabad, Gujarat, things feel a little lighter in Lucknow too.',
    'Same team, zero drama, forever rooting for each other.',
  ];

  const LANTERNS = [
    {
      tag: 'Lantern I',
      title: 'You are never alone',
      secret: 'Even when days feel quiet and nobody is nearby, remember your bestie in Lucknow is always standing right beside you—one message away.',
    },
    {
      tag: 'Lantern II',
      title: 'Your peaceful heart',
      secret: 'In a loud world, you love peace and gentle honesty. That calm grace makes talking to you feel like fresh air.',
    },
    {
      tag: 'Lantern III',
      title: 'Kanha ji’s quiet blessing',
      secret: 'As a true Krishna bhakt, you carry faith and softness in your soul. May Kanha ji always guard your smile and fill your path with calm.',
    },
    {
      tag: 'Lantern IV',
      title: 'Your sweetest little joys',
      secret: 'Dairy Milk Silk, butterscotch ice cream, misty waterfalls, long drives, and real care—you deserve every single happiness on earth.',
    },
    {
      tag: 'Lantern V',
      title: 'Why you are my bestie',
      secret: 'Because your care is pure and real. You notice the little things most people overlook, and that kind of friend is priceless.',
    },
    {
      tag: 'Lantern VI',
      title: 'Always on your team',
      secret: 'From Lucknow to Ahmedabad, Gujarat, across every season of 2027, you have one friend who will never leave you to face hard days alone.',
    },
  ];

  const COUPONS = [
    {
      id: 'always',
      num: '01',
      label: 'Pass One',
      title: 'Anytime "I Am Here" Call',
      desc: 'Whenever loneliness shows up or you simply want to talk—zero rush, zero judgment, pure calm company from your bestie in Lucknow.',
    },
    {
      id: 'silk',
      num: '02',
      label: 'Pass Two',
      title: 'Dairy Milk Silk Treat',
      desc: 'A whole bar of smooth Dairy Milk Silk reserved for my bestie—guaranteed sweetness to brighten your mood anytime!',
    },
    {
      id: 'butterscotch',
      num: '03',
      label: 'Pass Three',
      title: 'Butterscotch Ice Cream Date',
      desc: 'Big crunchy golden butterscotch scoops completely on me the day Lucknow finally meets Ahmedabad, Gujarat—with zero hurry.',
    },
    {
      id: 'peace',
      num: '04',
      label: 'Pass Four',
      title: 'Long Drive & Waterfall Trip',
      desc: 'Windows down, peaceful playlist on, a scenic long drive with Anuj straight to a misty waterfall—zero noise, just pure calm.',
    },
    {
      id: 'krishna',
      num: '05',
      label: 'Pass Five',
      title: 'A Prayer to Kanha Ji For You',
      desc: 'Radhe Radhe—may Lord Krishna surround your 2027 with protection, peaceful mornings, gentle victories, and unshakable joy.',
    },
    {
      id: 'neveralone',
      num: '06',
      label: 'Secret Keepsake',
      title: 'You Are Never Alone',
      desc: 'Whenever your mind whispers that you have no friends, open this card and remember: you have me, Divya. Always.',
    },
  ];

  const FRIEND_NOTES = [
    'Whenever the world feels quiet and lonely, Divya, remember: Kanha ji watches over your heart, and your bestie in Lucknow is always right here with you.',
    'May Lord Krishna bless your 2027 with the exact peace your gentle soul always wishes for.',
    'One day soon: a scenic long drive, a misty waterfall, Dairy Milk Silk, butterscotch ice cream, and endless laughter—promised.',
    'You may feel like you have no friends around sometimes, yet you have a real, loyal bestie who cares about you deeply from miles away.',
    'Radhe Radhe, my bestie—never let a lonely evening trick you into forgetting how valued and loved you are.',
    'You do not have to be strong every single hour. Come talk whenever you want—I am always listening.',
    'Peace suits you, Divya. May 2027 keep you far away from stress and close to everything calm and true.',
    'If a rough day hits, treat yourself to butterscotch ice cream, smile gently, and remember I am cheering for you from Lucknow.',
    'Calling you my bestie is not just a word—it is the honest truth about how much light you bring.',
    'Happy New Year, bestie! Whatever happens this year, you never have to walk through it alone.',
  ];

  let currentPage = 'welcome';
  let smileCount = readInt(STORAGE_KEYS.smiles, 0);
  let openedCoupons = readJSON(STORAGE_KEYS.coupons, []);
  let savedWishes = readJSON(STORAGE_KEYS.wishes, []);
  let currentLineIdx = 0;
  let whisperIdx = 0;
  let letterTimers = [];

  const siteHeader = document.getElementById('site-header');
  const chapterProgress = document.getElementById('chapter-progress');
  const chapterProgressFill = document.getElementById('chapter-progress-fill');
  const mobileDock = document.getElementById('mobile-dock');
  const curtain = document.getElementById('transition-curtain');
  const toastEl = document.getElementById('toast');
  const openEnvelopeBtn = document.getElementById('open-envelope-btn');
  const envelopeCard = document.getElementById('envelope-card');
  const musicToggle = document.getElementById('music-toggle');

  function readInt(key, fallback) {
    try {
      const val = parseInt(localStorage.getItem(key) || '', 10);
      return Number.isFinite(val) ? val : fallback;
    } catch { return fallback; }
  }
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }
  function saveKey(key, value) {
    try {
      localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    } catch { /* ignore */ }
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2500);
  }

  // Navigation
  function goToPage(target, skipCurtain = false) {
    if (!PAGES.includes(target)) target = 'welcome';
    if (target === currentPage && !skipCurtain) return;

    const performSwitch = () => {
      document.querySelectorAll('.story-page').forEach((sec) => {
        sec.classList.toggle('is-active', sec.dataset.page === target);
      });
      currentPage = target;

      const isCover = target === 'welcome';
      const isNight = target === 'finale';
      siteHeader.classList.toggle('is-hidden', isCover);
      siteHeader.classList.toggle('is-night', isNight);
      chapterProgress.classList.toggle('is-hidden', isCover);
      mobileDock.classList.toggle('is-hidden', isCover);
      mobileDock.classList.toggle('is-night', isNight);

      document.querySelectorAll('.nav-link, .dock-btn').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.go === target);
      });

      const idx = PAGES.indexOf(target);
      chapterProgressFill.style.width = `${idx <= 0 ? 0 : (idx / (PAGES.length - 1)) * 100}%`;

      try {
        history.replaceState(null, '', target === 'welcome' ? '#welcome' : `#${target}`);
      } catch { /* ignore */ }

      window.scrollTo({ top: 0, behavior: 'auto' });

      if (target === 'letter') playLetterReveal();
      if (target === 'finale') {
        resizeFireworks();
        setTimeout(() => launchCelebrationSalvo(), 320);
      }
    };

    if (skipCurtain) {
      performSwitch();
      return;
    }

    curtain.classList.add('is-active');
    setTimeout(() => {
      performSwitch();
      setTimeout(() => curtain.classList.remove('is-active'), 260);
    }, 280);
  }

  document.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (el.dataset.go) {
        spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 10);
        goToPage(el.dataset.go);
      }
    });
  });

  if (openEnvelopeBtn) {
    openEnvelopeBtn.addEventListener('click', () => {
      if (envelopeCard.classList.contains('is-opening')) return;
      envelopeCard.classList.add('is-opening');
      const rect = envelopeCard.getBoundingClientRect();
      spawnSparkleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
      startMusicBoxSoftly();
      setTimeout(() => {
        goToPage('distance');
        setTimeout(() => envelopeCard.classList.remove('is-opening'), 600);
      }, 900);
    });
  }

  // Live 2027 clock (IST)
  const yearClockEl = document.getElementById('year-clock');
  const newYearStartMs = Date.parse('2027-01-01T00:00:00+05:30');
  function updateYearClock() {
    if (!yearClockEl) return;
    const diff = Math.abs(Date.now() - newYearStartMs);
    const totalSec = Math.floor(diff / 1000);
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    yearClockEl.textContent = hrs >= 48
      ? `${Math.floor(hrs / 24)}d ${pad(hrs % 24)}h`
      : `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }
  updateYearClock();
  setInterval(updateYearClock, 1000);

  // Page 1: Send a Smile
  const sendSmileBtn = document.getElementById('send-smile-btn');
  const smileCounterLine = document.getElementById('smile-counter-line');
  const whisperEl = document.getElementById('distance-whisper');

  function renderSmileCounter() {
    if (!smileCounterLine) return;
    const noun = smileCount === 1 ? 'smile' : 'smiles';
    smileCounterLine.innerHTML = `<strong id="smile-count">${smileCount}</strong> ${noun} sent across the sky today`;
  }
  renderSmileCounter();

  if (sendSmileBtn) {
    sendSmileBtn.addEventListener('click', (e) => {
      smileCount += 1;
      saveKey(STORAGE_KEYS.smiles, String(smileCount));
      renderSmileCounter();
      whisperIdx = (whisperIdx + 1) % WHISPERS.length;
      if (whisperEl) whisperEl.textContent = WHISPERS[whisperIdx];
      spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 18);
      showToast('Smile caught in Lucknow—sending a big bright one right back to Ahmedabad, Gujarat!');
    });
  }

  // Page 2: Lantern Truth Cards
  const lanternGrid = document.getElementById('lantern-grid');
  if (lanternGrid) {
    LANTERNS.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lantern-card';
      btn.innerHTML = `
        <span class="lantern-tag">${item.tag}</span>
        <span class="lantern-title">${item.title}</span>
        <span class="lantern-secret is-hidden">${item.secret}</span>
      `;
      btn.addEventListener('click', (e) => {
        const isOpen = btn.classList.toggle('is-open');
        btn.querySelector('.lantern-secret').classList.toggle('is-hidden', !isOpen);
        if (isOpen) spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 10);
      });
      lanternGrid.appendChild(btn);
    });
  }

  // Page 3: Letter ink reveal
  const unfoldLetterBtn = document.getElementById('unfold-letter-btn');
  function playLetterReveal() {
    letterTimers.forEach(clearTimeout);
    letterTimers = [];
    const paras = document.querySelectorAll('#letter-body .letter-para');
    const signoff = document.getElementById('letter-signoff');
    paras.forEach((p) => p.classList.add('is-fading'));
    if (signoff) signoff.classList.add('is-fading');
    paras.forEach((p, idx) => {
      letterTimers.push(setTimeout(() => p.classList.remove('is-fading'), 180 + idx * 360));
    });
    if (signoff) {
      letterTimers.push(setTimeout(() => signoff.classList.remove('is-fading'), 180 + paras.length * 360));
    }
  }
  if (unfoldLetterBtn) unfoldLetterBtn.addEventListener('click', playLetterReveal);

  // Page 4: Bestie Vault Coupons
  const couponsGrid = document.getElementById('coupons-grid');
  const progressBar = document.getElementById('surprise-progress-bar');
  const progressText = document.getElementById('surprise-progress-text');
  const vaultCompleteNote = document.getElementById('vault-complete-note');

  function updateCouponProgress() {
    const count = openedCoupons.length;
    if (progressText) progressText.textContent = `${count} / ${COUPONS.length}`;
    if (progressBar) progressBar.style.width = `${(count / COUPONS.length) * 100}%`;
    if (vaultCompleteNote) vaultCompleteNote.classList.toggle('is-hidden', count < COUPONS.length);
  }

  const GIFT_SCENES = {
    always: {
      img: 'assets/gift-promise.jpg',
      alt: 'Two best friends making a pinky promise above a glowing golden lantern with a pink ribbon',
      eyebrow: 'Gift Pass 01 \u00B7 Pinky Promise',
      title: 'Anytime \u201CI Am Here\u201D Call',
      caption: '\u201CNo matter how quiet the evening feels, text Bestu \uD83C\uDF80 \u2014 Anuj is always right here with you, Divu.\u201D',
      nextId: 'silk',
      nextLabel: 'See Dairy Milk Silk \u2192',
    },
    silk: {
      img: 'assets/gift-silk.jpg?v=2',
      alt: 'Soft anime best friends under twilight fairy lights with him handing a Dairy Milk Silk bar to Divu',
      eyebrow: 'Gift Pass 02 \u00B7 Dairy Milk Silk',
      title: 'A Silk Just for My Divu',
      caption: '\u201CHere you go, my bestie Divu \u2014 smooth Dairy Milk Silk straight from your Bestu \uD83C\uDF80 Anuj!\u201D',
      nextId: 'butterscotch',
      nextLabel: 'See Butterscotch Ice Cream \u2192',
    },
    butterscotch: {
      img: 'assets/gift-icecream.jpg?v=2',
      alt: 'Soft anime best friends under twilight fairy lights with him handing golden butterscotch ice cream to Divu',
      eyebrow: 'Gift Pass 03 \u00B7 Butterscotch Ice Cream',
      title: 'Butterscotch Scoops for My Bestie',
      caption: '\u201CTwo creamy golden scoops of butterscotch ice cream \u2014 calm evening, fairy lights, zero loneliness, pure smiles!\u201D',
      nextId: 'peace',
      nextLabel: 'See Peaceful Sky \u2192',
    },
    peace: {
      img: 'assets/bestu-stars.jpg',
      alt: 'Two best friends sitting peacefully side by side under starry sky and floating lanterns',
      eyebrow: 'Gift Pass 04 \u00B7 Long Drive & Waterfall',
      title: 'Long Drive & Waterfall Trip',
      caption: '\u201CWindows down, calm playlist on, a scenic long drive with your Bestu \uD83C\uDF80 Anuj straight to a misty waterfall!\u201D',
      nextId: 'krishna',
      nextLabel: 'See Kanha Ji Blessing \u2192',
    },
    krishna: {
      img: 'assets/krishna.jpg',
      alt: 'Sacred golden bamboo flute bansuri beside a peacock feather mor pankh',
      eyebrow: 'Gift Pass 05 \u00B7 Radhe Radhe',
      title: 'Peace & Kanha Ji\u2019s Grace',
      caption: '\u201CMay Lord Krishna always fill your heart with quiet peace and guard your gentle smile, Divu.\u201D',
      nextId: 'neveralone',
      nextLabel: 'See Forever Promise \u2192',
    },
    neveralone: {
      img: 'assets/gift-promise.jpg',
      alt: 'Two best friends making a pinky promise above a glowing golden lantern with a pink ribbon',
      eyebrow: 'Gift Pass 06 \u00B7 Secret Keepsake',
      title: 'You Are Never Alone',
      caption: '\u201CPinky promise from Anuj (your Bestu \uD83C\uDF80): whenever life tells you nobody cares, open this card and know I always do.\u201D',
      nextId: 'silk',
      nextLabel: 'Replay From Silk \u2192',
    },
  };

  const giftModal = document.getElementById('gift-scene-modal');
  const giftModalCard = giftModal ? giftModal.querySelector('.gift-modal-card') : null;
  const giftSceneImg = document.getElementById('gift-scene-img');
  const giftSceneEyebrow = document.getElementById('gift-scene-eyebrow');
  const giftSceneTitle = document.getElementById('gift-scene-title');
  const giftSceneCaption = document.getElementById('gift-scene-caption');
  const giftCloseBtn = document.getElementById('gift-scene-close');
  const giftAcceptBtn = document.getElementById('gift-accept-btn');
  const giftSwitchBtn = document.getElementById('gift-switch-btn');
  const resealGiftsBtn = document.getElementById('reseal-gifts-btn');
  let activeGiftId = 'silk';
  let giftRevealTimer = null;

  function openGiftScene(sceneId) {
    const scene = GIFT_SCENES[sceneId];
    if (!scene || !giftModal || !giftModalCard) return;
    activeGiftId = sceneId;
    clearTimeout(giftRevealTimer);
    giftModalCard.classList.remove('is-revealed', 'is-opening-lid');
    if (giftSceneImg) { giftSceneImg.src = scene.img; giftSceneImg.alt = scene.alt; }
    if (giftSceneEyebrow) giftSceneEyebrow.textContent = scene.eyebrow;
    if (giftSceneTitle) giftSceneTitle.textContent = scene.title;
    if (giftSceneCaption) giftSceneCaption.textContent = scene.caption;
    if (giftSwitchBtn) giftSwitchBtn.textContent = scene.nextLabel;
    giftModal.classList.remove('is-hidden');

    giftRevealTimer = setTimeout(() => {
      giftModalCard.classList.add('is-opening-lid');
      setTimeout(() => {
        giftModalCard.classList.add('is-revealed');
        spawnSparkleBurst(window.innerWidth / 2, window.innerHeight * 0.42, 26);
      }, 360);
    }, 520);
  }

  function closeGiftScene() {
    clearTimeout(giftRevealTimer);
    if (giftModal) giftModal.classList.add('is-hidden');
  }
  if (giftCloseBtn) giftCloseBtn.addEventListener('click', closeGiftScene);
  if (giftModal) {
    giftModal.addEventListener('click', (e) => {
      if (e.target === giftModal) closeGiftScene();
    });
  }
  if (giftAcceptBtn) {
    giftAcceptBtn.addEventListener('click', (e) => {
      spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 28);
      showToast('Sending the biggest smile from your Bestu \uD83C\uDF80 Anuj!');
      closeGiftScene();
    });
  }
  if (giftSwitchBtn) {
    giftSwitchBtn.addEventListener('click', () => {
      const next = GIFT_SCENES[activeGiftId]?.nextId || 'silk';
      openGiftScene(next);
    });
  }

  function renderCouponOpenHTML(c) {
    return `<span class="coupon-label">${c.label} &middot; Unlocked</span><h3 class="coupon-title">${c.title}</h3><p class="coupon-desc">${c.desc}</p><span class="coupon-replay-tag">Tap to Open Gift Scene \u2728</span>`;
  }

  function renderCouponsGrid() {
    if (!couponsGrid) return;
    couponsGrid.innerHTML = '';
    COUPONS.forEach((c) => {
      const alreadyOpen = openedCoupons.includes(c.id);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `coupon-card${alreadyOpen ? ' is-opened' : ''}`;
      card.innerHTML = alreadyOpen
        ? renderCouponOpenHTML(c)
        : `<span class="coupon-seal">${c.num}</span><span class="coupon-label">${c.label}</span><h3 class="coupon-title">Sealed Gift</h3><span class="coupon-hint">Tap to open</span>`;
      card.addEventListener('click', (e) => {
        if (!openedCoupons.includes(c.id)) {
          openedCoupons.push(c.id);
          saveKey(STORAGE_KEYS.coupons, openedCoupons);
          card.classList.add('is-opened');
          card.innerHTML = renderCouponOpenHTML(c);
          spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 16);
          updateCouponProgress();
        }
        openGiftScene(c.id);
      });
      couponsGrid.appendChild(card);
    });
    updateCouponProgress();
  }

  if (resealGiftsBtn) {
    resealGiftsBtn.addEventListener('click', () => {
      openedCoupons = [];
      saveKey(STORAGE_KEYS.coupons, openedCoupons);
      renderCouponsGrid();
      showToast('All 6 gifts wrapped again — tap any gift to unwrap!');
    });
  }

  renderCouponsGrid();

  // Note deck
  const deckNumber = document.getElementById('deck-number');
  const deckQuote = document.getElementById('deck-quote');
  const nextLineBtn = document.getElementById('next-line-btn');
  const copyLineBtn = document.getElementById('copy-line-btn');

  if (nextLineBtn && deckQuote && deckNumber) {
    nextLineBtn.addEventListener('click', (e) => {
      deckQuote.classList.add('is-switching');
      spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 8);
      setTimeout(() => {
        currentLineIdx = (currentLineIdx + 1) % FRIEND_NOTES.length;
        deckNumber.textContent = `Note ${currentLineIdx + 1} of ${FRIEND_NOTES.length}`;
        deckQuote.textContent = `\u201C${FRIEND_NOTES[currentLineIdx]}\u201D`;
        deckQuote.classList.remove('is-switching');
      }, 220);
    });
  }
  if (copyLineBtn) {
    copyLineBtn.addEventListener('click', () => copyText(FRIEND_NOTES[currentLineIdx], 'Note copied to share!'));
  }

  // Page 5: Wish Jar & WhatsApp
  const wishForm = document.getElementById('wish-form');
  const wishInput = document.getElementById('wish-input');
  const savedWishesEl = document.getElementById('saved-wishes');
  const waReplyBtn = document.getElementById('wa-reply-btn');

  function updateWhatsAppReplyHref() {
    if (!waReplyBtn) return;
    const latestWish = savedWishes.length > 0 ? savedWishes[savedWishes.length - 1] : null;
    const msg = latestWish
      ? `Heyy Bestu \uD83C\uDF80 Anuj! Just opened my Happy New Year 2027 surprise from Lucknow and my heart is so full. Happy New Year to you too! My 2027 wish: "${latestWish}"`
      : 'Heyy Bestu \uD83C\uDF80 Anuj! Just opened my Happy New Year 2027 surprise from Lucknow and I am smiling so much! Happy New Year 2027!';
    waReplyBtn.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
  }

  function renderWishes() {
    if (!savedWishesEl) return;
    savedWishesEl.innerHTML = '';
    savedWishes.slice(-4).forEach((w) => {
      const div = document.createElement('div');
      div.className = 'wish-lantern-pill';
      div.innerHTML = `<span>&ldquo;${escapeHtml(w)}&rdquo;</span><span class="wish-lantern-tag">Lit for 2027</span>`;
      savedWishesEl.appendChild(div);
    });
    updateWhatsAppReplyHref();
  }

  if (wishForm && wishInput) {
    wishForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = wishInput.value.trim();
      if (!val) return;
      savedWishes.push(val);
      saveKey(STORAGE_KEYS.wishes, savedWishes);
      wishInput.value = '';
      renderWishes();
      releaseSkyLantern();
      launchCelebrationSalvo();
      showToast('Your wish lantern is rising into the 2027 sky!');
    });
  }
  renderWishes();

  // Share Modal
  const shareModal = document.getElementById('share-modal');
  const shareOpenBtn = document.getElementById('share-open-btn');
  const waShareTrigger = document.getElementById('wa-share-trigger');
  const shareCloseBtn = document.getElementById('share-close-btn');
  const shareTextarea = document.getElementById('share-message-input');
  const waSendLink = document.getElementById('wa-send-link');
  const copyShareBtn = document.getElementById('copy-share-btn');
  const shareUrlNote = document.getElementById('share-url-note');

  function getShareUrl() {
    const href = window.location.href.split('#')[0];
    return href.startsWith('http://') || href.startsWith('https://') ? href : '';
  }

  function openShareModal() {
    const url = getShareUrl();
    const defaultMsg = url
      ? `Radhe Radhe & Happy New Year 2027, my bestie Divu! From your Bestu \uD83C\uDF80 Anuj (Lucknow \u2192 Ahmedabad, Gujarat) \u2014 I made 7 peaceful chapters of care, calm, and surprises just to remind you that you are never alone. Tap here and open the golden seal: ${url}`
      : `Radhe Radhe & Happy New Year 2027, my bestie Divu! From your Bestu \uD83C\uDF80 Anuj!`;
    if (shareTextarea) shareTextarea.value = defaultMsg;
    if (waSendLink) waSendLink.href = `https://wa.me/?text=${encodeURIComponent(defaultMsg)}`;
    if (shareUrlNote) shareUrlNote.textContent = url ? 'Single tap opens WhatsApp with your message and link ready to send.' : '';
    shareModal.classList.remove('is-hidden');
  }

  if (shareTextarea && waSendLink) {
    shareTextarea.addEventListener('input', () => {
      waSendLink.href = `https://wa.me/?text=${encodeURIComponent(shareTextarea.value)}`;
    });
  }
  if (shareOpenBtn) shareOpenBtn.addEventListener('click', openShareModal);
  if (waShareTrigger) waShareTrigger.addEventListener('click', openShareModal);
  if (shareCloseBtn) shareCloseBtn.addEventListener('click', () => shareModal.classList.add('is-hidden'));
  if (shareModal) {
    shareModal.addEventListener('click', (e) => {
      if (e.target === shareModal) shareModal.classList.add('is-hidden');
    });
  }
  if (copyShareBtn) copyShareBtn.addEventListener('click', () => copyText(shareTextarea.value, 'WhatsApp message copied!'));

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else fallbackCopy(text, successMsg);
  }
  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast(successMsg); } catch { showToast('Please copy manually'); }
    document.body.removeChild(ta);
  }
  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  // Gentle Music Box (bright joyful G-major melody)
  let audioCtx = null;
  let musicPlaying = false;
  let musicTimer = null;
  let noteStep = 0;
  const MELODY_HZ = [
    392.00, 493.88, 587.33, 783.99, 739.99, 587.33, 493.88, 587.33,
    329.63, 392.00, 493.88, 659.25, 587.33, 493.88, 392.00, 493.88,
    261.63, 329.63, 392.00, 523.25, 493.88, 392.00, 329.63, 392.00,
    293.66, 369.99, 440.00, 587.33, 523.25, 440.00, 392.00, 0,
  ];

  function playMusicNote() {
    if (!musicPlaying || !audioCtx) return;
    const freq = MELODY_HZ[noteStep % MELODY_HZ.length];
    noteStep += 1;
    if (freq > 0) {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.024, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.7);
    }
    musicTimer = setTimeout(playMusicNote, 760);
  }

  function startMusicBoxSoftly() {
    try {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!audioCtx) audioCtx = new AudioContextCtor();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      if (!musicPlaying) {
        musicPlaying = true;
        if (musicToggle) musicToggle.classList.add('is-playing');
        playMusicNote();
      }
    } catch { /* ignore */ }
  }

  function stopMusicBox() {
    musicPlaying = false;
    clearTimeout(musicTimer);
    if (musicToggle) musicToggle.classList.remove('is-playing');
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', () => (musicPlaying ? stopMusicBox() : startMusicBoxSoftly()));
  }

  // Ambient Canvas: Floating Marigold Petals & Star Sparkle Bursts
  const ambientCanvas = document.getElementById('ambient-canvas');
  const actx = ambientCanvas ? ambientCanvas.getContext('2d') : null;
  let petals = [];
  let burstStars = [];

  function resizeAmbient() {
    if (!ambientCanvas) return;
    ambientCanvas.width = window.innerWidth;
    ambientCanvas.height = window.innerHeight;
  }
  resizeAmbient();
  window.addEventListener('resize', resizeAmbient);

  const PETAL_COLORS = ['rgba(232, 178, 72, 0.50)', 'rgba(244, 206, 138, 0.52)', 'rgba(218, 138, 102, 0.42)', 'rgba(130, 184, 182, 0.36)'];
  for (let i = 0; i < 24; i++) {
    petals.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 4 + Math.random() * 5.5,
      vx: -0.3 + Math.random() * 0.6,
      vy: 0.32 + Math.random() * 0.62,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      sway: Math.random() * Math.PI * 2,
      color: PETAL_COLORS[i % PETAL_COLORS.length],
    });
  }

  function spawnSparkleBurst(x, y, count = 12) {
    const colors = ['#d99b2e', '#e8b95a', '#c96f4a', '#4d8a8e', '#f5dca4'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 1.6 + Math.random() * 4.2;
      burstStars.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        size: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI,
        alpha: 1,
        color: colors[i % colors.length],
      });
    }
  }

  function drawFourPointStar(ctx, x, y, size, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? size : size * 0.34;
      const a = (Math.PI * i) / 4;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  document.addEventListener('pointerdown', (e) => {
    const tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (currentPage === 'finale') launchFirework(e.clientX, e.clientY);
    else if (tag !== 'BUTTON' && !e.target.closest('button')) spawnSparkleBurst(e.clientX, e.clientY, 6);
  });

  function tickAmbient() {
    if (actx && ambientCanvas) {
      actx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);

      for (const p of petals) {
        p.sway += 0.015;
        p.x += p.vx + Math.sin(p.sway) * 0.45;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > ambientCanvas.height + 20) { p.y = -18; p.x = Math.random() * ambientCanvas.width; }
        if (p.x > ambientCanvas.width + 20) p.x = -18;
        if (p.x < -20) p.x = ambientCanvas.width + 18;
        actx.save();
        actx.translate(p.x, p.y);
        actx.rotate(p.rot);
        actx.fillStyle = p.color;
        actx.beginPath();
        actx.ellipse(0, 0, p.r, p.r * 0.56, 0, 0, Math.PI * 2);
        actx.fill();
        actx.restore();
      }

      for (let i = burstStars.length - 1; i >= 0; i--) {
        const s = burstStars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.075;
        s.rot += 0.08;
        s.alpha -= 0.022;
        if (s.alpha <= 0) { burstStars.splice(i, 1); continue; }
        drawFourPointStar(actx, s.x, s.y, s.size, s.rot, s.color, s.alpha);
      }
    }
    requestAnimationFrame(tickAmbient);
  }
  tickAmbient();

  // Finale Canvas: Golden Starburst Fireworks & Rising Sky Lanterns
  const fwCanvas = document.getElementById('fireworks-canvas');
  const fctx = fwCanvas ? fwCanvas.getContext('2d') : null;
  const launchBurstBtn = document.getElementById('launch-burst-btn');
  let sparks = [];
  let lanterns = [];

  function resizeFireworks() {
    if (!fwCanvas) return;
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
  }
  resizeFireworks();
  window.addEventListener('resize', () => { if (currentPage === 'finale') resizeFireworks(); });

  function launchFirework(x, y) {
    if (!fwCanvas) return;
    const palette = ['#fff0be', '#f7cf68', '#ffeed4', '#9ed9d6', '#ffb480'];
    const count = 56;
    const starMode = Math.random() > 0.35;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.08;
      const spd = starMode
        ? (i % 2 === 0 ? 4.8 : 2.3) + Math.random() * 0.9
        : 1.8 + Math.random() * 4.4;
      sparks.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        alpha: 1,
        decay: 0.009 + Math.random() * 0.008,
        size: 2.2 + Math.random() * 2.8,
        color: palette[i % palette.length],
      });
    }
  }

  function releaseSkyLantern() {
    if (!fwCanvas) return;
    lanterns.push({
      x: 40 + Math.random() * Math.max(200, window.innerWidth - 80),
      y: window.innerHeight + 20,
      vy: 1.05 + Math.random() * 0.75,
      sway: Math.random() * Math.PI * 2,
      scale: 0.9 + Math.random() * 0.55,
    });
  }

  function launchCelebrationSalvo() {
    if (!fwCanvas) return;
    resizeFireworks();
    const w = window.innerWidth;
    const h = window.innerHeight;
    launchFirework(w * 0.22, h * 0.32);
    setTimeout(() => launchFirework(w * 0.78, h * 0.28), 180);
    setTimeout(() => launchFirework(w * 0.50, h * 0.22), 380);
    setTimeout(() => launchFirework(w * 0.34, h * 0.44), 600);
    setTimeout(() => launchFirework(w * 0.68, h * 0.40), 780);
  }

  if (launchBurstBtn) {
    launchBurstBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      launchCelebrationSalvo();
      releaseSkyLantern();
      releaseSkyLantern();
      releaseSkyLantern();
      releaseSkyLantern();
      spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 26);
      showToast('Golden celebration launched for my Divu! Happy New Year 2027 ✨');
    });
  }

  setInterval(() => {
    if (currentPage === 'finale' && fwCanvas) {
      const x = 60 + Math.random() * Math.max(200, window.innerWidth - 120);
      const y = 90 + Math.random() * Math.max(180, window.innerHeight * 0.52);
      launchFirework(x, y);
    }
  }, 2400);

  function tickFireworks() {
    if (fctx && fwCanvas) {
      if (currentPage === 'finale') {
        fctx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);

        for (let i = lanterns.length - 1; i >= 0; i--) {
          const l = lanterns[i];
          l.sway += 0.025;
          l.y -= l.vy;
          l.x += Math.sin(l.sway) * 0.5;
          if (l.y < -50) { lanterns.splice(i, 1); continue; }
          fctx.save();
          fctx.translate(l.x, l.y);
          fctx.scale(l.scale, l.scale);
          const grad = fctx.createRadialGradient(0, 0, 2, 0, 0, 28);
          grad.addColorStop(0, 'rgba(255, 236, 174, 0.96)');
          grad.addColorStop(0.5, 'rgba(242, 180, 94, 0.52)');
          grad.addColorStop(1, 'rgba(242, 180, 94, 0)');
          fctx.fillStyle = grad;
          fctx.beginPath();
          fctx.arc(0, 0, 28, 0, Math.PI * 2);
          fctx.fill();
          fctx.fillStyle = 'rgba(255, 228, 160, 0.98)';
          fctx.beginPath();
          fctx.roundRect(-8, -11, 16, 20, 4);
          fctx.fill();
          fctx.restore();
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.982;
          s.vy = s.vy * 0.982 + 0.032;
          s.alpha -= s.decay;
          if (s.alpha <= 0) { sparks.splice(i, 1); continue; }
          fctx.save();
          fctx.globalAlpha = Math.max(0, s.alpha);
          fctx.shadowColor = s.color;
          fctx.shadowBlur = 10;
          fctx.fillStyle = s.color;
          fctx.beginPath();
          fctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          fctx.fill();
          fctx.restore();
        }
      } else if (sparks.length || lanterns.length) {
        sparks = [];
        lanterns = [];
        fctx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
      }
    }
    requestAnimationFrame(tickFireworks);
  }
  tickFireworks();

  // Lord Krishna Peaceful Blessing Cycler
  const KRISHNA_BLESSINGS = [
    'May Lord Krishna’s gentle flute bring quiet peace to your heart whenever life feels heavy, my bestie Divu.',
    'Radhe Radhe, Divu — just like a peacock feather keeps its beauty in every storm, may your gentle soul stay calm and bright.',
    'Whenever you feel alone, remember Kanha ji hears every unspoken prayer and watches over every step you take.',
    'May 2027 bring Vrindavan-like peace to your mind, warmth to your mornings, and loyal smiles to your days.',
    'Your devotion is your strength, my bestie — may Lord Krishna bless your heart with happiness that stays forever.',
  ];
  let krishnaIdx = 0;
  const krishnaBtn = document.getElementById('krishna-blessing-btn');
  const krishnaText = document.getElementById('krishna-blessing-text');
  if (krishnaBtn && krishnaText) {
    krishnaBtn.addEventListener('click', (e) => {
      krishnaText.classList.add('is-switching');
      spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 16);
      setTimeout(() => {
        krishnaIdx = (krishnaIdx + 1) % KRISHNA_BLESSINGS.length;
        krishnaText.textContent = `\u201C${KRISHNA_BLESSINGS[krishnaIdx]}\u201D`;
        krishnaText.classList.remove('is-switching');
      }, 240);
      showToast('Radhe Radhe — peaceful blessings for my bestie Divu!');
    });
  }

  // Dairy Milk Silk & Butterscotch Treat Promise Button
  const claimTreatBtn = document.getElementById('claim-treat-btn');
  const claimTreatLabel = document.getElementById('claim-treat-label');
  if (claimTreatBtn && claimTreatLabel) {
    claimTreatBtn.addEventListener('click', (e) => {
      claimTreatLabel.textContent = 'Reserved for Divu ✓';
      spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 22);
      openGiftScene('silk');
    });
  }

  // Smooth Scroll-Reveal Animations
  const revealItems = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window && revealItems.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-revealed'));
  }

  // Chapter IV: Calm Safe Space — Breathing Orb & Open-When Comfort Cards
  const breatheStage = document.querySelector('.breathe-stage');
  const breatheOrb = document.getElementById('breathe-orb');
  const breathePhase = document.getElementById('breathe-phase');
  const breatheSub = document.getElementById('breathe-sub');
  let breatheRunning = false;
  let breatheTimer = null;

  function runBreatheCycle() {
    if (!breatheRunning || !breatheStage || !breathePhase || !breatheSub) return;
    breatheStage.className = 'breathe-stage is-inhale';
    breathePhase.textContent = 'Inhale slowly';
    breatheSub.textContent = 'Welcome peace';
    breatheTimer = setTimeout(() => {
      if (!breatheRunning) return;
      breatheStage.className = 'breathe-stage is-hold';
      breathePhase.textContent = 'Hold gently';
      breatheSub.textContent = 'Kanha ji is with you';
      breatheTimer = setTimeout(() => {
        if (!breatheRunning) return;
        breatheStage.className = 'breathe-stage is-exhale';
        breathePhase.textContent = 'Exhale softly';
        breatheSub.textContent = 'Bestu \uD83C\uDF80 is here';
        breatheTimer = setTimeout(runBreatheCycle, 4000);
      }, 4000);
    }, 4000);
  }

  if (breatheOrb && breatheStage) {
    breatheOrb.addEventListener('click', () => {
      breatheRunning = !breatheRunning;
      clearTimeout(breatheTimer);
      if (breatheRunning) {
        runBreatheCycle();
      } else {
        breatheStage.className = 'breathe-stage';
        if (breathePhase) breathePhase.textContent = 'Tap to Breathe';
        if (breatheSub) breatheSub.textContent = 'With your Bestu \uD83C\uDF80';
      }
    });
  }

  const OPEN_WHEN = [
    {
      tag: 'Open When 01',
      title: 'You feel lonely',
      body: 'Stop believing the quiet room means nobody cares. Text "Bestu \uD83C\uDF80" right now — Anuj is in Lucknow, reading your message with his whole heart.',
    },
    {
      tag: 'Open When 02',
      title: 'You overthink at night',
      body: 'Not every quiet thought at 1 AM is true. Breathe slowly, think of Kanha ji\u2019s calm flute, and know you are genuinely valued and safe.',
    },
    {
      tag: 'Open When 03',
      title: 'You want to vent or cry',
      body: 'You never have to wear a fake smile around me. Bring the tired version, the quiet version, the messy version — all of you is safe with your Bestu.',
    },
    {
      tag: 'Open When 04',
      title: 'You need an instant smile',
      body: 'Picture this: golden fairy lights, smooth Dairy Milk Silk, two crunchy butterscotch ice cream scoops, and Anuj trying way too hard to make you laugh.',
    },
  ];
  const openWhenGrid = document.getElementById('open-when-grid');
  if (openWhenGrid) {
    OPEN_WHEN.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'open-when-card';
      btn.innerHTML = `<span class="ow-tag">${item.tag}</span><span class="ow-title">${item.title}</span><span class="ow-body is-hidden">${item.body}</span>`;
      btn.addEventListener('click', (e) => {
        const isOpen = btn.classList.toggle('is-open');
        btn.querySelector('.ow-body').classList.toggle('is-hidden', !isOpen);
        if (isOpen) spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 12);
      });
      openWhenGrid.appendChild(btn);
    });
  }

  // Chapter V: Divu & Her Bestu Anuj — Ping Button
  const BESTU_REASSURANCES = [
    '\u201CI am right here with you, Divu \u2014 always.\u201D',
    '\u201CYou are my heart\u2019s calm, my bestie \uD83C\uDF80. Never feel alone.\u201D',
    '\u201CWhenever you say Bestu \uD83C\uDF80, Anuj shows up with his whole heart.\u201D',
    '\u201CRadhe Radhe, Divu \u2014 Kanha ji holds your peace, and I hold your back.\u201D',
    '\u201COne thousand kilometers apart, still the closest friendship I treasure.\u201D',
  ];
  let bestuPingIdx = 0;
  const bestuPingBtn = document.getElementById('bestu-ping-btn');
  const bestuPingText = document.getElementById('bestu-ping-text');
  if (bestuPingBtn && bestuPingText) {
    bestuPingBtn.addEventListener('click', (e) => {
      bestuPingIdx = (bestuPingIdx + 1) % BESTU_REASSURANCES.length;
      bestuPingText.textContent = BESTU_REASSURANCES[bestuPingIdx];
      spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 18);
      showToast('Your Bestu \uD83C\uDF80 Anuj is right here with you!');
    });
  }

  // Save Waterfall & Long Drive Dream Trip button
  const saveDriveBtn = document.getElementById('save-drive-btn');
  const saveDriveLabel = document.getElementById('save-drive-label');
  if (saveDriveBtn && saveDriveLabel) {
    saveDriveBtn.addEventListener('click', (e) => {
      saveDriveLabel.textContent = 'Dream Trip Locked In \u2713';
      spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 24);
      showToast('Waterfall & long drive with Anuj (Bestu \uD83C\uDF80) saved for 2027!');
    });
  }

  const initialHash = (window.location.hash || '').replace('#', '');
  if (PAGES.includes(initialHash) && initialHash !== 'welcome') goToPage(initialHash, true);
})();
