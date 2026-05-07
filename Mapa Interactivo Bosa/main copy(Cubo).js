//Comprobar si todo funciona correctamente
console.log('Funciona_');

//Importar la biblioteca de Three.js 
import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js'; 

//Importar el módulo de controles de órbita para movilizar el objeto 
import { OrbitControls } from 'https://unpkg.com/three@0.160.0/examples/jsm/controls/OrbitControls.js?module'; 

//Crear la escena 
const scene = new THREE.Scene();


//Crear la cámara
const camera = new THREE.PerspectiveCamera(
  //Campo de visión, relación de aspecto, plano cercano, plano lejano
  75, window.innerWidth / window.innerHeight, 0.1, 1000);


    //Posicionar la cámara
camera.position.z = 5;




  //Crear el renderizador
const renderer = new THREE.WebGLRenderer(); 
renderer.setSize(window.innerWidth, window.innerHeight); 
renderer.setAnimationLoop(animate); 
document.body.appendChild(renderer.domElement);




//Agregar controles de órbita para movilizar el objeto
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;



//Crear objeto
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);


// Acostarlo como suelo 

cube.rotation.x = -Math.PI / 3;




//Animar la escena
function animate()
{ controls.update(); 
renderer.render(scene, camera);

}