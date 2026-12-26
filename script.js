
// =====================================
// PAGE LOADER
// =====================================

window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.querySelector(".loader");

        if (loader) {
            loader.classList.add("hide");
        }
    }, 500);
});


// =====================================
// CURRENT YEAR
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =====================================
// NAVIGATION
// =====================================

const menuBtn = document.querySelector(".menu-btn");
const navigation = document.querySelector(".navigation");

if (menuBtn && navigation) {
    menuBtn.addEventListener("click", () => {
        menuBtn.classList.toggle("active");
        navigation.classList.toggle("open");

        document.body.style.overflow =
            navigation.classList.contains("open") ? "hidden" : "";
    });
}


// =====================================
// CLOSE MENU WHEN LINK IS CLICKED
// =====================================

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {

        if (menuBtn) {
            menuBtn.classList.remove("active");
        }

        if (navigation) {
            navigation.classList.remove("open");
        }

        document.body.style.overflow = "";
    });
});


// =====================================
// SCROLL REVEAL
// =====================================

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".hero-content, .about-grid, .section-heading, .timeline-item, .experience-item, .organization-item, .project-card, .contact h2"
).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});


// =====================================
// CUSTOM CURSOR
// =====================================

const cursor = document.querySelector(".cursor");

if (cursor && window.matchMedia("(pointer: fine)").matches) {

    document.addEventListener("mousemove", (event) => {
        cursor.style.left = event.clientX + "px";
        cursor.style.top = event.clientY + "px";
    });

    document.querySelectorAll("a, button").forEach(element => {

        element.addEventListener("mouseenter", () => {
            cursor.style.width = "25px";
            cursor.style.height = "25px";
        });

        element.addEventListener("mouseleave", () => {
            cursor.style.width = "12px";
            cursor.style.height = "12px";
        });

    });
}


// =====================================
// BEYOND THE CLASSROOM
// ORGANIZATION DETAIL VIEW
// =====================================


// OPEN AN INDIVIDUAL ORGANIZATION

function openExperience(name) {

    const list = document.getElementById("organization-list");

    if (!list) return;

    // Hide organization list
    list.classList.add("hidden");

    // Hide all organization details
    document.querySelectorAll(".organization-detail").forEach(section => {
        section.classList.remove("active");
    });

    // Open selected organization
    const selected = document.getElementById("detail-" + name);

    if (selected) {
        selected.classList.add("active");

        // Scroll to experience section
        const experienceSection = document.getElementById("experience");

        if (experienceSection) {
            experienceSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    } else {
        // Show list again if the requested detail does not exist
        list.classList.remove("hidden");
    }
}


// RETURN TO ORGANIZATION LIST

function closeExperience() {

    // Hide all organization details
    document.querySelectorAll(".organization-detail").forEach(section => {
        section.classList.remove("active");
    });

    // Show organization list
    const list = document.getElementById("organization-list");

    if (list) {
        list.classList.remove("hidden");
    }

    // Scroll back to experience section
    const experienceSection = document.getElementById("experience");

    if (experienceSection) {
        experienceSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}
