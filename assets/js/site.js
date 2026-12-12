// Shared interactions. Replace these demo contact details before launch.
const BUSINESS_WHATSAPP = "10000000000"; // digits only, include country code
const BUSINESS_EMAIL = "hello@yourdomain.com";

document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "×" : "☰";
  });
}
document.querySelectorAll("[data-whatsapp]").forEach(el => {
  el.href = `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent("Hi, I would like to enquire about a custom LED sign.")}`;
  el.target = "_blank"; el.rel = "noopener";
});
document.querySelectorAll("[data-whatsapp-text]").forEach(el => {
  el.href = `https://wa.me/${BUSINESS_WHATSAPP}`; el.target = "_blank"; el.rel = "noopener";
});
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
const quoteForm = document.getElementById("quoteForm");
if (quoteForm) quoteForm.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(quoteForm);
  const subject = encodeURIComponent("Neon Studio enquiry — " + data.get("name"));
  const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nInterested in: ${data.get("interest")}\n\nMessage:\n${data.get("message")}`);
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
});
const heroWords = ['WEDDING', "LET'S PARTY", 'YOUR LOGO', 'HOME', 'YOUR MOMENT', 'MAKE IT GLOW'];
const heroWord = document.getElementById('heroRotatingWord');
if (heroWord) {
  let wordIndex = 0;
  window.setInterval(() => {
    heroWord.classList.add('word-changing');
    window.setTimeout(() => {
      wordIndex = (wordIndex + 1) % heroWords.length;
      heroWord.textContent = heroWords[wordIndex];
      heroWord.classList.remove('word-changing');
    }, 280);
  }, 1900);
}
