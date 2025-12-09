

const mobileToggle = document.querySelector(".mobile-toggle");
const navLinks = document.getElementById("navLinks");

mobileToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close menu when clicking any link
document.querySelectorAll("#navLinks a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Form validation 
const contactForm = document.querySelector("#contact form"); // your form has no id, so we select it this way
const nameInput = contactForm.querySelector("input[type='text']");
const emailInput = contactForm.querySelector("input[type='email']"); // fixed: now correctly gets the email
const messageInput = contactForm.querySelector("textarea");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  let valid = true;

  if (name === "") valid = false;
  if (email === "") valid = false;
  if (message === "") valid = false;

  if (valid) {
    alert("Form submitted successfully!");
    contactForm.reset();
  } else {
    alert("Please fill all of the fields before submitting");
  }
});
