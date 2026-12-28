cd /home/claude/int; python3 gen_lb.py 192 | tail -1; cp intlbgeo.json int_lb*.png /home/claude/kubu/; python3 pack.py 2>&1 | grep intlb
