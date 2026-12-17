const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}


// TYPING ANIMATION

const typingElement = document.getElementById("typing");

if (typingElement) {
  const words = [
    "AI/ML Developer",
    "Web Developer",
    "UI/UX Designer",
    "Creative Thinker",
    "Programmer"
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeEffect() {
    const currentWord = words[wordIndex];

    charIndex += deleting ? -1 : 1;
    typingElement.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 110;

    if (!deleting && charIndex === currentWord.length) {
      deleting = true;
      speed = 1300;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = 400;
    }

    window.setTimeout(typeEffect, speed);
  }

  typeEffect();
}


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
  ".section, .skill-card, .project-card, .timeline-item, .contact-box"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
} else {
  // Show the content normally in browsers without IntersectionObserver.
  revealElements.forEach((element) => element.classList.add("visible"));
}


// CONTACT FORM - OPENS GMAIL IN THE BROWSER

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const message = document.getElementById("message")?.value.trim();

    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    const recipient = "npirasoth@gmail.com";
    const subject = `Portfolio Contact - ${name}`;
    const body =
      `Name: ${name}\n` +
      `Email: ${email}\n\n` +
      `Message:\n${message}`;

    const gmailComposeUrl =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      `&to=${encodeURIComponent(recipient)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.open(gmailComposeUrl, "_blank", "noopener,noreferrer");
  });
}


// CV DOWNLOAD MESSAGE

const cvDownloadButtons = document.querySelectorAll(
  'a[download="Narenthiran_Pirasoth_CV.pdf"]'
);

cvDownloadButtons.forEach((button) => {
  button.addEventListener("click", () => {
    console.log("CV download requested.");
  });
});
// THEME TOGGLE (remembers the visitor's choice)
const themeToggle = document.getElementById("theme-toggle");
const themeRoot = document.documentElement;
const savedTheme = localStorage.getItem("portfolio-theme");
const initialTheme = savedTheme || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
themeRoot.dataset.theme = initialTheme;
function updateThemeButton(theme) {
  if (!themeToggle) return;
  const light = theme === "light";
  themeToggle.innerHTML = `<i class="fa-solid ${light ? "fa-moon" : "fa-sun"}" aria-hidden="true"></i><span class="theme-label">${light ? "Dark mode" : "Light mode"}</span>`;
  themeToggle.setAttribute("aria-label", `Switch to ${light ? "dark" : "light"} theme`);
}
updateThemeButton(initialTheme);
themeToggle?.addEventListener("click", () => {
  const next = themeRoot.dataset.theme === "light" ? "dark" : "light";
  themeRoot.dataset.theme = next;
  localStorage.setItem("portfolio-theme", next);
  updateThemeButton(next);
});

// Subtle custom cursor on mouse/trackpad devices
if (window.matchMedia("(pointer:fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const cursor = document.createElement("div");
  cursor.className = "cursor-glow";
  cursor.setAttribute("aria-hidden", "true");
  document.body.append(cursor);
  window.addEventListener("pointermove", (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  }, { passive: true });
  document.querySelectorAll("a, button, input, textarea").forEach((el) => {
    el.addEventListener("pointerenter", () => cursor.classList.add("is-hovering"));
    el.addEventListener("pointerleave", () => cursor.classList.remove("is-hovering"));
  });
}
