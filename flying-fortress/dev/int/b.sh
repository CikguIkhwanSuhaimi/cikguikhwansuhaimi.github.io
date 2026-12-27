cd /home/claude/jawa&&python3 mk.py>/dev/null; bash /home/claude/int/sync.sh|tail -1; cd /home/claude/t; python3 pem.py|cut -c1-300|head -4; python3 pe.py|head -4
cat /home/claude/kubu/src/js/*.js | grep -oE "^(async )?function \w+" | sort | uniq -d;cat /home/claude/kubu/src/js/*.js | grep -oE "^const \w+" | sort | uniq -d
