
// ==================================
// SATYAVIJAY CONVENTION HALL
// WEBSITE JAVASCRIPT
// ==================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});


// Close mobile menu after clicking a link

document.querySelectorAll(".nav a").forEach(link => {

    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });

});


// 2. HEADER SCROLL EFFECT

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.style.background = "rgba(33, 24, 16, 0.99)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.15)";
    } else {
        header.style.background = "rgba(33, 24, 16, 0.96)";
        header.style.boxShadow = "none";
    }

});


// 3. WHATSAPP NUMBER
// Replace this with client's actual WhatsApp number.
// Country code included. Do not add + sign.

const whatsappNumber = "09730444445";


// 4. FLOATING WHATSAPP BUTTON

const whatsappButton = document.getElementById("whatsappButton");

whatsappButton.addEventListener("click", function(event) {

    event.preventDefault();

    const message = encodeURIComponent(
        "Hello Satyavijay Convention Hall, I would like to enquire about your venue for an upcoming event."
    );

    window.open(
        `https://wa.me/${whatsappNumber}?text=${message}`,
        "_blank"
    );

});


// 5. ENQUIRY FORM

const enquiryForm = document.getElementById("enquiryForm");

enquiryForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const eventType = document.getElementById("event").value;

    const message = document.getElementById("message").value.trim();


    // Validate phone number

    if (!/^[0-9+\-\s()]{10,16}$/.test(phone)) {

        alert("Please enter a valid phone number.");

        return;

    }


    // Create WhatsApp enquiry message

    const whatsappMessage =

        `Hello Satyavijay Convention Hall!

I would like to enquire about your venue.

Name: ${name}

Phone: ${phone}

Event Type: ${eventType}

Message: ${message || "I would like more information about the venue."}

Please share more details. Thank you!`;


    // Open WhatsApp

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(url, "_blank");

});

