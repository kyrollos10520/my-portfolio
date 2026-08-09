// src/three/canvas/SceneLights.jsx
// Better lighting tuned for 3D character — needs shadows + rim light

export function SceneLights() {
  return (
    <>
      {/* Ambient: very dark base */}
      <ambientLight intensity={0.2} color="#1a1a2e" />

      {/* Key light: front-left, warm */}
      <directionalLight
        position={[3, 5, 4]}
        intensity={2.2}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />

      {/* Fill light: opposite side, cooler */}
      <directionalLight position={[-4, 2, 3]} intensity={0.6} color="#4060c0" />

      {/* Rim light: behind character — outlines the silhouette */}
      <directionalLight position={[0, 2, -5]} intensity={1.2} color="#FF6B2B" />

      {/* Ground bounce: warm from below */}
      <pointLight position={[0, -1.5, 2]} intensity={0.5} color="#FF6B2B" distance={8} decay={2} />

      {/* Cyan accent: left side for cyberpunk feel */}
      <pointLight position={[-4, 1, 2]} intensity={0.4} color="#00C8FF" distance={10} decay={2} />

      {/* Top spot on character */}
      <spotLight
        position={[0, 6, 2]}
        angle={0.35}
        penumbra={0.6}
        intensity={1.5}
        color="#ffffff"
        castShadow={false}
        target-position={[0, 0, 0]}
      />
    </>
  )
}
