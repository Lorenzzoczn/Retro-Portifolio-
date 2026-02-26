// ===== RETRO GAMING PORTFOLIO - JAVASCRIPT ===== //

// ===== INTRO SCREEN =====
const introScreen = document.getElementById('intro-screen');
const mainPortfolio = document.getElementById('main-portfolio');
let introSkipped = false;

// Função para pular a intro
function skipIntro() {
    if (introSkipped) return;
    introSkipped = true;
    
    // Adiciona classe de fade out
    introScreen.classList.add('fade-out');
    
    // Remove intro e mostra portfolio após animação
    setTimeout(() => {
        introScreen.style.display = 'none';
        mainPortfolio.classList.remove('hidden');
        document.body.style.overflow = 'auto';
        
        // Inicializa AOS após mostrar portfolio
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
            easing: 'ease-out-cubic'
        });
        
        // Inicia typing animation
        setTimeout(type, 500);
    }, 1000);
}

// Event listeners para pular intro
document.addEventListener('keydown', () => {
    if (!introSkipped) {
        skipIntro();
    }
});

introScreen.addEventListener('click', () => {
    if (!introSkipped) {
        skipIntro();
    }
});

// Auto-skip após 8 segundos
setTimeout(() => {
    if (!introSkipped) {
        skipIntro();
    }
}, 8000);

// Previne scroll durante intro
document.body.style.overflow = 'hidden';

// ===== NAVIGATION =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 14, 39, 0.98)';
        navbar.style.boxShadow = '0 0 30px rgba(0, 255, 65, 0.5)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = '0 0 20px rgba(0, 255, 65, 0.3)';
    }
});

// ===== TYPING ANIMATION =====
const typingText = document.querySelector('.typing-text');
const texts = [
    'FULL STACK DEVELOPER',
    'JAVA SPECIALIST',
    'REACT DEVELOPER',
    'NODE.JS ENGINEER',
    'AGROTECH ENTHUSIAST',
    'BACKEND ARCHITECT',
    'SECURITY FOCUSED'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(type, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(type, 500);
    } else {
        setTimeout(type, isDeleting ? 50 : 100);
    }
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== FORM HANDLING =====
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Criar link mailto
        const mailtoLink = `mailto:Lorenzzo321@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Nome: ${name}\nEmail: ${email}\n\nMensagem:\n${message}`)}`;
        
        window.location.href = mailtoLink;
        
        // Feedback visual
        alert('✓ MENSAGEM PREPARADA! Seu cliente de email será aberto.');
        contactForm.reset();
    });
}

// ===== ACTIVE SECTION HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active');
        } else {
            navLink?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ===== EASTER EGG: KONAMI CODE =====
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    alert('🎮 KONAMI CODE ACTIVATED! 🎮\n\n+30 LIVES\n+INFINITE AMMO\n+GOD MODE\n\nJust kidding! But you found the easter egg! 😄');
}

// ===== CONSOLE MESSAGE =====
console.log('%c🎮 RETRO GAMING PORTFOLIO 🎮', 'color: #00ff41; font-size: 24px; font-weight: bold; text-shadow: 0 0 10px #00ff41;');
console.log('%cPORTFÓLIO BY LORENZZO PAULA', 'color: #ff006e; font-size: 16px; font-weight: bold;');
console.log('%cTry the Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A', 'color: #ffbe0b; font-size: 14px;');
console.log('%cInteressado em trabalhar juntos? Entre em contato!', 'color: #00b4d8; font-size: 14px;');
