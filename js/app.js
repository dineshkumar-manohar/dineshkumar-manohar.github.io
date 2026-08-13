/*====================================================
    PORTFOLIO APP.JS
    Cleaned + EmailJS Integration
====================================================*/

"use strict";


/*====================================================
    DOM ELEMENTS
====================================================*/

const header = document.querySelector(".header");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const menuBtn = document.querySelector(".menu-btn");
const progressBar = document.getElementById("progress-bar");
const backToTop = document.querySelector(".back-to-top");
const sections = document.querySelectorAll("section");


/*====================================================
    MOBILE MENU
====================================================*/

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");
        menuBtn.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (icon) {

            icon.className =
                navLinks.classList.contains("active")
                    ? "bx bx-x"
                    : "bx bx-menu";

        }

    });

}


/*====================================================
    CLOSE MENU AFTER CLICK
====================================================*/

navItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks?.classList.remove("active");
        menuBtn?.classList.remove("active");

        const icon = menuBtn?.querySelector("i");

        if (icon) {
            icon.className = "bx bx-menu";
        }

    });

});


/*====================================================
    CLOSE MENU ON OUTSIDE CLICK
====================================================*/

document.addEventListener("click", (e) => {

    if (
        navLinks &&
        menuBtn &&
        !navLinks.contains(e.target) &&
        !menuBtn.contains(e.target)
    ) {

        navLinks.classList.remove("active");
        menuBtn.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        if (icon) {
            icon.className = "bx bx-menu";
        }

    }

});


/*====================================================
    STICKY HEADER
====================================================*/

function updateHeader() {

    if (!header) return;

    if (window.scrollY > 60) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

}

window.addEventListener("scroll", updateHeader);


/*====================================================
    SCROLL PROGRESS BAR
====================================================*/

function updateProgressBar() {

    if (!progressBar) return;

    const scrollTop = window.scrollY;

    const height =
        document.documentElement.scrollHeight -
        window.innerHeight;

    if (height <= 0) {
        progressBar.style.width = "0%";
        return;
    }

    const progress =
        (scrollTop / height) * 100;

    progressBar.style.width =
        `${progress}%`;

}

window.addEventListener(
    "scroll",
    updateProgressBar
);


/*====================================================
    ACTIVE NAVIGATION
====================================================*/

function updateActiveNav() {

    const scroll =
        window.scrollY + 150;

    sections.forEach(section => {

        const top =
            section.offsetTop;

        const height =
            section.offsetHeight;

        const id =
            section.getAttribute("id");

        if (
            scroll >= top &&
            scroll < top + height
        ) {

            navItems.forEach(link => {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    `#${id}`
                ) {

                    link.classList.add("active");

                }

            });

        }

    });

}

window.addEventListener(
    "scroll",
    updateActiveNav
);


/*====================================================
    SMOOTH SCROLL
====================================================*/

navItems.forEach(link => {

    link.addEventListener("click", e => {

        const href =
            link.getAttribute("href");

        if (!href || !href.startsWith("#")) {
            return;
        }

        e.preventDefault();

        const target =
            document.querySelector(href);

        if (!target) return;

        window.scrollTo({

            top:
                target.offsetTop - 70,

            behavior: "smooth"

        });

    });

});


/*====================================================
    BACK TO TOP BUTTON
====================================================*/

function toggleBackToTop() {

    if (!backToTop) return;

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

}

window.addEventListener(
    "scroll",
    toggleBackToTop
);


if (backToTop) {

    backToTop.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


/*====================================================
    ESC KEY CLOSES MOBILE MENU
====================================================*/

document.addEventListener(
    "keydown",
    (e) => {

        if (e.key === "Escape") {

            navLinks?.classList.remove("active");
            menuBtn?.classList.remove("active");

            const icon =
                menuBtn?.querySelector("i");

            if (icon) {
                icon.className = "bx bx-menu";
            }

        }

    }
);


/*====================================================
    WINDOW RESIZE
====================================================*/

window.addEventListener(
    "resize",
    () => {

        if (window.innerWidth > 992) {

            navLinks?.classList.remove("active");
            menuBtn?.classList.remove("active");

            const icon =
                menuBtn?.querySelector("i");

            if (icon) {
                icon.className = "bx bx-menu";
            }

        }

    }
);


/*====================================================
    TYPING EFFECT
====================================================*/

const typingElement =
    document.getElementById("typing");

const typingWords = [

    "Full Stack Developer",
    "AI Enthusiast",
    "Software Engineer",
    "Problem Solver",
    "Open Source Contributor"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;


function typingEffect() {

    if (!typingElement) return;

    const currentWord =
        typingWords[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(
                0,
                charIndex++
            );

        if (
            charIndex >
            currentWord.length
        ) {

            deleting = true;

            setTimeout(
                typingEffect,
                1400
            );

            return;

        }

    } else {

        typingElement.textContent =
            currentWord.substring(
                0,
                charIndex--
            );

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (
                wordIndex >=
                typingWords.length
            ) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(
        typingEffect,
        deleting ? 45 : 95
    );

}

typingEffect();


/*====================================================
    COUNTER ANIMATION
====================================================*/

const counters =
    document.querySelectorAll(
        "[data-count]"
    );


function animateCounter(counter) {

    const target =
        Number(counter.dataset.count);

    const duration = 1800;

    const start =
        performance.now();


    function update(time) {

        const progress =
            Math.min(
                (time - start) /
                duration,
                1
            );

        const value =
            Math.floor(
                progress * target
            );

        counter.textContent =
            value;

        if (progress < 1) {

            requestAnimationFrame(
                update
            );

        } else {

            counter.textContent =
                target;

        }

    }

    requestAnimationFrame(update);

}


const counterObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(
                entry => {

                    if (
                        !entry.isIntersecting
                    ) {
                        return;
                    }

                    animateCounter(
                        entry.target
                    );

                    counterObserver.unobserve(
                        entry.target
                    );

                }
            );

        },

        {
            threshold: 0.5
        }

    );


counters.forEach(counter => {

    counterObserver.observe(
        counter
    );

});


/*====================================================
    SKILL PROGRESS BAR
====================================================*/

const progressBars =
    document.querySelectorAll(
        ".progress span"
    );


const progressObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(
                entry => {

                    if (
                        !entry.isIntersecting
                    ) {
                        return;
                    }

                    const bar =
                        entry.target;

                    const width =
                        bar.dataset.width ||
                        "90%";

                    bar.style.width =
                        width;

                    progressObserver.unobserve(
                        bar
                    );

                }
            );

        },

        {
            threshold: 0.5
        }

    );


progressBars.forEach(bar => {

    bar.style.width = "0";

    progressObserver.observe(
        bar
    );

});


/*====================================================
    EMAILJS INITIALIZATION
====================================================*/

if (typeof emailjs === "undefined") {

    console.error(
        "EmailJS library failed to load (check your network/CDN access)."
    );

} else if (
    !window.EMAILJS_CONFIG ||
    !window.EMAILJS_CONFIG.publicKey
) {

    console.error(
        "EmailJS is not configured. Copy js/config.example.js to js/config.js and fill in your EmailJS keys."
    );

} else {

    emailjs.init({

        publicKey:
            window.EMAILJS_CONFIG.publicKey

    });

}


/*====================================================
    RECAPTCHA (v2 checkbox)
    Renders only if a site key is set in config.js.
    EmailJS validates the response server-side when
    reCAPTCHA v2 is enabled on your Email Service.
====================================================*/

let recaptchaWidgetId = null;

window.onRecaptchaLoad = function () {

    const container =
        document.getElementById(
            "recaptcha-container"
        );

    if (
        container &&
        window.RECAPTCHA_CONFIG &&
        window.RECAPTCHA_CONFIG.siteKey &&
        typeof grecaptcha !== "undefined"
    ) {

        recaptchaWidgetId =
            grecaptcha.render(
                container,
                {
                    sitekey:
                        window.RECAPTCHA_CONFIG.siteKey
                }
            );

    }

};


/*====================================================
    CONTACT FORM - EMAILJS
====================================================*/

const contactForm =
    document.getElementById(
        "contact-form"
    );

const sendButton =
    document.getElementById(
        "send-btn"
    );

const sendText =
    document.getElementById(
        "send-text"
    );

const formStatus =
    document.getElementById(
        "form-status"
    );


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            /*----------------------------------------
                CHECK EMAILJS
            ----------------------------------------*/

            if (
                typeof emailjs ===
                "undefined"
            ) {

                console.error(
                    "EmailJS is not available."
                );

                if (formStatus) {

                    formStatus.textContent =
                        "✕ Email service is currently unavailable.";

                    formStatus.className =
                        "error";

                }

                return;

            }


            /*----------------------------------------
                CHECK RECAPTCHA (if enabled)
            ----------------------------------------*/

            if (recaptchaWidgetId !== null) {

                const recaptchaResponse =
                    typeof grecaptcha !== "undefined"
                        ? grecaptcha.getResponse(
                            recaptchaWidgetId
                        )
                        : "";

                if (!recaptchaResponse) {

                    if (formStatus) {

                        formStatus.textContent =
                            "✕ Please verify you're not a robot.";

                        formStatus.className =
                            "error";

                    }

                    return;

                }

            }


            /*----------------------------------------
                BUTTON SENDING STATE
            ----------------------------------------*/

            if (sendButton) {
                sendButton.disabled = true;
            }

            if (sendText) {
                sendText.textContent =
                    "Sending...";
            }

            if (formStatus) {

                formStatus.textContent =
                    "";

                formStatus.className =
                    "";

            }


            console.log(
                "Sending contact form..."
            );


            /*----------------------------------------
                SEND EMAIL
            ----------------------------------------*/

            emailjs.sendForm(

                window.EMAILJS_CONFIG.serviceID,

                window.EMAILJS_CONFIG.templateID,

                contactForm

            )

            .then(
                function () {

                    console.log(
                        "Email sent successfully!"
                    );


                    if (formStatus) {

                        formStatus.textContent =
                            "✓ Your message has been sent successfully!";

                        formStatus.className =
                            "success";

                    }


                    contactForm.reset();

                    if (
                        recaptchaWidgetId !== null &&
                        typeof grecaptcha !== "undefined"
                    ) {
                        grecaptcha.reset(
                            recaptchaWidgetId
                        );
                    }


                    if (sendButton) {
                        sendButton.disabled =
                            false;
                    }

                    if (sendText) {

                        sendText.textContent =
                            "Send Message";

                    }

                }
            )

            .catch(
                function (error) {

                    console.error(
                        "EmailJS Error:",
                        error
                    );


                    if (formStatus) {

                        formStatus.textContent =
                            "✕ Unable to send your message. Please try again.";

                        formStatus.className =
                            "error";

                    }

                    if (
                        recaptchaWidgetId !== null &&
                        typeof grecaptcha !== "undefined"
                    ) {
                        grecaptcha.reset(
                            recaptchaWidgetId
                        );
                    }


                    if (sendButton) {
                        sendButton.disabled =
                            false;
                    }

                    if (sendText) {

                        sendText.textContent =
                            "Send Message";

                    }

                }
            );

        }
    );

}


/*====================================================
    COPY EMAIL BUTTON
====================================================*/

const copyEmailBtn =
    document.querySelector(
        "[data-copy-email]"
    );


if (copyEmailBtn) {

    copyEmailBtn.addEventListener(
        "click",
        async () => {

            const email =
                copyEmailBtn.dataset.copyEmail;

            try {

                await navigator.clipboard
                    .writeText(email);

                copyEmailBtn.innerText =
                    "Copied!";

                setTimeout(
                    () => {

                        copyEmailBtn.innerText =
                            "Copy Email";

                    },
                    1800
                );

            } catch {

                alert(
                    "Copy failed."
                );

            }

        }
    );

}


/*====================================================
    RESUME DOWNLOAD
====================================================*/

const resumeButton =
    document.querySelector(
        "[data-resume]"
    );


if (resumeButton) {

    resumeButton.addEventListener(
        "click",
        () => {

            const link =
                document.createElement("a");

            link.href =
                "assets/resume.pdf";

            link.download =
                "Resume.pdf";

            document.body.appendChild(
                link
            );

            link.click();

            document.body.removeChild(
                link
            );

        }
    );

}


/*====================================================
    REVEAL ON SCROLL
    (handled in animations.js — kept out of app.js to
    avoid redeclaring `revealObserver` in the shared
    global scope, which threw a SyntaxError and broke
    every listener defined below it, including the
    contact form's submit handler)
====================================================*/


/*====================================================
    PRELOADER
====================================================*/

const loader =
    document.querySelector(
        ".loader"
    );


window.addEventListener(
    "load",
    () => {

        if (!loader) return;

        loader.classList.add(
            "hide"
        );

        setTimeout(
            () => {

                loader.remove();

            },
            900
        );

    }
);


/*====================================================
    CUSTOM CURSOR
    (handled in animations.js — kept out of app.js to
    avoid redeclaring `cursor` in the shared global scope)
====================================================*/


/*====================================================
    CURSOR HOVER EFFECT
====================================================*/

const cursorBlur =
    document.querySelector(
        ".cursor-blur"
    );

const hoverItems =
    document.querySelectorAll(
        "a, button, .project-card, .skill-card, .info-card"
    );


hoverItems.forEach(item => {

    item.addEventListener(
        "mouseenter",
        () => {

            cursor?.classList.add(
                "active"
            );

            cursorBlur?.classList.add(
                "active"
            );

        }
    );


    item.addEventListener(
        "mouseleave",
        () => {

            cursor?.classList.remove(
                "active"
            );

            cursorBlur?.classList.remove(
                "active"
            );

        }
    );

});


/*====================================================
    RIPPLE BUTTON EFFECT
====================================================*/

document
    .querySelectorAll(".ripple")
    .forEach(button => {

        button.addEventListener(
            "click",
            e => {

                const circle =
                    document.createElement(
                        "span"
                    );

                const diameter =
                    Math.max(
                        button.clientWidth,
                        button.clientHeight
                    );

                circle.style.width =
                    `${diameter}px`;

                circle.style.height =
                    `${diameter}px`;

                const rect =
                    button.getBoundingClientRect();

                circle.style.left =
                    `${e.clientX -
                    rect.left -
                    diameter / 2}px`;

                circle.style.top =
                    `${e.clientY -
                    rect.top -
                    diameter / 2}px`;

                button.appendChild(
                    circle
                );

                setTimeout(
                    () => {

                        circle.remove();

                    },
                    600
                );

            }
        );

    });


/*====================================================
    KEYBOARD ACCESSIBILITY
====================================================*/

document.addEventListener(
    "keydown",
    e => {

        if (e.key === "Tab") {

            document.body.classList.add(
                "keyboard-user"
            );

        }

    }
);


document.addEventListener(
    "mousedown",
    () => {

        document.body.classList.remove(
            "keyboard-user"
        );

    }
);


/*====================================================
    SECTION FADE-IN
====================================================*/

const sectionObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(
                entry => {

                    if (
                        !entry.isIntersecting
                    ) {
                        return;
                    }

                    entry.target.classList.add(
                        "fade-up"
                    );

                    sectionObserver.unobserve(
                        entry.target
                    );

                }
            );

        },

        {
            threshold: 0.12
        }

    );


sections.forEach(section => {

    sectionObserver.observe(
        section
    );

});


/*====================================================
    HEADER SHADOW ON SCROLL
====================================================*/

window.addEventListener(
    "scroll",
    () => {

        if (!header) return;

        if (window.scrollY > 80) {

            header.style.boxShadow =
                "0 10px 30px rgba(0,0,0,.20)";

        } else {

            header.style.boxShadow =
                "none";

        }

    }
);


/*====================================================
    LAZY IMAGE FADE-IN
====================================================*/

const lazyImages =
    document.querySelectorAll(
        "img[data-src]"
    );


const imageObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(
                entry => {

                    if (
                        !entry.isIntersecting
                    ) {
                        return;
                    }

                    const img =
                        entry.target;

                    img.src =
                        img.dataset.src;

                    img.onload =
                        () => {

                            img.classList.add(
                                "loaded"
                            );

                        };

                    imageObserver.unobserve(
                        img
                    );

                }
            );

        }

    );


lazyImages.forEach(img => {

    imageObserver.observe(
        img
    );

});


/*====================================================
    SMALL HELPER FUNCTIONS
====================================================*/

const $ =
    selector =>
        document.querySelector(
            selector
        );


const $$ =
    selector =>
        document.querySelectorAll(
            selector
        );


const scrollTop =
    () =>
        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });


/*====================================================
    CONSOLE BRANDING
====================================================*/

console.log(
    `%c🚀 Portfolio Loaded Successfully
2026 Modern Portfolio Template`,

    "color:#3b82f6;font-size:15px;font-weight:bold;"
);


/*====================================================
    APPLICATION INITIALIZATION
====================================================*/

function initializePortfolio() {

    updateHeader();

    updateProgressBar();

    updateActiveNav();

    toggleBackToTop();

    console.log(
        "Portfolio Initialized."
    );

}


document.addEventListener(
    "DOMContentLoaded",
    initializePortfolio
);


/*====================================================
    END OF APP.JS
====================================================*/