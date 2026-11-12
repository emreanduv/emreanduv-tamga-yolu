// Oyunun ortak durumu (modüller arası).
export const oyun = { durum: 'baslik', savas: null, sonKarsilasma: 0 };
export const $ = (id) => document.getElementById(id);
export const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
