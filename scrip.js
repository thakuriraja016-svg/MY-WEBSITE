
// Welcome message
console.log("Welcome to Thakuri Raja Portfolio!");

// Navigation active effect
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function() {

        navLinks.forEach(item => {
            item.style.color = "white";
        });

        this.style.color = "#a020ff";
    });
});

// Hire Me button
const hireButton = document.querySelector(".hire");

hireButton.addEventListener("click", function() {
    console.log("Thank you for visiting my portfolio!");
});