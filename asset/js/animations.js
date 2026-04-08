class AnimationManager {
    constructor() {
        this.observe();
    }

    observe() {
        const observer = this.createObserver();
        this.observeTargets(observer);
    }

    createObserver() {
        return new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add('fade-in-up');
                obs.unobserve(entry.target);
            });
        }, { threshold: 0.12 });
    }

    observeTargets(observer) {
        const selector = '.product, .content__section, .section__partner, .section-contact, .section__ctf-img img';
        document.querySelectorAll(selector).forEach((element) => {
            observer.observe(element);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new AnimationManager();
    document.body.classList.add('loaded');
});
