(function () {
    "use strict";

    var KEY = "bb-cart-count";

    function readCount() {
        try { return parseInt(localStorage.getItem(KEY), 10) || 0; }
        catch (e) { return 0; }
    }
    function saveCount(n) {
        try { localStorage.setItem(KEY, String(n)); } catch (e) { }
    }

    function showCount(n) {
        document.querySelectorAll(".cart-count, .cart-count-text").forEach(function (el) {
            el.textContent = n;
        });
        document.querySelectorAll(".cart-count").forEach(function (el) {
            el.classList.toggle("has-items", n > 0);
        });
    }

    var count = readCount();
    showCount(count);

    document.querySelectorAll(".add-to-cart").forEach(function (btn) {
        btn.addEventListener("click", function () {
            count += 1;
            saveCount(count);
            showCount(count);
        });
    });

    var clear = document.getElementById("cart-clear");
    if (clear) {
        clear.addEventListener("click", function () {
            count = 0;
            saveCount(0);
            showCount(0);
        });
    }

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
