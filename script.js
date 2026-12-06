const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }
});

document.querySelectorAll(".gallery-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const gallery = document.getElementById(button.getAttribute("aria-controls"));
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isExpanded));
    button.firstChild.textContent = isExpanded ? button.dataset.openLabel : button.dataset.closeLabel;
    gallery.hidden = isExpanded;
  });
  button.dataset.openLabel = button.firstChild.textContent.trim();
  button.dataset.closeLabel = button.dataset.openLabel.replace(/^View/, "Hide");
});

const lightbox = document.querySelector(".media-lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("p");

document.querySelectorAll(".project-media-gallery").forEach((gallery) => {
  gallery.addEventListener("click", (event) => {
    const image = event.target.closest(".project-media-item img");
    if (!image) return;

    lightboxImage.src = image.currentSrc;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = image.closest("figure").querySelector("figcaption")?.textContent ?? image.alt;
    lightbox.showModal();
  });
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
