import * as THREE from 'three';

const canvas = document.querySelector('#hero-canvas');

if (canvas) {
    // Scene Setup
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Geometry: A large half-circle (Torus)
    // Radius: 3.5, Tube: 0.02, RadialSegments: 16, TubularSegments: 100, Arc: Math.PI (Half circle)
    const geometry = new THREE.TorusGeometry(3.5, 0.02, 16, 100, Math.PI);
    
    // Material: Neon Blue Glowing effect
    const material = new THREE.MeshBasicMaterial({ 
        color: 0x60a5fa, // Tailwind blue-400
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide
    });

    // Mesh
    const torus = new THREE.Mesh(geometry, material);
    
    // Initial Rotation to position it like an arc behind text
    torus.rotation.x = 0.2; // Slight tilt
    torus.rotation.z = Math.PI / 1; // Rotate to be an arch (frown) or smile. Let's do arch.
    torus.position.y = -0.5; // Move down slightly

    scene.add(torus);

    // Add a second, faint wireframe torus for depth
    const wireGeo = new THREE.TorusGeometry(3.5, 0.05, 8, 50, Math.PI);
    const wireMat = new THREE.MeshBasicMaterial({ 
        color: 0x3b82f6, 
        wireframe: true, 
        transparent: true, 
        opacity: 0.1 
    });
    const wireTorus = new THREE.Mesh(wireGeo, wireMat);
    wireTorus.rotation.x = 0.2;
    wireTorus.rotation.z = Math.PI;
    wireTorus.position.y = -0.5;
    scene.add(wireTorus);


    // Particles for extra "tech" feel
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 100;
    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.02,
        color: 0xffffff,
        transparent: true,
        opacity: 0.4
    });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);


    // Animation Loop
    const clock = new THREE.Clock();
    let mouseX = 0;
    let mouseY = 0;

    // Scroll Interaction
    let scrollY = 0;
    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
    });

    // Mouse Interaction
    window.addEventListener('mousemove', (event) => {
        mouseX = event.clientX / window.innerWidth - 0.5;
        mouseY = event.clientY / window.innerHeight - 0.5;
    });

    const tick = () => {
        const elapsedTime = clock.getElapsedTime();

        // Subtle idle animation
        torus.rotation.y = Math.sin(elapsedTime * 0.2) * 0.1;
        wireTorus.rotation.y = Math.sin(elapsedTime * 0.2) * 0.1;

        // Scroll Animation: Rotate the arc as user scrolls down
        // As we scroll, the arc rotates to form a full circle or just spins away
        const targetRotationX = 0.2 + (scrollY * 0.002);
        const targetRotationZ = Math.PI + (scrollY * 0.001);
        
        torus.rotation.x += (targetRotationX - torus.rotation.x) * 0.1;
        // torus.rotation.z = targetRotationZ; // Optional: rotate along Z

        // Mouse Parallax
        camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);

        // Particles float
        particlesMesh.rotation.y = elapsedTime * 0.05;

        renderer.render(scene, camera);
        window.requestAnimationFrame(tick);
    };

    tick();

    // Resize Handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });
}
