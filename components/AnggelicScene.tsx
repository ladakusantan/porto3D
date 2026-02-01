
import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

const AnggelicScene: React.FC<{ scrollProgress: number }> = ({ scrollProgress }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(scrollProgress);
  const pivotRef = useRef<THREE.Group | null>(null);
  const entryProgressRef = useRef(0);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Scene & Renderer Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    
    // OPTIMIZATION: Disable antialias when using EffectComposer to save significant GPU power
    const renderer = new THREE.WebGLRenderer({ 
      antialias: false, 
      alpha: true, 
      powerPreference: "high-performance",
      stencil: false,
      depth: true
    });
    
    // DPR Limiter: Max 2 for Retina, 1 for standard screens
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    containerRef.current.appendChild(renderer.domElement);

    camera.position.set(0, 0.5, 4.5); 
    camera.lookAt(0, 0, 0);

    // 2. Resource Manager
    const manager = new THREE.LoadingManager();
    manager.setURLModifier((url) => {
      if (url.startsWith('data:') || url.startsWith('blob:')) return url;
      const filename = url.replace(/^.*[\\\/]/, '');
      if (!filename || filename === '.' || filename === '..') return url;
      return './' + filename;
    });

    // 3. Optimized Cyber-Vortex Background (Reduced Particles)
    const createRunicTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64; canvas.height = 64; // Smaller texture
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = 'black'; ctx.fillRect(0, 0, 64, 64);
        ctx.font = 'bold 30px monospace'; ctx.fillStyle = '#00ffcc';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const glyphs = ['0', '1', '∑', 'Δ'];
        ctx.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], 32, 32);
      }
      return new THREE.CanvasTexture(canvas);
    };

    // OPTIMIZATION: Reduced from 600 to 180 for smoother scroll performance
    const PARTICLES_COUNT = 180;
    const runicGeo = new THREE.PlaneGeometry(0.18, 0.18);
    const runicMat = new THREE.MeshBasicMaterial({ 
      map: createRunicTexture(),
      transparent: true, 
      opacity: 0.08,
      side: THREE.DoubleSide, 
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const vortex = new THREE.InstancedMesh(runicGeo, runicMat, PARTICLES_COUNT);
    vortex.matrixAutoUpdate = false; // Optimization
    const dummy = new THREE.Object3D();
    const particleData = Array.from({ length: PARTICLES_COUNT }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: 3.5 + Math.random() * 5,
      y: (Math.random() - 0.5) * 10,
      speed: 0.0001 + Math.random() * 0.0002
    }));
    scene.add(vortex);

    // 4. Optimized Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0x00ffcc, 0x000000, 0.4);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0);
    dirLight.position.set(2, 5, 2);
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0x00ffcc, 0, 40);
    pointLight.position.set(4, 2, 4);
    scene.add(pointLight);

    // 5. Model Loading
    const loader = new GLTFLoader(manager);
    loader.setPath('./'); 
    
    const mainGroup = new THREE.Group(); 
    mainGroup.position.set(0, 0, 0); 
    mainGroup.scale.set(0.01, 0.01, 0.01); 
    scene.add(mainGroup);
    pivotRef.current = mainGroup;

    loader.load(
      'scene.gltf', 
      (gltf) => {
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        model.position.set(-center.x, -center.y, -center.z);

        // OPTIMIZATION: Traverse only once during load
        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const mat = mesh.material as THREE.MeshStandardMaterial;
            if (mat) {
              mat.roughness = 0.3;
              mat.metalness = 0.85;
              mat.envMapIntensity = 1.5;
            }
          }
        });

        mainGroup.add(model);
        setIsLoaded(true);
        vortex.updateMatrix(); // Manual update after setup
      },
      undefined,
      (error) => {
        console.error('3D Loading Error:', error);
        setLoadError(`AXIS_LOCK_FAILURE`);
      }
    );

    // 6. Post-Processing Optimization
    const composer = new EffectComposer(renderer);
    // Use slightly lower resolution for composer to ensure 60FPS on high-DPI screens
    composer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5)); 
    
    composer.addPass(new RenderPass(scene, camera));
    
    // Bloom Pass: Optimized resolution and strength
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.45, // Reduced strength
      0.3,  // radius
      0.85  // threshold
    );
    composer.addPass(bloomPass);

    // 7. Optimized Animation Loop
    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const s = scrollRef.current;
      const deltaTime = clock.getDelta();
      const time = clock.getElapsedTime();

      // Background Vortex Update
      particleData.forEach((p, i) => {
        p.angle += p.speed;
        dummy.position.set(
          Math.cos(p.angle) * p.radius,
          p.y,
          Math.sin(p.angle) * p.radius
        );
        dummy.rotation.set(0, -p.angle, 0);
        dummy.updateMatrix();
        vortex.setMatrixAt(i, dummy.matrix);
      });
      vortex.instanceMatrix.needsUpdate = true;

      if (isLoaded) {
        // Handle entry progression
        if (entryProgressRef.current < 1) {
          entryProgressRef.current += deltaTime * 0.45;
        }
        const easedEntryP = 1 - Math.pow(1 - entryProgressRef.current, 3);
        
        // Dynamic scaling logic
        const baseScale = 1.9;
        const shrinkTarget = 1 - (s * 0.35); 
        const targetScaleVal = baseScale * easedEntryP * shrinkTarget;
        
        const currentScale = mainGroup.scale.x;
        const nextScale = currentScale + (targetScaleVal - currentScale) * 0.12; // Smooth lerp
        mainGroup.scale.set(nextScale, nextScale, nextScale);
        
        mainGroup.position.y = Math.sin(time * 0.7) * 0.05;
        
        dirLight.intensity = easedEntryP * 2.1;
        pointLight.intensity = easedEntryP * 22;
        ambientLight.intensity = easedEntryP * 0.1 + 0.05;
      }

      if (pivotRef.current) {
        const idleRot = time * 0.05;
        const scrollRot = s * Math.PI * 4;
        pivotRef.current.rotation.y = idleRot + scrollRot;
        pivotRef.current.rotation.x = Math.sin(time * 0.4) * 0.04 + (s * 0.12);
      }

      camera.lookAt(0, 0, 0);
      composer.render();
    };

    animate();

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      composer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (containerRef.current && containerRef.current.contains(renderer.domElement)) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, [isLoaded]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <div ref={containerRef} className="w-full h-full" />
      
      {!isLoaded && !loadError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#010101] z-50">
          <div className="w-32 h-[1px] bg-white/5 mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-theme animate-[shimmer_2s_infinite]" />
          </div>
          <div className="flex flex-col items-center gap-3">
            <p className="tech-mono text-theme text-[9px] tracking-[1.5em] font-black uppercase opacity-60">
              OPTIMIZING_UPLINK
            </p>
            <p className="tech-mono text-white/10 text-[7px] tracking-[0.8em] uppercase">
              HIGH_FPS_PROTOCOL_ACTIVE
            </p>
          </div>
          <style>{`
            @keyframes shimmer {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(100%); }
            }
          `}</style>
        </div>
      )}

      {loadError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/98 z-[60] p-12 text-center">
          <div className="tech-mono text-red-500 font-black text-[10px] mb-4 tracking-[0.5em] border-b border-red-500/20 pb-2">
            [ ENGINE_OVERLOAD ]
          </div>
          <p className="tech-mono text-white/10 text-[8px] uppercase tracking-[1em]">
            SYSTEM_REBOOT_REQUIRED
          </p>
        </div>
      )}
    </div>
  );
};

export default AnggelicScene;
