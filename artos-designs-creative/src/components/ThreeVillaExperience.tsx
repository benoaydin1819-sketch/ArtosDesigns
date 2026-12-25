import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Box,
  Layers,
  Moon,
  RotateCcw,
  Sun,
  Sunset,
  Maximize2,
} from 'lucide-react';
import { IMAGES } from '../data/siteData';

type LightingMode = 'day' | 'dusk' | 'night';
type ViewMode = 'solid' | 'blueprint' | 'exploded';

interface Hotspot {
  id: string;
  label: string;
  detail: string;
  point: [number, number, number];
}

const HOTSPOTS: Hotspot[] = [
  {
    id: 'cantilever',
    label: 'Cantilevered Upper Suite',
    detail: 'Deep projecting concrete volume provides passive shading and dramatic architectural silhouette.',
    point: [2.2, 3.6, 1.4],
  },
  {
    id: 'glazing',
    label: 'Double-Height Glass Atrium',
    detail: 'Frameless glazing opens living spaces to courtyard reflections and soft twilight illumination.',
    point: [-1.1, 1.8, 2.25],
  },
  {
    id: 'pool',
    label: 'Reflecting Infinity Court',
    detail: 'A shallow dark water basin cools ambient breezes and mirrors the villa geometry at dusk.',
    point: [0.4, 0.2, 4.1],
  },
  {
    id: 'louver',
    label: 'Vertical Brise-Soleil Fins',
    detail: 'Architectural timber-bronze fins balance privacy, glare control, and vertical rhythm.',
    point: [-3.2, 3.2, 0.2],
  },
];

export const ThreeVillaExperience: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [lighting, setLighting] = useState<LightingMode>('dusk');
  const [viewMode, setViewMode] = useState<ViewMode>('solid');
  const [activeHotspot, setActiveHotspot] = useState<Hotspot>(HOTSPOTS[0]);
  const [webglFailed, setWebglFailed] = useState(false);

  const lightingRef = useRef<LightingMode>(lighting);
  const viewModeRef = useRef<ViewMode>(viewMode);
  const resetTriggerRef = useRef(0);

  useEffect(() => {
    lightingRef.current = lighting;
  }, [lighting]);

  useEffect(() => {
    viewModeRef.current = viewMode;
  }, [viewMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0c110e');
    scene.fog = new THREE.Fog('#0c110e', 18, 42);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(11.5, 7.2, 12.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2.04;
    controls.minDistance = 6.5;
    controls.maxDistance = 23;
    controls.target.set(0, 1.8, 0);
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.45;

    const pauseAuto = () => {
      controls.autoRotate = false;
    };
    controls.addEventListener('start', pauseAuto);

    // Lighting rig
    const hemiLight = new THREE.HemisphereLight('#b8c7b6', '#161b17', 0.9);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#ffe4c4', 2.1);
    sunLight.position.set(10, 13, 8);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 36;
    sunLight.shadow.camera.left = -10;
    sunLight.shadow.camera.right = 10;
    sunLight.shadow.camera.top = 10;
    sunLight.shadow.camera.bottom = -10;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight('#6b8f74', 0.9);
    rimLight.position.set(-10, 6, -8);
    scene.add(rimLight);

    const interiorLight1 = new THREE.PointLight('#ffca88', 18, 12, 1.6);
    interiorLight1.position.set(-1.2, 1.8, 0.6);
    scene.add(interiorLight1);

    const interiorLight2 = new THREE.PointLight('#ffc880', 14, 10, 1.6);
    interiorLight2.position.set(1.6, 3.7, 0.5);
    scene.add(interiorLight2);

    // Shared materials
    const concreteMat = new THREE.MeshStandardMaterial({
      color: '#4c514d',
      roughness: 0.78,
      metalness: 0.08,
    });
    const darkConcreteMat = new THREE.MeshStandardMaterial({
      color: '#252a27',
      roughness: 0.85,
      metalness: 0.1,
    });
    const stonePlinthMat = new THREE.MeshStandardMaterial({
      color: '#1b1f1d',
      roughness: 0.9,
      metalness: 0.05,
    });
    const woodMat = new THREE.MeshStandardMaterial({
      color: '#6e5238',
      roughness: 0.65,
      metalness: 0.05,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#c9e0d3',
      emissive: '#ffbe70',
      emissiveIntensity: 0.42,
      roughness: 0.12,
      metalness: 0.15,
      transmission: 0.4,
      transparent: true,
      opacity: 0.76,
    });
    const poolMat = new THREE.MeshStandardMaterial({
      color: '#11251f',
      roughness: 0.08,
      metalness: 0.75,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: '#141715',
      roughness: 0.35,
      metalness: 0.85,
    });
    const wireMat = new THREE.LineBasicMaterial({
      color: '#91A88F',
      transparent: true,
      opacity: 0.58,
    });

    const allMeshes: THREE.Mesh[] = [];
    const wireLines: THREE.LineSegments[] = [];

    const addBox = (
      parent: THREE.Object3D,
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material,
      cast = true
    ) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = cast;
      mesh.receiveShadow = true;
      parent.add(mesh);
      allMeshes.push(mesh);

      const edges = new THREE.EdgesGeometry(geo);
      const line = new THREE.LineSegments(edges, wireMat);
      mesh.add(line);
      line.visible = false;
      wireLines.push(line);
      return mesh;
    };

    // Ground & architectural grid
    const groundGeo = new THREE.PlaneGeometry(56, 56);
    const groundMat = new THREE.MeshStandardMaterial({ color: '#0d110f', roughness: 0.96, metalness: 0.02 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.02;
    ground.receiveShadow = true;
    scene.add(ground);

    const gridHelper = new THREE.GridHelper(32, 32, '#233D32', '#17211c');
    gridHelper.position.y = 0.0;
    scene.add(gridHelper);

    // Architectural Groups for Exploded View
    const baseGroup = new THREE.Group();
    const groundFloorGroup = new THREE.Group();
    const upperFloorGroup = new THREE.Group();
    const roofGroup = new THREE.Group();
    scene.add(baseGroup, groundFloorGroup, upperFloorGroup, roofGroup);

    // Site Plinth & Pool
    addBox(baseGroup, 10.6, 0.36, 9.2, 0, 0.18, 0.8, stonePlinthMat, false);
    addBox(baseGroup, 5.4, 0.06, 2.2, 0.3, 0.39, 4.05, poolMat, false);
    // Stepping stones across pond
    addBox(baseGroup, 0.9, 0.1, 0.9, -2.9, 0.4, 4.05, concreteMat, false);
    addBox(baseGroup, 0.9, 0.1, 0.9, -4.1, 0.4, 4.05, concreteMat, false);

    // Ground Floor Walls & Glass Atrium
    addBox(groundFloorGroup, 3.6, 2.6, 4.8, -2.4, 1.66, -0.4, darkConcreteMat);
    addBox(groundFloorGroup, 2.8, 2.6, 4.2, 2.8, 1.66, -0.7, concreteMat);
    // Recessed double-height glazed core
    addBox(groundFloorGroup, 4.2, 2.5, 3.6, -0.1, 1.61, 0.2, glassMat, false);
    // Warm timber entry door panel
    addBox(groundFloorGroup, 1.0, 2.25, 0.14, 1.65, 1.48, 1.5, woodMat);
    // Slender steel structural columns
    addBox(groundFloorGroup, 0.14, 2.6, 0.14, -3.9, 1.66, 2.2, steelMat);
    addBox(groundFloorGroup, 0.14, 2.6, 0.14, 3.9, 1.66, 2.2, steelMat);
    addBox(groundFloorGroup, 0.14, 2.6, 0.14, 0.0, 1.66, 2.2, steelMat);

    // Upper Cantilevered Volume
    addBox(upperFloorGroup, 9.8, 0.32, 6.2, 0.2, 3.12, 0.2, concreteMat);
    addBox(upperFloorGroup, 6.4, 2.15, 4.5, 1.6, 4.35, 0.65, concreteMat);
    // Upper recessed panoramic glazing
    addBox(upperFloorGroup, 5.2, 1.75, 0.14, 1.4, 4.25, 2.88, glassMat, false);
    // Cantilever timber soffit underside
    addBox(upperFloorGroup, 4.6, 0.08, 3.4, 2.2, 2.95, 1.8, woodMat, false);
    // Vertical louvers on left terrace
    for (let i = 0; i < 6; i++) {
      addBox(upperFloorGroup, 0.08, 2.05, 0.32, -3.65 + i * 0.34, 4.28, 1.1, woodMat);
    }
    // Minimal glass balcony railing
    addBox(upperFloorGroup, 2.9, 0.85, 0.06, -2.9, 3.7, 3.25, glassMat, false);

    // Floating Roof Canopy
    addBox(roofGroup, 10.2, 0.34, 6.6, 0.4, 5.56, 0.5, darkConcreteMat);
    addBox(roofGroup, 4.8, 0.18, 2.8, -0.6, 5.82, 0.2, concreteMat);
    // Rooftop skylight frame
    addBox(roofGroup, 2.2, 0.12, 1.4, 2.0, 5.78, 0.4, glassMat, false);

    // Minimalist sculptural architectural trees
    const treeMat = new THREE.MeshStandardMaterial({ color: '#233D32', roughness: 0.92 });
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#2b241d', roughness: 0.95 });
    const createTree = (x: number, z: number, scale: number) => {
      const g = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 1.6, 6), trunkMat);
      trunk.position.y = 0.8;
      trunk.castShadow = true;
      g.add(trunk);
      const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 0), treeMat);
      canopy.position.y = 2.0;
      canopy.scale.set(1.1, 0.85, 1.0);
      canopy.castShadow = true;
      g.add(canopy);
      g.position.set(x, 0, z);
      g.scale.setScalar(scale);
      scene.add(g);
    };
    createTree(-6.2, -1.8, 1.05);
    createTree(-5.6, 2.6, 0.78);
    createTree(6.4, -2.2, 1.15);
    createTree(5.8, 2.9, 0.72);

    // Interactive hotspot markers in 3D space
    const hotspotGroup = new THREE.Group();
    scene.add(hotspotGroup);
    HOTSPOTS.forEach((spot) => {
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 16, 16),
        new THREE.MeshBasicMaterial({ color: '#91A88F' })
      );
      sphere.position.set(spot.point[0], spot.point[1], spot.point[2]);
      hotspotGroup.add(sphere);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.22, 0.28, 24),
        new THREE.MeshBasicMaterial({ color: '#F5F3EE', side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
      );
      ring.position.set(spot.point[0], spot.point[1], spot.point[2]);
      hotspotGroup.add(ring);
    });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let lastReset = 0;
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      if (resetTriggerRef.current !== lastReset) {
        lastReset = resetTriggerRef.current;
        camera.position.set(11.5, 7.2, 12.2);
        controls.target.set(0, 1.8, 0);
        controls.autoRotate = true;
      }

      // Smooth Lighting transitions
      const lMode = lightingRef.current;
      const targetBg =
        lMode === 'day' ? '#c8d2cc' : lMode === 'dusk' ? '#101613' : '#050706';
      scene.background = (scene.background as THREE.Color).lerp(new THREE.Color(targetBg), 0.06);
      (scene.fog as THREE.Fog).color.copy(scene.background as THREE.Color);

      const targetSun = lMode === 'day' ? 2.8 : lMode === 'dusk' ? 1.85 : 0.32;
      const targetHemi = lMode === 'day' ? 1.4 : lMode === 'dusk' ? 0.75 : 0.28;
      const targetInt = lMode === 'day' ? 4 : lMode === 'dusk' ? 18 : 30;
      const targetGlassEmissive = lMode === 'day' ? 0.04 : lMode === 'dusk' ? 0.45 : 0.92;

      sunLight.intensity = THREE.MathUtils.lerp(sunLight.intensity, targetSun, 0.06);
      hemiLight.intensity = THREE.MathUtils.lerp(hemiLight.intensity, targetHemi, 0.06);
      interiorLight1.intensity = THREE.MathUtils.lerp(interiorLight1.intensity, targetInt, 0.06);
      interiorLight2.intensity = THREE.MathUtils.lerp(interiorLight2.intensity, targetInt * 0.85, 0.06);
      glassMat.emissiveIntensity = THREE.MathUtils.lerp(glassMat.emissiveIntensity, targetGlassEmissive, 0.06);
      sunLight.color.lerp(
        new THREE.Color(lMode === 'day' ? '#fff7eb' : lMode === 'dusk' ? '#ffb37b' : '#5f7e9c'),
        0.05
      );

      // View modes (Solid / Blueprint / Exploded)
      const vMode = viewModeRef.current;
      const isBlueprint = vMode === 'blueprint';
      allMeshes.forEach((mesh) => {
        mesh.visible = !isBlueprint;
      });
      wireLines.forEach((line) => {
        line.visible = isBlueprint;
      });

      const targetGroundY = vMode === 'exploded' ? 0.5 : 0;
      const targetUpperY = vMode === 'exploded' ? 1.9 : 0;
      const targetRoofY = vMode === 'exploded' ? 3.2 : 0;
      groundFloorGroup.position.y = THREE.MathUtils.lerp(groundFloorGroup.position.y, targetGroundY, 0.08);
      upperFloorGroup.position.y = THREE.MathUtils.lerp(upperFloorGroup.position.y, targetUpperY, 0.08);
      roofGroup.position.y = THREE.MathUtils.lerp(roofGroup.position.y, targetRoofY, 0.08);

      // Subtle pulse on hotspot rings
      hotspotGroup.children.forEach((child) => {
        if ((child as THREE.Mesh).geometry instanceof THREE.RingGeometry) {
          child.lookAt(camera.position);
        }
      });

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', pauseAuto);
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="interactive-3d"
      className="relative overflow-hidden border-t border-[#F5F3EE]/8 bg-[#080A09] py-24 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-25" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#91A88F]">
                04 — Interactive 3D Studio
              </span>
              <span className="h-[1px] w-12 bg-[#91A88F]/50" />
            </div>
            <h2 className="font-display text-3xl sm:text-5xl md:text-[3.5rem] font-medium uppercase leading-[1.03] tracking-[-0.02em] text-[#F5F3EE]">
              Imagine It. Design It.{' '}
              <span className="font-serif italic font-normal normal-case text-[#91A88F]">
                Build It.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm md:text-base font-light leading-relaxed text-[#A6AAA5]">
            Drag to orbit around this conceptual contemporary villa, zoom into details, switch
            between daylight and night illumination, or reveal the structural blueprint wireframe.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 3D Canvas Container */}
          <div className="relative lg:col-span-9 overflow-hidden border border-[#91A88F]/25 bg-[#0c110e] shadow-[0_30px_90px_rgba(0,0,0,0.7)]">
            {webglFailed ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={IMAGES.heroVilla}
                  alt="Architectural luxury villa fallback showcase"
                  className="h-full w-full object-cover animate-ken-burns"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#080A09]/90 via-transparent to-transparent p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5F3EE]">
                    Interactive architectural preview mode (WebGL unavailable on this device)
                  </p>
                </div>
              </div>
            ) : (
              <div
                ref={mountRef}
                data-cursor="ORBIT"
                className="aspect-[4/3] sm:aspect-[16/10] w-full cursor-grab active:cursor-grabbing"
              />
            )}

            {/* Top Floating View Controls */}
            <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div className="pointer-events-auto flex flex-wrap items-center gap-1 rounded-full glass-panel p-1">
                {([
                  { id: 'solid', label: 'Solid', icon: Box },
                  { id: 'blueprint', label: 'Blueprint', icon: Maximize2 },
                  { id: 'exploded', label: 'Exploded', icon: Layers },
                ] as const).map((mode) => {
                  const Icon = mode.icon;
                  const active = viewMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setViewMode(mode.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-all cursor-pointer ${
                        active
                          ? 'bg-[#91A88F] text-[#080A09] font-medium'
                          : 'text-[#F5F3EE]/80 hover:text-[#F5F3EE]'
                      }`}
                    >
                      <Icon className="h-3 w-3" />
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              <div className="pointer-events-auto flex items-center gap-1 rounded-full glass-panel p-1">
                {([
                  { id: 'day', label: 'Day', icon: Sun },
                  { id: 'dusk', label: 'Dusk', icon: Sunset },
                  { id: 'night', label: 'Night', icon: Moon },
                ] as const).map((mode) => {
                  const Icon = mode.icon;
                  const active = lighting === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setLighting(mode.id)}
                      aria-label={`${mode.label} lighting`}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-all cursor-pointer ${
                        active
                          ? 'bg-[#F5F3EE] text-[#080A09] font-medium'
                          : 'text-[#F5F3EE]/80 hover:text-[#F5F3EE]'
                      }`}
                    >
                      <Icon className="h-3 w-3" />
                      <span className="hidden sm:inline">{mode.label}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    resetTriggerRef.current += 1;
                  }}
                  title="Reset camera angle"
                  aria-label="Reset camera view"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#A6AAA5] hover:text-[#F5F3EE] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Bottom interaction hint */}
            <div className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-[#080A09]/70 px-3.5 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#A6AAA5] backdrop-blur-md">
              Drag to Rotate · Scroll to Zoom · Sample Concept Model
            </div>
          </div>

          {/* Right: Interactive Architectural Elements Inspector */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-4">
            <div className="border border-[#F5F3EE]/12 bg-[#151916] p-5 flex-1 flex flex-col">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#91A88F]">
                Architectural Elements
              </p>
              <div className="mt-4 space-y-2">
                {HOTSPOTS.map((spot) => {
                  const active = activeHotspot.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspot(spot)}
                      className={`w-full border px-3.5 py-3 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#91A88F] bg-[#233D32]/40'
                          : 'border-[#F5F3EE]/10 bg-[#080A09]/40 hover:border-[#91A88F]/45'
                      }`}
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F3EE]">
                        {spot.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-[#F5F3EE]/10 pt-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#91A88F]">
                  Selected Detail
                </p>
                <p className="mt-2 text-xs font-light leading-relaxed text-[#A6AAA5]">
                  {activeHotspot.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
