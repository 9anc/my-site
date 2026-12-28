const root = document.documentElement;
const targets = document.querySelectorAll('[data-reveal]:not([data-reveal-immediate])');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
});
root.classList.add('reveal-ready');
targets.forEach((el) => observer.observe(el));

document.addEventListener('mousemove', (e) => {
    document.querySelectorAll('.spotlight-layer').forEach((layer) => {
        layer.style.translate = e.clientX + 'px ' + e.clientY + 'px';
    });
});
document.querySelectorAll('a').forEach((a) => {
    a.addEventListener('mouseenter', () => document.body.classList.add('interactive-hover'));
    a.addEventListener('mouseleave', () => document.body.classList.remove('interactive-hover'));
});
