document.addEventListener('DOMContentLoaded', () => {
    const navIcon = document.querySelector('.js--nav-icon');
    const mainNav = document.querySelector('.js--main-nav');

    if (navIcon && mainNav) {
        navIcon.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }
});
