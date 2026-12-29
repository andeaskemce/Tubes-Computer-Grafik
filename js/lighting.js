/* ---------- Cahaya ---------- */
const amb = new THREE.AmbientLight(0xffffff, .55); scene.add(amb);
const sun = new THREE.DirectionalLight(0xfff2d6, 1.1);
sun.position.set(6,9,5); sun.castShadow = true; sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:30});
scene.add(sun);

function sync(){
  $('sunI').value = sun.intensity; $('lampI').value = lamp.intensity; $('ambI').value = amb.intensity;
  $('sunC').value = '#'+sun.color.getHexString(); $('lampC').value = '#'+lamp.color.getHexString();
}
function setDay(d){
  scene.background.set(d ? 0x87ceeb : 0x0b1026);
  sun.intensity = d ? 1.1 : .12; sun.color.set(d ? 0xfff2d6 : 0x7f8cff);
  amb.intensity = d ? .55 : .18; lamp.intensity = d ? 0 : 1.4; lamp.color.set(0xffd9a0);
  pane.material.color.set(d ? 0x9fd3ff : 0x0f1838);
  $('day').classList.toggle('on', d); $('night').classList.toggle('on', !d); sync();
}
$('day').onclick = () => setDay(true);
$('night').onclick = () => setDay(false);
$('sunI').oninput = e => sun.intensity = +e.target.value;
$('lampI').oninput = e => lamp.intensity = +e.target.value;
$('ambI').oninput = e => amb.intensity = +e.target.value;
$('sunC').oninput = e => sun.color.set(e.target.value);
$('lampC').oninput = e => lamp.color.set(e.target.value);
/* ----- Matahari bergerak: arah cahaya dan bayangan mengikuti posisinya ----- */
sun.shadow.bias = -.0004; sun.shadow.normalBias = .03;
const sunBall = new THREE.Mesh(new THREE.SphereGeometry(.7,16,12), new THREE.MeshBasicMaterial({color:0xffe27a}));
scene.add(sunBall);
let isDay = true, sunT = .3, sunAuto = true;       // sunT: 0 = pagi (sisi jendela), 1 = sore
const warm = new THREE.Color(0xff9a55), noon = new THREE.Color(0xfff2d6);
const skyLow = new THREE.Color(0xf0a878), skyHigh = new THREE.Color(0x87ceeb);
function setSunTime(t){
  sunT = t; const a = Math.PI*(.08 + .84*t), e = Math.sin(a);
  sun.position.set(Math.cos(a)*11, e*9 + 1, 4);
  sunBall.position.copy(sun.position).multiplyScalar(1.3);
  sunBall.material.color.set(isDay ? 0xffe27a : 0xdfe6ff);
  if(isDay){
    const k = Math.min(1, e*1.6);
    sun.color.copy(warm).lerp(noon, k); scene.background.copy(skyLow).lerp(skyHigh, k);
    $('sunC').value = '#' + sun.color.getHexString();
  }
}
const baseSetDay = setDay;
setDay = d => { isDay = d; baseSetDay(d); setSunTime(sunT); };
$('sunT').oninput = e => { sunAuto = false; $('sunAuto').classList.remove('on'); setSunTime(+e.target.value); };
$('sunAuto').onclick = () => { sunAuto = !sunAuto; $('sunAuto').classList.toggle('on', sunAuto); };
let lastT = 0;
ticks.push(t => {
  const dt = t - lastT; lastT = t;
  if(sunAuto){ setSunTime((sunT + dt*.02) % 1); $('sunT').value = sunT; }
});
$('sunAuto').classList.add('on');
setDay(true);
