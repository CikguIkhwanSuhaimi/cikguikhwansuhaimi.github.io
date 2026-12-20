import {NodeIO} from '@gltf-transform/core';import fs from 'fs';
const io=new NodeIO();const doc=await io.read('/home/claude/kubu/b17.glb');
const {json,resources}=await io.writeJSON(doc,{format:'gltf'});
for(const b of json.buffers||[]){const r=resources[b.uri];b.uri='data:application/octet-stream;base64,'+Buffer.from(r).toString('base64');}
for(const im of json.images||[]){if(im.uri&&resources[im.uri]){im.uri='data:'+(im.mimeType||'image/png')+';base64,'+Buffer.from(resources[im.uri]).toString('base64');}}
fs.writeFileSync('/home/claude/kubu/b17.json',JSON.stringify(json));console.log(fs.statSync('/home/claude/kubu/b17.json').size);
