import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Interactive 360° Smoked-Clay & Translucent Optical Glass Sculpture Hero Stage
 * Composite three-dimensional architectural forms: sculpted clay arches, swept monoliths,
 * and nested frosted smoked glass vessels rotating smoothly on mouse & touch drag.
 * Rendered full-bleed into the dark smoked hero without framing boxes or distraction.
 */
export function Sculpture3DHero() {
  const containerRef = useRef<HTMLDivElement | null>(null);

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
    renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.touchAction = "pan-y";

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 680;
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#141519");
    scene.fog = new THREE.FogExp2("#141519", 0.075);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 45);
    camera.position.set(0, 0.25, 7.6);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv, 0.05).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.68;

    // Subtle atmospheric sculptural studio lighting (veiled dark smoked mood)
    const ambient = new THREE.AmbientLight("#D6D1C8", 0.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight("#EFEAE0", 1.85);
    keyLight.position.set(4.5, 5.5, 4.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#6B77B5", 1.35);
    rimLight.position.set(-5.0, 2.5, -3.5);
    scene.add(rimLight);

    const warmUnderLight = new THREE.PointLight("#9E2534", 1.15, 14);
    warmUnderLight.position.set(2.4, -2.6, 2.2);
    scene.add(warmUnderLight);

    // Materials: Smoked matte clay & translucent frosted architectural glass
    const smokedClayMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#6B665E"),
      roughness: 0.86,
      metalness: 0.04,
    });

    const warmClayMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#9B9386"),
      roughness: 0.78,
      metalness: 0.06,
    });

    const deepBasaltMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#2D2F38"),
      roughness: 0.62,
      metalness: 0.18,
    });

    const frostedGlassMat = isSoftwareGl
      ? new THREE.MeshPhysicalMaterial({
          color: new THREE.Color("#C9CFD8"),
          roughness: 0.18,
          metalness: 0.05,
          transparent: true,
          opacity: 0.34,
          depthWrite: false,
        })
      : new THREE.MeshPhysicalMaterial({
          color: new THREE.Color("#D8DDE6"),
          roughness: 0.15,
          metalness: 0.0,
          transmission: 0.84,
          thickness: 1.5,
          ior: 1.48,
          transparent: true,
          opacity: 0.92,
        });

    const tintedGlassMat = isSoftwareGl
      ? new THREE.MeshPhysicalMaterial({
          color: new THREE.Color("#9A8490"),
          roughness: 0.22,
          metalness: 0.05,
          transparent: true,
          opacity: 0.28,
          depthWrite: false,
        })
      : new THREE.MeshPhysicalMaterial({
          color: new THREE.Color("#B495A0"),
          roughness: 0.2,
          metalness: 0.0,
          transmission: 0.78,
          thickness: 1.1,
          ior: 1.52,
          transparent: true,
          opacity: 0.88,
        });

    // Composite organic sculpture group (zero unrelated props)
    const sculptureRoot = new THREE.Group();
    scene.add(sculptureRoot);

    const seg = isSoftwareGl ? 24 : 56;
    const radSeg = isSoftwareGl ? 16 : 36;

    // 1. Monumental asymmetrical outer clay arch
    const archCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.38, -1.75, 0.22),
      new THREE.Vector3(-1.42, 0.35, 0.15),
      new THREE.Vector3(-0.32, 1.72, -0.08),
      new THREE.Vector3(1.12, 1.38, -0.25),
      new THREE.Vector3(1.48, -0.45, -0.18),
      new THREE.Vector3(1.22, -1.85, 0.12),
    ]);
    const archGeo = new THREE.TubeGeometry(archCurve, seg, 0.31, radSeg, false);
    const archMesh = new THREE.Mesh(archGeo, smokedClayMat);
    sculptureRoot.add(archMesh);

    // 2. Sculpted inner clay ribbon coil wrapping across negative space
    const ribbonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.95, -1.15, -0.55),
      new THREE.Vector3(-0.35, -0.2, 0.72),
      new THREE.Vector3(0.75, 0.72, 0.48),
      new THREE.Vector3(0.45, -0.82, -0.64),
      new THREE.Vector3(-0.62, -1.45, 0.35),
    ]);
    const ribbonGeo = new THREE.TubeGeometry(ribbonCurve, seg, 0.16, radSeg, false);
    const ribbonMesh = new THREE.Mesh(ribbonGeo, warmClayMat);
    sculptureRoot.add(ribbonMesh);

    // 3. Fluted honed basalt plinth cylinder & anchor pedestal
    const plinthGeo = new THREE.CylinderGeometry(1.72, 1.88, 0.28, seg);
    const plinthMesh = new THREE.Mesh(plinthGeo, deepBasaltMat);
    plinthMesh.position.set(0, -1.96, 0);
    sculptureRoot.add(plinthMesh);

    const upperDiscGeo = new THREE.CylinderGeometry(1.06, 1.12, 0.16, seg);
    const upperDisc = new THREE.Mesh(upperDiscGeo, smokedClayMat);
    upperDisc.position.set(0.1, -1.72, 0.04);
    sculptureRoot.add(upperDisc);

    // 4. Frosted optical glass monolith disk tilted calmly through the arch
    const glassDiscGeo = new THREE.CylinderGeometry(1.14, 1.14, 0.14, seg);
    const glassDisc = new THREE.Mesh(glassDiscGeo, frostedGlassMat);
    glassDisc.position.set(-0.08, 0.18, 0.08);
    glassDisc.rotation.set(Math.PI * 0.44, 0.28, -0.18);
    sculptureRoot.add(glassDisc);

    // 5. Secondary nested translucent smoked-glass sphere & subtle clay torus orbit
    const sphereGeo = new THREE.SphereGeometry(0.54, seg, seg);
    const glassSphere = new THREE.Mesh(sphereGeo, tintedGlassMat);
    glassSphere.position.set(0.46, 0.42, 0.36);
    sculptureRoot.add(glassSphere);

    const carvedTorusGeo = new THREE.TorusGeometry(0.68, 0.095, radSeg, seg);
    const carvedTorus = new THREE.Mesh(carvedTorusGeo, warmClayMat);
    carvedTorus.position.set(-0.42, -0.58, 0.44);
    carvedTorus.rotation.set(1.05, 0.45, 0.22);
    sculptureRoot.add(carvedTorus);

    // Subtle atmospheric orientation
    sculptureRoot.rotation.set(0.08, -0.32, 0);

    // Interactive 360° pointer & touch orbit rotation with smooth velocity damping
    let targetRotY = -0.32;
    let targetRotX = 0.08;
    let currentRotY = -0.32;
    let currentRotX = 0.08;
    let velY = 0;
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let pointerDownRotY = 0;
    let pointerDownRotX = 0;

    const canvas = renderer.domElement;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      pointerDownRotY = targetRotY;
      pointerDownRotX = targetRotX;
      velY = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const nextRotY = pointerDownRotY + dx * 0.0085;
      velY = nextRotY - targetRotY;
      targetRotY = nextRotY;
      targetRotX = Math.max(-0.55, Math.min(0.62, pointerDownRotX + dy * 0.0045));
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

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
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      if (!isDragging) {
        // Gentle idle studio turntable drift + smooth inertia glide after release
        targetRotY += velY + dt * 0.14;
        velY *= 0.92;
      }

      currentRotY += (targetRotY - currentRotY) * 0.09;
      currentRotX += (targetRotX - currentRotX) * 0.09;

      sculptureRoot.rotation.y = currentRotY;
      sculptureRoot.rotation.x = currentRotX;
      sculptureRoot.position.y = Math.sin(elapsed * 0.7) * 0.07;

      // Inner kinetic glass breathing subtly out of phase
      glassDisc.rotation.z = -0.18 + Math.sin(elapsed * 0.55) * 0.05;
      glassSphere.position.y = 0.42 + Math.cos(elapsed * 0.8) * 0.04;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("resize", onResize);

      archGeo.dispose();
      ribbonGeo.dispose();
      plinthGeo.dispose();
      upperDiscGeo.dispose();
      glassDiscGeo.dispose();
      sphereGeo.dispose();
      carvedTorusGeo.dispose();
      smokedClayMat.dispose();
      warmClayMat.dispose();
      deepBasaltMat.dispose();
      frostedGlassMat.dispose();
      tintedGlassMat.dispose();
      roomEnv.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 360 degree clay and frosted glass studio sculpture"
      className="w-full h-full cursor-grab active:cursor-grabbing opacity-58 transition-opacity duration-500"
    />
  );
}
