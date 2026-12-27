# r.sh "fac fac" kes.json w h petak [lajur]
rm -f /tmp/mn_*.png /tmp/q_*.png; cd /home/claude/t
for f in $1; do python3 mn.py $f $2 $3 $4 > /tmp/r_$f.txt 2>&1; echo "== $f"; grep -v "^CON\|^  \|^    \|Traceback" /tmp/r_$f.txt | cut -c1-330; n=$(ls /tmp/mn_${f}_*.png 2>/dev/null | wc -l); [ $n -gt 0 ] && python3 /home/claude/jawa/s.py $f $n $5 $6 && cp /tmp/q.png /tmp/q_$f.png; done
