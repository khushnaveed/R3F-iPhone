import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import React from 'react'
import Iphone from './components/Iphone.jsx'

function App() {
  return (
    <div className='w-full h-screen bg-black'>
      <Canvas>
        <perspectiveCamera makeDefault position={[0, 0, 30]}/>
        <ambientLight intensity={0.5} />
        <directionalLight position= {[10, 10, 10]} intensity={0.5}/>
        <pointLight position={[10, 10, 10]} />
        <OrbitControls />
        <Iphone scale ={0.5} rotation={[0, -90 ,0]}/>
    </Canvas>
    </div>
    
  )
}

export default App