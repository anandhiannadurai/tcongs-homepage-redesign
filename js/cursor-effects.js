// js/cursor-effects.js
export function initInteractiveCursor() {
    const cursorGlow = document.getElementById('cursor-glow');
    const cursorDot = document.getElementById('cursor-dot');
    const cursorRing = document.getElementById('cursor-ring');

    if (!cursorGlow || !cursorDot || !cursorRing) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let prevMouseX = mouseX;
    let prevMouseY = mouseY;

    let glowX = mouseX, glowY = mouseY;
    let dotX = mouseX, dotY = mouseY;
    let ringX = mouseX, ringY = mouseY;

    let vx = 0, vy = 0, speed = 0, angle = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        vx = mouseX - prevMouseX;
        vy = mouseY - prevMouseY;
        speed = Math.sqrt(vx * vx + vy * vy);
        angle = Math.atan2(vy, vx) * (180 / Math.PI);

        prevMouseX = mouseX;
        prevMouseY = mouseY;

        if (speed > 4 && Math.random() < 0.4) {
            createSparkTrail(e.clientX, e.clientY);
        }
    });

    function renderCursor() {
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;

        dotX += (mouseX - dotX) * 0.35;
        dotY += (mouseY - dotY) * 0.35;

        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;

        const stretchX = Math.min(1 + speed * 0.015, 1.8);
        const stretchY = Math.max(1 - speed * 0.01, 0.6);

        cursorGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
        cursorDot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;

        if (document.body.classList.contains('hovering-interactive')) {
            cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(1.6)`;
        } else {
            cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) rotate(${angle}deg) scale(${stretchX}, ${stretchY})`;
        }

        speed *= 0.85;

        requestAnimationFrame(renderCursor);
    }
    renderCursor();

    const interactiveElements = document.querySelectorAll('a, button, .service-card, .work-card, .stat-item, .timeline-node, .faq-question');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('hovering-interactive'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('hovering-interactive'));

        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const relX = e.clientX - rect.left;
            const relY = e.clientY - rect.top;
            el.style.backgroundImage = `radial-gradient(circle 180px at ${relX}px ${relY}px, rgba(255, 107, 53, 0.12), transparent 80%)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.backgroundImage = 'none';
        });
    });
}

export function initClickRipples() {
    window.addEventListener('click', (e) => {
        const ripple = document.createElement('div');
        ripple.className = 'click-ripple';
        ripple.style.left = `${e.clientX}px`;
        ripple.style.top = `${e.clientY}px`;
        document.body.appendChild(ripple);

        setTimeout(() => ripple.remove(), 750);
    });
}

export function createSparkTrail(x, y) {
    const spark = document.createElement('div');
    spark.style.position = 'fixed';
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.width = '3px';
    spark.style.height = '3px';
    spark.style.borderRadius = '50%';
    spark.style.background = Math.random() > 0.5 ? '#ff6b35' : '#ec4899';
    spark.style.pointerEvents = 'none';
    spark.style.zIndex = '9997';
    spark.style.opacity = '0.9';
    spark.style.transform = 'translate(-50%, -50%)';
    spark.style.transition = 'all 0.5s ease-out';
    document.body.appendChild(spark);

    setTimeout(() => {
        spark.style.transform = `translate(${ (Math.random() - 0.5) * 30 }px, ${ (Math.random() - 0.5) * 30 }px) scale(0)`;
        spark.style.opacity = '0';
    }, 10);

    setTimeout(() => spark.remove(), 550);
}
