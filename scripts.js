/* =========================
   NAVBAR SHRINK
========================= */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


/* =========================
   MOBILE MENU
========================= */

const menuButton =
    document.getElementById("menuButton");

const navLinks =
    document.getElementById("navLinks");


menuButton.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


/* Close mobile menu after clicking */

document.querySelectorAll(".nav-links a")
    .forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

        });

    });


/* =========================
   SCROLL REVEAL
========================= */

const revealElements =
    document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right"
    );


const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                }

            });

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach(element => {

    observer.observe(element);

});


/* =========================
   ANIMATED NUMBERS
========================= */

const counters =
    document.querySelectorAll(".stat-number");

let countersStarted = false;


function animateCounters() {

    if (countersStarted) return;

    countersStarted = true;


    counters.forEach(counter => {

        const target =
            parseInt(counter.dataset.target);

        let current = 0;

        const increment =
            Math.max(1, Math.ceil(target / 80));


        const updateCounter = () => {

            current += increment;


            if (current >= target) {

                counter.innerText = target;

                return;

            }


            counter.innerText = current;

            requestAnimationFrame(updateCounter);

        };


        updateCounter();

    });

}


const statsSection =
    document.querySelector(".stats");


const statsObserver =
    new IntersectionObserver(
        entries => {

            if (entries[0].isIntersecting) {

                animateCounters();

            }

        },

        {
            threshold: 0.3
        }

    );


statsObserver.observe(statsSection);


/* =========================
   COMMUNITY CAROUSELS
========================= */

const carousels = [

    {
        id: "community-card-1",

        images: [
            "eg20231.png",
            "eg20232.png",
            "eg20233.png",
            "eg20234.png"
        ]
    },


    {
        id: "community-card-2",

        images: [
            "eg20241.png",
            "eg20242.png",
            "eg20243.png",
            "eg20244.png"
        ]
    },


    {
        id: "community-card-3",

        images: [
            "fr20241.png",
            "fr20242.png",
            "fr20243.png",
            "fr20244.png"
        ]
    },


    {
        id: "community-card-4",

        images: [
            "giving1.png",
            "giving2.png",
            "giving3.png",
            "giving4.png"
        ]
    }

];


/* =========================
   START EACH CAROUSEL
========================= */

carousels.forEach(carousel => {

    const card =
        document.getElementById(carousel.id);

    if (!card) {
        return;
    }


    const track =
        card.querySelector(".carousel-track");


    let current =
        0;


    setInterval(() => {

        const next =
            (current + 1) %
            carousel.images.length;


        const currentImage =
            track.querySelector("img");


        /*
         * Create the next image
         */

        const nextImage =
            document.createElement("img");


        nextImage.src =
            carousel.images[next];


        nextImage.alt =
            "";


        /*
         * Put the new image
         * just outside the card
         * on the right.
         */

        nextImage.style.transform =
            "translateX(100%)";


        track.appendChild(nextImage);


        /*
         * Wait one frame so the browser
         * registers the starting position.
         */

        requestAnimationFrame(() => {

            /*
             * Move current image
             * out to the left.
             */

            currentImage.style.transition =
                "transform 0.8s ease";

            currentImage.style.transform =
                "translateX(-100%)";


            /*
             * Move next image
             * into the card.
             */

            nextImage.style.transition =
                "transform 0.8s ease";

            nextImage.style.transform =
                "translateX(0)";

        });


        /*
         * After the animation finishes,
         * remove the old image.
         */

        setTimeout(() => {

            currentImage.remove();

            current = next;

        }, 800);


    }, 3000);

});