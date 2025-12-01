
// NAVBAR SCROLL EFFECT
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (window.scrollY > 70) nav.classList.add("scrolled");
  else nav.classList.remove("scrolled");
});

// WHATSAPP REDIRECT FORM
function sendRequest() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const service = document.getElementById("service").value;
  const details = document.getElementById("details").value;

  const msg =
    `Service Request:\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Service: ${service}\n` +
    `Details: ${details}`;

  const url =
    `https://wa.me/254727334321?text=` +
    encodeURIComponent(msg);

  window.open(url, "_blank");
}
