import { useRef, useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useSolarSystemStore } from '../../store';

export default function CameraController() {
  const controlsRef = useRef<any>(null);
  const { camera } = useThree();
  const { cameraPosition, cameraTarget, setCameraPosition, setCameraTarget } = useSolarSystemStore();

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
