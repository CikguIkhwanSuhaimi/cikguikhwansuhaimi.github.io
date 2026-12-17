# Flying Fortress: B-17 Gunner — source

Edit `js/*.js` (order in `order.txt`), then build:

    python3 build.py   # produces index.html (single file, one IIFE)

| file | contents |
|---|---|
| core.js | renderer, scene, sky, ground, clouds |
| models.js | B-17 / fighter models, fleet |
| turret.js | guns, sights, windows, interior |
| audio.js | WebAudio sounds |
| fx.js | particles, bullets |
| radio.js | radio, voice clips, callouts |
| ai.js | flight model, enemy AI, damage, AI gunners, Mustangs, flak |
| effects.js | gun smoke, frost, cracked glass, rain, music |
| dialog.js | crew chatter |
| mission.js | player ship, landing, weather, campaign, route, fuel, bombs, debrief, base screens |
| ui.js | endless mode, HUD |
| main.js | input, main loop |
| net.js | co-op (PeerJS / room), menu, frame loop |
