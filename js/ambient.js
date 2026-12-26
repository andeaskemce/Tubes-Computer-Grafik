/* ---------- Suasana hidup: kipas, debu, jam, tanaman, awan, bendera, properti ---------- */
// Kipas angin langit-langit (baling-balingnya ikut membuat bayangan yang berputar)
const blades = new THREE.Group();
for(let i=0;i<3;i++){ const p = new THREE.Group(); p.rotation.y = i*2.094; p.add(B(.7,.015,.12,0xd8d2c4,.4,0,0)); blades.add(p); }
G('Kipas angin',2.5,3.0,1.2,0, C(.01,.01,.2,0x222222,0,.1,0), C(.1,.1,.06,0x444444,0,0,0), blades);
ticks.push(t => blades.rotation.y = t*6);

// Jam dinding mengikuti waktu asli
ticks.push(() => {
  const d = new Date(), m = d.getMinutes() + d.getSeconds()/60;
  minuteHand.rotation.z = -m/60*Math.PI*2;
  hourHand.rotation.z = -((d.getHours()%12) + m/60)/12*Math.PI*2;
});

// Debu melayang di udara (hanya tampak saat siang)
const N = 140, pos = new Float32Array(N*3);
for(let i=0;i<N;i++){ pos[i*3] = Math.random()*9-4.5; pos[i*3+1] = Math.random()*2.8+.2; pos[i*3+2] = Math.random()*7-3.5; }
const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos,3)),
  new THREE.PointsMaterial({color:0xfff2c0, size:.05, transparent:true, opacity:.6, depthWrite:false}));
scene.add(dust);
ticks.push(t => {
  const a = dust.geometry.attributes.position.array;
  for(let i=0;i<N;i++){ a[i*3+1] += Math.sin(t+i)*.0008; a[i*3] += Math.cos(t*.5+i)*.0006; }
  dust.geometry.attributes.position.needsUpdate = true; dust.visible = isDay;
});

// Daun tanaman bergoyang
const plant = scene.children.find(o => o.name === 'Tanaman');
const leaves = [plant.children[1], plant.children[2]], lx = leaves.map(m => m.position.x);
ticks.push(t => leaves.forEach((m,i) => { m.position.x = lx[i] + Math.sin(t*1.5+i)*.02; m.rotation.z = Math.sin(t*1.5+i)*.1; }));

// Awan bergerak di belakang dinding (terlihat dari luar ruangan)
const cloudMat = new THREE.MeshBasicMaterial({color:0xffffff, transparent:true, opacity:.9});
const clouds = [];
for(let i=0;i<6;i++){
  const c = new THREE.Group();
  for(let k=0;k<4;k++){ const s = new THREE.Mesh(new THREE.SphereGeometry(1+Math.random()*.6,10,8), cloudMat); s.position.set(k*1.2,Math.random()*.4,Math.random()); c.add(s); }
  c.position.set(-30+i*11, 8+Math.random()*4, -35); scene.add(c); clouds.push(c);
}
ticks.push(() => { cloudMat.color.set(isDay ? 0xffffff : 0x2a3260); clouds.forEach(c => { c.position.x += .006; if(c.position.x > 35) c.position.x = -35; }); });

// Bendera merah putih di samping papan tulis
const red = B(.6,.2,.01,0xd62828,.3,2.3,0), white = B(.6,.2,.01,0xffffff,.3,2.1,0);
G('Bendera',-2.6,0,-3.85,0, C(.015,.015,2.4,0x888888,0,1.2,0), red, white);
ticks.push(t => red.rotation.y = white.rotation.y = Math.sin(t*2)*.15);

// Buku di setiap meja murid
sel.filter(g => g.name.startsWith('Meja murid')).forEach((d,i) => {
  d.add(B(.28,.04,.2,[0xc0392b,0x2980b9,0x27ae60,0xf1c40f][i],-.2,.77,-.05), B(.2,.02,.15,0xffffff,.2,.76,-.05));
});

// Poster aturan kelas di dinding kanan dan tempat sampah
const poster = cv(160,220,(g,w,h)=>{
  g.fillStyle = '#fff6d6'; g.fillRect(0,0,w,h); g.fillStyle = '#c0392b'; g.fillRect(0,0,w,34);
  g.fillStyle = '#fff'; g.font = '20px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('ATURAN KELAS', w/2, 24);
  g.fillStyle = '#333'; g.font = '16px Nunito, sans-serif';
  ['1. Datang tepat waktu','2. Hormati guru','3. Jaga kebersihan','4. Aktif bertanya'].forEach((t,i) => g.fillText(t, w/2, 80+i*36));
});
const pm = M(new THREE.PlaneGeometry(.8,1.1), 0xffffff, poster); pm.position.z = .02; pm.castShadow = false;
G('Poster',4.96,1.8,-2.2,-Math.PI/2, B(.86,1.16,.02,0x4a3320,0,0,0), pm);
G('Tempat sampah',4.3,0,3.3,0, C(.18,.14,.4,0x3a6ea5,0,.2,0));
