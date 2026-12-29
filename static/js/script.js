// =========================
// Loader
// =========================
alert("JavaScript Loaded Successfully!");

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }, 1000);
});


// =========================
// AOS Animation
// =========================

AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});


// =========================
// Typed.js Animation
// =========================

var typed = new Typed("#typing-text", {
    strings: [
        "Python Developer",
        "Flask Developer",
        "Web Developer",
        "Computer Science Student",
        "Backend Developer"
    ],

    typeSpeed: 70,
    backSpeed: 40,
    backDelay: 1500,
    loop: true
});


// =========================
// Dark / Light Theme
// =========================

const themeBtn = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeBtn.innerHTML = "☀️";
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        localStorage.setItem("theme", "light");

        themeBtn.innerHTML = "☀️";

    } else {

        localStorage.setItem("theme", "dark");

        themeBtn.innerHTML = "🌙";
    }

});


// =========================
// Scroll To Top Button
// =========================

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollBtn.style.display = "block";

    } else {

        scrollBtn.style.display = "none";
    }
});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =========================
// Navbar Active Link
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
            .includes(current)
        ) {
            link.classList.add("active");
        }

    });

});


// =========================
// Smooth Navbar Shadow
// =========================

const navbar = document.querySelector(".glass-nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 8px 20px rgba(0,0,0,0.2)";

    } else {

        navbar.style.boxShadow = "none";
    }

});


// =========================
// Animated Counters
// =========================

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target =
        +counter.getAttribute("data-target");

        const count =
        +counter.innerText;

        const increment =
        target / 100;

        if (count < target) {

            counter.innerText =
            `${Math.ceil(count + increment)}`;

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;
        }
    };

    updateCounter();

});


// =========================
// Progress Bar Animation
// =========================

const progressBars =
document.querySelectorAll(".progress-bar");

const animateBars = () => {

    progressBars.forEach(bar => {

        const value =
        bar.style.width;

        bar.style.width = "0";

        setTimeout(() => {

            bar.style.width = value;

        }, 300);

    });

};

window.addEventListener(
    "load",
    animateBars
);


// =========================
// Contact Form Validation
// =========================

const form =
document.querySelector("form");

if (form) {

    form.addEventListener(
        "submit",
        function(e) {

            e.preventDefault();

            const name =
            document.querySelector(
                'input[type="text"]'
            ).value;

            const email =
            document.querySelector(
                'input[type="email"]'
            ).value;

            const message =
            document.querySelector(
                'textarea'
            ).value;

            if (
                name === "" ||
                email === "" ||
                message === ""
            ) {

                alert(
                    "Please fill all fields."
                );

                return;
            }

            alert(
                "Message Sent Successfully!"
            );

            form.reset();
        }
    );

}


// =========================
// Reveal Elements On Scroll
// =========================

const revealElements =
document.querySelectorAll(
    ".project-card, .glass-card"
);

const revealOnScroll = () => {

    revealElements.forEach(el => {

        const windowHeight =
        window.innerHeight;

        const elementTop =
        el.getBoundingClientRect().top;

        const revealPoint = 100;

        if (
            elementTop <
            windowHeight - revealPoint
        ) {

            el.classList.add("show");

        }

    });

};

window.addEventListener(
    "scroll",
    revealOnScroll
);


// =========================
// Dynamic Current Year
// =========================

const footer =
document.querySelector("footer p");

if (footer) {

    const year =
    new Date().getFullYear();

    footer.innerHTML =
    `© ${year} Nitin Kumar | All Rights Reserved`;

}


// =========================
// Console Welcome Message
// =========================

console.log(`
==================================
 Nitin Kumar Portfolio Loaded
 Python Developer | Web Developer
==================================
`);