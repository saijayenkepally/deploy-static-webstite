// ===========================
// Mobile Menu Toggle
// ===========================

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// ===========================
// Scroll To Top Button
// ===========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){
        topBtn.style.display = "block";
    }
    else{
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

// ===========================
// Animated Counter
// ===========================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;

        const increment = Math.ceil(target / 100);

        if(count < target){

            counter.innerText = count + increment;

            setTimeout(updateCounter,20);

        }else{

            counter.innerText = target;

        }

    };

    updateCounter();

});

// ===========================
// Contact Form
// ===========================

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you! Your message has been submitted successfully.");

    form.reset();

});

// ===========================
// Navbar Shadow on Scroll
// ===========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.background = "#084298";
        header.style.transition = "0.3s";

    }else{

        header.style.background = "#0d6efd";

    }

});

// ===========================
// Smooth Fade Animation
// ===========================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";

        }

    });

},{
    threshold:0.2
});

const elements = document.querySelectorAll(".card, .about, .gallery-grid img, .stats div");

elements.forEach(el=>{

    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "all 0.8s ease";

    observer.observe(el);

});

// ===========================
// Button Hover Effect
// ===========================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform = "scale(1.05)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform = "scale(1)";

    });

});

// ===========================
// Current Year in Footer
// ===========================

const footerText = document.querySelector("footer p:last-child");

footerText.innerHTML = "© " + new Date().getFullYear() + " All Rights Reserved | GitHub Pages Project";

// ===========================
// Console Message
// ===========================

console.log("GitHub Pages Project Loaded Successfully!");