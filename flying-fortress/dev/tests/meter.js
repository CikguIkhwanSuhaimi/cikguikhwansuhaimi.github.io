(()=>{const P=AudioNode.prototype,oc=P.connect;let master=null;const cats={};window.__M=cats;
P.connect=function(d,...a){const r=oc.call(this,d,...a);try{
 if(!master&&(d===this.context.destination||d instanceof DynamicsCompressorNode)&&this instanceof GainNode&&!this.__meter)master=this;
 if(master&&d===master&&!this.__meter){let st=(new Error().stack||'').split('\n').slice(2).map(l=>(l.match(/at (?:Object\.)?([\w$.]+) /)||[])[1]).filter(n=>n&&!/connect|Array|forEach|map/.test(n));const k=st.slice(0,2).join('<')||'?';
  let c=cats[k];if(!c){const an=this.context.createAnalyser();an.fftSize=2048;an.__meter=1;const z=this.context.createGain();z.gain.value=0;z.__meter=1;oc.call(an,z);oc.call(z,this.context.destination);c=cats[k]={an,buf:new Float32Array(2048),sum:0,n:0,pk:0,act:0};}
  oc.call(this,c.an);}}catch(e){}return r;};
setInterval(()=>{for(const k in cats){const c=cats[k];c.an.getFloatTimeDomainData(c.buf);let s=0,p=0;for(const v of c.buf){s+=v*v;p=Math.max(p,Math.abs(v));}const rms=Math.sqrt(s/c.buf.length);c.n++;if(rms>1e-4){c.act++;c.sum+=rms*rms;}c.pk=Math.max(c.pk,p);}},100);
window.__Mrep=()=>Object.entries(cats).map(([k,c])=>[k,c.act?20*Math.log10(Math.sqrt(c.sum/c.act)):-99,c.pk?20*Math.log10(c.pk):-99,c.act/Math.max(1,c.n)]).sort((a,b)=>b[1]-a[1]).map(r=>r[0].padEnd(34)+' rms '+r[1].toFixed(1)+' pk '+r[2].toFixed(1)+' act '+(r[3]*100).toFixed(0)+'%').join('\n');
})();
