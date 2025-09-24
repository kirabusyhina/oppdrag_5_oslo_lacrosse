window.onload = function() {
  const modal = document.getElementById("contactModal");
  const btn = document.getElementById("contactButton");
  const close = document.querySelector(".close");
  const form = document.getElementById("contactForm");

  emailjs.init("BZ28vlW3q-lfk93EZ");

  btn.addEventListener("click", function(event) {
    event.preventDefault();
    modal.style.display = "block";
  });

  close.addEventListener("click", function() {
    modal.style.display = "none";
  });

  window.addEventListener("click", function(event) {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.send("service_0ysxhce", "template_1b9nhel", {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value
    })
    .then(() => {
      alert("✅ Meldingen er sendt!");
      form.reset();
      modal.style.display = "none";
    })
    .catch((error) => {
      console.error("❌ Feil:", error);
      alert("Noe gikk galt. Prøv igjen.");
    });
  });
};