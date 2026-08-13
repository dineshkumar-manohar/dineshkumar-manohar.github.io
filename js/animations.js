/*====================================================
    ANIMATIONS.JS
    Part 1
=====================================================*/

"use strict";

/*====================================================
    ELEMENTS
=====================================================*/

const hero = document.querySelector(".hero");
const heroLeft = document.querySelector(".hero-left");
const heroRight = document.querySelector(".hero-right");
const sectionTitles = document.querySelectorAll(".section-title");
const floatingElements = document.querySelectorAll(".glass-circle");
const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-scale"
);

/*====================================================
    GSAP CHECK
=====================================================*/

const hasGSAP =
    typeof gsap !== "undefined";

/*====================================================
    HERO ANIMATION
=====================================================*/

function animateHero() {

    if (!hero) return;

    if (hasGSAP) {

        const tl = gsap.timeline({

            defaults: {

                ease: "power3.out"

            }

        });

        tl.from(".header", {

            y: -80,
            opacity: 0,
            duration: .8

        })

        .from(heroLeft, {

            x: -100,
            opacity: 0,
            duration: .9

        }, "-=.4")

        .from(heroRight, {

            x: 100,
            opacity: 0,
            duration: .9

        }, "-=.7")

        .from(".socials a", {

            y: 30,
            opacity: 0,
            stagger: .08,
            duration: .4

        }, "-=.5")

        .from(".hero-buttons .btn", {

            y: 25,
            opacity: 0,
            stagger: .15,
            duration: .45

        }, "-=.4");

    }

    else{

        heroLeft?.classList.add("fade-left");

        heroRight?.classList.add("fade-right");

    }

}

/*====================================================
    SECTION TITLE ANIMATION
=====================================================*/

function animateTitles(){

    if(!hasGSAP) return;

    sectionTitles.forEach(title=>{

        gsap.from(title,{

            scrollTrigger:title,

            y:50,

            opacity:0,

            duration:.8

        });

    });

}

/*====================================================
    STAGGER REVEAL
=====================================================*/

function staggerReveal(){

    if(!hasGSAP) return;

    gsap.utils.toArray(".stagger").forEach(parent=>{

        gsap.from(

            parent.children,

            {

                scrollTrigger:parent,

                y:40,

                opacity:0,

                stagger:.12,

                duration:.6,

                ease:"power2.out"

            }

        );

    });

}

/*====================================================
    FLOATING DECORATIONS
=====================================================*/

function floatingAnimation(){

    floatingElements.forEach((item,index)=>{

        const distance=12+(index*6);

        const speed=2+(index*.7);

        item.animate(

            [

                {

                    transform:"translateY(0px)"

                },

                {

                    transform:`translateY(-${distance}px)`

                },

                {

                    transform:"translateY(0px)"

                }

            ],

            {

                duration:speed*1000,

                iterations:Infinity,

                easing:"ease-in-out"

            }

        );

    });

}

/*====================================================
    INTERSECTION REVEAL
=====================================================*/

const revealObserver=new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},

{

    threshold:.15

}

);

revealElements.forEach(item=>{

    revealObserver.observe(item);

});

/*====================================================
    FADE CARDS
=====================================================*/

function fadeCards(){

    const cards=document.querySelectorAll(

        ".info-card, .skill-card, .project-card, .certificate-card"

    );

    cards.forEach(card=>{

        card.classList.add("reveal");

        revealObserver.observe(card);

    });

}

/*====================================================
    HERO IMAGE FLOAT
=====================================================*/

function profileFloat(){

    const card=document.querySelector(".profile-card");

    if(!card) return;

    card.animate(

        [

            {

                transform:"translateY(0px)"

            },

            {

                transform:"translateY(-18px)"

            },

            {

                transform:"translateY(0px)"

            }

        ],

        {

            duration:5000,

            iterations:Infinity,

            easing:"ease-in-out"

        }

    );

}

/*====================================================
    INITIALIZE
=====================================================*/

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        animateHero();

        animateTitles();

        staggerReveal();

        floatingAnimation();

        fadeCards();

        profileFloat();

    }

);

/*====================================================
    ANIMATIONS.JS
    Part 2
=====================================================*/

"use strict";

/*====================================================
    MOUSE PARALLAX
=====================================================*/

const heroSection = document.querySelector(".hero");

if (heroSection) {

    heroSection.addEventListener("mousemove", (e) => {

        const x = (e.clientX / window.innerWidth - 0.5) * 30;
        const y = (e.clientY / window.innerHeight - 0.5) * 30;

        document.querySelectorAll(".glass-circle").forEach((circle, index) => {

            const speed = (index + 1) * 0.4;

            circle.style.transform =
                `translate(${x * speed}px, ${y * speed}px)`;

        });

    });

}

/*====================================================
    3D PROJECT CARD TILT
=====================================================*/

const tiltCards = document.querySelectorAll(
    ".project-card, .skill-card"
);

tiltCards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY =
            ((x / rect.width) - .5) * 12;

        const rotateX =
            ((rect.height / 2 - y) / rect.height) * 12;

        card.style.transform =

            `perspective(1200px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});

/*====================================================
    MAGNETIC BUTTONS
=====================================================*/

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("mousemove", e => {

        const rect = button.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;

        const y = e.clientY - rect.top - rect.height / 2;

        button.style.transform =

            `translate(${x * .18}px, ${y * .18}px)`;

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "";

    });

});

/*====================================================
    SOCIAL ICON HOVER
=====================================================*/

document.querySelectorAll(
    ".socials a, .footer-social a"
).forEach(icon => {

    icon.addEventListener("mouseenter", () => {

        icon.animate(

            [

                {

                    transform:"translateY(0) scale(1)"

                },

                {

                    transform:"translateY(-10px) scale(1.15)"

                },

                {

                    transform:"translateY(0) scale(1)"

                }

            ],

            {

                duration:500,

                easing:"ease"

            }

        );

    });

});

/*====================================================
    IMAGE PARALLAX
=====================================================*/

document.querySelectorAll(
    ".about-image img, .profile-card img"
).forEach(image => {

    image.addEventListener("mousemove", e => {

        const rect = image.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        image.style.transform =

            `scale(1.05)
             translate(
             ${(x - rect.width/2)/40}px,
             ${(y - rect.height/2)/40}px
             )`;

    });

    image.addEventListener("mouseleave", () => {

        image.style.transform = "";

    });

});

/*====================================================
    SPOTLIGHT EFFECT
=====================================================*/

const spotlight = document.querySelector(".cursor-blur");

if (spotlight) {

    document.addEventListener("mousemove", e => {

        spotlight.animate(

            {

                left: `${e.clientX}px`,
                top: `${e.clientY}px`

            },

            {

                duration:250,

                fill:"forwards"

            }

        );

    });

}

/*====================================================
    SMOOTH CURSOR FOLLOW
=====================================================*/

const cursor = document.querySelector(".cursor");

if (cursor) {

    let mouseX = 0;
    let mouseY = 0;

    let currentX = 0;
    let currentY = 0;

    document.addEventListener("mousemove", e => {

        mouseX = e.clientX;
        mouseY = e.clientY;

    });

    function animateCursor() {

        currentX += (mouseX - currentX) * .18;
        currentY += (mouseY - currentY) * .18;

        cursor.style.left = `${currentX}px`;
        cursor.style.top = `${currentY}px`;

        requestAnimationFrame(animateCursor);

    }

    animateCursor();

}

/*====================================================
    BUTTON GLOW
=====================================================*/

document.querySelectorAll(".btn").forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.classList.add("glow");

    });

    btn.addEventListener("mouseleave", () => {

        btn.classList.remove("glow");

    });

});

/*====================================================
    ANIMATIONS.JS
    Part 3
=====================================================*/

"use strict";

/*====================================================
    TEXT REVEAL ANIMATION
=====================================================*/

function animateTextReveal() {

    const headings = document.querySelectorAll(
        ".section-title h2, .hero h1, .hero h2"
    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            entry.target.animate(

                [
                    {
                        opacity: 0,
                        transform: "translateY(40px)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0)"
                    }
                ],

                {
                    duration: 700,
                    easing: "ease-out",
                    fill: "forwards"
                }

            );

            observer.unobserve(entry.target);

        });

    }, {

        threshold: .25

    });

    headings.forEach(item => observer.observe(item));

}

/*====================================================
    NUMBER COUNT POP EFFECT
=====================================================*/

function animateCounters() {

    const counters = document.querySelectorAll("[data-count]");

    counters.forEach(counter => {

        counter.addEventListener("animationend", () => {

            counter.animate(

                [

                    {

                        transform: "scale(1)"

                    },

                    {

                        transform: "scale(1.12)"

                    },

                    {

                        transform: "scale(1)"

                    }

                ],

                {

                    duration: 350

                }

            );

        });

    });

}

/*====================================================
    PROJECT CARD SHINE
=====================================================*/

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background = `radial-gradient(
            circle at ${x}px ${y}px,
            rgba(59,130,246,.18),
            rgba(255,255,255,.03) 60%
        )`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "";

    });

});

/*====================================================
    FLOATING ICONS
=====================================================*/

document.querySelectorAll(".skill-card i").forEach((icon, index) => {

    icon.animate(

        [

            {

                transform: "translateY(0px)"

            },

            {

                transform: "translateY(-8px)"

            },

            {

                transform: "translateY(0px)"

            }

        ],

        {

            duration: 2200 + (index * 200),

            iterations: Infinity,

            easing: "ease-in-out"

        }

    );

});

/*====================================================
    BUTTON PRESS ANIMATION
=====================================================*/

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("mousedown", () => {

        button.animate(

            [

                {

                    transform: "scale(1)"

                },

                {

                    transform: "scale(.95)"

                },

                {

                    transform: "scale(1)"

                }

            ],

            {

                duration: 180

            }

        );

    });

});

/*====================================================
    PERFORMANCE OPTIMIZATION
=====================================================*/

let ticking = false;

window.addEventListener("scroll", () => {

    if (!ticking) {

        window.requestAnimationFrame(() => {

            ticking = false;

        });

        ticking = true;

    }

});

/*====================================================
    REDUCED MOTION SUPPORT
=====================================================*/

const prefersReducedMotion =
window.matchMedia("(prefers-reduced-motion: reduce)");

if (prefersReducedMotion.matches) {

    document.querySelectorAll("*").forEach(el => {

        el.style.animation = "none";
        el.style.transition = "none";

    });

}

/*====================================================
    WINDOW RESIZE
=====================================================*/

window.addEventListener("resize", () => {

    document.querySelectorAll(".project-card").forEach(card => {

        card.style.transform = "";

    });

});

/*====================================================
    PAGE VISIBILITY
=====================================================*/

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        document.documentElement.classList.add("paused");

    } else {

        document.documentElement.classList.remove("paused");

    }

});

/*====================================================
    HERO BACKGROUND PARALLAX
=====================================================*/

const aurora = document.querySelector(".aurora-bg");

if (aurora) {

    window.addEventListener("mousemove", e => {

        const x = (e.clientX / window.innerWidth - .5) * 20;
        const y = (e.clientY / window.innerHeight - .5) * 20;

        aurora.style.transform =
            `translate(${x}px, ${y}px)`;

    });

}

/*====================================================
    INITIALIZE
=====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    animateTextReveal();

    animateCounters();

    console.log("Animations Loaded Successfully.");

});
