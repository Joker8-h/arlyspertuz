import { Component, type ReactNode, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { usePalette } from '@/hooks/usePalette';

const CORE_NODES: Array<[number, number, number]> = [
  [1.25, 0.65, 0.3],
  [-1.25, 0.6, 0.4],
  [0.2, -1.15, 0.8],
  [-0.3, -0.7, -1.15],
];

class ConsoleWebGLBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function OrbitCoreMesh({ accentHex }: { accentHex: string }) {
  const ref = useRef<THREE.Group>(null);
  const geometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const zero = new THREE.Vector3(0, 0, 0);
    for (const pos of CORE_NODES) {
      pts.push(zero, new THREE.Vector3(...pos));
    }
    for (let i = 0; i < CORE_NODES.length; i++) {
      const next = CORE_NODES[(i + 1) % CORE_NODES.length];
      pts.push(new THREE.Vector3(...CORE_NODES[i]), new THREE.Vector3(...next));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.35;
  });

  return (
    <group ref={ref}>
      <mesh>
        <icosahedronGeometry args={[0.45, 1]} />
        <meshStandardMaterial color={accentHex} wireframe />
      </mesh>
      <lineSegments geometry={geometry}>
        <lineBasicMaterial color="#71717a" transparent opacity={0.45} />
      </lineSegments>
      {CORE_NODES.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.16, 18, 18]} />
          <meshStandardMaterial color={i === 0 ? accentHex : '#9ba1ad'} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

export function ConsoleCoreWidget() {
  const { accentHex } = usePalette();

  return (
    <div className="h-full w-full overflow-hidden rounded-xl border border-border bg-background/70">
      <ConsoleWebGLBoundary
        fallback={
          <div className="flex h-full items-center justify-center p-4 font-mono text-xs text-accent">
            ArlysOS Core · Full Stack Ready
          </div>
        }
      >
        <Canvas camera={{ position: [0, 0, 3.8], fov: 44 }} dpr={[1, 1.5]}>
          <ambientLight intensity={0.8} />
          <pointLight position={[4, 4, 4]} intensity={1.1} />
          <OrbitCoreMesh accentHex={accentHex} />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Canvas>
      </ConsoleWebGLBoundary>
    </div>
  );
}
export default ConsoleCoreWidget;
