"use strict";

// 1. Tema düğmesi: Tıklanınca açık ve koyu görünüm arasında geçiş yapar.
const themeToggle = document.querySelector("#theme-toggle");
if (themeToggle) {
  let darkModeActive = false;
  themeToggle.addEventListener("click", () => {
    darkModeActive = !darkModeActive;
    if (darkModeActive) {
      document.documentElement.setAttribute("data-theme", "dark");
      themeToggle.textContent = "Aydınlık modu aç";
      themeToggle.setAttribute("aria-pressed", "true");
    } else {
      document.documentElement.removeAttribute("data-theme");
      themeToggle.textContent = "Koyu modu aç";
      themeToggle.setAttribute("aria-pressed", "false");
    }
  });
}

// E-posta biçiminin temel bir e-posta adresine uyup uymadığını kontrol eder.
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return emailPattern.test(email);
}

// Form gönderiminde boş alanları ve e-posta biçimini denetler; veri göndermez veya saklamaz.
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
if (contactForm && formStatus) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const messageInput = document.querySelector("#message");

  // Kullanıcı alanı düzenlemeye başladığında önceki hata görünümünü temizler.
  [nameInput, emailInput, messageInput].forEach((field) => {
    if (field) {
      field.addEventListener("input", () => {
        field.setAttribute("aria-invalid", "false");
        formStatus.textContent = "";
      });
    }
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const messageValue = messageInput.value.trim();

    nameInput.setAttribute("aria-invalid", "false");
    emailInput.setAttribute("aria-invalid", "false");
    messageInput.setAttribute("aria-invalid", "false");

    if (!nameValue) {
      nameInput.setAttribute("aria-invalid", "true");
      formStatus.textContent = "Lütfen ad alanını doldurun.";
      nameInput.focus();
      return;
    }
    if (!isValidEmail(emailValue)) {
      emailInput.setAttribute("aria-invalid", "true");
      formStatus.textContent = "Lütfen geçerli bir e-posta adresi girin (örnek: ad@posta.com).";
      emailInput.focus();
      return;
    }
    if (!messageValue) {
      messageInput.setAttribute("aria-invalid", "true");
      formStatus.textContent = "Lütfen mesaj alanını doldurun.";
      messageInput.focus();
      return;
    }

    formStatus.textContent = "Doğrulama başarılı. Bu demo formu hiçbir sunucuya veri göndermez ve bilgileri kaydetmez.";
  });
}

// 3. Düğme her tıklamada önceden hazırlanmış uçuş çalışma notlarından birini gösterir.
const newTipButton = document.querySelector("#new-tip");
const flightTip = document.querySelector("#flight-tip");
if (newTipButton && flightTip) {
  const flightTips = [
    "Bir uçuş planını incelerken hava durumu, rota ve performans kısıtlarını birlikte değerlendirmeyi unutma.",
    "Kontrol listeleri, kritik adımların tutarlı biçimde uygulanmasına yardımcı olur.",
    "Bir algoritmayı karşılaştırırken yalnızca sonucu değil, hesaplama süresini ve kısıtları da incele.",
    "Karmaşık bir problemi küçük adımlara ayırmak, çözümü test etmeyi kolaylaştırır."
  ];
  let previousTipIndex = -1;
  newTipButton.addEventListener("click", () => {
    if (flightTips.length === 0) return;
    let nextTipIndex = Math.floor(Math.random() * flightTips.length);
    if (flightTips.length > 1 && nextTipIndex === previousTipIndex) {
      nextTipIndex = (nextTipIndex + 1) % flightTips.length;
    }
    previousTipIndex = nextTipIndex;
    // Kullanıcı metni HTML olarak yorumlanmaz; güvenli biçimde düz metin yazılır.
    flightTip.textContent = flightTips[nextTipIndex];
  });
}
