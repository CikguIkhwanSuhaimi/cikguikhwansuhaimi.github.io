/* ---------- straggler, keputusan pilot, bail out (kau gunner: pilot yang arah), nasib ikut tempat jatuh ---------- */
const SG={on:false,lone:false,t:0,decT:0,said:{},cloudT:0,div:null,sep:false,jump:null,bell:0,res:null,escSaid:false};
(function(){const b=document.createElement('button');b.id='bailbtn';b.style.cssText='position:fixed;left:50%;bottom:22%;transform:translateX(-50%);z-index:9;display:none;background:#b3261e;color:#fff;border:2px solid #ffd27a;font:bold 18px monospace;padding:14px 26px;border-radius:10px;letter-spacing:.1em';b.textContent='JUMP';b.addEventListener('pointerdown',e=>{e.stopPropagation();SG.wantJump=true;});document.body.appendChild(b);})();
(function(){const st=document.createElement('style');st.textContent='body.bail #fire,body.bail #turrets,body.bail #hbtn,body.bail #tl,body.bail #wave,body.bail #hicons,body.bail #hctx,body.bail #scrT,body.bail #scrB,body.bail #cracks,body.bail #sight,body.bail #iceglass,body.bail #wet,body.bail #k13,body.bail #wipe{display:none!important}';document.head.appendChild(st);})();
function sgReset(){document.body.classList.remove('bail');Object.assign(SG,{on:false,lone:false,t:0,decT:rnd(20,30),said:{},cloudT:0,div:null,sep:false,jump:null,bell:0,res:null,escSaid:false});const b=$('bailbtn');if(b)b.style.display='none';}
const sgSay=(k,a)=>{if(SG.said[k])return;SG.said[k]=1;radio(pick(a));};
/* di mana kita sekarang (peta): eng / sea / occ / ger / neutral */
function sgWhere(){
  if(!mis||!rpts.length)return'eng';const q=nvAt();
  const onL=LAND.some(pl=>pip(q.x,q.y,pl));if(!onL)return'sea';
  if(JV)return jvWhere(q);if(TDW)return tdWhere(q);
  const home=LAND.find(pl=>pip(BASE.x,BASE.y,pl));if(home&&pip(q.x,q.y,home))return'eng';
  if(curTh!=='eur')return'occ';   /* bob: England = wilayah musuh */
  const lon=q.x/34.3-5,lat=q.y/55.6+47;
  if(lat<47.8&&lon>6&&lon<10.5)return'neutral';
  if(lon>7||(lon>6.1&&lat>49.5&&lat<51.8))return'ger';return'occ';}
function sgNeutral(){if(TDW&&rpts.length){const q=nvAt(),x=TDX(27.2),y=TDY(38.4);return{to:'Turkey',fld:'Izmir',x,y,d:Math.hypot(x-q.x,y-q.y)*KMU};}if(curTh!=='eur'||!rpts.length)return null;const q=nvAt();
  const N=[{to:'Switzerland',fld:'Dubendorf',x:GLX(8.6),y:GLY(47.4)},{to:'Sweden',fld:'Bulltofta',x:GLX(13),y:GLY(55.6)}];
  let b=null;for(const n of N){const d=Math.hypot(n.x-q.x,n.y-q.y)*KMU;if(!b||d<b.d)b=Object.assign({d},n);}return b;}
function sgHomeKm(){if(!rpts.length)return 0;const q=nvAt();return Math.hypot(BASE.x-q.x,BASE.y-q.y)*KMU;}
function sgStep(dt){
  if(state!=='play'||NET.role==='client'||!(rstate==='in'||rstate==='bomb'||rstate==='out'))return;
  const F=wingmen.filter(w=>w.ok&&w.state==='form'&&!w.jn&&!w.sep);
  const gz=F.length?F.reduce((a,w)=>a+w.base.z,0)/F.length:0,gy=F.length?F.reduce((a,w)=>a+w.base.y,0)/F.length:0;
  SG.lone=!F.length;
  const behind=F.length&&(gz<-420||gy>220);
  SG.t=behind?SG.t+dt:Math.max(0,SG.t-dt*2);
  if(!SG.on&&SG.t>3){SG.on=true;SG.decT=rnd(18,28)*tcW();tlAdd('Fell out of formation');
    const eng=P.e.filter(v=>v>0).length;
    radio(eng<=2?pick(['Pilot: We cannot hold formation on two engines. We are falling behind.','Pilot: I am losing them. Two engines will not keep us up with the group.'])
      :pick(['Pilot: We are dropping back. I cannot keep up with the box.','Pilot: The group is pulling away from us. We are a straggler now.']));
    setTimeout(()=>{if(state==='play'&&SG.on){radio(pick(['Eddie: We are on our own? Out here?','Hank: Stragglers draw every fighter in the sky. Heads on a swivel.','Walt: Nobody covering our tail now. It is just us.']));}},3500);}
  if(!SG.on)return;
  // formasi hilang dari pandangan bila kita berpisah haluan
  if(SG.sep)wingmen.forEach(w=>{if(w.ok&&!w.bk&&w.base.z<=-860){w.m.visible=false;w.sep=true;}});
  if(SG.cloudT>0){for(const f of fighters)if(f.state==='fly'&&f.kind!=='escort'&&f.mode==='approach'&&Math.random()<dt*.12){f.mode='egress';f.age=99;}SG.cloudT-=dt;if(SG.cloudT<=0)radio(pick(['Pilot: Out of the cloud. Eyes open again.','Pilot: We are in the clear. They may find us again.']));}
  if(SG.div){SG.div.T-=dt;
    if(SG.div.T<12&&!SG.div.s1){SG.div.s1=1;radio(SG.div.to==='Turkey'?'Pilot: Turkish coast ahead. Two fighters are waving us down.':SG.div.to==='Switzerland'?'Pilot: Swiss border below. Two fighters with white crosses coming up. They want us to follow them down.':'Pilot: Swedish coast ahead. A Swedish fighter is waving us down.');}
    if(SG.div.T<=0){SG.res={kind:'neut',to:SG.div.to,fld:SG.div.fld,where:'neutral'};tlAdd(`Landed in ${SG.div.to}, crew interned`);startLanding();}
    return;}
  if(VG.in&&!(P.hull<15||P.wl<12||P.wr<12||P.tail<12||P.spread.some(Boolean)))return;   /* sudah ada formasi lain: pilot kekal bersama mereka */
  SG.decT-=dt;if(SG.decT>0)return;SG.decT=rnd(30,45)*tcW();
  // keputusan pilot ikut keadaan sebenar
  const eng=P.e.filter(v=>v>0).length,hk=sgHomeKm(),nt=sgNeutral(),where=sgWhere();
  const fuelKm=fuel*2900*.86,cloudy=weather==='over'||weather==='fog'||weather==='haze';
  const wreck=P.hull<15||P.wl<12||P.wr<12||P.tail<12||P.spread.some(Boolean);
  if(wreck){sgBailOrder(P.spread.some(Boolean)?'fire':'struct');return;}
  if(rstate==='in'&&!SG.sep&&rs<sT*.75&&(eng<=2||P.hp<45)){SG.sep=true;SG.decT=60;
    radio(pick(['Pilot: We will never catch them. Frank, salvo the bombs. We are turning for home.','Pilot: That is it, we are aborting. Bombs away safe, turning back for England.']));
    setTimeout(()=>{if(state==='play'&&rstate==='in')plnHome(true);},3600);return;}
  if(nt&&eng<=2&&nt.d<hk*.5&&nt.d<380&&(fuelKm<hk*1.05||P.hp<40)&&where!=='sea'){SG.div={to:nt.to,fld:nt.fld,T:rnd(70,100)};SG.sep=true;
    radio(nt.to==='Turkey'?pick(['Pilot: We will not make Africa. Turkey is closer, and Turkey is neutral.','Pilot: Turning for Turkey. Better interned than in the drink.']):nt.to==='Switzerland'?pick(['Pilot: We will not make England. Switzerland is closer. Turning south.','Pilot: Not enough fuel or engines to get home. Heading for Switzerland, boys. The war is over for us.'])
      :pick(['Pilot: We will not make it across the North Sea. Sweden it is.','Pilot: Turning for Sweden. Better interned than in the drink.']));
    setTimeout(()=>{if(state==='play')radio(pick(TDW?['Jack: Interned... my mother will not even know where I am.','Hank: Keep shooting till we are over the border. They do not care where we are going.']:['Zeke: Switzerland? Chocolate and no flak. I can live with that.','Jack: Interned... my mother will not even know where I am.','Hank: Keep shooting till we are over the border. They do not care where we are going.']));},4000);return;}
  if(cloudy&&!(TDW&&AL<2500)&&SG.cloudT<=0&&Math.random()<.6){SG.cloudT=rnd(60,110);AL=Math.max(1500,AL-rnd(250,450));
    radio(pick(['Pilot: Diving for that cloud deck. Hold on to something.','Pilot: Going down into the clouds. Let them try to find us in there.']));return;}
  if(where==='sea'&&eng<=1)return;
  if(PLN.tn)return;if(!plnDeep()){sgSay('alone',['Pilot: Just us now. We never got as far as the enemy coast, but keep looking.','Pilot: We are alone, but still on our side. Eyes open anyway.']);return;}
  sgSay('alone',['Pilot: We are going home alone. Gunners, they will come in close. Make every burst count.','Pilot: Just us now. Keep calling them out, I will turn into their attacks.']);
}
/* pengurangan serangan semasa dalam awan: dipakai oleh pemilihan sasaran / pelancaran */
function sgTargetW(){return SG.cloudT>0?.35:VG.in?1.15:(SG.on||SG.lone)?2.1:1;}
/* ---- bail out: loceng, kau tekan JUMP (auto selepas 8 s) ---- */
function sgBailOrder(why){if(state!=='play')return;if(RD.on&&AL<400){rdCrash();return;}dnCause=why==='fire'?'api':'badan';
  SG.bailSaid=1;radio(why==='bomb'?'Pilot: Everybody out! Jump! I am right behind you!':why==='low'?'Pilot: We are too low to go on. Everybody out! Jump!':why==='fire'?'Pilot: The wing is burning, she is going to blow! Bail out! Bail out!':'Pilot: She is coming apart! Bail out! Everybody out!');SG.low=why==='low';loseP(dnCause);SG.low=false;}
function sgBellTick(dt){if(!AC||muted)return;SG.bell-=dt;if(SG.bell>0)return;SG.bell=.11;const t=AC.currentTime;
  const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=1180;g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(g);g.connect(MXB.s);o.start(t);o.stop(t+.1);}
function sgDownStep(dt){
  // dipanggil semasa state 'down'. Ditch: tunggang kapal ke laut. Lain: bail out.
  if(dnCause==='ditch')return false;
  const b=$('bailbtn');
  if(!SG.jump){sgBellTick(dt);if(b&&b.style.display==='none'){b.style.display='';b.textContent=cur===1?'GET OUT OF THE BALL':'JUMP';}
    const need=cur===1?3.2:1.2;   /* turret bola: kena putar bola ke hatch dulu */
    if(downT>8||(SG.wantJump&&downT>need))sgJump();
    return true;}
  const J=SG.jump;J.t+=dt;P.sink=18;
  J.v.z+=(P.v*.95-J.v.z)*Math.min(1,dt*.6);J.v.y+=((J.chute?-6:-50)+P.sink*4-J.v.y)*Math.min(1,dt*(J.chute?1.2:.5));J.v.x*=Math.exp(-dt*.4);
  J.p.addScaledVector(J.v,dt);
  if(!J.chute&&J.t>3.2){J.chute=true;sndBoom&&noiseBurst(.4,'lowpass',900,120,.35);radio(pick(['You: Chute is open. Thank God.','You: Canopy open. I can see the ship going down.']));}
  if(Math.random()<dt*1.6&&J.crew<7){J.crew++;spawnChutes(new V3(rnd(-8,8),rnd(-4,2),rnd(-6,10)),1);}
  if(Math.random()<dt*25){spawnPart('fire',rnd(-6,6),0,rnd(-3,3),0,rnd(0,2),0,3,3,.4,SPEED);spawnPart('smoke',rnd(-6,6),0,rnd(-3,3),0,rnd(1,3),0,4,12,3,SPEED);}
  if(J.t>11){$('fade').style.opacity=1;}
  if(J.t>13.5&&!(LBR&&RKP&&!RM.ld&&!NET.role&&J.t<24)){SG.jump=null;if(b)b.style.display='none';if(rmCan()&&sgWhere()==='occ')rmStart();else endMission('down');}
  return true;}
function sgJump(){SG.wantJump=false;document.body.classList.add('bail');const b=$('bailbtn');if(b)b.style.display='none';
  const T=TURRETS[cur],p=new V3(T.p[0],T.p[1],T.p[2]);
  if(LBR&&!NET.role)rmLoad();SG.jump={t:0,p,v:new V3(p.x<0?-4:p.x>0?4:0,-2,0),chute:false,crew:0};tlAdd('Bailed out');
  radio(pick(['You: Going out! Going out now!','You: Out the hatch!']));vib([40,30,80]);}
/* kamera semasa terjun: lihat kapal jatuh, langit dan payung kru */
function sgCam(time){const J=SG.jump;if(!J)return false;
  barrels.visible=false;ringS.visible=false;portals.forEach(g=>{if(g)g.visible=false;});NEARU.value=0;$('frame').style.visibility='hidden';$('sight').style.display='none';
  camera.position.copy(J.p);camera.up.set(0,1,0);
  const tgt=new V3(0,0,0);if(J.chute)tgt.set(J.p.x*.3,J.p.y-60,J.p.z-40);
  camera.lookAt(tgt);if(!J.chute)camera.rotateZ(Math.sin(time*2.3)*.6+time*1.4);else camera.rotateZ(Math.sin(time*.8)*.06);
  return true;}
/* nasib ikut tempat */
function sgFate(where,isYou){const r=Math.random(),bad=weather==='fog'||weather==='night';
  if(where==='eng')return'back';
  if(where==='sea')return r<(bad?.42:.66)?'rescued':'lost';
  if(where==='neutral')return'interned';
  if(where==='ger')return r<.04?'kia':r<.07?'evade':'pow';
  return r<.05?'kia':r<.24?'evade':'pow';}
const FATE_TXT={back:'came down over '+(DE?'France':JV||TDW?'friendly ground':'England')+' and made it back to base',rescued:DE?'was pulled out of the sea by a rescue boat':JV?'was picked up from the sea by a '+(LBR?'':'Dutch ')+'flying boat':'was pulled out of the sea by Air-Sea Rescue',lost:'was lost at sea',interned:'was interned',kia:'did not survive the jump',evade:DE?'evaded capture and got across the Channel in a fishing boat':TDW?'was hidden by partisans in the hills':JV?'was hidden from the Japanese by villagers in the interior':'evaded capture with help from the Resistance',pow:'was captured and sent to a prison camp'};
