/* ---------- CO-OP LOBBY: pilih tempat duduk pada pelan kapal, READY, tukar tempat, misi dan keputusan ----------
   Hos berkuasa: klien hanya menghantar permintaan (c.s tempat, c.rd sedia, c.rq tukar, c.an jawapan); hos menyiarkan h.lb. */
const LOB={on:false,el:null,k:{},h:null,m:null,sw:null,nt:null,ntSeen:0,swSeen:0,res:null,cd:0,kk:{},sheet:'',tT:0,id:0,ed:false,resOn:true};
let coopQ=false;
const LBC=['#7cc0ff','#86dd93','#ffa074','#cda4ff','#ff9fc4','#6fdcd2','#e6e27a'];
const LBWX=[['clear','Clear'],['over','Overcast'],['haze','Haze'],['fog','Dense fog'],['dawn','Dawn'],['night',DE?'Night':'Before sunrise']],LBDF=[['Rookie',1],['Regular',8],['Veteran',18]],LBMD=[['quick','One mission'],['endless','Endless']];const lbMd=()=>saved?[...LBMD,['camp','My campaign']]:LBMD;
const lbT=()=>(DE?THB:TDW?THP:JV?THJ:THE).TGT,lbEsc=s=>String(s).replace(/[<>&"]/g,'');
/* [turret, titik pada kapal (0-100), sisi cip, y cip] ; y ikut kedudukan sebenar senapang sepanjang badan */
const LBS=DE?[[5,180,28,1,14],[0,180,166,1,118],[2,166,200,0,168],[3,194,200,1,198],[1,180,226,0,254]]
 :[[5,180,34,1,8],[6,166,50,0,34],[0,180,104,1,84],[7,180,176,0,138],[1,180,200,1,176],[2,166,244,0,226],[3,194,244,1,252],[4,180,380,1,344]];
const lobSeats=()=>LBS.map(s=>s[0]).sort((a,b)=>a-b);
/* pelan kapal dari atas, dilukis sendiri */
function lobPlane(){
  const eng=(x,y,w,l,f)=>`<path d="M${x-w/2} ${y+l}Q${x-w/2-1} ${y+10} ${x-w/2+2} ${y+3}Q${x} ${y-3} ${x+w/2-2} ${y+3}Q${x+w/2+1} ${y+10} ${x+w/2} ${y+l}L${x} ${y+l+22}Z" fill="url(#lbN)" stroke="#0b0d08" stroke-width="1"/><path d="M${x-w/2+1} ${y+12}H${x+w/2-1}" stroke="#0b0d08" stroke-opacity=".5"/><ellipse cx="${x}" cy="${y-5}" rx="${f}" ry="3.4" fill="#d9dccb" fill-opacity=".10" stroke="#e9ead8" stroke-opacity=".20" stroke-width=".7"/><circle cx="${x}" cy="${y-4}" r="3.4" fill="#20241b" stroke="#777c66" stroke-width=".6"/>`;
  const D0=`<defs><linearGradient id="lbW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7b8267"/><stop offset=".22" stop-color="#5c634b"/><stop offset="1" stop-color="#383d2d"/></linearGradient><linearGradient id="lbF" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2b2f22"/><stop offset=".32" stop-color="#6d7459"/><stop offset=".5" stop-color="#8a9172"/><stop offset=".7" stop-color="#5e654c"/><stop offset="1" stop-color="#23271c"/></linearGradient><linearGradient id="lbN" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2d3124"/><stop offset=".45" stop-color="#7a8166"/><stop offset="1" stop-color="#2a2e21"/></linearGradient><linearGradient id="lbG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9d3d6"/><stop offset="1" stop-color="#40565a"/></linearGradient><linearGradient id="lbV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".16" stop-color="#fff"/><stop offset=".84" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="lbM" maskUnits="userSpaceOnUse" x="-14" y="0" width="388" height="404"><rect x="-14" width="388" height="404" fill="url(#lbV)"/></mask></defs><g mask="url(#lbM)">`;
  const S='stroke="#0b0d08" stroke-width="1.2"',pl=(d,o)=>`<path d="${d}" fill="none" stroke="#0b0d08" stroke-opacity="${o||.38}" stroke-width=".8"/>`,hl=d=>`<path d="${d}" fill="none" stroke="#c9d0ae" stroke-opacity=".32" stroke-width="1"/>`;
  if(DE)return D0+`<path d="M160 96Q60 92 -40 128V196Q70 214 160 216ZM200 96Q300 92 400 128V196Q290 214 200 216Z" fill="url(#lbW)" ${S}/>${hl('M160 98Q60 94 -40 130M200 98Q300 94 400 130')}${pl('M-40 180Q80 196 160 196M400 180Q280 196 200 196M60 104V208M20 114V202M300 104V208M340 114V202M118 99V214M242 99V214')}
   <path d="M168 344Q110 340 98 360Q96 380 122 384L170 386ZM192 344Q250 340 262 360Q264 380 238 384L190 386Z" fill="url(#lbW)" ${S}/>${pl('M100 370H168M192 370H260')}
   ${eng(114,50,23,62,41)}${eng(246,50,23,62,41)}
   <path d="M180 10Q158 14 156 50L157 150Q158 260 172 372L180 396L188 372Q202 260 203 150L204 50Q202 14 180 10Z" fill="url(#lbF)" ${S}/>
   <path d="M180 11Q160 15 158 52L160 78H200L202 52Q200 15 180 11Z" fill="url(#lbG)" stroke="#23281c" stroke-width="1.4"/><path d="M180 11V78M159 44Q180 38 201 44M160 62H200M168 14Q163 40 166 78M192 14Q197 40 194 78" fill="none" stroke="#2b3123" stroke-width="1.6"/>
   ${pl('M157 118H203M158 150H202M160 210H200M164 270H196M168 320H192')}<path d="M172 150H188L186 180H174Z" fill="url(#lbG)" stroke="#23281c"/><path d="M178.4 300H181.6V392H178.4Z" fill="#2a2e21"/>
   ${[62,298].map(x=>`<g transform="translate(${x} 156)" fill="#d8d9cf" fill-opacity=".8"><path d="M-3.6-13H3.6V-3.6H13V3.6H3.6V13H-3.6V3.6H-13V-3.6H-3.6Z"/><path d="M-2-11H2V-2H11V2H2V11H-2V2H-11V-2H-2Z" fill="#14160f"/></g>`).join('')}</g>`;
  return D0+`<path d="M160 116L60 134L-60 156V206L70 214L160 216ZM200 116L300 134L420 156V206L290 214L200 216Z" fill="url(#lbW)" ${S}/>${hl('M160 118L60 136L-60 158M200 118L300 136L420 158')}${pl('M-60 190L74 200L160 200M420 190L286 200L200 200M34 142V210M326 142V210M92 130V212M268 130V212M140 122V214M220 122V214')}
   <path d="M170 338L78 352Q66 358 68 374L72 380L170 384ZM190 338L282 352Q294 358 292 374L288 380L190 384Z" fill="url(#lbW)" ${S}/>${pl('M70 368L170 370M190 370L290 368M112 348V382M248 348V382')}
   ${eng(126,76,23,66,29)}${eng(66,92,23,62,29)}${eng(234,76,23,66,29)}${eng(294,92,23,62,29)}
   <path d="M180 10Q161 12 158 40L157 110L158 240Q160 320 172 380Q176 397 180 398Q184 397 188 380Q200 320 202 240L203 110L202 40Q199 12 180 10Z" fill="url(#lbF)" ${S}/>
   <path d="M180 11Q164 13 160 34Q180 40 200 34Q196 13 180 11Z" fill="url(#lbG)" stroke="#23281c" stroke-width="1.3"/><path d="M180 11V37M168 14L166 36M192 14L194 36" stroke="#2b3123" stroke-width="1.3"/>
   <path d="M164 72Q180 62 196 72L198 86Q180 80 162 86Z" fill="url(#lbG)" stroke="#23281c" stroke-width="1.2"/><path d="M180 66V82M171 68L169 84M189 68L191 84" stroke="#2b3123" stroke-width="1.2"/>
   <circle cx="180" cy="104" r="11" fill="#4d543f" stroke="#1a1d14"/><circle cx="180" cy="104" r="7.5" fill="url(#lbG)" stroke="#23281c"/><path d="M175 94V78M185 94V78" stroke="#15170f" stroke-width="1.8"/>
   ${pl('M158 56H202M157 124H203M157 160H203M158 212H202M159 262H201M164 310H196')}<rect x="171" y="166" width="18" height="22" rx="3" fill="#30352a" stroke="#1a1d14"/>
   <path d="M178.2 286Q180 276 181.8 286L182 386H178Z" fill="#2a2e21"/>
   <g transform="translate(18 176)"><circle r="14" fill="#1f2b4c"/><path d="M0-12.5L2.9-4H11.9L4.7 1.5L7.4 10.1L0 4.9L-7.4 10.1L-4.7 1.5L-11.9-4H-2.9Z" fill="#dcdccf"/></g><g transform="translate(342 176)"><circle r="14" fill="#1f2b4c"/><path d="M0-12.5L2.9-4H11.9L4.7 1.5L7.4 10.1L0 4.9L-7.4 10.1L-4.7 1.5L-11.9-4H-2.9Z" fill="#dcdccf"/></g></g>`;}
{const st=document.createElement('style');st.textContent=`
#lob{position:fixed;inset:0;z-index:40;display:none;flex-direction:column;color:var(--ink,#f3ecd8);font-family:"HUD",sans-serif;background:radial-gradient(120% 60% at 50% 34%,rgba(44,50,33,.93),rgba(12,14,9,.97) 62%,rgba(7,8,5,.99));-webkit-user-select:none;user-select:none;touch-action:manipulation}
#lob.on{display:flex}body.lobon #screen,body.lobon #coopbar,body.lobon #hud{visibility:hidden}
#lob *{box-sizing:border-box}#lob button{font-family:inherit;color:inherit;-webkit-tap-highlight-color:transparent}
#lob .in{width:100%;max-width:460px;margin:0 auto}
#lob .hd{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 12px 8px}
#lob .bk{width:44px;height:44px;flex:none;border-radius:11px;border:1px solid var(--ln,rgba(243,236,216,.16));background:rgba(243,236,216,.06);display:grid;place-items:center;padding:0}
#lob svg.i{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;display:block}
#lob .ti{flex:1;min-width:0}#lob .ti b{display:block;font-size:21px;letter-spacing:2.4px;line-height:1.05}#lob .ti span{display:block;font-size:13.5px;color:var(--dim,#b9b49f);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#lob .cd{display:flex;align-items:center;gap:8px;height:44px;padding:0 6px 0 12px;border-radius:11px;background:rgba(0,0,0,.36);border:1px solid var(--ln,rgba(243,236,216,.16))}
#lob .cd b{font-size:22px;letter-spacing:4px;color:var(--amber);line-height:1}#lob .cd i{width:32px;height:32px;display:grid;place-items:center;border-radius:8px;background:rgba(255,194,74,.14);color:var(--amber)}#lob .cd i svg{width:18px;height:18px}
#lob .bd{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 12px 14px;scrollbar-width:none}#lob .bd::-webkit-scrollbar{display:none}
#lob .bd>.in{min-height:100%;display:flex;flex-direction:column}#lob .pl{position:relative;width:100%;aspect-ratio:360/404;margin:auto 0;flex:none}#lob [data-z=ms]{padding-top:10px}#lob .mp{display:block;width:calc(100% + 26px);margin:12px -13px -12px;border-top:1px solid rgba(243,236,216,.10);border-radius:0 0 13px 13px;background:#1b2a30}#lob .pn{overflow:hidden}#lob .pl>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#lob .st{position:absolute;width:41.5%;height:46px;padding:0 9px 0 8px;display:flex;align-items:center;gap:8px;border-radius:11px;border:1px solid rgba(243,236,216,.17);background:rgba(15,17,11,.88);text-align:left;transition:background .18s,border-color .18s,transform .1s;box-shadow:0 4px 14px rgba(0,0,0,.42)}
#lob .st.l{left:0}#lob .st.r{right:0}#lob .st:active{transform:scale(.97)}
#lob .st em{font-style:normal;flex:none;width:26px;height:26px;border-radius:8px;display:grid;place-items:center;font-weight:700;font-size:15px;background:rgba(243,236,216,.09);color:var(--dim,#b9b49f)}
#lob .st div{min-width:0;flex:1;line-height:1.1}#lob .st small{display:block;font-size:12.5px;font-weight:600;letter-spacing:.6px;color:var(--dim,#b9b49f);white-space:nowrap}#lob .st b{display:block;font-size:16px;font-weight:600;letter-spacing:.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px}
#lob .st.ai b{color:#c9c4ae;font-weight:500}#lob .st.pp{border-color:var(--c);background:rgba(15,17,11,.94)}#lob .st.pp em{background:var(--c);color:#12140d}#lob .st.pp small{color:var(--c)}
#lob .st.me{background:var(--amber);border-color:var(--amber);color:#17140b}#lob .st.me em{background:#17140b;color:var(--amber)}#lob .st.me small{color:#4d3c10}
#lob .st u{flex:none;text-decoration:none;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;background:#7fd88a;color:#0e1a10}#lob .st u svg{width:13px;height:13px;stroke-width:3.4}
#lob .st.wt{animation:lbp 1s infinite alternate}@keyframes lbp{to{border-color:#fff;box-shadow:0 0 0 3px rgba(255,194,74,.28)}}
#lob .pn{border:1px solid var(--ln,rgba(243,236,216,.16));background:rgba(243,236,216,.045);border-radius:14px;padding:12px 13px;margin:0 0 10px;text-align:left}
#lob .ms{display:flex;align-items:center;gap:12px;width:100%}#lob .ms>div{flex:1;min-width:0}#lob .ms b{display:block;font-size:18px;font-weight:700;line-height:1.15}#lob .ms span{display:block;font-size:14.5px;color:var(--dim,#b9b49f);margin-top:4px;line-height:1.3}
#lob .cg{flex:none;height:42px;padding:0 14px;border-radius:10px;border:1px solid rgba(255,194,74,.5);background:rgba(255,194,74,.10);color:var(--amber)!important;font-weight:700;font-size:15px}
#lob .wtg{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}#lob .wtg span{font-size:14.5px;padding:7px 11px;border-radius:9px;background:rgba(0,0,0,.3);border:1px dashed var(--c,rgba(243,236,216,.3));display:flex;align-items:center;gap:7px}#lob .wtg span:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--c)}
#lob .ft{padding:10px 12px calc(12px + env(safe-area-inset-bottom));border-top:1px solid var(--ln,rgba(243,236,216,.16));background:rgba(9,11,7,.94)}
#lob .ft p{margin:0 0 9px;font-size:15px;text-align:center;color:var(--dim,#b9b49f);line-height:1.25;min-height:19px}#lob .ft p b{color:var(--ink,#f3ecd8);font-weight:600}
#lob .go{width:100%;height:56px;border-radius:13px;border:1px solid transparent;background:var(--amber);color:#17140b!important;font-size:20px;font-weight:700;letter-spacing:1.6px;transition:filter .15s,background .2s}#lob .go:active{filter:brightness(1.12)}#lob .go[disabled]{background:rgba(243,236,216,.09);color:#a19c88!important;border-color:var(--ln,rgba(243,236,216,.16))}#lob .go.rd{background:#7fd88a;color:#0d1a10!important}
#lob .rs{position:relative}#lob .rs h3{margin:0 44px 10px 0;font-size:18px;font-weight:700;line-height:1.2}#lob .rs h3 span{display:block;font-size:14.5px;font-weight:500;color:var(--dim,#b9b49f);margin-top:3px}#lob .rs .x{position:absolute;right:6px;top:6px;width:40px;height:40px;border:0;background:none;display:grid;place-items:center;color:var(--dim,#b9b49f);padding:0}
#lob .rs ol{list-style:none;margin:0;padding:0}#lob .rs li{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid rgba(243,236,216,.09);font-size:16px}#lob .rs li i{font-style:normal;width:20px;color:var(--dim,#b9b49f)}#lob .rs li b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#lob .rs li small{font-size:13.5px;color:var(--dim,#b9b49f)}#lob .rs li strong{color:var(--amber);font-size:18px;min-width:28px;text-align:right}
#lob .sh{position:absolute;inset:0;z-index:3;display:none;align-items:flex-end;background:rgba(0,0,0,.58)}#lob .sh.on{display:flex}#lob .sh>div{width:100%;max-width:460px;margin:0 auto;max-height:86%;overflow-y:auto;background:#171a12;border:1px solid var(--ln,rgba(243,236,216,.16));border-bottom:0;border-radius:20px 20px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));animation:lbs .2s ease-out}@keyframes lbs{from{transform:translateY(40px);opacity:0}}
#lob .sh h2{margin:0 0 6px;font-size:21px;font-weight:700;line-height:1.15}#lob .sh p{margin:0 0 14px;font-size:16px;line-height:1.35;color:var(--dim,#b9b49f)}#lob .sh h4{margin:15px 0 7px;font-size:15px;font-weight:600;color:var(--dim,#b9b49f)}
#lob .bt{display:flex;gap:10px;margin-top:6px}#lob .bt button{flex:1;height:52px;border-radius:12px;font-size:17px;font-weight:700;border:1px solid var(--ln,rgba(243,236,216,.16));background:rgba(243,236,216,.07)}#lob .bt button.y{background:var(--amber);color:#17140b;border-color:transparent}#lob .bt button.d{color:#ff9a84;border-color:rgba(255,90,60,.45);background:rgba(255,90,60,.10)}
#lob .sg{display:grid;gap:6px}#lob .sg button{min-height:46px;border-radius:11px;border:1px solid var(--ln,rgba(243,236,216,.16));background:rgba(243,236,216,.05);font-size:16px;font-weight:600;padding:4px}#lob .sg button.on{background:var(--amber);color:#17140b;border-color:transparent}
#lob .tg{display:flex;align-items:stretch;gap:8px}#lob .tg button{width:48px;border-radius:11px;border:1px solid var(--ln,rgba(243,236,216,.16));background:rgba(243,236,216,.06);display:grid;place-items:center;padding:0}#lob .tg div{flex:1;min-width:0;min-height:64px;border-radius:11px;background:rgba(0,0,0,.34);display:flex;flex-direction:column;justify-content:center;text-align:center;padding:6px 8px}#lob .tg b{font-size:17px;font-weight:700;line-height:1.15}#lob .tg span{font-size:14px;color:var(--dim,#b9b49f);margin-top:3px}
#lob .cn{position:absolute;inset:0;z-index:4;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(6,7,4,.80)}#lob .cn.on{display:flex}#lob .cn b{font-size:128px;line-height:1;color:var(--amber);font-weight:700}#lob .cn span{font-size:19px;letter-spacing:.5px;margin-top:8px}
#lob .to{position:absolute;left:12px;right:12px;bottom:calc(136px + env(safe-area-inset-bottom));z-index:5;pointer-events:none;display:flex;justify-content:center;opacity:0;transform:translateY(8px);transition:.2s}#lob .to.on{opacity:1;transform:none}#lob .to span{background:#f3ecd8;color:#17140b;font-size:15.5px;font-weight:600;padding:11px 16px;border-radius:11px;box-shadow:0 8px 26px rgba(0,0,0,.5);max-width:100%;line-height:1.25}
#cpx{text-align:left}#cpx .mtitle{text-align:center}#cpx label{display:block;font-size:15px;color:var(--dim);margin:16px 0 6px;font-weight:600}#cpx #cp_nick,#cpx #cp_code{width:100%;margin:0}#screen #cpx #cp_code{font-size:28px!important;letter-spacing:14px;text-align:center;font-weight:700!important;text-transform:uppercase;color:var(--amber);padding:9px 0 9px 14px}#cpx #cp_code::placeholder{color:rgba(243,236,216,.18)}
#cpx .or{display:flex;align-items:center;gap:12px;color:var(--dim);font-size:14px;margin:18px 0 0}#cpx .or:before,#cpx .or:after{content:"";flex:1;height:1px;background:var(--ln)}#cpx button{text-align:center!important;margin-top:10px!important}#cpx #coopmsg{min-height:0;margin:10px 0 0!important;color:var(--amber);text-align:center}`;document.head.appendChild(st);}
const LBI={b:'<svg class="i" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',f:'<svg class="i" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',s:'<svg class="i" viewBox="0 0 24 24"><path d="M12 15V4M8 7.500l4-4 4 4M5 13v6h14v-6"/></svg>',k:'<svg class="i" viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',x:'<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
function lobMk(){if(LOB.el)return;const e=LOB.el=document.createElement('div');e.id='lob';e.innerHTML=`<div class="in hd"></div><div class="bd"><div class="in"><div data-z="rs"></div><div class="pl"><svg viewBox="0 0 360 404">${lobPlane()}<g data-z="ld"></g></svg><div data-z="st"></div></div><div data-z="wt"></div><div data-z="ms"></div></div></div><div class="ft"><div class="in" data-z="ft"></div></div><div class="sh"></div><div class="cn"></div><div class="to"><span></span></div>`;document.body.appendChild(e);
  e.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(!b){if(ev.target.classList.contains('sh')&&LOB.sheet!=='swap')lobSheet('');return;}if(b.disabled)return;try{initAudio();sndClick();}catch(_){}lobAct(b.dataset.a,b.dataset.v);});}
function lobSet(k,q,h){if(LOB.k[k]===h)return;LOB.k[k]=h;LOB.el.querySelector(q).innerHTML=h;}
function lobToast(t){const o=LOB.el&&LOB.el.querySelector('.to');if(!o||!t)return;o.firstChild.textContent=t;o.classList.add('on');LOB.tT=performance.now()+3400;}
const lobHost=()=>NET.role==='host',lobMe=()=>lobHost()?'host':NET.me;
/* keadaan yang sama untuk hos dan klien */
function lobState(){if(lobHost()){const p={};for(const id in NET.rem)p[id]=[NET.asg[id]===undefined?-1:NET.asg[id],NET.rem[id].rd?1:0,NET.rem[id].n||'Gunner'];
    return {fc:FCID,hn:NET.nick,hs:NET.seat,p,m:LOB.m,sw:LOB.sw?[LOB.sw.id,LOB.sw.from,LOB.sw.to,LOB.sw.seat]:0,nt:LOB.nt,cd:LOB.cd?Math.max(0,Math.ceil((LOB.cd-performance.now())/1000)):-1,ph:LOB.on?0:1,res:LOB.res,kk:LOB.kk};}
  return LOB.h&&LOB.h.lb;}
function lobWho(s){const o=lobState();if(!o)return null;if(o.hs===s)return{id:'host',n:o.hn,rd:1,c:LBC[0],h:1};let i=1;for(const id of Object.keys(o.p).sort()){if(o.p[id][0]===s)return{id,n:o.p[id][2],rd:o.p[id][1],c:LBC[i%LBC.length]};i++;}return null;}
const lobCol=(o,id)=>id==='host'?LBC[0]:LBC[(1+Object.keys(o.p).sort().indexOf(id))%LBC.length];
const lobMis=m=>m.md==='camp'?{t:{n:'Campaign mission '+(m.cm||1)},s:'The host picks the target at the briefing'}:({t:lbT()[m.t]||lbT()[0],s:`${LBMD.find(x=>x[0]===m.md)[1]} · ${LBDF[m.df][0]} · ${LBWX.find(x=>x[0]===m.wx)[1]}`});
/* peta laluan kecil: garis pantai sebenar teater, pangkalan, sasaran dan jarak */
const LBMC={};function lobMap(m){const key=m.t;if(LBMC[key])return LBMC[key];const Q=DE?THB:TDW?THP:JV?THJ:THE,T=Q.TGT[m.t],B=Q.BASE,cx=(T.x+B.x)/2,cy=(T.y+B.y)/2,sp=Math.max(Math.abs(T.x-B.x)*1.35,Math.abs(T.y-B.y)*4,DE?90:150),k=386/sp,X=x=>((x-cx)*k+193).toFixed(1),Y=y=>(65-(y-cy)*k).toFixed(1);
  const km=Math.round(Math.hypot(T.x-B.x,T.y-B.y)*Q.KMU),tx=+X(T.x),ty=+Y(T.y),bx=+X(B.x),by=+Y(B.y),mx=(tx+bx)/2,my=(ty+by)/2-16;
  return LBMC[key]=`<svg class="mp" viewBox="0 0 386 130" preserveAspectRatio="xMidYMid slice"><path d="${Q.LAND.map(p=>'M'+p.map(a=>X(a[0])+' '+Y(a[1])).join('L')+'Z').join('')}" fill="#3b4431" stroke="#8d9674" stroke-opacity=".55" stroke-width="1"/><path d="M${bx} ${by}Q${mx} ${my} ${tx} ${ty}" fill="none" stroke="#ffc24a" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round"/><circle cx="${bx}" cy="${by}" r="4.500" fill="#f3ecd8" stroke="#15180f" stroke-width="1.5"/><g transform="translate(${tx} ${ty})" fill="none" stroke="#ff7a5c" stroke-width="1.8"><circle r="7.500"/><path d="M0-11V-4M0 11V4M-11 0H-4M11 0H4"/></g><text x="374" y="118" text-anchor="end" font-size="15" font-weight="600" fill="#f3ecd8" stroke="#15180f" stroke-width="3" paint-order="stroke">${km} km</text></svg>`;}
function lobOpen(msg){lobMk();LOB.on=true;LOB.k={};LOB.el.classList.add('on');document.body.classList.add('lobon');lobSheet('');if(!LOB.m)LOB.m={t:DE?0:2,wx:'clear',df:1,md:'quick',vi:0,vo:0};lobRender();if(msg)lobToast(msg);}
function lobClose(){LOB.on=false;LOB.cd=0;if(LOB.el){LOB.el.classList.remove('on');LOB.el.querySelector('.cn').classList.remove('on');}document.body.classList.remove('lobon');}
function lobRender(){if(!LOB.on)return;const o=lobState(),me=lobMe(),H=lobHost();
  lobSet('hd','.hd',`<button class="bk" data-a="leave" aria-label="Leave room">${LBI.b}</button><div class="ti"><b>CREW LOBBY</b><span>${o?(DE?'Heinkel He 111 · '+(1+Object.keys(o.p).length)+' of 5 seats':(LB4?'B-24D Liberator':JV?'B-17E Flying Fortress':'B-17G Flying Fortress'))+(DE?'':' · '+(1+Object.keys(o.p).length)+' of 8'):'Connecting to the host'}</span></div><button class="cd" data-a="share" aria-label="Share room code" style="padding-right:6px"><b>${NET.code}</b><i>${LBI.s}</i></button>`);
  if(!o&&LOB.h&&LOB.h.f){lobSet('ft','[data-z=ft]',`<p>The crew is already in the air</p><button class="go" data-a="late">JOIN THEM NOW</button>`);return;}
  if(!o){lobSet('ft','[data-z=ft]',`<p>Joining room <b>${NET.code}</b></p><button class="go" disabled>PLEASE WAIT</button>`);return;}
  let sh='',ld='';for(const [s,x,y,r,cy] of LBS){const w=lobWho(s),mine=w&&w.id===me,pend=o.sw&&o.sw[3]===s,num=DE&&s===5?5:s+1;
    const c=w?(mine?'#ffc24a':w.c):'#9a9b86';ld+=`<path d="M${x} ${y}L${r?210.5:149.5} ${cy+23}" stroke="${c}" stroke-opacity="${w?.95:.5}" stroke-width="1.4" fill="none"/><circle cx="${x}" cy="${y}" r="${w?6:4.500}" fill="${w?c:'#15180f'}" stroke="${w?'#12140d':c}" stroke-width="1.6"/>`;
    sh+=`<button class="st ${r?'r':'l'} ${mine?'me':w?'pp':'ai'}${pend?' wt':''}" style="top:${(cy/404*100).toFixed(2)}%;--c:${c}" data-a="seat" data-v="${s}"><em>${num}</em><div><small>${TN[s].replace('LEFT ','L ').replace('RIGHT ','R ').replace('RADIO ROOM','RADIO')}</small><b>${w?lbEsc(w.n)+(w.h?' ★':''):lbEsc(CREW[s].name)+' · AI'}</b></div>${w&&w.rd&&!w.h?`<u>${LBI.k}</u>`:''}</button>`;}
  lobSet('ld','[data-z=ld]',ld);lobSet('st','[data-z=st]',sh);
  const wt=Object.keys(o.p).filter(id=>o.p[id][0]<0);lobSet('wt','[data-z=wt]',wt.length?`<div class="wtg">${wt.map(id=>`<span style="--c:${lobCol(o,id)}">${id===me?'You are':lbEsc(o.p[id][2])+' is'} choosing a seat</span>`).join('')}</div>`:'');
  const m=o.m,q=lobMis(m);lobSet('ms','[data-z=ms]',`<div class="pn"><div class="ms"><div><b>${q.t.n}</b><span>${q.s}</span></div>${H?'<button class="cg" data-a="edit">Change</button>':''}</div>${m.md==='camp'?'':lobMap(m)}</div>`);
  const R=o.res;lobSet('rs','[data-z=rs]',R&&LOB.resOn?`<div class="pn rs"><button class="x" data-a="hide" aria-label="Close result">${LBI.x}</button><h3>${{home:'Home safe',down:DE?'Anton was shot down':'Fortress 1 was shot down',abort:'Mission called off'}[R.k]}<span>${R.kl} fighters down${R.bp>=0?` · bombs ${R.bp}%`:''} · ${R.ls} of our ships lost</span></h3><ol>${R.sc.map((a,i)=>`<li><i>${i+1}</i><b>${lbEsc(a[0])}</b><small>${TN[a[1]]?TN[a[1]].toLowerCase().replace(/^./,z=>z.toUpperCase()):''}</small><strong>${a[2]}</strong></li>`).join('')}</ol></div>`:'');
  const ids=Object.keys(o.p),nr=ids.filter(id=>!o.p[id][1]),mp=o.p[me],away=!H&&(o.ph||LOB.h.st!=='menu');let ft;
  if(H)ft=nr.length?`<p>Waiting for <b>${nr.map(id=>lbEsc(o.p[id][2])).slice(0,2).join(', ')}${nr.length>2?' and '+(nr.length-2)+' more':''}</b></p><button class="go" disabled>START MISSION</button>`:`<p>${ids.length?'<b>Everyone is ready</b>':'Share the code, or start with an AI crew'}</p><button class="go" data-a="start">START MISSION</button>`;
  else if(LOB.h.f)ft=`<p>The crew is already in the air</p><button class="go" data-a="late">JOIN THEM NOW</button>`;
  else if(away)ft=`<p>${LOB.h.st==='takeoff'?'<b>The bomber is taking off.</b> You join in the air':'The host is preparing the mission'}</p><button class="go" disabled>STAND BY</button>`;
  else if(!mp||mp[0]<0)ft=`<p>Tap a seat on the aircraft</p><button class="go" disabled>READY</button>`;
  else ft=`<p>${NET.rdy?'Waiting for <b>'+lbEsc(o.hn)+'</b> to start':'You have the <b>'+TN[mp[0]].toLowerCase()+'</b> gun'}</p><button class="go ${NET.rdy?'rd':''}" data-a="ready">${NET.rdy?'READY':"I'M READY"}</button>`;
  lobSet('ft','[data-z=ft]',ft);
  /* permintaan tukar untuk kita */
  if(o.sw&&o.sw[2]===me&&LOB.swSeen!==o.sw[0]){LOB.swSeen=o.sw[0];const fr=o.sw[1]==='host'?o.hn:(o.p[o.sw[1]]||[])[2]||'A gunner',fs=o.sw[1]==='host'?o.hs:(o.p[o.sw[1]]||[-1])[0];lobSheet('swap',{n:fr,s:o.sw[3],f:fs,id:o.sw[0]});}
  if(LOB.sheet==='swap'&&(!o.sw||o.sw[2]!==me))lobSheet('');
  if(o.nt&&o.nt[1]===me&&LOB.ntSeen!==o.nt[0]){LOB.ntSeen=o.nt[0];lobToast(o.nt[2]);}
  {const c=LOB.el.querySelector('.cn'),on=o.cd>=0;if(c.classList.contains('on')!==on)c.classList.toggle('on',on);if(on){const h=`<b>${Math.max(1,o.cd)}</b><span>Man your guns</span>`;if(LOB.k.cn!==h){LOB.k.cn=h;c.innerHTML=h;try{sndClick();vib(12);}catch(_){}}}}}
function lobSheet(k,a){LOB.sheet=k;LOB.sa=a;const s=LOB.el.querySelector('.sh');s.classList.toggle('on',!!k);if(!k)return;let h='';
  const g=(n,L,v,act)=>`<div class="sg" style="grid-template-columns:repeat(${n},1fr)">${L.map(([x,t])=>`<button data-a="${act}" data-v="${x}" class="${String(x)===String(v)?'on':''}">${t}</button>`).join('')}</div>`;
  if(k==='swap')h=`<h2>${lbEsc(a.n)} wants your seat</h2><p>${a.f>=0?'You would move to the '+TN[a.f].toLowerCase()+' gun.':'You would pick another seat.'}</p><div class="bt"><button data-a="no">Keep my seat</button><button class="y" data-a="yes">Swap</button></div>`;
  if(k==='ask')h=`<h2>${lbEsc(a.n)} has the ${TN[a.s].toLowerCase()} gun</h2><p>Ask to trade places?</p><div class="bt">${lobHost()?`<button class="d" data-a="kick" data-v="${a.id}">Remove</button>`:'<button data-a="close">Cancel</button>'}<button class="y" data-a="asks" data-v="${a.s}">Ask to swap</button></div>`;
  if(k==='leave')h=`<h2>Leave this room?</h2><p>${lobHost()?'The room closes for everyone.':'Your seat goes back to the AI crew.'}</p><div class="bt"><button data-a="close">Stay</button><button class="d" data-a="leave2">Leave</button></div>`;
  if(k==='edit'){const m=LOB.m,T=lbT()[m.t],cp=m.md==='camp';h=`<h2>Mission</h2><h4>Type</h4>${g(lbMd().length,lbMd(),m.md,'md')}${cp?'<p style="margin:14px 0 0">You choose the target, route and weather at the briefing. Friends join once you are airborne.</p>':`<h4>Target</h4><div class="tg"><button data-a="tg" data-v="-1" aria-label="Previous target">${LBI.b}</button><div><b>${T.n}</b><span>${T.d>=1.85?'Deep raid, heavy opposition':T.d>=1.35?'Hard':'Short trip'}</span></div><button data-a="tg" data-v="1" aria-label="Next target">${LBI.f}</button></div><h4>Opposition</h4>${g(3,LBDF.map((x,i)=>[i,x[0]]),m.df,'df')}<h4>Weather</h4>${g(3,LBWX,m.wx,'wx')}`}<div class="bt" style="margin-top:18px"><button class="y" data-a="close">Done</button></div>`;}
  const d=s.firstChild,sc=d&&LOB.sk===k?d.scrollTop:0;s.innerHTML=`<div${LOB.sk===k&&d?' style="animation:none"':''}>${h}</div>`;LOB.sk=k;s.firstChild.scrollTop=sc;}
function lobShare(){const gh=/github\.io$/.test(location.hostname),u=gh?location.origin+location.pathname+'?room='+NET.code:'https://claude.ai/artifact/LfnZ2rCYMKjjxYDcZqVrjQ',t=`Join my bomber crew in Flying Fortress. Room code: ${NET.code}`;
  const cp=()=>{const ok=()=>lobToast('Invite copied. Room code '+NET.code),no=()=>lobToast('Room code: '+NET.code);try{navigator.clipboard.writeText(t+'\n'+u).then(ok,no);}catch(e){no();}};
  try{if(navigator.share){navigator.share({title:'Flying Fortress',text:t,url:u}).catch(e=>{if(e&&e.name!=='AbortError')cp();});return;}}catch(e){}cp();}
function lobAct(a,v){const o=lobState(),me=lobMe(),H=lobHost();if(!o&&a!=='leave'&&a!=='leave2'&&a!=='close'&&a!=='share'&&a!=='late')return;
  if(a==='close')lobSheet('');else if(a==='share')lobShare();else if(a==='leave')lobSheet('leave');
  else if(a==='leave2'){lobClose();netClose();showCoop('');return;}
  else if(a==='hide'){LOB.resOn=false;}
  else if(a==='seat'){const s=+v,w=lobWho(s);if(LOB.cd||o.cd>=0)return;if(w&&w.id===me)return;if(w){lobSheet('ask',{id:w.id,n:w.n,s});return;}
    if(H)NET.seat=s;else{NET.sreq=s;NET.sreqN=(NET.sreqN||0)+1;NET.rdy=false;LOB.h.lb.p[me]=LOB.h.lb.p[me]||[-1,0,NET.nick];LOB.h.lb.p[me][0]=s;}}
  else if(a==='asks'){const s=+v;lobSheet('');if(H)lobSwap('host',s);else NET.rq=[++LOB.id,s];lobToast('Request sent');}
  else if(a==='yes'||a==='no'){const id=LOB.sa.id;lobSheet('');if(H)lobAns(id,a==='yes');else NET.an=[id,a==='yes'?1:0];}
  else if(a==='kick'){lobSheet('');LOB.kk[v]=1;const n=(NET.rem[v]||{}).n||'Player';lobToast(n+' was removed');}
  else if(a==='ready'){NET.rdy=!NET.rdy;}
  else if(a==='late'){NET.out=false;}
  else if(a==='edit'&&H)lobSheet('edit');
  else if(H&&a==='tg'){const n=lbT().length;do LOB.m.t=(LOB.m.t+(+v)+n)%n;while(lbT()[LOB.m.t].low);lobSheet('edit');}
  else if(H&&a==='md'){LOB.m.md=v;LOB.m.cm=saved?(saved.m||0)+1:1;lobSheet('edit');}else if(H&&a==='df'){LOB.m.df=+v;lobSheet('edit');}else if(H&&a==='wx'){LOB.m.wx=v;lobSheet('edit');}
  else if(a==='start'&&H&&!LOB.cd){lobSheet('');LOB.cd=performance.now()+3000;}
  lobRender();}
/* ---- hos: permintaan klien ---- */
const lobSay=(p,t)=>{LOB.nt=[(LOB.nt?LOB.nt[0]:0)+1,p,t];};
const lobSeatOf=p=>p==='host'?NET.seat:NET.asg[p]===undefined?-1:NET.asg[p];
function lobSwap(from,seat){const w=lobWho(seat);if(!w){if(from==='host')NET.seat=seat;else NET.asg[from]=seat;return;}if(w.id===from)return;if(LOB.sw){lobSay(from,'Another swap is being decided. Try again.');return;}LOB.sw={id:++LOB.id+Math.floor(performance.now()),from,to:w.id,seat,t:performance.now()+15000};}
function lobAns(id,ok){const s=LOB.sw;if(!s||s.id!==id)return;LOB.sw=null;const nm=s.to==='host'?NET.nick:(NET.rem[s.to]||{}).n||'Player';
  if(ok&&lobSeatOf(s.to)===s.seat){const a=lobSeatOf(s.from),put=(p,k)=>{if(p==='host')NET.seat=k;else if(k<0)delete NET.asg[p];else NET.asg[p]=k;};put(s.from,s.seat);if(s.to==='host'&&a<0)NET.seat=lobSeats().find(k=>k!==s.seat&&!Object.values(NET.asg).includes(k));else put(s.to,a);lobSay(s.from,nm+' swapped with you');}
  else lobSay(s.from,nm+' kept the seat');}
function lobHostC(pid,c,r){r.rd=c.rd?1:0;if(c.fc&&c.fc!==FCID)r.rd=0;
  if(c.sn&&r.sn!==c.sn){r.sn=c.sn;const s=c.s|0;if(s>=0&&!GOFF.has(s)&&CREW[s]&&!lobWho(s)&&!LOB.cd){NET.asg[pid]=s;}else if(lobWho(s)&&lobWho(s).id!==pid)lobSay(pid,'That seat was just taken');}
  if(c.rq&&r.rq!==c.rq[0]){r.rq=c.rq[0];if(!LOB.cd)lobSwap(pid,c.rq[1]|0);}
  if(c.an&&LOB.sw&&LOB.sw.to===pid&&c.an[0]===LOB.sw.id)lobAns(c.an[0],!!c.an[1]);}
function lobTick(){const t=performance.now();if(LOB.el&&LOB.tT&&t>LOB.tT){LOB.tT=0;LOB.el.querySelector('.to').classList.remove('on');}
  if(lobHost()){if(LOB.sw&&(t>LOB.sw.t||(LOB.sw.to!=='host'&&!NET.rem[LOB.sw.to])||(LOB.sw.from!=='host'&&!NET.rem[LOB.sw.from]))){lobSay(LOB.sw.from,'No answer. The seat stays as it is.');LOB.sw=null;}
    for(const p in LOB.kk)if(!NET.rem[p]&&(LOB.kk[p]+=1)>200)delete LOB.kk[p];
    if(LOB.cd){for(const p in NET.rem)if(!NET.rem[p].rd&&NET.rem[p].n&&LOB.on){LOB.cd=0;lobToast(NET.rem[p].n+' is not ready');break;}}
    if(LOB.cd&&t>=LOB.cd){LOB.cd=0;lobStart();return;}}
  if(LOB.on&&(LOB.rT=(LOB.rT||0)+1)%6===0)lobRender();}
/* dalam misi: kerusi yang dipegang kawan ditanda warna pada bar turret */
function lobBar(M){document.querySelectorAll('#turrets button').forEach(b=>{const w=M[+b.dataset.i];b.style.opacity='';b.style.boxShadow=w?`inset 0 -4px 0 ${w}`:'';b.style.color=w||'';});}
function lobBarS(a,hc){const M={};if(hc>=0&&!lobHost())M[hc]=LBC[0];Object.keys(a||{}).sort().forEach((id,i)=>{if(id!==lobMe())M[a[id]]=LBC[(i+1)%LBC.length];});return M;}
/* ---- mula dan tamat misi co-op ---- */
function lobStart(){const m=LOB.m,fr=()=>lobSeats().find(k=>k!==NET.seat&&!Object.values(NET.asg).includes(k));for(const p in NET.rem)if(NET.asg[p]===undefined){const k=fr();if(k!==undefined)NET.asg[p]=k;}
  LOB.res=null;LOB.resOn=true;LOB.sw=null;const seat=NET.seat;lobClose();
  if(m.md==='camp'&&saved){document.body.classList.remove('menu');$('screen').classList.remove('menu');camp=saved;coopQ=false;showBase();return;}
  applyTheatre(THID);if(!realCamp)realCamp=camp;camp=newCamp();camp.th=THID;if(DE)camp.date=Date.UTC(1940,7,13);if(TDW)camp.date=D43(1943,7,17);if(JV)camp.date=LBR?Date.UTC(1944,10,16):Date.UTC(1942,0,28);camp.m=LBDF[m.df][1];camp.up={hang:0,hosp:0,arm:1,tank:1};
  endless=true;coopQ=m.md==='quick';endLeg=0;endBombSum=0;stats.shK=0;ensureCamp();document.body.classList.remove('menu');$('screen').classList.remove('menu');m.vi=(Math.random()*3)|0;m.vo=(Math.random()*3)|0;
  launch({t:m.t,wx:m.wx},m.vi,m.vo);if(coopQ&&state==='takeoff')beginForm(true);   /* semua naik serentak: takeoff dilangkau */
  NET.seat=seat;if(state==='play')setTurret(seat,false);}
function lobEnd(kind){const sc=[[NET.nick||'Host',NET.seat,YOU.kills|0]];for(const p in NET.asg)if(NET.rem[p])sc.push([NET.rem[p].n||'Gunner',NET.asg[p],CREW[NET.asg[p]].kills|0]);sc.sort((a,b)=>b[2]-a[2]);
  LOB.res={k:kind==='abort'?'abort':kind==='down'||kind==='neut'?'down':'home',bp:bombDropped?Math.round(bombPct):-1,kl:stats.kills|0,ls:wingmen.filter(w=>!w.ok&&!w.abt).length,sc};LOB.resOn=true;
  for(const p in NET.rem)NET.rem[p].rd=0;coopQ=false;castHome();$('fade').style.opacity=0;$('frost').style.opacity=0;menuBoot();setMenuLook(true,false);showCoop('');}
/* ---- masuk semula selepas tukar pihak, atau dari pautan jemputan ---- */
function lobSide(fc){try{if(sessionStorage.getItem('ffjoin'))return false;sessionStorage.setItem('ffjoin',JSON.stringify({c:NET.code,n:NET.nick}));localStorage.setItem(FACK,fc==='de'?'de':'us');localStorage.setItem(FRNK,fc==='my'?'mal':fc==='lb'?'bor':'eur');}catch(e){return false;}lobToast(fc==='de'?'The host flies the He 111. Switching aircraft':fc==='lb'?'The host flies the B-24 over Borneo. Switching front':fc==='my'?'The host flies in Malaya and Borneo. Switching front':'The host flies the B-17. Switching aircraft');setTimeout(()=>{netClose();location.reload();},900);return true;}
async function lobBoot(){let j=null;try{j=JSON.parse(sessionStorage.getItem('ffjoin')||'null');}catch(e){}
  if(j&&j.c){showCoop('');const er=await netOpen('client',j.c,j.n);if(er){try{sessionStorage.removeItem('ffjoin');}catch(e){}showCoop(er);}else showCoop('');return;}
  const r=(new URLSearchParams(location.search).get('room')||'').toUpperCase().replace(/[^A-Z]/g,'').slice(0,4);if(r.length===4){showCoop('Room '+r+' is ready. Check your name, then join.');$('cp_code').value=r;try{history.replaceState(null,'',location.pathname);}catch(e){}}}
setTimeout(()=>lobBoot(),300);
