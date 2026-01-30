import React, { useEffect } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import { OrbitControls , useGLTF , useTexture , useAnimations } from '@react-three/drei'
const Dog = () => {
   const model = useGLTF("/models/dog.drc.glb")
   useThree(({scene,camera,gl})=>{
    camera.position.z=0.55
    gl.toneMapping = THREE.ReinhardToneMapping,
    gl.outputColorSpace = THREE.SRGBColorSpace
   })

   const {actions} = useAnimations(model.animations,model.scene)
   useEffect(()=>{
    actions["Take 001"].play()
   },[actions])
  //  const textures = useTexture({
  //   normalMap: "/dog_normals.jpg",
  //   sampleMap: "/matcap/mat-2.png"
  //  })

   


  const [ normalMap,sampleMatCap ] = (useTexture(["/dog_normals.jpg","/matcap/mat-2.png"])).map((texture)=>{
    texture.flipY = false;
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  })

  const [ branchMap,branchNormalMap ] = (useTexture(["/branches_diffuse.jpeg","/branches_normals.jpeg"])).map((texture)=>{
    texture.flipY = true;
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  })

  const branchMaterial = new THREE.MeshMatcapMaterial({
    normalMap: branchNormalMap,
    map: branchMap,
   })

  const dogMaterial = new THREE.MeshMatcapMaterial({
    normalMap: normalMap,
    matcap: sampleMatCap,
   })

  //  textures.normalMap.flipY = false;
  //  textures.sampleMap.colorSpace = THREE.SRGBColorSpace;

   model.scene.traverse((child) => {
      if(child.name.includes("DOG")){
        child.material = dogMaterial;
      } else {
        child.material = branchMaterial;
      }
  })
  return (
 
        <mesh>
            <primitive object={model.scene}  position={[0.2, -0.6, 0]} rotation={[0, Math.PI/3.9, 0]} />
            <directionalLight position={[0, 5, 5]} color="white" intensity={10} />
          
        </mesh>
    
  )
}

export default Dog
