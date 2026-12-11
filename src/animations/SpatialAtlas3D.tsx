import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface CityNode {
  name: string;
  lat: number;
  lon: number;
  isHub?: boolean;
}

// Academic hub coordinates in China + global international applicant origin arcs
const CHINA_HUBS: CityNode[] = [
  { name: 'Beijing', lat: 39.9, lon: 116.4, isHub: true },
  { name: 'Shanghai', lat: 31.2, lon: 121.5, isHub: true },
  { name: 'Hangzhou', lat: 30.3, lon: 120.2, isHub: true },
  { name: 'Harbin', lat: 45.8, lon: 126.5, isHub: true },
];

const ORIGIN_NODES: CityNode[] = [
  { name: 'London', lat: 51.5, lon: -0.1 },
  { name: 'Cairo', lat: 30.0, lon: 31.2 },
  { name: 'Lahore', lat: 31.5, lon: 74.3 },
  { name: 'Nairobi', lat: -1.3, lon: 36.8 },
  { name: 'Jakarta', lat: -6.2, lon: 106.8 },
  { name: 'Sao Paulo', lat: -23.5, lon: -46.6 },
  { name: 'Berlin', lat: 52.5, lon: 13.4 },
];

function latLonTo3D(latDeg: number, lonDeg: number, radius: number): Point3D {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return {
    x: radius * Math.cos(lat) * Math.sin(lon),
    y: -radius * Math.sin(lat),
    z: radius * Math.cos(lat) * Math.cos(lon),
  };
}

function rotatePoint(p: Point3D, rotY: number, rotX: number): Point3D {
  // Rotate around Y axis
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;

  // Rotate around X axis
  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

interface SpatialAtlas3DProps {
  className?: string;
}

export function SpatialAtlas3D({ className = '' }: SpatialAtlas3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Start angled toward East Asia so China hubs are immediately visible
    let currentRotY = -1.95;
    let currentRotX = 0.34;
    let pointerTargetX = 0;
    let pointerTargetY = 0;

    // Generate deterministic 3D starfield
    const stars = Array.from({ length: 68 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 68);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const dist = 1.42 + (i % 5) * 0.16;
      return {
        x: dist * Math.sin(phi) * Math.cos(theta),
        y: dist * Math.cos(phi),
        z: dist * Math.sin(phi) * Math.sin(theta),
        size: 1 + (i % 3) * 0.55,
        tone: i % 4 === 0 ? '#F5C451' : i % 3 === 0 ? '#8B5CF6' : '#38BDF8',
      };
    });

    // Build geodesic arcs from global origins to China hubs
    const arcs = ORIGIN_NODES.map((origin, idx) => {
      const target = CHINA_HUBS[idx % CHINA_HUBS.length];
      const p0 = latLonTo3D(origin.lat, origin.lon, 1);
      const p1 = latLonTo3D(target.lat, target.lon, 1);
      const samples: Point3D[] = [];
      const steps = 26;
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const ix = p0.x + (p1.x - p0.x) * t;
        const iy = p0.y + (p1.y - p0.y) * t;
        const iz = p0.z + (p1.z - p0.z) * t;
        const len = Math.hypot(ix, iy, iz) || 1;
        const altitude = 1 + Math.sin(t * Math.PI) * 0.24;
        samples.push({
          x: (ix / len) * altitude,
          y: (iy / len) * altitude,
          z: (iz / len) * altitude,
        });
      }
      return { samples, phaseOffset: idx * 0.17 };
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerTargetX = nx * 0.22;
      pointerTargetY = ny * 0.16;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const renderFrame = (timeMs: number) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        currentRotY += 0.0022;
      }

      const rotY = currentRotY + pointerTargetX;
      const rotX = currentRotX + pointerTargetY;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const globeRadius = Math.min(width, height) * 0.36;
      const focal = globeRadius * 3.1;

      const project = (p: Point3D) => {
        const r = rotatePoint(p, rotY, rotX);
        const scaledX = r.x * globeRadius;
        const scaledY = r.y * globeRadius;
        const scaledZ = r.z * globeRadius;
        const scale = focal / (focal + scaledZ);
        return {
          x: cx + scaledX * scale,
          y: cy + scaledY * scale,
          z: r.z,
          scale,
        };
      };

      // Atmospheric sphere halo
      const halo = ctx.createRadialGradient(
        cx,
        cy,
        globeRadius * 0.25,
        cx,
        cy,
        globeRadius * 1.38
      );
      halo.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
      halo.addColorStop(0.55, 'rgba(59, 130, 246, 0.08)');
      halo.addColorStop(0.85, 'rgba(139, 92, 246, 0.04)');
      halo.addColorStop(1, 'rgba(5, 8, 17, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, globeRadius * 1.38, 0, Math.PI * 2);
      ctx.fill();

      // 3D Starfield
      for (const star of stars) {
        const proj = project(star);
        const alpha = Math.max(0.12, Math.min(0.85, (1.4 - proj.z) * 0.42));
        ctx.fillStyle = star.tone;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, star.size * proj.scale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 3D Tilted Orbital Ring
      ctx.beginPath();
      const ringSteps = 72;
      for (let i = 0; i <= ringSteps; i++) {
        const a = (i / ringSteps) * Math.PI * 2;
        const ringPt: Point3D = {
          x: Math.cos(a) * 1.34,
          y: Math.sin(a) * 0.34,
          z: Math.sin(a) * 1.28,
        };
        const p = project(ringPt);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Secondary Counter-Tilted Gold Orbital Ring
      ctx.beginPath();
      for (let i = 0; i <= ringSteps; i++) {
        const a = (i / ringSteps) * Math.PI * 2;
        const ringPt: Point3D = {
          x: Math.cos(a) * 1.22,
          y: -Math.sin(a) * 0.56,
          z: Math.sin(a) * 1.12,
        };
        const p = project(ringPt);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = 'rgba(245, 196, 81, 0.16)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Latitude wireframe rings
      const latitudes = [-60, -30, 0, 30, 60];
      for (const lat of latitudes) {
        ctx.beginPath();
        for (let lon = -180; lon <= 180; lon += 10) {
          const p = project(latLonTo3D(lat, lon, 1));
          if (lon === -180) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle =
          lat === 0 ? 'rgba(56, 189, 248, 0.25)' : 'rgba(148, 163, 184, 0.11)';
        ctx.lineWidth = lat === 0 ? 1.15 : 0.85;
        ctx.stroke();
      }

      // Longitude meridian lines
      for (let lon = 0; lon < 180; lon += 30) {
        ctx.beginPath();
        for (let deg = 0; deg <= 360; deg += 10) {
          const rad = (deg * Math.PI) / 180;
          const lonRad = (lon * Math.PI) / 180;
          const pt: Point3D = {
            x: Math.cos(rad) * Math.sin(lonRad),
            y: Math.sin(rad),
            z: Math.cos(rad) * Math.cos(lonRad),
          };
          const p = project(pt);
          if (deg === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Geodesic arcs connecting international origins -> Chinese hubs
      for (const arc of arcs) {
        ctx.beginPath();
        let visibleCount = 0;
        arc.samples.forEach((pt, idx) => {
          const p = project(pt);
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
          if (p.z < 0.35) visibleCount++;
        });
        const arcOpacity = visibleCount > 10 ? 0.36 : 0.12;
        ctx.strokeStyle = `rgba(56, 189, 248, ${arcOpacity})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Moving signal pulse along each 3D arc
        if (!prefersReducedMotion) {
          const progress = (t * 0.24 + arc.phaseOffset) % 1;
          const sampleIdx = Math.min(
            arc.samples.length - 1,
            Math.floor(progress * (arc.samples.length - 1))
          );
          const pulsePt = project(arc.samples[sampleIdx]);
          if (pulsePt.z < 0.45) {
            ctx.fillStyle = '#F5C451';
            ctx.shadowColor = 'rgba(245, 196, 81, 0.85)';
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(pulsePt.x, pulsePt.y, 2.3 * pulsePt.scale, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }

      // China University Hub Beacons (Gold + Cyan luminous nodes)
      for (const hub of CHINA_HUBS) {
        const p = project(latLonTo3D(hub.lat, hub.lon, 1.01));
        const isFront = p.z < 0.2;
        const alpha = isFront ? 0.95 : 0.25;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#F5C451';
        ctx.shadowColor = 'rgba(245, 196, 81, 0.9)';
        ctx.shadowBlur = isFront ? 14 : 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, (isFront ? 3.8 : 2.1) * p.scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        if (isFront) {
          // Outer beacon ring
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 7.5 * p.scale, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    animationFrameId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
