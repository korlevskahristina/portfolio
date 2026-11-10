document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");
  const navLinks = document.querySelectorAll(".site-nav a");
  const yearEl = document.getElementById("year");
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  // Set current year in footer
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    // Close menu when a link is clicked (useful on mobile)
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }

  // Highlight active section link while scrolling
  const sections = document.querySelectorAll("main section[id]");
  const setActiveLink = () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      const link = document.querySelector(`.site-nav a[href="#${id}"]`);
      if (!link) return;

      if (scrollPos >= top && scrollPos < top + height) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  };

  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

  // Contact form: sends via mailto so the recipient email is not exposed on the page.
  if (form && statusEl) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      statusEl.textContent = "";

      const name = form.elements.namedItem("name").value.trim();
      const email = form.elements.namedItem("email").value.trim();
      const message = form.elements.namedItem("message").value.trim();

      if (!name || !email || !message) {
        statusEl.textContent = "Please complete all fields before sending.";
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        statusEl.textContent = "Please enter a valid email address.";
        return;
      }

      const recipient = "hristina96@hotmail.com";
      const subject = encodeURIComponent(`Portfolio contact from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );

      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
      statusEl.textContent = "Opening your email client to send the message...";
    });
  }
});
