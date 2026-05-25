import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function Model() {
  const modelRef = useRef();

  useFrame((state) => {
    if (modelRef.current) {
      modelRef.current.rotation.y += 0.005;
      // Modern time tracking parameter fix
      const time = state.clock.elapsedTime;
      modelRef.current.position.y = Math.sin(time) * 0.12;
    }
  });

  return (
    <mesh ref={modelRef}>
      <sphereGeometry args={[1.6, 36, 36]} />
      <meshStandardMaterial 
        color="#22d3ee" 
        wireframe={true} 
        transparent={true}
        opacity={0.6}
      />
    </mesh>
  );
}

export default function ModelCanvas() {
  return (
    <div style={{ width: "100%", height: "500px" }}>
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 5, 2]} intensity={2.5} color="#22d3ee" />
        <pointLight position={[-3, -5, -2]} intensity={1.5} color="#0891b2" />
        
        <Suspense fallback={null}>
          <Model />
        </Suspense>
        
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}