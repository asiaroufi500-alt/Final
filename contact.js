// Front-end contact form validation.
// This demo checks the form in the browser. It does not send/store messages.

const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const subject = document.querySelector("#subject").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !subject || !message) {
      formMessage.textContent = "Please complete all fields before submitting.";
      formMessage.style.color = "#ff9b8e";
      return;
    }

    // Basic email format check.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      formMessage.textContent = "Please enter a valid email address.";
      formMessage.style.color = "#ff9b8e";
      return;
    }

    formMessage.textContent =
      "Thank you, " + name + "! Your message is ready. Connect this form to a form service to receive submissions.";
    formMessage.style.color = "#f5c400";
    contactForm.reset();
  });
}
