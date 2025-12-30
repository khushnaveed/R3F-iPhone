// React Three Fiber - React renderer for Three.js
import { Canvas } from '@react-three/fiber'
// React Three Drei - Useful helpers and abstractions for R3F
import { OrbitControls } from '@react-three/drei'
// React core
import React from 'react'
// Leva - GUI controls library for real-time parameter tweaking
import { Leva, useControls } from 'leva'
// Custom iPhone 3D model component
import Iphone from './components/Iphone.jsx'
// React Responsive - Media query hooks for responsive design
import { useMediaQuery } from 'react-responsive'

/**
 * Main App Component
 * 
 * Renders a 3D iPhone model in a Three.js scene with:
 * - Interactive controls via Leva GUI
 * - Responsive scaling for mobile devices
 * - Camera controls for orbit navigation
 * - Multiple light sources for proper 3D rendering
 */
function App() {

  /**
   * Leva Controls - Real-time parameter adjustment panel
   * 
   * Creates a GUI panel labeled "Iphone" with sliders for:
   * - rotationX: Rotation around X-axis (0 to 2π radians = 0° to 360°)
   * - rotationY: Rotation around Y-axis (default 3.72 ≈ 213° for initial orientation)
   * - rotationZ: Rotation around Z-axis (0 to 2π radians)
   * - scale: Model scale factor (0.1 to 2x, default 0.89)
   * 
   * All controls update in real-time as you drag the sliders
   */
  const { rotationX, rotationY, rotationZ, scale } = useControls('Iphone', {
    rotationX: { value: 0, min: 0, max: Math.PI * 2, step: 0.01 },
    rotationY: { value: 3.72, min: 0, max: Math.PI * 2, step: 0.01 },
    rotationZ: { value: 0, min: 0, max: Math.PI * 2, step: 0.01 },
    scale: { value: 0.89, min: 0.1, max: 2, step: 0.01 }
  });

  /**
   * Responsive Design - Detect mobile devices
   * 
   * Returns true if viewport width is 768px or less
   * Used to adjust iPhone model scale for better mobile viewing
   */
  const isMobile = useMediaQuery({maxWidth:768})

  return (
    // Full-screen black background container
    <div className='w-full h-screen bg-black'>
      {/* Leva GUI Panel - Portal renders it outside React tree for better performance */}
      <Leva portal/>
      
      {/* React Three Fiber Canvas - The 3D scene container */}
      <Canvas>
        {/* Perspective Camera - Default camera positioned 30 units back on Z-axis */}
        <perspectiveCamera makeDefault position={[0, 0, 30]}/>
        
        {/* Ambient Light - Soft, uniform lighting from all directions (fills shadows) */}
        <ambientLight intensity={1} />
        
        {/* Directional Light - Simulates sunlight, creates shadows and highlights */}
        <directionalLight position={[10, 10, 10]} intensity={0.5}/>
        
        {/* Point Light - Omnidirectional light source, adds depth and dimension */}
        <pointLight position={[10, 10, 10]} />
        
        {/* Orbit Controls - Allows user to rotate, zoom, and pan the camera around the scene */}
        <OrbitControls />
        
        {/* iPhone 3D Model - Conditionally scaled: smaller on mobile (0.4) or use Leva control value */}
        <Iphone 
          scale={isMobile ? 0.4 : scale} 
          rotation={[rotationX, rotationY, rotationZ]}
        />
      </Canvas>
    </div>
  )
}

export default App