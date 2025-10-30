import { Canvas } from "@react-three/fiber";
import { OrbitControls, Plane } from "@react-three/drei";
import * as THREE from "three";
import { fragmentShader, vertexShader } from "./shader";
import { useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";

export default function App() {
  return (
    <main style={{ height: "100vh", width: "100vw" }}>
      <Canvas>
        <GenericShaderMesh
          args={[10, 10,10,10]}
          textureURL="/shaderTexture.jpg"
          fragmentShader={fragmentShader}
          vertexShader={vertexShader}
         
        />
        <OrbitControls />
      </Canvas>
    </main>
  );
}


function GenericShaderMesh({
  args = [1, 1],
  fragmentShader,
  vertexShader,
  textureURL,
}:{
  args: [number,number,number?,number?],
  fragmentShader:string,
  vertexShader:string,
  textureURL:string,
}) {
  const texture = useLoader(TextureLoader, textureURL)
  const texturee = useLoader(TextureLoader, '/tex1.jpg')

  const material = new THREE.ShaderMaterial({
    fragmentShader,
    vertexShader,
    uniforms: {
        texture1:{
            value:texture
        },
        texture2:{
          value:texturee
        }
    },
    side:THREE.DoubleSide,
  });


  return <Plane args={[...args]}  material={material}></Plane>;
}
