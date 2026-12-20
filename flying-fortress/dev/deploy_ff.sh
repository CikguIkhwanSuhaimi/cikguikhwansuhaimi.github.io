#!/bin/bash
set -e
python3 /home/claude/kubu/build.py
D=/home/claude/cikguikhwansuhaimi.github.io/flying-fortress
python3 - <<'P'
s=open('/home/claude/kubu/index.html').read()
i=s.index('<script');s=s[:i]+'<script src="peerjs.min.js"></script>\n'+s[i:]
open('/home/claude/cikguikhwansuhaimi.github.io/flying-fortress/index.html','w').write(s)
P
cp /home/claude/kubu/src/pwa/* $D/ && cp /home/claude/kubu/b17geo.json /home/claude/kubu/b17_tex.png /home/claude/kubu/b17_eng.png /home/claude/kubu/b17_int.png /home/claude/kubu/b17_gun.png /home/claude/kubu/p51geo.json /home/claude/kubu/p51_*.png /home/claude/kubu/bfgeo.json /home/claude/kubu/bf_tex.jpg /home/claude/kubu/p47geo.json /home/claude/kubu/p47_*.png /home/claude/kubu/he111geo.json /home/claude/kubu/he111_*.png /home/claude/kubu/spitgeo.json /home/claude/kubu/spit_*.png /home/claude/kubu/hurrigeo.json /home/claude/kubu/hurri_*.png /home/claude/kubu/bf110geo.json /home/claude/kubu/bf110_tex.png $D/ && cp /home/claude/tts/pub/audio/* $D/audio/ && mkdir -p $D/audio_de && cp /home/claude/kubu/audio_de/* $D/audio_de/ && rm -rf $D/src && mkdir -p $D/src && cp -r /home/claude/kubu/src/js /home/claude/kubu/src/order.txt /home/claude/kubu/src/shell.html /home/claude/kubu/src/README.md /home/claude/kubu/src/build.py /home/claude/kubu/src/pwa $D/src/
cd /home/claude/cikguikhwansuhaimi.github.io && git add flying-fortress && git -c user.name="Cikgu Ikhwan" -c user.email="noreply@users.noreply.github.com" commit -qm "$1" && git -c push.negotiate=true push origin HEAD 2>&1 | tail -1
