document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelectorAll('.nav-links a');
    const navbar = document.querySelector('.navbar');

    // 1. Close mobile menu automatically when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.checked = false;
        });
    });

    // 2. Add 'scrolled' class to navbar for styling (optional)
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // 3. Smooth scroll for the "Our Story" link (internal anchor)
    document.querySelector('a[href="#ourstory"]').addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector('#ourstory').scrollIntoView({
            behavior: 'smooth'
        });
    });
});