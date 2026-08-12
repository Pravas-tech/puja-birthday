// ============================
// START JOURNEY
// ============================

function startJourney() {

    document.getElementById("message").scrollIntoView({
        behavior: "smooth"
    });

}


// ============================
// REVEAL SECTIONS ON SCROLL
// ============================

const sections = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver(

    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.15
    }

);


sections.forEach(function(section) {

    observer.observe(section);

});


// ============================
// FLOATING HEARTS
// ============================

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart-float");

    heart.innerHTML = "♥";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (10 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    document.body.appendChild(heart);


    setTimeout(function() {

        heart.remove();

    }, 10000);

}


setInterval(createHeart, 900);