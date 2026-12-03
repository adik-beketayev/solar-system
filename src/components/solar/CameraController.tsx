import { useRef, useEffect, useCallback } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { useSolarSystemStore } from '../../store';

const DEFAULT_POSITION = new THREE.Vector3(25, 18, 30);
const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);

export default function CameraController() {
  const controlsRef = useRef<any>(null);
  const { camera } = useThree();
  const { selectedPlanet, isAnimating, setIsAnimating, cameraPosition, cameraTarget, setCameraPosition, setCameraTarget } = useSolarSystemStore();

  // Set initial position from store
  useEffect(() => {
    camera.position.set(...cameraPosition);
    if (controlsRef.current) {
      controlsRef.current.target.set(...cameraTarget);
    }
  }, []);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={true}
      enableZoom={true}
      enableRotate={true}
      minDistance={5}
      maxDistance={80}
      maxPolarAngle={Math.PI * 0.85}
      minPolarAngle={Math.PI * 0.1}
      enableDamping
      dampingFactor={0.05}
      rotateSpeed={0.5}
      zoomSpeed={0.8}
      onChange={() => {
        if (controlsRef.current) {
          const pos = camera.position;
          const target = controlsRef.current.target;
          setCameraPosition([pos.x, pos.y, pos.z]);
          setCameraTarget([target.x, target.y, target.z]);
        }
      }}
    />
  );
}
