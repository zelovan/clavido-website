(function () {
    "use strict";

    document.querySelectorAll("form[data-form]").forEach(function (form) {
        var msg = form.querySelector(".form-message");

        form.addEventListener("submit", function (e) {
            e.preventDefault();
            msg.hidden = false;

            if (!form.checkValidity()) {
                msg.className = "form-message error";
                msg.textContent = "Please fill in every required field with valid details.";
                form.reportValidity();
                return;
            }

            msg.className = "form-message success";
            msg.textContent = form.dataset.form === "workshop"
                ? "Thank you! Your seat request is on its way by owl. We will confirm within two days."
                : "Thank you! Your message is on its way by owl. We will reply soon.";
            form.reset();
        });
    });

    document.querySelectorAll("[data-pick]").forEach(function (link) {
        link.addEventListener("click", function () {
            var select = document.getElementById("w-session");
            if (select) { select.value = link.dataset.pick; }
        });
    });
})();
