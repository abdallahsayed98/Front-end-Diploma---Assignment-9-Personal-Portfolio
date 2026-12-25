// Active link trigger
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('#header a');

window.addEventListener('scroll', () => {
    let currentId = '';

    sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        // Trigger when the top of the section reaches the upper third of the screen
        if (rect.top <= window.innerHeight * 0.3 && rect.bottom >= window.innerHeight * 0.3) {
        currentId = section.id;
        }
    });

    navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${currentId}`;
        link.classList.toggle("active", isActive);
        link.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
}, { passive: true });

// Theme switch
const mainElement = document.getElementsByTagName("html")[0];
const themeToggleBtn = document.getElementById("theme-toggle-button");

themeToggleBtn.addEventListener("click", function(){
    mainElement.classList.toggle("dark");
})