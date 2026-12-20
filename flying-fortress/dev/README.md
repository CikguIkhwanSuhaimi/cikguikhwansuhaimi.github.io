# Flying Fortress / Kubu Terbang - kit pembangunan

Kit ini untuk menyambung kerja dalam sesi baru. Kod game sebenar ada di `../src` (diedit di sini, dibina oleh `src/build.py`).

## Pulihkan ruang kerja (susun ikut laluan asal)
```
git clone https://github.com/CikguIkhwanSuhaimi/cikguikhwansuhaimi.github.io /home/claude/cikguikhwansuhaimi.github.io
R=/home/claude/cikguikhwansuhaimi.github.io/flying-fortress
mkdir -p /home/claude/kubu /home/claude/t /home/claude/tts/de/w /home/claude/tts/c2 /home/claude/tts/x /home/claude/tts/js /home/claude/tts/pub/audio /home/claude/fg/tool
cp -r $R/src /home/claude/kubu/src && cp $R/src/build.py /home/claude/kubu/build.py
cp $R/*.json $R/*.png $R/*.jpg /home/claude/kubu/ ; cp -r $R/audio_de /home/claude/kubu/audio_de ; cp $R/audio/* /home/claude/tts/pub/audio/
cp $R/dev/deploy_ff.sh /home/claude/ && chmod +x /home/claude/deploy_ff.sh
cp $R/dev/tests/* /home/claude/t/ ; mkdir -p /home/claude/t/audio /home/claude/t/audio_de ; cp $R/audio/* /home/claude/t/audio/ ; cp $R/audio_de/* /home/claude/t/audio_de/ ; cp /home/claude/kubu/*.json /home/claude/kubu/*.png /home/claude/kubu/*.jpg /home/claude/t/
cp $R/dev/tts/en/* /home/claude/tts/ ; cp $R/dev/tts/js/* /home/claude/tts/js/ ; cp $R/dev/tts/de/* /home/claude/tts/de/w/ ; cp $R/dev/tts/c2/* /home/claude/tts/c2/ ; cp $R/dev/tts/x/* /home/claude/tts/x/
cp $R/dev/tools/fg/* /home/claude/fg/tool/
```
Nota: `build.py` mungkin perlu laluan `/home/claude/kubu/src`. Ujian: `cd /home/claude/t && python3 build_test.py` (salin index.html + cangkuk `__t`), kemudian skrip ujian.

## Pakej
- `pip install playwright piper-tts==1.9.2 scipy numpy pillow --break-system-packages && playwright install chromium`
- ffmpeg, node (untuk tts/js/ex.js, tts/c2/ex.js).
- Model suara Piper (dari Hugging Face rhasspy/piper-voices): English `en_GB-vctk-medium` (disimpan sebagai `/home/claude/tts/vctk.onnx` + .json), German `de_DE-thorsten_emotional-medium`, `de_DE-karlsson-low`, `de_DE-pavoque-low`, `de_DE-thorsten-medium` (dalam /home/claude/tts/de/). MLS medium DITOLAK (meracau).
- Model FlightGear (GPL, kredit dalam game): github.com/FGMEMBERS (he111, Spitfire, Hurricane, Bf109, Messerschmitt-BF110) ke /home/claude/fg/<nama>.

## Kandungan
- `deploy_ff.sh` : bina + salin ke repo + git push (artifact claude.ai diterbit berasingan).
- `tests/` : build_test.py, run36/tko5/tko7/ld/menu/bomb/mp2/turrets/split/gar (US), de1/de4/de5/dvox (DE), fk*/fkmd (flak), audit_de/audit_us (pandangan turret), uiaudit.js+uia.py (UI Android), c2t (dialog), cast_t/cast_l (takeoff/landing), meter.js+aud.py (imbangan audio), trk (jejak turret).
- `tts/en` : corpus.py, gen.py, build_corpus.sh, f0 (suara English). `tts/js/ex.js` pengekstrak templat.
- `tts/de` : pipeline Jerman (dx.js, g1/g2/fr.py terjemahan tangan, build_de.py, gen_de.py).
- `tts/c2` : dialog berlapis CH2 (ex.js baca src/js/chat2.js, gen_us.py, gen_de.py, pek Nama_c).
- `tts/x` : pek tambahan Nama_x.
- `tools/` : penukar model (fg/*.py untuk FlightGear .ac, b17src/bf109src/p47src/p51src untuk GLB Sketchfab).
