
// ====================================
// SANDESH SHAHI PORTFOLIO JAVASCRIPT
// ====================================


// 1. TYPING ANIMATION

const words = [
    "Web Developer",
    "Web Designer",
    "Programmer",
    "Creative Learner"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const typing = document.getElementById("typing");

    if (!typing) return;

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typing.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 110;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// 2. MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {
    menuBtn.addEventListener("click", function() {
        navbar.classList.toggle("active");
    });

    document.querySelectorAll("#navbar a").forEach(function(link) {
        link.addEventListener("click", function() {
            navbar.classList.remove("active");
        });
    });
}


// 3. FOOTER YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 4. CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            alert("Please fill in all fields.");
            return;
        }

        const subject = encodeURIComponent(
            "Portfolio Contact from " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\nMessage: " + message
        );

        // Replace with your real email address
        window.location.href =
            "mailto:your-email@example.com?subject=" +
            subject + "&body=" + body;
    });
}


// 5. ANIMATED STATISTICS

const counters = document.querySelectorAll(".counter");

if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = Number(counter.dataset.target);
                let current = 0;

                const step = Math.max(1, Math.ceil(target / 50));

                const timer = setInterval(function() {
                    current += step;

                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }

                    counter.textContent = current;
                }, 30);

                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(function(counter) {
        counterObserver.observe(counter);
    });
} else {
    counters.forEach(function(counter) {
        counter.textContent = counter.dataset.target;
    });
}


// 6. BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", function() {
        backToTop.classList.toggle(
            "show",
            window.scrollY > 300
        );
    });

    backToTop.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// 7. CUSTOM CURSOR GLOW

const cursorGlow = document.getElementById("cursorGlow");

if (
    cursorGlow &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
    document.addEventListener("mousemove", function(event) {
        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";
    });
}


// 8. CONSOLE MESSAGE

console.log("Welcome to Sandesh Shahi Portfolio!");
console.log("All portfolio features loaded successfully!");
