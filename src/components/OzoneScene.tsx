"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/** O3 – bent molecule, O–O–O angle ≈ 116.8°. */
function Molecule() {
  const group = useRef<THREE.Group>(null);
  const angle = (116.8 / 2) * (Math.PI / 180);
  const bond = 1.55;
  const left = new THREE.Vector3(-Math.sin(angle) * bond, -Math.cos(angle) * bond, 0);
  const right = new THREE.Vector3(Math.sin(angle) * bond, -Math.cos(angle) * bond, 0);

  const atomMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#e9fbfb",
        roughness: 0.12,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        sheen: 1,
        sheenColor: new THREE.Color("#7fe3e0"),
        iridescence: 0.9,
        iridescenceIOR: 1.4,
      }),
    [],
  );
  const bondMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: "#9fe6e3", roughness: 0.25, transmission: 0.4, thickness: 0.5 }),
    [],
  );

  useFrame((state, dt) => {
    if (!group.current) return;
    group.current.rotation.y += dt * 0.25;
    const { x, y } = state.pointer;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.35 + 0.15, 0.04);
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, x * 0.25, 0.04);
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.08 + 0.45;
  });

  const bondMesh = (to: THREE.Vector3) => {
    const mid = to.clone().multiplyScalar(0.5);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().normalize());
    return (
      <mesh position={mid} quaternion={q} material={bondMat}>
        <cylinderGeometry args={[0.13, 0.13, to.length(), 32]} />
      </mesh>
    );
  };

  return (
    <group ref={group}>
      <mesh material={atomMat}>
        <sphereGeometry args={[0.82, 64, 64]} />
      </mesh>
      <mesh position={left} material={atomMat}>
        <sphereGeometry args={[0.72, 64, 64]} />
      </mesh>
      <mesh position={right} material={atomMat}>
        <sphereGeometry args={[0.72, 64, 64]} />
      </mesh>
      {bondMesh(left)}
      {bondMesh(right)}
    </group>
  );
}

function Bubbles({ count = 70 }: { count?: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const data = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        // deterministic pseudo-random so SSR/hydration never matters
        const r = (n: number) => {
          const s = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
          return s - Math.floor(s);
        };
        return {
          x: (r(1) - 0.5) * 12,
          y: (r(2) - 0.5) * 8,
          z: (r(3) - 0.5) * 5 - 2,
          s: 0.03 + r(4) * 0.09,
          v: 0.15 + r(5) * 0.35,
        };
      }),
    [count],
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    data.forEach((b, i) => {
      const y = ((b.y + t * b.v + 4) % 8) - 4;
      dummy.position.set(b.x + Math.sin(t * 0.6 + i) * 0.15, y, b.z);
      dummy.scale.setScalar(b.s);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshStandardMaterial color="#bff3f1" transparent opacity={0.55} roughness={0.2} />
    </instancedMesh>
  );
}

export default function OzoneScene() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 7.6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden="true"
    >
      <hemisphereLight args={["#e6fffd", "#0b3b3d", 1.2]} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} />
      <pointLight position={[-4, -2, 3]} intensity={18} color="#5fd6d2" />
      <Molecule />
      <Bubbles />
    </Canvas>
  );
}
