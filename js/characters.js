/* ---------- Karakter 3D: 3 murid (wajah dari foto) dan 1 guru, lengkap dengan animasi ---------- */
// Arah depan karakter = sumbu +z lokal. Murid diputar 180° agar menghadap papan tulis.
const drawnFace = (skin) => cv(64,70,(g,w,h)=>{
  g.fillStyle = skin; g.fillRect(0,0,w,h);
  g.fillStyle = '#222'; g.fillRect(16,28,8,8); g.fillRect(40,28,8,8); g.fillRect(24,50,16,3);
});
function setFace(mesh,url){          // ganti wajah gambar dengan foto potongan wajah
  new THREE.TextureLoader().load(url, t => {
    t.encoding = SRGB; mesh.userData.base.map = t;
    mesh.material.map = t; mesh.material.needsUpdate = true;
  }, undefined, () => {});            // kalau file tidak ada, tetap pakai wajah gambar
}
function head(o,y){                   // kepala = Group supaya bisa menoleh dan mengangguk
  const h = new THREE.Group(); h.position.y = y;
  const f = M(new THREE.PlaneGeometry(.25,.27), 0xffffff, drawnFace(o.skinCss));
  f.position.set(0,0,.126); f.castShadow = false;
  if(o.face) setFace(f,o.face);
  h.add(B(.25,.27,.25,o.skin,0,0,0), f, B(.26,.05,.26,o.hair,0,.15,-.005), B(.26,.22,.05,o.hair,0,.02,-.135), C(.04,.04,.07,o.skin,0,-.17,0));
  return h;
}
function seated(name,o,x,z){          // murid duduk: kepala mengangguk, tangan menulis
  const h = head(o,1.24), k = [h], fa = [];
  k.push(B(.36,.5,.2,o.shirt,0,.8,-.02));
  if(o.tee) k.push(B(.16,.4,.02,o.tee,0,.82,.09));
  [-1,1].forEach(s => {
    const f = B(.08,.08,.38,o.arm,s*.23,.79,.17); fa.push(f);
    k.push(B(.12,.12,.38,o.pants,s*.1,.53,.14), B(.11,.4,.11,o.pants,s*.1,.27,.33), B(.12,.07,.2,o.shoe,s*.1,.04,.37),
           B(.09,.28,.09,o.sleeve,s*.23,.9,-.02), f);
  });
  const ph = Math.random()*6;
  ticks.push(t => {
    h.rotation.x = Math.sin(t*1.3+ph)*.07; h.rotation.y = Math.sin(t*.4+ph)*.2;
    fa[1].position.x = .23 + Math.sin(t*7+ph)*.012; fa[1].position.z = .17 + Math.cos(t*5+ph)*.015;
  });
  return G(name,x,0,z,Math.PI,...k);
}
function standing(name,o,x,z,ry){     // guru berdiri: menoleh dan menunjuk papan tulis
  const h = head(o,1.6), k = [h];
  k.push(B(.38,.58,.2,o.shirt,0,1.09,0,o.shirtMap));
  [-1,1].forEach(s => k.push(B(.13,.8,.13,o.pants,s*.1,.4,0), B(.13,.07,.22,o.shoe,s*.1,.035,.04)));
  k.push(B(.09,.5,.09,o.sleeve,-.25,1.1,0), B(.08,.08,.08,o.skin,-.25,.82,0));
  const arm = new THREE.Group(); arm.position.set(.25,1.33,0); arm.rotation.x = 2.3;
  arm.add(B(.09,.5,.09,o.sleeve,0,-.25,0), B(.08,.08,.08,o.skin,0,-.52,0), C(.01,.01,.55,0xd9b45a,0,-.8,0));
  k.push(arm);
  ticks.push(t => { arm.rotation.x = 2.3 + Math.sin(t*1.6)*.12; h.rotation.y = Math.sin(t*.5)*.6; });
  return G(name,x,0,z,ry||0,...k);
}

const batik = cv(64,64,(g,w,h)=>{
  g.fillStyle = '#6b3f1d'; g.fillRect(0,0,w,h); g.fillStyle = '#e0b04a';
  for(let y=8;y<h;y+=16) for(let x=8;x<w;x+=16){ g.beginPath(); g.moveTo(x,y-5); g.lineTo(x+5,y); g.lineTo(x,y+5); g.lineTo(x-5,y); g.fill(); }
});

// Murid 1, 2, 3 duduk di kursi murid 1, 2, 3 (wajah = potongan dari foto anggota)
seated('Karakter murid 1',{skin:0xd8a47c,skinCss:'#d8a47c',shirt:0x5a1f3d,sleeve:0x5a1f3d,arm:0xd8a47c,pants:0x3a3d42,shoe:0xd9d2bf,hair:0x2a1e1a,face:'assets/face1.jpg'},-2.5,.35);
seated('Karakter murid 2',{skin:0xdcaa80,skinCss:'#dcaa80',shirt:0x5a1f3d,sleeve:0x5a1f3d,arm:0xdcaa80,pants:0x8b8e94,shoe:0xd8c7a8,hair:0x2a1e1a,face:'assets/face2.jpg'},2.5,.35);
seated('Karakter murid 3',{skin:0xd2a073,skinCss:'#d2a073',shirt:0x1b1b20,sleeve:0x1b1b20,arm:0x1b1b20,tee:0x4a4d34,pants:0x1a2036,shoe:0xe8e4da,hair:0x1a1512,face:'assets/face3.jpg'},-2.5,2.35);

// Guru (karakter rekaan, bukan dari foto)
standing('Karakter guru',{skin:0xc68c5c,skinCss:'#c68c5c',shirt:0xffffff,shirtMap:batik,sleeve:0x6b3f1d,pants:0x2a2a35,shoe:0x1a1a1a,hair:0x3a3a3a},1.5,-3.1,0);
