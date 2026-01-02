document.querySelectorAll('.portfolio-tabs button').forEach(button => {
    button.addEventListener('click', () => {
        // 1. Xóa class active ở tất cả các button
        document.querySelectorAll('.portfolio-tabs button').forEach(btn => btn.classList.remove('active'));

        // 2. Thêm active vào button vừa click
        button.classList.add('active');

        // 3. Tính toán vị trí dịch chuyển
        const index = button.getAttribute('data-index');
        const slider = document.querySelector('.portfolio-slider');

        // Dịch chuyển slider: 0 -> 0%, 1 -> -33.33%, 2 -> -66.66%
        slider.style.transform = `translateX(-${(index * 100) / 3}%)`;
    });
});

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    clearErrors();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    let isValid = true;

    // NAME
    if (name.value.trim() === "") {
        showError(name, "Please enter your name");
        isValid = false;
    }

    // EMAIL
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === "") {
        showError(email, "Please enter your email");
        isValid = false;
    } else if (!emailRegex.test(email.value)) {
        showError(email, "Invalid email format");
        isValid = false;
    }

    // MESSAGE
    if (message.value.trim() === "") {
        showError(message, "Please enter your message");
        isValid = false;
    }

    // OK
    if (isValid) {
        form.reset();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
});

// Show error
function showError(input, message) {
    const group = input.closest(".form-group");
    group.querySelector(".error-msg").innerText = message;
}

// Clear error
function clearErrors() {
    document.querySelectorAll(".error-msg").forEach(el => el.innerText = "");
}