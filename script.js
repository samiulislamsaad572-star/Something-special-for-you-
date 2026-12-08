/* =====================================
   1000 STARS FOR YOU
   PHASE 2 - MAIN JAVASCRIPT
===================================== */

const universe = document.getElementById("universe");
const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");

const startBtn = document.getElementById("startBtn");
const caption = document.getElementById("sceneCaption");

let width = 0;
let height = 0;
let stars = [];
let shootingStars = [];
let lastShootingStar = 0;
let started = false;

/* CANVAS SIZE */

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  createStars();
}

/* CREATE STARS */

function createStars() {
  stars = [];

  const total = Math.min(
    650,
    Math.floor((width * height) / 1300)
  );

  for (let i = 0; i < total; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.4 + 0.2,
      alpha: Math.random() * 0.7 + 0.2,
      speed: Math.random() * 0.015 + 0.003,
      phase: Math.random() * Math.PI * 2
    });
  }
}

/* DRAW STARS */

function drawStars(time) {
  for (const star of stars) {
    const glow =
      star.alpha +
      Math.sin(time * star.speed + star.phase) * 0.25;

    ctx.beginPath();
    ctx.arc(
      star.x,
      star.y,
      star.radius,
      0,
      Math.PI * 2
    );

    ctx.fillStyle =
      `rgba(225, 232, 255, ${Math.max(0.1, glow)})`;

    ctx.shadowBlur = 7;
    ctx.shadowColor = "rgba(180, 195, 255, 0.8)";
    ctx.fill();
  }

  ctx.shadowBlur = 0;
}

/* CREATE SHOOTING STAR */

function createShootingStar() {
  shootingStars.push({
    x: Math.random() * width * 0.8,
    y: Math.random() * height * 0.45,
    length: Math.random() * 100 + 60,
    speed: Math.random() * 7 + 5,
    opacity: 1
  });
}

/* DRAW SHOOTING STARS */

function drawShootingStars() {
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const star = shootingStars[i];

    const gradient = ctx.createLinearGradient(
      star.x,
      star.y,
      star.x - star.length,
      star.y + star.length * 0.45
    );

    gradient.addColorStop(0, "rgba(255,255,255,0.9)");
    gradient.addColorStop(1, "rgba(150,170,255,0)");

    ctx.beginPath();
    ctx.moveTo(star.x, star.y);
    ctx.lineTo(
      star.x - star.length,
      star.y + star.length * 0.45
    );

    ctx.strokeStyle = gradient;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    star.x += star.speed;
    star.y += star.speed * 0.45;
    star.opacity -= 0.012;

    if (star.opacity <= 0) {
      shootingStars.splice(i, 1);
    }
  }
}

/* MAIN ANIMATION */

function animate(time) {
  ctx.clearRect(0, 0, width, height);

  drawStars(time);
  drawShootingStars();

  if (time - lastShootingStar > 4200) {
    createShootingStar();
    lastShootingStar = time;
  }

  requestAnimationFrame(animate);
}

/* START STORY */

startBtn.addEventListener("click", () => {
  if (started) return;

  started = true;

  universe.classList.add("entered");
  startBtn.disabled = true;

  caption.textContent =
    "SAAD & JANNAT · WALKING HAND IN HAND";

  /* FIRST: HAND-HOLDING WALK */

  setTimeout(() => {
    caption.textContent =
      "A LITTLE CLOSER, UNDER A THOUSAND STARS";
  }, 5000);

  /* THEN: LOOKING AT EACH OTHER */

  setTimeout(() => {
    caption.textContent =
      "TWO HEARTS · ONE BEAUTIFUL MOMENT";
  }, 10000);
});

/* RESIZE */

window.addEventListener("resize", resizeCanvas);

/* INITIALIZE */

resizeCanvas();
requestAnimationFrame(animate);


 
/* =================================
   PHASE 3 - SPECIAL STAR INTERACTIONS
================================= */

const starJourney = document.getElementById("starJourney");
const specialStars = document.querySelectorAll(".special-star");
const starCounter = document.getElementById("starCounter");

const starMessage = document.getElementById("starMessage");
const messageTitle = document.getElementById("messageTitle");
const messageText = document.getElementById("messageText");
const messageKicker = document.getElementById("messageKicker");

const closeStarMessage = document.getElementById("closeStarMessage");
const nextStarBtn = document.getElementById("nextStarBtn");

const starFinale = document.getElementById("starFinale");
const closeFinale = document.getElementById("closeFinale");

let discoveredStars = new Set();
let activeStarIndex = 0;

const defaultMessages = [
  "Every beautiful journey begins with one little moment.",
  "Some moments become memories we want to keep forever.",
  "Even the quietest night feels special under the stars.",
  "A little kindness can make an ordinary day magical.",
  "Every chapter has something beautiful to discover.",
  "The smallest moments often mean the most.",
  "Some smiles make an entire universe feel brighter.",
  "A thousand stars cannot tell every little story.",
  "May this little universe always remind us of beautiful memories.",
  "And this is only the beginning of our story."
];

const starMessages =
  typeof CONFIG !== "undefined" &&
  Array.isArray(CONFIG.messages)
    ? CONFIG.messages
    : defaultMessages;

/* UPDATE COUNTER */

function updateStarCounter() {
  starCounter.textContent =
    `${discoveredStars.size} / 10 Stars Discovered`;
}

/* OPEN MESSAGE */

function openStarMessage(index) {
  activeStarIndex = index;

  const message = starMessages[index] || defaultMessages[index];

  messageKicker.textContent =
    `SPECIAL STAR ${index + 1} OF 10`;

  messageTitle.textContent =
    `A Star For You`;

  messageText.textContent = message;

  starMessage.classList.add("show");
}

/* CLOSE MESSAGE */

function hideStarMessage() {
  starMessage.classList.remove("show");

  if (discoveredStars.size === 10) {
    setTimeout(() => {
      starFinale.classList.add("show");
    }, 500);
  }
}

/* STAR CLICK EVENTS */

specialStars.forEach((star) => {
  star.addEventListener("click", () => {
    const index = Number(star.dataset.index);

    if (discoveredStars.has(index)) {
      openStarMessage(index);
      return;
    }

    discoveredStars.add(index);
    star.classList.add("discovered");

    updateStarCounter();
    openStarMessage(index);
  });
});

/* MESSAGE BUTTONS */

closeStarMessage.addEventListener(
  "click",
  hideStarMessage
);

nextStarBtn.addEventListener(
  "click",
  hideStarMessage
);

/* FINAL MESSAGE CLOSE */

closeFinale.addEventListener("click", () => {
  starFinale.classList.remove("show");
});

/* INITIAL COUNTER */

updateStarCounter();


/* =================================
   PHASE 4 - STORY ENGINE
================================= */

const beginStoryBtn = document.getElementById("beginStoryBtn");
const storyExperience = document.getElementById("storyExperience");

const chapterNumber = document.getElementById("chapterNumber");
const storyKicker = document.getElementById("storyKicker");
const storyTitle = document.getElementById("storyTitle");
const storyText = document.getElementById("storyText");

const previousChapterBtn =
  document.getElementById("previousChapterBtn");

const nextChapterBtn =
  document.getElementById("nextChapterBtn");

let currentChapter = 0;
let typingTimer = null;

const storyChapters = [
  {
    kicker: "THE BEGINNING",
    title: "A Beautiful Beginning",
    text: "Every beautiful story begins with a little moment. Somewhere beneath this endless sky, for saad and Jannat."
  },
  {
    kicker: "UNDER THE STARS",
    title: "A Thousand Little Moments",
    text: "আচ্ছা আপনার হাত ধরে কি আমি আবার কোনো এক শীতের রাতে চা খেতে পারি? ।। ."
  },
  {
    kicker: "A LITTLE PROMISE",
    title: "Through Every Chapter",
    text: "আমার কাছে আপনাকে সুন্দর, সুখী,মায়াবী বলার অনেক কারণ আছে। কিন্তু আমি কারণ ছাড়ায় বলতে চাই আপনি সুন্দর, আপনার চোখ গুলো মায়াবী ."
  },
  {
    kicker: "THE STORY CONTINUES",
    title: "Not The End",
    text: " সবার শেষে This little universe may have a thousand stars, you are the only i can see ."
  }
];

/* TYPEWRITER */

function typeStory(text) {
  clearInterval(typingTimer);

  storyText.textContent = "";

  let position = 0;

  typingTimer = setInterval(() => {
    storyText.textContent += text.charAt(position);
    position++;

    if (position >= text.length) {
      clearInterval(typingTimer);
    }
  }, 38);
}

/* DISPLAY CHAPTER */

function showChapter(index) {
  currentChapter = index;

  const chapter = storyChapters[index];

  chapterNumber.textContent =
    String(index + 1).padStart(2, "0");

  storyKicker.textContent = chapter.kicker;
  storyTitle.textContent = chapter.title;

  previousChapterBtn.disabled = index === 0;

  nextChapterBtn.textContent =
    index === storyChapters.length - 1
      ? "Finish Story ✦"
      : "Next Chapter →";

  typeStory(chapter.text);
}

/* START STORY */

beginStoryBtn.addEventListener("click", () => {
  starFinale.classList.remove("show");
  starJourney.style.display = "none";

  storyExperience.classList.add("show");

  showChapter(0);
});

/* PREVIOUS CHAPTER */

previousChapterBtn.addEventListener("click", () => {
  if (currentChapter > 0) {
    showChapter(currentChapter - 1);
  }
});

/* NEXT CHAPTER */

nextChapterBtn.addEventListener("click", () => {
  if (currentChapter < storyChapters.length - 1) {
    showChapter(currentChapter + 1);
  } else {
    clearInterval(typingTimer);

    storyTitle.textContent = "To Be Continued...";
    storyKicker.textContent = "OUR LITTLE UNIVERSE";
    storyText.textContent =
      "The stars may fade from the sky, but beautiful memories can stay with us. This is only the beginning of a new chapter.";

    previousChapterBtn.disabled = false;
    nextChapterBtn.textContent = "Read Again ✦";

    nextChapterBtn.onclick = () => {
      nextChapterBtn.onclick = null;
      showChapter(0);
    };
  }
});



/* =================================
   PHASE 5 - FINAL STAR ENGINE
================================= */

const finalStarUnlock =
  document.getElementById("finalStarUnlock");

const revealFinalStarBtn =
  document.getElementById("revealFinalStarBtn");

const grandEnding =
  document.getElementById("grandEnding");

const replayStoryBtn =
  document.getElementById("replayStoryBtn");

/* Show the final star after the last chapter */

nextChapterBtn.addEventListener("click", () => {
  if (currentChapter === storyChapters.length - 1) {
    finalStarUnlock.classList.add("show");
  }
});

/* Reveal the grand ending */

revealFinalStarBtn.addEventListener("click", () => {
  finalStarUnlock.classList.remove("show");
  grandEnding.classList.add("show");
});

/* Read the story again */

replayStoryBtn.addEventListener("click", () => {
  grandEnding.classList.remove("show");
  finalStarUnlock.classList.remove("show");

  showChapter(0);
});




/* =================================
   BACKGROUND MUSIC PLAYER
================================= */

const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");

if (backgroundMusic && musicToggle) {

  musicToggle.addEventListener("click", async function () {

    if (backgroundMusic.paused) {

      try {
        backgroundMusic.volume = 0.7;
        await backgroundMusic.play();

        musicToggle.classList.add("playing");
        musicToggle.innerHTML = '♫ <span>Pause Music</span>';
        musicToggle.setAttribute("aria-label", "Pause music");

      } catch (error) {

        console.error("Music playback error:", error);

        musicToggle.innerHTML = '♫ <span>Tap to Play</span>';
      }

    } else {

      backgroundMusic.pause();

      musicToggle.classList.remove("playing");
      musicToggle.innerHTML = '♫ <span>Play Music</span>';
      musicToggle.setAttribute("aria-label", "Play music");

    }

  });

  backgroundMusic.addEventListener("ended", function () {
    musicToggle.classList.remove("playing");
  });

}

/* PASSWORD VERIFICATION */

const PAGE_PASSWORD = "2803";

const passwordForm = document.getElementById("passwordForm");
const sitePassword = document.getElementById("sitePassword");
const passwordScreen = document.getElementById("passwordScreen");
const passwordError = document.getElementById("passwordError");

passwordForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (sitePassword.value === PAGE_PASSWORD) {
    passwordScreen.classList.add("unlocked");
    sitePassword.value = "";
  } else {
    passwordError.textContent = "Incorrect password. Try again.";
    sitePassword.value = "";
  }
}); 

