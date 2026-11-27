
const LINKS = {
  instagram: "https://www.instagram.com/ulttyq_ulan_6697/",
  whatsapp: "https://wa.me/77073218695",
  telegram: "",
  tiktok: ""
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
