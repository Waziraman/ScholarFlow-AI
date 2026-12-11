import { useEffect, useRef, useState } from 'react';
import type * as THREE from 'three';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

type ThreeApi = typeof import('three');

interface GeographicPoint {
  latitude: number;
  longitude: number;
}

interface FloatingObject {
  group: THREE.Group;
  height: number;
  phase: number;
  rotation: number;
}

function pointOnGlobe(
  three: ThreeApi,
  latitude: number,
  longitude: number,
  radius: number
): THREE.Vector3 {
  const lat = (latitude * Math.PI) / 180;
  const lon = (longitude * Math.PI) / 180;
  return new three.Vector3(
    -radius * Math.cos(lat) * Math.sin(lon),
    radius * Math.sin(lat),
    radius * Math.cos(lat) * Math.cos(lon)
  );
}

function createWorldTexture(three: ThreeApi): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas texture is unavailable.');

  const ocean = context.createLinearGradient(0, 0, 0, canvas.height);
  ocean.addColorStop(0, '#0b2232');
  ocean.addColorStop(0.5, '#0a1a2a');
  ocean.addColorStop(1, '#071522');
  context.fillStyle = ocean;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const continents: GeographicPoint[][] = [
    [
      { latitude: 72, longitude: -168 }, { latitude: 66, longitude: -142 },
      { latitude: 58, longitude: -133 }, { latitude: 52, longitude: -125 },
      { latitude: 48, longitude: -124 }, { latitude: 42, longitude: -117 },
      { latitude: 34, longitude: -119 }, { latitude: 29, longitude: -111 },
      { latitude: 24, longitude: -107 }, { latitude: 17, longitude: -97 },
      { latitude: 20, longitude: -87 }, { latitude: 26, longitude: -81 },
      { latitude: 31, longitude: -80 }, { latitude: 36, longitude: -75 },
      { latitude: 45, longitude: -67 }, { latitude: 49, longitude: -59 },
      { latitude: 54, longitude: -63 }, { latitude: 59, longitude: -78 },
      { latitude: 66, longitude: -84 }, { latitude: 72, longitude: -105 },
    ],
    [
      { latitude: 12, longitude: -81 }, { latitude: 8, longitude: -77 },
      { latitude: 0, longitude: -79 }, { latitude: -8, longitude: -78 },
      { latitude: -16, longitude: -74 }, { latitude: -23, longitude: -70 },
      { latitude: -31, longitude: -72 }, { latitude: -42, longitude: -74 },
      { latitude: -52, longitude: -68 }, { latitude: -55, longitude: -63 },
      { latitude: -44, longitude: -58 }, { latitude: -33, longitude: -53 },
      { latitude: -22, longitude: -47 }, { latitude: -10, longitude: -44 },
      { latitude: -2, longitude: -50 }, { latitude: 5, longitude: -60 },
    ],
    [
      { latitude: 71, longitude: -10 }, { latitude: 70, longitude: 30 },
      { latitude: 64, longitude: 55 }, { latitude: 58, longitude: 75 },
      { latitude: 56, longitude: 95 }, { latitude: 51, longitude: 113 },
      { latitude: 44, longitude: 128 }, { latitude: 39, longitude: 145 },
      { latitude: 31, longitude: 132 }, { latitude: 23, longitude: 121 },
      { latitude: 18, longitude: 107 }, { latitude: 8, longitude: 105 },
      { latitude: 4, longitude: 116 }, { latitude: -2, longitude: 129 },
      { latitude: -8, longitude: 119 }, { latitude: -6, longitude: 105 },
      { latitude: 2, longitude: 97 }, { latitude: 8, longitude: 78 },
      { latitude: 20, longitude: 69 }, { latitude: 25, longitude: 58 },
      { latitude: 35, longitude: 47 }, { latitude: 40, longitude: 34 },
      { latitude: 48, longitude: 29 }, { latitude: 55, longitude: 22 },
      { latitude: 60, longitude: 8 }, { latitude: 66, longitude: -5 },
    ],
    [
      { latitude: 36, longitude: -17 }, { latitude: 34, longitude: 7 },
      { latitude: 30, longitude: 32 }, { latitude: 19, longitude: 39 },
      { latitude: 11, longitude: 51 }, { latitude: 2, longitude: 44 },
      { latitude: -10, longitude: 41 }, { latitude: -20, longitude: 35 },
      { latitude: -29, longitude: 31 }, { latitude: -35, longitude: 21 },
      { latitude: -31, longitude: 17 }, { latitude: -19, longitude: 12 },
      { latitude: -5, longitude: 13 }, { latitude: 5, longitude: 8 },
      { latitude: 14, longitude: -5 }, { latitude: 23, longitude: -16 },
    ],
    [
      { latitude: -12, longitude: 112 }, { latitude: -17, longitude: 123 },
      { latitude: -26, longitude: 136 }, { latitude: -36, longitude: 149 },
      { latitude: -39, longitude: 145 }, { latitude: -35, longitude: 132 },
      { latitude: -25, longitude: 114 },
    ],
  ];

  const project = (point: GeographicPoint) => ({
    x: ((point.longitude + 180) / 360) * canvas.width,
    y: ((90 - point.latitude) / 180) * canvas.height,
  });

  continents.forEach((continent, index) => {
    context.beginPath();
    continent.forEach((point, pointIndex) => {
      const projected = project(point);
      if (pointIndex === 0) context.moveTo(projected.x, projected.y);
      else context.lineTo(projected.x, projected.y);
    });
    context.closePath();
    context.fillStyle = index === 2 ? '#194158' : '#15364a';
    context.fill();
    context.strokeStyle = 'rgba(110, 190, 207, 0.2)';
    context.lineWidth = 2;
    context.stroke();
  });

  context.strokeStyle = 'rgba(123, 184, 203, 0.08)';
  context.lineWidth = 1;
  for (let longitude = 0; longitude <= 360; longitude += 128) {
    const x = (longitude / 360) * canvas.width;
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, canvas.height);
    context.stroke();
  }

  const texture = new three.CanvasTexture(canvas);
  texture.colorSpace = three.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createCloudTexture(three: ThreeApi): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Cloud texture canvas is unavailable.');

  for (let index = 0; index < 76; index += 1) {
    const centerX = 28 + ((index * 167.3) % 968);
    const centerY = 38 + ((index * 73.7) % 436);
    const width = 24 + ((index * 13) % 34);
    const height = 7 + ((index * 7) % 13);
    context.save();
    context.globalAlpha = 0.24;
    for (let puff = 0; puff < 4; puff += 1) {
      const x = centerX + (puff - 1.5) * width * 0.34;
      const y = centerY + Math.sin(index + puff) * height * 0.32;
      const gradient = context.createRadialGradient(x, y, 0, x, y, width * 0.48);
      gradient.addColorStop(0, 'rgba(207, 228, 234, 0.34)');
      gradient.addColorStop(0.55, 'rgba(160, 197, 208, 0.12)');
      gradient.addColorStop(1, 'rgba(135, 178, 194, 0)');
      context.fillStyle = gradient;
      context.beginPath();
      context.ellipse(x, y, width * 0.48, height, 0, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  const texture = new three.CanvasTexture(canvas);
  texture.colorSpace = three.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createGridGeometry(three: ThreeApi, radius: number): THREE.BufferGeometry {
  const positions: number[] = [];
  const addLine = (points: THREE.Vector3[]) => {
    for (let index = 0; index < points.length - 1; index += 1) {
      positions.push(
        points[index].x, points[index].y, points[index].z,
        points[index + 1].x, points[index + 1].y, points[index + 1].z
      );
    }
  };

  for (const latitude of [-60, -30, 0, 30, 60]) {
    const points: THREE.Vector3[] = [];
    for (let longitude = -180; longitude <= 180; longitude += 6) {
      points.push(pointOnGlobe(three, latitude, longitude, radius));
    }
    addLine(points);
  }

  for (let longitude = -180; longitude < 180; longitude += 30) {
    const points: THREE.Vector3[] = [];
    for (let latitude = -84; latitude <= 84; latitude += 6) {
      points.push(pointOnGlobe(three, latitude, longitude, radius));
    }
    addLine(points);
  }

  const geometry = new three.BufferGeometry();
  geometry.setAttribute('position', new three.Float32BufferAttribute(positions, 3));
  return geometry;
}

function createRoute(
  three: ThreeApi,
  from: GeographicPoint,
  to: GeographicPoint
): THREE.CatmullRomCurve3 {
  const start = pointOnGlobe(three, from.latitude, from.longitude, 1.78);
  const end = pointOnGlobe(three, to.latitude, to.longitude, 1.78);
  const points: THREE.Vector3[] = [];

  for (let index = 0; index <= 40; index += 1) {
    const progress = index / 40;
    const point = start.clone().lerp(end, progress).normalize();
    point.multiplyScalar(1.78 + Math.sin(progress * Math.PI) * 0.3);
    points.push(point);
  }

  return new three.CatmullRomCurve3(points);
}

function addPagoda(three: ThreeApi, parent: THREE.Group): THREE.Group {
  const pagoda = new three.Group();
  const redWood = new three.MeshStandardMaterial({ color: 0x773c32, roughness: 0.62 });
  const roof = new three.MeshStandardMaterial({
    color: 0x9a7840,
    metalness: 0.42,
    roughness: 0.38,
  });
  const darkRoof = new three.MeshStandardMaterial({ color: 0x173948, roughness: 0.43 });
  const gold = new three.MeshStandardMaterial({
    color: 0xe9c476,
    metalness: 0.62,
    roughness: 0.31,
  });

  pagoda.add(
    new three.Mesh(new three.BoxGeometry(0.92, 0.12, 0.92), roof)
  );
  const levels = [
    { y: 0.26, width: 0.63 },
    { y: 0.74, width: 0.49 },
    { y: 1.16, width: 0.36 },
  ];

  levels.forEach(({ y, width }) => {
    const body = new three.Mesh(new three.BoxGeometry(width, 0.35, width), redWood);
    body.position.y = y;
    pagoda.add(body);

    const roofBase = new three.Mesh(
      new three.CylinderGeometry(width * 0.12, width * 0.94, 0.19, 4),
      darkRoof
    );
    roofBase.position.y = y + 0.24;
    roofBase.rotation.y = Math.PI / 4;
    pagoda.add(roofBase);

    const eave = new three.Mesh(
      new three.CylinderGeometry(width * 1.03, width * 0.97, 0.045, 4),
      roof
    );
    eave.position.y = y + 0.15;
    eave.rotation.y = Math.PI / 4;
    pagoda.add(eave);

    const cornerOffset = width * 0.68;
    for (const x of [-cornerOffset, cornerOffset]) {
      for (const z of [-cornerOffset, cornerOffset]) {
        const finial = new three.Mesh(new three.SphereGeometry(0.035, 8, 8), gold);
        finial.position.set(x, y + 0.14, z);
        pagoda.add(finial);
      }
    }
  });

  const spire = new three.Mesh(new three.ConeGeometry(0.075, 0.34, 8), gold);
  spire.position.y = 1.64;
  pagoda.add(spire);
  parent.add(pagoda);
  return pagoda;
}

function addGraduationCap(three: ThreeApi, parent: THREE.Group): THREE.Group {
  const cap = new three.Group();
  const velvet = new three.MeshStandardMaterial({ color: 0x101b2c, roughness: 0.42 });
  const gold = new three.MeshStandardMaterial({
    color: 0xe8c36c,
    metalness: 0.58,
    roughness: 0.32,
  });
  const base = new three.Mesh(new three.CylinderGeometry(0.29, 0.32, 0.09, 24), velvet);
  base.position.y = 0.02;
  cap.add(base);

  const board = new three.Mesh(new three.BoxGeometry(0.75, 0.065, 0.75), velvet);
  board.rotation.y = Math.PI / 4;
  board.position.y = 0.1;
  cap.add(board);

  const tassel = new three.Mesh(new three.SphereGeometry(0.045, 8, 8), gold);
  tassel.position.set(0.25, 0.04, -0.25);
  cap.add(tassel);
  const strand = new three.Mesh(new three.CylinderGeometry(0.009, 0.009, 0.27, 6), gold);
  strand.position.set(0.27, -0.08, -0.26);
  strand.rotation.z = -0.3;
  cap.add(strand);
  parent.add(cap);
  return cap;
}

function addBooks(three: ThreeApi, parent: THREE.Group): THREE.Group {
  const books = new three.Group();
  const page = new three.MeshStandardMaterial({ color: 0xd8d1bd, roughness: 0.8 });
  const covers = [
    new three.MeshStandardMaterial({ color: 0x194358, roughness: 0.45 }),
    new three.MeshStandardMaterial({ color: 0x735137, roughness: 0.5 }),
  ];

  for (let index = 0; index < 2; index += 1) {
    const book = new three.Group();
    const body = new three.Mesh(new three.BoxGeometry(0.85, 0.12, 0.62), page);
    const topCover = new three.Mesh(new three.BoxGeometry(0.91, 0.035, 0.67), covers[index]);
    const bottomCover = new three.Mesh(new three.BoxGeometry(0.91, 0.035, 0.67), covers[index]);
    topCover.position.y = 0.08;
    bottomCover.position.y = -0.08;
    book.add(body, topCover, bottomCover);
    book.position.y = index * 0.2;
    book.rotation.z = index === 0 ? 0.08 : -0.04;
    books.add(book);
  }
  parent.add(books);
  return books;
}

function addCertificate(three: ThreeApi, parent: THREE.Group): THREE.Group {
  const certificate = new three.Group();
  const frame = new three.MeshStandardMaterial({
    color: 0xd3b46d,
    metalness: 0.52,
    roughness: 0.36,
  });
  const paper = new three.MeshStandardMaterial({ color: 0xe7dfca, roughness: 0.78 });
  const sealMaterial = new three.MeshStandardMaterial({
    color: 0x9b5142,
    metalness: 0.12,
    roughness: 0.58,
  });

  const border = new three.Mesh(new three.BoxGeometry(0.86, 1.08, 0.07), frame);
  const sheet = new three.Mesh(new three.BoxGeometry(0.76, 0.98, 0.03), paper);
  sheet.position.z = 0.045;
  certificate.add(border, sheet);

  for (let index = 0; index < 3; index += 1) {
    const rule = new three.Mesh(
      new three.BoxGeometry(index === 0 ? 0.44 : 0.52, 0.014, 0.008),
      frame
    );
    rule.position.set(-0.02, 0.2 - index * 0.13, 0.066);
    certificate.add(rule);
  }
  const seal = new three.Mesh(new three.CylinderGeometry(0.11, 0.11, 0.025, 28), sealMaterial);
  seal.position.set(0.2, -0.32, 0.07);
  certificate.add(seal);
  parent.add(certificate);
  return certificate;
}

function disposeScene(three: ThreeApi, scene: THREE.Scene): void {
  scene.traverse((object) => {
    if (
      object instanceof three.Mesh ||
      object instanceof three.Line ||
      object instanceof three.Points
    ) {
      object.geometry.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => {
        material.map?.dispose();
        material.dispose();
      });
    }
  });
}

export function ScholarshipScene3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const reducedMotionRef = useRef(prefersReducedMotion);
  const animationModeRef = useRef<(reducedMotion: boolean) => void>(() => {});
  const [unavailable, setUnavailable] = useState(false);
  const [fallbackMessage, setFallbackMessage] = useState<string | null>(null);

  useEffect(() => {
    reducedMotionRef.current = prefersReducedMotion;
    animationModeRef.current(prefersReducedMotion);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let animationFrame = 0;
    let renderer: THREE.WebGLRenderer | undefined;
    let scene: THREE.Scene | undefined;
    let observer: ResizeObserver | undefined;
    let previousTime = 0;

    const setFallback = (message: string) => {
      if (!cancelled) {
        setUnavailable(true);
        setFallbackMessage(message);
      }
    };

    const initialize = async () => {
      try {
        const three = await import('three');
        if (cancelled) return;

        const lowPower = window.matchMedia('(max-width: 700px)').matches;
        renderer = new three.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: !lowPower,
          powerPreference: 'low-power',
        });
        renderer.outputColorSpace = three.SRGBColorSpace;
        renderer.toneMapping = three.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.35 : 1.75));

        const renderScene = new three.Scene();
        scene = renderScene;
        const camera = new three.PerspectiveCamera(36, 1, 0.1, 60);
        const centerX = lowPower ? 0.15 : 1.35;
        const sceneOffsetX = lowPower ? 0 : 1.05;
        const cameraDistance = lowPower ? 10.6 : 9.2;
        camera.position.set(centerX + 0.08, 0.12, cameraDistance);
        camera.lookAt(centerX, 0, 0);

        renderScene.add(new three.AmbientLight(0x9fc3d9, 1.45));
        const keyLight = new three.DirectionalLight(0xe9f3ff, 2.3);
        keyLight.position.set(-4, 5, 7);
        renderScene.add(keyLight);
        const rimLight = new three.PointLight(0x3c9fca, 20, 12);
        rimLight.position.set(3.2, 1.5, -2.2);
        renderScene.add(rimLight);
        const warmLight = new three.PointLight(0xe2ad5c, 10, 9);
        warmLight.position.set(-2.6, -1.7, 3);
        renderScene.add(warmLight);

        const world = new three.Group();
        world.position.x = centerX + sceneOffsetX;
        renderScene.add(world);

        const globe = new three.Group();
        globe.rotation.y = 2.02;
        globe.position.y = 0.02;
        world.add(globe);

        const earthTexture = createWorldTexture(three);
        earthTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        const earth = new three.Mesh(
          new three.SphereGeometry(1.72, 72, 56),
          new three.MeshStandardMaterial({
            map: earthTexture,
            metalness: 0.16,
            roughness: 0.72,
          })
        );
        globe.add(earth);

        const clouds = new three.Mesh(
          new three.SphereGeometry(1.765, 56, 44),
          new three.MeshBasicMaterial({
            map: createCloudTexture(three),
            color: 0xc5d9df,
            transparent: true,
            opacity: 0.62,
            depthWrite: false,
          })
        );
        globe.add(clouds);

        const grid = new three.LineSegments(
          createGridGeometry(three, 1.735),
          new three.LineBasicMaterial({
            color: 0x82c9dc,
            transparent: true,
            opacity: 0.22,
          })
        );
        globe.add(grid);

        const atmosphere = new three.Mesh(
          new three.SphereGeometry(1.84, 48, 36),
          new three.MeshBasicMaterial({
            color: 0x5caec3,
            transparent: true,
            opacity: 0.12,
            side: three.BackSide,
          })
        );
        globe.add(atmosphere);

        const wallPoints = [
          [40.4, 102.2], [40.1, 106.3], [40.7, 109.5],
          [40.3, 112.8], [40.8, 115.1], [40.4, 117.8],
        ] as const;
        const wallCurve = new three.CatmullRomCurve3(
          wallPoints.map(([latitude, longitude]) =>
            pointOnGlobe(three, latitude, longitude, 1.75)
          )
        );
        globe.add(
          new three.Mesh(
            new three.TubeGeometry(wallCurve, 80, 0.016, 5, false),
            new three.MeshBasicMaterial({ color: 0xe8c36c })
          )
        );
        const towerGeometry = new three.BoxGeometry(0.048, 0.052, 0.045);
        const towerMaterial = new three.MeshStandardMaterial({
          color: 0xc29a56,
          emissive: 0x4b3214,
          roughness: 0.56,
        });
        wallPoints.forEach(([latitude, longitude], index) => {
          if (index % 2 !== 0) return;
          const point = pointOnGlobe(three, latitude, longitude, 1.79);
          const tower = new three.Mesh(towerGeometry, towerMaterial);
          tower.position.copy(point);
          tower.quaternion.setFromUnitVectors(
            new three.Vector3(0, 1, 0),
            point.clone().normalize()
          );
          globe.add(tower);
        });

        const beacons = [
          { latitude: 39.9, longitude: 116.4 },
          { latitude: 31.2, longitude: 121.5 },
          { latitude: 30.3, longitude: 120.2 },
          { latitude: 45.8, longitude: 126.5 },
        ];
        const beaconMaterial = new three.MeshBasicMaterial({ color: 0xf2cc79 });
        beacons.forEach(({ latitude, longitude }, index) => {
          const beacon = new three.Mesh(
            new three.SphereGeometry(index === 0 ? 0.042 : 0.027, 12, 10),
            beaconMaterial
          );
          beacon.position.copy(pointOnGlobe(three, latitude, longitude, 1.79));
          globe.add(beacon);
        });

        const routes = [
          createRoute(three, { latitude: 51.5, longitude: -0.1 }, beacons[0]),
          createRoute(three, { latitude: 30, longitude: 31.2 }, beacons[1]),
          createRoute(three, { latitude: -1.3, longitude: 36.8 }, beacons[2]),
        ];
        const markerMaterial = new three.MeshBasicMaterial({ color: 0xf3d28a });
        const markers = routes.map((curve, index) => {
          globe.add(
            new three.Mesh(
              new three.TubeGeometry(curve, 56, 0.006, 4, false),
              new three.MeshBasicMaterial({
                color: index === 1 ? 0x71cde0 : 0x5297b3,
                transparent: true,
                opacity: 0.5,
              })
            )
          );
          const marker = new three.Mesh(
            new three.SphereGeometry(0.028, 8, 8),
            markerMaterial
          );
          globe.add(marker);
          return { curve, marker, offset: index / routes.length };
        });

        const frameInterval = lowPower ? 1000 / 30 : 1000 / 60;
        const orbit = new three.Group();
        const goldTrack = new three.Group();
        goldTrack.rotation.set(0.8, 0.1, 0.2);
        const orbitMaterial = new three.MeshBasicMaterial({
          color: 0xe0bd71,
          transparent: true,
          opacity: 0.36,
        });
        const ringA = new three.Mesh(new three.TorusGeometry(2.18, 0.009, 6, 160), orbitMaterial);
        goldTrack.add(ringA);
        const goldSatellite = new three.Group();
        goldSatellite.position.set(2.18, 0, 0);
        const satelliteGlow = new three.Mesh(
          new three.SphereGeometry(0.09, 12, 10),
          new three.MeshBasicMaterial({
            color: 0xe4c477,
            transparent: true,
            opacity: 0.2,
          })
        );
        const satelliteCore = new three.Mesh(
          new three.SphereGeometry(0.035, 10, 8),
          new three.MeshBasicMaterial({ color: 0xf3d898 })
        );
        goldSatellite.add(satelliteGlow, satelliteCore);
        goldTrack.add(goldSatellite);
        orbit.add(goldTrack);

        const blueTrack = new three.Group();
        blueTrack.rotation.set(1.2, -0.55, -0.25);
        const ringB = new three.Mesh(
          new three.TorusGeometry(2.42, 0.006, 6, 160),
          new three.MeshBasicMaterial({
            color: 0x80bfd0,
            transparent: true,
            opacity: 0.2,
          })
        );
        blueTrack.add(ringB);
        const blueSatellite = new three.Mesh(
          new three.SphereGeometry(0.026, 8, 8),
          new three.MeshBasicMaterial({ color: 0xa2dbe3 })
        );
        blueSatellite.position.set(-2.42, 0, 0);
        blueTrack.add(blueSatellite);
        orbit.add(blueTrack);
        world.add(orbit);

        const pagoda = addPagoda(three, world);
        pagoda.position.set(-2.85, -1.52, 0.15);
        pagoda.rotation.y = -0.35;
        pagoda.scale.setScalar(0.82);

        const cap = addGraduationCap(three, world);
        cap.position.set(3.15, 1.48, 0.15);
        cap.rotation.set(0.18, -0.25, -0.13);
        cap.scale.setScalar(0.9);

        const books = addBooks(three, world);
        books.position.set(3.18, -1.52, 0.45);
        books.rotation.set(0.18, 0.28, 0.2);

        const certificate = addCertificate(three, world);
        certificate.position.set(-2.92, 1.48, -0.15);
        certificate.rotation.set(0.16, 0.22, -0.16);
        certificate.scale.setScalar(0.8);

        const floaters: FloatingObject[] = [
          { group: pagoda, height: pagoda.position.y, phase: 0.3, rotation: 0.08 },
          { group: cap, height: cap.position.y, phase: 1.8, rotation: 0.16 },
          { group: books, height: books.position.y, phase: 2.7, rotation: -0.08 },
          { group: certificate, height: certificate.position.y, phase: 4.2, rotation: 0.09 },
        ];

        const particleCount = lowPower ? 100 : 220;
        const particlePositions = new Float32Array(particleCount * 3);
        for (let index = 0; index < particleCount; index += 1) {
          particlePositions[index * 3] = Math.sin(index * 127.1) * 5.2;
          particlePositions[index * 3 + 1] = Math.cos(index * 87.7) * 3.1;
          particlePositions[index * 3 + 2] = Math.sin(index * 17.3) * 4.2 - 0.4;
        }
        const particleGeometry = new three.BufferGeometry();
        particleGeometry.setAttribute(
          'position',
          new three.BufferAttribute(particlePositions, 3)
        );
        const stars = new three.Points(
          particleGeometry,
          new three.PointsMaterial({
            color: 0xd5c18b,
            size: lowPower ? 0.025 : 0.032,
            transparent: true,
            opacity: 0.56,
            sizeAttenuation: true,
          })
        );
        world.add(stars);

        const resize = () => {
          const width = Math.max(canvas.clientWidth, 1);
          const height = Math.max(canvas.clientHeight, 1);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer?.setSize(width, height, false);
        };
        resize();
        if (typeof ResizeObserver !== 'undefined') {
          observer = new ResizeObserver(resize);
          observer.observe(canvas);
        } else {
          window.addEventListener('resize', resize);
        }

        setUnavailable(false);
        setFallbackMessage(null);
        let pointerX = 0;
        let pointerY = 0;
        let currentPointerX = 0;
        let currentPointerY = 0;

        const onPointerMove = (event: PointerEvent) => {
          const rect = canvas.getBoundingClientRect();
          pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.32;
          pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.2;
        };
        canvas.addEventListener('pointermove', onPointerMove, { passive: true });

        const render = (time: number) => {
          if (cancelled || document.hidden) return;
          if (
            !reducedMotionRef.current &&
            previousTime !== 0 &&
            time - previousTime < frameInterval
          ) {
            animationFrame = window.requestAnimationFrame(render);
            return;
          }
          const elapsed = time / 1000;
          const delta = previousTime === 0 ? 0 : Math.min((time - previousTime) / 1000, 0.05);
          previousTime = time;

          if (!reducedMotionRef.current) {
            globe.rotation.y += delta * 0.12;
            clouds.rotation.y += delta * 0.008;
            orbit.rotation.y -= delta * 0.045;
            orbit.rotation.z += delta * 0.018;
            goldTrack.rotation.y += delta * 0.045;
            blueTrack.rotation.y -= delta * 0.032;
            currentPointerX += (pointerX - currentPointerX) * 0.025;
            currentPointerY += (pointerY - currentPointerY) * 0.025;
            world.rotation.y = currentPointerX + Math.sin(elapsed * 0.16) * 0.035;
            camera.position.x += (centerX + currentPointerX - camera.position.x) * 0.018;
            camera.position.y += (currentPointerY + Math.sin(elapsed * 0.2) * 0.08 - camera.position.y) * 0.02;
            camera.position.z += (cameraDistance + Math.sin(elapsed * 0.12) * 0.16 - camera.position.z) * 0.012;
            camera.lookAt(centerX + Math.sin(elapsed * 0.12) * 0.08, 0, 0);

            floaters.forEach(({ group, height, phase, rotation }) => {
              group.position.y = height + Math.sin(elapsed * 0.62 + phase) * 0.11;
              group.rotation.y += delta * rotation;
            });
            markers.forEach(({ curve, marker, offset }) => {
              marker.position.copy(curve.getPointAt((elapsed * 0.075 + offset) % 1));
            });
            stars.rotation.y += delta * 0.006;
          }

          renderer?.render(renderScene, camera);
          if (!reducedMotionRef.current) animationFrame = window.requestAnimationFrame(render);
        };

        animationModeRef.current = (reducedMotion) => {
          if (reducedMotion) {
            window.cancelAnimationFrame(animationFrame);
            animationFrame = 0;
            render(performance.now());
          } else if (!document.hidden && animationFrame === 0) {
            animationFrame = window.requestAnimationFrame(render);
          }
        };

        const onVisibilityChange = () => {
          window.cancelAnimationFrame(animationFrame);
          animationFrame = 0;
          if (!document.hidden && !reducedMotionRef.current) {
            animationFrame = window.requestAnimationFrame(render);
          } else if (!document.hidden) {
            render(performance.now());
          }
        };
        document.addEventListener('visibilitychange', onVisibilityChange);
        if (reducedMotionRef.current) render(performance.now());
        else animationFrame = window.requestAnimationFrame(render);

        const handleContextLost = (event: Event) => {
          event.preventDefault();
          window.cancelAnimationFrame(animationFrame);
          setFallback('The 3D scene is unavailable in this browser. The scholarship assistant preview is still available.');
        };
        canvas.addEventListener('webglcontextlost', handleContextLost);

        return () => {
          window.cancelAnimationFrame(animationFrame);
          document.removeEventListener('visibilitychange', onVisibilityChange);
          animationModeRef.current = () => {};
          canvas.removeEventListener('pointermove', onPointerMove);
          canvas.removeEventListener('webglcontextlost', handleContextLost);
          window.removeEventListener('resize', resize);
          observer?.disconnect();
          if (scene) disposeScene(three, scene);
          renderer?.dispose();
          renderer?.forceContextLoss();
        };
      } catch (error: unknown) {
        renderer?.dispose();
        const message =
          error instanceof Error && error.message.includes('WebGL')
            ? 'WebGL is unavailable in this browser. The scholarship assistant preview is still available.'
            : 'The 3D scene could not be loaded. The scholarship assistant preview is still available.';
        setFallback(message);
      }
      return undefined;
    };

    let teardown: (() => void) | undefined;
    void initialize().then((cleanup) => {
      teardown = cleanup;
      if (cancelled) cleanup?.();
    });

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, []);

  return (
    <>
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        {unavailable ? (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_48%,rgba(54,128,157,0.28),transparent_42%),radial-gradient(ellipse_at_68%_48%,rgba(10,21,37,0.1),#03050C_76%)]" />
        ) : null}
      </div>
      {fallbackMessage ? (
        <p className="sr-only" role="status">
          {fallbackMessage}
        </p>
      ) : null}
    </>
  );
}
