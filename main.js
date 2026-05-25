const video = document.getElementById("scene-video");
const freezeFrame = document.getElementById("freeze-frame");
const freezeCanvas = document.getElementById("freeze-canvas");
const hotspots = document.getElementById("hotspots");
const rightEdge = document.getElementById("right-edge");
const blackout = document.getElementById("blackout");
const sceneStatus = document.getElementById("scene-status");

const sceneDuration = 6200;
const finalSceneHold = 1400;
const transitionDelay = 720;
const fadeToBlackDuration = 2000;
const sourceCanvas = document.createElement("canvas");
const sourceContext = sourceCanvas.getContext("2d");
const frameSize = {
  width: 1920,
  height: 1080,
};

sourceCanvas.width = frameSize.width;
sourceCanvas.height = frameSize.height;

const scenes = [
  {
    name: "Origin",
    status: "Scene 01 / Origin",
    palette: ["#10182d", "#294166", "#d2a654", "#f4f0df"],
    accent: "#f1b95f",
    caption: "STRATEGY / IDENTITY / DIRECTION",
    zones: [
      {
        x: 11,
        y: 18,
        width: 21,
        height: 24,
        title: "Brand Systems",
        body: "Cohesive visual languages for founders, studios, and ambitious product teams.",
      },
      {
        x: 39,
        y: 49,
        width: 20,
        height: 24,
        title: "Launch Films",
        body: "Mood-rich storyboards and launch moments built to feel immediate and memorable.",
      },
      {
        x: 66,
        y: 22,
        width: 18,
        height: 31,
        title: "Art Direction",
        body: "High-contrast palettes, atmosphere, and motion cues shaped for premium campaigns.",
      },
    ],
  },
  {
    name: "Signal",
    status: "Scene 02 / Signal",
    palette: ["#081016", "#163531", "#47b897", "#e8fff5"],
    accent: "#73ffd6",
    caption: "PRODUCT / INTERACTION / SYSTEMS",
    zones: [
      {
        x: 13,
        y: 48,
        width: 19,
        height: 28,
        title: "Experience Design",
        body: "Interfaces with sharp hierarchy, tactile motion, and a clean path from idea to action.",
      },
      {
        x: 42,
        y: 16,
        width: 22,
        height: 25,
        title: "Product Narratives",
        body: "Positioning and digital storytelling that make technical work easy to understand.",
      },
      {
        x: 69,
        y: 52,
        width: 19,
        height: 24,
        title: "Design Systems",
        body: "Reusable components, type scales, and motion rules that keep teams moving quickly.",
      },
    ],
  },
  {
    name: "Afterglow",
    status: "Scene 03 / Afterglow",
    palette: ["#130b19", "#321542", "#be6bd9", "#fff0ff"],
    accent: "#ee93ff",
    caption: "PORTFOLIO / INSTALLATION / FUTURES",
    zones: [
      {
        x: 9,
        y: 23,
        width: 22,
        height: 25,
        title: "Immersive Web",
        body: "Fullscreen portfolio moments, atmospheric microsites, and cinematic campaign pages.",
      },
      {
        x: 39,
        y: 42,
        width: 21,
        height: 28,
        title: "Creative Technology",
        body: "Prototype-led builds that blend motion, interaction, and strong front-end foundations.",
      },
      {
        x: 67,
        y: 18,
        width: 20,
        height: 33,
        title: "Future Concepts",
        body: "Speculative design systems for new products, installations, and cultural launches.",
      },
    ],
  },
];

let activeSceneIndex = 0;
let activeAnimationFrame = 0;
let activeTimeout = 0;
let activeStream = null;
let activeSceneState = "idle";

function fitCover(sourceWidth, sourceHeight, targetWidth, targetHeight) {
  const scale = Math.max(targetWidth / sourceWidth, targetHeight / sourceHeight);
  const width = sourceWidth * scale;
  const height = sourceHeight * scale;

  return {
    width,
    height,
    x: (targetWidth - width) / 2,
    y: (targetHeight - height) / 2,
  };
}

function interpolateColor(start, end, amount) {
  const startNumber = Number.parseInt(start.slice(1), 16);
  const endNumber = Number.parseInt(end.slice(1), 16);
  const startRgb = [
    (startNumber >> 16) & 255,
    (startNumber >> 8) & 255,
    startNumber & 255,
  ];
  const endRgb = [
    (endNumber >> 16) & 255,
    (endNumber >> 8) & 255,
    endNumber & 255,
  ];
  const rgb = startRgb.map((channel, index) => {
    return Math.round(channel + (endRgb[index] - channel) * amount);
  });

  return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

function drawMountainRange(context, scene, progress, layer) {
  const { width, height } = frameSize;
  const drift = progress * (80 + layer * 34);
  const baseY = height * (0.53 + layer * 0.085);
  const amplitude = 85 + layer * 58;
  const step = width / 7;

  context.beginPath();
  context.moveTo(0, height);
  context.lineTo(0, baseY);

  for (let index = 0; index <= 8; index += 1) {
    const x = index * step;
    const wave = Math.sin(index * 1.35 + layer * 0.9 + progress * Math.PI * 2);
    const peakY = baseY - amplitude * (0.52 + Math.abs(wave) * 0.55);
    context.lineTo(x - drift % step, peakY);
  }

  context.lineTo(width, height);
  context.closePath();
  context.fillStyle = `rgba(0, 0, 0, ${0.18 + layer * 0.13})`;
  context.fill();
}

function drawLightBeam(context, scene, progress, index) {
  const { width, height } = frameSize;
  const originX = width * (0.24 + index * 0.23);
  const sweep = Math.sin(progress * Math.PI * 2 + index * 1.4) * width * 0.08;
  const beamWidth = width * (0.12 + index * 0.025);
  const gradient = context.createLinearGradient(originX, 0, originX + sweep, height);

  gradient.addColorStop(0, "rgba(255, 255, 255, 0)");
  gradient.addColorStop(0.45, `${scene.accent}24`);
  gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

  context.save();
  context.translate(originX + sweep, height * 0.5);
  context.rotate(-0.32 + index * 0.18);
  context.fillStyle = gradient;
  context.fillRect(-beamWidth / 2, -height, beamWidth, height * 2);
  context.restore();
}

function drawFilmGrain(context, progress) {
  const { width, height } = frameSize;

  context.save();
  context.globalAlpha = 0.055;
  context.fillStyle = "#ffffff";

  for (let index = 0; index < 180; index += 1) {
    const x = (Math.sin(index * 91.17 + progress * 31.4) * 0.5 + 0.5) * width;
    const y = (Math.cos(index * 53.91 + progress * 27.8) * 0.5 + 0.5) * height;
    context.fillRect(x, y, 1.4, 1.4);
  }

  context.restore();
}

function drawSceneFrame(scene, progress) {
  const { width, height } = frameSize;
  const pulse = Math.sin(progress * Math.PI);
  const pan = progress * width * 0.045;
  const background = sourceContext.createLinearGradient(0, 0, width, height);

  background.addColorStop(0, interpolateColor(scene.palette[0], scene.palette[1], progress * 0.62));
  background.addColorStop(0.62, scene.palette[1]);
  background.addColorStop(1, interpolateColor(scene.palette[2], scene.palette[0], 0.35 + progress * 0.25));

  sourceContext.fillStyle = background;
  sourceContext.fillRect(0, 0, width, height);

  for (let index = 0; index < 3; index += 1) {
    drawLightBeam(sourceContext, scene, progress, index);
  }

  sourceContext.save();
  sourceContext.translate(-pan, 0);
  drawMountainRange(sourceContext, scene, progress, 0);
  drawMountainRange(sourceContext, scene, progress, 1);
  drawMountainRange(sourceContext, scene, progress, 2);
  sourceContext.restore();

  const glow = sourceContext.createRadialGradient(
    width * (0.7 - progress * 0.24),
    height * (0.28 + Math.sin(progress * Math.PI * 2) * 0.04),
    0,
    width * (0.7 - progress * 0.24),
    height * 0.3,
    width * (0.18 + pulse * 0.11),
  );

  glow.addColorStop(0, `${scene.palette[3]}d9`);
  glow.addColorStop(0.24, `${scene.accent}70`);
  glow.addColorStop(1, "rgba(255, 255, 255, 0)");
  sourceContext.fillStyle = glow;
  sourceContext.fillRect(0, 0, width, height);

  sourceContext.save();
  sourceContext.globalAlpha = 0.45;
  sourceContext.strokeStyle = scene.palette[3];
  sourceContext.lineWidth = 2;

  for (let index = 0; index < 9; index += 1) {
    const y = height * (0.58 + index * 0.046);
    const curve = Math.sin(progress * Math.PI * 2 + index) * 28;

    sourceContext.beginPath();
    sourceContext.moveTo(width * 0.06, y);
    sourceContext.bezierCurveTo(width * 0.36, y - 60 - curve, width * 0.61, y + 34 + curve, width * 0.94, y - 12);
    sourceContext.stroke();
  }

  sourceContext.restore();

  sourceContext.save();
  sourceContext.fillStyle = "rgba(0, 0, 0, 0.24)";
  sourceContext.fillRect(0, 0, width, height);
  sourceContext.fillStyle = "rgba(255, 255, 255, 0.74)";
  sourceContext.font = "700 26px Inter, Arial, sans-serif";
  sourceContext.letterSpacing = "8px";
  sourceContext.fillText(scene.caption, width * 0.075, height * 0.85);
  sourceContext.restore();

  drawFilmGrain(sourceContext, progress);
}

function stopActivePlayback() {
  window.cancelAnimationFrame(activeAnimationFrame);
  window.clearTimeout(activeTimeout);

  if (activeStream) {
    activeStream.getTracks().forEach((track) => track.stop());
    activeStream = null;
  }
}

function resetFreezeFrame() {
  freezeFrame.classList.remove("is-visible");
  freezeCanvas.classList.remove("is-visible");
  freezeFrame.removeAttribute("src");
}

function renderHotspots(scene) {
  hotspots.innerHTML = "";

  scene.zones.forEach((zone) => {
    const button = document.createElement("button");
    const card = document.createElement("article");
    const title = document.createElement("h2");
    const body = document.createElement("p");

    button.type = "button";
    button.className = "hotspot";
    button.style.left = `${zone.x}%`;
    button.style.top = `${zone.y}%`;
    button.style.width = `${zone.width}%`;
    button.style.height = `${zone.height}%`;
    button.setAttribute("aria-label", zone.title);

    card.className = "hotspot-card";
    title.textContent = zone.title;
    body.textContent = zone.body;

    card.append(title, body);
    button.append(card);
    hotspots.append(button);
  });
}

function captureFreezeFrame() {
  const canvasContext = freezeCanvas.getContext("2d");
  const videoWidth = video.videoWidth || frameSize.width;
  const videoHeight = video.videoHeight || frameSize.height;

  freezeCanvas.width = window.innerWidth;
  freezeCanvas.height = window.innerHeight;

  const cover = fitCover(videoWidth, videoHeight, freezeCanvas.width, freezeCanvas.height);

  canvasContext.clearRect(0, 0, freezeCanvas.width, freezeCanvas.height);
  canvasContext.drawImage(video, cover.x, cover.y, cover.width, cover.height);

  try {
    freezeFrame.src = freezeCanvas.toDataURL("image/png");
    freezeFrame.classList.add("is-visible");
    freezeCanvas.classList.remove("is-visible");
  } catch (error) {
    freezeCanvas.classList.add("is-visible");
    freezeFrame.classList.remove("is-visible");
  }
}

function showFrozenScene() {
  const scene = scenes[activeSceneIndex];

  activeSceneState = "frozen";
  captureFreezeFrame();
  renderHotspots(scene);
  hotspots.classList.add("is-active");
  sceneStatus.textContent = `${scene.status} / Hover zones are active`;
  sceneStatus.classList.add("is-visible");
  video.classList.add("is-hidden");

  if (activeSceneIndex === scenes.length - 1) {
    activeTimeout = window.setTimeout(fadeOutAndRestart, finalSceneHold);
  }
}

function playScene(index) {
  const scene = scenes[index];
  const stream = sourceCanvas.captureStream(30);
  const startTime = performance.now();

  stopActivePlayback();
  activeSceneIndex = index;
  activeStream = stream;
  activeSceneState = "playing";
  hotspots.classList.remove("is-active");
  blackout.classList.remove("is-visible");
  sceneStatus.textContent = `${scene.status} / Playing`;
  sceneStatus.classList.remove("is-visible");
  resetFreezeFrame();

  video.srcObject = stream;
  video.classList.remove("is-hidden");
  video.muted = true;
  video.playsInline = true;

  const animate = (time) => {
    const elapsed = time - startTime;
    const progress = Math.min(elapsed / sceneDuration, 1);

    drawSceneFrame(scene, progress);

    if (progress < 1) {
      activeAnimationFrame = window.requestAnimationFrame(animate);
      return;
    }

    drawSceneFrame(scene, 1);
    video.dispatchEvent(new Event("ended"));
  };

  video.play().catch(() => {
    sceneStatus.textContent = "Tap or click to begin playback";
    sceneStatus.classList.add("is-visible");
  });

  drawSceneFrame(scene, 0);
  activeAnimationFrame = window.requestAnimationFrame(animate);
}

function transitionToNextScene() {
  if (activeSceneState !== "frozen" || activeSceneIndex >= scenes.length - 1) {
    return;
  }

  activeSceneState = "transitioning";
  hotspots.classList.remove("is-active");
  sceneStatus.classList.remove("is-visible");
  resetFreezeFrame();

  activeTimeout = window.setTimeout(() => {
    playScene(activeSceneIndex + 1);
  }, transitionDelay);
}

function fadeOutAndRestart() {
  if (activeSceneIndex !== scenes.length - 1 || activeSceneState !== "frozen") {
    return;
  }

  activeSceneState = "restarting";
  hotspots.classList.remove("is-active");
  sceneStatus.classList.remove("is-visible");
  blackout.classList.add("is-visible");

  activeTimeout = window.setTimeout(() => {
    playScene(0);
  }, fadeToBlackDuration);
}

video.addEventListener("ended", showFrozenScene);
rightEdge.addEventListener("mouseenter", transitionToNextScene);
window.addEventListener("resize", () => {
  if (activeSceneState === "frozen") {
    captureFreezeFrame();
  }
});
window.addEventListener("pointerdown", () => {
  if (activeSceneState === "playing" && video.paused) {
    video.play();
  }
});

playScene(0);
