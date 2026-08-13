/*====================================================
    PARTICLES.JS
    Modern 2026 Portfolio Configuration
=====================================================*/

"use strict";

/*====================================================
    INITIALIZE PARTICLES
=====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    if (typeof particlesJS === "undefined") {

        console.warn("particles.js library not found.");

        return;

    }

    particlesJS("particles-js", {

        particles: {

            number: {

                value: 70,

                density: {

                    enable: true,

                    value_area: 1000

                }

            },

            color: {

                value: [
                    "#3b82f6",
                    "#8b5cf6",
                    "#06b6d4"
                ]

            },

            shape: {

                type: "circle"

            },

            opacity: {

                value: 0.45,

                random: true

            },

            size: {

                value: 3,

                random: true

            },

            line_linked: {

                enable: true,

                distance: 140,

                color: "#3b82f6",

                opacity: 0.18,

                width: 1

            },

            move: {

                enable: true,

                speed: 1.5,

                direction: "none",

                random: true,

                straight: false,

                out_mode: "out",

                bounce: false

            }

        },

        interactivity: {

            detect_on: "canvas",

            events: {

                onhover: {

                    enable: true,

                    mode: "grab"

                },

                onclick: {

                    enable: true,

                    mode: "push"

                },

                resize: true

            },

            modes: {

                grab: {

                    distance: 180,

                    line_linked: {

                        opacity: 0.4

                    }

                },

                push: {

                    particles_nb: 4

                },

                repulse: {

                    distance: 120

                }

            }

        },

        retina_detect: true

    });

});

/*====================================================
    OPTIONAL FPS MONITOR
=====================================================*/

if (window.pJSDom) {

    console.log("Particles Loaded");

}

/*====================================================
    END OF FILE
=====================================================*/