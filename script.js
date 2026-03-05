document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const submitBtn = document.getElementById("submitBtn");
  const nameInput = document.getElementById("nameInput");
  const mainCard = document.getElementById("mainCard");
  const celebrationScreen = document.getElementById("celebrationScreen");
  const celebrationMessage = document.getElementById("celebrationMessage");
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  // Confetti state
  let confettiParticles = [];
  let animationId;
  let isAnimating = false;
  // Handle Canvas Resize
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas(); // Ensure initial size is correct
  // Event Listeners for submission
  submitBtn.addEventListener("click", handleCelebrate);
  nameInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleCelebrate();
  });
  // Main handler
  function handleCelebrate() {
    const name = nameInput.value.trim();

    // Blank input validation with shake effect
    if (!name) {
      mainCard.classList.remove("shake");
      // Trigger reflow to restart animation
      void mainCard.offsetWidth;
      mainCard.classList.add("shake");
      nameInput.focus();
      return;
    }
    // Setup the message precisely per requirements
    celebrationMessage.innerHTML = `🎉 Congratulations, <strong>${escapeHTML(name)}!</strong><br>Wishing you success, happiness,<br>and endless achievements ahead! ✨`;

    // Smoothly hide the glassmorphism input card
    mainCard.classList.add("fade-out");

    // After card starts fading, begin celebration
    celebrationScreen.classList.remove("hidden");
    celebrationScreen.classList.add("show");
    canvas.classList.add("active");
    // Start lightweight canvas confetti
    startConfetti();
    // Automatically fade out confetti animation gently after ~4.5 seconds
    setTimeout(() => {
      stopConfetti();
    }, 4500);
  }
  // Security escaping
  function escapeHTML(str) {
    return str.replace(
      /[&<>'"]/g,
      (tag) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          "'": "&#39;",
          '"': "&quot;",
        })[tag] || tag,
    );
  }
  /* =========================================================
       Lightweight Vanilla JS Confetti Implementation
       Optimized to avoid browser crashes / lag
       ========================================================= */

  // Vivid professional colors
  const colors = [
    "#ff9a9e",
    "#fecfef",
    "#A8D8EA",
    "#AA96DA",
    "#FCBAD3",
    "#FFFFD2",
  ];
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height - canvas.height;
      this.size = Math.random() * 8 + 6; // Random size 6 to 14
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.speedY = Math.random() * 3 + 2; // Falls downward
      this.speedX = Math.random() * 2 - 1; // Slight horizontal drift
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 8 - 4; // Rotates freely
      this.shape = Math.random() > 0.5 ? "circle" : "rect"; // Varied shapes
    }
    update() {
      this.y += this.speedY;
      this.x += this.speedX;
      this.rotation += this.rotationSpeed;
      // Loop back to top slightly staggered if it falls off bottom
      if (this.y > canvas.height) {
        this.y = -this.size;
        this.x = Math.random() * canvas.width;
      }
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.fillStyle = this.color;
      ctx.beginPath();

      if (this.shape === "circle") {
        ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
      }
      ctx.restore();
    }
  }
  function startConfetti() {
    if (isAnimating) return;
    confettiParticles = [];
    // Max 150 particles to stay lightweight and performant
    const particleCount = Math.min(Math.floor(window.innerWidth / 7), 150);
    for (let i = 0; i < particleCount; i++) {
      confettiParticles.push(new Particle());
    }
    isAnimating = true;
    animateConfetti();
  }
  function animateConfetti() {
    if (!isAnimating && confettiParticles.length === 0) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confettiParticles.forEach((p) => {
      p.update();
      p.draw();
    });
    if (isAnimating) {
      animationId = requestAnimationFrame(animateConfetti);
    }
  }
  function stopConfetti() {
    // Fade out canvas opacity smoothly in CSS
    canvas.classList.remove("active");

    // Wait for CSS fade transition to finish (1.5s delay matched in CSS)
    // before terminating drawing loop to prevent sudden cuts
    setTimeout(() => {
      isAnimating = false;
      cancelAnimationFrame(animationId);
      ctx.clearRect(0, 0, canvas.width, canvas.height); // Wipe entirely clear
    }, 1500);
  }
});
