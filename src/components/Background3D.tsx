import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleBackground = () => {
  const ref = useRef<THREE.Points>(null!);

  const points = useMemo(() => {
    const p = new Float32Array(8000 * 3);
    const c = new Float32Array(8000 * 3);
    const colors = [new THREE.Color("#2563eb"), new THREE.Color("#60a5fa"), new THREE.Color("#ffffff")];

    for (let i = 0; i < 8000; i++) {
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      const distance = 1.5 + Math.random() * 0.5;
      p[i * 3] = distance * Math.sin(phi) * Math.cos(theta);
      p[i * 3 + 1] = distance * Math.sin(phi) * Math.sin(theta);
      p[i * 3 + 2] = distance * Math.cos(phi);

      const color = colors[Math.floor(Math.random() * colors.length)];
      c[i * 3] = color.r;
      c[i * 3 + 1] = color.g;
      c[i * 3 + 2] = color.b;
    }
    return { positions: p, colors: c };
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 20;
      ref.current.rotation.y -= delta / 25;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={points.positions} colors={points.colors} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          vertexColors
          size={0.003}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.6}
        />
      </Points>
    </group>
  );
};

const Background3D = () => {
  return (
    <div className="fixed inset-0 z-[-1] bg-primary">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <ParticleBackground />
      </Canvas>
    </div>
  );
};

export default Background3D;
