// Typing Animation
let text = "Aspiring Full Stack Developer 🚀";
let i = 0;

function typing() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 100);
    }
}
typing();

// Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
} // Simple scroll animation
const cards = document.querySelectorAll(".project-card");

window.addEventListener("scroll", () => {
    cards.forEach(card => {
        const pos = card.getBoundingClientRect().top;
        const screen = window.innerHeight / 1.3;

        if (pos < screen) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});