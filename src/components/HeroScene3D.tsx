import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// Pre-allocated scratch helpers to prevent GC inside the animation loop
const _dummy = new THREE.Object3D();
const _tempVec = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererStr = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return true;
  }
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.28, 'rgba(130, 224, 255, 0.85)');
    gradient.addColorStop(0.65, 'rgba(22, 119, 255, 0.28)');
    gradient.addColorStop(1, 'rgba(5, 7, 11, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function generateFibonacciSpherePoints(count: number, radius: number): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    points.push(new THREE.Vector3(x * radius, y * radius, z * radius));
  }
  return points;
}

function FallbackOrbitalVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(0,217,255,0.28),rgba(22,119,255,0.16)_42%,rgba(5,7,11,0)_74%)]" />
        <div className="absolute inset-4 rounded-full border border-[#1677FF]/35 ambient-orbit-slow" />
        <div
          className="absolute inset-10 rounded-full border border-[#00D9FF]/30 ambient-orbit-reverse"
          style={{ transform: 'rotateX(65deg) rotateY(18deg)' }}
        />
        <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full border border-[#1677FF]/45 bg-[radial-gradient(circle_at_30%_30%,rgba(22,119,255,0.35),rgba(10,16,32,0.92)_68%)] shadow-[0_0_80px_rgba(22,119,255,0.26)]">
          <svg viewBox="0 0 200 200" className="w-full h-full opacity-75">
            <ellipse cx="100" cy="100" rx="92" ry="34" fill="none" stroke="#00D9FF" strokeWidth="0.7" />
            <ellipse cx="100" cy="100" rx="92" ry="66" fill="none" stroke="#1677FF" strokeWidth="0.7" />
            <ellipse cx="100" cy="100" rx="36" ry="92" fill="none" stroke="#1677FF" strokeWidth="0.7" />
            <ellipse cx="100" cy="100" rx="68" ry="92" fill="none" stroke="#00D9FF" strokeWidth="0.7" />
            <circle cx="48" cy="72" r="2.6" fill="#00D9FF" />
            <circle cx="144" cy="64" r="2.2" fill="#1677FF" />
            <circle cx="132" cy="142" r="2.5" fill="#00D9FF" />
            <circle cx="64" cy="134" r="2" fill="#1677FF" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function HeroScene3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x05070b, 0);

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070b, 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.3, isMobile ? 9.2 : 7.8);

    // Procedural studio environment map for crisp metallic and glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced lighting rig with warm-white key and cool cyber fill/rim
    const hemiLight = new THREE.HemisphereLight(0x88c8ff, 0x050814, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xeef6ff, 1.85);
    keyLight.position.set(5.5, 6, 5.5);
    scene.add(keyLight);

    const blueRimLight = new THREE.PointLight(0x1677ff, 14, 18, 1.6);
    blueRimLight.position.set(-4.2, -1.8, 3.2);
    scene.add(blueRimLight);

    const cyanRimLight = new THREE.PointLight(0x00d9ff, 10, 16, 1.5);
    cyanRimLight.position.set(3.8, 3.2, -2.2);
    scene.add(cyanRimLight);

    // Track disposable resources
    const disposables: { dispose: () => void }[] = [envTarget];

    // Hero composite assembly group (multi-layer 3D digital sphere)
    const assemblyGroup = new THREE.Group();
    assemblyGroup.position.set(isMobile ? 0 : 1.75, isMobile ? 0.15 : 0.08, 0);
    scene.add(assemblyGroup);

    // Layer 1: Inner obsidian faceted icosahedron core
    const innerGeo = new THREE.IcosahedronGeometry(1.02, 2);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x0a1328,
      metalness: 0.88,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.14,
      emissive: 0x061b42,
      emissiveIntensity: 0.55,
      flatShading: true,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    assemblyGroup.add(innerCore);
    disposables.push(innerGeo, innerMat);

    // Layer 2: Translucent holographic inner glass shell
    const glassShellGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const glassShellMat = new THREE.MeshPhysicalMaterial({
      color: 0x1677ff,
      metalness: 0.1,
      roughness: 0.08,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      side: THREE.DoubleSide,
      emissive: 0x0b3a8a,
      emissiveIntensity: 0.45,
    });
    const glassShell = new THREE.Mesh(glassShellGeo, glassShellMat);
    glassShell.renderOrder = 2;
    assemblyGroup.add(glassShell);
    disposables.push(glassShellGeo, glassShellMat);

    // Layer 3: Precision wireframe geodesic cage
    const cageSource = new THREE.IcosahedronGeometry(1.42, 1);
    const cageEdges = new THREE.EdgesGeometry(cageSource);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x1677ff,
      transparent: true,
      opacity: 0.48,
    });
    const cageLines = new THREE.LineSegments(cageEdges, cageMat);
    assemblyGroup.add(cageLines);
    cageSource.dispose();
    disposables.push(cageEdges, cageMat);

    // Layer 4: Outer Fibonacci network sphere (nodes via InstancedMesh + connecting edges)
    const nodeRadius = 2.02;
    const nodeCount = isMobile ? 48 : 84;
    const nodePoints = generateFibonacciSpherePoints(nodeCount, nodeRadius);

    const nodeGeo = new THREE.SphereGeometry(0.036, 10, 10);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.92,
    });
    const nodeMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const colorCyan = new THREE.Color(0x00d9ff);
    const colorBlue = new THREE.Color(0x1677ff);
    const colorWhite = new THREE.Color(0xdcf5ff);

    for (let i = 0; i < nodeCount; i++) {
      const p = nodePoints[i];
      _dummy.position.copy(p);
      const scaleVar = 0.72 + ((i * 37) % 100) / 145;
      _dummy.scale.setScalar(scaleVar);
      _dummy.updateMatrix();
      nodeMesh.setMatrixAt(i, _dummy.matrix);

      if (i % 5 === 0) nodeMesh.setColorAt(i, colorWhite);
      else if (i % 2 === 0) nodeMesh.setColorAt(i, colorCyan);
      else nodeMesh.setColorAt(i, colorBlue);
    }
    nodeMesh.instanceMatrix.needsUpdate = true;
    if (nodeMesh.instanceColor) nodeMesh.instanceColor.needsUpdate = true;
    nodeMesh.computeBoundingSphere();

    const networkGroup = new THREE.Group();
    networkGroup.add(nodeMesh);
    disposables.push(nodeGeo, nodeMat);

    // Connect nearby Fibonacci nodes with glowing electric blue/cyan chords
    const connectionPositions: number[] = [];
    const connectionColors: number[] = [];
    const threshold = isMobile ? 1.15 : 0.96;
    const thresholdSq = threshold * threshold;

    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const distSq = nodePoints[i].distanceToSquared(nodePoints[j]);
        if (distSq < thresholdSq) {
          connectionPositions.push(
            nodePoints[i].x,
            nodePoints[i].y,
            nodePoints[i].z,
            nodePoints[j].x,
            nodePoints[j].y,
            nodePoints[j].z
          );
          const t = 1 - Math.sqrt(distSq) / threshold;
          const mixColor = _tempVec.set(
            THREE.MathUtils.lerp(0.086, 0.0, t),
            THREE.MathUtils.lerp(0.467, 0.851, t),
            THREE.MathUtils.lerp(1.0, 1.0, t)
          );
          connectionColors.push(
            mixColor.x,
            mixColor.y,
            mixColor.z,
            mixColor.x,
            mixColor.y,
            mixColor.z
          );
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(connectionPositions, 3));
    lineGeo.setAttribute('color', new THREE.Float32BufferAttribute(connectionColors, 3));
    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.46,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const networkLines = new THREE.LineSegments(lineGeo, lineMat);
    networkGroup.add(networkLines);
    assemblyGroup.add(networkGroup);
    disposables.push(lineGeo, lineMat);

    // Layer 5: Precision orbital rings (gyroscope aesthetics)
    const ring1Geo = new THREE.TorusGeometry(2.58, 0.011, 12, 128);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x00d9ff,
      metalness: 0.9,
      roughness: 0.18,
      emissive: 0x00d9ff,
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 0.65,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.42, 0.28, 0);
    assemblyGroup.add(ring1);
    disposables.push(ring1Geo, ring1Mat);

    const ring2Geo = new THREE.TorusGeometry(2.92, 0.008, 12, 128);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x8db8ff,
      metalness: 0.92,
      roughness: 0.32,
      transparent: true,
      opacity: 0.42,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.34, Math.PI * 0.18, 0.4);
    assemblyGroup.add(ring2);
    disposables.push(ring2Geo, ring2Mat);

    const ring3Geo = new THREE.TorusGeometry(2.28, 0.007, 10, 96, Math.PI * 1.35);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0x1677ff,
      metalness: 0.85,
      roughness: 0.25,
      emissive: 0x1677ff,
      emissiveIntensity: 0.85,
      transparent: true,
      opacity: 0.72,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(Math.PI * 0.18, -Math.PI * 0.28, 0.2);
    assemblyGroup.add(ring3);
    disposables.push(ring3Geo, ring3Mat);

    // Floating ambient satellite particles
    const particleCount = isMobile ? 90 : 210;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 5.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.cos(phi) * 0.75;
      particlePositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 0.8;

      const isCyan = i % 3 === 0;
      particleColors[i * 3] = isCyan ? 0.0 : 0.09;
      particleColors[i * 3 + 1] = isCyan ? 0.85 : 0.47;
      particleColors[i * 3 + 2] = 1.0;
    }

    const particleTex = createSoftParticleTexture();
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.09 : 0.105,
      map: particleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    disposables.push(particleTex, particleGeo, particleMat);

    // Subtle receding digital horizon grid
    const grid = new THREE.GridHelper(32, 32, 0x1677ff, 0x0c244d);
    grid.position.set(0, -3.25, -2.5);
    const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.24;
      m.depthWrite = false;
      disposables.push(m);
    });
    scene.add(grid);
    disposables.push(grid.geometry);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax state
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Resize observer for clean layout framing
    const updateSize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const mobileNow = w < 900;
      camera.aspect = w / h;
      camera.position.z = mobileNow ? 9.4 : 7.8;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      assemblyGroup.position.x = mobileNow ? 0 : 1.85;
      assemblyGroup.position.y = mobileNow ? 0.55 : 0.08;
      assemblyGroup.scale.setScalar(mobileNow ? 0.8 : 1.0);
    };

    updateSize();
    const resizeObserver = new ResizeObserver(() => {
      updateSize();
      if (isReducedMotion) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    // Animation loop with proper software-WebGL pacing via afterDraw
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += delta;

      // Exponentially damped pointer parallax
      currentMouseX = THREE.MathUtils.damp(currentMouseX, targetMouseX, 3.2, delta);
      currentMouseY = THREE.MathUtils.damp(currentMouseY, targetMouseY, 3.2, delta);

      const baseX = window.innerWidth < 900 ? 0 : 1.85;
      const baseY = window.innerWidth < 900 ? 0.55 : 0.08;
      assemblyGroup.position.x = baseX + currentMouseX * 0.24;
      assemblyGroup.position.y = baseY + Math.sin(elapsed * 0.72) * 0.12 + currentMouseY * 0.16;

      // Independent layered rotations for rich mechanical depth
      innerCore.rotation.y += delta * 0.24;
      innerCore.rotation.x += delta * 0.11;

      glassShell.rotation.y -= delta * 0.14;
      glassShell.rotation.z += delta * 0.06;

      cageLines.rotation.y += delta * 0.12;
      cageLines.rotation.x = Math.sin(elapsed * 0.35) * 0.16;

      networkGroup.rotation.y = elapsed * 0.095 + currentMouseX * 0.28;
      networkGroup.rotation.x = currentMouseY * 0.18 + Math.sin(elapsed * 0.28) * 0.08;

      ring1.rotation.z += delta * 0.16;
      ring2.rotation.x -= delta * 0.09;
      ring2.rotation.z += delta * 0.08;
      ring3.rotation.y -= delta * 0.21;

      particles.rotation.y = elapsed * 0.025 + currentMouseX * 0.08;
      particles.rotation.x = currentMouseY * 0.04;

      // Gentle camera sway responding to cursor
      camera.position.x = currentMouseX * 0.35;
      camera.position.y = 0.3 + currentMouseY * 0.22;
      camera.lookAt(window.innerWidth < 900 ? 0 : 0.65, 0.05, 0);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (isReducedMotion) {
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return <FallbackOrbitalVisual />;
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="w-full h-full pointer-events-none select-none"
    />
  );
}
