/* ==========================================================
   Himanshu Soni — Portfolio Script (vanilla JS)
   1. Mobile menu toggle
   2. Active nav link while scrolling
   3. Scroll-reveal animations
   4. Contact form validation (opens the visitor's email app)
   ========================================================== */

// Change this to your real email address.
const CONTACT_EMAIL = "himanshusoni10584@gmail.com";

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- 1. Mobile menu ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("nav-links");

  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the menu after choosing a link (mobile)
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- 2. Active nav link ---------- */
  const links = [...navLinks.querySelectorAll("a")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) =>
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((section) => navObserver.observe(section));

  /* ---------- 3. Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el, i) => {
    // Small stagger for elements inside the same grid
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    revealObserver.observe(el);
  });

  /* ---------- 4. Contact form ---------- */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = {
      name: form.elements.name,
      email: form.elements.email,
      message: form.elements.message,
    };

    const errors = [];
    Object.values(fields).forEach((input) => input.closest(".field").classList.remove("invalid"));

    if (fields.name.value.trim().length < 2) errors.push(fields.name);
    if (!emailPattern.test(fields.email.value.trim())) errors.push(fields.email);
    if (fields.message.value.trim().length < 10) errors.push(fields.message);

    if (errors.length) {
      errors.forEach((input) => input.closest(".field").classList.add("invalid"));
      errors[0].focus();
      status.textContent = "Please add your name, a valid email, and a message (10+ characters).";
      status.classList.add("error");
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${fields.name.value.trim()}`);
    const body = encodeURIComponent(
      `${fields.message.value.trim()}\n\n— ${fields.name.value.trim()} (${fields.email.value.trim()})`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    status.classList.remove("error");
    status.textContent = "Thanks! Your email app should open with the message ready to send.";
    form.reset();
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
