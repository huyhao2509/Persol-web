class AnimationManager {
    constructor() {
        const observer = this.createObserver();
        document.querySelectorAll('.product, .reveal-on-scroll').forEach((element) => {
            element.classList.add('reveal');
            observer.observe(element);
        });
    }

    createObserver() {
        return new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            });
        }, { threshold: 0.05 });
    }
}

// Đưa vị trí con trỏ vào --x, --y để CSS di chuyển tròng kính.
function trackPointer(element) {
    element.addEventListener('pointermove', (event) => {
        const box = element.getBoundingClientRect();
        element.style.setProperty('--x', `${event.clientX - box.left}px`);
        element.style.setProperty('--y', `${event.clientY - box.top}px`);
        element.classList.add('is-tracking');
    });
    ['pointerleave', 'pointercancel'].forEach((type) => {
        element.addEventListener(type, () => {
            element.classList.remove('is-tracking');
            element.style.removeProperty('--x');
            element.style.removeProperty('--y');
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    new AnimationManager();
    document.querySelectorAll('[data-track-pointer]').forEach(trackPointer);
});
