/*====================================================
    CONFIG.EXAMPLE.JS
    Template for js/config.js — copy this file to
    "js/config.js" and fill in your own values.
    js/config.js is git-ignored so your personal keys
    never get committed.
====================================================*/

window.EMAILJS_CONFIG = {

    // Find these in your EmailJS dashboard:
    // https://dashboard.emailjs.com/admin
    publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
    serviceID: "YOUR_EMAILJS_SERVICE_ID",
    templateID: "YOUR_EMAILJS_TEMPLATE_ID"

};

window.RECAPTCHA_CONFIG = {

    // Get a site key at https://www.google.com/recaptcha/admin
    // (choose reCAPTCHA v2 -> "I'm not a robot" Checkbox)
    // then paste it below and add the matching secret key
    // in your EmailJS dashboard: Email Services -> your service
    // -> Settings -> reCAPTCHA v2.
    // Leave blank to disable the reCAPTCHA widget.
    siteKey: ""

};
