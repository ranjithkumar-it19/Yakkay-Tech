document
  .getElementById("download-buttton")
  .addEventListener("click", function () {
    const link = document.createElement("a");
    link.href = "images/Ranjithkumar_resume.pdf";
    link.download = "resume";
    link.click();
  });

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => {
    const link = card.getAttribute("data-link");
    if (link) {
      window.location.href = link;
    }
  });
});

const contactForm = document.getElementById("contactForm");
const toast = document.getElementById("toast");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  showToast("Thank you for contacting me!");
  contactForm.reset();
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Modal functionality
const modal = document.getElementById("aboutModal");
const btn = document.getElementById("seeMyWorkBtn");
const closeBtn = document.querySelector(".close");

btn.onclick = function () {
  modal.style.display = "flex";
  document.body.style.overflow = "hidden"; // prevent scroll
};

closeBtn.onclick = function () {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
};

window.onclick = function (event) {
  if (event.target === modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
};
