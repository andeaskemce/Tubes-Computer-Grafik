const ticks = [];   
const sel = [];     
const photos = [];  


function M(g, c, map) {
  const m = new THREE.Mesh(g, mk(shading, { color: c, map }));
  m.userData.base = { color: c, map };
  m.castShadow = m.receiveShadow = true;
  return m;
}


const B = (w, h, d, c, x, y, z, map) => {
  const m = M(new THREE.BoxGeometry(w, h, d), c, map);
  m.position.set(x, y, z);
  return m;
};


const C = (rt, rb, h, c, x, y, z) => {
  const m = M(new THREE.CylinderGeometry(rt, rb, h, 20), c);
  m.position.set(x, y, z);
  return m;
};


function G(name, x, y, z, ry, ...kids) {
  const g = new THREE.Group();
  g.name = name;
  g.add(...kids);
  g.position.set(x, y, z);
  g.rotation.y = ry || 0;
  scene.add(g);
  g.userData.home = {
    p: g.position.clone(),
    r: g.rotation.clone(),
    s: g.scale.clone(),
  };
  sel.push(g);
  return g;
}


const floor = M(new THREE.PlaneGeometry(10, 8), 0xffffff, floorTex);
floor.rotation.x = -Math.PI / 2;
floor.castShadow = false;
scene.add(floor);

function wall(w, x, y, z, ry) {
  const m = M(new THREE.PlaneGeometry(w, 3.2), 0xe9e2d0);
  m.castShadow = false;
  m.position.set(x, y, z);
  m.rotation.y = ry;
  scene.add(m);
}

wall(10, 0, 1.6, -4, 0);            
wall(10, 0, 1.6, 4, Math.PI);       
wall(8, -5, 1.6, 0, Math.PI / 2);   
wall(8, 5, 1.6, 0, -Math.PI / 2);   


function desk(name, w, d, x, z) {
  const kids = [B(w, 0.06, d, 0xffffff, 0, 0.72, 0, wood)];
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => {
    kids.push(
      C(0.03, 0.03, 0.72, 0x4a3320, a * (w / 2 - 0.07), 0.36, b * (d / 2 - 0.07))
    );
  });
  return G(name, x, 0, z, 0, ...kids);
}

function chair(name, x, z, ry, col) {
  const kids = [
    B(0.45, 0.05, 0.45, col, 0, 0.45, 0),  
    B(0.45, 0.5, 0.05, col, 0, 0.72, 0.22), 
  ];
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => {
    kids.push(C(0.025, 0.025, 0.45, 0x333333, a * 0.19, 0.22, b * 0.19));
  });
  return G(name, x, 0, z, ry, ...kids);
}

desk('Meja guru', 1.6, 0.8, 0, -2.6);
chair('Kursi guru', 0, -1.9, Math.PI, 0x8a2f2f);

let n = 1;
[[-2.5, -0.4], [2.5, -0.4], [-2.5, 1.6], [2.5, 1.6]].forEach(([x, z]) => {
  desk('Meja murid ' + n, 1.1, 0.7, x, z);
  chair('Kursi murid ' + n, x, z + 0.75, 0, 0x2f6f9f);
  n++;
});


G('Papan tulis', 0, 1.7, -3.96, 0,
  B(3.6, 1.3, 0.06, 0x8a8f94, 0, 0, 0),
  (() => {
    const m = M(new THREE.PlaneGeometry(3.4, 1.1), 0xffffff, boardTex);
    m.position.z = 0.035;
    return m;
  })()
);


G('Lemari', -4.2, 0, -3.3, 0,
  B(1.2, 2, 0.5, 0x7a5233, 0, 1, 0),       
  B(0.02, 1.9, 0.02, 0x2c1c10, 0, 1, 0.26), 
  B(0.05, 0.05, 0.05, 0xd9b45a, -0.1, 1, 0.28), 
  B(0.05, 0.05, 0.05, 0xd9b45a, 0.1, 1, 0.28)  
);

G('Tanaman', 4.2, 0, -3.3, 0,
  C(0.2, 0.15, 0.35, 0xb5523b, 0, 0.175, 0), 
  (() => {                                     
    const m = M(new THREE.SphereGeometry(0.3, 16, 12), 0x3f9a4d);
    m.position.y = 0.65;
    return m;
  })(),
  (() => {                                     
    const m = M(new THREE.SphereGeometry(0.2, 16, 12), 0x2f7f3e);
    m.position.set(0.18, 0.95, 0.05);
    return m;
  })()
);

const face = C(0.25, 0.25, 0.04, 0xffffff, 0, 0, 0);
face.rotation.x = Math.PI / 2;

const minuteHand = new THREE.Group();
const hourHand = new THREE.Group();
minuteHand.position.z = hourHand.position.z = 0.03;
minuteHand.add(B(0.02, 0.16, 0.01, 0x111111, 0, 0.07, 0));   
hourHand.add(B(0.025, 0.1, 0.01, 0x111111, 0, 0.045, 0));    

G('Jam dinding', 3.2, 2.45, -3.95, 0, face, minuteHand, hourHand);

[0, 1, 2].forEach((i) => {
  const ph = M(new THREE.PlaneGeometry(0.9, 1.2), 0xffffff, placeholder(i + 1));
  ph.position.z = 0.025;
  ph.castShadow = false;
  photos.push(ph);
  G('Bingkai foto ' + (i + 1), -4.96, 1.8, -1.6 + i * 1.4, Math.PI / 2,
    B(1.05, 1.35, 0.04, 0x4a3320, 0, 0, 0), 
    ph                                       
  );
});

const bulb = new THREE.Mesh(
  new THREE.SphereGeometry(0.09, 12, 10),
  new THREE.MeshBasicMaterial({ color: 0xffe9b0 })
);
bulb.position.y = -0.12;

const lamp = new THREE.PointLight(0xffd9a0, 0, 14);
lamp.position.y = -0.2;

G('Lampu', 0, 2.9, 0, 0,
  C(0.1, 0.3, 0.2, 0x333333, 0, 0, 0),   
  C(0.01, 0.01, 0.3, 0x222222, 0, 0.25, 0),
  bulb,
  lamp
);

const pane = new THREE.Mesh(
  new THREE.PlaneGeometry(1.8, 1.2),
  new THREE.MeshBasicMaterial({ color: 0x9fd3ff })
);

const winFrame = new THREE.Mesh(
  new THREE.BoxGeometry(2, 1.4, 0.06),
  new THREE.MeshStandardMaterial({ color: 0xf2efe6 })
);

pane.position.z = 0.04;

const win = new THREE.Group();
win.add(winFrame, pane);
win.position.set(4.97, 1.8, 0.5);
win.rotation.y = -Math.PI / 2;
scene.add(win);