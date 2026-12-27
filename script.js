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

// Partner homepages can share their Open Graph tags by allowing cross-origin reads.
document.querySelectorAll('.client-logo-row [data-site-preview]').forEach(link => {
    const card = document.createElement('span');
    const title = document.createElement('strong');
    const domain = document.createElement('small');
    card.className = 'client-preview';
    card.id = 'preview-' + link.hostname;
    title.textContent = link.querySelector('img').alt;
    domain.textContent = link.hostname;
    card.append(title, domain);
    link.append(card);
    link.setAttribute('aria-describedby', card.id);

    async function loadPreview() {
        link.removeEventListener('mouseenter', loadPreview);
        link.removeEventListener('focus', loadPreview);
        try {
            const response = await fetch(link.href, { credentials: 'omit', referrerPolicy: 'no-referrer' });
            if (!response.ok) return;
            const page = document.createElement('template');
            page.innerHTML = await response.text();
            const tag = name => page.content.querySelector('meta[property="og:' + name + '"]')?.content.trim();
            title.textContent = tag('title') || page.content.querySelector('title')?.textContent.trim() || title.textContent;
            const description = tag('description') || page.content.querySelector('meta[name="description"]')?.content.trim();
            if (description) domain.before(description);
            const logo = link.querySelector('img').cloneNode();
            logo.alt = '';
            logo.removeAttribute('loading');
            card.prepend(logo);
            if (tag('image')) {
                const url = new URL(tag('image'), response.url);
                if (url.protocol !== 'https:') return;
                const image = new Image();
                image.alt = '';
                image.referrerPolicy = 'no-referrer';
                image.onload = () => logo.replaceWith(image);
                image.src = url.href;
            }
        } catch {
            // Keep the local name and domain when the partner site is unavailable.
        }
    }
    link.addEventListener('mouseenter', loadPreview);
    link.addEventListener('focus', loadPreview);
});
