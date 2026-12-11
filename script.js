
// =========================
// 1. SCROLL REVEAL
// =========================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// =========================
// 2. INTERACTIVE CARDS
// =========================

const cardButtons = document.querySelectorAll(".card-toggle");

cardButtons.forEach(button => {

    button.addEventListener("click", () => {

        const isExpanded =
            button.getAttribute("aria-expanded") === "true";

        const targetId = button.getAttribute("aria-controls");
        const target = document.getElementById(targetId);

        // Toggle the card
        button.setAttribute("aria-expanded", String(!isExpanded));

        // Show or hide the extra information
        target.hidden = isExpanded;

        // Change button text
        const buttonText = button.querySelector(".toggle-text");

        buttonText.textContent = isExpanded
            ? "READ MORE"
            : "READ LESS";

    });

});


// =========================
// 3. CHAPTER PROGRESS
// =========================

const chapterLinks = document.querySelectorAll(".progress-link");

const navLinks = document.querySelectorAll(".nav-links a");

const pageSections = document.querySelectorAll(
    "#about, #data, #findings, #conclusion"
);

function updateActiveChapter(sectionId) {

    // Update the progress indicator
    chapterLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === "#" + sectionId;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

    // Update the main navigation
    navLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === "#" + sectionId;

        link.classList.toggle("active", isActive);

    });

}


// Observe the four chapters
const chapterObserver = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                updateActiveChapter(entry.target.id);

            }

        });

    },

    {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
    }

);

pageSections.forEach(section => {
    chapterObserver.observe(section);
});


// =========================
// 4. HERO BUTTON FEEDBACK
// =========================

const heroButton = document.querySelector(".hero-button");

if (heroButton) {

    heroButton.addEventListener("click", () => {

        heroButton.classList.add("clicked");

        setTimeout(() => {
            heroButton.classList.remove("clicked");
        }, 300);

    });

}
window.addEventListener("scroll", () => {
    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        scrollable > 0
        ? (window.scrollY / scrollable) * 100
        : 0;

    document.getElementById("readingBar").style.width =
        progress + "%";
});
const facts = [
    "Your research examines employer expectations through job advertisements.",
    "Education and professional experience are two different types of candidate requirements.",
    "Job advertisements offer a snapshot of what employers say they are looking for."
];

let factIndex = 0;

const factButton = document.getElementById("factButton");
const factPopup = document.getElementById("factPopup");
const factText = document.getElementById("factText");

factButton.addEventListener("click", () => {
    factText.textContent = facts[factIndex];
    factPopup.classList.add("show");

    factIndex = (factIndex + 1) % facts.length;
});

document.getElementById("closeFact").addEventListener("click", () => {
    factPopup.classList.remove("show");
});
const topButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    topButton.classList.toggle("show", window.scrollY > 500);
});

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});