import fs from 'node:fs/promises';
import React from 'react';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const sharp = createRequire(require.resolve('next/package.json'))('sharp');
import { ImageResponse } from 'next/og.js';

const h = React.createElement;
const image = async path => {
  if(path.endsWith('.svg')) return `data:image/svg+xml;base64,${(await fs.readFile(path)).toString('base64')}`;
  return `data:image/png;base64,${(await sharp(path).png().toBuffer()).toString('base64')}`;
};
const logo = await image('public/evo-logo.svg');
const portrait = await image('public/images/studio/portrait-1.webp');
const photos = await Promise.all(['hero-shoes','hero-skin','hero-coffee','hero-food','hero-fitness'].map(n=>image(`public/images/studio/${n}.webp`)));
const font = await fs.readFile('src/app/fonts/bricolage-og.ttf');
const colors=['#ffe27a','#cfe3ff','#e4dbff','#ffd0e4','#cdefd9'];
const labels=['Strategy','Design','Technology','Marketing','AI'];
const root=h('div',{style:{display:'flex',position:'relative',flexDirection:'column',alignItems:'center',width:'100%',height:'100%',background:'#faf8f4',color:'#141414',fontFamily:'Bricolage',overflow:'hidden'}},
 h('div',{style:{display:'flex',position:'absolute',top:28,left:42,right:42,justifyContent:'space-between',alignItems:'center'}},h('img',{src:logo,width:132,height:51}),h('div',{style:{display:'flex',background:'#fff',borderRadius:30,padding:'12px 20px',fontSize:17}},'Dubai roots. Global ambition.')),
 h('div',{style:{display:'flex',alignItems:'center',gap:22,marginTop:112,fontSize:86,fontWeight:700,letterSpacing:'-5px',lineHeight:1}},h('span',null,'Brands'),h('img',{src:portrait,width:168,height:80,style:{objectFit:'cover',borderRadius:80,border:'5px solid white'}}),h('span',null,'people')),
 h('div',{style:{display:'flex',fontSize:86,fontWeight:700,letterSpacing:'-5px',lineHeight:1.1,marginTop:2}},'can’t scroll past.'),
 h('div',{style:{display:'flex',marginTop:20,fontSize:21,color:'#615d56'}},'Design, technology & marketing. Made for your next move.'),
 h('div',{style:{display:'flex',position:'absolute',top:375,gap:16}},...photos.map((src,i)=>h('div',{key:i,style:{display:'flex',position:'relative',width:174,height:238,borderRadius:22,border:'3px solid #fff',overflow:'hidden',transform:`rotate(${[-9,-4,0,4,9][i]}deg)`,marginTop:[22,8,0,8,22][i]}},h('img',{src,width:174,height:238,style:{objectFit:'cover'}}),h('div',{style:{display:'flex',position:'absolute',left:9,right:9,bottom:20,background:colors[i],borderRadius:12,padding:'9px 10px',fontSize:17,justifyContent:'center'}},labels[i])))),
 h('div',{style:{display:'flex',position:'absolute',right:28,bottom:15,fontSize:13,color:'#615d56',background:'#faf8f4',borderRadius:20,padding:'6px 12px'}},'evosmartech.com')
);
const response=new ImageResponse(root,{width:1200,height:630,fonts:[{name:'Bricolage',data:font,weight:700,style:'normal'}]});
await fs.writeFile('public/og/home-v2.png',Buffer.from(await response.arrayBuffer()));
console.log('Generated public/og/home-v2.png (1200 × 630)');
