# terjemahan tangan untuk serpihan pendek (sambungan panggilan dinamik)
NUM={'1':'eins','2':'zwei','3':'drei','4':'vier','5':'fünf','6':'sechs','7':'sieben','8':'acht','9':'neun','10':'zehn','11':'elf','12':'zwölf'}
FR={
 '...Ten seconds.':'...Zehn Sekunden.','Aborting. Number':'Wir brechen ab. Nummer','After':'Nach','Anyone see Emil?':'Sieht jemand Emil?','Anyone see chutes?':'Sieht jemand Schirme?',
 'BOMBS AWAY!':'Bomben los!','Back in business.':'Wieder einsatzbereit.','Bandit,':'Indianer,','Beautiful shot!':'Schöner Treffer!','Belly landing! Brace!':'Bauchlandung! Festhalten!',
 'Blown apart!':'In Stücke gerissen!','Bogey at':'Unbekannter auf','Bogey,':'Unbekannter,','Bomb hit! Aaa-':'Bombentreffer! Aaah-','Cleared. Firing again.':'Behoben. Schieße wieder.',
 'Coming up on':'Gleich über','Contact,':'Feindberührung,','Could be worse.':'Könnte schlimmer sein.','Crossing into':'Einflug über','Enemy fighter,':'Feindjäger,','Entering':'Einflug in','Entering the':'Einflug in den',
 'Every day.':'Jeden Tag.','Expect company.':'Rechnet mit Besuch.','Fighter':'Jäger','Fighter down!':'Jäger abgeschossen!','Fighter,':'Jäger,','Fire is out.':'Feuer ist aus.','Gear up.':'Fahrwerk ein.',
 'Good kill!':'Guter Abschuss!','Good news?':'Gute Nachrichten?','Got him!':'Hab ihn!','Gun is clear.':'Waffe frei.','Gun jammed!':'Ladehemmung!','Hard! Hold on!':'Hart! Festhalten!','He exploded!':'Er ist explodiert!',
 'He is burning!':'Er brennt!','Heads up,':'Achtung,','His wing folded!':'Sein Flügel ist abgeknickt!','Hostile,':'Feind,','Hurricane,':'Hurricane,','In position.':'In Position.','Is it pretty?':'Ist sie hübsch?',
 'Keep them coming!':'Immer her damit!','Knock on something.':'Klopf auf Holz.','Long day.':'Langer Tag.','Losing control!':'Verliere die Kontrolle!','Nice shooting!':'Gut geschossen!','Nothing.':'Nichts.',
 'Number':'Nummer','Oh, brother.':'Ach du meine Güte.','Only':'Nur','Out the hatch!':'Raus aus der Luke!','Over':'Über','Passing':'Wir passieren','Pilot hit!':'Flugzeugführer getroffen!','Pilot is out!':'Flugzeugführer ist raus!',
 'Poor devils...':'Arme Teufel...','Reloading! Cover me!':'Trommelwechsel! Gebt mir Deckung!','Runway threshold. Standby!':'Bahnanfang. Bereithalten!','Sixty.':'Sechzig.','Eighty.':'Achtzig.','Splashed one!':'Einen runtergeholt!',
 'Tail is gone!':'Das Leitwerk ist weg!','Tail shot away!':'Leitwerk weggeschossen!','Tail shot off!':'Leitwerk abgeschossen!','Tank is leaking!':'Der Tank leckt!','That is':'Das ist','They got me!':'Sie haben mich erwischt!',
 'This is':'Hier ist','Tommy,':'Tommy,','Touchdown. Good landing.':'Aufgesetzt. Gute Landung.','Trouble,':'Ärger,','Unfriendly,':'Feindlich,','Useless. Absolutely useless.':'Nutzlos. Völlig nutzlos.',
 'Watch it!':'Pass auf!','Who, the farmers?':'Wer, die Bauern?','Wing folded!':'Flügel abgeknickt!','Wing is gone!':'Der Flügel ist weg!','Wing is off!':'Flügel ab!','Spitfire,':'Spitfire,',
 'approaching fast!':'kommt schnell näher!','climbing from below,':'steigt von unten,','closing fast!':'kommt schnell ran!','coming in!':'kommt rein!','diving from above,':'stürzt von oben,','dropping on us,':'stößt auf uns herab,',
 'eyes open!':'Augen auf!','four abreast,':'vier nebeneinander,','from both sides,':'von beiden Seiten,','get ready!':'fertigmachen!','here they come!':'da kommen sie!','high!':'hoch!','high,':'hoch,','in a string,':'in Reihe,',
 'is on fire!':'brennt!','is out!':'ist ausgefallen!','just one,':'nur einer,','level!':'gleiche Höhe!','level,':'gleiche Höhe,','line abreast,':'in Linie nebeneinander,','line astern,':'hintereinander,','lone fighter,':'einzelner Jäger,',
 'low and rising,':'tief und steigend,','low!':'tief!','low,':'tief,','pincer move,':'Zangenangriff,','single bandit,':'einzelner Indianer,','stay sharp!':'wachsam bleiben!','territory. Guns ready.':'Feindgebiet. Waffen klar.',
 'three abreast,':'drei nebeneinander,','two abreast,':'zwei nebeneinander,','watch it!':'pass auf!','splitting left and right,':'teilen sich links und rechts,','one behind the other,':'einer hinter dem anderen,',
 'one on his own,':'einer allein,','diving out of the sun,':'aus der Sonne,','Messerschmitt,':'Messerschmitt,',
}
ST={'all quiet.':'alles ruhig.','check.':'meldet sich.','clear.':'frei.','eyes open.':'Augen offen.','nothing yet.':'noch nichts.','okay.':'in Ordnung.','oxygen fine.':'Sauerstoff gut.','oxygen okay.':'Sauerstoff in Ordnung.','ready.':'bereit.'}
POS={'Dorsal':'B-Stand','Ventral':'C-Stand','Left beam':'Seitenstand links','Right beam':'Seitenstand rechts','Nose':'A-Stand','Radio room':'Funkraum'}
import re
def frag(t):
    if t in FR:return FR[t]
    if t in NUM:return NUM[t]
    m=re.match(r"^(\d+) o'clock$",t)
    if m:return NUM[m.group(1)]+' Uhr'
    m=re.match(r'^(Dorsal|Ventral|Left beam|Right beam|Nose|Radio room), (.+)$',t)
    if m and m.group(2) in ST:return POS[m.group(1)]+', '+ST[m.group(2)]
    if re.match(r'^[A-Z][A-Za-z\-]+( [A-Z][A-Za-z\-]+)*[,.?]?$',t) and len(t.split())<=3:return t   # nama tempat/orang
    return None
