import { useRef, useMemo, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, Ring } from '@react-three/drei';
import * as THREE from 'three';
import { PLANETS } from '../../data/planets';
import { useSolarSystemStore } from '../../store';
import type { PlanetData } from '../../types';

// === Sun Component ===
export function Sun() {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05;
    }
    if (glowRef.current) {
      glowRef.current.rotation.y -= delta * 0.02;
    }
  });

  return (
    <group>
      {/* Sun Core */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[2.5, 64, 64]} />
        <meshStandardMaterial
          color="#FFB300"
          emissive="#FF8F00"
          emissiveIntensity={2}
          roughness={1}
        />
      </mesh>
      {/* Sun Glow */}
      <mesh ref={glowRef} scale={1.15}>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshBasicMaterial
          color="#FFB300"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </mesh>
      {/* Sun light */}
      <pointLight color="#FFD54F" intensity={3} distance={100} decay={0.5} />
      <pointLight color="#FF8F00" intensity={1.5} distance={60} decay={1} />
      {/* Ambient for visibility */}
      <ambientLight intensity={0.15} />
    </group>
  );
}

// === Planet Component ===
interface PlanetProps {
  data: PlanetData;
  onSelect: (id: string) => void;
}

export function Planet({ data, onSelect }: PlanetProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const angleRef = useRef(Math.random() * Math.PI * 2);
  
  const { hoveredPlanet, setHoveredPlanet, isPaused, speedMultiplier, showLabels } = useSolarSystemStore();
  const isHovered = hoveredPlanet === data.id;

  useFrame((_, delta) => {
    if (!isPaused) {
      angleRef.current += delta * data.orbitSpeed * 0.3 * speedMultiplier;
    }

    if (groupRef.current) {
      groupRef.current.position.x = Math.cos(angleRef.current) * data.orbitRadius;
      groupRef.current.position.z = Math.sin(angleRef.current) * data.orbitRadius;
    }

    if (meshRef.current && !isPaused) {
      meshRef.current.rotation.y += delta * data.rotationSpeed * speedMultiplier;
    }
  });

  const handlePointerOver = useCallback((e: THREE.Event) => {
    e.stopPropagation();
    setHoveredPlanet(data.id);
    document.body.style.cursor = 'pointer';
  }, [data.id, setHoveredPlanet]);

  const handlePointerOut = useCallback(() => {
    setHoveredPlanet(null);
    document.body.style.cursor = 'auto';
  }, [setHoveredPlanet]);

  const handleClick = useCallback((e: THREE.Event) => {
    e.stopPropagation();
    onSelect(data.id);
  }, [data.id, onSelect]);

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        rotation={[data.tilt, 0, 0]}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <sphereGeometry args={[data.size, 32, 32]} />
        <meshStandardMaterial
          color={data.color}
          emissive={data.emissiveColor}
          emissiveIntensity={isHovered ? 1.5 : 0.3}
          roughness={0.7}
          metalness={0.2}
        />
      </mesh>

      {/* Hover Glow */}
      {isHovered && (
        <mesh scale={1.3}>
          <sphereGeometry args={[data.size, 16, 16]} />
          <meshBasicMaterial
            color={data.color}
            transparent
            opacity={0.15}
            side={THREE.BackSide}
          />
        </mesh>
      )}

      {/* Saturn's Rings */}
      {data.hasRings && (
        <mesh rotation={[Math.PI / 2.5, 0, 0]}>
          <ringGeometry args={[data.size * 1.4, data.size * 2.2, 64]} />
          <meshStandardMaterial
            color={data.ringColor || '#d4a84b'}
            emissive={data.ringColor || '#d4a84b'}
            emissiveIntensity={0.2}
            transparent
            opacity={0.6}
            side={THREE.DoubleSide}
            roughness={0.8}
          />
        </mesh>
      )}

      {/* Label */}
      {showLabels && (
        <Html
          position={[0, data.size + 0.8, 0]}
          center
          style={{
            pointerEvents: 'none',
            userSelect: 'none',
            transition: 'opacity 0.3s ease',
            opacity: isHovered ? 1 : 0.7,
          }}
        >
          <div style={{
            whiteSpace: 'nowrap',
            color: '#e8e8f0',
            fontSize: isHovered ? '13px' : '11px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: isHovered ? 600 : 400,
            textAlign: 'center',
            textShadow: '0 0 10px rgba(0,0,0,0.8)',
            padding: '2px 8px',
            background: isHovered ? 'rgba(10,10,15,0.8)' : 'transparent',
            borderRadius: '6px',
            backdropFilter: isHovered ? 'blur(8px)' : 'none',
            border: isHovered ? `1px solid ${data.color}44` : 'none',
            transition: 'all 0.3s ease',
          }}>
            <div>{data.nameRu}</div>
            {isHovered && (
              <div style={{ fontSize: '10px', color: data.color, marginTop: '2px' }}>
                {data.projectNameRu}
              </div>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}

// === Orbit Line ===
export function OrbitLine({ radius }: { radius: number }) {
  const { showOrbits } = useSolarSystemStore();
  
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 128; i++) {
      const angle = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
    }
    return pts;
  }, [radius]);

  if (!showOrbits) return null;

  return (
    <line>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length}
          array={new Float32Array(points.flatMap(p => [p.x, p.y, p.z]))}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#ffffff" transparent opacity={0.08} />
    </line>
  );
}

// === Starfield ===
export function Starfield() {
  const starsRef = useRef<THREE.Points>(null);

  const [positions, sizes] = useMemo(() => {
    const count = 3000;
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 80 + Math.random() * 200;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      sz[i] = Math.random() * 1.5 + 0.5;
    }
    return [pos, sz];
  }, []);

  useFrame((_, delta) => {
    if (starsRef.current) {
      starsRef.current.rotation.y += delta * 0.002;
    }
  });

  return (
    <points ref={starsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-size" count={sizes.length} array={sizes} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial size={0.3} color="#ffffff" transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}
