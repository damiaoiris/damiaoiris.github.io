// Ambient background: small bots wandering the page, nodding to the
// bot-army search/LLM auditing framework the site is about.
(function () {
  "use strict";

  var canvas = document.getElementById("bot-canvas");
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext("2d");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var BOT_COUNT = 14;
  var MIN_SPEED = 0.15;
  var MAX_SPEED = 0.55;

  var bots = [];
  var width = 0;
  var height = 0;
  var dpr = Math.max(1, window.devicePixelRatio || 1);
  var bodyColor = "#999999";
  var accentColor = "#999999";
  var rafId = null;

  function readThemeColors() {
    var styles = getComputedStyle(document.documentElement);
    bodyColor = styles.getPropertyValue("--global-text-color-light").trim() || bodyColor;
    accentColor = styles.getPropertyValue("--global-theme-color").trim() || accentColor;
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
      size: 10 + Math.random() * 10,
      opacity: 0.25 + Math.random() * 0.3,
    };
  }

  function initBots() {
    bots = [];
    for (var i = 0; i < BOT_COUNT; i++) bots.push(randomBot());
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawBot(bot) {
    var s = bot.size;
    var angle = Math.atan2(bot.vy, bot.vx) + Math.PI / 2;

    ctx.save();
    ctx.translate(bot.x, bot.y);
    ctx.rotate(angle);
    ctx.globalAlpha = bot.opacity;

    // body
    ctx.fillStyle = bodyColor;
    roundRect(-s * 0.5, -s * 0.3, s, s * 0.65, s * 0.15);
    ctx.fill();

    // head
    roundRect(-s * 0.3, -s * 0.7, s * 0.6, s * 0.4, s * 0.12);
    ctx.fill();

    // antenna
    ctx.strokeStyle = bodyColor;
    ctx.lineWidth = Math.max(1, s * 0.06);
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.7);
    ctx.lineTo(0, -s * 0.95);
    ctx.stroke();

    // eyes + antenna tip
    ctx.fillStyle = accentColor;
    var eyeR = Math.max(1, s * 0.07);
    ctx.beginPath();
    ctx.arc(-s * 0.13, -s * 0.5, eyeR, 0, Math.PI * 2);
    ctx.arc(s * 0.13, -s * 0.5, eyeR, 0, Math.PI * 2);
    ctx.arc(0, -s * 0.95, eyeR, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function step(bot) {
    // gentle random steering
    bot.vx += (Math.random() - 0.5) * 0.05;
    bot.vy += (Math.random() - 0.5) * 0.05;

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

    var margin = bot.size * 1.5;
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
    readThemeColors();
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
    readThemeColors();
    if (reduceMotion) render();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  start();
})();
