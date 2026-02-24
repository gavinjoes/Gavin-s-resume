// Typing Effect
const text = "Hello, I'm Gavin Joes";
let i = 0;
function typeEffect() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeEffect, 70);
    }
}
if (document.getElementById("typing")) {
    typeEffect();
}

// Skills
const skills = ["HTML", "UI/UX Design", "Basic Web Development", "Leadership", "Communication"];
let index = 0;

function nextSkill() {
    index = (index + 1) % skills.length;
    document.getElementById("skillText").innerText = skills[index];
}

function prevSkill() {
    index = (index - 1 + skills.length) % skills.length;
    document.getElementById("skillText").innerText = skills[index];
}

// Project Details
function toggleDetails() {
    document.getElementById("projectDetails").classList.toggle("hidden");
}

// Dark Mode
function toggleTheme() {
    document.body.classList.toggle("light");
}