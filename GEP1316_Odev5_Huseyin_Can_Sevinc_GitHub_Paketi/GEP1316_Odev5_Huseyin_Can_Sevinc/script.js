"use strict";

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    formStatus.textContent = "Demo başarılı: Form alanları doğrulandı. Bu örnek sayfa herhangi bir veri göndermiyor.";
    contactForm.reset();
  });
}
