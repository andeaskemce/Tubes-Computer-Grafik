/* ---------- Tekstur (canvas) ---------- */
function cv(w,h,f){
  const c = document.createElement('canvas'); c.width=w; c.height=h; f(c.getContext('2d'),w,h);
  const t = new THREE.CanvasTexture(c); t.encoding = SRGB; return t;
}
const wood = cv(256,256,(g,w)=>{
  for(let i=0;i<8;i++){
    g.fillStyle = `hsl(30,${40+i%3*6}%,${42+(i*7%5)*3}%)`; g.fillRect(0,i*32,w,32);
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0,i*32,w,2);
    for(let k=0;k<30;k++){ g.fillStyle='rgba(60,30,10,.12)'; g.fillRect(Math.random()*w,i*32+Math.random()*30,20+Math.random()*60,1); }
  }
});
wood.wrapS = wood.wrapT = THREE.RepeatWrapping;
const floorTex = wood.clone(); floorTex.needsUpdate = true; floorTex.repeat.set(5,4);
const boardTex = cv(512,170,(g,w,h)=>{
  g.fillStyle='#1e3d36'; g.fillRect(0,0,w,h);
  g.fillStyle='#f2efe6'; g.font='46px Schoolbell, cursive'; g.textAlign='center';
  g.fillText('Komputer Grafik', w/2, 70);
  g.fillStyle='#e8c547'; g.font='28px Schoolbell, cursive';
  g.fillText('Selamat datang di kelas 3D kami', w/2, 118);
});
const placeholder = n => cv(300,400,(g,w,h)=>{
  const gr = g.createLinearGradient(0,0,0,h); gr.addColorStop(0,'#cfe3f0'); gr.addColorStop(1,'#8fb3c9');
  g.fillStyle=gr; g.fillRect(0,0,w,h);
  g.fillStyle='#5b7f95'; g.beginPath(); g.arc(w/2,150,60,0,7); g.fill();
  g.beginPath(); g.ellipse(w/2,330,110,90,0,0,7); g.fill();
  g.fillStyle='#fff'; g.font='24px Nunito, sans-serif'; g.textAlign='center'; g.fillText('Foto anggota '+n, w/2, 385);
});

/* ---------- Material & shading ---------- */
let shading = 'standard';
function mk(type,b){
  const o = {color:b.color, map:b.map || null};
  if(type==='basic') return new THREE.MeshBasicMaterial(o);
  if(type==='lambert') return new THREE.MeshLambertMaterial(o);
  if(type==='phong') return new THREE.MeshPhongMaterial({...o, shininess:40});
  return new THREE.MeshStandardMaterial({...o, roughness:.75, flatShading:type==='flat'});
}
