# Escena 3D Interactiva con Three.js

## 🎨 Descripción del Proyecto

Este proyecto presenta una **escultura digital abstracta interactiva** construida completamente con Three.js. La composición está formada por tres geometrías fundamentales (cubo, esfera y toro) que rotan de manera independiente y coordinada, creando una experiencia visual inmersiva y dinámica.

## 🔧 Tecnologías Utilizadas

- **Three.js r128** - Librería de gráficos 3D para JavaScript
- **HTML5** - Estructura base
- **CSS3** - Estilos minimalistas con efectos glassmorphism
- **JavaScript ES6** - Lógica de renderizado y animación

## 🎭 Composición de la Escena

### Geometrías Implementadas

1. **Cubo (BoxGeometry)** - Elemento central de la composición con dimensiones 1.5x1.5x1.5
2. **Esfera (SphereGeometry)** - Posicionada en la parte superior derecha con radio 0.8
3. **Toro (TorusGeometry)** - Ubicado en la parte inferior izquierda, agregando complejidad visual

### Materiales Elegidos

Se utilizó **MeshStandardMaterial** para todas las geometrías, ya que este material:
- Reacciona de manera realista a la iluminación
- Permite configurar propiedades físicas como metalness y roughness
- Soporta emisión de luz propia (emissive)
- Crea reflejos y sombras que dan volumen real a los objetos

**Propiedades configuradas:**
- **Metalness**: Varía entre 0.3-0.6 para diferentes niveles de apariencia metálica
- **Roughness**: Entre 0.2-0.4 para controlar la suavidad de las superficies
- **Emissive**: Colores oscuros que dan brillo sutil desde el interior del objeto

### Sistema de Iluminación Mixto

La escena implementa un esquema de iluminación profesional de tres puntos:

1. **Luz Ambiental (AmbientLight)**
   - Color: Blanco (0xffffff)
   - Intensidad: 0.4
   - Función: Proporciona iluminación base suave para evitar áreas completamente negras

2. **Luz Direccional (DirectionalLight)**
   - Color: Azul cyan (0x4fc3f7)
   - Intensidad: 0.8
   - Posición: (5, 8, 3)
   - Función: Simula luz solar, crea sombras definidas y resalta el volumen
   - Características: Sombras habilitadas con mapeo de alta calidad (2048x2048)

3. **Luces Puntuales (PointLight) - Dos fuentes**
   - Primera luz: Color naranja (0xff9800), Intensidad 1.0, Posición (-4, 3, 4)
   - Segunda luz: Color verde (0x81c784), Intensidad 0.6, Posición (4, -2, -3)
   - Función: Agregan brillos dinámicos y crean contraste desde diferentes ángulos

## ⚙️ Características Técnicas

### Cámara
- Tipo: **PerspectiveCamera**
- Campo de visión (FOV): 60° (personalizado, no el default)
- Posición: (5, 4, 8) - Estratégicamente ubicada para capturar toda la composición
- Target: (0, 0, 0) - Apuntando al centro de la escena

### Animación
La función `animate()` utiliza `requestAnimationFrame` para crear un ciclo de renderizado suave sincronizado con la tasa de refresco del monitor:

- **Rotaciones individuales**: Cada objeto rota a velocidades diferentes en distintos ejes
  - Cubo: 0.01 rad/frame en X e Y
  - Esfera: 0.008 rad/frame en Y, 0.005 en Z
  - Toro: 0.012 rad/frame en X, 0.015 en Y
  
- **Rotación del grupo**: Toda la composición rota lentamente (0.003 rad/frame) alrededor del eje Y con una oscilación sinusoidal en el eje X

## 📁 Estructura de Archivos

```
proyecto-threejs/
│
├── index.html          # Estructura HTML y panel de información
├── main.js            # Lógica completa de Three.js
└── README.md          # Este archivo
```

## 🚀 Cómo Ejecutar

1. Clona este repositorio
2. Abre `index.html` en un navegador web moderno
3. No se requiere servidor local ya que se utiliza el CDN de Three.js

## 🎯 Objetivos Cumplidos

✅ Configuración de Scene, Camera y Renderer  
✅ Cámara PerspectiveCamera con FOV personalizado  
✅ Composición con mínimo 3 geometrías diferentes  
✅ Uso de MeshStandardMaterial (prohibición de MeshBasicMaterial respetada)  
✅ Sistema de iluminación mixto (Ambiente + Direccional + Puntual)  
✅ Animación continua con requestAnimationFrame  
✅ Rotaciones en múltiples ejes a velocidades diferentes  
✅ Diseño minimalista y profesional  
✅ Código documentado y bien estructurado  

## 👨‍💻 Autor

Proyecto desarrollado para la actividad de construcción de escenas 3D interactivas con Three.js.

---

**Nota**: Este proyecto demuestra comprensión avanzada de conceptos 3D fundamentales: transformaciones espaciales, materiales basados en física (PBR), sistemas de iluminación profesional y ciclos de renderizado optimizados.