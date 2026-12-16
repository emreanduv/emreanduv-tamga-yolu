# Dede Korkut'un sözleri (G127)

- Araç: ElevenLabs Text to Speech, ses "Emre Anduv" (geliştiricinin kendi ses klonu), model Eleven v4. Tarih: 16 Aralık 2026.
- İstem: sekiz kısa söz, aralarında `[long pause]`, başlarında duygu etiketi (`[warm]`, `[serious]`, `[proud]`, `[triumphant]`, `[solemn]`, `[encouraging]`, `[cheerful]`). Marka adı söylenmez.
- Bölme: `python3 araclar/replik/bol.py <kayit.mp3> <tr|en> public/sesler` (sessizlik −38 dB / 0,45 sn, tam yedi boşluk; loudnorm −16 LUFS, AAC 96k mono). Denetim: faster-whisper dökümü 16/16 metinle uyumlu.

| ad | ne zaman | TR | EN |
|---|---|---|---|
| basla | yeni oyun / devam | Selam olsun, yolcu! Yolun açık olsun. | Greetings, traveler! May your road be open. |
| karsilasma | yaban yaratık çıkınca | Gözünü dört aç, yolcu! Karşında bir yaratık var. | Keep your eyes open, traveler! A creature stands before you. |
| yoldas | kementle yakalayınca | Yeni bir yoldaş kazandın. Ona iyi bak. | You gained a new companion. Take good care of it. |
| seviye | seviye atlayınca | Yoldaşın güçlendi. Emeğin boşa gitmedi. | Your companion grew stronger. Your effort was not in vain. |
| zafer | eğitici yenilince | Er meydanından alnının akıyla çıktın! | You left the arena with your head held high! |
| tamga | tamga kazanınca | Bir tamga daha! Atalarının izinden yürüyorsun. | Another tamga! You walk in your ancestors' footsteps. |
| yenik | bütün takım bayılınca | Düşmek ayıp değil, kalkmamak ayıp. Haydi, obaya! | Falling is no shame, staying down is. Come, back to camp! |
| esya | eşya bulununca | Bunu heybene koy, yolda işine yarar. | Keep this in your saddlebag, it will serve you on the road. |

Oyunda: `src/ses.js` → `vox()` (Web Audio, `decodeAudioData`); iki söz arası ≥6 sn, aynı söz ≥90 sn arayla; çalarken ezgi kısılır; Ayarlar → Konuşmalar.
