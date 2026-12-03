const hamburger = document.getElementById("hamburger");
const navigation = document.getElementById("navigation");

hamburger.addEventListener("click", function () {
    navigation.classList.toggle("open");
    if (navigation.classList.contains("open")) {
        hamburger.textContent = "✕";
        hamburger.setAttribute("aria-expanded", "true");
        hamburger.setAttribute("aria-label", "Close navigation");
    } else {
        hamburger.textContent = "☰";
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open navigation");
    }
});

const hero = document.getElementById("about-hero");
if (hero) {
    window.addEventListener("scroll", function () {
        const position = Math.min(window.scrollY * 0.25, hero.offsetHeight * 0.35);
        hero.style.setProperty("--scroll-position", -position + "px");
    });
}

const question1 = document.getElementById("question1");
const answer1 = document.getElementById("answer1");
if (question1 && answer1) {
    question1.addEventListener("click", function () {
        answer1.classList.toggle("open");
        question1.classList.toggle("active");
        question1.setAttribute("aria-expanded", answer1.classList.contains("open"));
    });
}

const question2 = document.getElementById("question2");
const answer2 = document.getElementById("answer2");
if (question2 && answer2) {
    question2.addEventListener("click", function () {
        answer2.classList.toggle("open");
        question2.classList.toggle("active");
        question2.setAttribute("aria-expanded", answer2.classList.contains("open"));
    });
}

const question3 = document.getElementById("question3");
const answer3 = document.getElementById("answer3");
if (question3 && answer3) {
    question3.addEventListener("click", function () {
        answer3.classList.toggle("open");
        question3.classList.toggle("active");
        question3.setAttribute("aria-expanded", answer3.classList.contains("open"));
    });
}

const question4 = document.getElementById("question4");
const answer4 = document.getElementById("answer4");
if (question4 && answer4) {
    question4.addEventListener("click", function () {
        answer4.classList.toggle("open");
        question4.classList.toggle("active");
        question4.setAttribute("aria-expanded", answer4.classList.contains("open"));
    });
}
