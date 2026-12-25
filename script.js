const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const toast = document.querySelector(".toast");
const bagCount = document.querySelector(".bag-count");
let count = 0;

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
});

document.querySelectorAll(".card-button").forEach((button) => {
  button.addEventListener("click", () => {
    count += 1;
    bagCount.textContent = String(count);
    toast.textContent = `${button.dataset.product} ajouté au panier`;
    toast.classList.add("visible");
    window.setTimeout(() => toast.classList.remove("visible"), 2200);
  });
});
