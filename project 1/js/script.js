// js/script.js

// Wait for the document to load
document.addEventListener("DOMContentLoaded", () => {
    console.log("Swiggy page loaded successfully!");

    // Welcome animation alert
    setTimeout(() => {
        alert("Welcome to Swiggy 🍔 — Order food & groceries easily!");
    }, 800);

    // Animate images on load
    const images = document.querySelectorAll("main img");
    images.forEach((img, index) => {
        img.style.opacity = "0";
        img.style.transition = "opacity 0.8s ease";
        setTimeout(() => {
            img.style.opacity = "1";
        }, 400 * index);
    });

    // Add click animation for list items
    const listItems = document.querySelectorAll("main ul li");
    listItems.forEach(item => {
        item.addEventListener("click", () => {
            item.style.transform = "scale(1.1)";
            item.style.transition = "transform 0.2s ease";
            setTimeout(() => {
                item.style.transform = "scale(1)";
            }, 200);
        });
    });

    // Animate header on hover
    const header = document.querySelector("header h1");
    header.addEventListener("mouseenter", () => {
        header.style.transform = "rotate(-3deg)";
        header.style.transition = "transform 0.3s ease";
    });
    header.addEventListener("mouseleave", () => {
        header.style.transform = "rotate(0deg)";
    });
});
