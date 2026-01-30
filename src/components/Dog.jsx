import React from 'react'
import { useThree } from '@react-three/fiber'
import { OrbitControls , useGLTF } from '@react-three/drei'
const Dog = () => {
   const model = useGLTF("/models/dog.drc.glb")
   useThree(({scene,camera,gl})=>{
    camera.position.z=0.55
   })
  return (
 
        <mesh>
            <primitive object={model.scene}  position={[0.2, -0.6, 0]} rotation={[0, Math.PI/3.9, 0]} />
            <directionalLight position={[0, 5, 5]} color="white" intensity={10} />
            <OrbitControls />
        </mesh>
    
  )
}

export default Dog
