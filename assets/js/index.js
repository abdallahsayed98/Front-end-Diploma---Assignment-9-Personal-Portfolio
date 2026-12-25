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
            console.log(currentCategory);
            console.log(category);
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
