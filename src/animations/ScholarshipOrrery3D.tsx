import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ArrowDown,
  ArrowUpRight,
  Compass,
  Eye,
  EyeOff,
  Pause,
  Play,
  RotateCcw,
  Search,
  ZoomIn,
  ZoomOut,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandMark } from '../components/BrandMark';
import { TypewriterText } from './TypewriterText';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import type { WorkspaceTabId } from '../data/workspaceDemo';

const HERO_TYPEWRITER_PHRASES = [
  'Explore China’s top universities & CSC tracks.',
  'Verify eligibility before you spend months applying.',
  'Find faculty labs & draft human-approved outreach.',
  'Organize every document and deadline in one place.',
] as const;

export interface OrbitalNodeData {
  id: string;
  name: string;
  shortLabel: string;
  category: 'University' | 'Scholarship Track';
  cityOrRoute: string;
  code: string;
  orbitRadius: number;
  orbitSpeed: number;
  initialAngle: number;
  tiltX: number;
  size: number;
  color: string;
  accentHex: string;
  summary: string;
  highlights: string[];
  workspaceTab: WorkspaceTabId;
}

export const ORBITAL_NODES: OrbitalNodeData[] = [
  {
    id: 'tsinghua',
    name: 'Tsinghua University',
    shortLabel: 'TSINGHUA UNIVERSITY',
    category: 'University',
    cityOrRoute: 'Beijing · 39.9°N 116.4°E',
    code: 'Agency 10003',
    orbitRadius: 2.35,
    orbitSpeed: 0.24,
    initialAngle: 0.4,
    tiltX: 0.06,
    size: 0.22,
    color: '#F5C451',
    accentHex: '#F5C451',
    summary:
      'Top Beijing research hub supporting CSC Type A and Type B engineering, computing, and policy degrees.',
    highlights: ['Computer Science', 'Mechanical Engineering', 'Public Policy'],
    workspaceTab: 'universities',
  },
  {
    id: 'peking',
    name: 'Peking University',
    shortLabel: 'PEKING UNIVERSITY',
    category: 'University',
    cityOrRoute: 'Beijing · 39.9°N 116.3°E',
    code: 'Agency 10001',
    orbitRadius: 3.25,
    orbitSpeed: 0.19,
    initialAngle: 2.2,
    tiltX: -0.05,
    size: 0.2,
    color: '#38BDF8',
    accentHex: '#38BDF8',
    summary:
      'Comprehensive Beijing campus offering English-taught Master’s and PhD tracks in sciences and global studies.',
    highlights: ['International Studies', 'Data Science', 'Economics'],
    workspaceTab: 'universities',
  },
  {
    id: 'zhejiang',
    name: 'Zhejiang University',
    shortLabel: 'ZHEJIANG UNIVERSITY',
    category: 'University',
    cityOrRoute: 'Hangzhou · 30.3°N 120.2°E',
    code: 'Agency 10335',
    orbitRadius: 4.2,
    orbitSpeed: 0.155,
    initialAngle: 4.1,
    tiltX: 0.08,
    size: 0.23,
    color: '#34D399',
    accentHex: '#34D399',
    summary:
      'Hangzhou innovation leader with strong AI and biomedical labs on CSC Type B postgraduate tracks.',
    highlights: ['Artificial Intelligence', 'Biomedical Sciences', 'Civil Engineering'],
    workspaceTab: 'universities',
  },
  {
    id: 'sjtu',
    name: 'Shanghai Jiao Tong University',
    shortLabel: 'SHANGHAI JIAO TONG',
    category: 'University',
    cityOrRoute: 'Shanghai · 31.2°N 121.5°E',
    code: 'Agency 10248',
    orbitRadius: 5.2,
    orbitSpeed: 0.125,
    initialAngle: 1.15,
    tiltX: -0.07,
    size: 0.21,
    color: '#60A5FA',
    accentHex: '#60A5FA',
    summary:
      'Shanghai engineering powerhouse supporting dual-portal CSC Type A and Type B graduate admissions.',
    highlights: ['Electrical & Computer Eng.', 'Marine Architecture', 'Materials Science'],
    workspaceTab: 'universities',
  },
  {
    id: 'fudan',
    name: 'Fudan University',
    shortLabel: 'FUDAN UNIVERSITY',
    category: 'University',
    cityOrRoute: 'Shanghai · 31.3°N 121.5°E',
    code: 'Agency 10246',
    orbitRadius: 6.15,
    orbitSpeed: 0.105,
    initialAngle: 5.25,
    tiltX: 0.04,
    size: 0.19,
    color: '#7DD3FC',
    accentHex: '#7DD3FC',
    summary:
      'Leading Shanghai university offering English-taught tracks in life sciences, finance, and public policy.',
    highlights: ['Global Public Policy', 'Life Sciences', 'Quantitative Finance'],
    workspaceTab: 'universities',
  },
  {
    id: 'hit',
    name: 'Harbin Institute of Technology',
    shortLabel: 'HARBIN INST. OF TECH',
    category: 'University',
    cityOrRoute: 'Harbin · 45.7°N 126.6°E',
    code: 'Agency 10213',
    orbitRadius: 7.1,
    orbitSpeed: 0.088,
    initialAngle: 3.1,
    tiltX: -0.06,
    size: 0.19,
    color: '#A78BFA',
    accentHex: '#A78BFA',
    summary:
      'Harbin aerospace and robotics leader participating in CSC Type B and bilateral graduate programs.',
    highlights: ['Aerospace Engineering', 'Robotics & Control', 'Environmental Science'],
    workspaceTab: 'universities',
  },
  {
    id: 'csc-tracks',
    name: 'CSC Type A & Type B Scholarships',
    shortLabel: 'CSC TYPE A & B TRACKS',
    category: 'Scholarship Track',
    cityOrRoute: 'China Scholarship Council · National',
    code: 'Full Funding Scope',
    orbitRadius: 8.1,
    orbitSpeed: 0.072,
    initialAngle: 0.05,
    tiltX: 0.09,
    size: 0.25,
    color: '#F59E0B',
    accentHex: '#F5C451',
    summary:
      'Compare direct University (Type B), Embassy (Type A), and Silk Road tracks covering tuition, housing, and stipend.',
    highlights: ['Full Tuition Waiver', 'Campus Housing', 'Monthly Living Stipend'],
    workspaceTab: 'scholarships',
  },
];

interface ScholarshipOrrery3DProps {
  onOpenWorkspaceTab: (tab: WorkspaceTabId) => void;
}

export function ScholarshipOrrery3D({ onOpenWorkspaceTab }: ScholarshipOrrery3DProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const labelElsRef = useRef<Record<string, HTMLButtonElement | null>>({});

  const [selectedId, setSelectedId] = useState<string | null>('tsinghua');
  const [isPlaying, setIsPlaying] = useState<boolean>(!prefersReducedMotion);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [showOrbits, setShowOrbits] = useState<boolean>(true);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [webglFailed, setWebglFailed] = useState<boolean>(false);

  // Refs for real-time Three.js loop without React re-render overhead
  const isPlayingRef = useRef<boolean>(!prefersReducedMotion);
  const speedRef = useRef<number>(1);
  const showOrbitsRef = useRef<boolean>(true);
  const showLabelsRef = useRef<boolean>(true);
  const selectedIdRef = useRef<string | null>('tsinghua');

  // Interactive orbit camera state
  const cameraSphericalRef = useRef({
    theta: 0.45,
    phi: 1.06,
    radius: 14.5,
    targetTheta: 0.45,
    targetPhi: 1.06,
    targetRadius: 14.5,
  });

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    speedRef.current = speedMultiplier;
  }, [speedMultiplier]);

  useEffect(() => {
    showOrbitsRef.current = showOrbits;
  }, [showOrbits]);

  useEffect(() => {
    showLabelsRef.current = showLabels;
  }, [showLabels]);

  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);

  const handleZoom = (delta: number) => {
    const cam = cameraSphericalRef.current;
    cam.targetRadius = Math.max(7.2, Math.min(22, cam.targetRadius + delta));
  };

  const handleResetView = () => {
    setSelectedId(null);
    const cam = cameraSphericalRef.current;
    cam.targetTheta = 0.45;
    cam.targetPhi = 1.06;
    cam.targetRadius = window.innerWidth < 768 ? 17.5 : 14.5;
  };

  const handleJumpToWorkspace = (tab: WorkspaceTabId) => {
    onOpenWorkspaceTab(tab);
    const el = document.getElementById('preview');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      cameraSphericalRef.current.radius = 17.5;
      cameraSphericalRef.current.targetRadius = 17.5;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor('#02050E', 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      160
    );

    // ─── Lighting ────────────────────────────────────────────────────
    const ambientLight = new THREE.AmbientLight('#8CB4E8', 0.45);
    scene.add(ambientLight);

    const coreLight = new THREE.PointLight('#FFE29A', 3.4, 38, 1.35);
    coreLight.position.set(0, 0, 0);
    scene.add(coreLight);

    const fillLight = new THREE.DirectionalLight('#38BDF8', 0.65);
    fillLight.position.set(-10, 12, 8);
    scene.add(fillLight);

    // ─── Deep Space Starfield (NASA Eyes Style) ──────────────────────
    const starCount = isMobile ? 650 : 1200;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 34 + Math.random() * 68;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi);
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: '#DCEBFF',
      size: 0.14,
      transparent: true,
      opacity: 0.72,
      sizeAttenuation: true,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // ─── Central Luminous Core: CSC · CHINA ──────────────────────────
    const sunCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.88, 36, 36),
      new THREE.MeshStandardMaterial({
        color: '#F5C451',
        emissive: '#E69F24',
        emissiveIntensity: 1.45,
        roughness: 0.25,
        metalness: 0.15,
      })
    );
    scene.add(sunCore);

    const sunHalo = new THREE.Mesh(
      new THREE.SphereGeometry(1.18, 32, 32),
      new THREE.MeshBasicMaterial({
        color: '#F5C451',
        transparent: true,
        opacity: 0.14,
        side: THREE.BackSide,
      })
    );
    scene.add(sunHalo);

    const equatorialRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.38, 0.008, 12, 96),
      new THREE.MeshBasicMaterial({
        color: '#38BDF8',
        transparent: true,
        opacity: 0.32,
      })
    );
    equatorialRing.rotation.x = Math.PI / 2;
    scene.add(equatorialRing);

    // ─── Orbit Rings & Interactive University / Scholarship Nodes ────
    const orbitRingGroup = new THREE.Group();
    scene.add(orbitRingGroup);

    const nodeEntries = ORBITAL_NODES.map((node) => {
      // Inclined orbital plane container
      const planeGroup = new THREE.Group();
      planeGroup.rotation.x = node.tiltX;
      scene.add(planeGroup);

      // Thin glowing NASA-style orbital line
      const segments = 128;
      const ringPoints: THREE.Vector3[] = [];
      for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        ringPoints.push(
          new THREE.Vector3(Math.cos(a) * node.orbitRadius, 0, Math.sin(a) * node.orbitRadius)
        );
      }
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(ringPoints);
      const orbitMat = new THREE.LineBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: 0.26,
      });
      const orbitLine = new THREE.Line(orbitGeo, orbitMat);
      orbitLine.rotation.x = node.tiltX;
      orbitRingGroup.add(orbitLine);

      // Planet / University Node Sphere
      const nodeMesh = new THREE.Mesh(
        new THREE.SphereGeometry(node.size, 28, 28),
        new THREE.MeshStandardMaterial({
          color: node.color,
          emissive: node.color,
          emissiveIntensity: 0.35,
          roughness: 0.32,
          metalness: 0.28,
        })
      );
      planeGroup.add(nodeMesh);

      // Subtle satellite halo ring around each node
      const nodeRing = new THREE.Mesh(
        new THREE.TorusGeometry(node.size * 1.55, 0.012, 10, 48),
        new THREE.MeshBasicMaterial({
          color: node.color,
          transparent: true,
          opacity: 0.5,
        })
      );
      nodeRing.rotation.x = Math.PI / 2.2;
      nodeMesh.add(nodeRing);

      return {
        data: node,
        planeGroup,
        nodeMesh,
        orbitLine,
        angle: node.initialAngle,
      };
    });

    // ─── Pointer Drag-to-Orbit Interaction ───────────────────────────
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      cameraSphericalRef.current.targetTheta -= dx * 0.0055;
      cameraSphericalRef.current.targetPhi = Math.max(
        0.32,
        Math.min(1.42, cameraSphericalRef.current.targetPhi - dy * 0.0045)
      );
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    // ─── Resize & Visibility ─────────────────────────────────────────
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    visibilityObserver.observe(container);

    // ─── Render & 3D-to-2D Floating Label Projection Loop ────────────
    let rafId = 0;
    let lastTime = performance.now();
    const lookTarget = new THREE.Vector3(0, 0, 0);
    const desiredLook = new THREE.Vector3(0, 0, 0);
    const worldPos = new THREE.Vector3();
    const projected = new THREE.Vector3();

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isVisible) return;

      orbitRingGroup.visible = showOrbitsRef.current;

      // Gentle cosmic drift when playing
      if (isPlayingRef.current && !prefersReducedMotion) {
        starField.rotation.y += dt * 0.008;
        sunCore.rotation.y += dt * 0.14;
        if (!isDragging) {
          cameraSphericalRef.current.targetTheta += dt * 0.028 * speedRef.current;
        }
      }

      // Advance orbital nodes
      for (const entry of nodeEntries) {
        if (isPlayingRef.current && !prefersReducedMotion) {
          entry.angle += dt * entry.data.orbitSpeed * speedRef.current;
        }
        entry.nodeMesh.position.set(
          Math.cos(entry.angle) * entry.data.orbitRadius,
          0,
          Math.sin(entry.angle) * entry.data.orbitRadius
        );
        entry.nodeMesh.rotation.y += dt * 0.5;

        // Emphasize selected node
        const isSel = selectedIdRef.current === entry.data.id;
        const targetScale = isSel ? 1.38 : 1.0;
        entry.nodeMesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
        (entry.orbitLine.material as THREE.LineBasicMaterial).opacity = isSel ? 0.72 : 0.24;
      }

      // Smooth camera interpolation (focuses gently toward selected node)
      const selectedEntry = nodeEntries.find((e) => e.data.id === selectedIdRef.current);
      if (selectedEntry) {
        selectedEntry.nodeMesh.getWorldPosition(desiredLook);
        desiredLook.multiplyScalar(0.42); // keeps whole solar system context visible like NASA Eyes
      } else {
        desiredLook.set(0, 0, 0);
      }
      lookTarget.lerp(desiredLook, 0.06);

      const camState = cameraSphericalRef.current;
      camState.theta += (camState.targetTheta - camState.theta) * 0.07;
      camState.phi += (camState.targetPhi - camState.phi) * 0.07;
      camState.radius += (camState.targetRadius - camState.radius) * 0.07;

      camera.position.set(
        lookTarget.x + camState.radius * Math.sin(camState.phi) * Math.sin(camState.theta),
        lookTarget.y + camState.radius * Math.cos(camState.phi),
        lookTarget.z + camState.radius * Math.sin(camState.phi) * Math.cos(camState.theta)
      );
      camera.lookAt(lookTarget);

      renderer.render(scene, camera);

      // Project 3D positions to crisp floating HTML labels (NASA Eyes floating text labels!)
      const width = container.clientWidth;
      const height = container.clientHeight;

      for (const entry of nodeEntries) {
        const labelEl = labelElsRef.current[entry.data.id];
        if (!labelEl) continue;

        if (!showLabelsRef.current) {
          labelEl.style.opacity = '0';
          labelEl.style.pointerEvents = 'none';
          continue;
        }

        entry.nodeMesh.getWorldPosition(worldPos);
        worldPos.y += entry.data.size + 0.22;
        projected.copy(worldPos).project(camera);

        const inFront = projected.z < 1;
        const x = (projected.x * 0.5 + 0.5) * width;
        const y = (-projected.y * 0.5 + 0.5) * height;
        const inBounds = x > 24 && x < width - 24 && y > 68 && y < height - 96;

        if (inFront && inBounds) {
          labelEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
          labelEl.style.opacity = '1';
          labelEl.style.pointerEvents = 'auto';
        } else {
          labelEl.style.opacity = '0';
          labelEl.style.pointerEvents = 'none';
        }
      }
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion]);

  const selectedNode = ORBITAL_NODES.find((n) => n.id === selectedId) ?? null;

  const filteredSearchNodes = searchQuery.trim()
    ? ORBITAL_NODES.filter(
        (n) =>
          n.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          n.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
          n.cityOrRoute.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <section
      id="top"
      aria-label="Interactive 3D Chinese Scholarship and University Explorer"
      className="relative isolate h-[100svh] min-h-[680px] w-full overflow-hidden bg-[#02050E] text-[#F8FAFC]"
    >
      {/* Full-Viewport 3D WebGL Orrery Canvas */}
      {webglFailed ? (
        <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#0C1B38_0%,#02050E_70%)] p-8 text-center">
          <div className="max-w-md">
            <p className="font-mono-meta text-xs tracking-[0.16em] text-[#38BDF8] uppercase">
              Eyes on China Scholarships
            </p>
            <h1 className="font-display mt-3 text-3xl font-semibold text-[#F8FAFC]">
              Chinese Government Scholarship &amp; University Explorer
            </h1>
            <p className="mt-3 text-sm text-[#94A3B8]">
              WebGL is unavailable in this browser. Scroll below to explore the interactive CSC
              scholarship workspace.
            </p>
          </div>
        </div>
      ) : (
        <div
          ref={canvasMountRef}
          className="absolute inset-0 z-0 h-full w-full cursor-grab active:cursor-grabbing"
        />
      )}

      {/* Live 3D-Projected Moving University & Scholarship Labels (NASA Eyes style) */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {ORBITAL_NODES.map((node) => {
          const isSel = selectedId === node.id;
          return (
            <button
              key={node.id}
              ref={(el) => {
                labelElsRef.current[node.id] = el;
              }}
              type="button"
              onClick={() => setSelectedId(node.id)}
              style={{ opacity: 0 }}
              className={`group absolute top-0 left-0 flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] uppercase transition-colors duration-150 ${
                isSel
                  ? 'border-[#38BDF8] bg-[#0B1934]/92 text-white shadow-[0_0_20px_rgba(56,189,248,0.35)]'
                  : 'border-white/15 bg-[#040A18]/78 text-[#CBD5E1] hover:border-[#F5C451]/70 hover:text-white'
              }`}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: node.accentHex }}
                aria-hidden="true"
              />
              <span className="font-mono-meta whitespace-nowrap">{node.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* ─── TOP HUD BAR (NASA Eyes Layout) ─────────────────────────── */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-3 p-3 sm:p-5">
        {/* Top-Left Brand + Search */}
        <div className="pointer-events-auto flex flex-col gap-2.5">
          <div className="nasa-hud-panel flex items-center gap-3 rounded-2xl px-3.5 py-2.5">
            <a href="#top" className="flex items-center gap-2.5">
              <BrandMark size={32} />
              <div className="flex flex-col">
                <span className="font-mono-meta text-[9px] tracking-[0.18em] text-[#38BDF8] uppercase">
                  Eyes on China Scholarships
                </span>
                <h1 className="font-display text-sm font-semibold tracking-tight text-[#F8FAFC] sm:text-base">
                  CSC Scholarship &amp; University Orrery
                </h1>
              </div>
            </a>
          </div>

          {/* NASA-Style Quick Search */}
          <div className="relative w-[240px] sm:w-[290px]">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Find Chinese university or CSC track..."
              aria-label="Search Chinese universities or CSC scholarship tracks"
              className="nasa-hud-panel h-10 w-full rounded-full pr-4 pl-9 text-xs text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#38BDF8] focus:outline-none"
            />
            {filteredSearchNodes.length > 0 ? (
              <div className="nasa-hud-panel absolute top-11 left-0 z-40 w-full overflow-hidden rounded-xl p-1.5">
                {filteredSearchNodes.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(item.id);
                      setSearchQuery('');
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs text-[#E2E8F0] transition-colors hover:bg-white/10"
                  >
                    <span className="font-medium">{item.name}</span>
                    <span className="font-mono-meta text-[10px] text-[#38BDF8]">{item.code}</span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {/* Top-Right NASA Utility & Navigation Controls */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setShowOrbits((prev) => !prev)}
            aria-pressed={showOrbits}
            className="nasa-hud-panel hidden h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/50 hover:text-white md:inline-flex"
          >
            <Compass className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>{showOrbits ? 'Orbits On' : 'Orbits Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowLabels((prev) => !prev)}
            aria-pressed={showLabels}
            className="nasa-hud-panel hidden h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/50 hover:text-white md:inline-flex"
          >
            {showLabels ? (
              <Eye className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden="true" />
            ) : (
              <EyeOff className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
            )}
            <span>{showLabels ? 'Labels On' : 'Labels Off'}</span>
          </button>

          <div className="nasa-hud-panel hidden items-center rounded-full p-1 sm:inline-flex">
            <button
              type="button"
              onClick={() => handleZoom(-2.4)}
              aria-label="Zoom in"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white"
            >
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleZoom(2.4)}
              aria-label="Zoom out"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white"
            >
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Reset orbital view"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <a
            href="#preview"
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#38BDF8] px-4 text-xs font-semibold text-[#02050E] transition-all hover:bg-[#7DD3FC]"
          >
            <span>Open Workspace</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* ─── CONCISE HERO TYPEWRITER STATEMENT ──────────────────────── */}
      <div className="pointer-events-none absolute top-[112px] left-3 z-20 max-w-[330px] sm:top-[84px] sm:left-5 sm:max-w-[430px]">
        <div className="rounded-2xl border border-white/10 bg-[#040917]/68 px-4 py-3.5 backdrop-blur-md">
          <p className="font-display text-lg font-semibold leading-snug tracking-tight text-[#F8FAFC] sm:text-2xl">
            Study in China, <span className="text-[#F5C451]">without the guesswork.</span>
          </p>
          <p className="mt-1.5 min-h-[40px] text-xs leading-relaxed text-[#CBD5E1] sm:min-h-[44px] sm:text-sm">
            <TypewriterText
              phrases={HERO_TYPEWRITER_PHRASES}
              mode="loop"
              typingSpeedMs={36}
              deletingSpeedMs={20}
              pauseMs={2300}
              caretClassName="bg-[#F5C451]"
            />
          </p>
        </div>
      </div>

      {/* ─── LEFT CONTEXTUAL TELEMETRY DRAWER (NASA Eyes Object Panel) ─ */}
      <AnimatePresence>
        {selectedNode ? (
          <motion.aside
            key={selectedNode.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            aria-label={`${selectedNode.name} telemetry`}
            className="nasa-hud-panel absolute bottom-24 left-3 z-30 w-[calc(100%-1.5rem)] max-w-[330px] rounded-2xl p-4 sm:bottom-24 sm:left-5 sm:p-5"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-mono-meta inline-flex items-center gap-1.5 text-[10px] tracking-[0.14em] text-[#38BDF8] uppercase">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: selectedNode.accentHex }}
                    aria-hidden="true"
                  />
                  {selectedNode.category} · {selectedNode.code}
                </span>
                <h2 className="font-display mt-1 text-lg font-semibold text-[#F8FAFC]">
                  {selectedNode.name}
                </h2>
                <p className="font-mono-meta text-[11px] text-[#94A3B8]">
                  {selectedNode.cityOrRoute}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close telemetry panel"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#94A3B8] transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#CBD5E1]">{selectedNode.summary}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {selectedNode.highlights.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/12 bg-white/5 px-2 py-0.5 text-[11px] text-[#E2E8F0]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => handleJumpToWorkspace(selectedNode.workspaceTab)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C451] transition-colors hover:text-[#FDE68A]"
              >
                <span>Inspect in Workspace</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="font-mono-meta text-[10px] text-[#94A3B8]">Sample Data</span>
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>

      {/* ─── BOTTOM-RIGHT CROWN-FREE SCHOLAR GUIDE CARD ─────────────── */}
      <div className="nasa-hud-panel absolute right-5 bottom-24 z-20 hidden w-[268px] items-center gap-3 rounded-2xl p-3 lg:flex">
        <img
          src="/images/scholar-hero.jpg"
          alt="Young male graduate scholarship applicant in a navy blazer holding an academic dossier"
          className="h-14 w-14 shrink-0 rounded-xl border border-white/15 object-cover object-top"
        />
        <div className="min-w-0">
          <p className="font-mono-meta text-[9px] tracking-[0.14em] text-[#F5C451] uppercase">
            Applicant Guide
          </p>
          <p className="font-display truncate text-xs font-semibold text-[#F8FAFC]">
            Drag to orbit · Click any campus
          </p>
          <p className="mt-0.5 text-[11px] leading-snug text-[#94A3B8]">
            Inspect CSC codes &amp; open the workspace below.
          </p>
        </div>
      </div>

      {/* ─── BOTTOM NASA EYES TIMELINE & SPEED CONTROL BAR ──────────── */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 z-30 flex justify-center px-3 sm:bottom-5 sm:px-5">
        <div className="nasa-hud-panel pointer-events-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-2.5 rounded-2xl px-3.5 py-2.5 sm:flex-nowrap sm:rounded-full sm:px-5">
          {/* Play / Pause & Speed */}
          <div className="flex items-center gap-2">
            {!prefersReducedMotion ? (
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause orbital motion' : 'Play orbital motion'}
                aria-pressed={isPlaying}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#38BDF8] text-[#02050E] transition-colors hover:bg-[#7DD3FC]"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            ) : null}

            <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/30 p-0.5">
              {[0.5, 1, 2.5].map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setSpeedMultiplier(rate)}
                  className={`font-mono-meta rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors ${
                    speedMultiplier === rate
                      ? 'bg-[#F5C451] text-[#02050E]'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {rate === 1 ? 'LIVE' : `${rate}×`}
                </button>
              ))}
            </div>
          </div>

          {/* Quick-Focus Chinese Universities & CSC Selector */}
          <div className="workspace-scroll flex flex-1 items-center gap-1.5 overflow-x-auto py-0.5">
            {ORBITAL_NODES.map((node) => {
              const active = selectedId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`font-mono-meta shrink-0 rounded-full border px-2.5 py-1 text-[10px] tracking-[0.06em] uppercase transition-colors ${
                    active
                      ? 'border-[#38BDF8] bg-[#38BDF8]/20 text-white'
                      : 'border-white/10 bg-white/[0.03] text-[#94A3B8] hover:border-white/25 hover:text-white'
                  }`}
                >
                  {node.name.replace(' University', '').replace(' Institute of Technology', ' Tech')}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
