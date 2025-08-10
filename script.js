document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.querySelector(".hamburger-menu");
    const nav = document.querySelector(".nav");
    const dropdownParents = document.querySelectorAll(".nav ul li");
    const socialIcons = document.querySelector(".social-icons");

    if (hamburger && nav) {
        hamburger.addEventListener("click", () => {
            nav.classList.toggle("open");
            if (socialIcons) socialIcons.classList.toggle("open");
        });
    }

    dropdownParents.forEach(li => {
        const dropdown = li.querySelector(".dropdown-menu");
        if (dropdown) {
            const anchor = li.querySelector("a");
            anchor.addEventListener("click", (e) => {
                if (window.innerWidth <= 992) {
                    e.preventDefault();
                    if (li.classList.contains("open")) {
                        li.classList.remove("open");
                    } else {
                        dropdownParents.forEach(otherLi => {
                            if (otherLi !== li) otherLi.classList.remove("open");
                        });
                        li.classList.add("open");
                    }
                }
            });
        }
    });

    const form = document.getElementById("producer-form");
    const fileInput = document.getElementById("cv-upload");
    const fileNameSpan = document.querySelector(".file-name");
    const placeholderText = document.querySelector(".placeholder-text");
    const messageDiv = document.getElementById("form-message");

    if (fileInput) {
        fileInput.addEventListener("change", function () {
            if (fileInput.files.length > 0) {
                fileNameSpan.textContent = fileInput.files[0].name;
                fileNameSpan.style.display = "inline";
                placeholderText.style.display = "none";
            } else {
                fileNameSpan.style.display = "none";
                placeholderText.style.display = "inline";
            }
        });
    }

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            
            let isValid = true;
            messageDiv.textContent = "";
            messageDiv.style.color = "";

            form.querySelectorAll("[required]").forEach(function (input) {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = "red";
                } else {
                    input.style.borderColor = "";
                }
            });

            if (!isValid) {
                messageDiv.textContent = "الرجاء تعبئة جميع الحقول المطلوبة";
                messageDiv.style.color = "red";
                return;
            }

            messageDiv.textContent = "✅ تم الإرسال بنجاح";
            messageDiv.style.color = "green";

            setTimeout(() => {
                form.reset();
                fileNameSpan.style.display = "none";
                placeholderText.style.display = "inline";
                messageDiv.textContent = "";
            }, 2000);
        });

        form.querySelectorAll("[required]").forEach(input => {
            input.addEventListener("input", () => {
                input.style.borderColor = "";
            });
        });
    }

    window.addEventListener("resize", () => {
        if (window.innerWidth > 992) {
            dropdownParents.forEach(li => li.classList.remove("open"));
            if (nav) nav.classList.remove("open");
            if (socialIcons) socialIcons.classList.remove("open");
        }
    });
});
