const drawnFace = (skin) => cv(64, 70, (g, w, h) => {
  g.fillStyle = skin;
  g.fillRect(0, 0, w, h);
  g.fillStyle = '#222';
  g.fillRect(16, 28, 8, 8);
  g.fillRect(40, 28, 8, 8);
  g.fillRect(24, 50, 16, 3);
});

function setFace(mesh, url) {
  new THREE.TextureLoader().load(
    url,
    (t) => {
      t.encoding = SRGB;
      mesh.userData.base.map = t;
      mesh.material.map = t;
      mesh.material.needsUpdate = true;
    },
    undefined,
    () => {}
  );
}

function head(o, y) {
  const h = new THREE.Group();
  h.position.y = y;

  const f = M(new THREE.PlaneGeometry(0.25, 0.27), 0xffffff, drawnFace(o.skinCss));
  f.position.set(0, 0, 0.126);
  f.castShadow = false;
  if (o.face) setFace(f, o.face);

  h.add(
    B(0.25, 0.27, 0.25, o.skin, 0, 0, 0),
    f,
    B(0.26, 0.05, 0.26, o.hair, 0, 0.15, -0.005),
    B(0.26, 0.22, 0.05, o.hair, 0, 0.02, -0.135),
    C(0.04, 0.04, 0.07, o.skin, 0, -0.17, 0)
  );

  return h;
}

function seated(name, o, x, z) {
  const h = head(o, 1.24);
  const k = [h];
  const fa = [];

  k.push(B(0.36, 0.5, 0.2, o.shirt, 0, 0.8, -0.02));
  if (o.tee) k.push(B(0.16, 0.4, 0.02, o.tee, 0, 0.82, 0.09));

  [-1, 1].forEach((s) => {
    const f = B(0.08, 0.08, 0.38, o.arm, s * 0.23, 0.79, 0.17);
    fa.push(f);
    k.push(
      B(0.12, 0.12, 0.38, o.pants, s * 0.1, 0.53, 0.14), 
      B(0.11, 0.4, 0.11, o.pants, s * 0.1, 0.27, 0.33),   
      B(0.12, 0.07, 0.2, o.shoe, s * 0.1, 0.04, 0.37),    
      B(0.09, 0.28, 0.09, o.sleeve, s * 0.23, 0.9, -0.02),
      f                                                    
    );
  });

  const ph = Math.random() * 6;
  ticks.push((t) => {
    h.rotation.x = Math.sin(t * 1.3 + ph) * 0.07;
    h.rotation.y = Math.sin(t * 0.4 + ph) * 0.2;
    fa[1].position.x = 0.23 + Math.sin(t * 7 + ph) * 0.012;
    fa[1].position.z = 0.17 + Math.cos(t * 5 + ph) * 0.015;
  });

  return G(name, x, 0, z, Math.PI, ...k);
}

function standing(name, o, x, z, ry) {
  const h = head(o, 1.6);
  const k = [h];

  k.push(B(0.38, 0.58, 0.2, o.shirt, 0, 1.09, 0, o.shirtMap));

  [-1, 1].forEach((s) => {
    k.push(
      B(0.13, 0.8, 0.13, o.pants, s * 0.1, 0.4, 0),  
      B(0.13, 0.07, 0.22, o.shoe, s * 0.1, 0.035, 0.04) 
    );
  });

  k.push(
    B(0.09, 0.5, 0.09, o.sleeve, -0.25, 1.1, 0),
    B(0.08, 0.08, 0.08, o.skin, -0.25, 0.82, 0)
  );

  const arm = new THREE.Group();
  arm.position.set(0.25, 1.33, 0);
  arm.rotation.x = 2.3;
  arm.add(
    B(0.09, 0.5, 0.09, o.sleeve, 0, -0.25, 0),
    B(0.08, 0.08, 0.08, o.skin, 0, -0.52, 0),
    C(0.01, 0.01, 0.55, 0xd9b45a, 0, -0.8, 0)
  );
  k.push(arm);

  ticks.push((t) => {
    arm.rotation.x = 2.3 + Math.sin(t * 1.6) * 0.12;
    h.rotation.y = Math.sin(t * 0.5) * 0.6;
  });

  return G(name, x, 0, z, ry || 0, ...k);
}

const batik = cv(64, 64, (g, w, h) => {
  g.fillStyle = '#6b3f1d';
  g.fillRect(0, 0, w, h);
  g.fillStyle = '#e0b04a';
  for (let y = 8; y < h; y += 16) {
    for (let x = 8; x < w; x += 16) {
      g.beginPath();
      g.moveTo(x, y - 5);
      g.lineTo(x + 5, y);
      g.lineTo(x, y + 5);
      g.lineTo(x - 5, y);
      g.fill();
    }
  }
});

seated(
  'Karakter murid 1',
  {
    skin: 0xd8a47c, skinCss: '#d8a47c',
    shirt: 0x5a1f3d, sleeve: 0x5a1f3d, arm: 0xd8a47c,
    pants: 0x3a3d42, shoe: 0xd9d2bf, hair: 0x2a1e1a,
    face: 'assets/face1.jpg',
  },
  -2.5, 0.35
);

seated(
  'Karakter murid 2',
  {
    skin: 0xdcaa80, skinCss: '#dcaa80',
    shirt: 0x5a1f3d, sleeve: 0x5a1f3d, arm: 0xdcaa80,
    pants: 0x8b8e94, shoe: 0xd8c7a8, hair: 0x2a1e1a,
    face: 'assets/face2.jpg',
  },
  2.5, 0.35
);

seated(
  'Karakter murid 3',
  {
    skin: 0xd2a073, skinCss: '#d2a073',
    shirt: 0x1b1b20, sleeve: 0x1b1b20, arm: 0x1b1b20,
    tee: 0x4a4d34,
    pants: 0x1a2036, shoe: 0xe8e4da, hair: 0x1a1512,
    face: 'assets/face3.jpg',
  },
  -2.5, 2.35
);

(
  'Karakter guru',
  {
    skin: 0xc68c5c, skinCss: '#c68c5c',
    shirt: 0xffffff, shirtMap: batik, sleeve: 0x6b3f1d,
    pants: 0x2a2a35, shoe: 0x1a1a1a, hair: 0x3a3a3a,
  },
  1.5, -3.1, 0
);