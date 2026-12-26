/* ---------- Kamera, shading, foto, panel ---------- */
$('vF').onclick = () => setView('front');
$('vT').onclick = () => setView('top');
$('proj').onclick = () => setProj(cam === persp);
$('shade').onchange = e => {
  shading = e.target.value;
  scene.traverse(o => { if(o.isMesh && o.userData.base) o.material = mk(shading, o.userData.base); });
};
function setPhoto(i,url){
  new THREE.TextureLoader().load(url, t => {
    t.encoding = SRGB; const m = photos[i];
    m.userData.base.map = t; m.material.map = t; m.material.needsUpdate = true;
  }, undefined, () => {});
}
[0,1,2].forEach(i => setPhoto(i, 'assets/foto'+(i+1)+'.jpg')); // pakai foto asli jika ada di folder assets
document.querySelectorAll('input[type=file]').forEach(inp => inp.onchange = e => {
  const f = e.target.files[0]; if(f) setPhoto(+inp.dataset.i, URL.createObjectURL(f));
});
$('tgl').onclick = () => $('panel').classList.toggle('hide');
if(innerWidth < 600) $('panel').classList.add('hide');

addEventListener('resize', fitCam);
const clock = new THREE.Clock();
(function loop(){ requestAnimationFrame(loop); const t = clock.getElapsedTime(); ticks.forEach(f => f(t)); orbit.update(); renderer.render(scene, cam); })();
