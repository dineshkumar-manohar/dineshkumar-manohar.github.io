/*====================================================
    THEME.JS
    Modern Theme Management
=====================================================*/

"use strict";

/*====================================================
    DOM ELEMENTS
=====================================================*/

const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;

const STORAGE_KEY = "portfolio-theme";

/*====================================================
    APPLY THEME
=====================================================*/

function applyTheme(theme) {

    if (theme === "light") {

        root.setAttribute("data-theme", "light");

    } else {

        root.setAttribute("data-theme", "dark");

    }

    updateThemeIcon(theme);

}

/*====================================================
    SAVE THEME
=====================================================*/

function saveTheme(theme) {

    localStorage.setItem(STORAGE_KEY, theme);

}

/*====================================================
    LOAD SAVED THEME
=====================================================*/

function getSavedTheme() {

    return localStorage.getItem(STORAGE_KEY);

}

/*====================================================
    CURRENT THEME
=====================================================*/

function currentTheme() {

    return root.getAttribute("data-theme") || "dark";

}

/*====================================================
    UPDATE ICON
=====================================================*/

function updateThemeIcon(theme) {

    if (!themeToggle) return;

    const icon = themeToggle.querySelector("i");

    if (!icon) return;

    icon.className =

        theme === "dark"

            ? "ri-sun-line"

            : "ri-moon-line";

}

/*====================================================
    TOGGLE THEME
=====================================================*/

function toggleTheme() {

    const nextTheme =

        currentTheme() === "dark"

            ? "light"

            : "dark";

    applyTheme(nextTheme);

    saveTheme(nextTheme);

}

/*====================================================
    BUTTON CLICK
=====================================================*/

if (themeToggle) {

    themeToggle.addEventListener(

        "click",

        toggleTheme

    );

}

/*====================================================
    INITIALIZE
=====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const savedTheme = getSavedTheme();

    applyTheme(savedTheme || "dark");

});

/*====================================================
    PREVENT FLASH
=====================================================*/

(function () {

    const savedTheme = localStorage.getItem(STORAGE_KEY);

    if (savedTheme) {

        document.documentElement.setAttribute(

            "data-theme",

            savedTheme

        );

    }

})();

/*====================================================
    KEYBOARD SHORTCUT
    Ctrl/Cmd + J
=====================================================*/

document.addEventListener("keydown", e => {

    const isMac = navigator.platform
        .toUpperCase()
        .includes("MAC");

    const modifier = isMac ? e.metaKey : e.ctrlKey;

    if (modifier && e.key.toLowerCase() === "j") {

        e.preventDefault();

        toggleTheme();

    }

});

/*====================================================
    OPTIONAL TRANSITION
=====================================================*/

function enableThemeTransition() {

    document.body.classList.add("theme-transition");

    setTimeout(() => {

        document.body.classList.remove("theme-transition");

    }, 300);

}

if (themeToggle) {

    themeToggle.addEventListener("click", enableThemeTransition);

}

/*====================================================
    DEBUG
=====================================================*/

console.log(

    "%cTheme Manager Loaded",

    "color:#3b82f6;font-weight:bold;"

);

/*====================================================
    END OF FILE
=====================================================*/