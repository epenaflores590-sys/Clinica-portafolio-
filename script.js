document.addEventListener("DOMContentLoaded", () => {
    // Toggle Dark Mode
    const body = document.body;
    const darkToggle = document.getElementById("darkToggle");
    const icon = darkToggle.querySelector("i");

    // Detect system preference
    if(localStorage.getItem("theme") === "dark" || (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches)){
        body.classList.add("dark");
        icon.classList.replace("fa-moon","fa-sun");
    }

    darkToggle.addEventListener("click", () => {
        body.classList.toggle("dark");
        icon.classList.toggle("fa-moon");
        icon.classList.toggle("fa-sun");
        localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
    });

    // Smooth scroll for navbar links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            document.querySelector(link.getAttribute('href')).scrollIntoView({behavior:'smooth'});
        });
    });

    // Form submit alert
    const form = document.getElementById("contactForm");
    form.addEventListener("submit", e => {
        e.preventDefault();
        alert("¡Mensaje enviado! 📧");
        form.reset();
    });
});
