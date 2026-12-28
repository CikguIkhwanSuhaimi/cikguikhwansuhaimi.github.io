/* ---------- Dialog dinamik v2: vokab berlapis ikut watak + ingatan antara misi ----------
   Ayat = [pembuka watak] + isi topik + [penutup watak], atau imbas kembali: awalan + tempat + [susulan].
   Setiap serpihan ialah klip suara sendiri (pek "Nama_c"), jadi gabungan ribuan ayat semua bersuara.
   DE: setiap entri [subtitle English, audio Jerman]. Data diekstrak oleh /home/claude/tts/c2 (gen). */
/*CH2-BEGIN*/
const CH2={
us:{
 op:{
  Hank:['Listen up.','Alright, boys.','Here is the thing.','I will tell you something.'],
  Jack:['Ball here.','Yeah, well.','Funny thing.','Down here, I tell you.'],
  Zeke:['Hey, you know what?','Okay, joke time.','Here is a thought.','Brother, let me tell you.'],
  Eddie:['Um, guys?','Can I say something?','Is it just me, or','Sorry, but'],
  Walt:['Tail here.','Easy now.','Way I see it,','You know,'],
  Frank:['Nose here.','For the record,','Quick note.','Gentlemen,'],
  Ray:['Navigator here.','By my figures,','Just so you know,','Noted.'],
  Dan:['Radio room.','Hey, fellas.','So I was thinking,','Get this.']},
 cl:{
  Hank:['Stay sharp.','Mark my words.','That is all.'],
  Jack:['Ball out.','Anyway.','Just saying.'],
  Zeke:['Laugh, it is free.','Swear to God.','Do not tell my mother.'],
  Eddie:['Right?','Sorry.','I am okay.'],
  Walt:['We will be fine.','Steady now.','Over.'],
  Frank:['Carry on.','Over.','End of note.'],
  Ray:['Plus or minus.'],
  Dan:['Over and out.','Just a thought.','Copy that.']},
 body:{
  cold:['My fingers stopped talking to me an hour ago.','The heated suit is working on one side only. The wrong side.','Frost on the inside of the glass again.','Somebody check if my nose is still on my face.','I can see my breath freezing on the gun sight.','Forty below. They should pay us double.'],
  home:['My girl writes that the corn came in tall this year.','Back home they are sitting down to breakfast right now.','I keep a picture of the house in my jacket. Right over my heart.','My kid brother wants to join up. I told him to stay a farmer.','When this is over I am going to sleep for a week.','My mother lights a candle every time I fly.'],
  food:['I would trade my stripes for a real steak.','Powdered eggs should be a war crime.','Somebody saved me a chocolate bar, right?','The mess sergeant swears that was beef.','I can still taste that coffee. Not in a good way.'],
  sky:['Look at that sky. You could almost forget why we are here.','Clouds look like snowfields from up here.','Sun on the wings. Pretty as a postcard.','You can see the whole coast from here.','Contrails behind us, like chalk on a blackboard.'],
  fear:['I am not scared. I am just very, very alert.','Every time we cross the coast my stomach drops.','Nobody sleeps the night before one like this.','I counted the empty beds this morning.','Do not think about it. Watch your sector.','The quiet is the worst part.'],
  luck:['I wore the same socks every mission. Not changing now.','Nobody touch my rabbit foot.','Third mission on this ship. She has not let us down yet.','Knock on wood. Somebody find wood.','Lucky number today. I can feel it.'],
  tired:['My eyes feel like sandpaper.','Four hours of sleep and a cup of mud.','I could sleep standing up in here.','How long until the coast? Asking for my back.'],
  ship:['Number three sounds a little rough.','She is flying heavy today.','I love this old crate. Do not tell her.','The rivets on my side are shaking again.','Listen to those engines. Sweet music.'],
  escort:['Little friends up high. I like seeing them.','Those fighter boys have it easy. One engine, no flak.','Once the escort turns back, it gets lonely up here.','I count four of ours. That is four more than none.'],
  target:['Bomb run is the longest ten minutes of my life.','Straight and level over the target. Every time.','They will be waiting for us at the target.','Let us hit it right so we do not have to come back.'],
  home2:['Bomb bay is empty. Every mile now is a mile closer to home.','England is out there somewhere under the clouds.','I can almost smell the coffee at Thurleigh.','Keep watching. They love to jump us on the way home.']},
 pre:['I still dream about','Nothing could be worse than','Every time I close my eyes I see','Do not mention'],
 post:['We lost good men there.','The flak was like a black wall.','I never want to see it again.','Thought we were done for that day.'],
 pl:['Saint-Nazaire.','Lorient.','Emden.','Wilhelmshaven.','Bremen.','Kiel.','Hamburg.','Gelsenkirchen.','Cologne.','Schweinfurt.','Regensburg.','Leuna.','Berlin.','Normandy.',...(JV?['Miri.','Labuan.','Kuching.','Tarakan.','Sungei Patani.','Jolo.','Balikpapan.','Kuala Lumpur.','Kuantan.','Kendari.','Makassar.','Muntok.','Bali.']:[])]
},
de:{
 op:{
  Willi:[['Willi here.','Hier Willi.'],['Listen, boys.','Hört mal, Jungs.'],['In Spain we used to say,','In Spanien haben wir immer gesagt,'],['Let me tell you something.','Ich sag euch was.']],
  Otto:[['Typical.','Typisch.'],['If you ask me,','Wenn ihr mich fragt,'],['Herrgott,','Herrgott noch mal,'],['Down here in the bathtub,','Hier unten in der Badewanne,']],
  Hans:[['Hey, Heinz,','Du, Heinz,'],['Joke time, Berlin style.','Witz des Tages, auf Berlinerisch.'],['Know what my granny would say?','Wisst ihr, was meine Oma sagen würde?'],['Here is one for you.','Hier ist einer für euch.']],
  Heinz:[['Um, Herr Leutnant?','Äh, Herr Leutnant?'],['May I say something?','Darf ich was sagen?'],['Is it just me, or','Bin das nur ich, oder'],['Sorry, but','Entschuldigung, aber']],
  Karl:[['Observer here.','Hier Beobachter.'],['For the record,','Fürs Protokoll,'],['According to my map,','Laut meiner Karte,'],['Gentlemen,','Meine Herren,']]},
 cl:{
  Willi:[['Eyes open.','Augen auf.'],['Believe me.','Glaubt mir.'],['That is all.','Mehr nicht.']],
  Otto:[['Mark my words.','Merkt euch das.'],['Typical.','Typisch.'],['But nobody asks me.','Aber mich fragt ja keiner.']],
  Hans:[['Laugh, it is free.','Lachen ist umsonst.'],['Honest.','Ehrlich.'],['Do not tell my mother.','Sagt es nicht meiner Mutter.']],
  Heinz:[['Right?','Oder?'],['Sorry.','Entschuldigung.'],['I am fine.','Mir geht es gut.']],
  Karl:[['Carry on.','Weitermachen.'],['End of note.','Ende der Notiz.'],['Over.','Ende.']]},
 body:{
  cold:[['My fingers stopped feeling anything over the Channel.','Meine Finger spüren seit dem Kanal nichts mehr.'],['Frost on the inside of the glass again.','Schon wieder Eis innen an der Scheibe.'],['The flying suit is warm everywhere except where it counts.','Die Kombi ist überall warm, nur nicht da, wo es zählt.'],['Cold up here, even in August.','Kalt hier oben, sogar im August.']],
  home:[['My mother writes that the harvest is good this year.','Meine Mutter schreibt, die Ernte ist gut dieses Jahr.'],['At home they are sitting down to coffee and cake right now.','Zu Hause sitzen sie jetzt beim Kaffee und Kuchen.'],['I keep Grete\'s photo in my breast pocket.','Ich habe das Foto von Grete in der Brusttasche.'],['My little brother wants to join the Luftwaffe. I told him to stay a baker.','Mein kleiner Bruder will zur Luftwaffe. Ich hab ihm gesagt, er soll Bäcker bleiben.'],['When this is over I will sleep for a week.','Wenn das hier vorbei ist, schlafe ich eine Woche lang.']],
  food:[['Ersatzkaffee again. It tastes of burnt acorns.','Schon wieder Ersatzkaffee. Schmeckt nach verbrannten Eicheln.'],['The French bakery in the village makes real bread.','Die Bäckerei im Dorf backt richtiges Brot.'],['Somebody saved me a piece of Schokolade, right?','Hat mir jemand ein Stück Schokolade aufgehoben?'],['The cook swears that was beef.','Der Koch schwört, das war Rindfleisch.']],
  sky:[['Look at those white cliffs. Pretty, for an enemy coast.','Schaut euch die weißen Klippen an. Hübsch, für eine feindliche Küste.'],['Blue sky everywhere. Bad for us, good for the Spitfires.','Überall blauer Himmel. Schlecht für uns, gut für die Spitfires.'],['From up here England looks like a garden.','Von hier oben sieht England aus wie ein Garten.'],['The Channel is flat as a mirror today.','Der Kanal ist heute glatt wie ein Spiegel.']],
  fear:[['I am not afraid. I am only very, very awake.','Ich hab keine Angst. Ich bin nur sehr, sehr wach.'],['Every time we cross the coast my stomach turns over.','Jedes Mal über der Küste dreht sich mir der Magen um.'],['Three crews did not come back yesterday.','Gestern sind drei Besatzungen nicht zurückgekommen.'],['Do not think about it. Watch your sector.','Nicht nachdenken. Pass auf deinen Bereich auf.'],['They said the RAF was finished. They lied.','Sie haben gesagt, die RAF ist am Ende. Gelogen.']],
  luck:[['Nobody touch my lucky charm.','Keiner fasst meinen Glücksbringer an.'],['Same scarf every mission. I am not changing it now.','Jeden Feindflug derselbe Schal. Den wechsle ich jetzt nicht.'],['Our Anton has never let us down.','Unsere Anton hat uns noch nie im Stich gelassen.'],['Knock on wood. Somebody find wood.','Toi toi toi. Klopft auf Holz.']],
  tired:[['Three hours of sleep in a farmhouse loft.','Drei Stunden Schlaf auf einem Dachboden.'],['My eyes feel like sandpaper.','Meine Augen fühlen sich an wie Schmirgelpapier.'],['I could sleep standing up in here.','Ich könnte hier drin im Stehen schlafen.']],
  ship:[['The left Jumo sounds a little rough.','Der linke Jumo klingt ein bisschen rau.'],['She is flying heavy with the bombs.','Sie ist schwer mit den Bomben.'],['I love this old Heinkel. Do not tell her.','Ich liebe diese alte Heinkel. Sagt es ihr nicht.'],['Listen to those engines. Like music.','Hört euch die Motoren an. Wie Musik.']],
  escort:[['The Messerschmitts are with us. For now.','Die Messerschmitts sind bei uns. Noch.'],['Ten minutes over London, then the 109s must turn back.','Zehn Minuten über London, dann müssen die Hundertneuner umkehren.'],['Our fighters fly too high. They should stay close.','Unsere Jäger fliegen zu hoch. Die sollten näher bleiben.']],
  target:[['The bomb run is the longest minute of my life.','Der Zielanflug ist die längste Minute meines Lebens.'],['Straight and level over the target. Every time.','Über dem Ziel geradeaus und ruhig. Jedes Mal.'],['They will be waiting for us at the target.','Am Ziel warten sie schon auf uns.']],
  home2:[['Bombs gone. Every kilometre now brings us home.','Bomben sind weg. Jeder Kilometer bringt uns jetzt nach Hause.'],['There is the French coast. Almost there.','Da ist die französische Küste. Fast geschafft.'],['Watch out. They like to catch us on the way back.','Aufpassen. Auf dem Rückweg erwischen sie uns gern.']]},
 pre:[['I still dream about','Ich träume immer noch von'],['Nothing could be worse than','Nichts kann schlimmer sein als'],['Do not talk to me about','Sprich mir nicht von']],
 post:[['We lost good men there.','Da haben wir gute Männer verloren.'],['The Spitfires came from everywhere.','Die Spitfires kamen von überall.'],['I never want to see it again.','Das will ich nie wieder sehen.']],
 pl:[['Dover.','Dover.'],['Hawkinge.','Hawkinge.'],['Manston.','Manston.'],['Portland.','Portland.'],['Kenley.','Kenley.'],['Biggin Hill.','Biggin Hill.'],['Hornchurch.','Hornchurch.'],['Thames Haven.','Thames Haven.'],['North Weald.','North Weald.'],['London.','London.'],['Woolston.','Woolston.'],['Filton.','Filton.']]
},
/* baris tetap baru (dalam pek yang sama) */
fix:{us:[],de:[
 ['Pilot','Night raid. We fly the Knickebein beam to the target.','Nachtangriff. Wir fliegen auf dem Knickebein-Leitstrahl zum Ziel.'],
 ['Karl','London is burning ahead. You can see the fires from the coast.','Vor uns brennt London. Die Brände sieht man schon von der Küste.'],
 ['Willi','Night fighters are rare. Watch the searchlights instead.','Nachtjäger gibt es kaum. Achtet lieber auf die Scheinwerfer.'],
 ['Control','Seenotdienst informed. A He 59 is landing beside the dinghy.','Seenotdienst ist verständigt. Eine He 59 wassert neben dem Schlauchboot.'],
 ['Control','Seenotdienst is searching. The weather is bad, the He 59 cannot see anything.','Der Seenotdienst sucht. Das Wetter ist schlecht, die He 59 sieht nichts.'],
 ['Pilot','They are in the water. I can see the yellow dye in the sea.','Sie sind im Wasser. Ich sehe den gelben Farbfleck im Meer.']]}
};
/*CH2-END*/
/* ---- ingatan antara misi: baris yang disebut dalam 4 misi terakhir dielak bila ada pilihan lain ---- */
const VMK='kubuVoxMem1'+(DE?'DE':TDW?'TDW':JV?'MAL':'');let VMEM={};try{VMEM=JSON.parse(localStorage.getItem(VMK))||{};}catch(e){VMEM={};}
const vmNow=()=>(typeof camp!=='undefined'&&camp&&!endless?(camp.m||0):1000+((typeof endLeg==='number'?endLeg:0)+(VMEM._e||0)*50));
function vmSave(){try{const n=vmNow();for(const k in VMEM)if(k!=='_e'&&n-VMEM[k]>8)delete VMEM[k];localStorage.setItem(VMK,JSON.stringify(VMEM));}catch(e){}}
function vmFresh(a){const n=vmNow(),f=a.filter(x=>{const t=typeof x==='string'?x:x[0];const m=VMEM[t];return m===undefined||n-m>=4;});return f.length?f:a;}
function vmMark(t){VMEM[t]=vmNow();}
/* ---- komposer ---- */
const C2=DE?CH2.de:CH2.us,C2E=x=>typeof x==='string'?x:x[0];
function c2Topic(){const T=[];
  if(AL>3000||weather==='night')T.push('cold','cold');
  if(weather==='clear'||weather==='dawn')T.push('sky');
  if(!bombDropped&&rstate==='in'){T.push('target','fear');if(mis&&TGT[mis.t]&&TGT[mis.t].d>=1.6)T.push('fear','fear');}
  if(bombDropped)T.push('home2','home2','home');
  if(escOn||JV||TDW)T.push('escort');
  if(mt>300)T.push('tired');
  T.push('home','food','luck','ship','fear');
  return pick(T);}
function c2Line(){
  const alive=CREW.filter((g,i)=>!g.dead&&!g.sub&&!GOFF.has(i)&&C2.op[g.name]);if(!alive.length)return null;
  const g=pick(alive),sp=g.name;let parts=[];
  /* imbas kembali misi lepas yang teruk */
  const L=(typeof camp!=='undefined'&&camp&&!endless&&camp.log||[]).filter(l=>(l.l>=1||!l.ok||l.h>20)&&TGT[l.t]);
  if(L.length&&Math.random()<.22){const l=pick(L),pi=c2Place(l.t);if(pi>=0){parts=[C2E(pick(vmFresh(C2.pre))),C2E(C2.pl[pi])];if(Math.random()<.6)parts.push(C2E(pick(vmFresh(C2.post))));}}
  if(!parts.length){const B=C2.body[c2Topic()]||C2.body.home;const b=pick(vmFresh(B));parts=[C2E(b)];vmMark(C2E(b));
    if(Math.random()<.45)parts.unshift(C2E(pick(C2.op[sp])));if(Math.random()<.35)parts.push(C2E(pick(C2.cl[sp])));}
  return `${sp}: ${parts.join(' ')}`;}
function c2Place(t){const n=(TGT[t]&&TGT[t].n)||'';const P=C2.pl.map(C2E);
  for(let i=0;i<P.length;i++){const w=P[i].replace('.','');if(n.indexOf(w)>=0||(w==='Saint-Nazaire'&&/Nazaire/.test(n))||(w==='Dover'&&/Dover/.test(n)))return i;}
  if(/Supermarine/.test(n))return P.indexOf('Woolston.');if(/Bristol/.test(n))return P.indexOf('Filton.');if(/Thames/.test(n))return P.indexOf('Thames Haven.');return -1;}
