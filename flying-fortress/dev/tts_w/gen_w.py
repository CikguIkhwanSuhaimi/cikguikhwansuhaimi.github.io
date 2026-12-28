# pek suara berita: python3 gen_w.py us|de   (baris dari nl.json, dijana oleh nl.py daripada berita.js)
import json,sys,os,numpy as np,wave,subprocess
de=sys.argv[1]=='de';J=json.load(open('/home/claude/tts/w/nl.json'))['de' if de else 'us']
DEU=["Deutsche Kampfflugzeuge griffen Jägerflugplätze in Südengland an. Hallen und Startbahnen wurden getroffen.","Deutsche Kampfflugzeuge griffen Flugplätze in Südengland an. Gute Wirkung wurde beobachtet.","Ein wichtiges britisches Flugzeugwerk wurde von schweren Bomben getroffen.","Ein Flugzeugwerk in England wurde durch die Wolken angegriffen.","In den Öltanks an der Themse wüten große Brände.","Öllager an der englischen Küste wurden angegriffen.","Die Hafenanlagen wurden mit starken Kräften angegriffen. Die Brände waren von der französischen Küste zu sehen.","Hafenanlagen in England wurden angegriffen.","Im Kanal wurde ein Geleitzug zersprengt. Mehrere Schiffe wurden versenkt.","Im Kanal wurden Schiffe angegriffen.","Rüstungsbetriebe in England wurden mit großem Erfolg angegriffen.","Militärisch wichtige Ziele in England wurden angegriffen.","Wegen der Wetterlage nur geringe Tätigkeit in der Luft.","Alle eigenen Flugzeuge kehrten zurück.","Einige eigene Flugzeuge werden vermisst.","Der Feind verlor zahlreiche Flugzeuge. Die eigenen Verluste waren gering.",
"Ich hab die Nachrichten aus der Heimat. Hört mal zu.","Geringe Tätigkeit. Wir haben sechs Stunden gefroren.","Das waren wir! Der redet von uns!","Ausnahmsweise stimmt es sogar.","Gute Wirkung. Wir haben einen Kohlacker getroffen.","Das war kein guter Tag. Ich weiß, was ich gesehen habe.","Die eigenen Verluste waren gering. Erzähl das mal den leeren Betten.","Der war ja nicht dabei.","Die steigen nicht mehr so früh auf wie sonst. Die sparen Sprit.","Weniger als letzte Woche. Die Werke haben es wohl gespürt.","Kein Staub auf ihren Plätzen. Da unten startet keiner.","Die haben alles repariert. Schaut mal, wie viele es wieder sind."]
if de:
    assert len(J)==len(DEU),(len(J),len(DEU));os.chdir('/home/claude/tts/de/w');exec(open('gen_de.py').read().split('part=int')[0])
    from scipy.signal import resample
    VO['News']=('thorsten-medium',.90);LS['News']=1.06
    NM=json.load(open('/home/claude/tts/w/names_de.json'))
    L=[(NM.get(s,s),t,d) for (s,t),d in zip(J,DEU)]
else:
    sys.path.insert(0,'/home/claude/tts');os.chdir('/home/claude/tts')
    from f0 import synth,ids
    exec(open('gen.py').read().split('part=int')[0].split('from f0 import synth,ids')[1]);VO['News']='p360';LS['News']=1.02
    L=[(s,t,t) for s,t in J]
from scipy.signal import butter,sosfilt
sos=butter(4,[320,3300],'bandpass',fs=22050,output='sos')
def trim(a):
    th=np.abs(a).max()*.03;idx=np.where(np.abs(a)>th)[0];return a[max(idx[0]-200,0):idx[-1]+400]
by={}
for sp,t,d in L:by.setdefault(sp,[]).append((t,d))
AD='/home/claude/kubu/audio_de' if de else '/home/claude/tts/pub/audio';ix=json.load(open(AD+'/idx.json'))
for sp,items in by.items():
    off={};buf=[];pos=0;gap=np.zeros(int(.12*22050))
    for t,d in items:
        if de:
            Lv=lvl(t);ls,pt=PAR[Lv];mk,pf=VO[sp];V=M[mk];sid=(1 if Lv==2 else 4) if mk==TE else None
            a=np.concatenate([c.audio_int16_array for c in V.synthesize(d,syn_config=SynthesisConfig(speaker_id=sid,length_scale=ls*LS.get(sp,1.0)))]).astype(float)
            if V.config.sample_rate!=22050:a=resample(a,int(len(a)*22050/V.config.sample_rate))
            a=trim(a);a=resample(a,int(len(a)/(pt*pf)))
        else:a=trim(synth(d,ids[VO[sp]],LS.get(sp,1.0)).astype(float))
        a=sosfilt(sos,a);a=np.tanh(a/(np.abs(a).max()*.55))*.9;a=a/np.abs(a).max()*.85
        off[t]=[round(pos/22050,3),round(len(a)/22050,3)];buf+=[a,gap];pos+=len(a)+len(gap)
    y=(np.concatenate(buf)*32767).astype(np.int16);fn=f'{AD}/{sp}_w'
    w=wave.open('/tmp/_w.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(22050);w.writeframes(y.tobytes());w.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/_w.wav','-ac','1','-ar','22050','-c:a','libmp3lame','-b:a','24k',fn+'.mp3'],check=True)
    ix[sp+'_w']=off;print(sp,len(off),round(pos/22050,1),'s')
json.dump(ix,open(AD+'/idx.json','w'),ensure_ascii=False)
