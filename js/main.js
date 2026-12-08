let count = Number(localStorage.getItem("bb-cart-count")) || 0;

const addButtons = document.querySelectorAll(".add-to-cart");
const clearBtn = document.querySelector("#cart-clear");
const forms = document.querySelectorAll("form[data-form]");
const pickLinks = document.querySelectorAll("[data-pick]");

function renderCount() {
  document.querySelectorAll(".cart-count, .cart-count-text").forEach((el) => {
    el.textContent = count;
  });
  document.querySelectorAll(".cart-count").forEach((el) => {
    el.classList.toggle("has-items", count > 0);
  });
}

function setCount(n) {
  count = n;
  localStorage.setItem("bb-cart-count", count);
  renderCount();
}

addButtons.forEach((btn) => {
  btn.addEventListener("click", () => setCount(count + 1));
});

if (clearBtn) {
  clearBtn.addEventListener("click", () => setCount(0));
}

forms.forEach((form) => {
  const msg = form.querySelector(".form-message");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    msg.hidden = false;

    if (!form.checkValidity()) {
      msg.className = "form-message error";
      msg.textContent = "Please fill in every required field with valid details.";
      form.reportValidity();
      return;
    }

    msg.className = "form-message success";
    msg.textContent =
      form.dataset.form === "workshop"
        ? "Thank you! Your seat request is on its way by owl. We will confirm within two days."
        : "Thank you! Your message is on its way by owl. We will reply soon.";
    form.reset();
  });
});

pickLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const select = document.querySelector("#w-session");
    if (select) select.value = link.dataset.pick;
  });
});

renderCount();