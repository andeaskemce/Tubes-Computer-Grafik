/* ---------- Seleksi & transformasi ---------- */
let cur = null, down = null, onGizmo = false;
const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(), el = renderer.domElement;
function select(g){
  cur = g;
  if(g){ tc.attach(g); $('sel').textContent = g.name; } else { tc.detach(); $('sel').textContent = 'Klik sebuah benda di adegan.'; }
}
el.addEventListener('pointerdown', e => { down = [e.clientX,e.clientY]; onGizmo = tc.axis !== null; });
el.addEventListener('pointerup', e => {
  if(!down || onGizmo || Math.hypot(e.clientX-down[0], e.clientY-down[1]) > 5) return;
  mouse.set(e.clientX/innerWidth*2-1, -(e.clientY/innerHeight)*2+1);
  ray.setFromCamera(mouse, cam);
  const hit = ray.intersectObjects(sel, true)[0];
  if(!hit) return select(null);
  let o = hit.object; while(o && !sel.includes(o)) o = o.parent;
  select(o);
});
const modes = {mT:'translate', mR:'rotate', mS:'scale'};
Object.keys(modes).forEach(id => $(id).onclick = () => {
  tc.setMode(modes[id]); Object.keys(modes).forEach(k => $(k).classList.toggle('on', k===id));
});
$('rL').onclick = () => cur && (cur.rotation.y += Math.PI/12);
$('rR').onclick = () => cur && (cur.rotation.y -= Math.PI/12);
$('sP').onclick = () => cur && cur.scale.multiplyScalar(1.1);
$('sM').onclick = () => cur && cur.scale.multiplyScalar(.9);
$('rst').onclick = () => { if(!cur) return; const h = cur.userData.home; cur.position.copy(h.p); cur.rotation.copy(h.r); cur.scale.copy(h.s); };
