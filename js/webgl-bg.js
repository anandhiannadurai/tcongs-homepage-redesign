// js/webgl-bg.js
export function initFullPage3DBackground() {
    const canvas = document.getElementById('bg-3d-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 25;

    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 1. Floating 3D Geometric Objects (Wireframes & Glass)
    const geometries = [
        new THREE.TorusGeometry(1.8, 0.5, 16, 100),
        new THREE.IcosahedronGeometry(2, 1),
        new THREE.OctahedronGeometry(1.6, 0),
        new THREE.TorusKnotGeometry(1.4, 0.3, 100, 16)
    ];

    const materials = [
        new THREE.MeshStandardMaterial({ color: 0xff6b35, wireframe: true, transparent: true, opacity: 0.35 }),
        new THREE.MeshStandardMaterial({ color: 0x9333ea, wireframe: true, transparent: true, opacity: 0.35 }),
        new THREE.MeshStandardMaterial({ color: 0x06b6d4, wireframe: true, transparent: true, opacity: 0.35 }),
        new THREE.MeshStandardMaterial({ color: 0xec4899, wireframe: true, transparent: true, opacity: 0.35 })
    ];

    const floatingObjects = [];
    const objectCount = 18;

    for (let i = 0; i < objectCount; i++) {
        const geo = geometries[i % geometries.length];
        const mat = materials[i % materials.length];
        const mesh = new THREE.Mesh(geo, mat);

        mesh.position.x = (Math.random() - 0.5) * 55;
        mesh.position.y = (Math.random() - 0.5) * 45;
        mesh.position.z = (Math.random() - 0.5) * 35 - 10;

        mesh.rotation.x = Math.random() * Math.PI;
        mesh.rotation.y = Math.random() * Math.PI;

        const scale = 0.5 + Math.random() * 0.8;
        mesh.scale.set(scale, scale, scale);

        mesh.userData = {
            rotSpeedX: (Math.random() - 0.5) * 0.015,
            rotSpeedY: (Math.random() - 0.5) * 0.015,
            floatSpeed: 0.005 + Math.random() * 0.01,
            initialY: mesh.position.y
        };

        scene.add(mesh);
        floatingObjects.push(mesh);
    }

    // 2. Continuous 3D Flowing Wave Particle Grid
    const rows = 45;
    const cols = 70;
    const count = rows * cols;
    const waveGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    let idx = 0;
    for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
            positions[idx * 3] = (x - cols / 2) * 1.2;
            positions[idx * 3 + 1] = (y - rows / 2) * 1.2 - 12;
            positions[idx * 3 + 2] = -15;

            // Gradient color interpolation
            colors[idx * 3] = 0.6 + (x / cols) * 0.4;     // R
            colors[idx * 3 + 1] = 0.2 + (y / rows) * 0.5; // G
            colors[idx * 3 + 2] = 0.9;                    // B

            idx++;
        }
    }

    waveGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    waveGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const waveMat = new THREE.PointsMaterial({
        size: 0.12,
        vertexColors: true,
        transparent: true,
        opacity: 0.75
    });

    const waveMesh = new THREE.Points(waveGeo, waveMat);
    waveMesh.rotation.x = Math.PI / 4;
    scene.add(waveMesh);

    // 3. Dynamic Orbiting Lights
    const orangeLight = new THREE.PointLight(0xff6b35, 3, 40);
    const purpleLight = new THREE.PointLight(0x9333ea, 3, 40);
    const cyanLight = new THREE.PointLight(0x06b6d4, 3, 40);

    scene.add(orangeLight);
    scene.add(purpleLight);
    scene.add(cyanLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    // Mouse Normalized Tracker
    let mouseNormX = 0;
    let mouseNormY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseNormX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseNormY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    // Animation Loop
    let time = 0;
    function animate() {
        requestAnimationFrame(animate);
        time += 0.015;

        // Animate Floating Objects
        floatingObjects.forEach((obj, i) => {
            obj.rotation.x += obj.userData.rotSpeedX;
            obj.rotation.y += obj.userData.rotSpeedY;

            obj.position.y = obj.userData.initialY + Math.sin(time + i) * 2;
        });

        // Animate 3D Flowing Particle Wave
        const posArr = waveMesh.geometry.attributes.position.array;
        let pIdx = 0;
        for (let x = 0; x < cols; x++) {
            for (let y = 0; y < rows; y++) {
                const zVal = Math.sin(time * 2 + x * 0.3 + y * 0.3) * 2.5 + Math.cos(time + x * 0.2) * 1.5;
                posArr[pIdx * 3 + 2] = zVal - 10;
                pIdx++;
            }
        }
        waveMesh.geometry.attributes.position.needsUpdate = true;

        // Orbiting Lights
        orangeLight.position.x = Math.sin(time * 0.8) * 20;
        orangeLight.position.y = Math.cos(time * 0.6) * 15;
        orangeLight.position.z = Math.sin(time * 0.4) * 10;

        purpleLight.position.x = Math.cos(time * 0.7) * 20;
        purpleLight.position.y = Math.sin(time * 0.9) * 15;
        purpleLight.position.z = Math.cos(time * 0.5) * 10;

        cyanLight.position.x = Math.sin(time * 0.5) * 25;
        cyanLight.position.y = Math.cos(time * 0.8) * 12;

        // Mouse Parallax Reaction
        camera.position.x += (mouseNormX * 6 - camera.position.x) * 0.04;
        camera.position.y += (mouseNormY * 6 - camera.position.y) * 0.04;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        width = window.innerWidth;
        height = window.innerHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    });
}
