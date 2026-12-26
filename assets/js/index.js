"use strict";
// Sidebar
const settingsToggleBtn = document.getElementById("settings-toggle");
const closeSettingsBtn = document.getElementById("close-settings");
const settingsSidebar = document.getElementById("settings-sidebar");

function closeSidebar() {
    settingsSidebar.classList.add("translate-x-full");
    settingsSidebar.setAttribute("aria-hidden", "true");
    settingsToggleBtn.setAttribute("aria-expanded", "false");
    settingsToggleBtn.style.right = "0";
}

document.addEventListener("click", (event) => {
    if (!settingsSidebar.contains(event.target) && !settingsToggleBtn.contains(event.target)) {
        closeSidebar();
    }
});

closeSettingsBtn.addEventListener("click", closeSidebar);

settingsToggleBtn.addEventListener("click", function () {
    settingsSidebar.classList.remove("translate-x-full");
    settingsSidebar.setAttribute("aria-hidden", "false");
    this.setAttribute("aria-expanded", "true");
    settingsToggleBtn.style.right = "20rem";
});

// fonts switch
const fontBtns = Array.from(document.getElementsByClassName("font-option"));
let selectedFont = localStorage.getItem("selectedFont") || "tajawal";
setFont(selectedFont);

function switchFonts() {
    fontBtns.forEach(function (btn) {
        const currentFont = btn.getAttribute("data-font");
        if (currentFont === selectedFont) {
            btn.setAttribute("aria-checked", "true");
            btn.classList.add(
                "active",
                "border-primary",
                "bg-slate-50",
                "dark:bg-slate-800"
            );
            btn.classList.remove("border-slate-200", "dark:border-slate-700");
        } else {
            btn.setAttribute("aria-checked", "false");
            btn.classList.remove(
                "active",
                "border-primary",
                "bg-slate-50",
                "dark:bg-slate-800"
            );
            btn.classList.add("border-slate-200", "dark:border-slate-700");
        }
    });
}

function setFont(font) {
    selectedFont = font;
    localStorage.setItem("selectedFont", selectedFont);
    document.body.style.fontFamily = `${selectedFont}, sans-serif`;
    switchFonts();
}

fontBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        selectedFont = btn.getAttribute("data-font");
        setFont(selectedFont);
    });
});

// Theme grid colors
const themeColorsGrid = document.getElementById("theme-colors-grid");
const themeColors = [
    {
        primary: "#6366f1",
        secondary: "#8b5cf6",
        accent: "#a855f7",
        title: "Purple Blue",
    },
    {
        primary: "#ec4899",
        secondary: "#f97316",
        accent: "#fb923c",
        title: "Pink Orange",
    },
    {
        primary: "#10b981",
        secondary: "#059669",
        accent: "#34d399",
        title: "Green Emerald",
    },
    {
        primary: "#3b82f6",
        secondary: "#06b6d4",
        accent: "#22d3ee",
        title: "Blue Cyan",
    },
    {
        primary: "#ef4444",
        secondary: "#f43f5e",
        accent: "#fb7185",
        title: "Red Rose",
    },
    {
        primary: "#f59e0b",
        secondary: "#ea580c",
        accent: "#fbbf24",
        title: "Amber Orange",
    },
];
let selectedColorIndex = Number(
    localStorage.getItem("selectedColorIndex") || 0
);
setColor(selectedColorIndex);

function setColor(index) {
    selectedColorIndex = index;
    localStorage.setItem("selectedColorIndex", selectedColorIndex);
    populateColors();
    document.documentElement.style.setProperty(
        "--color-primary",
        themeColors[index].primary
    );
    document.documentElement.style.setProperty(
        "--color-secondary",
        themeColors[index].secondary
    );
    document.documentElement.style.setProperty(
        "--color-accent",
        themeColors[index].accent
    );
}

function populateColors() {
    let innerHTML = "";
    themeColors.forEach(function (color, i) {
        innerHTML += `<button class="w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm ${selectedColorIndex === i ? "ring-2 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-slate-900" : ""}" 
        title="${color.title}" data-primary="${color.primary}" data-secondary="${color.secondary}" style="background: linear-gradient(135deg, ${color.primary}, ${color.secondary});" onclick="setColor(${i})"></button>`;
    });
    themeColorsGrid.innerHTML = innerHTML;
}

// Reset
const resetBtn = document.getElementById("reset-settings");

resetBtn.addEventListener("click", function () {
    setFont("tajawal");
    setColor(0);
});

// Scroll to Top
const scrollToTopBtn = document.getElementById("scroll-to-top");

scrollToTopBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
    });
});

function toggleScrollToTopBtn(currentId) {
    if (currentId === "hero-section") {
        scrollToTopBtn.classList.remove("opacity-100", "visible");
    } else {
        scrollToTopBtn.classList.add("opacity-100", "visible");
    }
}

// Active link trigger
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#header a");

window.addEventListener(
    "scroll",
    () => {
        let currentId = "";

        sections.forEach((section) => {
            const rect = section.getBoundingClientRect();
            // Trigger when the top of the section reaches the upper third of the screen
            if (
                rect.top <= window.innerHeight * 0.3 &&
                rect.bottom >= window.innerHeight * 0.3
            ) {
                currentId = section.id;
            }
        });

        toggleScrollToTopBtn(currentId);

        navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${currentId}`;
            link.classList.toggle("active", isActive);
            link.setAttribute("aria-current", isActive ? "page" : "false");
        });
    },
    { passive: true }
);

// Theme switch
const mainElement = document.getElementsByTagName("html")[0];
const themeToggleBtn = document.getElementById("theme-toggle-button");

themeToggleBtn.addEventListener("click", function () {
    mainElement.classList.toggle("dark");
});

// Portfolio navs and tabs
const portfolioFiltersBtns = document.querySelectorAll(
    "#portfolio-filters button"
);
const portfolioGrid = document.getElementById("portfolio-grid");
const portfolioGridItems = Array.from(
    document.querySelectorAll("#portfolio-grid div[data-category]")
);
const serializer = new XMLSerializer();

function displayPortfolioGridItems(items) {
    let innerHTML = "";
    items.forEach(function (item) {
        innerHTML += serializer.serializeToString(item);
    });
    portfolioGrid.innerHTML = innerHTML;
}

portfolioFiltersBtns.forEach((currentBtn) => {
    currentBtn.addEventListener("click", function () {
        const currentCategory = currentBtn.getAttribute("data-filter");
        portfolioFiltersBtns.forEach(function (btn) {
            const category = btn.getAttribute("data-filter");
            if (currentCategory === category) {
                currentBtn.classList.add(
                    "active",
                    "bg-linear-to-r",
                    "from-primary",
                    "to-secondary",
                    "text-white",
                    "shadow-lg",
                    "shadow-primary/50"
                );
                currentBtn.setAttribute("aria-pressed", "true");
            } else {
                if (category === "all") {
                    btn.classList.add(
                        "bg-white",
                        "dark:bg-slate-800",
                        "text-slate-600",
                        "dark:text-slate-300",
                        "border",
                        "border-slate-300",
                        "dark:border-slate-700"
                    );
                }
                btn.classList.remove(
                    "active",
                    "bg-linear-to-r",
                    "from-primary",
                    "to-secondary",
                    "text-white",
                    "shadow-lg",
                    "shadow-primary/50"
                );
                btn.setAttribute("aria-pressed", "false");
            }
        });

        const portfolioItems = portfolioGridItems.filter(function (item) {
            const itemCategory = item.getAttribute("data-category");
            return (
                currentCategory === "all" || itemCategory === currentCategory
            );
        });

        displayPortfolioGridItems(portfolioItems);
    });
});

// Carousel
const carouselIndicatorBtns = document.querySelectorAll(".carousel-indicator");
const testimonialsCarousel = document.getElementById("testimonials-carousel");
const testimonialCards = document.querySelectorAll(".testimonial-card");
const nextTestimonialBtn = document.getElementById("next-testimonial");
const prevTestimonialBtn = document.getElementById("prev-testimonial");

let carouselIndex = 0;

function displayCarousel(index) {
    let innerHTML = "";
    for (let i = index; i < testimonialCards.length; i++) {
        innerHTML += serializer.serializeToString(testimonialCards[i]);
    }
    testimonialsCarousel.innerHTML = innerHTML;
    toggleCarouselIndicators(carouselIndex);
}

function toggleCarouselIndicators(index) {
    carouselIndicatorBtns.forEach(function (btn) {
        const currentIndex = Number(btn.getAttribute("data-index"));
        if (currentIndex === index) {
            btn.classList.add("bg-accent");
            btn.classList.remove("dark:bg-slate-600");
            btn.setAttribute("aria-selected", "true");
        } else {
            btn.classList.remove("bg-accent");
            btn.classList.add("dark:bg-slate-600");
            btn.setAttribute("aria-selected", "false");
        }
    });
}

carouselIndicatorBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        carouselIndex = Number(this.getAttribute("data-index"));
        displayCarousel(carouselIndex);
    });
});

prevTestimonialBtn.addEventListener("click", function () {
    if (carouselIndex > 0) {
        carouselIndex -= 1;
    } else {
        carouselIndex = carouselIndicatorBtns.length - 1;
    }
    displayCarousel(carouselIndex);
});

nextTestimonialBtn.addEventListener("click", function () {
    if (carouselIndex < carouselIndicatorBtns.length - 1) {
        carouselIndex += 1;
    } else {
        carouselIndex = 0;
    }
    displayCarousel(carouselIndex);
});
