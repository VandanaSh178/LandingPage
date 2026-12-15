// This static demo does not send or store newsletter subscriptions.
const newsletterForm = document.querySelector("#newsletter-form");
const emailInput = document.querySelector("#email");
const formStatus = document.querySelector("#form-status");

newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!emailInput.checkValidity()) {
        emailInput.reportValidity();
        formStatus.textContent = "Please enter a valid email address.";
        return;
    }

    formStatus.textContent =
        "Thanks! This is a demo form; no subscription has been sent or saved.";
    newsletterForm.reset();
});
