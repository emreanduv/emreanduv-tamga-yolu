// Vite eklentisi: klasik oyunun haritalarını (src/haritalar.js, src/acilis.js, src/bolum*.js) ve
// kişi renklerini, bina ölçülerini (src/grafik.js → KISI_RENK, BINA_OLCU) ve yürünen karoları (src/dunya.js → YURUNUR) derleme anında okur. Dosyalar çalıştırılmaz, yalnız
// sözdizimi ağacından düz değerler (karo, binalar, gecis, tabela, kisiler, yabani, esyalar…) alınır;
// işlevler (konuşma, tetik) atlanır. Klasik src/ değişmez. Kullanım: import { HARITA, KISI_RENK, BINA_OLCU, YURUNUR } from 'virtual:klasik-haritalar'
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'acorn';

const YOK = Symbol('yok');
function deger(n) {
  switch (n.type) {
    case 'Literal': return n.value;
    case 'TemplateLiteral': return n.expressions.length ? YOK : n.quasis[0].value.cooked;
    case 'UnaryExpression': { const v = deger(n.argument); return n.operator === '-' && typeof v === 'number' ? -v : YOK; }
    case 'ArrayExpression': {
      const a = [];
      for (const e of n.elements) { if (!e || e.type === 'SpreadElement') return YOK; const v = deger(e); if (v === YOK) return YOK; a.push(v); }
      return a;
    }
    case 'ObjectExpression': {
      const o = {};
      for (const p of n.properties) {
        if (p.type !== 'Property' || p.computed || p.kind !== 'init' || p.method) continue;
        const k = p.key.type === 'Identifier' ? p.key.name : p.key.value;
        const v = deger(p.value); if (v !== YOK) o[k] = v;
      }
      return o;
    }
    default: return YOK;
  }
}
function gez(n, f) {
  if (!n || typeof n.type !== 'string') return;
  f(n);
  for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach((c) => gez(c, f)); else if (v && typeof v.type === 'string') gez(v, f); }
}
function haritalariOku(dosya, HARITA, SABIT) {
  const ag = parse(readFileSync(dosya, 'utf8'), { ecmaVersion: 'latest', sourceType: 'module' });
  const ekle = (obj) => { for (const p of obj.properties) if (p.type === 'Property' && p.value.type === 'ObjectExpression') { const v = deger(p.value); if (v !== YOK && v.karo) HARITA[p.key.name ?? p.key.value] = v; } };
  gez(ag, (n) => {
    if (n.type === 'VariableDeclarator' && n.id.name === 'HARITA' && n.init?.type === 'ObjectExpression') ekle(n.init);
    if (n.type === 'VariableDeclarator' && n.id.name in SABIT && n.init) {
      const init = n.init.type === 'NewExpression' && n.init.callee.name === 'Set' ? n.init.arguments[0] : n.init; // new Set([...]) → dizi
      const v = deger(init); if (v !== YOK) SABIT[n.id.name] = v;
    }
    if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && n.callee.object.name === 'Object' && n.callee.property.name === 'assign'
      && n.arguments[0]?.name === 'HARITA' && n.arguments[1]?.type === 'ObjectExpression') ekle(n.arguments[1]);
  });
}

export default function klasikHaritalar() {
  const ID = 'virtual:klasik-haritalar', RID = '\0' + ID;
  const src = resolve(import.meta.dirname, '../../src');
  return {
    name: 'klasik-haritalar',
    resolveId(id) { return id === ID ? RID : null; },
    load(id) {
      if (id !== RID) return null;
      const dosyalar = ['haritalar.js', 'acilis.js', ...readdirSync(src).filter((f) => /^bolum\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(5)) - parseInt(b.slice(5))), 'grafik.js'];
      const HARITA = {}, SABIT = { KISI_RENK: null, BINA_OLCU: null, YURUNUR: null, BESIK: null };
      for (const f of [...dosyalar, 'dunya.js']) { const yol = resolve(src, f); this.addWatchFile(yol); haritalariOku(yol, HARITA, SABIT); }
      return `export const HARITA = ${JSON.stringify(HARITA)};\n` + Object.entries(SABIT).map(([k, v]) => `export const ${k} = ${JSON.stringify(v)};\n`).join('');
    },
  };
}
