// Menu toggle for mobile
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

if(menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}

// Box animation
const animateBtn = document.getElementById('animate-btn');
const box = document.getElementById('box');

if(animateBtn) {
    animateBtn.addEventListener('click', () => {
        box.style.transform = box.style.transform === 'rotate(360deg)' ? 'rotate(0deg)' : 'rotate(360deg)';
    });
}

// Simple form validation
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if(name && email && message) {
            formMessage.textContent = "Form submitted successfully!";
            formMessage.style.color = "green";
            contactForm.reset();
        } else {
            formMessage.textContent = "Please fill in all fields.";
            formMessage.style.color = "red";
        }
    });
}
