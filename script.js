
conts LINKS = {
  instagram: "https://www.instagram.com/ulttyq_ulan_6697/",
  whatsapp: "https://wa.me/77073218695",
  telegram: "https://t.me/+77073218695⁠",
  tiktok: "https://www.tiktok.com/@army_foods_6697?_r=1&_t=ZS-9BoJA5wgca7"
};

document.querySelectorAll(".social-link").forEach((link) => {
  const platform = link.dataset.platform;
  const url = LINKS[platform];

  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("aria-disabled");
    link.style.opacity = "1";
  } else {
    link.removeAttribute("href");
    link.setAttribute("aria-disabled", "true");
    link.style.opacity = "0.48";
    link.addEventListener("click", (event) => {
      event.preventDefault();
    });
  }
});
