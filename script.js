
const LINKS = {
  instagram: "",
  whatsapp: "",
  telegram: "",
  tiktok: ""
};

document.querySelectorAll(".social-link").forEach((link) => {
  const platform = link.dataset.platform;
  const url = LINKS[platform];

  if (url && /^https:\/\/\S+$/i.test(url)) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.removeAttribute("href");
    link.setAttribute("aria-disabled", "true");
    link.style.opacity = "0.48";
    link.style.cursor = "not-allowed";
    link.addEventListener("click", (event) => event.preventDefault());
  }
});
