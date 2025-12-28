// ============================================
// CONFIGURACIÓN INICIAL DE LA ESCENA 3D
// ============================================

// Variables globales para la escena, cámara y renderizador
let scene, camera, renderer;

// Objetos 3D que compondrán nuestra escultura
let cube, sphere, torus;

// Grupo para manejar la rotación de toda la composición
let compositionGroup;

// ============================================
// FUNCIÓN DE INICIALIZACIÓN
// ============================================
function init() {
    // 1. CREAR LA ESCENA (el universo donde existirán todos los objetos)
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    
    // 2. CONFIGURAR LA CÁMARA CON PERSPECTIVA
    // PerspectiveCamera(fov, aspect, near, far)
    // - FOV: 60 grados (campo de visión personalizado, no el default de 75)
    // - Aspect: relación de aspecto basada en la ventana
    // - Near: 0.1 (objetos más cercanos renderizados)
    // - Far: 1000 (objetos más lejanos renderizados)
    camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    
    // Posicionar la cámara en el espacio 3D
    // IMPORTANTE: No dejar en (0,0,0) o no veremos nada
    camera.position.set(5, 4, 8);
    camera.lookAt(0, 0, 0);
    
    // 3. CREAR EL RENDERIZADOR (motor que dibuja la escena)
    renderer = new THREE.WebGLRenderer({ 
        antialias: true,  // Suavizado de bordes para mejor calidad
        alpha: true       // Transparencia del canvas
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;  // Habilitar sombras
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    // Agregar el canvas al DOM
    document.getElementById('canvas-container').appendChild(renderer.domElement);
    
    // 4. CREAR ILUMINACIÓN MIXTA
    setupLighting();
    
    // 5. CREAR LA COMPOSICIÓN DE OBJETOS 3D
    createComposition();
    
    // 6. MANEJAR REDIMENSIONAMIENTO DE VENTANA
    window.addEventListener('resize', onWindowResize, false);
}

// ============================================
// CONFIGURACIÓN DE ILUMINACIÓN
// ============================================
function setupLighting() {
    // LUZ AMBIENTAL: Iluminación suave general para que nada quede en oscuridad absoluta
    // Color blanco suave con intensidad 0.4
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);
    
    // LUZ DIRECCIONAL: Simula luz del sol desde un ángulo específico
    // Crea sombras definidas y resalta el volumen de los objetos
    const directionalLight = new THREE.DirectionalLight(0x4fc3f7, 0.8);
    directionalLight.position.set(5, 8, 3);
    directionalLight.castShadow = true;
    
    // Configuración de sombras para la luz direccional
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 50;
    
    scene.add(directionalLight);
    
    // LUZ PUNTUAL: Luz que emana desde un punto específico en todas direcciones
    // Agrega brillos y reflejos dinámicos - color cálido
    const pointLight = new THREE.PointLight(0xff9800, 1, 100);
    pointLight.position.set(-4, 3, 4);
    scene.add(pointLight);
    
    // Segunda luz puntual para crear contraste
    const pointLight2 = new THREE.PointLight(0x81c784, 0.6, 100);
    pointLight2.position.set(4, -2, -3);
    scene.add(pointLight2);
}

// ============================================
// CREACIÓN DE LA COMPOSICIÓN 3D
// ============================================
function createComposition() {
    // Crear un grupo para contener todos los objetos
    // Esto permite rotar toda la composición como una unidad
    compositionGroup = new THREE.Group();
    
    // MATERIAL COMPARTIDO: MeshStandardMaterial
    // Este material reacciona a la luz de manera realista
    // Prohibido usar MeshBasicMaterial ya que no reacciona a la luz
    
    // ===== CUBO =====
    const cubeGeometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
    const cubeMaterial = new THREE.MeshStandardMaterial({
        color: 0x4fc3f7,      // Azul cyan
        metalness: 0.3,        // Nivel de metalicidad
        roughness: 0.4,        // Rugosidad de la superficie
        emissive: 0x1a237e,   // Emisión de luz propia (azul oscuro)
        emissiveIntensity: 0.2
    });
    cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
    cube.position.set(0, 0, 0);  // Centro de la composición
    cube.castShadow = true;
    cube.receiveShadow = true;
    compositionGroup.add(cube);
    
    // ===== ESFERA =====
    const sphereGeometry = new THREE.SphereGeometry(0.8, 32, 32);
    const sphereMaterial = new THREE.MeshStandardMaterial({
        color: 0xff9800,       // Naranja
        metalness: 0.6,
        roughness: 0.2,        // Más suave que el cubo
        emissive: 0xf57c00,
        emissiveIntensity: 0.15
    });
    sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.position.set(2.5, 1.2, 0);  // Arriba a la derecha
    sphere.castShadow = true;
    sphere.receiveShadow = true;
    compositionGroup.add(sphere);
    
    // ===== TORO (Donut) =====
    const torusGeometry = new THREE.TorusGeometry(1, 0.4, 16, 100);
    const torusMaterial = new THREE.MeshStandardMaterial({
        color: 0x81c784,       // Verde
        metalness: 0.5,
        roughness: 0.3,
        emissive: 0x2e7d32,
        emissiveIntensity: 0.1
    });
    torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.position.set(-2, -0.8, 0.5);  // Abajo a la izquierda
    torus.rotation.x = Math.PI / 4;     // Rotación inicial
    torus.castShadow = true;
    torus.receiveShadow = true;
    compositionGroup.add(torus);
    
    // Agregar el grupo completo a la escena
    scene.add(compositionGroup);
}

// ============================================
// FUNCIÓN DE ANIMACIÓN (CICLO INFINITO)
// ============================================
function animate() {
    // requestAnimationFrame crea un ciclo de animación suave
    // sincronizado con la tasa de refresco del monitor (60 FPS típicamente)
    requestAnimationFrame(animate);
    
    // ROTACIÓN DE OBJETOS INDIVIDUALES
    // Cada objeto rota a velocidad diferente y en ejes distintos
    // Esto crea un efecto dinámico y orgánico
    
    // Cubo: rotación rápida en X e Y
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;
    
    // Esfera: rotación lenta en Y y Z
    sphere.rotation.y += 0.008;
    sphere.rotation.z += 0.005;
    
    // Toro: rotación media en X y rápida en Y
    torus.rotation.x += 0.012;
    torus.rotation.y += 0.015;
    
    // ROTACIÓN DEL GRUPO COMPLETO
    // Toda la composición rota lentamente alrededor del eje Y
    // Esto da la sensación de observar una escultura desde todos los ángulos
    compositionGroup.rotation.y += 0.003;
    
    // Ligera oscilación en el eje X para efecto adicional
    compositionGroup.rotation.x = Math.sin(Date.now() * 0.0005) * 0.1;
    
    // RENDERIZAR LA ESCENA
    // Esto dibuja todo en el canvas usando la cámara actual
    renderer.render(scene, camera);
}

// ============================================
// MANEJO DE REDIMENSIONAMIENTO
// ============================================
function onWindowResize() {
    // Actualizar la relación de aspecto de la cámara
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    
    // Actualizar el tamaño del renderizador
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// ============================================
// INICIAR LA APLICACIÓN
// ============================================
init();
animate();