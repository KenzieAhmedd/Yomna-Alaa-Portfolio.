/* ---------------------------------------- */
/*  FADE-IN & FADE-UP ON SCROLL ANIMATION  */
/* ---------------------------------------- */

const revealElements = document.querySelectorAll(".fade-in, .fade-up");

function revealOnScroll() {
  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* ---------------------------------------- */
/*        BUTTON NEON RIPPLE EFFECT         */
/* ---------------------------------------- */

const buttons = document.querySelectorAll(".glow-btn");

buttons.forEach((btn) => {
  btn.addEventListener("mousemove", function (e) {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    btn.style.setProperty("--xPos", x + "px");
    btn.style.setProperty("--yPos", y + "px");
  });

  btn.addEventListener("mouseenter", () => {
    btn.classList.add("btn-hover");
  });

  btn.addEventListener("mouseleave", () => {
    btn.classList.remove("btn-hover");
  });
});

/* ---------------------------------------- */
/*        PROJECT CARD HOVER GLOW           */
/* ---------------------------------------- */

const cards = document.querySelectorAll(".project-card");

cards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--x", x + "px");
    card.style.setProperty("--y", y + "px");
  });
});

/* ---------------------------------------- */
/*          CONTACT FORM MESSAGE            */
/* ---------------------------------------- */

const form = document.querySelector(".contact-form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Your message has been sent successfully ✨");
    form.reset();
  });
}
