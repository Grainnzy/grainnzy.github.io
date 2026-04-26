import './styles.css';
import { createAppMarkup } from './app.js';

document.querySelector('#app').innerHTML = createAppMarkup();

const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
const revealElements = document.querySelectorAll('.reveal');
const menuImageTriggers = document.querySelectorAll('.menu-image-trigger');
const lightbox = document.querySelector('.image-lightbox');
const lightboxImage = document.querySelector('.image-lightbox-image');
const lightboxTitle = document.querySelector('.image-lightbox-title');
const lightboxClose = document.querySelector('.image-lightbox-close');
const lightboxBackdrop = document.querySelector('.image-lightbox-backdrop');

let activeImageTrigger = null;

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.18,
        rootMargin: '0px 0px -40px 0px'
    }
);

document.querySelectorAll('.menu-image img').forEach((image) => {
    image.addEventListener('error', () => {
        image.parentElement.classList.add('is-fallback');
        image.remove();
    });
});

const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');

    if (activeImageTrigger) {
        activeImageTrigger.focus();
    }

    activeImageTrigger = null;
};

const openLightbox = (trigger) => {
    const previewImage = trigger.querySelector('img');

    if (!previewImage) {
        return;
    }

    lightboxImage.src = trigger.dataset.image;
    lightboxImage.alt = trigger.dataset.title;
    lightboxTitle.textContent = trigger.dataset.title;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    activeImageTrigger = trigger;
    lightboxClose.focus();
};

menuImageTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
        openLightbox(trigger);
    });
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxBackdrop.addEventListener('click', closeLightbox);

const closeNav = () => {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
};

navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 820) {
        closeNav();
    }
});

window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        if (lightbox.classList.contains('is-open')) {
            closeLightbox();
            return;
        }

        closeNav();
    }
});

revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 70, 360)}ms`;
    observer.observe(element);
});