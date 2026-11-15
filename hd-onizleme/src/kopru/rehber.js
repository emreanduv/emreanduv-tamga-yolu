// Köprü: klasik rehber.js'in yerine. HD'nin kendi ipucu kartları var; klasik ipucu çağrıları burada sessizce geçer.
export const SURUM = 'hd';
export const platform = () => 'web';
export const mobil = () => false;
export const IPUCU = {};
export async function ipucu() {}
export async function bostaKontrol() {}
export const bekleyenVar = () => false;
export async function nasilOynanir() {}
export async function puanSor() {}
export async function puanVer() {}
export async function paylas() {}
export const ilerleme = () => '';
export function bizeYaz() {}
export async function verileriSil() {}
export async function ayarlar() {}
export function durum() { return { gor: {}, kapali: false }; }
