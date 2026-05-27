const ZONE_LAYOUTS = [
  [
    { left: 'calc(44% - 1.75in)', top: '50%', width: '6%', height: '9%' },
    { left: 'calc(50% - 0.5in)', top: '50%', width: '6%', height: '9%' },
    { left: 'calc(57% + 0.25in)', top: '50%', width: '6%', height: '9%' },
  ],
  [
    { left: '54%', top: '80%', width: '8%', height: '12%' },
    { left: '63%', top: '75%', width: '8%', height: '12%' },
    { left: '75%', top: '77%', width: '8%', height: '12%' },
  ],
];

const SIZZLE_ZONE = { left: 'calc(42.5% - 0.5in)', top: 'calc(35.375%)', width: '27%', height: '33.75%' };

const scenes = [
  {
    videoSrc: 'videos/scene1.mp4',
    imageSrc: 'videos/menus/menu1.jpeg',
    zones: [
      {
        title: 'Hennessy Lunar New Year',
        date: 'January 2020',
        dateSubline: 'Holt Renfrew- Hennessy Lunar New Year',
        services: 'Creative Direction, Project Management, Execution, Operations, Marketing',
        description: 'Personalized gifting shop-in-shop in partnership with Holt Renfrew, offering limited editions with robotic custom engraving in Mandarin and English.',
        images: [
          'videos/menus/popups/project1/slide1.jpg',
          'videos/menus/popups/project1/slide2.jpeg',
          'videos/menus/popups/project1/slide3.jpeg',
          'videos/menus/popups/project1/slide4.jpg',
          'videos/menus/popups/project1/slide5.jpg',
          'videos/menus/popups/project1/slide6.jpg',
        ],
      },
      {
        title: 'Moët Hennessy Luxury Discovery Suite',
        date: 'December 2021',
        dateSubline: 'Moët Hennessy Luxury Discovery Suite',
        services: 'Creative Direction, Project Management, Brand Marketing, Logistics',
        description: 'A unique luxury shop-in-shop concept bringing ultra rare offerings to the Canadian market through a series of highly coveted white glove dinners and paired tastings led by winemakers from France.',
        images: [
          'videos/menus/popups/project2/slide1.jpg',
          'videos/menus/popups/project2/slide2.jpg',
          'videos/menus/popups/project2/slide3.jpg',
          'videos/menus/popups/project2/slide4.jpg',
          'videos/menus/popups/project2/slide5.jpg',
          'videos/menus/popups/project2/slide6.jpg',
        ],
      },
      {
        title: 'Moët Hennessy Luxury Atelier',
        date: 'December 2021',
        dateSubline: 'Moët Hennessy Luxury Atelier in Yorkdale',
        services: 'Project Management, Logistics, Brand Marketing',
        description: 'A holiday gifting pop-up kiosk in North America\'s premier luxury shopping destination. Limited editions, personalization and customizable holiday messaging.',
        images: [
          'videos/menus/popups/project3/slide6.jpg',
          'videos/menus/popups/project3/slide5.jpg',
          'videos/menus/popups/project3/slide4.jpg',
          'videos/menus/popups/project3/slide3.jpg',
          'videos/menus/popups/project3/slide2.jpg',
          'videos/menus/popups/project3/slide1.jpg',
        ],
      },
    ],
  },
  {
    videoSrc: 'videos/scene2.mp4',
    imageSrc: 'videos/menus/menu2.jpeg',
    zones: [
      {
        title: 'Interiors',
        date: '',
        dateSubline: '2019-2026 INTERIORS',
        services: 'Creative Direction, Art Direction, Set and Prop Mastering',
        description: 'A mix of interiors across a range of motifs and styles.',
        images: [
          'videos/menus/popups/project4/slide1.jpg',
          'videos/menus/popups/project4/slide2.jpg',
          'videos/menus/popups/project4/slide3.jpg',
          'videos/menus/popups/project4/slide4.jpg',
          'videos/menus/popups/project4/slide5.jpg',
          'videos/menus/popups/project4/slide6.jpg',
        ],
        shuffleCarousel: true,
      },
      {
        title: 'Editorial',
        date: '',
        dateSubline: '2019-2026 EDITORIALS',
        services: 'Creative Direction, Art Direction, Set and Prop Mastering',
        description: 'Disruptive and playful product editorial concepts. Special focus on Kirigami paper work, origami, and mathematical concentric designs.',
        images: [
          'videos/menus/popups/project5/slide1.jpeg',
          'videos/menus/popups/project5/slide2.jpg',
          'videos/menus/popups/project5/slide3.jpg',
          'videos/menus/popups/project5/slide4.jpg',
          'videos/menus/popups/project5/slide5.jpg',
          'videos/menus/popups/project5/slide6.jpg',
        ],
      },
      {
        title: 'Brand Activations',
        date: '',
        dateSubline: '2019-2026 BRAND ACTIVATION',
        services: 'Creative Direction, Art Direction, Brand Marketing',
        description: 'Clicquot Cafe 2018 · Clicquot Garden 2019 · L\'Oreal Beauty for Essie 2025 · Belvedere Vodka Made With Nature Summer Cinema · Mattel Santa\'s Workshop Union Station 2024 · Hennessy Stage at VELD 2019 and 2022 · Yorkville Murals Street Art Fair 2021 and 2022.',
        images: [
          'videos/menus/popups/project6/slide1.jpeg',
          'videos/menus/popups/project6/slide2.jpeg',
          'videos/menus/popups/project6/slide3.jpeg',
          'videos/menus/popups/project6/slide4.jpeg',
          'videos/menus/popups/project6/slide5.JPG',
          'videos/menus/popups/project6/slide6.jpeg',
        ],
      },
    ],
  },
  {
    videoSrc: 'videos/scene3.mp4',
    imageSrc: 'videos/menus/menu3.jpeg',
    sizzleVideo: 'videos/menus/popups/project7/sizzle.mp4',
    zones: [],
  },
];

let currentScene = 0;
let transitioning = false;
let menuActive = false;
let soundEnabled = false;
let hasStarted = false;
let advanceTriggerActive = false;
let popupIsOpen = false;
let popupBackdropArmed = false;

const MENU_AMBIENT_VOLUME = 0.2;
const DEFAULT_PLAYBACK_RATE = 1.4;
const SCENE_2_PLAYBACK_RATE = DEFAULT_PLAYBACK_RATE * 1.4;
const TRANSITION_MS = 220;
const INTRO_QUOTE_FADE_IN_MS = 2000;
const INTRO_QUOTE_HOLD_MS = 5000;
const INTRO_QUOTE_FADE_MS = 2000;
const INTRO_NAME_FADE_MS = 1500;
const INTRO_ENTER_DELAY_MS = 2000;
const INTRO_EXIT_MS = 1000;

const ambientAudio = new Audio('videos/audio/ambient.mp3');
ambientAudio.loop = true;
ambientAudio.volume = 0;
ambientAudio.preload = 'auto';
ambientAudio.load();

const videoEl = document.getElementById('video');
const menuImageEl = document.getElementById('menu-image');
const zonesEl = document.getElementById('zones');
let skipVideoResolver = null;
let videoBackResolver = null;

const backTrigger = document.getElementById('back-trigger');
const edgeTrigger = document.getElementById('edge-trigger');
const skipVideoTrigger = document.getElementById('skip-video-trigger');
const skipVideoDoubleTrigger = document.getElementById('skip-video-double-trigger');
const blackout = document.getElementById('blackout');
const popupOverlay = document.getElementById('popup-overlay');
const triptychStrip = document.getElementById('triptych-strip');
const popupDate = document.getElementById('popup-date');
const popupServices = document.getElementById('popup-services');
const popupDescription = document.getElementById('popup-description');
const popupClose = popupOverlay.querySelector('.popup-close');
const popupBackdrop = popupOverlay.querySelector('.popup-backdrop');
const videoOverlay = document.getElementById('video-overlay');
const sizzleVideo = document.getElementById('sizzle-video');
const videoOverlayClose = videoOverlay.querySelector('.video-overlay-close');
const videoOverlayBackdrop = videoOverlay.querySelector('.video-overlay-backdrop');
const startScreen = document.getElementById('start-screen');
const startTrigger = document.getElementById('start-trigger');
const introScreen = document.getElementById('intro-screen');
const introQuote = introScreen?.querySelector('.intro-quote');
const introName = introScreen?.querySelector('.intro-name');
const introEnter = introScreen?.querySelector('.intro-enter');

let introDismissed = false;
let introReadyForClick = false;

document.getElementById('ambient-video')?.remove();
document.getElementById('popup-ambient')?.remove();

function delay(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function waitForTransition(element, durationMs) {
  return Promise.race([
    new Promise((resolve) => {
      const onTransitionEnd = (event) => {
        if (event.target !== element || event.propertyName !== 'opacity') {
          return;
        }

        element.removeEventListener('transitionend', onTransitionEnd);
        resolve();
      };

      element.addEventListener('transitionend', onTransitionEnd);
    }),
    delay(durationMs + 30),
  ]);
}

async function waitForMediaTransition(element) {
  return Promise.race([
    new Promise((resolve) => {
      const onTransitionEnd = (event) => {
        if (event.target !== element || event.propertyName !== 'opacity') {
          return;
        }

        element.removeEventListener('transitionend', onTransitionEnd);
        resolve();
      };

      element.addEventListener('transitionend', onTransitionEnd);
    }),
    delay(TRANSITION_MS + 30),
  ]);
}

async function transitionVideoToMenu(imageSrc) {
  menuImageEl.classList.remove('is-hidden');
  await loadImage(imageSrc);

  requestAnimationFrame(() => {
    videoEl.classList.remove('is-active');
    menuImageEl.classList.add('is-active');
  });

  await waitForMediaTransition(menuImageEl);

  videoEl.pause();
  videoEl.classList.add('is-hidden');
  menuActive = true;
}

async function transitionMenuToVideo(videoSrc) {
  menuImageEl.classList.remove('is-active');
  menuActive = false;
  clearZones();

  videoEl.classList.remove('is-hidden');
  await loadVideo(videoSrc);

  requestAnimationFrame(() => {
    menuImageEl.classList.add('is-hidden');
    videoEl.classList.add('is-active');
  });

  await waitForMediaTransition(videoEl);
}

async function transitionMenuToMenu(imageSrc) {
  menuImageEl.classList.remove('is-active');
  await loadImage(imageSrc);

  requestAnimationFrame(() => {
    menuImageEl.classList.add('is-active');
  });

  await waitForMediaTransition(menuImageEl);
  menuActive = true;
}

async function transitionStartToVideo(videoSrc) {
  videoEl.classList.remove('is-hidden');
  await loadVideo(videoSrc);

  requestAnimationFrame(() => {
    startScreen.classList.add('is-hidden');
    videoEl.classList.add('is-active');
  });

  await waitForMediaTransition(videoEl);
}

function setBackTriggerActive(isActive) {
  backTrigger.classList.toggle('is-active', isActive);
  backTrigger.setAttribute('aria-hidden', String(!isActive));
  backTrigger.tabIndex = isActive ? 0 : -1;
}

function updateBackButtonVisibility() {
  if (transitioning) {
    setBackTriggerActive(false);
    return;
  }

  if (isPopupOpen() || isSizzleOpen()) {
    setBackTriggerActive(true);
    return;
  }

  if (!hasStarted || (introScreen && !introScreen.hidden)) {
    setBackTriggerActive(false);
    return;
  }

  if (menuActive) {
    setBackTriggerActive(true);
    return;
  }

  setBackTriggerActive(currentScene > 0);
}

function setSkipVideoActive(isActive, sceneIndex = currentScene) {
  skipVideoTrigger.classList.toggle('is-active', isActive);
  skipVideoTrigger.setAttribute('aria-hidden', String(!isActive));
  skipVideoTrigger.tabIndex = isActive ? 0 : -1;

  const showDoubleSkip = isActive && sceneIndex > 0;
  skipVideoDoubleTrigger.classList.toggle('is-active', showDoubleSkip);
  skipVideoDoubleTrigger.setAttribute('aria-hidden', String(!showDoubleSkip));
  skipVideoDoubleTrigger.tabIndex = showDoubleSkip ? 0 : -1;
}

function setAdvanceTriggerActive(isActive) {
  advanceTriggerActive = isActive;
  edgeTrigger.classList.toggle('is-active', isActive);
  edgeTrigger.setAttribute('aria-hidden', String(!isActive));
  edgeTrigger.tabIndex = isActive ? 0 : -1;
}

function isPopupOpen() {
  return popupIsOpen;
}

function isSizzleOpen() {
  return !videoOverlay.hidden && videoOverlay.classList.contains('is-open');
}

function canAdvanceOnClick() {
  return advanceTriggerActive && menuActive && !transitioning && !isPopupOpen() && !isSizzleOpen();
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    menuImageEl.onload = () => resolve();
    menuImageEl.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    menuImageEl.src = src;

    if (menuImageEl.complete && menuImageEl.naturalWidth > 0) {
      resolve();
    }
  });
}

function loadVideo(src) {
  return new Promise((resolve, reject) => {
    videoEl.onloadeddata = () => resolve();
    videoEl.onerror = () => reject(new Error(`Failed to load video: ${src}`));
    videoEl.src = src;
    videoEl.load();
  });
}

function enableSound() {
  soundEnabled = true;
  videoEl.muted = false;
  videoEl.volume = 1;
}

function startMenuAmbient() {
  ambientAudio.volume = MENU_AMBIENT_VOLUME;
  ambientAudio.play().catch((error) => {
    console.warn('Ambient playback failed:', error);
  });
}

function stopMenuAmbient() {
  ambientAudio.volume = 0;
  ambientAudio.pause();
  ambientAudio.currentTime = 0;
}

function pauseMenuAmbient() {
  ambientAudio.pause();
}

async function dismissIntro() {
  if (introDismissed || !introReadyForClick || !introScreen || introScreen.hidden) {
    return;
  }

  introDismissed = true;
  introScreen.classList.remove('is-clickable');
  introScreen.classList.add('is-exiting');
  await waitForTransition(introScreen, INTRO_EXIT_MS);
  introScreen.hidden = true;
  await beginExperience();
}

async function runIntroSequence() {
  if (!introScreen || !introQuote || !introName || !introEnter) {
    return;
  }

  requestAnimationFrame(() => {
    introQuote.classList.add('is-visible');
  });

  await delay(INTRO_QUOTE_FADE_IN_MS);
  await delay(INTRO_QUOTE_HOLD_MS);
  introQuote.classList.remove('is-visible');

  await delay(INTRO_QUOTE_FADE_MS);
  introQuote.classList.add('is-gone');

  introName.classList.add('is-visible');
  introReadyForClick = true;
  introScreen.classList.add('is-clickable');

  await delay(INTRO_ENTER_DELAY_MS);
  introEnter.classList.add('is-visible');
}

function initIntroScreen() {
  if (!introScreen) {
    return;
  }

  introScreen.addEventListener('click', () => {
    dismissIntro().catch((error) => {
      console.error('Intro dismiss error:', error);
    });
  });

  runIntroSequence().catch((error) => {
    console.error('Intro sequence error:', error);
  });
}

async function beginExperience() {
  if (hasStarted) {
    return;
  }

  hasStarted = true;

  try {
    enableSound();
    currentScene = 0;
    await transitionStartToVideo(scenes[0].videoSrc);
    const result = await playCurrentVideo();
    if (result === 'back') {
      return;
    }
    await showMenuForScene(0);
  } catch (error) {
    hasStarted = false;
    startScreen.classList.remove('is-hidden');
    console.error('Portfolio playback error:', error);
    transitioning = false;
    setAdvanceTriggerActive(false);
    blackout.classList.remove('is-visible');
  }
}

function finishVideoPlayback(resolve, reason, shouldShowSkip) {
  if (shouldShowSkip) {
    setSkipVideoActive(false);
  }

  skipVideoResolver = null;
  videoBackResolver = null;
  videoEl.onended = null;
  resolve(reason);
}

async function playCurrentVideo() {
  const playbackRate = currentScene === 1 ? SCENE_2_PLAYBACK_RATE : DEFAULT_PLAYBACK_RATE;
  videoEl.volume = 1;
  videoEl.muted = !soundEnabled;

  try {
    await videoEl.play();
    videoEl.playbackRate = playbackRate;
  } catch (error) {
    videoEl.muted = true;

    try {
      await videoEl.play();
      videoEl.playbackRate = playbackRate;
    } catch (retryError) {
      console.warn('Video playback failed:', retryError);
      throw retryError;
    }
  }

  if (soundEnabled) {
    videoEl.muted = false;
    videoEl.volume = 1;
  }

  const shouldShowSkip = currentScene < scenes.length;
  updateBackButtonVisibility();

  return new Promise((resolve) => {
    if (shouldShowSkip) {
      setSkipVideoActive(true, currentScene);
      skipVideoResolver = () => finishVideoPlayback(resolve, 'skip', shouldShowSkip);
      videoBackResolver = () => finishVideoPlayback(resolve, 'back', shouldShowSkip);
    }

    videoEl.onended = () => finishVideoPlayback(resolve, 'end', shouldShowSkip);
  });
}

function skipCurrentVideo() {
  if (!skipVideoResolver || menuActive) {
    return;
  }

  videoEl.pause();
  skipVideoResolver();
}

function clearZones() {
  zonesEl.replaceChildren();
}

function shuffleImages(images) {
  const shuffled = images.slice();

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function buildTriptychStrip(images) {
  triptychStrip.replaceChildren();
  const loopImages = images.concat(images);

  loopImages.forEach((src) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    triptychStrip.appendChild(img);
  });

  triptychStrip.style.animation = 'none';
  void triptychStrip.offsetWidth;
  triptychStrip.style.animation = '';
}

function openPopup(zone) {
  if (popupIsOpen) {
    return;
  }

  popupIsOpen = true;
  popupBackdropArmed = false;

  buildTriptychStrip(zone.shuffleCarousel ? shuffleImages(zone.images) : zone.images);
  if (zone.dateSubline) {
    popupDate.innerHTML = zone.date
      ? `${zone.date}<br>${zone.dateSubline}`
      : zone.dateSubline;
  } else {
    popupDate.textContent = zone.date;
  }
  popupServices.textContent = zone.services;
  popupDescription.textContent = zone.description;

  popupOverlay.hidden = false;
  requestAnimationFrame(() => {
    popupOverlay.classList.add('is-open');
  });
  updateBackButtonVisibility();

  window.setTimeout(() => {
    popupBackdropArmed = true;
  }, TRANSITION_MS + 20);
}

async function closePopup() {
  if (!popupIsOpen) {
    return;
  }

  popupIsOpen = false;
  popupBackdropArmed = false;
  popupOverlay.classList.remove('is-open');
  await waitForTransition(popupOverlay, TRANSITION_MS);
  popupOverlay.hidden = true;
  triptychStrip.replaceChildren();
  updateBackButtonVisibility();
}

function openVideoOverlay(src) {
  pauseMenuAmbient();
  sizzleVideo.src = src;
  sizzleVideo.currentTime = 0;
  videoOverlay.hidden = false;

  requestAnimationFrame(() => {
    videoOverlay.classList.add('is-open');
    sizzleVideo.play().catch((error) => {
      console.warn('Sizzle playback failed:', error);
    });
  });
  updateBackButtonVisibility();
}

async function closeVideoOverlay() {
  videoOverlay.classList.remove('is-open');
  sizzleVideo.pause();
  sizzleVideo.removeAttribute('src');
  sizzleVideo.load();
  await waitForTransition(videoOverlay, TRANSITION_MS);
  videoOverlay.hidden = true;

  if (menuActive) {
    startMenuAmbient();
  }

  updateBackButtonVisibility();
}

function injectSizzleZone() {
  clearZones();

  const zoneEl = document.createElement('div');
  zoneEl.className = 'zone zone-invisible';
  zoneEl.style.left = SIZZLE_ZONE.left;
  zoneEl.style.top = SIZZLE_ZONE.top;
  zoneEl.style.width = SIZZLE_ZONE.width;
  zoneEl.style.height = SIZZLE_ZONE.height;
  zoneEl.addEventListener('click', (event) => {
    event.stopPropagation();
    enableSound();
    openVideoOverlay(scenes[2].sizzleVideo);
  });
  zonesEl.appendChild(zoneEl);
}

function injectZones(sceneIndex) {
  clearZones();

  if (sceneIndex === 2) {
    injectSizzleZone();
    return;
  }

  const zoneData = scenes[sceneIndex].zones;
  const layouts = ZONE_LAYOUTS[sceneIndex];

  zoneData.forEach((zone, index) => {
    const layout = layouts[index];
    const zoneEl = document.createElement('div');
    zoneEl.className = sceneIndex === 0 ? 'zone zone-invisible' : 'zone';
    zoneEl.style.left = layout.left;
    zoneEl.style.top = layout.top;
    zoneEl.style.width = layout.width;
    zoneEl.style.height = layout.height;
    zoneEl.addEventListener('click', (event) => {
      event.stopPropagation();
      enableSound();
      openPopup(zone);
    });
    zonesEl.appendChild(zoneEl);
  });
}

function injectZonesAfterMenuImageRender(sceneIndex) {
  return new Promise((resolve) => {
    const injectAfterPaint = () => {
      requestAnimationFrame(() => {
        injectZones(sceneIndex);
        resolve();
      });
    };

    if (menuImageEl.complete && menuImageEl.naturalWidth > 0) {
      injectAfterPaint();
      return;
    }

    menuImageEl.addEventListener('load', injectAfterPaint, { once: true });
  });
}

async function showMenuForScene(index) {
  transitioning = true;
  setAdvanceTriggerActive(false);
  setBackTriggerActive(false);

  await transitionVideoToMenu(scenes[index].imageSrc);
  await injectZonesAfterMenuImageRender(index);

  transitioning = false;
  setAdvanceTriggerActive(true);
  updateBackButtonVisibility();
  startMenuAmbient();
}

async function playVideoForScene(index) {
  transitioning = true;
  setAdvanceTriggerActive(false);
  setSkipVideoActive(false);
  setBackTriggerActive(false);
  stopMenuAmbient();
  await transitionMenuToVideo(scenes[index].videoSrc);
  transitioning = false;
  const result = await playCurrentVideo();
  if (result === 'back') {
    return;
  }
  await showMenuForScene(index);
}

async function goBackFromMenu() {
  transitioning = true;
  setAdvanceTriggerActive(false);
  setBackTriggerActive(false);
  stopMenuAmbient();

  if (currentScene === 0) {
    await transitionMenuToVideo(scenes[0].videoSrc);
    transitioning = false;
    const result = await playCurrentVideo();
    if (result === 'back') {
      return;
    }
    await showMenuForScene(0);
    return;
  }

  currentScene -= 1;
  await transitionMenuToMenu(scenes[currentScene].imageSrc);
  await injectZonesAfterMenuImageRender(currentScene);
  transitioning = false;
  setAdvanceTriggerActive(true);
  updateBackButtonVisibility();
  startMenuAmbient();
}

async function goBackFromVideo() {
  if (currentScene === 0) {
    return;
  }

  if (videoBackResolver) {
    videoEl.pause();
    videoBackResolver();
  }

  transitioning = true;
  setSkipVideoActive(false);
  currentScene -= 1;
  await showMenuForScene(currentScene);
}

async function onBackAction() {
  if (transitioning) {
    return;
  }

  if (isSizzleOpen()) {
    await closeVideoOverlay();
    return;
  }

  if (isPopupOpen()) {
    await closePopup();
    return;
  }

  if (menuActive) {
    await goBackFromMenu();
    return;
  }

  if (currentScene > 0) {
    await goBackFromVideo();
  }
}

async function restartFromBeginning() {
  transitioning = true;
  setAdvanceTriggerActive(false);
  setSkipVideoActive(false);
  setBackTriggerActive(false);
  stopMenuAmbient();

  currentScene = 0;
  await transitionMenuToVideo(scenes[0].videoSrc);
  transitioning = false;
  const result = await playCurrentVideo();
  if (result === 'back') {
    return;
  }
  await showMenuForScene(0);
}

async function onAdvanceScene() {
  if (!canAdvanceOnClick()) {
    return;
  }

  enableSound();
  setAdvanceTriggerActive(false);

  if (currentScene === scenes.length - 1) {
    await restartFromBeginning();
    return;
  }

  currentScene += 1;
  await playVideoForScene(currentScene);
}

edgeTrigger.addEventListener('click', () => {
  onAdvanceScene().catch((error) => {
    console.error('Scene advance error:', error);
    transitioning = false;
    if (menuActive) {
      setAdvanceTriggerActive(true);
      updateBackButtonVisibility();
    }
  });
});

backTrigger.addEventListener('click', () => {
  onBackAction().catch((error) => {
    console.error('Back navigation error:', error);
    transitioning = false;
    updateBackButtonVisibility();
  });
});

skipVideoTrigger.addEventListener('click', () => {
  skipCurrentVideo();
});

skipVideoDoubleTrigger.addEventListener('click', () => {
  skipCurrentVideo();
});

popupClose.addEventListener('click', () => {
  closePopup().catch((error) => {
    console.error('Popup close error:', error);
  });
});
popupBackdrop.addEventListener('click', () => {
  if (!popupBackdropArmed) {
    return;
  }

  closePopup().catch((error) => {
    console.error('Popup close error:', error);
  });
});
videoOverlayClose.addEventListener('click', () => {
  closeVideoOverlay().catch((error) => {
    console.error('Video overlay close error:', error);
  });
});
videoOverlayBackdrop.addEventListener('click', () => {
  closeVideoOverlay().catch((error) => {
    console.error('Video overlay close error:', error);
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') {
    return;
  }

  if (isSizzleOpen()) {
    closeVideoOverlay().catch((error) => {
      console.error('Video overlay close error:', error);
    });
    return;
  }

  if (popupIsOpen) {
    closePopup().catch((error) => {
      console.error('Popup close error:', error);
    });
  }
});

if (startTrigger) {
  startTrigger.addEventListener('click', () => {
    beginExperience().catch((error) => {
      console.error('Start error:', error);
    });
  });
}

initIntroScreen();
