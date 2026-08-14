// js/main.js
import { initFullPage3DBackground } from './webgl-bg.js';
import { initInteractiveCursor, initClickRipples } from './cursor-effects.js';
import { initConstellationParticles, initThreeJS3DOrb } from './particles.js';
import { init3DCardTilt, initMagneticButtons } from './interactions.js';
import { initNavbar, initMobileMenu, initScrollAnimations, initCounterStats, initCarousel, initFAQ, initSmoothScroll } from './ui.js';

document.addEventListener('ComponentsLoaded', () => {
    initFullPage3DBackground();
    initInteractiveCursor();
    initClickRipples();
    initConstellationParticles();
    initThreeJS3DOrb();
    init3DCardTilt();
    initMagneticButtons();
    initNavbar();
    initMobileMenu();
    initScrollAnimations();
    initCounterStats();
    initCarousel();
    initFAQ();
    initSmoothScroll();
});
