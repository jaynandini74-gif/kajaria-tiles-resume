// Add the business's verified WhatsApp number below, including country code.
const WHATSAPP_NUMBER = "917742500123"; // India country code + business WhatsApp number

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("inquiry-form").addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  if (!WHATSAPP_NUMBER) {
    document.getElementById("form-note").textContent =
      "Demo mode: add the verified WhatsApp number in script.js to enable sending inquiries.";
    return;
  }

  const data = new FormData(form);
  const message = [
    "Hello Kajaria Tiles, I would like to make an inquiry.",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Interested in: ${data.get("interest")}`,
    `Message: ${data.get("message") || "Not provided"}`
  ].join("\n");

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
