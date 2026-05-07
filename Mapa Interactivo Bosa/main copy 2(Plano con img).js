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
camera.position.set(0, 5, 8);




  //Crear el renderizador
const renderer = new THREE.WebGLRenderer(); 
renderer.setSize(window.innerWidth, window.innerHeight); 
renderer.setAnimationLoop(animate); 
document.body.appendChild(renderer.domElement);




//Agregar controles de órbita para movilizar el objeto
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;



// Cargar textura (imagen del mapa)
const textureLoader = new THREE.TextureLoader();

const texturaMapa = textureLoader.load
( 
  './assets/mapa.png', 
  () => console.log('Mapa cargado ✅'), 
  undefined, 
  (err) => console.error('Error cargando mapa ❌', err) 

);



//Crear objeto (en este caso seria un plano para representar el mapa )
const geometry = new THREE.PlaneGeometry(10, 10);

//Crear material con la textura del mapa con transparencia para que se vea el fondo debajo del mapa s
const material = new THREE.MeshBasicMaterial({ 
  map: texturaMapa,
  transparent: true
});


// Acostarlo como suelo 
const plane = new THREE.Mesh(geometry, material);

// Acostarlo como suelo
plane.rotation.x = -Math.PI / 2;

scene.add(plane);


//Animar la escena
function animate()
{ controls.update(); 
renderer.render(scene, camera);

}