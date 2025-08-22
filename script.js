const toggleBtn = document.getElementById('theme-toggle');
let isLight = false;

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    isLight = !isLight;
    toggleBtn.textContent = isLight ? '☀️' : '🌙';
});


function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}