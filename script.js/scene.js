const $ = id => document.getElementById(id);
const SRGB = THREE.sRGBEncoding;

/* ---------- Renderer, scene, kamera ---------- */
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputEncoding = SRGB;
$('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

const persp = new THREE.PerspectiveCamera(55, innerWidth/innerHeight, .1, 100);
let ortho = null, cam = persp;
persp.position.set(6, 4.5, 9);
const orbit = new THREE.OrbitControls(cam, renderer.domElement);
orbit.enableDamping = true;
orbit.maxPolarAngle = Math.PI/2 - .02;
orbit.target.set(0, 1, 0);

const tc = new THREE.TransformControls(cam, renderer.domElement);
tc.setSize(.8);
scene.add(tc);
tc.addEventListener('dragging-changed', e => orbit.enabled = !e.value);

function fitCam(){
  const a = innerWidth/innerHeight;
  persp.aspect = a; persp.updateProjectionMatrix();
  if(ortho){ const h = 6; ortho.left=-h*a; ortho.right=h*a; ortho.top=h; ortho.bottom=-h; ortho.updateProjectionMatrix(); }
  renderer.setSize(innerWidth, innerHeight);
}
function setProj(o){
  const p = cam.position.clone();
  if(o && !ortho) ortho = new THREE.OrthographicCamera(-1,1,1,-1,.1,100);
  cam = o ? ortho : persp;
  cam.position.copy(p); orbit.object = cam; tc.camera = cam;
  fitCam(); orbit.update();
  $('proj').textContent = o ? 'Ortografik' : 'Perspektif';
}
function setView(v){
  if(v === 'front'){ cam.position.set(0,1.8,9.5); orbit.target.set(0,1.3,0); }
  else { cam.position.set(0,14,.01); orbit.target.set(0,0,0); }
  orbit.update();
}
