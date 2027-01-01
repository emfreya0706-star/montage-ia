// Coordonnées de référence 1080 × 1920. Une seconde vaut 30 images.
const pi=Math.PI, {sin,cos,abs,min,max}=Math;
const sat=v=>min(1,max(0,v)), smooth=v=>.5-.5*cos(pi*sat(v)), ease=v=>1-(1-sat(v))**3;
const seg=new Intl.Segmenter('fr',{granularity:'grapheme'});
function layer(g,f){g.save();f();g.restore()}
function rect(g,x,y,w,h){g.beginPath();g.rect(x,y,w,h);g.clip()}
function face(g,i,sz=200){
 const [name,style,group,tracking]=fonts[i];
 const alt=group==='Éditorial'?'serif':group==='Technique'?'monospace':'sans-serif';
 g.font=style+' '+sz+'px "'+name+'",'+alt;
 g.letterSpacing=(sz*Number(tracking))+'px';g.textAlign='left';g.textBaseline='alphabetic'
}
function present(g,i) {
 const [name,style]=fonts[i],probe='Étage fi WWW 238.q/p';
 const test=alt=>{g.font=style+' 84px "'+name+'",'+alt;return g.measureText(probe).width};
 return test('serif')===test('monospace') && test('sans-serif')===test('monospace')
}
function fit(g,str,i,maxWidth,maxHeight){
 face(g,i);
 const m=g.measureText(str),a=m.actualBoundingBoxLeft,b=m.actualBoundingBoxRight;
 const h=max(1,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent),w=max(1,b+a);
 const k=min(3,maxWidth/w,maxHeight/h);
 return {k,w:w*k,h:h*k,left:(a-b)/2,base:(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2}
}
function gesture(g,str,font,m,id,u,elapsed,fg,ac,bg){
 const {k,w,h,left,base}=m, L=-w/2,R=w/2,T=-h/2,B=h/2;
 const v=ease(u),q=1-v,s=smooth(u),wave=sin(pi*u);
 const paint=(col=fg)=>{layer(g,()=>{g.fillStyle=col;g.scale(k,k);g.fillText(str,left,base)})};
 const box=(x,y,width,height,col)=>{g.fillStyle=col;g.fillRect(x,y,width,height)};
 const chars=fn=>{
  let prefix='';const parts=Array.from(seg.segment(str),o=>o.segment);
  parts.forEach((l,j)=>{
   const a=(left+g.measureText(prefix).width)*k,iw=g.measureText(l).width*k;
   const t=j/max(1,parts.length-1);
   layer(g,()=>{
    g.translate(a+iw*.5,0);
    const letter=(col=fg,char=l)=>layer(g,()=>{g.fillStyle=col;g.scale(k,k);g.fillText(char,-iw/(2*k),base)});
    fn(letter,t,j,iw,parts.length,l)
   });
   prefix+=l
  })
 };
 const clip=(x,y,ww,hh,fn)=>layer(g,()=>{rect(g,x,y,ww,hh);fn()});
 const opacity=a=>g.globalAlpha*=sat(a);
 switch(id){
 case 0:paint();break;
 case 1:case 2:chars((draw,t)=>{
   let r=sat((u-.39*t)/.61);opacity(r*3);g.translate(0,(id===1?-1:1)*h*(1-ease(r)-.13*sin(pi*r)));draw()
 });break;
 case 3:chars((draw,t)=>{opacity(3*u);g.translate(0,h*.23*sin(elapsed*9-5*t)*Math.exp(-elapsed*.96));draw()});break;
 case 4:for(let j=3;j>0;j--)layer(g,()=>{let a=sat(1.5*u-.12*j);opacity((1-.23*j)*sin(pi*a));g.translate(0,(.14+.29*j)*h*wave);paint(ac)});
 opacity(4*u);g.translate(0,-q*h*.4);paint();break;
 case 5:g.scale(.27+.73*v,.27+.73*v);opacity(3*u);paint();break;
 case 6:clip(L-5,T-2,w+10,h+4,()=>{g.translate(0,q*(h+5));paint()});break;
 case 7:chars((draw,t)=>{opacity(u*3);g.translate((t-.5)*w*.26*q,0);draw()});break;
 case 8:g.scale(1-.15*wave,max(.01,s));paint();break;
 case 9:chars((draw,t)=>draw(abs(t-u)<.17&&u<1?ac:fg));break;
 case 10:chars((draw,t,j,iw,count)=>{if(j<Math.floor(u*count))draw();else if(j===Math.floor(u*count))box(-iw*.35,T,max(4,h*.042),h,ac)});break;
 case 11:chars((draw,t,j,iw,n)=>{if(u>=.28+t*.71)draw();else {const a='0123456789';const ch=a[(j*7+Math.floor(u*20))%10];g.scale(min(1,iw/(k*g.measureText(ch).width)),.85);draw(ac,ch)}});break;
 case 12:layer(g,()=>{g.lineWidth=2/k;g.strokeStyle=ac;g.scale(k,k);g.strokeText(str,left,base)});
 clip(L-4,T-7,(w+8)*s,h+14,()=>paint());break;
 case 13:g.beginPath();g.arc(0,0,Math.hypot(w,h)*v*.51,0,2*pi);g.clip();paint();break;
 case 14:for(let j=0;j<7;j++){
   const a=ease((u-j*.058)/.65);clip(L-4,T-2+j*(h+4)/7,w+8,(h+4)/7+.8,()=>{g.translate((j%2?1:-1)*w*(1-a),0);paint()})
 }break;
 case 15:{const at=L-h*.4+(w+h*.8)*s;g.beginPath();g.moveTo(L-h,T-6);g.lineTo(at+h*.28,T-6);g.lineTo(at-h*.28,B+6);g.lineTo(L-h,B+6);g.clip();paint();break}
 case 16:for(let y=0;y<5;y++)for(let j=0;j<15;j++){
   const delay=((y*29+j*19+y*j*11)%47)/50;if(u>delay)clip(L-3+j*(w+6)/15,T-4+y*(h+8)/5,(w+6)/15+1,(h+8)/5+1,()=>paint())
 }break;
 case 17:for(const z of [-1,1])clip(L-5,z===1?-.4:T-4,w+10,B+5,()=>{g.translate(z*w*q,0);paint()});break;
 case 18:{const a=sat(u*1.35);box(L-5,T-9,(w+10)*a,h+18,ac);const b=smooth((u-.27)/.73);clip(L-6,T-10,(w+12)*b,h+20,()=>{box(L-6,T-10,w+12,h+20,bg);paint()});break}
 case 19:g.translate(L,0);g.transform(v,.12*q,0,1,0,0);g.translate(-L,0);opacity(u*4);paint();break;
 case 20:{const r=1-Math.exp(-5*u)*cos(3*pi*u)*(1-u);g.scale(1-.61*(1-r),.42+.58*r);opacity(u*5);paint();break}
 case 21:g.translate(0,-h);g.rotate(.46*cos(2.7*pi*u)*(1-u)**2);g.translate(0,h);paint();break;
 case 22:chars((draw,t)=>{const ang=(t+u)*2*pi;opacity(3*u);g.translate(w*.1*cos(ang)*q,h*.67*sin(ang)*q);g.rotate(q*.46);draw()});break;
 case 23:chars((draw,t,j)=>{let a=ease((u-.4*t)/.6);g.scale(a,1+.19*(1-a));g.transform(1,(j%2?1:-1)*.25*(1-a),0,1,0,0);draw()});break;
 case 24:chars((draw,t)=>{let a=ease((u-.5*t)*2);g.translate(0,B);g.rotate(-.94*(1-a));g.translate(0,-B);opacity(a);draw()});break;
 case 25:chars((draw,t)=>{let a=wave*Math.exp(-((t-u)**2)*62);g.scale(1+.09*a,1+.5*a);draw(a>.35?ac:fg)});break;
 case 26:for(let j of [-1,1])layer(g,()=>{opacity(j===1?v:.7*q);g.translate(j*71*q,-j*44*q);paint(j===1?fg:ac)});break;
 case 27:paint();layer(g,()=>{g.lineWidth=max(4,h*.04);g.strokeStyle=ac;g.lineCap='round';g.beginPath();for(let j=0;j<=100*s;j++){let t=j/100;g.lineTo(L+w*t,B+21-10*sin(t*pi)+6*t)}g.stroke()});break;
 case 28:{let a=v*(w/2+18);clip(-a,T-2,a*2,h+4,()=>paint());for(let z of [-1,1])box(a*z-2,T-10,4,h+20,ac);break}
 case 29:g.translate(-w*.25*q,0);g.transform(1,0,-.45*q,1,0,0);opacity(u*4);paint();break;
 case 30:chars((draw,t)=>{const a=sat((u-.32*t)/.68);opacity(4*a);g.translate(0,-h*abs(cos(a*2.5*pi))*(1-a)**1.65);g.scale(1,1-.14*Math.exp(-((a-.21)**2)*820));draw()});break;
 case 31:if(q>.002)g.filter='blur('+Math.round(19*q*Math.abs(g.getTransform().a))+'px)';opacity(.12+.88*v);paint();break;
 case 32:chars((draw,t)=>{let a=ease((u-.66*(1-abs(t*2-1)))/.34);g.scale(1,a);opacity(a);draw()});break;
 case 33:chars((draw,t,j)=>{let a=1-ease((u-.37*((j*17)%7)/7)/.63);g.translate(60*sin(j*13+2)*a,126*cos(j*11+1)*a);g.rotate(1.1*a*sin(j*6.7));opacity(1-a);draw()});break;
 case 34:{let a=L-180+(w+360)*u,fill=g.createLinearGradient(a-148,-40,a+148,40);[fg,ac,fg].forEach((c,i)=>fill.addColorStop(i*.5,c));paint(fill);break}
 case 35:{const a=smooth(u*1.7);opacity(u*4);g.rotate(.16*(1-a));g.scale(1+.26*(1-a),1+.26*(1-a));paint();if(u>.48){opacity(smooth((u-.48)*3));g.strokeStyle=ac;g.lineWidth=4;g.strokeRect(L-19,T-18,w+38,h+36)}break}
 case 36:{let a=ease(u*1.48);box(L-20,T-17,(w+40)*a,h+34,ac);clip(L-8,T-8,(w+16)*smooth((u-.14)/.86),h+16,()=>paint(bg));break}
 }
}
function drawOn(g,n,p){
 const {word,pre,id,font,sub,x,y,width,start,dur,align}=p;
 const [bg,fg,ac]=p.colors;
 layer(g,()=>{
  g.fillStyle=bg;g.fillRect(0,0,1080,1920);
  const m=fit(g,word,font,width*10.8,272);
  const b=fit(g,pre,sub,min(width*10.8,570),69);
  g.translate(x*10.8,y*19.2);
  const out=smooth((n-141)/9);
  g.translate(0,-out*45);g.globalAlpha=1-out;
  if(pre)layer(g,()=>{
   let a=ease((n+1)/8);g.globalAlpha*=a;g.fillStyle=ac;
   g.translate(align*(m.w-b.w)*.5,-m.h/2-83+(1-a)*18);
   g.scale(b.k,b.k);g.fillText(pre,b.left,b.base)
  });
  if(n>=start){face(g,font);gesture(g,word,font,m,id,sat((n-start+1)/dur),(n-start)/30,fg,ac,bg)}
 })
}