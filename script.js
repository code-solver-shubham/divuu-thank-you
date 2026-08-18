// ===============================
// SCROLL REVEAL
// ===============================

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    },
    {
        threshold: 0.15
    }
);

cards.forEach((card) => {
    observer.observe(card);
});


// ===============================
// FLOATING HEARTS
// ===============================

const heartContainer = document.querySelector(".hearts");

const heartSymbols = [
    "❤️",
    "💗",
    "💖",
    "💕",
    "🤍",
    "🌸"
];

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML =
        heartSymbols[
            Math.floor(Math.random() * heartSymbols.length)
        ];

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (10 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (7 + Math.random() * 7) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 15000);
}

setInterval(createHeart, 700);


// ===============================
// CLICK HEART EFFECT
// ===============================

document.addEventListener("click", function (event) {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";

    heart.style.left = event.clientX + "px";

    heart.style.top = event.clientY + "px";

    heart.style.pointerEvents = "none";

    heart.style.fontSize = "22px";

    heart.style.zIndex = "999";

    heart.style.animation = "clickHeart 1s ease forwards";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1000);

});


// ===============================
// CLICK HEART ANIMATION
// ===============================

const style = document.createElement("style");

style.innerHTML = `

@keyframes clickHeart {

    0% {
        transform: translate(-50%, -50%) scale(.5);
        opacity: 1;
    }

    100% {
        transform:
            translate(-50%, -120px)
            scale(1.5);

        opacity: 0;
    }

}

`;

document.head.appendChild(style);
