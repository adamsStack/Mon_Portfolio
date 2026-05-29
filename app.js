const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.querySelector('.back-to-top');
const form = document.getElementById('portfolio-contact-form');
const feedback = document.getElementById('form-feedback');
const currentYear = document.getElementById('current-year');
const sections = document.querySelectorAll('section');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        const sectionId = entry.target.getAttribute('id');
        if (!sectionId) return;

        navLinks.forEach((link) => {
            link.classList.toggle(link.getAttribute('href') === `#${sectionId}`, entry.isIntersecting);
        });
    });
}, {
    threshold: 0.25,
});

sections.forEach((section) => revealObserver.observe(section));

navToggle?.addEventListener('click', () => {
    navMenu?.classList.toggle('active');
});

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        navMenu?.classList.remove('active');
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 450) {
        backToTop?.classList.add('show');
    } else {
        backToTop?.classList.remove('show');
    }
});

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

form?.addEventListener('submit', (event) => {
    event.preventDefault();

    const firstname = form.firstname.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!firstname || !subject || !message) {
        feedback.textContent = 'Merci de compléter tous les champs avant l\'envoi.';
        feedback.className = 'form-feedback error';
        return;
    }

    feedback.textContent = 'Message envoyé avec succès ! Je vous recontacte rapidement.';
    feedback.className = 'form-feedback success';
    form.reset();

    setTimeout(() => {
        feedback.className = 'form-feedback hidden';
    }, 6000);
});
