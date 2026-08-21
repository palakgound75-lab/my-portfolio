// =========================
// PAGE LOADED
// =========================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Portfolio loaded successfully 🚀");


    // =========================
    // SCROLL REVEAL ANIMATION
    // =========================

    const cards = document.querySelectorAll(
        ".skill-card, .certificate-card, .project-card, .about-box"
    );

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }

            });

        },
        {
            threshold: 0.15
        }
    );


    cards.forEach(function (card) {
        observer.observe(card);
    });


    // =========================
    // NAVBAR ACTIVE LINK
    // =========================

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links a");


    window.addEventListener("scroll", function () {

        let current = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }

        });


        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }

        });

    });

});