// oneko.js: https://github.com/adryd325/oneko.js

(function oneko() {
  // Guard against a second cat: if the script somehow runs twice (e.g. React
  // StrictMode double-invoking effects in dev, or fast-refresh re-mounting
  // the loader), don't spawn an overlapping duplicate.
  if (document.getElementById("oneko")) return;

  const isReducedMotion =
    window.matchMedia(`(prefers-reduced-motion: reduce)`) === true ||
    window.matchMedia(`(prefers-reduced-motion: reduce)`).matches === true;

  if (isReducedMotion) return;

  const nekoEl = document.createElement("div");
  let persistPosition = true;

  let nekoPosX = 32;
  let nekoPosY = 32;

  let mousePosX = 0;
  let mousePosY = 0;

  let frameCount = 0;
  let idleTime = 0;
  let idleAnimation = null;
  let idleAnimationFrame = 0;

  const nekoSpeed = 10;
  const spriteSets = {
    idle: [[-3, -3]],
    alert: [[-7, -3]],
    scratchSelf: [
      [-5, 0],
      [-6, 0],
      [-7, 0],
    ],
    scratchWallN: [
      [0, 0],
      [0, -1],
    ],
    scratchWallS: [
      [-7, -1],
      [-6, -2],
    ],
    scratchWallE: [
      [-2, -2],
      [-2, -3],
    ],
    scratchWallW: [
      [-4, 0],
      [-4, -1],
    ],
    tired: [[-3, -2]],
    sleeping: [
      [-2, 0],
      [-2, -1],
    ],
    N: [
      [-1, -2],
      [-1, -3],
    ],
    NE: [
      [0, -2],
      [0, -3],
    ],
    E: [
      [-3, 0],
      [-3, -1],
    ],
    SE: [
      [-5, -1],
      [-5, -2],
    ],
    S: [
      [-6, -3],
      [-7, -2],
    ],
    SW: [
      [-5, -3],
      [-6, -1],
    ],
    W: [
      [-4, -2],
      [-4, -3],
    ],
    NW: [
      [-1, 0],
      [-1, -1],
    ],
  };

  function init() {
    let nekoFile = "/oneko.gif"
    const curScript = document.currentScript
    if (curScript && curScript.dataset.cat) {
      nekoFile = curScript.dataset.cat
    }
    if (curScript && curScript.dataset.persistPosition) {
      if (curScript.dataset.persistPosition === "") {
        persistPosition = true;
      } else {
        persistPosition = JSON.parse(curScript.dataset.persistPosition.toLowerCase());
      }
    }

    if (persistPosition) {
      let storedNeko = JSON.parse(window.localStorage.getItem("oneko"));
      if (storedNeko !== null) {
        nekoPosX = storedNeko.nekoPosX;
        nekoPosY = storedNeko.nekoPosY;
        mousePosX = storedNeko.mousePosX;
        mousePosY = storedNeko.mousePosY;
        frameCount = storedNeko.frameCount;
        idleTime = storedNeko.idleTime;
        idleAnimation = storedNeko.idleAnimation;
        idleAnimationFrame = storedNeko.idleAnimationFrame;
        nekoEl.style.backgroundPosition = storedNeko.bgPos;
      }
    }

    nekoEl.id = "oneko";
    nekoEl.ariaHidden = true;
    nekoEl.style.width = "32px";
    nekoEl.style.height = "32px";
    nekoEl.style.position = "fixed";
    nekoEl.style.pointerEvents = "none";
    nekoEl.style.imageRendering = "pixelated";
    nekoEl.style.transformOrigin = "50% 50%";
    nekoEl.style.transition =
      "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)";
    nekoEl.style.left = `${nekoPosX - 16}px`;
    nekoEl.style.top = `${nekoPosY - 16}px`;
    nekoEl.style.zIndex = 2147483647;

    nekoEl.style.backgroundImage = `url(${nekoFile})`;

    document.body.appendChild(nekoEl);

    document.addEventListener("mousemove", function (event) {
      mousePosX = event.clientX;
      mousePosY = event.clientY;
    });

    document.addEventListener("click", function (event) {
      if (!nekoEl.isConnected) return;

      const rect = nekoEl.getBoundingClientRect();
      const withinCat =
        event.clientX >= rect.left - 6 &&
        event.clientX <= rect.right + 6 &&
        event.clientY >= rect.top - 6 &&
        event.clientY <= rect.bottom + 6;

      if (withinCat) {
        pet();
        return;
      }

      // Don't drop a treat on top of real, clickable UI — only on empty space
      const interactive = event.target.closest(
        "a, button, input, textarea, select, [role='button'], [contenteditable='true']"
      );
      if (interactive) return;

      dropTreat(event.clientX, event.clientY);
    });

    if (persistPosition) {
      window.addEventListener("beforeunload", function (event) {
        window.localStorage.setItem("oneko", JSON.stringify({
          nekoPosX: nekoPosX,
          nekoPosY: nekoPosY,
          mousePosX: mousePosX,
          mousePosY: mousePosY,
          frameCount: frameCount,
          idleTime: idleTime,
          idleAnimation: idleAnimation,
          idleAnimationFrame: idleAnimationFrame,
          bgPos: nekoEl.style.backgroundPosition
        }));
      });
    }

    window.requestAnimationFrame(onAnimationFrame);
  }

  let lastFrameTimestamp;

  function onAnimationFrame(timestamp) {
    // Stops execution if the neko element is removed from DOM
    if (!nekoEl.isConnected) {
      return;
    }
    if (!lastFrameTimestamp) {
      lastFrameTimestamp = timestamp;
    }
    if (timestamp - lastFrameTimestamp > 100) {
      lastFrameTimestamp = timestamp;
      frame();
    }
    window.requestAnimationFrame(onAnimationFrame);
  }

  const sparkleGlyphs = ["✦", "✧", "♡", "★", "･ﾟ"];

  function spawnGlyph(x, y, glyph, color, className) {
    const el = document.createElement("div");
    el.className = className || "oneko-sparkle";
    el.textContent = glyph;
    el.style.left = `${x - 6}px`;
    el.style.top = `${y - 6}px`;
    if (color) el.style.color = color;
    el.style.setProperty("--sx", `${(Math.random() - 0.5) * 24}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }

  function spawnSparkle(x, y) {
    spawnGlyph(
      x,
      y,
      sparkleGlyphs[Math.floor(Math.random() * sparkleGlyphs.length)],
      Math.random() > 0.5 ? "#ff4fb8" : "#b98cff"
    );
  }

  // --- Treats: click empty space to drop one, the cat runs over to eat it ---
  let treatX = null;
  let treatY = null;
  let treatEl = null;
  let eatingFrame = 0;

  // Every 3rd treat eaten, the cat grows a visible step; after the 3rd
  // step it holds for a moment, then eases back down to normal size.
  const GROW_STEP = 0.16;
  const GROWTH_CYCLE = 3;
  let treatsEaten = 0;

  function applyScale(scale) {
    nekoEl.style.transform = `scale(${scale})`;
  }

  function onTreatEaten() {
    treatsEaten += 1;
    applyScale(1 + treatsEaten * GROW_STEP);
    spawnGlyph(nekoPosX, nekoPosY - 20, "✦", "#ffd76a");

    if (treatsEaten >= GROWTH_CYCLE) {
      setTimeout(() => {
        applyScale(1);
        treatsEaten = 0;
      }, 1400);
    }
  }

  function dropTreat(x, y) {
    treatX = x;
    treatY = y;
    eatingFrame = 0;
    idleAnimation = null;
    idleAnimationFrame = 0;

    if (treatEl) treatEl.remove();
    treatEl = document.createElement("div");
    treatEl.className = "oneko-treat";
    treatEl.textContent = "🐟";
    treatEl.style.left = `${x - 9}px`;
    treatEl.style.top = `${y - 9}px`;
    document.body.appendChild(treatEl);
  }

  // --- Petting: click directly on the cat for a reaction + speech bubble ---
  const PET_LINES = [
    "purr... nice click",
    "meow. carry on.",
    "did someone say treats?",
    "*stretches* okay I'm up",
    "5 more minutes...",
    "you found the secret pet spot",
    "brb, chasing a sparkle",
  ];

  let isReacting = false;
  let reactFrame = 0;
  let bubbleEl = null;

  function showBubble(text) {
    if (bubbleEl) bubbleEl.remove();
    bubbleEl = document.createElement("div");
    bubbleEl.className = "oneko-bubble";
    bubbleEl.textContent = text;
    bubbleEl.style.left = `${nekoPosX}px`;
    bubbleEl.style.top = `${nekoPosY - 46}px`;
    document.body.appendChild(bubbleEl);
    setTimeout(() => {
      if (bubbleEl) {
        bubbleEl.remove();
        bubbleEl = null;
      }
    }, 2400);
  }

  function pet() {
    isReacting = true;
    reactFrame = 0;
    treatX = null;
    treatY = null;
    idleAnimation = null;
    idleAnimationFrame = 0;

    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        spawnGlyph(nekoPosX + (Math.random() - 0.5) * 26, nekoPosY - 6, "♡", "#ff4fb8");
      }, i * 70);
    }

    showBubble(PET_LINES[Math.floor(Math.random() * PET_LINES.length)]);
  }

  function setSprite(name, frame) {
    const sprite = spriteSets[name][frame % spriteSets[name].length];
    nekoEl.style.backgroundPosition = `${sprite[0] * 32}px ${sprite[1] * 32}px`;
  }

  function resetIdleAnimation() {
    idleAnimation = null;
    idleAnimationFrame = 0;
  }

  function idle() {
    idleTime += 1;

    // every ~ 20 seconds
    if (
      idleTime > 10 &&
      Math.floor(Math.random() * 200) == 0 &&
      idleAnimation == null
    ) {
      let avalibleIdleAnimations = ["sleeping", "scratchSelf"];
      if (nekoPosX < 32) {
        avalibleIdleAnimations.push("scratchWallW");
      }
      if (nekoPosY < 32) {
        avalibleIdleAnimations.push("scratchWallN");
      }
      if (nekoPosX > window.innerWidth - 32) {
        avalibleIdleAnimations.push("scratchWallE");
      }
      if (nekoPosY > window.innerHeight - 32) {
        avalibleIdleAnimations.push("scratchWallS");
      }
      idleAnimation =
        avalibleIdleAnimations[
        Math.floor(Math.random() * avalibleIdleAnimations.length)
        ];
    }

    switch (idleAnimation) {
      case "sleeping":
        if (idleAnimationFrame < 8) {
          setSprite("tired", 0);
          break;
        }
        setSprite("sleeping", Math.floor(idleAnimationFrame / 4));
        if (idleAnimationFrame % 40 === 0) {
          spawnGlyph(nekoPosX + 10, nekoPosY - 14, "z", "#b98cff");
        }
        if (idleAnimationFrame > 192) {
          resetIdleAnimation();
        }
        break;
      case "scratchWallN":
      case "scratchWallS":
      case "scratchWallE":
      case "scratchWallW":
      case "scratchSelf":
        setSprite(idleAnimation, idleAnimationFrame);
        if (idleAnimationFrame > 9) {
          resetIdleAnimation();
        }
        break;
      default:
        setSprite("idle", 0);
        return;
    }
    idleAnimationFrame += 1;
  }

  function frame() {
    frameCount += 1;

    // Petting reaction takes over completely for a moment
    if (isReacting) {
      setSprite("scratchSelf", reactFrame);
      reactFrame += 1;
      if (reactFrame > 9) {
        isReacting = false;
        reactFrame = 0;
      }
      return;
    }

    const hasTreat = treatX !== null;
    const targetX = hasTreat ? treatX : mousePosX;
    const targetY = hasTreat ? treatY : mousePosY;

    const diffX = nekoPosX - targetX;
    const diffY = nekoPosY - targetY;
    const distance = Math.sqrt(diffX ** 2 + diffY ** 2);

    // Reached the treat: eat it, then go back to normal behaviour
    if (hasTreat && distance < 24) {
      eatingFrame += 1;
      setSprite("scratchSelf", eatingFrame);
      if (eatingFrame === 1) {
        if (treatEl) {
          treatEl.remove();
          treatEl = null;
        }
        spawnSparkle(nekoPosX, nekoPosY - 4);
      }
      if (eatingFrame > 9) {
        treatX = null;
        treatY = null;
        eatingFrame = 0;
        onTreatEaten();
      }
      return;
    }

    if (!hasTreat && (distance < nekoSpeed || distance < 48)) {
      idle();
      return;
    }

    idleAnimation = null;
    idleAnimationFrame = 0;

    if (!hasTreat && idleTime > 1) {
      setSprite("alert", 0);
      // count down after being alerted before moving
      idleTime = Math.min(idleTime, 7);
      idleTime -= 1;
      return;
    }

    let direction;
    direction = diffY / distance > 0.5 ? "N" : "";
    direction += diffY / distance < -0.5 ? "S" : "";
    direction += diffX / distance > 0.5 ? "W" : "";
    direction += diffX / distance < -0.5 ? "E" : "";
    setSprite(direction, frameCount);

    nekoPosX -= (diffX / distance) * nekoSpeed;
    nekoPosY -= (diffY / distance) * nekoSpeed;

    nekoPosX = Math.min(Math.max(16, nekoPosX), window.innerWidth - 16);
    nekoPosY = Math.min(Math.max(16, nekoPosY), window.innerHeight - 16);

    nekoEl.style.left = `${nekoPosX - 16}px`;
    nekoEl.style.top = `${nekoPosY - 16}px`;

    if (frameCount % 4 === 0) {
      spawnSparkle(nekoPosX, nekoPosY + 10);
    }
  }

  init();
})();