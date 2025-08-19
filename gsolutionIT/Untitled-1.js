// Menu mobile toggle
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
const barsIcon = menuToggle.querySelector('.fa-bars');
const timesIcon = menuToggle.querySelector('.fa-times');

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    
    // Alternar ícone do menu
    if (nav.classList.contains('active')) {
        barsIcon.style.display = 'none';
        timesIcon.style.display = 'block';
    } else {
        barsIcon.style.display = 'block';
        timesIcon.style.display = 'none';
    }
});

// Header scroll effect
const header = document.querySelector('#header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('header-scrolled');
    } else {
        header.classList.remove('header-scrolled');
    }
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        barsIcon.style.display = 'block';
        timesIcon.style.display = 'none';
    });
});

// Form submission
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Obrigado por entrar em contato! Retornaremos em breve.');
        contactForm.reset();
    });
}

// Animation on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.service-card, .about-image, .contact-info');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = 1;
            element.style.transform = 'translateY(0)';
        }
    });
};

// Set initial state for animation
document.querySelectorAll('.service-card, .about-image, .contact-info').forEach(element => {
    element.style.opacity = 0;
    element.style.transform = 'translateY(50px)';
    element.style.transition = 'all 0.8s ease';
});

window.addEventListener('scroll', animateOnScroll);
// Trigger once on load
window.addEventListener('load', animateOnScroll);