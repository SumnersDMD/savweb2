const calculator = document.querySelector('.time-calculator');
if (calculator) {
    const hours = calculator.querySelector('#admin-hours');
    const reduction = calculator.querySelector('#time-cut');
    const result = calculator.querySelector('output');
    const updateSavings = () => {
        const annual = hours.valueAsNumber * reduction.valueAsNumber * 52 / 100;
        const hoursLabel = hours.value + (hours.value === '1' ? ' hr' : ' hrs');
        const percentLabel = reduction.value + '%';
        calculator.querySelector('#hours-value').textContent = hoursLabel;
        calculator.querySelector('#cut-value').textContent = percentLabel;
        hours.setAttribute('aria-valuetext', hoursLabel);
        reduction.setAttribute('aria-valuetext', percentLabel);
        result.textContent = annual.toLocaleString('en-US') + ' hours saved per year';
    };
    calculator.addEventListener('input', updateSavings);
    updateSavings();
    calculator.hidden = false;
}

const menuToggle = document.querySelector('.menu-toggle');
const navbar = document.querySelector('.navbar');

if (menuToggle && navbar) {
    const closeMenu = () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
        navbar.classList.remove('menu-open');
    };

    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!isExpanded));
        menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu');
        navbar.classList.toggle('menu-open', !isExpanded);
    });

    navbar.querySelectorAll('.nav-links a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
    });
}

if (!document.querySelector('.contact-form')) {
    const contact = document.createElement('a');
    contact.className = 'floating-contact';
    contact.href = 'contact.html';
    contact.setAttribute('aria-label', 'Contact Sierra Business Collective');
    contact.innerHTML = '<svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M3 6l9 7 9-7"/></svg><span>Let’s talk</span>';
    document.body.append(contact);
}

if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const reveals = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('revealed');
            reveals.unobserve(entry.target);
        }
    });
    const targets = '.section-header, .hub-card, .testimonial-card, .cta-section .container, .text-content p, .image-wrapper';
    document.querySelectorAll(targets).forEach(element => reveals.observe(element));
}
