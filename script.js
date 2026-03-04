/* =========================================
   MAIN SCRIPT - CLEAN & OPTIMIZED
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     TYPING EFFECT
  ========================================= */
  const typedText = document.querySelector(".typing");

  if (typedText) {
    const words = ["UI/UX Designer", "Frontend Developer", "Creative Designer"];
    let wordIndex = 0;
    let letterIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const currentWord = words[wordIndex];
      const displayText = currentWord.substring(0, letterIndex);

      typedText.innerHTML = displayText
        .split("")
        .map(letter => `<span class="letter">${letter}</span>`)
        .join("");

      letterIndex = isDeleting ? letterIndex - 1 : letterIndex + 1;

      if (!isDeleting && letterIndex === currentWord.length + 1) {
        setTimeout(() => (isDeleting = true), 1200);
      }

      if (isDeleting && letterIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }

      setTimeout(typeEffect, isDeleting ? 50 : 90);
    }

    setTimeout(typeEffect, 800);
  }

  /* =========================================
     SMOOTH SCROLL
  ========================================= */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", e => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* =========================================
     CURSOR GLOW
  ========================================= */
  const cursor = document.querySelector(".cursor-glow");
  if (cursor) {
    document.addEventListener("mousemove", e => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    });
  }

  /* =========================================
     NAVBAR SHRINK ON SCROLL
  ========================================= */
  const nav = document.querySelector(".glass-nav");
  if (nav) {
    window.addEventListener("scroll", () => {
      nav.classList.toggle("navbar-shrink", window.scrollY > 80);
    });
  }

  /* =========================================
     NAV ACTIVE LINK ON CLICK
  ========================================= */
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", function () {
      navLinks.forEach(nav => nav.classList.remove("active"));
      this.classList.add("active");
    });
  });

  /* =========================================
     NAV ACTIVE LINK ON SCROLL
  ========================================= */
  const sections = document.querySelectorAll("section");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active");
      }
    });
  });

  /* =========================================
     MAGNETIC NAV BUTTON EFFECT
  ========================================= */
  navLinks.forEach(btn => {
    btn.addEventListener("mousemove", e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0,0)";
    });
  });

  /* =========================================
     PARTICLE BACKGROUND
  ========================================= */
  const canvas = document.getElementById("particles");

  if (canvas) {
    const ctx = canvas.getContext("2d");
    let particles = [];

    function createParticles() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = [];

      for (let i = 0; i < 80; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 3,
          speed: Math.random() * 1
        });
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.y += p.speed;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "#22d3ee";
        ctx.fill();
      });

      requestAnimationFrame(animateParticles);
    }

    createParticles();
    animateParticles();
    window.addEventListener("resize", createParticles);
  }

  /* =========================================
     GSAP SCROLL ANIMATIONS
  ========================================= */
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {

    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.defaults({
      toggleActions: "play none none reverse",
      start: "top 85%"
    });

    const animate = (selector, props) => {
      gsap.utils.toArray(selector).forEach((el, i) => {
        gsap.from(el, {
          ...props,
          delay: i * 0.05,
          scrollTrigger: { trigger: el }
        });
      });
    };

    animate(".slide-left", { x: -200, opacity: 0, duration: 1.2, ease: "expo.out" });
    animate(".slide-right", { x: 200, opacity: 0, duration: 1.2, ease: "expo.out" });
    animate(".slide-top", { y: -150, opacity: 0, duration: 1, ease: "power4.out" });
    animate(".slide-bottom", { y: 150, opacity: 0, duration: 1, ease: "power4.out" });
    animate(".zoom-blur", { scale: 0.75, opacity: 0, filter: "blur(20px)", duration: 1.4, ease: "expo.out" });

    /* SKILLS SIDE ANIMATION */
    gsap.utils.toArray("#skills .skill-card").forEach((card, i) => {
      const isEven = i % 2 === 0;

      gsap.from(card, {
        x: isEven ? -200 : 200,
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
        delay: i * 0.1,
        scrollTrigger: {
          trigger: card,
          start: "top 85%"
        }
      });
    });

  }

});

/* =========================================
   OPEN PROJECT FUNCTION
========================================= */
function openProject(url) {
  window.open(url, "_blank");
}

document.getElementById("backHome")?.addEventListener("click", () => {
  gsap.to("body", {
    opacity: 0,
    duration: 0.5,
    onComplete: () => {
      window.location.href = "index.html";
    }
  });
});