
const LINKS = {
  instagram: "https://www.instagram.com/ulttyq_ulan_6697/",
  whatsapp: "https://wa.me/77073218695",
  tiktok: "https://www.tiktok.com/@army_foods_6697?_r=1&_t=ZS-9BoPu4UVX6e"
};

document.querySelectorAll(".social-link[data-platform]").forEach((link) => {
  const url = LINKS[link.dataset.platform];

  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("aria-disabled");
    link.style.opacity = "1";
  } else {
    link.removeAttribute("href");
    link.setAttribute("aria-disabled", "true");
  }
});
