const video = document.getElementById("sceneVideo");
const canvas = document.getElementById("frameCanvas");
const freezeFrame = document.getElementById("freezeFrame");
const hoverLayer = document.getElementById("hoverLayer");
const edgeTrigger = document.getElementById("edgeTrigger");
const blackout = document.getElementById("blackout");
const titleLockup = document.querySelector(".title-lockup");

const scenes = [
  {
    title: "Atmosphere",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    loopVideo: false,
    zones: [
      {
        x: 12,
        y: 18,
        width: 24,
        height: 34,
        title: "Art Direction",
        text: "Immersive digital worlds shaped with light, motion, and a strong editorial point of view."
      },
      {
        x: 43,
        y: 30,
        width: 18,
        height: 28,
        title: "Interaction",
        text: "Invisible spatial interfaces keep the frame cinematic while rewarding curious movement."
      },
      {
        x: 66,
        y: 16,
        width: 20,
        height: 40,
        title: "Motion Systems",
        text: "Precise transitions connect narrative scenes without breaking the full-screen composition."
      }
    ]
  },
  {
    title: "Production",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    loopVideo: false,
    zones: [
      {
        x: 9,
        y: 44,
        width: 22,
        height: 34,
        title: "Campaign Films",
        text: "Short-form cinematic pieces designed for launches, installations, and brand storytelling."
      },
      {
        x: 39,
        y: 14,
        width: 25,
        height: 30,
        title: "Experience Design",
        text: "Portfolio moments choreographed around timing, curiosity, and a sense of discovery."
      },
      {
        x: 70,
        y: 38,
        width: 18,
        height: 32,
        title: "Visual Identity",
        text: "Systems that translate cleanly from motion to stills, environments, and product surfaces."
      }
    ]
  },
  {
    title: "Finale",
    video: "https://media.w3.org/2010/05/sintel/trailer.mp4",
    loopVideo: true,
    loopDuration: 9000,
    zones: [
      {
        x: 15,
        y: 20,
        width: 20,
        height: 33,
        title: "Narrative",
        text: "A story-led approach for portfolios, showreels, and interactive brand presentations."
      },
      {
        x: 44,
        y: 50,
        width: 19,
        height: 30,
        title: "Direction",
        text: "Every frame has a job: establish mood, reveal capability, and invite the next move."
      },
      {
        x: 71,
        y: 17,
        width: 18,
        height: 42,
        title: "Contact",
        text: "Use the edge of the frame to restart the journey, or adapt this structure with your own media."
      }
    ]
  }
];

let currentSceneIndex = 0;
let isTransitioning = false;
let finaleTimer = null;

function setVideoSource(scene) {
  video.loop = scene.loopVideo;
  video.src = scene.video;
  video.load();
}

async function playScene(index) {
  clearTimeout(finaleTimer);
  isTransitioning = true;
  currentSceneIndex = index;

  const scene = scenes[currentSceneIndex];
  hoverLayer.classList.remove("is-active");
  titleLockup.classList.remove("is-hidden");
  freezeFrame.classList.remove("is-visible", "is-fading");
  video.classList.remove("is-playing");
  blackout.classList.remove("is-visible");

  setVideoSource(scene);

  try {
    await video.play();
  } catch (error) {
    console.warn("Autoplay was blocked. The scene will start after the first pointer move.", error);
    window.addEventListener("pointermove", () => video.play(), { once: true });
  }

  requestAnimationFrame(() => {
    video.classList.add("is-playing");
    isTransitioning = false;
  });

  if (scene.loopVideo) {
    finaleTimer = setTimeout(fadeToBlackAndRestart, scene.loopDuration);
  }
}

function captureLastFrame() {
  const width = video.videoWidth || window.innerWidth;
  const height = video.videoHeight || window.innerHeight;
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");
  context.drawImage(video, 0, 0, width, height);

  freezeFrame.src = canvas.toDataURL("image/jpeg", 0.92);
  freezeFrame.alt = `${scenes[currentSceneIndex].title} scene freeze frame`;
  freezeFrame.classList.add("is-visible");
  video.classList.remove("is-playing");
  titleLockup.classList.add("is-hidden");
  renderHoverZones(scenes[currentSceneIndex].zones);
}

function renderHoverZones(zones) {
  hoverLayer.innerHTML = "";

  zones.forEach((zone) => {
    const hotspot = document.createElement("div");
    hotspot.className = "hover-zone";
    hotspot.tabIndex = 0;
    hotspot.style.left = `${zone.x}%`;
    hotspot.style.top = `${zone.y}%`;
    hotspot.style.width = `${zone.width}%`;
    hotspot.style.height = `${zone.height}%`;

    const card = document.createElement("article");
    card.className = "popup-card";

    const heading = document.createElement("h2");
    heading.textContent = zone.title;

    const copy = document.createElement("p");
    copy.textContent = zone.text;

    card.append(heading, copy);
    hotspot.append(card);
    hoverLayer.append(hotspot);
  });

  requestAnimationFrame(() => hoverLayer.classList.add("is-active"));
}

function playNextScene() {
  if (isTransitioning) {
    return;
  }

  const nextIndex = (currentSceneIndex + 1) % scenes.length;
  isTransitioning = true;
  hoverLayer.classList.remove("is-active");
  freezeFrame.classList.add("is-fading");

  window.setTimeout(() => {
    playScene(nextIndex);
  }, 700);
}

function fadeToBlackAndRestart() {
  if (currentSceneIndex !== scenes.length - 1) {
    return;
  }

  isTransitioning = true;
  hoverLayer.classList.remove("is-active");
  titleLockup.classList.add("is-hidden");
  blackout.classList.add("is-visible");

  window.setTimeout(() => {
    playScene(0);
  }, 1500);
}

video.addEventListener("ended", () => {
  if (!scenes[currentSceneIndex].loopVideo) {
    captureLastFrame();
  }
});

edgeTrigger.addEventListener("mouseenter", playNextScene);

document.addEventListener("DOMContentLoaded", () => {
  playScene(0);
});
