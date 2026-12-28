const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 90}ms`);
  observer.observe(element);
});

// Highlight the navigation link for the section currently in view.
const pageSections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll(".nav-links a[href^='#']").forEach((link) => {
      const active = link.getAttribute("href") === `#${entry.target.id}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
pageSections.forEach((section) => sectionObserver.observe(section));

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const subject = form.elements.subject.value.trim();
  const message = form.elements.message.value.trim();

  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const mailto = `mailto:enochkeliya@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.getElementById("formNote").textContent =
    "Opening your email app. Review the message and press Send to deliver it.";
  window.location.href = mailto;
});


// Typewriter effect for the hero name.
const typedName = document.getElementById("typedName");
if (typedName && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const fullName = "Enoch k";
  let letterIndex = 0;
  let deleting = false;

  function typeName() {
    typedName.textContent = fullName.slice(0, letterIndex);

    if (!deleting && letterIndex < fullName.length) {
      letterIndex += 1;
      window.setTimeout(typeName, 150);
    } else if (!deleting) {
      deleting = true;
      window.setTimeout(typeName, 1500);
    } else if (letterIndex > 0) {
      letterIndex -= 1;
      window.setTimeout(typeName, 85);
    } else {
      deleting = false;
      window.setTimeout(typeName, 450);
    }
  }

  typedName.textContent = "";
  window.setTimeout(typeName, 350);
}
