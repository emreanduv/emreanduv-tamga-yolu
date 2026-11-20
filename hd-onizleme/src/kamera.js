// Kamera: dünyada omuz üstü takip, savaşta yandan görünüm, VR'da birinci şahıs.
import * as THREE from 'three';
import { camera, dolly } from './sahne.js';
import { gunesKonum } from './gun.js';
import { oyun } from './durum.js';
import { temur, yoldasSeffaf } from './oyuncu.js';
import { vrde, vr } from './xr.js';
import { aktifHarita, goruUni } from './harita3d.js';
import { acilisOdak } from './akis.js';

const kamHedef = new THREE.Vector3(), kamPoz = new THREE.Vector3(0, 6, 16);
export function kamera(dt) {
  if (vrde()) { vrKamera(); return; }
  temur.visible = true; dolly.position.set(0, 0, 0); dolly.rotation.y = 0; vrSavas = null;
  let hedefPoz, bak;
  if (oyun.savas) {
    const m = oyun.savas.merkez;
    const dik = camera.aspect < 1, uzak = dik ? 12.5 : 7.2; hedefPoz = new THREE.Vector3(m.x + 2.3, m.y + (dik ? 6.2 : 3.4), m.z + uzak); bak = new THREE.Vector3(m.x + 2.3, m.y + (dik ? -0.6 : 0.6), m.z);
  } else if (oyun.durum === 'acilis' && acilisOdak()) {
    // açılış (Dede Korkut'un karşılaması): kamera konuşana ya da gösterilene yakın
    bak = acilisOdak(); hedefPoz = bak.clone().add(new THREE.Vector3(0, camera.aspect < 1 ? 3.4 : 2.2, camera.aspect < 1 ? 8 : 6));
  } else {
    // klasik haritada daha yukarıdan: yol, binalar ve kişiler ağaçların ardında kalmasın
    hedefPoz = temur.position.clone().add(aktifHarita() ? new THREE.Vector3(0, camera.aspect < 1 ? 11 : 8.5, camera.aspect < 1 ? 10.5 : 10) : new THREE.Vector3(0, 5.2, 9.5)); bak = temur.position.clone().add(new THREE.Vector3(0, 1.4, 0));
  }
  // harita değişince (ör. 104 sıralık Korkut'un Yolu'na) kamera eski yerden süzülmesin: uzaktaysa doğrudan yerine
  if (kamPoz.distanceToSquared(hedefPoz) > 30 * 30) { kamPoz.copy(hedefPoz); kamHedef.copy(bak); }
  kamPoz.lerp(hedefPoz, 1 - Math.pow(0.02, dt)); kamHedef.lerp(bak, 1 - Math.pow(0.02, dt));
  camera.position.copy(kamPoz); camera.lookAt(kamHedef);
  // ağaç seyreltme: yalnız dünyada (dövüşte ve açılışta kamera başka yere bakar)
  goruUni.gAcik.value = !oyun.savas && oyun.durum === 'dunya' && aktifHarita() ? 1 : 0;
  goruUni.gKam.value.copy(camera.position); goruUni.gOyuncu.value.copy(temur.position).y += 1.1;
  yoldasSeffaf(camera.position, dt, goruUni.gAcik.value > 0.5);
  gunesKonum(temur.position);
}

// VR: dünyada birinci şahıs (oyuncunun yerinde), dövüşte alanın yanından seyir (düz ekrandaki dövüş kamerasının yeri).
// Adım adım dönüş başın çevresinde olur: dönünce dolly kaydırılır, baş yerinde kalır (rahatlık).
const ofset = new THREE.Vector3(); let sonDonus = 0, vrSavas = null, dunyaDonus = 0;
function vrKamera() {
  temur.visible = !!oyun.savas; goruUni.gAcik.value = 0; // dövüşte oyuncu alanda görünür (kement atar)
  if (oyun.savas !== vrSavas) { // dövüşe giriş/çıkış: dönüşü sakla, alanı karşıdan göster
    if (oyun.savas && !vrSavas) { dunyaDonus = vr.donus; vr.donus = 0; } else if (!oyun.savas) vr.donus = dunyaDonus;
    vrSavas = oyun.savas; sonDonus = vr.donus; ofset.set(0, 0, 0);
  }
  const taban = oyun.savas ? oyun.savas.merkez.clone().add(new THREE.Vector3(2.4, 0, 5.2)) : temur.position;
  if (vr.donus !== sonDonus) {
    const h = new THREE.Vector3(camera.position.x, 0, camera.position.z);
    const bas = h.clone().applyAxisAngle(Y, sonDonus).add(dolly.position);
    dolly.position.copy(bas.sub(h.applyAxisAngle(Y, vr.donus)));
    ofset.copy(dolly.position).sub(taban); ofset.y = 0; sonDonus = vr.donus;
  }
  dolly.rotation.y = vr.donus;
  dolly.position.set(taban.x + ofset.x, oyun.savas ? oyun.savas.merkez.y : taban.y, taban.z + ofset.z);
  gunesKonum(temur.position);
}
const Y = new THREE.Vector3(0, 1, 0);
