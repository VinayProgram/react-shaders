import { Box, OrbitControls } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { fshader, fshader1, vshader } from './shader'


const BoxShaded = ({position,shader}:{position:[number,number,number],shader:[string,string]}) => {
  
  const shaderMateril =new THREE.ShaderMaterial({
    fragmentShader:shader[1],
    vertexShader:shader[0],
    transparent:true,
    uniforms:{
      r:{
        value:0
      }
    }
  })
  useFrame(()=>{
    shaderMateril.uniforms.r.value+=0.1
  })
  return (
    <Box args={[1, 1, 1]} position={[...position]}  material={shaderMateril}>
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
