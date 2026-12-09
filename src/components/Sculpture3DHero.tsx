import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";

/**
 * Generates high-resolution procedural mother-of-pearl nacre orient & micro-lustre textures
 * so zooming tightly into the pink pearl preserves organic iridescence without pixel blur.
 */
function createPearlTextures(maxAniso: number) {
  const size = 512;

  const albedoCanvas = document.createElement("canvas");
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const actx = albedoCanvas.getContext("2d");
  if (actx) {
    const grad = actx.createRadialGradient(
      size * 0.42,
      size * 0.36,
      size * 0.05,
      size * 0.5,
      size * 0.5,
      size * 0.65
    );
    grad.addColorStop(0, "#FFF4F8");
    grad.addColorStop(0.32, "#F9DAE5");
    grad.addColorStop(0.68, "#EEC0D2");
    grad.addColorStop(1, "#DFA6BD");
    actx.fillStyle = grad;
    actx.fillRect(0, 0, size, size);

    // Subtle organic mother-of-pearl bands
    for (let y = 0; y < size; y += 2) {
      const wave =
        Math.sin((y / size) * Math.PI * 14) * 0.035 +
        Math.cos((y / size) * Math.PI * 31) * 0.015;
      actx.fillStyle =
        wave > 0
          ? `rgba(255, 246, 251, ${Math.min(0.08, wave * 2).toFixed(3)})`
          : `rgba(218, 152, 180, ${Math.min(0.08, -wave * 2).toFixed(3)})`;
      actx.fillRect(0, y, size, 2);
    }
  }

  const albedoTex = new THREE.CanvasTexture(albedoCanvas);
  albedoTex.colorSpace = THREE.SRGBColorSpace;
  albedoTex.anisotropy = maxAniso;
  albedoTex.needsUpdate = true;

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext("2d");
  if (rctx) {
    rctx.fillStyle = "#222222";
    rctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 2400; i++) {
      const rx = Math.random() * size;
      const ry = Math.random() * size;
      const r = 1 + Math.random() * 5;
      const shade = 24 + Math.floor(Math.random() * 24);
      rctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      rctx.beginPath();
      rctx.arc(rx, ry, r, 0, Math.PI * 2);
      rctx.fill();
    }
  }

  const roughTex = new THREE.CanvasTexture(roughCanvas);
  roughTex.anisotropy = maxAniso;
  roughTex.needsUpdate = true;

  return { albedoTex, roughTex };
}

/**
 * Interactive 360° Surrealist Pink Pearl Ring — Hero Centerpiece
 * Composite multi-part high-jewelry 3D sculpture:
 * 1. Sculptural open asymmetrical 18k rose-gold/champagne double-ribbon ring shank
 * 2. Platinum architectural gallery bezel & slender sculptural prongs
 * 3. Luminous iridescent natural pink mother-of-pearl centerpiece with clearcoat + sheen
 * 4. Surrealist micro-pearl & pavé-accented satellite spheres orbiting gently
 * Supports mouse/touch 360° orbit rotation + zoom buttons & pinch/Alt+wheel zoom without hijacking page scroll.
 */
export function Sculpture3DHero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const zoomFnRef = useRef<((factor: number) => void) | null>(null);
  const resetFnRef = useRef<(() => void) | null>(null);
  const [interactiveZoomActive, setInteractiveZoomActive] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });

    const gl = renderer.getContext();
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const rendererStr = dbg
      ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
      : "";
    const isSoftwareGl = /swiftshader|llvmpipe|softpipe/i.test(rendererStr);

    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 680;
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#1E0C2A");
    scene.fog = new THREE.FogExp2("#1E0C2A", 0.048);

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 45);
    camera.position.set(0.35, 0.55, 6.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.055;
    controls.enablePan = false;
    controls.enableRotate = true;
    // Wheel zoom activates only when user clicks into loupe mode so regular page scroll never traps
    controls.enableZoom = false;
    controls.minDistance = 2.85;
    controls.maxDistance = 8.4;
    controls.autoRotate = !isSoftwareGl;
    controls.autoRotateSpeed = 0.72;
    controls.target.set(0, 0.05, 0);
    controls.update();
    // Preserve native vertical page scrolling on mobile while horizontal drag rotates 360°
    renderer.domElement.style.touchAction = "pan-y";

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 1.2;

    // 3-Point Warm Fine-Jewelry Studio Lighting + Plum Velvet Rim
    const ambient = new THREE.AmbientLight("#F7E6EE", 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight("#FFF4EB", 2.15);
    keyLight.position.set(4.6, 5.8, 4.4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#DF9CC4", 1.65);
    rimLight.position.set(-4.8, 3.2, -3.6);
    scene.add(rimLight);

    const plumUnderFill = new THREE.PointLight("#8A357A", 1.35, 16);
    plumUnderFill.position.set(-2.2, -3.0, 2.5);
    scene.add(plumUnderFill);

    const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const { albedoTex, roughTex } = createPearlTextures(maxAniso);

    // Materials: Iridescent Natural Pink Mother-of-Pearl + Sculpted Rose Gold & Champagne Platinum
    const pinkPearlMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#F7D4E0"),
      map: albedoTex,
      roughnessMap: roughTex,
      roughness: 0.12,
      metalness: 0.02,
      iridescence: 1.0,
      iridescenceIOR: 1.38,
      iridescenceThicknessRange: [180, 540],
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      sheen: 0.68,
      sheenColor: new THREE.Color("#FFF2F7"),
      sheenRoughness: 0.22,
      envMapIntensity: 1.35,
    });

    const roseGoldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#E5B5A4"),
      metalness: 0.96,
      roughness: 0.16,
      anisotropy: 0.85,
      anisotropyRotation: Math.PI / 4,
      clearcoat: 0.45,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.3,
    });

    const champagnePlatinumMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#E4DEE6"),
      metalness: 0.94,
      roughness: 0.14,
      anisotropy: 0.78,
      clearcoat: 0.5,
      envMapIntensity: 1.35,
    });

    const diamondAccentMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#FFFFFF"),
      metalness: 0.05,
      roughness: 0.04,
      transmission: isSoftwareGl ? 0 : 0.85,
      ior: 2.15,
      thickness: 0.3,
      iridescence: 0.85,
      clearcoat: 1.0,
    });

    // Composite Multi-Part Ring Assembly (THREE.Group)
    const ringRoot = new THREE.Group();
    scene.add(ringRoot);

    const seg = isSoftwareGl ? 28 : 64;
    const radSeg = isSoftwareGl ? 16 : 36;

    // 1. Primary sculptural open-band outer rose-gold shank
    const outerShankCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.34, 0.52, 0.18),
      new THREE.Vector3(-1.32, 0.12, 0.24),
      new THREE.Vector3(-1.26, -1.04, 0.08),
      new THREE.Vector3(0.0, -1.52, -0.05),
      new THREE.Vector3(1.26, -1.04, -0.14),
      new THREE.Vector3(1.34, 0.14, -0.18),
      new THREE.Vector3(0.42, 0.56, -0.12),
    ]);
    const outerShankGeo = new THREE.TubeGeometry(
      outerShankCurve,
      seg * 2,
      0.135,
      radSeg,
      false
    );
    const outerShankMesh = new THREE.Mesh(outerShankGeo, roseGoldMat);
    ringRoot.add(outerShankMesh);

    // 2. Intertwined champagne platinum inner sculptural ribbon hugging the ring silhouette
    const innerRibbonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.55, 0.42, 0.28),
      new THREE.Vector3(1.16, -0.18, 0.22),
      new THREE.Vector3(0.92, -1.16, 0.12),
      new THREE.Vector3(-0.08, -1.42, 0.16),
      new THREE.Vector3(-1.02, -0.96, -0.18),
      new THREE.Vector3(-1.12, 0.08, -0.22),
      new THREE.Vector3(-0.46, 0.48, -0.14),
    ]);
    const innerRibbonGeo = new THREE.TubeGeometry(
      innerRibbonCurve,
      seg * 2,
      0.068,
      radSeg,
      false
    );
    const innerRibbonMesh = new THREE.Mesh(innerRibbonGeo, champagnePlatinumMat);
    ringRoot.add(innerRibbonMesh);

    // 3. Crown gallery cradle collet supporting the pearl
    const galleryRingGeo = new THREE.TorusGeometry(0.62, 0.045, radSeg, seg);
    const galleryRing = new THREE.Mesh(galleryRingGeo, champagnePlatinumMat);
    galleryRing.position.set(0, 0.48, 0);
    galleryRing.rotation.x = Math.PI / 2;
    ringRoot.add(galleryRing);

    // 4. Four sculptural rose-gold claws cradling the pearl hemisphere
    const prongGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -0.18, 0),
        new THREE.Vector3(0.08, 0.12, 0),
        new THREE.Vector3(-0.04, 0.42, 0),
      ]),
      18,
      0.036,
      14,
      false
    );
    const prongAngles = [
      Math.PI * 0.25,
      Math.PI * 0.75,
      Math.PI * 1.25,
      Math.PI * 1.75,
    ];
    prongAngles.forEach((angle) => {
      const prong = new THREE.Mesh(prongGeo, roseGoldMat);
      prong.position.set(Math.cos(angle) * 0.62, 0.56, Math.sin(angle) * 0.62);
      prong.rotation.y = -angle;
      ringRoot.add(prong);
    });

    // 5. Centerpiece Surrealist Iridescent Pink Pearl
    const mainPearlGeo = new THREE.SphereGeometry(0.76, seg, seg);
    const mainPearl = new THREE.Mesh(mainPearlGeo, pinkPearlMat);
    mainPearl.position.set(0, 0.92, 0.02);
    ringRoot.add(mainPearl);

    // 6. Sculptural twin shoulder pearls anchored into the twist curvature
    const miniPearlGeo = new THREE.SphereGeometry(0.18, 32, 32);
    const leftShoulderPearl = new THREE.Mesh(miniPearlGeo, pinkPearlMat);
    leftShoulderPearl.position.set(-0.98, 0.42, 0.2);
    ringRoot.add(leftShoulderPearl);

    const rightShoulderPearl = new THREE.Mesh(miniPearlGeo, pinkPearlMat);
    rightShoulderPearl.scale.setScalar(0.78);
    rightShoulderPearl.position.set(0.95, 0.36, -0.18);
    ringRoot.add(rightShoulderPearl);

    // 7. Delicate pavé-cut micro accent stones around the collet & floating surreal satellite pearls
    const stoneGeo = new THREE.OctahedronGeometry(0.042, 1);
    const pavCount = 12;
    for (let i = 0; i < pavCount; i++) {
      const a = (i / pavCount) * Math.PI * 2;
      const stone = new THREE.Mesh(stoneGeo, diamondAccentMat);
      stone.position.set(Math.cos(a) * 0.63, 0.49, Math.sin(a) * 0.63);
      ringRoot.add(stone);
    }

    // Surrealist weightless floating pearl droplets in gentle orbit
    const orbitGroup = new THREE.Group();
    ringRoot.add(orbitGroup);
    const orbitPearlGeo = new THREE.SphereGeometry(0.11, 28, 28);
    const orbitSpecs = [
      { pos: [-1.75, 1.15, -0.45] as const, scale: 1.0 },
      { pos: [1.85, 0.85, 0.55] as const, scale: 0.72 },
      { pos: [1.35, -1.55, 0.65] as const, scale: 0.62 },
    ];
    const orbitMeshes = orbitSpecs.map((spec) => {
      const m = new THREE.Mesh(orbitPearlGeo, pinkPearlMat);
      m.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      m.scale.setScalar(spec.scale);
      orbitGroup.add(m);
      return m;
    });

    // Refined jewel tilt facing camera nicely
    ringRoot.rotation.set(0.18, -0.42, 0.08);
    ringRoot.position.set(0, -0.05, 0);

    // Expose programmatic zoom & reset callbacks for subtle floating controls
    zoomFnRef.current = (factor: number) => {
      const dir = new THREE.Vector3()
        .subVectors(camera.position, controls.target)
        .multiplyScalar(factor);
      const dist = dir.length();
      if (dist >= controls.minDistance && dist <= controls.maxDistance) {
        camera.position.copy(controls.target).add(dir);
        controls.update();
      }
    };
    resetFnRef.current = () => {
      camera.position.set(0.35, 0.55, 6.2);
      controls.target.set(0, 0.05, 0);
      controls.update();
    };

    const canvas = renderer.domElement;

    // Enable wheel zoom when Alt/Ctrl pressed or after clicking canvas; release on mouse leave so scrolling stays smooth
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        controls.enableZoom = true;
      }
    };
    const onMouseLeave = () => {
      controls.enableZoom = false;
      setInteractiveZoomActive(false);
    };

    canvas.addEventListener("wheel", onWheel, { passive: true });
    canvas.addEventListener("mouseleave", onMouseLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 680;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    let disposed = false;

    const animate = () => {
      if (disposed) return;
      const elapsed = clock.elapsedTime;

      // Gentle weightless levitation & surreal pearl satellite breathing
      ringRoot.position.y = -0.05 + Math.sin(elapsed * 0.72) * 0.065;
      orbitGroup.rotation.y = elapsed * 0.18;
      orbitMeshes.forEach((m, idx) => {
        m.position.y += Math.sin(elapsed * 1.1 + idx * 2.1) * 0.0012;
      });

      controls.update();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("wheel", onWheel);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", onResize);
      controls.dispose();

      outerShankGeo.dispose();
      innerRibbonGeo.dispose();
      galleryRingGeo.dispose();
      prongGeo.dispose();
      mainPearlGeo.dispose();
      miniPearlGeo.dispose();
      stoneGeo.dispose();
      orbitPearlGeo.dispose();
      albedoTex.dispose();
      roughTex.dispose();
      pinkPearlMat.dispose();
      roseGoldMat.dispose();
      champagnePlatinumMat.dispose();
      diamondAccentMat.dispose();
      roomEnv.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  // Synchronize React loupe state cleanly with wheel zoom
  const handleContainerClick = () => {
    setInteractiveZoomActive(true);
  };

  return (
    <div
      className="relative w-full h-full"
      onClick={handleContainerClick}
      onWheel={(e) => {
        if (!interactiveZoomActive && (e.ctrlKey || e.metaKey)) {
          setInteractiveZoomActive(true);
        }
      }}
    >
      <div
        ref={containerRef}
        aria-label="Interactive 360 degree surrealist pink pearl ring"
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Minimal, unboxed fine-jewelry loupe controls (Zoom In / Zoom Out / Reset) */}
      <div className="absolute bottom-5 end-5 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            zoomFnRef.current?.(0.84);
          }}
          aria-label="Yakınlaştır"
          className="w-8 h-8 flex items-center justify-center text-[#F6ECEF]/80 hover:text-white border border-white/20 bg-[#1A0A26]/70 transition-colors cursor-pointer"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            zoomFnRef.current?.(1.18);
          }}
          aria-label="Uzaklaştır"
          className="w-8 h-8 flex items-center justify-center text-[#F6ECEF]/80 hover:text-white border border-white/20 bg-[#1A0A26]/70 transition-colors cursor-pointer"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            resetFnRef.current?.();
          }}
          aria-label="Açıyı Sıfırla"
          className="w-8 h-8 flex items-center justify-center text-[#F6ECEF]/80 hover:text-white border border-white/20 bg-[#1A0A26]/70 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
