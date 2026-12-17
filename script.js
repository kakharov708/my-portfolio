// 1. Kursor ortidan yuruvchi nur effekti
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
});

// 2. Matn terish (Typing) animatsiyasi
const typingElement = document.querySelector('.typing-text');
const roles = [
    'Full-Stack Dasturchiman',
    'Frontend Ishlab Chiquvchiman',
    'UI/UX Dizaynerman',
    'Web Tizimlar Arxitektoriman'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let typingSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 1800; // To'liq yozilgandan keyin kutish
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 400;
    }

    setTimeout(typeEffect, typingSpeed);
}

document.addEventListener('DOMContentLoaded', typeEffect);

// 3. Mobil menyuni ochish/yopish
const menuIcon = document.getElementById('menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
});

// 4. Scroll paytida bo'limlarni paydo qilish (Reveal) va menyuni faollashtirish
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');
const revealElements = document.querySelectorAll('.reveal');

function handleScroll() {
    const top = window.scrollY;

    // Aktiv menyu havolasini belgilash
    sections.forEach(sec => {
        const offset = sec.offsetTop - 150;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                const activeLink = document.querySelector(`.navbar a[href*="${id}"]`);
                if (activeLink) activeLink.classList.add('active');
            });
        }
    });

    // Elementlarni animatsiya bilan chiqarish
    revealElements.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 80) {
            el.classList.add('active');
        }
    });

    // Scroll bo'lganda mobil menyuni yopish
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
}

window.addEventListener('scroll', handleScroll);
window.addEventListener('load', handleScroll);

// 5. Aloqa formasi xabari
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formStatus.textContent = "Xabaringiz muvaffaqiyatli yuborildi! Tez orada javob beraman.";
    contactForm.reset();
    setTimeout(() => {
        formStatus.textContent = "";
    }, 5000);
});