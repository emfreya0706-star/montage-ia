import {zone} from './outil.mjs';
import {pathToFileURL} from 'node:url';
export function focus(w,h,...args) {
  const {left:x,top:y,width:l,height:a}=zone(w,h,...args);
  const r=Math.min(14,Math.floor(Math.min(l,a)/4));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs><mask id="focus" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="white"/><rect x="${x}" y="${y}" width="${l}" height="${a}" rx="${r}" fill="black"/></mask></defs>
<rect width="${w}" height="${h}" fill="#08101a" opacity=".62" mask="url(#focus)"/>
<rect x="${x}" y="${y}" width="${l}" height="${a}" rx="${r}" fill="none" stroke="white" stroke-width="2"/>
</svg>`;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{console.log(focus(...process.argv.slice(2).map(Number)))}catch(e){console.error(e.message);process.exitCode=1}
}
