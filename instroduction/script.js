// Loader

window.addEventListener("load", () => {

    document.getElementById("loader").style.display = "none";

});

// Typing Effect

const text = [
    "Frontend Developer",
    "AI Developer",
    "Web Designer",
    "Freelancer"
];

let speed = 100;

const textElement = document.querySelector(".typing-text");

let textIndex = 0;
let charIndex = 0;

function typeWriter() {

    if (charIndex < text[textIndex].length) {

        textElement.textContent += text[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeWriter, speed);

    }

    else {

        setTimeout(eraseText, 1000);

    }

}

function eraseText() {

    if (charIndex > 0) {

        textElement.textContent = text[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseText, 50);

    }

    else {

        textIndex++;

        if (textIndex >= text.length) {

            textIndex = 0;

        }

        setTimeout(typeWriter, 500);

    }

}

document.addEventListener("DOMContentLoaded", () => {

    if (text.length) setTimeout(typeWriter, 1000);

});

// Dark Mode

const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

});

// Scroll Animation

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    sections.forEach(sec => {

        const top = window.scrollY;

        const offset = sec.offsetTop - 300;

        if (top > offset) {

            sec.classList.add("show");

        }

    });

});