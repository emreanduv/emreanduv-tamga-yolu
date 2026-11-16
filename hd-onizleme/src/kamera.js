// Kamera: dünyada omuz üstü takip, savaşta yandan görünüm, VR'da birinci şahıs.
import * as THREE from 'three';
import { camera, dolly, gunes } from './sahne.js';
import { oyun } from './durum.js';
import { temur } from './oyuncu.js';
import { vrde } from './xr.js';
import { aktifHarita, goruUni } from './harita3d.js';
import { acilisOdak } from './akis.js';

const kamHedef = new THREE.Vector3(), kamPoz = new THREE.Vector3(0, 6, 16);
export function kamera(dt) {
  if (vrde()) {
    dolly.position.set(temur.position.x, temur.position.y, temur.position.z);
    temur.visible = false; goruUni.gAcik.value = 0; return;
  }
  temur.visible = true; dolly.position.set(0, 0, 0);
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
  kamPoz.lerp(hedefPoz, 1 - Math.pow(0.02, dt)); kamHedef.lerp(bak, 1 - Math.pow(0.02, dt));
  camera.position.copy(kamPoz); camera.lookAt(kamHedef);
  // ağaç seyreltme: yalnız dünyada (dövüşte ve açılışta kamera başka yere bakar)
  goruUni.gAcik.value = !oyun.savas && oyun.durum === 'dunya' && aktifHarita() ? 1 : 0;
  goruUni.gKam.value.copy(camera.position); goruUni.gOyuncu.value.copy(temur.position).y += 1.1;
  gunes.position.set(temur.position.x - 40, 30, temur.position.z - 50); gunes.target.position.copy(temur.position);
}
