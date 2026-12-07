// ---------- Mobile menu ----------
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

nav.addEventListener("click", function (e) {
  if (e.target.tagName === "A") {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

// ---------- Dark / light mode ----------
const themeBtn = document.getElementById("theme-btn");
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  const toDark = theme === "light";
  themeBtn.textContent = toDark ? "Dark mode" : "Light mode";
  themeBtn.setAttribute("aria-label", toDark ? "Switch to dark mode" : "Switch to light mode");
}

let savedTheme = "dark"; // dark is the default look
try {
  savedTheme = localStorage.getItem("theme") || "dark";
} catch (err) {
  savedTheme = "dark";
}
applyTheme(savedTheme);

themeBtn.addEventListener("click", function () {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (err) { /* storage unavailable */ }
});

// ---------- Project filter ----------
const filterButtons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");

filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const type = btn.dataset.filter;
    filterButtons.forEach(function (b) {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    cards.forEach(function (card) {
      card.hidden = !(type === "all" || card.dataset.type === type);
    });
  });
});

// ---------- Contact form validation ----------
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");

function setError(input, message) {
  const errorEl = document.getElementById(input.id + "-error");
  errorEl.textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
  return message === "";
}

function validateName() {
  const input = form.elements["name"];
  const value = input.value.trim();
  if (value === "") return setError(input, "Enter your name.");
  if (value.length < 2) return setError(input, "Your name must have at least 2 characters.");
  return setError(input, "");
}

function validateEmail() {
  const input = form.elements["email"];
  const value = input.value.trim();
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (value === "") return setError(input, "Enter your email address.");
  if (!pattern.test(value)) return setError(input, "Enter a valid email, like name@example.com.");
  return setError(input, "");
}

function validateMessage() {
  const input = form.elements["message"];
  const value = input.value.trim();
  if (value === "") return setError(input, "Write a message.");
  if (value.length < 10) return setError(input, "Your message must have at least 10 characters.");
  return setError(input, "");
}

form.elements["name"].addEventListener("blur", validateName);
form.elements["email"].addEventListener("blur", validateEmail);
form.elements["message"].addEventListener("blur", validateMessage);

form.addEventListener("submit", function (e) {
  e.preventDefault();
  statusEl.textContent = "";

  const results = [validateName(), validateEmail(), validateMessage()];
  const firstBad = form.querySelector(".invalid");

  if (firstBad) {
    firstBad.focus();
    return;
  }

  // No server on GitHub Pages, so open the visitor's email app with the message filled in.
  const name = form.elements["name"].value.trim();
  const email = form.elements["email"].value.trim();
  const message = form.elements["message"].value.trim();
  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
  window.location.href = "mailto:griffinsochieng64@gmail.com?subject=" + subject + "&body=" + body;

  statusEl.textContent = "Thanks, " + name + ". Your email app is opening so you can send the message.";
  form.reset();
});
