// js/particles.js
export function initConstellationParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let mouse = { x: null, y: null, maxDist: 170 };

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 16), 85);

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2.2 + 0.8,
            vx: (Math.random() - 0.5) * 0.6,
            vy: (Math.random() - 0.5) * 0.6,
            color: Math.random() > 0.5 ? '255, 107, 53' : '147, 51, 234'
        });
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color}, 0.7)`;
            ctx.fill();

            if (mouse.x !== null && mouse.y !== null) {
                const dx = mouse.x - p.x;
                const dy = mouse.y - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < mouse.maxDist) {
                    const alpha = (1 - dist / mouse.maxDist) * 0.45;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(255, 107, 53, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }

            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    const alpha = (1 - dist / 120) * 0.22;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(147, 51, 234, ${alpha})`;
                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(draw);
    }
    draw();
}

export function initThreeJS3DOrb() {
    const canvas = document.getElementById('three-orb-canvas');
    const container = document.getElementById('orb-container');
    if (!canvas || !container || typeof THREE === 'undefined') return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const sphereGeo = new THREE.IcosahedronGeometry(1.6, 3);
    const sphereMat = new THREE.MeshPhongMaterial({
        color: 0x9333ea,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
        shininess: 100
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphere);

    const coreGeo = new THREE.TorusKnotGeometry(0.7, 0.22, 100, 16);
    const coreMat = new THREE.MeshStandardMaterial({
        color: 0xff6b35,
        roughness: 0.2,
        metalness: 0.8,
        emissive: 0xaa2200,
        emissiveIntensity: 0.4
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    scene.add(core);

    const particleCount = 140;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        const radius = 2.1 + Math.random() * 0.4;

        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
        color: 0x06b6d4,
        size: 0.05,
        transparent: true,
        opacity: 0.85
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const orangeLight = new THREE.PointLight(0xff6b35, 2, 10);
    orangeLight.position.set(3, 3, 3);
    scene.add(orangeLight);

    const purpleLight = new THREE.PointLight(0x9333ea, 2, 10);
    purpleLight.position.set(-3, -3, 3);
    scene.add(purpleLight);

    let mouseX = 0, mouseY = 0;
    let targetX = 0, targetY = 0;

    const heroVisual = document.getElementById('hero-visual');
    if (heroVisual) {
        heroVisual.addEventListener('mousemove', (e) => {
            const rect = heroVisual.getBoundingClientRect();
            mouseX = (e.clientX - rect.left - rect.width / 2) * 0.003;
            mouseY = (e.clientY - rect.top - rect.height / 2) * 0.003;
        });

        heroVisual.addEventListener('mouseleave', () => {
            mouseX = 0; mouseY = 0;
        });
    }

    function animate() {
        requestAnimationFrame(animate);

        sphere.rotation.y += 0.004;
        sphere.rotation.x += 0.002;

        core.rotation.y -= 0.008;
        core.rotation.z += 0.005;

        particleSystem.rotation.y += 0.002;

        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;

        scene.rotation.y = targetX;
        scene.rotation.x = targetY;

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        const w = container.clientWidth || 400;
        const h = container.clientHeight || 400;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    });
}
