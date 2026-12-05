"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { buildParticleData } from "./geometry";
import { fragmentShader, vertexShader } from "./shaders";

export type SceneControls = {
  assemble: { current: number };
  morph: { current: number };
  onStats?: (s: { count: number; hover: boolean; x: number; y: number }) => void;
};

const FOV = 35;
const CAM_Z = 12;

function Particles({ assemble, morph, onStats }: SceneControls) {
  const { size, viewport, gl } = useThree();
  const mat = useRef<THREE.ShaderMaterial>(null);
  const [geo, setGeo] = useState<THREE.BufferGeometry | null>(null);
  const pointer = useRef({ ndcX: 0, ndcY: 0, active: 0, target: 0 });
  const statsT = useRef(0);

  const mobile = size.width < 700;
  const count = mobile ? 5000 : 11000;

  // visible world width at z=0
  const worldW = useMemo(() => 2 * Math.tan((FOV * Math.PI) / 360) * CAM_Z * (size.width / size.height), [size]);

  useEffect(() => {
    let alive = true;
    const lines = mobile ? ["VIJAY", "SAI."] : ["VIJAY SAI."];
    const textW = mobile ? worldW * 0.84 : Math.min(worldW * 0.86, 15);
    buildParticleData({ count, lines, worldWidth: textW }).then((d) => {
      if (!alive) return;
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(d.aText.slice(), 3));
      g.setAttribute("aText", new THREE.BufferAttribute(d.aText, 3));
      g.setAttribute("aGalaxy", new THREE.BufferAttribute(d.aGalaxy, 3));
      g.setAttribute("aScatter", new THREE.BufferAttribute(d.aScatter, 3));
      g.setAttribute("aRand", new THREE.BufferAttribute(d.aRand, 1));
      setGeo((old) => { old?.dispose(); return g; });
    });
    return () => { alive = false; };
  }, [count, mobile, worldW]);

  useEffect(() => {
    const el = gl.domElement.parentElement!.parentElement!;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.current.ndcX = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.current.ndcY = -((e.clientY - r.top) / r.height) * 2 + 1;
      pointer.current.target = 1;
    };
    const leave = () => (pointer.current.target = 0);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => { window.removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); };
  }, [gl]);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uAssemble: { value: 0 },
    uMorph: { value: 0 },
    uSize: { value: 58 },
    uPR: { value: 1 },
    uAspect: { value: 1 },
    uHover: { value: 0 },
    uMouse: { value: new THREE.Vector2(99, 99) },
    uMouseNdc: { value: new THREE.Vector2(9, 9) },
    uBone: { value: new THREE.Color("#ecebe4") },
    uAcid: { value: new THREE.Color("#c6ff3d") },
  }), []);

  useFrame((state, dt) => {
    const m = mat.current;
    if (!m) return;
    const u = m.uniforms;
    const p = pointer.current;
    p.active += (p.target - p.active) * Math.min(1, dt * 4);
    u.uTime.value = state.clock.elapsedTime;
    u.uAssemble.value = assemble.current;
    u.uMorph.value = morph.current;
    u.uPR.value = state.gl.getPixelRatio();
    u.uAspect.value = size.width / size.height;
    u.uSize.value = mobile ? 44 : 58;
    u.uHover.value = p.active;
    (u.uMouseNdc.value as THREE.Vector2).lerp(new THREE.Vector2(p.ndcX, p.ndcY), 0.25);
    (u.uMouse.value as THREE.Vector2).set((p.ndcX * viewport.width) / 2, (p.ndcY * viewport.height) / 2);

    // camera drifts with pointer, and dollies in as the galaxy forms
    const cam = state.camera;
    cam.position.x += (p.ndcX * 0.6 - cam.position.x) * 0.04;
    cam.position.y += (p.ndcY * 0.4 - cam.position.y) * 0.04;
    cam.position.z = CAM_Z - morph.current * 2.5;
    cam.lookAt(0, 0, 0);

    statsT.current += dt;
    if (onStats && statsT.current > 0.15) {
      statsT.current = 0;
      onStats({ count, hover: p.active > 0.5, x: p.ndcX, y: p.ndcY });
    }
  });

  if (!geo) return null;
  return (
    <points geometry={geo} frustumCulled={false}>
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ParticleScene(props: SceneControls & { active: boolean }) {
  return (
    <Canvas
      className="hero3d__canvas"
      camera={{ position: [0, 0, CAM_Z], fov: FOV, near: 0.1, far: 100 }}
      dpr={[1, 1.75]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      frameloop={props.active ? "always" : "never"}
    >
      <Particles {...props} />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.9} luminanceThreshold={0.15} luminanceSmoothing={0.4} mipmapBlur radius={0.7} />
      </EffectComposer>
    </Canvas>
  );
}
