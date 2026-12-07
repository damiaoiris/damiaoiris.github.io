// Ambient background: small pixel-art bots wandering the page, nodding to
// the bot-army search/LLM auditing framework the site is about.
(function () {
  "use strict";

  var canvas = document.getElementById("bot-canvas");
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext("2d");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Pixel-art robot icon, hand-traced to a 22(w) x 18(h) grid.
  var BOT_PATTERN = [
    ".......####...........",
    ".......####...........",
    "...........##.........",
    "...........##.........",
    ".....##############...",
    ".....##############...",
    "...##..............##.",
    "...##..............##.",
    "...##..............##.",
    "...##...##....##...##.",
    ".####...##....##...###",
    ".####...##....##...###",
    "...##...##....##...##.",
    "...##..............##.",
    "...##..............##.",
    "...##..............##.",
    ".....##############...",
    ".....##############...",
  ];
  var PATTERN_COLS = 22;
  var PATTERN_ROWS = BOT_PATTERN.length;

  var BOT_COUNT = 10;
  var MIN_SPEED = 0.12;
  var MAX_SPEED = 0.4;
  var COLOR_LIGHT = "#472468";
  var COLOR_DARK = "#b9a3e3";

  var bots = [];
  var width = 0;
  var height = 0;
  var dpr = Math.max(1, window.devicePixelRatio || 1);
  var botColor = COLOR_LIGHT;
  var rafId = null;

  function readThemeColor() {
    var theme = document.documentElement.getAttribute("data-theme");
    if (theme === "dark") {
      botColor = COLOR_DARK;
    } else if (theme === "light") {
      botColor = COLOR_LIGHT;
    } else {
      botColor = window.matchMedia("(prefers-color-scheme: dark)").matches ? COLOR_DARK : COLOR_LIGHT;
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function randomBot() {
    var angle = Math.random() * Math.PI * 2;
    var speed = MIN_SPEED + Math.random() * (MAX_SPEED - MIN_SPEED);
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 26 + Math.random() * 22,
      opacity: 0.35 + Math.random() * 0.3,
    };
  }

  function initBots() {
    bots = [];
    for (var i = 0; i < BOT_COUNT; i++) bots.push(randomBot());
  }

  function drawBot(bot) {
    var cell = bot.size / PATTERN_COLS;
    var w = PATTERN_COLS * cell;
    var h = PATTERN_ROWS * cell;

    ctx.save();
    ctx.translate(bot.x - w / 2, bot.y - h / 2);
    ctx.globalAlpha = bot.opacity;
    ctx.fillStyle = botColor;

    for (var row = 0; row < PATTERN_ROWS; row++) {
      var line = BOT_PATTERN[row];
      for (var col = 0; col < PATTERN_COLS; col++) {
        if (line.charAt(col) === "#") {
          // slight overlap avoids antialiased seams between adjacent cells
          ctx.fillRect(col * cell - 0.3, row * cell - 0.3, cell + 0.6, cell + 0.6);
        }
      }
    }

    ctx.restore();
  }

  function step(bot) {
    // gentle random steering
    bot.vx += (Math.random() - 0.5) * 0.04;
    bot.vy += (Math.random() - 0.5) * 0.04;

    var speed = Math.hypot(bot.vx, bot.vy);
    if (speed > MAX_SPEED) {
      bot.vx = (bot.vx / speed) * MAX_SPEED;
      bot.vy = (bot.vy / speed) * MAX_SPEED;
    } else if (speed < MIN_SPEED) {
      var scale = speed === 0 ? 1 : MIN_SPEED / speed;
      bot.vx *= scale;
      bot.vy *= scale;
    }

    bot.x += bot.vx;
    bot.y += bot.vy;

    var margin = bot.size * 1.2;
    if (bot.x < -margin) bot.x = width + margin;
    if (bot.x > width + margin) bot.x = -margin;
    if (bot.y < -margin) bot.y = height + margin;
    if (bot.y > height + margin) bot.y = -margin;
  }

  function render() {
    ctx.clearRect(0, 0, width, height);
    for (var i = 0; i < bots.length; i++) {
      if (!reduceMotion) step(bots[i]);
      drawBot(bots[i]);
    }
  }

  function loop() {
    render();
    if (!reduceMotion) rafId = requestAnimationFrame(loop);
  }

  function start() {
    readThemeColor();
    resize();
    initBots();
    render();
    if (!reduceMotion) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(loop);
    }
  }

  window.addEventListener("resize", function () {
    resize();
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!reduceMotion && !rafId) {
      rafId = requestAnimationFrame(loop);
    }
  });

  // al-folio's theme toggle sets data-theme on <html>; react live.
  new MutationObserver(function () {
    readThemeColor();
    if (reduceMotion) render();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  start();
})();
