import { Box, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { fshader, fshader1, vshader } from './shader'
import React from 'react'


const BoxShaded = ({position,shader}:{position:[number,number,number],shader:[string,string]}) => {
  const [rgb,Srgb]=React.useState<[number,number,number]>([0,0,0])
  window.addEventListener('mousemove',(e)=>{
    setTimeout(() => {
    Srgb(()=>[e.clientX,e.clientY,e.clientX*e.clientY])  
    }, 0);
    
  })
  const shaderMateril =React.useMemo(()=>new THREE.ShaderMaterial({
    fragmentShader:shader[1],
    vertexShader:shader[0],
    transparent:true,
    uniforms:{
      r:{
        value:Math.cos(rgb[0])
      },
      g:{
        value:Math.tan(rgb[1])
      },
      b:{
        value:Math.sin(rgb[2])
      }
    }
  }),[...rgb])
  return (
    <Box args={[1, 1, 1]} position={[...position]} material={shaderMateril}>
    </Box>
  )
}

const App = () => {

  return (
    <Canvas style={{ height: '100vh', width: '100vw', background: 'black' }} performance={{ max: 100 }}>
      <BoxShaded position={[0,0,0]}  shader={[vshader,fshader]}/>
      <BoxShaded position={[0,0,-1]} shader={[vshader,fshader1]}/>

      <ambientLight intensity={1} />
      <OrbitControls />
    </Canvas>
  )
}

export default App
