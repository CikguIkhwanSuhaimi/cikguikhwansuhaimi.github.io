cp /home/claude/int/int{us,de}geo.json /home/claude/int/int_*.png /home/claude/kubu/; cp /home/claude/int/int{us,de}geo.json /home/claude/int/int_*.png /home/claude/t/; cp /home/claude/kubu/sun_{us,de}.png /home/claude/kubu/{crew,face}{us,de}.json /home/claude/t/
cp /home/claude/kubu/*.q.json /home/claude/kubu/*.webp /home/claude/t/
cd /home/claude/kubu && python3 build.py && cd /home/claude/t && python3 build_test.py
