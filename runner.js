(() => {
  const section = document.querySelector("#runner");
  const play = section.querySelector("#runner-play");
  const pause = section.querySelector("#runner-pause");
  const help = section.querySelector("#runner-help");
  const scoreText = section.querySelector("#runner-score");
  const canvas = play.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const { width, height } = canvas;
  const ground = 102;
  const runnerX = 76;
  let mode = "demo";
  let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let visible = false;
  let frame = 0;
  let lastTime = 0;
  let distance = 0;
  let lift = 0;
  let velocity = 0;
  let obstacles = [{ x: 530, width: 22, height: 20 }];
  let displayedScore = 0;

  function draw() {
    ctx.fillStyle = "#03120b";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#123c28";
    for (let x = 24 - Math.floor(distance / 3) % 64; x < width; x += 64) {
      ctx.fillRect(x, 25, 15, 2);
      ctx.fillRect(x + 15, 27, 2, 10);
      ctx.fillRect(x + 17, 37, 22, 2);
    }
    ctx.fillStyle = "#36996b";
    ctx.fillRect(0, ground, width, 2);
    ctx.fillStyle = "#18452e";
    for (let x = -Math.floor(distance) % 32; x < width; x += 32) {
      ctx.fillRect(x, ground + 8, 12, 2);
    }
    for (const hazard of obstacles) {
      const x = Math.round(hazard.x);
      const top = ground - hazard.height;
      ctx.fillStyle = "#163c2b";
      ctx.fillRect(x, top, hazard.width, hazard.height);
      ctx.fillStyle = "#f3a34f";
      ctx.fillRect(x, top, hazard.width, 3);
      ctx.fillRect(x + 5, top + 7, 3, 3);
      ctx.fillRect(x + hazard.width - 8, top + 7, 3, 3);
    }

    const y = Math.round(ground - 29 - lift);
    const stride = lift > 0 ? 1 : Math.floor(distance / 18) % 2;
    ctx.fillStyle = "#78efae";
    ctx.fillRect(runnerX + 4, y, 15, 13);
    ctx.fillRect(runnerX + 1, y + 12, 15, 10);
    ctx.fillRect(runnerX + 2 + stride * 5, y + 22, 5, 7);
    ctx.fillRect(runnerX + 11 - stride * 5, y + 22, 5, 7);
    ctx.fillStyle = "#092419";
    ctx.fillRect(runnerX + 9, y + 5, 12, 4);
    ctx.fillStyle = "#c7ff8e";
    ctx.fillRect(runnerX + 16, y + 6, 4, 1);
    ctx.fillStyle = "#ffad54";
    ctx.fillRect(runnerX + 3, y + 13, 12, 2);
  }

  function update(now) {
    frame = 0;
    const dt = lastTime ? Math.min((now - lastTime) / 1000, .035) : 0;
    lastTime = now;
    const speed = 230 + Math.min(distance / 120, 105);
    const nearest = obstacles[0];
    if (mode === "demo" && lift === 0 && nearest.x - runnerX < 86 && nearest.x + nearest.width >= runnerX) {
      lift = 1;
      velocity = 315;
    }
    distance += speed * dt;
    lift = Math.max(0, lift + velocity * dt);
    velocity = lift > 0 ? velocity - 920 * dt : 0;


    for (const hazard of obstacles) hazard.x -= speed * dt;
    if (nearest.x + nearest.width < runnerX) obstacles.shift();
    if (obstacles.at(-1)?.x < width || obstacles.length === 0) {
      const previousX = obstacles.at(-1)?.x ?? width;
      obstacles.push({ x: Math.max(width, previousX + 255 + Math.random() * 120), width: 18 + Math.round(Math.random() * 12), height: 16 + Math.round(Math.random() * 12) });
    }

    const danger = obstacles[0];
    if (mode === "play" && danger.x < runnerX + 17 && danger.x + danger.width > runnerX + 3 && lift < danger.height) {
      mode = "crashed";
      help.textContent = "Run ended · Tap or press Space to try again";
      pause.disabled = true;
    }
    const score = Math.floor(distance / 35);
    if (score !== displayedScore) {
      displayedScore = score;
      scoreText.textContent = "Score " + score;
    }
    draw();
    schedule();
  }

  function schedule() {
    if (!frame && !paused && visible && !document.hidden && mode !== "crashed") {
      frame = requestAnimationFrame(update);
    }
  }

  function refreshLoop() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    schedule();
  }

  play.addEventListener("click", () => {
    if (mode !== "play") {
      mode = "play";
      distance = 0;
      lift = 0;
      obstacles = [{ x: 530, width: 22, height: 20 }];
      help.textContent = "Tap or press Space to jump";
    }
    if (!lift) {
      lift = 1;
      velocity = 315;
    }
    paused = false;
    pause.disabled = false;
    pause.textContent = "Pause";
    schedule();
  });

  pause.addEventListener("click", () => {
    paused = !paused;
    pause.textContent = paused ? "Resume" : "Pause";
    refreshLoop();
  });

  document.addEventListener("visibilitychange", refreshLoop);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refreshLoop();
  }).observe(section);

  if (paused) {
    pause.textContent = "Resume";
    help.textContent = "Tap the track or focus it and press Space to play";
  }
  section.hidden = false;
  draw();
})();
