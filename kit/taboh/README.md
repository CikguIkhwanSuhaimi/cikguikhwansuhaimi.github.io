# Kit TABOH (boleh kongsi antara semua projek)

Muzik set gong gaya Iban yang dijana sendiri, dengan empat lapisan yang boleh ditambah ikut keadaan permainan. Diluluskan Cikgu Ikhwan 28 Dis 2026 ("menjadiiii").

- Dengar dan cuba: https://cikguikhwansuhaimi.github.io/kit/taboh/
- `taboh.js`: pemain untuk game web (Web Audio, tiada pustaka lain). Salin bersama folder `keluar/`.
- `taboh.py`: penjana. `python3 taboh.py --bpm 74 --benih 5 --keluar folder`. Benih 0 ialah motif yang diluluskan.
- `sampel/`: empat pukulan gendang, VCSL oleh Versilian Studios (CC0).

```js
const T = Taboh(audioCtx, audioCtx.destination, 'taboh/keluar/');
await T.load(); T.start();   // selepas ketukan pertama pemain
T.level(1);                  // 0 senyap, 1 gendang, 2 +tawak, 3 +bebendai, 4 +engkerumong
T.stop();
```

## Teknik (jangan ubah tanpa sebab)

1. Gong kecil TIADA oktaf: nada asas hampir seorang diri, dengan 1.08x, 1.49x, 3.87x, 3.96x yang perlahan. Oktaf atau dua nada rapat menjadikannya bunyi piano.
2. Pukulan mekar ~30 ms, bukan petikan. Bunyi "tuk" pendek di awal.
3. Penalaan tidak sama rata. Jangan guna tangga nada piano.
4. Saling mengisi: gendang di tapak, tawak di celah. Tiada alat main semua langkah.
5. Melodi engkerumong ialah satu motif 16 langkah yang dialih satu gong setiap 2 bar, naik kemudian turun.
6. Alat masuk satu demi satu.

Taboh ialah muzik Iban. Jangan campur dengan sape' (Orang Ulu) dalam satu lagu dan namakan tradisional.
