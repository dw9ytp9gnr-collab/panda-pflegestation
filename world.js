(function(){
"use strict";
const C=window.PandaCore,TX=39,TY=22,LW=1040,LH=660;
const hash=(x,y)=>(Math.imul(x+93,83492791)^Math.imul(y+27,1234567))>>>0;
function make(canvas,actions){
 const ctx=canvas.getContext("2d");let dpr=1,cw=0,ch=0,zoom=1,pan={x:0,y:0},fit=1,off={x:0,y:0},cursor=null,drag=null,animals=[],hits=[],workers=[],workerKey="",visualTime=0,last=0,grid=new Map(),residents=new Map(),light=0,seasonIndex=0,showLabels=true,labelQueue=[];
 const px=(x,y)=>({x:520+(x-y)*TX,y:76+(x+y)*TY});
 function poly(points,fill,stroke,line=1){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=line;ctx.stroke()}}
 function ell(x,y,rx,ry,c,stroke){ctx.beginPath();ctx.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}
 function line(x,y,x2,y2,c,w=2){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke()}
 function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 function diamond(x,y,w,h,c,stroke){poly([[x,y-h],[x+w,y],[x,y+h],[x-w,y]],c,stroke)}
 function shade(c,amount){let n=parseInt(c.slice(1),16);return "#"+[n>>16&255,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,v+amount)).toString(16).padStart(2,"0")).join("")}
 function shadow(x,y,rx=25,ry=9){ell(x+6,y+5,rx*1.14,ry*1.12,"#163f2724");ell(x+3,y+3,rx*.83,ry*.80,"#1d443843")}
 function rounded(x,y,w,h,r,fill){ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
 function gloss(x,y,rx,ry,top,bottom){let g=ctx.createLinearGradient(x,y-ry,x,y+ry);g.addColorStop(0,top);g.addColorStop(1,bottom);ell(x,y,rx,ry,g)}
 function bloom(x,y,c){line(x,y,x,y-5,"#497b50",1);ell(x-2,y-5,2.1,2.3,c);ell(x+2,y-5,2,2.2,c);ell(x,y-7,1.8,2,c);ell(x,y-5,1.1,1.1,"#e4ad55")}
 function tileColor(x,y){const r=hash(x,y);const palettes=[["#81b982","#91c48a","#8fc28c","#9ace92","#83b988"],["#87ad63","#9fbc71","#8db76d","#adc57b","#93b56f"],["#a4ae71","#b8b178","#a4b67a","#c3b579","#99aa74"],["#b9d1c9","#cbded3","#b6d2c8","#d2e0d5","#bcd4cc"]];return palettes[seasonIndex][r%5]}
 
 function tree(x,y,size=1,kind=0){ctx.save();ctx.translate(x,y);ctx.scale(size,size);shadow(0,0,14,6);
 poly([[-3,2],[4,2],[2,-29],[-2,-30]],"#705c44");line(0,-12,-11,-25,"#80664c",2);line(0,-18,11,-30,"#80664c",2);
 let c=seasonIndex===2?["#e6b867","#ad7447"]:seasonIndex===3?["#dbebe1","#739b87"]:kind?["#c0df8b","#58a76a"]:["#92c79a","#348665"];
 gloss(-9,-25,14,15,c[0],c[1]);gloss(10,-27,15,14,c[0],c[1]);gloss(0,-40,17,20,c[0],c[1]);gloss(-9,-43,9,12,shade(c[0],13),c[0]);ell(-4,-49,5,3,"#ffffff30");ctx.restore()}
 function bamboo(x,y,size=1,count=4){ctx.save();ctx.translate(x,y);ctx.scale(size,size);shadow(0,0,14,5);for(let i=0;i<count;i++){let xx=-12+i*7,h=23+(i*13)%20;line(xx,0,xx+3,-h,"#497b46",3);line(xx+1,-8,xx+2,-17,"#9fbd65",2);line(xx+1,-h+8,xx+11,-h+2,"#5b954a",2);ell(xx+11,-h+1,7,3,"#8cb362");line(xx+1,-h+15,xx-7,-h+7,"#5c9549");ell(xx-7,-h+7,6,3,"#a3bf70")}ctx.restore()}
 function rock(x,y,s=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);shadow(0,0,10,4);poly([[-11,0],[-13,-7],[-5,-13],[5,-15],[13,-6],[10,0]],"#9da994");poly([[-13,-7],[-5,-13],[5,-15],[2,-7]],"#c2cab4");ctx.restore()}
 function fence(x,y,color="#9b7a52",back=false){const p=[[x,y-18],[x+33,y],[x,y+18],[x-33,y]];for(let i=0;i<4;i++){if(back&&i===1||back&&i===2||!back&&(i===0||i===3))continue;let a=p[i],b=p[(i+1)%4];line(a[0],a[1]-9,b[0],b[1]-9,color,3);line(a[0],a[1]-3,b[0],b[1]-3,shade(color,-15),2);line(a[0],a[1],a[0],a[1]-14,shade(color,-22),3);line(b[0],b[1],b[0],b[1]-14,shade(color,-22),3)}}
 // Roofed isometric cabin: separately shaded walls, eaves, windows and door.
 function cabin(x,y,w,h,body,roof,sign){shadow(x,y+2,w+1,12);let hw=w,hh=w*.50;
 let g=ctx.createLinearGradient(x,y-h,x,y+hh);g.addColorStop(0,shade(body,12));g.addColorStop(1,shade(body,-12));poly([[x-hw,y],[x,y+hh],[x,y+hh-h],[x-hw,y-h]],g);
 poly([[x,y+hh],[x+hw,y],[x+hw,y-h],[x,y+hh-h]],shade(body,-28));for(let i=1;i<=3;i++){line(x-hw+2,y-h+i*h/4,x,y+hh-h+i*h/4,shade(body,-22),.6)}
 poly([[x-hw-4,y-h],[x,y+hh-h+3],[x+hw+4,y-h],[x,y-hh-h-4]],shade(roof,5));
 poly([[x-hw-5,y-h],[x,y+hh-h+3],[x,y+hh-h-14],[x,y-hh-h-25]],roof);
 poly([[x,y+hh-h+3],[x+hw+5,y-h],[x,y-hh-h-25],[x,y+hh-h-14]],shade(roof,-26));
 line(x-hw-5,y-h,x,y+hh-h+3,shade(roof,-32),2);line(x,y+hh-h+3,x+hw+5,y-h,shade(roof,-32),2);
 for(let i=0;i<2;i++){let ax=x-hw+7+i*(hw-8)/2,ay=y+(ax-(x-hw))*.5-17;poly([[ax,ay],[ax+11,ay+5],[ax+11,ay+14],[ax,ay+9]],light>.3?"#ffdb85":"#b9e8e2","#456f6b");line(ax+5,ay+3,ax+5,ay+11,"#7f9b88",1)}
 line(x-hw-4,y-h-1,x,y+hh-h+2,"#ffffff49",1.3);line(x,y+hh-h-14,x,y+hh-h+2,"#ffffff39",1);
 const doorx=x+7,doory=y+hh-5;poly([[doorx,doory],[doorx+11,doory-6],[doorx+11,doory-26],[doorx,doory-20]],"#6c5845");
 if(sign){ell(x,y-h-23,13,12,"#fefbf0");ctx.fillStyle=sign==="+"?"#c56856":"#587959";ctx.textAlign="center";ctx.textBaseline="middle";ctx.font="bold 14px sans-serif";ctx.fillText(sign,x,y-h-23)}
 }
 function crate(x,y,s=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);poly([[-8,0],[0,5],[0,-9],[-8,-14]],"#b88d57");poly([[0,5],[8,0],[8,-14],[0,-9]],"#956f4a");poly([[-8,-14],[0,-9],[8,-14],[0,-19]],"#d4aa6d");line(-7,-7,0,-3,"#866341",1);ctx.restore()}
 function panda(x,y,scale,phase,mood,kind="care",activity="play"){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ell(0,4,13,5,"#243e3747");
 const sleeping=activity==="sleep"||activity==="rest",bob=sleeping?0:Math.sin(phase*6)*.8;ctx.translate(0,bob);if(sleeping){ctx.translate(0,6);ctx.scale(1.13,.77);}
 ell(-8,0,5.6,7,"#2e423e");ell(8,-Math.sin(phase*8),5.6,7,"#2e423e");ell(0,-6,12,11,"#fff9e9","#b8bdb0");ell(-11,-9,4,7,"#2e423e");ell(11,-9,4,7,"#2e423e");ell(-8,-23,5.1,5.3,"#2e423e");ell(8,-23,5.1,5.3,"#2e423e");ell(0,-16,13,11.7,"#fffdf2","#cecec1");
 ctx.save();ctx.translate(-5.3,-17);ctx.rotate(.31);ell(0,0,3.8,4.3,"#32423c");ell(.2,-.4,1.3,1.6,"#fffdf2");ctx.restore();ctx.save();ctx.translate(5.3,-17);ctx.rotate(-.31);ell(0,0,3.8,4.3,"#32423c");ell(-.2,-.4,1.3,1.6,"#fffdf2");ctx.restore();
 ell(0,-12.5,2.4,1.5,"#293e36");ell(-9,-12,2.4,1.2,"#eab3a4");ell(9,-12,2.4,1.2,"#eab3a4");
 if(mood>70){line(0,-10,-2,-9,"#32423c",1);line(0,-10,2,-9,"#32423c",1)}
 if(activity==="eat"){line(7,-8,16,-24,"#55844a",2);ell(12,-17,4,2,"#7da85e");ell(16,-22,4,2,"#6b9f5d")}
 if(sleeping){ctx.font="bold 12px sans-serif";ctx.fillStyle="#557d78";ctx.fillText("z",12,-28);ctx.font="bold 8px sans-serif";ctx.fillText("z",20,-35)}
 if(kind==="quarantine"){rect(-5,-5,10,4,"#e09a85");rect(-1,-6,2,6,"#fff5dc")}
 ctx.restore();
 }
 function worker(x,y,role,phase){shadow(x,y,6,3);const coat=({guest:"#db955f",family:"#d59c55",school:"#677bb5",tourist:"#cf7890",solo:"#9eac61",care:"#4d7862",vet:"#e6e9d8",ranger:"#af8152",service:"#be83ab",guide:"#5aa9a2",cleaner:"#5f9ac2",tech:"#d7bb56"})[role]||"#4d7862";let stride=Math.sin(phase*8)*3;line(x-2,y-5,x-3+stride,y+1,"#485045",3);line(x+2,y-5,x+3-stride,y+1,"#485045",3);ell(x,y-8,5.5,7,coat);ell(x,y-17,4.6,4.5,"#d4a47f");ell(x,y-20,5,2.3,role==="ranger"?"#93613b":"#344d41");if(role==="vet"){rect(x-1,y-11,2,5,"#ba6758");rect(x-3,y-9,6,2,"#ba6758")}}
 function drawTile(s,x,y,t){let p=px(x,y),b=grid.get(x+","+y),isPath=b&&b.type==="path",r=hash(x,y);
 const color=isPath?"#b8b4a0":tileColor(x,y);
 if(x===C.W-1||y===C.H-1){poly([[p.x-TX,p.y],[p.x,p.y+TY],[p.x+TX,p.y],[p.x+TX,p.y+10],[p.x,p.y+TY+10],[p.x-TX,p.y+10]],"#71936d","#739469")}
 const ground=ctx.createLinearGradient(p.x,p.y-TY,p.x,p.y+TY);ground.addColorStop(0,shade(color,8));ground.addColorStop(1,shade(color,-8));diamond(p.x,p.y,TX-.15,TY-.15,ground,"#7da48566");
 if(isPath){diamond(p.x,p.y,TX-3,TY-3,"#e1ddc8");for(let i=-1;i<=1;i++){line(p.x-14+i*12,p.y+8+i*5,p.x+7+i*12,p.y-4+i*5,"#a4a996",.65)}for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){if(grid.get((x+dx)+","+(y+dy))?.type==="path"){const target=px(x+dx*.5,y+dy*.5);line(p.x,p.y,target.x,target.y,"#e1ddc8",17)}}}
 else if(!b){for(let i=0;i<5;i++){const dx=((r>>>i*5)&15)-7,dy=((r>>>i*3)&7)-3;line(p.x+dx*3,p.y+dy*2,p.x+dx*3-1,p.y+dy*2-3,"#39785b44",1)}if(r%6===0&&seasonIndex<3)bloom(p.x-7,p.y+5,r%2?"#fbe7a4":"#fff7ed")}
 }
 function pond(x,y){shadow(x,y,28,12);ell(x,y,30,15,"#5b997c");gloss(x,y,27,12,"#a7e4c9","#3a9d9c");ell(x-5,y-2,15,5,"#c1f3db72");for(let i=0;i<3;i++){let a=Math.sin(visualTime*1.3+i)*3;line(x-16+i*8,y-5+i*4+a,x-5+i*8,y-5+i*4+a,"#e0ffec88",1)}line(x-15,y+4,x+2,y+4,"#d2ede0",1.3);line(x+5,y-3,x+18,y-3,"#d2ede0",1.3);rock(x-21,y+7,.6);rock(x+17,y+6,.5);bamboo(x+20,y-5,.5,3)}
 function drawFacility(b,s){let p=px(b.x,b.y),x=p.x,y=p.y,ty=b.type;
 if(ty==="path")return;
 hits.push({x,y:y-15,w:TX-6,h:TY+20,id:b.id});
 switch(ty){
 case "habitat":case "forest":{diamond(x,y,33,18,ty==="forest"?"#8cac72":"#afcb8e");fence(x,y,ty==="forest"?"#715c44":"#9d8159",true);if(ty==="forest"){tree(x-20,y-6,.76);tree(x+17,y-5,.66,1);rock(x+4,y-8,.7)}else{bamboo(x-20,y-4,.75,3);rock(x+18,y-4,.6)}
  ell(x+1,y+3,13,7,"#d3bd85");line(x-6,y+4,x+10,y-2,"#a28053",6);line(x-6,y+2,x+10,y-4,"#c8a572",2);break;}
 case "quarantine":fence(x,y,"#a78e64",true);cabin(x,y-4,24,18,"#ddc1a0","#849678","Q");break;
 case "clinic":cabin(x,y,30,27,"#f5e9d0","#68a4a0","+");break;
 case "office":cabin(x,y,29,24,"#e1ba86","#927253","♥");break;
 case "nursery":cabin(x,y,29,22,"#f3d9a1","#d7a255","•");bamboo(x-25,y+3,.55,2);break;
 case "bamboo":diamond(x,y,33,18,"#92b474");for(let k=0;k<4;k++)bamboo(x+(k%2?14:-14),y+(k>=2?7:-7),.76,3);break;
 case "store":cabin(x,y-5,24,21,"#d1b18a","#97816c","");crate(x-19,y+8,.7);crate(x+22,y+5,.67);break;
 case "enrichment":diamond(x,y,33,18,"#bad09b");fence(x,y,"#a79260",true);line(x-15,y+6,x-15,y-21,"#927955",5);line(x+15,y+4,x+15,y-23,"#927955",5);line(x-17,y-21,x+17,y-22,"#b49a65",5);line(x-15,y-12,x+16,y-13,"#e4c78c",3);line(x-18,y+3,x+10,y-15,"#a78651",3);ell(x,y+8,7,5,"#d9b26e");break;
 case "pond":pond(x,y);break;
 case "visitor":cabin(x,y,26,19,"#eec8a0","#d39b66","i");ell(x-24,y+6,10,5,"#e8c67a");line(x-24,y+7,x-24,y-6,"#916e4c",3);break;
 case "research":cabin(x,y,30,26,"#ccded3","#7b99a1","F");break;
 case "greenhouse":{shadow(x,y,33,12);poly([[x-30,y],[x,y+16],[x+30,y],[x,y-16]],"#cbe1c8");let side="#9ad7cf";poly([[x-28,y],[x,y+15],[x,y-12],[x-28,y-27]],side,"#408e81");poly([[x,y+15],[x+28,y],[x+28,y-27],[x,y-12]],"#6cb5ae","#408e81");poly([[x-28,y-27],[x,y-12],[x+28,y-27],[x,y-50]],"#c2f0e2b0","#397d78");for(let i=-1;i<=1;i++){line(x+i*12,y+7+i*5,x+i*12,y-19+i*5,"#36786c",1.8)}line(x-28,y-27,x,y-50,"#effff2",2);bamboo(x-12,y+3,.6,3);bamboo(x+15,y+4,.6,2);break;}
 case "solar":{diamond(x,y,34,19,"#bdc9a5");for(let k=0;k<2;k++){let a=x-15+k*29,b=y-4+k*3;line(a,b+9,a,b-10,"#6b8985",3);poly([[a-13,b-16],[a+9,b-26],[a+22,b-4],[a,b+6]],"#315b79","#def5ee",1.6);line(a-6,b-4,a+15,b-15,"#9cdddb",1);line(a-2,b-21,a+11,b+1,"#9cdddb",1);line(a+3,b-24,a+16,b-2,"#9cdddb",.8)}break;}
 case "meadow":{diamond(x,y,34,19,"#88bc76");for(let k=0;k<13;k++){let dx=((k*19)%45)-22,dy=((k*13)%21)-10;bloom(x+dx,y+dy,["#f8deb4","#fff4d8","#deb7de","#e49993"][k%4])}if(Math.sin(visualTime*2)>0){ell(x+12+Math.sin(visualTime)*9,y-14,4,2,"#ffdf89");ell(x+17+Math.sin(visualTime)*9,y-14,4,2,"#fff4b1")}break;}
 case "hideout":{diamond(x,y,34,19,"#88a982");tree(x-21,y-8,.85);tree(x+21,y-7,.85,1);ell(x,y+2,23,11,"#c2af85");line(x-16,y+5,x-16,y-20,"#725940",4);line(x+16,y+5,x+16,y-20,"#725940",4);poly([[x-17,y-18],[x,y-3],[x+17,y-18],[x,y-29]],"#f4cba3","#957d55");ell(x,y+2,13,6,"#d1a26d");break;}
 case "therapy":{diamond(x,y,34,19,"#becda5");rock(x-20,y+4,.9);rock(x+19,y+6,.9);line(x-7,y+6,x-7,y-28,"#7b644b",4);line(x+12,y+4,x+12,y-29,"#7b644b",4);line(x-7,y-27,x+12,y-28,"#bd9872",5);line(x-7,y-18,x+12,y-19,"#ccad7d",3);line(x-7,y-10,x+12,y-10,"#ccad7d",3);line(x-25,y+1,x+12,y-25,"#9c7658",3);bamboo(x-23,y-7,.55,2);break;}
 case "lookout":{shadow(x,y,28,12);for(let dx of [-16,16])line(x+dx,y+6,x+dx,y-32,"#926943",5);diamond(x,y-31,25,13,"#dbb98a","#715b42");fence(x,y-30,"#986f4a",true);line(x-19,y+7,x-9,y-25,"#967749",4);for(let k=0;k<5;k++)line(x-19+k*2,y+5-k*6,x-12+k*2,y+5-k*6,"#c8a576",2);line(x,y-33,x,y-44,"#344d49",3);ell(x,y-47,9,5,"#496d6b");ell(x-6,y-48,3,3,"#a9e3da");break;}
 case "cafe":{cabin(x,y-3,28,23,"#f0d7b4","#df9760","C");poly([[x-23,y-11],[x-6,y-2],[x-6,y+5],[x-23,y-4]],"#f5d6a5","#be855b");for(let i=0;i<3;i++){line(x-22+i*6,y-10+i*3,x-22+i*6,y-5+i*3,"#ba7856",3)}ell(x+19,y+10,9,5,"#bd9568");line(x+19,y+10,x+19,y+2,"#795f42",2);ell(x+19,y+1,9,4,"#fff0c8");break;}
 case "volunteers":{cabin(x,y,29,22,"#dcd3e9","#8e83b1","V");rect(x-25,y+8,15,4,"#ab8b67");line(x-22,y+12,x-22,y+4,"#6d6655",2);bloom(x+25,y+7,"#ffdd9c");break;}
 case "gate":{diamond(x,y,34,19,"#a8c9b5");cabin(x,y-5,23,20,"#cbe6dd","#588f88","T");line(x-26,y+9,x-26,y-11,"#537e73",4);line(x+24,y+9,x+24,y-11,"#537e73",4);line(x-26,y-11,x+24,y-11,"#609b90",4);line(x-24,y-17,x+22,y-17,"#d4eee1",5);break;}
 case "toilet":{cabin(x,y,27,19,"#d7eaf0","#648da5","W");rect(x-19,y+6,10,5,"#7da5b3");break;}
 case "shop":{cabin(x,y,29,25,"#f0d7b4","#ba8056","S");poly([[x-25,y-15],[x,y-2],[x,y+3],[x-25,y-10]],"#efb66d","#936249");for(let i=0;i<4;i++){line(x-24+i*6,y-15+i*3,x-24+i*6,y-9+i*3,"#f4e3bf",3)}crate(x+17,y+8,.6);break;}
 case "parking":{diamond(x,y,35,19,"#acbbb3","#e5ede5");for(let i=0;i<3;i++){let xx=x-19+i*19,yy=y-6+i*3;diamond(xx,yy,10,6,"#d7ded5","#ffffff");poly([[xx-9,yy],[xx,yy+4],[xx+8,yy],[xx+6,yy-7],[xx-2,yy-10],[xx-9,yy-4]],["#6dabc0","#e1a271","#809d75"][i],"#415f5a");line(xx-5,yy-4,xx+4,yy-1,"#e8f9ee",1)}break;}
 case "staffroom":{cabin(x,y,29,23,"#e3d8e9","#9687b0","M");ell(x+22,y+8,8,4,"#d5af7e");line(x+22,y+8,x+22,y+2,"#7c6649",2);bloom(x-24,y+7,"#ffdf95");break;}
 case "workshop":{cabin(x,y-4,28,21,"#e5d7c2","#778b8f","B");crate(x-24,y+4,.72);crate(x+23,y+5,.65);line(x-20,y+1,x-10,y+6,"#6e7466",3);break;}
 case "release":tree(x-24,y-5,.78);tree(x+25,y-4,.75);rock(x+10,y+8,.7);line(x-14,y+3,x-14,y-28,"#806347",5);line(x+14,y+3,x+14,y-28,"#806347",5);line(x-14,y-28,x+14,y-28,"#b3925c",6);ell(x,y-30,10,9,"#f9ebbd");ctx.fillStyle="#538258";ctx.font="bold 14px sans-serif";ctx.textAlign="center";ctx.fillText("➚",x,y-25);break;
 }
 // Labels for distinct facilities, kept low and readable.
 if(ty!=="path"&&showLabels){const words={habitat:"Gehege",forest:"Wald",nursery:"Jungtiere",clinic:"Klinik",quarantine:"Quarantäne",bamboo:"Bambus",store:"Lager",enrichment:"Klettergarten",pond:"Teich",visitor:"Info",research:"Forschung",release:"Wildnis",office:"Station",greenhouse:"Gewächshaus",solar:"Solar",meadow:"Wiese",hideout:"Ruhe-Insel",therapy:"Therapie",lookout:"Aussicht",cafe:"Café",volunteers:"Freiwillige",gate:"Empfang",toilet:"WC",shop:"Laden",parking:"Mobilität",staffroom:"Personal",workshop:"Betriebshof"};const label=words[ty]||C.TYPES[ty].name;labelQueue.push({x,y:y+22,label,id:b.id})}
 }
 function route(s,a,b){let q=[a],prev=new Map([[a,null]]),roads=C.roadSet(s);while(q.length){let k=q.shift();if(k===b)break;let [x,y]=k.split(",").map(Number);for(let [u,v] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]]){let w=u+","+v;if(roads.has(w)&&!prev.has(w)){prev.set(w,k);q.push(w)}}}if(!prev.has(b))return [a];let list=[];for(let k=b;k!==null;k=prev.get(k))list.unshift(k.split(",").map(Number));return list}
 const liveActors=new Map();let mapSignature="",lastActorTick=-1,actorSignature="",roads=[],routeCache=new Map(),peopleHits=[];
 function syncWorkers(s){
 const signature=s.buildings.map(b=>b.id+":"+b.type+":"+b.x+","+b.y).join(";");
 if(signature!==mapSignature){mapSignature=signature;roads=[...C.roadSet(s)];routeCache.clear();actorSignature="";}
 const sig=s.time+"/"+s.biz.people.map(p=>p.id+":"+p.shift).join(",")+"/"+s.biz.batches.map(g=>g.id).join(",")+"/"+s.pandas.map(p=>p.id+":"+p.home).join(",");
 if(sig===actorSignature)return;actorSignature=sig;if(lastActorTick>=0&&(s.time<lastActorTick||s.time-lastActorTick>24))liveActors.clear();lastActorTick=s.time;
 const adjacent=b=>b&&[[b.x+1,b.y],[b.x-1,b.y],[b.x,b.y+1],[b.x,b.y-1]].map(([x,y])=>x+","+y).find(k=>roads.includes(k));
 function path(a,b){let key=a+">"+b;if(!routeCache.has(key))routeCache.set(key,route(s,a,b));return routeCache.get(key)}
 let keep=new Set();
 function makeActor(id,role,task,target,seed,ref,initial){
  let dest=task==="exit"?"0,5":adjacent(C.get(s,target))||"0,5",old=liveActors.get(id);
  keep.add(id);
  if(!old){let start=visualTime===0||!s.speed?dest:initial||"0,5";old={id,role,ref,seed,task,target,dest:start,route:[start.split(",").map(Number)],start:visualTime};liveActors.set(id,old)}
  if(old.dest!==dest||!roads.includes(old.dest)){
   let elapsed=Math.min(1,Math.max(0,(visualTime-old.start)/Math.max(.3,old.route.length*.20))),idx=Math.min(old.route.length-1,Math.floor(elapsed*Math.max(0,old.route.length-1)));
   let from=old.route[idx]?.join(",")||"0,5";if(!roads.includes(from))from="0,5";old.route=path(from,dest);old.start=visualTime;old.dest=dest;
  }
  old.task=task;old.target=target;
 }
 for(let p of C.staffPlans(s).filter(p=>p.activity!=="off").slice(0,36))makeActor("s"+p.id,p.role,p.activity,p.target,p.id,p.id);
 // Real groups keep their identity throughout the visit; draw up to 48 representative people.
 let drawn=0;for(let g of s.biz.batches){let a=C.guestActivity(s,g),n=Math.min(g.n,4,48-drawn);if(n<=0)break;
  let previous=C.guestActivity(s,g,Math.max(g.start,s.time-1)),start=adjacent(C.get(s,previous.target))||"0,5";
  for(let i=0;i<n;i++)makeActor("g"+g.id+"_"+i,g.kind,a.activity,a.target,g.id*7+i,g.id,start);
  drawn+=n;
 }
 for(let [id,a] of liveActors)if(!keep.has(id))liveActors.delete(id);
 }
 function background(s){const dark=light>.3;let grad=ctx.createLinearGradient(0,0,0,LH);grad.addColorStop(0,dark?"#3d687d":"#a8d7c2");grad.addColorStop(.58,dark?"#779999":"#d6e8c1");grad.addColorStop(1,seasonIndex===3?"#b5d8d1":"#82b29b");ctx.fillStyle=grad;ctx.fillRect(0,0,LW,LH);
 const ridge=(pts,a,b)=>{let g=ctx.createLinearGradient(0,10,0,400);g.addColorStop(0,a);g.addColorStop(1,b);poly(pts,g)};
 let sun=ctx.createRadialGradient(824,80,2,824,80,93);sun.addColorStop(0,dark?"#e5f5ee9e":"#fff4c9dd");sun.addColorStop(1,"#fff4c900");ell(824,80,93,93,sun);ell(824,80,22,22,dark?"#e7f2e9":"#fff1c4");
 ridge([[0,195],[78,88],[179,133],[286,38],[405,139],[529,50],[650,122],[787,14],[920,94],[1040,47],[1040,350],[0,350]],"#83b4ac","#aacbb5");
 ridge([[0,213],[129,129],[241,198],[344,128],[470,202],[620,139],[765,208],[900,132],[1040,206],[1040,430],[0,430]],"#669d91","#a5c7aa");
 for(let i=0;i<5;i++){let x=(i*261+visualTime*2)%1160-60;ell(x,40+i%3*21,48,9,"#f5fff575");ell(x+12,36+i%3*21,28,10,"#f5fff545")}
 let water=ctx.createLinearGradient(0,500,0,LH);water.addColorStop(0,"#a6d9cd");water.addColorStop(1,"#4f9c9b");poly([[0,559],[147,543],[275,597],[418,586],[542,623],[720,593],[850,621],[1040,565],[1040,660],[0,660]],water);
 for(let i=0;i<17;i++){let x=(i*73+20)%1040,y=596+i%4*14;line(x,y,x+30+Math.sin(visualTime+i)*7,y,"#dcf8e467",1.5)}
 for(let i=0;i<14;i++){const x=(i*83+21)%1040,y=190+((i*37)%85);if(x<140||x>860)tree(x,y,1.3,i%2)}
 // Soft ground shadow under the raised diorama.

 }
 function layout(){let r=canvas.getBoundingClientRect();cw=r.width;ch=r.height;fit=Math.max(.001,Math.min(cw/LW,ch/LH))*zoom;off={x:(cw-LW*fit)/2+pan.x,y:(ch-LH*fit)/2+pan.y};return r}
 function point(e){let r=layout();return {x:(e.clientX-r.left-off.x)/fit,y:(e.clientY-r.top-off.y)/fit}}
 function clampPan(){layout();pan.x=Math.max(-Math.max(0,(LW*fit+cw)/2-55),Math.min(Math.max(0,(LW*fit+cw)/2-55),pan.x));pan.y=Math.max(-Math.max(0,(LH*fit+ch)/2-55),Math.min(Math.max(0,(LH*fit+ch)/2-55),pan.y));layout()}
 function zoomAt(n,clientX,clientY){let r=layout();let cx=clientX??r.left+r.width/2,cy=clientY??r.top+r.height/2;let q=point({clientX:cx,clientY:cy});zoom=Math.max(.75,Math.min(4,n));layout();pan.x+=cx-r.left-(off.x+q.x*fit);pan.y+=cy-r.top-(off.y+q.y*fit);clampPan()}
 function coordinates(x,y){let r=layout(),p=px(x,y);return {x:r.left+off.x+p.x*fit,y:r.top+off.y+p.y*fit}}
 function tileAt(q){let dx=(q.x-520)/TX,dy=(q.y-76)/TY;let x=Math.round((dx+dy)/2),y=Math.round((dy-dx)/2);return x>=0&&x<C.W&&y>=0&&y<C.H?{x,y}:null}
 function draw(s,tool,selection,now){
  const r=layout();if(!r.width||!r.height)return;dpr=Math.min(2,window.devicePixelRatio||1);let w=Math.max(1,Math.round(r.width*dpr)),h=Math.max(1,Math.round(r.height*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}

  if(last&&s.speed)visualTime+=Math.min(.1,(now-last)/1000)*Math.min(2,s.speed);last=now;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle="#9fbaa0";ctx.fillRect(0,0,cw,ch);grid=new Map(s.buildings.map(b=>[b.x+","+b.y,b]));residents=new Map();for(let a of s.pandas){if(!residents.has(a.home))residents.set(a.home,[]);residents.get(a.home).push(a)}seasonIndex=Math.floor((C.day(s)-1)/8)%4;const hour=C.minute(s)/60;light=hour<6?.42:hour>=20?.45:hour>=18?(hour-18)*.16:0;ctx.save();ctx.scale(cw/LW,ch/LH);background(s);ctx.restore();ctx.translate(off.x,off.y);ctx.scale(fit,fit);ell(560,552,420,65,"#164d3a26");
  hits=[];animals=[];labelQueue=[];
  for(let d=0;d<C.W+C.H-1;d++)for(let x=0;x<C.W;x++){let y=d-x;if(y>=0&&y<C.H)drawTile(s,x,y)}
  for(let d=0;d<C.W+C.H-1;d++)for(let x=0;x<C.W;x++){let y=d-x;if(y<0||y>=C.H)continue;let b=grid.get(x+","+y),p=px(x,y);
   if(b)drawFacility(b,s);else{let r=hash(x,y);if((r%13===0||x===C.W-1&&y%3===0)&&!(cursor&&cursor.x===x&&cursor.y===y))tree(p.x,p.y-2,.65+(r%3)*.10,r%2);else if(r%11===0)rock(p.x,p.y,.48)}
   if(b&&b.type!=="path"){
    let occupants=residents.get(b.id)||[];
    occupants.forEach((a,i)=>{let act=C.pandaActivity(s,a).activity,q=visualTime*.64+a.id*2.35,still=["sleep","rest","recover"].includes(act),dx=(still?0:Math.sin(q)*12)+(i===0?-7:7),dy=(still?0:Math.cos(q*.8)*5)+3,xx=p.x+dx,yy=p.y+dy+8;
     panda(xx,yy,a.age<=3?.70:.90,still?0:q,a.mood,a.stage,act);animals.push({x:xx,y:yy-13,id:a.id});
     if(a.health<65){ell(xx,yy-28,5,5,"#d67866");ctx.fillStyle="#fff";ctx.font="bold 8px sans-serif";ctx.textAlign="center";ctx.fillText("+",xx,yy-25)}
     if(selection.panda===a.id){ell(xx,yy+4,15,5,"#fff0ba80","#f8b86a");ctx.font="bold 10px sans-serif";ctx.fillStyle="#284b38";ctx.textAlign="center";ctx.fillText(a.name,xx,yy-35)}
    });
    if(["habitat","forest","quarantine","enrichment"].includes(b.type))fence(p.x,p.y,b.type==="forest"?"#715c44":"#9d8159",false);
   }
  }
  syncWorkers(s);peopleHits=[];
  for(const a of liveActors.values()){let l=a.route.length;if(!l)continue;
   let t=Math.min(1,Math.max(0,(visualTime-a.start)/Math.max(.3,l*.20))),n=t*(l-1),i=Math.min(l-1,Math.floor(n)),p0=a.route[i],p1=a.route[Math.min(l-1,i+1)],p=px(p0[0]+(p1[0]-p0[0])*(n-i),p0[1]+(p1[1]-p0[1])*(n-i));
   let ox=(a.seed%5-2)*3,oy=a.seed%3*3,xx=p.x+ox,yy=p.y+oy;worker(xx,yy,a.role,t<1?visualTime+a.seed:0);
   peopleHits.push({x:xx,y:yy-10,id:a.ref,kind:a.id[0]==="s"?"staff":"guest"});
   if(t>=1&&a.id[0]==="s"){let symbols={feed:"♣",care:"♥",treat:"+",reha:"◇",serve:"€",guide:"i",clean:"✧",maintain:"⚙",break:"·",check:"✓"};ell(xx,yy-27,5.5,5.5,"#f8fff0e8");ctx.font="bold 8px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle="#316b52";ctx.fillText(symbols[a.task]||"·",xx,yy-27)}
  }

  if(s.biz?.queue){let entrance=px(0,5);for(let i=0;i<Math.min(8,s.biz.queue);i++)worker(entrance.x-5-i*5,entrance.y+8+i*2,"guest",0)}
  if(showLabels){const selected=selection.building,hovered=cursor&&grid.get(cursor.x+","+cursor.y)?.id;ctx.font="600 10px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";let used=[];
  labelQueue.sort((a,b)=>(b.id===selected||b.id===hovered?1:0)-(a.id===selected||a.id===hovered?1:0)||b.y-a.y);
  for(let l of labelQueue){let w=ctx.measureText(l.label).width+12,box={x:l.x-w/2,y:l.y-7,w,h:14};if(used.some(r=>box.x<r.x+r.w+2&&r.x<box.x+box.w+2&&box.y<r.y+r.h+2&&r.y<box.y+box.h+2))continue;used.push(box);rounded(box.x,box.y,w,14,5,l.id===selected?"#1c775b":"#1c4b3ce8");ctx.fillStyle="#f2fff5";ctx.fillText(l.label,l.x,l.y+.3)}
  }
  if(selection.building){let b=C.get(s,selection.building);if(b){let p=px(b.x,b.y);diamond(p.x,p.y,TX-3,TY-3,null,"#f9d58b");ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.stroke()}}
  if(selection.placement){const q=selection.placement,p=px(q.x,q.y);diamond(p.x,p.y,TX-3,TY-3,"#f8eab955","#fff1a8");ctx.lineWidth=2;ctx.stroke();}
  if(cursor){let p=px(cursor.x,cursor.y),good=tool&&tool!=="demolish"?!C.buildReason(s,tool,cursor.x,cursor.y):true;diamond(p.x,p.y,TX-2,TY-2,good?"#f5e8a641":"#d7816d66",good?"#f8edb0":"#b9584b")}
  if(light>0){ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);rect(0,0,cw,ch,light>.3?"#193d6630":"#f7ab5a23");ctx.restore()}
  if(seasonIndex===3&&s.weather==="rain"){for(let i=0;i<55;i++){let x=(i*73+12+Math.sin(visualTime+i)*12)%LW,y=(i*39+visualTime*28)%LH;ell(x,y,1.8,1.8,"#ffffffc0")}}
  if(s.weather==="rain"&&seasonIndex!==3){ctx.strokeStyle="#e0f3f06b";ctx.lineWidth=1;for(let i=0;i<65;i++){let x=(i*73+12)%LW,y=(i*39+visualTime*120)%LH;line(x,y,x-5,y+13,"#def2e99b",1)}}
 }
 // A touch only becomes a tap on release; drags and pinches never buy or remove.
 const pointers=new Map();let gesture=null,suppressTap=false;
 function midpoint(){let [a,b]=[...pointers.values()];return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}}
 function startPinch(){let m=midpoint();gesture={...m,zoom};suppressTap=true;}
 canvas.addEventListener("pointerdown",e=>{
  if(e.pointerType!=="mouse"){
   e.preventDefault();canvas.setPointerCapture?.(e.pointerId);
   if(!pointers.size)suppressTap=false;
   pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY});
   if(pointers.size>=2)startPinch();return;
  }
  if(e.button===1||e.button===2){drag={x:e.clientX-pan.x,y:e.clientY-pan.y};canvas.setPointerCapture?.(e.pointerId);e.preventDefault();return}
  if(e.button!==0)return;let q=point(e),tile=tileAt(q);actions.click(tile,q,animals,hits,false,false,peopleHits);
 });
 canvas.addEventListener("pointermove",e=>{
  if(e.pointerType!=="mouse"){
   let p=pointers.get(e.pointerId);if(!p)return;let dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
   if(pointers.size>=2){let m=midpoint();if(!gesture)startPinch();else{pan.x+=m.x-gesture.x;pan.y+=m.y-gesture.y;zoomAt(zoom*m.d/gesture.d,m.x,m.y);gesture=m}return}
   if(suppressTap||Math.hypot(p.x-p.startX,p.y-p.startY)>8){suppressTap=true;pan.x+=dx;pan.y+=dy;clampPan();cursor=null;}
   return;
  }
  if(drag){pan.x=e.clientX-drag.x;pan.y=e.clientY-drag.y;clampPan();return}cursor=tileAt(point(e));actions.hover(cursor);
 });
 function end(e,cancel=false){
  if(e.pointerType==="mouse"){drag=null;return}
  if(!pointers.has(e.pointerId))return;let p=pointers.get(e.pointerId),tap=!cancel&&!suppressTap&&pointers.size===1&&Math.hypot(e.clientX-p.startX,e.clientY-p.startY)<=8;
  pointers.delete(e.pointerId);gesture=null;
  if(pointers.size>=2)startPinch();
  if(tap){let q=point(e),tile=tileAt(q);cursor=tile;actions.hover(tile);actions.click(tile,q,animals,hits,true,false,peopleHits)}
 }
 canvas.addEventListener("pointerup",e=>end(e));canvas.addEventListener("pointercancel",e=>end(e,true));canvas.addEventListener("lostpointercapture",e=>end(e,true));
 canvas.addEventListener("pointerleave",()=>{if(!pointers.size&&!drag){cursor=null;actions.hover(null)}});
 canvas.addEventListener("contextmenu",e=>e.preventDefault());
 canvas.addEventListener("wheel",e=>{e.preventDefault();zoomAt(zoom*Math.exp(-e.deltaY*.0015),e.clientX,e.clientY)},{passive:false});
 return {draw,zoom:n=>zoomAt(zoom+n),reset:()=>{zoom=1;pan={x:0,y:0}},focus:()=>{zoom=1.65;pan={x:0,y:0}},coordinates,labels:()=>{showLabels=!showLabels;return showLabels}};

}
window.PandaWorld={make};
})();
