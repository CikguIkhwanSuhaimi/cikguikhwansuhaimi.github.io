cd /home/claude/t; for c in "an2.py lb" "hf2.py lb" "ka2.py lb" "uia.py lb 360 780" "uia.py lb 915 412" "camp1.py lb 1"; do echo "== $c: $(timeout 220 python3 $c 2>&1 | tail -3 | cut -c1-260)"; done
