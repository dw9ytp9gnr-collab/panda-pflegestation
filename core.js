(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.PandaCore=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const W=13,H=11,MAX_PANDAS=30;
const TYPES={
 path:{name:"Naturweg",icon:"⋅",category:"Infrastruktur",cost:85,upkeep:2,desc:"Verbindet Gebäude mit dem Eingang."},
 habitat:{name:"Bambusgehege",icon:"🐼",category:"Panda-Wohl",cost:3200,upkeep:100,cap:2,desc:"Naturnahes Zuhause für zwei Pandas.",color:"#7d9e64"},
 forest:{name:"Waldgehege",icon:"🌳",category:"Panda-Wohl",cost:5800,upkeep:180,cap:3,unlock:18,desc:"Große, ruhige Reha-Fläche. Hilft beim Verwildern.",color:"#56855c"},
 nursery:{name:"Jungtierhaus",icon:"🍼",category:"Panda-Wohl",cost:5000,upkeep:135,cap:2,unlock:10,desc:"Zwei geschützte Plätze für junge Pandas.",color:"#e5b16b"},
 clinic:{name:"Tierklinik",icon:"✚",category:"Pflege",cost:4800,upkeep:170,desc:"Tierärzte behandeln hier kranke Pandas.",color:"#f2e7d4"},
 quarantine:{name:"Quarantänehaus",icon:"◈",category:"Pflege",cost:2800,upkeep:90,qcap:2,desc:"Zwei sichere Aufnahmeplätze für Notfälle.",color:"#d5b686"},
 bamboo:{name:"Bambusgarten",icon:"🎋",category:"Versorgung",cost:2200,upkeep:75,food:75,desc:"Erzeugt bis zu 75 kg Bambus pro Spieltag.",color:"#92bb61"},
 store:{name:"Futterlager",icon:"▣",category:"Versorgung",cost:1800,upkeep:45,storage:150,desc:"150 kg zusätzliche Lagerkapazität.",color:"#bc9877"},
 enrichment:{name:"Klettergarten",icon:"◇",category:"Panda-Wohl",cost:2300,upkeep:60,desc:"Klettergerüste und Beschäftigung für weniger Stress.",color:"#9fbd74"},
 pond:{name:"Wasser & Schatten",icon:"≈",category:"Panda-Wohl",cost:1900,upkeep:55,desc:"Abkühlung und Ruhe bei Hitze.",color:"#76c0b9"},
 visitor:{name:"Info-Pavillon",icon:"✿",category:"Entwicklung",cost:3600,upkeep:105,unlock:10,desc:"Naturschutzbildung und zusätzliche Spenden.",color:"#dca46c"},
 research:{name:"Forschungsstation",icon:"⚗",category:"Entwicklung",cost:6200,upkeep:160,unlock:22,desc:"Mehr Wissen erhöht die Reha-Fortschritte.",color:"#829eaa"},
 release:{name:"Auswilderungszentrum",icon:"➚",category:"Entwicklung",cost:5300,upkeep:145,unlock:16,desc:"Ermöglicht die betreute Rückkehr in die Wildnis.",color:"#75916e"},
 greenhouse:{name:"Bambus-Gewächshaus",icon:"🌱",category:"Versorgung",cost:4200,upkeep:125,food:105,unlock:12,desc:"105 kg Bambus täglich, unabhängig von Wetter und Jahreszeit.",color:"#67bba8"},
 solar:{name:"Solaranlage",icon:"☀",category:"Infrastruktur",cost:3400,upkeep:30,unlock:10,desc:"Reduziert tägliche Energiekosten um bis zu 135 € (wetterabhängig).",color:"#527b91"},
 meadow:{name:"Blumenwiese",icon:"🌼",category:"Natur",cost:950,upkeep:20,desc:"Fördert Artenvielfalt und Wohlbefinden in nahen Gehegen.",color:"#a1c77c"},
 hideout:{name:"Ruhe-Insel",icon:"🍃",category:"Natur",cost:1700,upkeep:35,desc:"Rückzug im Umkreis von 3 Feldern, besonders wertvoll für scheue Pandas.",color:"#739872"},
 therapy:{name:"Therapieparcours",icon:"✣",category:"Pflege",cost:3900,upkeep:115,unlock:15,desc:"Unterstützt die Wildnisreife gesunder Pandas in nahen Gehegen.",color:"#cfb17d"},
 lookout:{name:"Natur-Aussichtspunkt",icon:"⌖",category:"Entwicklung",cost:2800,upkeep:65,unlock:12,desc:"Besucher beobachten aus sicherer Entfernung. Erhöht Besucherzahl und Spenden.",color:"#77a8a0"},
 cafe:{name:"Bambus-Café",icon:"☕",category:"Entwicklung",cost:3200,upkeep:110,unlock:14,desc:"Versorgt Tagesgäste und finanziert Tierpflege durch Einnahmen.",color:"#dfb379"},
 volunteers:{name:"Freiwilligenhaus",icon:"♡",category:"Pflege",cost:4500,upkeep:140,unlock:18,desc:"Freiwillige erweitern die tägliche Pflegerkapazität um 2 Pandas.",color:"#c1a8cd"},
 gate:{name:"Besucherempfang",icon:"🎫",category:"Besucher",cost:2400,upkeep:80,unlock:8,desc:"Zwei zusätzliche Eintritte pro Zeittakt und 20 weitere Gäste gleichzeitig.",color:"#75b4ae"},
 toilet:{name:"Sanitärstation",icon:"WC",category:"Besucher",cost:1400,upkeep:45,desc:"Hält das Reservat sauberer und erhöht Gästezufriedenheit.",color:"#96bcd0"},
 shop:{name:"Panda-Laden",icon:"▣",category:"Besucher",cost:2900,upkeep:90,unlock:12,desc:"Verkauft Andenken; Warenkosten werden pro Verkauf berechnet.",color:"#d5b68b"},
 parking:{name:"Mobilitätsplatz",icon:"P",category:"Besucher",cost:1800,upkeep:45,unlock:8,desc:"Erhöht Nachfrage und Besucherkapazität.",color:"#b9c9b9"},
 staffroom:{name:"Personalhaus",icon:"☕",category:"Infrastruktur",cost:2600,upkeep:75,desc:"Bessere Erholung und Motivation des gesamten Teams.",color:"#b6a7ce"},
 workshop:{name:"Betriebshof",icon:"⚙",category:"Infrastruktur",cost:2200,upkeep:60,desc:"Werkstatt für Techniker; verbessert den Anlagenzustand.",color:"#b1a28e"},
 office:{name:"Stationshaus",icon:"⌂",category:"Infrastruktur",cost:0,upkeep:65,desc:"Geschützter Ausgangspunkt. Nicht abreißbar.",color:"#ba8058"}
};
const ROLES={care:{name:"Tierpfleger",icon:"♥",hire:500,wage:170,desc:"Versorgt jeweils bis zu 3 Pandas.",max:12},vet:{name:"Tierarzt",icon:"✚",hire:900,wage:300,desc:"Behandelt jeweils bis zu 3 Patienten in Kliniken.",max:6},ranger:{name:"Ranger",icon:"♧",hire:650,wage:210,desc:"Rehabilitation für je 4 Pandas.",max:8},
 service:{name:"Servicekraft",icon:"🎫",hire:420,wage:115,max:12,desc:"Betreut Einlass, Café und Laden; Dienstzeit zählt."},
 guide:{name:"Naturguide",icon:"⌖",hire:500,wage:135,max:10,desc:"Informiert Gäste und verbessert ihre Bewertung."},
 cleaner:{name:"Reinigungskraft",icon:"✦",hire:360,wage:95,max:10,desc:"Hält Wege und Besuchereinrichtungen sauber."},
 tech:{name:"Techniker",icon:"⚙",hire:600,wage:155,max:8,desc:"Verhindert Verschleiß und repariert Anlagen."}};
const NAMES=["Susi","Bao Bao","Momo","Fiepsi","Bambus","Pandi","Xiao","Nala","Ling","Tao","Yuki","Pippa","Luna","Flocke","Ming","Koko","Mila","Bobo","Tilda","Yu","Lotti","Mochi","Nori","Kiki","Taro","Suki","Mimi","Pico","Pünktchen","Momo II"];
const WEATHER={sun:{name:"Sonnig",icon:"☀",food:1,stress:0},rain:{name:"Bambusregen",icon:"☂",food:1.28,stress:0.1},heat:{name:"Hitzetag",icon:"☀",food:.77,stress:1},cloud:{name:"Bewölkt",icon:"☁",food:1.05,stress:0}};
const SEASONS=[
 {name:"Frühling",icon:"✿",food:1.15,visitors:1.1,color:"#75bd8c"},
 {name:"Sommer",icon:"☀",food:1.05,visitors:1.25,color:"#d7bb68"},
 {name:"Herbst",icon:"🍂",food:.90,visitors:.9,color:"#dca46b"},
 {name:"Winter",icon:"❄",food:.72,visitors:.65,color:"#b6dadd"}
];
const PROJECTS=[
 {id:"harvest",name:"Bambus-Expertise",cost:12,cash:1200,desc:"+20 % Ertrag aller Bambusgärten und Gewächshäuser."},
 {id:"medicine",name:"Sanfte Medizin",cost:20,cash:1800,desc:"+25 % Heilung bei automatischer und persönlicher Behandlung."},
 {id:"wildlife",name:"Wilde Zukunft",cost:28,cash:2200,desc:"+25 % Fortschritt bei der Rehabilitation."},
 {id:"education",name:"Grünes Wissen",cost:18,cash:1500,desc:"+20 % Einnahmen aus nachhaltigem Besucherverkehr."}
];
const MISSIONS=[
 {name:"Neues Zuhause",text:"Rette 1 weiteren Panda",reward:1400,target:1,measure:s=>s.rescued},
 {name:"Zurück in die Wildnis",text:"Wildere 1 weiteren Panda aus",reward:2300,target:1,measure:s=>s.released},
 {name:"Grüne Nachbarschaft",text:"Baue 2 neue Blumenwiesen oder Ruhe-Inseln",reward:1300,target:2,measure:s=>count(s,"meadow")+count(s,"hideout")},
 {name:"Forschung mit Herz",text:"Schließe ein neues Forschungsprojekt ab",reward:1800,target:1,measure:s=>s.eco.done.length}
];
const TRAITS=[{name:"Neugierig",desc:"Liebt den Therapieparcours.",play:12},{name:"Schüchtern",desc:"Blüht in ruhiger Umgebung auf.",play:8},{name:"Verspielt",desc:"Freut sich besonders über Beschäftigung.",play:14},{name:"Genießer",desc:"Freut sich über eine frische Bambusportion.",play:9}];
const GOALS=[
 {name:"Ein sicheres Zuhause",desc:"Baue ein zweites Gehege.",reward:1800,check:s=>count(s,"habitat")+count(s,"forest")+count(s,"nursery")>=2},
 {name:"Erste Hilfe",desc:"Baue eine Klinik und stelle einen Tierarzt ein.",reward:2400,check:s=>count(s,"clinic")>0&&s.staff.vet>0},
 {name:"Bambus im Überfluss",desc:"Betreibe 3 Bambusgärten.",reward:2000,check:s=>count(s,"bamboo")>=3},
 {name:"Rettungsmission",desc:"Nimm 3 neue Pandas auf.",reward:3200,check:s=>s.rescued>=3},
 {name:"Ein Stück Wildnis",desc:"Wildere einen Panda erfolgreich aus.",reward:4500,check:s=>s.released>=1},
 {name:"Panda-Schutzgebiet",desc:"Erreiche 50 Ruf und 4 Auswilderungen.",reward:8000,check:s=>s.rep>=50&&s.released>=4},
 {name:"Blühendes Tal",desc:"Baue zwei Blumenwiesen und eine Ruhe-Insel.",reward:1500,check:s=>count(s,"meadow")>=2&&count(s,"hideout")>=1},
 {name:"Grüne Energie",desc:"Betreibe Solar und ein Bambus-Gewächshaus.",reward:2100,check:s=>count(s,"solar")&&count(s,"greenhouse")},
 {name:"Wissen für die Zukunft",desc:"Schließe zwei Forschungsprojekte ab.",reward:3200,check:s=>s.eco&&s.eco.done.length>=2},
 {name:"Natur-Akademie",desc:"Betreibe Info-Pavillon, Café und Aussichtspunkt.",reward:2500,check:s=>count(s,"visitor")&&count(s,"cafe")&&count(s,"lookout")},
 {name:"Willkommen im Tal",desc:"Empfange insgesamt 100 Gäste (letzte 30 Tage).",reward:1800,check:s=>s.biz&&s.biz.stats.admitted+s.biz.history.reduce((a,d)=>a+d.stats.admitted,0)>=100},
 {name:"Service mit Herz",desc:"Stelle Service, Guide, Reinigung und Technik ein.",reward:2200,check:s=>["service","guide","cleaner","tech"].every(r=>s.staff[r]>0)},
 {name:"Ein beliebtes Reservat",desc:"Schließe einen Tag mit mindestens 35 Gästen und 85% Bewertung ab.",reward:2800,check:s=>s.biz?.history.some(d=>d.stats.admitted>=35&&d.rating>=85)},
 {name:"Wirtschaftlich nachhaltig",desc:"Erreiche an drei Tagen einen positiven Saldo ohne Finanzierung.",reward:3500,check:s=>s.biz?.history.filter(d=>{let f=d.flow;return PAY_IN.reduce((a,k)=>a+(k==="credit"?0:f[k]),0)>PAY_OUT.reduce((a,k)=>a+(k==="repayment"?0:f[k]),0)}).length>=3}
];
const clamp=(v,l=0,h=100)=>Math.max(l,Math.min(h,v)),round=n=>Math.round(n*100)/100;
const key=(x,y)=>x+","+y,inside=(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<W&&y<H;
const at=(s,x,y)=>s.buildings.find(b=>b.x===x&&b.y===y);
const get=(s,id)=>s.buildings.find(b=>b.id===id);
const count=(s,t)=>s.buildings.filter(b=>b.type===t).length;
const day=s=>Math.floor(s.time/144)+1,minute=s=>(s.time%144)*10;
const money=n=>Math.round(n).toLocaleString("de-DE")+" €";
function rand(s){s.rng=(Math.imul(s.rng,1664525)+1013904223)>>>0;return s.rng/4294967296}
const season=s=>SEASONS[Math.floor((day(s)-1)/8)%4];
const trait=p=>TRAITS[p.id%TRAITS.length];
const near=(s,b,type)=>b&&s.buildings.some(o=>o.type===type&&Math.abs(o.x-b.x)+Math.abs(o.y-b.y)<=3);
function ecoDefault(s){return {points:0,done:[],mission:null,offered:Math.floor((day(s)-1)/4),completed:0}}
function migrate(s){if(!s.eco)s.eco=ecoDefault(s);migrateBusiness(s);return migrateLife(s)}
const hasProject=(s,id)=>!!s.eco?.done.includes(id);
function currentMission(s){return MISSIONS[Math.floor((day(s)-1)/4)%MISSIONS.length]}
function missionStatus(s){const o=s.eco?.mission;if(!o)return null;const m=MISSIONS[o.index];return {...m,progress:clamp(m.measure(s)-o.baseline,0,m.target),until:o.until}}
function takeMission(s){migrate(s);let e=s.eco,period=Math.floor((day(s)-1)/4);if(e.mission||e.offered===period&&e.completed>0&&e.lastPeriod===period)return{ok:false,reason:"Für diesen Zeitraum ist bereits ein Auftrag aktiv oder erfüllt."};let index=period%MISSIONS.length,m=MISSIONS[index];e.offered=period;e.mission={index,baseline:m.measure(s),until:(period+1)*4};note(s,"Förderauftrag angenommen",m.name);return{ok:true}}
function claimMission(s){let m=missionStatus(s);if(!m||m.progress<m.target||day(s)>m.until)return{ok:false,reason:"Auftrag noch nicht erfüllt oder abgelaufen."};gain(s,m.reward,"funding");s.rep=clamp(s.rep+2);s.eco.completed++;s.eco.lastPeriod=s.eco.offered;s.eco.mission=null;note(s,"Förderauftrag erfüllt",m.name+" · "+money(m.reward),"good");checkGoals(s);return{ok:true}}
function projectReason(s,id){let p=PROJECTS.find(x=>x.id===id);if(!p)return"Unbekanntes Projekt.";if(hasProject(s,id))return"Abgeschlossen.";if(!count(s,"research"))return"Baue eine Forschungsstation.";if((s.eco?.points||0)<p.cost)return"Nicht genügend Forschungspunkte.";if(s.cash<p.cash)return"Nicht genügend Budget.";return""}
function completeProject(s,id){migrate(s);let reason=projectReason(s,id);if(reason)return{ok:false,reason};let p=PROJECTS.find(x=>x.id===id);s.eco.points=round(s.eco.points-p.cost);pay(s,p.cash);s.eco.done.push(id);note(s,"Forschung abgeschlossen",p.name,"good");checkGoals(s);return{ok:true}}
const PAY_IN=["subsidy","tickets","cafe","shop","donation","funding","refund","credit","otherIn"];
const PAY_OUT=["wages","buildings","construction","hiring","supplies","merchandise","training","marketing","repair","interest","repayment","otherOut"];
const STAFF_NAMES=["Lea","Mika","Hannah","Noah","Samira","Emil","Lina","Jonas","Aylin","Finn","Mara","Luca","Nele","Alex","Kim","Toni","Rosa","Theo","Nora","Robin","Mina","Jule","Anna","Max","Jana","Eli","Sofia","Ben","Leni","Hugo","Maja","Timo"];
const SHIFTS={flex:{name:"Flex",label:"12 Std. · rollenspezifisch"},early:{name:"Früh",label:"06–14 Uhr"},late:{name:"Spät",label:"14–22 Uhr"}};
const MAX_VISITORS=300;
const statZero=()=>({arrived:0,admitted:0,lost:0,departed:0,ratingSum:0,cafeSales:0,shopSales:0});
function flowZero(){return Object.fromEntries([...PAY_IN,...PAY_OUT].map(k=>[k,0]))}
function businessDefault(s){
 let f=flowZero();f.otherIn=s.earned;f.otherOut=s.spent;
 const b={schema:1,ticket:8,cafePrice:5,shopPrice:8,open:true,marketingUntil:0,clean:88,condition:95,rating:78,loan:0,nextWorker:1,people:[],queue:0,batches:[],arrivalRemainder:0,stats:statZero(),flow:f,history:[],autoFood:false,autoMeds:false};
 for(let role of Object.keys(ROLES))for(let i=0;i<(s.staff[role]||0);i++)addPerson(b,role);
 return b
}
function addPerson(b,role){let id=b.nextWorker++;b.people.push({id,name:STAFF_NAMES[(id-1)%STAFF_NAMES.length]+" "+String.fromCharCode(65+Math.floor((id-1)/STAFF_NAMES.length)%26)+".",role,shift:"flex",skill:60,morale:80})}
function migrateBusiness(s){for(let role of Object.keys(ROLES))if(s.staff[role]===undefined)s.staff[role]=0;if(!s.biz)s.biz=businessDefault(s);return s}
const active=(p,h)=>p.shift==="early"?h>=6&&h<14:p.shift==="late"?h>=14&&h<22:
 ["care","vet","ranger"].includes(p.role)?(h+24-(p.id%2?6:14))%24<12:h>=7&&h<19;
const efficiency=p=>(1+(p.skill-60)/200)*(p.morale>=60?1:p.morale>=35?.9:.75);
function workforce(s,role,onDuty=false){
 let list=s.biz?.people;if(!list)return s.staff[role]||0;
 let h=minute(s)/60;return list.filter(p=>p.role===role&&(!onDuty||active(p,h)&&(s.time+p.id*7)%24>=2)).reduce((a,p)=>a+efficiency(p),0);
}
function wage(s){return s.biz?s.biz.people.reduce((a,p)=>a+Math.round(ROLES[p.role].wage*(1+(p.skill-60)/200)),0):Object.keys(ROLES).reduce((a,r)=>a+(s.staff[r]||0)*ROLES[r].wage,0)}
function currentVisitors(s){return s.biz?s.biz.batches.reduce((a,b)=>a+b.n,0):0}
function guestMetrics(s){
 let b=s.biz||businessDefault(s),attractions=count(s,"visitor")*24+count(s,"lookout")*17;
 let cap=Math.min(MAX_VISITORS,attractions?Math.max(1,Math.floor((12+attractions+count(s,"gate")*20+count(s,"parking")*15)*(b.condition<45?.75:1))):0);
 let factor=(1+s.rep/65)*season(s).visitors*(s.weather==="rain"?.55:s.weather==="heat"?.8:1)*(day(s)%7===6||day(s)%7===0?1.25:1);
 let priceFactor=clamp(1.45-b.ticket*.052,.36,1.45);
 let demand=b.open?Math.min(800,Math.round((attractions+count(s,"parking")*12)*(factor)*(b.rating/100+.35)*priceFactor*(b.marketingUntil>=day(s)?1.35:1))):0;
 if(!attractions)demand=0;
 let admissions=Math.min(demand,cap*4,Math.round((1+count(s,"gate")*2+workforce(s,"service")*3)*60));
 let cafe=Math.min(admissions*.6,count(s,"cafe")*36,workforce(s,"service")*30+count(s,"cafe")*8);
 let shop=Math.min(admissions*.34,count(s,"shop")*30,workforce(s,"service")*24+count(s,"shop")*6);
 let education=hasProject(s,"education")?1.2:1,visitorIncome=Math.round(admissions*b.ticket+(cafe*b.cafePrice+shop*b.shopPrice)*education+admissions*.7);
 return {visitors:demand,visitorIncome,capacity:cap,projectedAdmitted:admissions,activeVisitors:currentVisitors(s),waiting:b.queue,
  cafeForecast:cafe,shopForecast:shop,projectedGoods:Math.round(cafe*1.6+shop*2.7),gateRate:Math.max(1,Math.floor(1+count(s,"gate")*2+(s.life?staffPlans(s).filter(p=>p.activity==="serve"&&["gate","visitor","office"].includes(get(s,p.target)?.type)).reduce((n,p)=>n+efficiency(b.people.find(x=>x.id===p.id)),0):workforce(s,"service",true))*3)),
  expectedRating:Math.round(b.rating),onDuty:b.people.filter(p=>active(p,minute(s)/60)).length}
}
function setBusiness(s,key,value){
 migrateBusiness(s);let b=s.biz,limits={ticket:[0,18],cafePrice:[2,12],shopPrice:[4,20]};
 if(Object.prototype.hasOwnProperty.call(limits,key)){let [min,max]=limits[key];if(!Number.isInteger(value)||value<min||value>max)return{ok:false,reason:"Preis außerhalb des Bereichs."};b[key]=value}
 else if(["open","autoFood","autoMeds"].includes(key)&&typeof value==="boolean")b[key]=value;
 else return{ok:false,reason:"Unbekannte Betriebseinstellung."};
 if(key==="open")note(s,value?"Besucherbetrieb geöffnet":"Besucherbetrieb geschlossen",value?"Gäste können zwischen 08 und 18 Uhr eintreten.":"Keine neuen Besucher; Gäste verlassen das Gelände regulär.");
 return{ok:true}
}
function setShift(s,id,shift){let p=s.biz?.people.find(p=>p.id===id);if(!p||!Object.prototype.hasOwnProperty.call(SHIFTS,shift))return{ok:false,reason:"Ungültiger Dienstplan."};p.shift=shift;return{ok:true}}
function trainStaff(s,id){let p=s.biz?.people.find(p=>p.id===id);if(!p||p.skill>=100||s.cash<450)return{ok:false,reason:"450 € und noch Lernpotenzial nötig."};pay(s,450,"training");p.skill=Math.min(100,p.skill+10);p.morale=clamp(p.morale+8);note(s,"Fortbildung abgeschlossen",p.name+" · Kompetenz "+p.skill,"good");return{ok:true}}
function dismissStaff(s,id){let p=s.biz?.people.find(p=>p.id===id);if(!p)return{ok:false,reason:"Person nicht gefunden."};s.biz.people=s.biz.people.filter(x=>x.id!==id);s.staff[p.role]--;note(s,"Team verkleinert",p.name+" hat die Station verlassen.");return{ok:true}}
function marketing(s){let b=s.biz;if(b.marketingUntil>=day(s)||s.cash<900)return{ok:false,reason:"900 € oder laufende Kampagne beachten."};pay(s,900,"marketing");b.marketingUntil=day(s)+2;note(s,"Naturschutz-Kampagne","Drei Tage lang 35 % mehr Besuchernachfrage.","good");return{ok:true}}
function repair(s){let b=s.biz;if(s.cash<350||b.condition>=99)return{ok:false,reason:"350 € und Reparaturbedarf nötig."};pay(s,350,"repair");b.condition=clamp(b.condition+18);note(s,"Instandhaltung","Anlagenzustand verbessert.");return{ok:true}}
function borrow(s,amount){let b=s.biz;if(![5000,10000].includes(amount)||b.loan+amount>20000)return{ok:false,reason:"Kreditlimit 20.000 €."};b.loan=round(b.loan+amount);gain(s,amount,"credit");note(s,"Investitionskredit",money(amount)+" ausgezahlt; 0,3 % Spielzins pro Tag.");return{ok:true}}
function repay(s,amount){let b=s.biz,n=Math.min(b.loan,amount);if(![500,2000,5000].includes(amount)||n<=0||s.cash<n)return{ok:false,reason:"Keine offene Schuld oder zu wenig Budget."};pay(s,n,"repayment");b.loan=round(b.loan-n);note(s,"Kredit getilgt",money(n));return{ok:true}}
const GROUPS={
 family:{name:"Familie",icon:"◆",max:4,duration:20,cafe:.82,shop:.46,guide:.35,plan:["arrival","lookout","cafe","toilet","shop","exit"]},
 school:{name:"Schulklasse",icon:"●",max:12,duration:22,cafe:.45,shop:.23,guide:.94,plan:["arrival","info","lookout","toilet","cafe","exit"]},
 tourist:{name:"Touristen",icon:"▲",max:3,duration:19,cafe:.67,shop:.82,guide:.65,plan:["arrival","info","lookout","cafe","shop","exit"]},
 solo:{name:"Einzelgast",icon:"◇",max:1,duration:15,cafe:.56,shop:.37,guide:.2,plan:["arrival","lookout","cafe","shop","exit"]}
};
const ACTIVITIES={arrival:"Ankommen",info:"Panda-Wissen",lookout:"Pandas beobachten",cafe:"Café-Pause",shop:"Andenken",toilet:"Sanitärpause",exit:"Aufbruch",sleep:"Schlafen",eat:"Bambus fressen",play:"Spielen",rest:"Ruhen",explore:"Erkunden",recover:"Genesung",reha:"Wildnistraining",feed:"Füttern",care:"Gehege pflegen",treat:"Patient betreuen",check:"Kontrollgang",guide:"Führung",serve:"Gästeservice",clean:"Reinigen",maintain:"Warten",break:"Pause",off:"Freizeit"};
const GUEST_TYPES={arrival:["gate","office"],info:["visitor","lookout"],lookout:["lookout","visitor"],cafe:["cafe"],shop:["shop"],toilet:["toilet"],exit:["office"]};
const stable=(id,salt=0)=>((Math.imul(id+17,2654435761)^Math.imul(salt+31,1597334677))>>>0)/4294967296;
function pickBuilding(s,types,seed){for(const type of types){let list=s.buildings.filter(b=>b.type===type);if(list.length)return list[Math.floor(stable(seed,type.length)*list.length)]}return null}
function migrateLife(s){
 if(!s.life){s.life={schema:1,nextGroup:1,visits:{family:0,school:0,tourist:0,solo:0},reviews:[],history:[]};
 // Existing 1.2/1.3 visitors have already paid for their café/shop purchases.
 for(const g of s.biz.batches){g.id=s.life.nextGroup++;g.kind="tourist";g.start=Math.min(s.time,Math.max(0,g.leave-18));g.legacy=true;g.cafeDone=true;g.shopDone=true;g.cafeBought=0;g.shopBought=0;g.guided=0;}
 }
 return s;
}
function guestGroup(s,n,kind){
 let id=s.life.nextGroup++,d=GROUPS[kind],duration=d.duration+Math.floor(stable(id,3)*5)-2;
 return {id,n,kind,start:s.time,leave:s.time+duration,legacy:false,cafeDone:false,shopDone:false,cafeBought:0,shopBought:0,guided:0};
}
function guestActivity(s,g,time=s.time){
 let d=GROUPS[g.kind]||GROUPS.tourist,plan=d.plan.filter(k=>k==="arrival"||k==="exit"||pickBuilding(s,GUEST_TYPES[k],g.id));
 let f=clamp((time-g.start)/Math.max(1,g.leave-g.start),0,.999999),step=Math.min(plan.length-1,Math.floor(f*plan.length)),activity=plan[step],target=pickBuilding(s,GUEST_TYPES[activity],g.id);
 return {activity,target:target?.id||null,step,progress:f*plan.length-step,plan};
}
function pandaActivity(s,p){
 let h=(minute(s)/60+(p.id%4)*.45)%24,activity;
 if(h<5.5||h>=22)activity="sleep";
 else if(p.health<65)activity="recover";
 else if(p.hunger<62||h<8.5||h>=17&&h<19.5)activity="eat";
 else if(h>=12&&h<14.5)activity="rest";
 else if(p.stage==="quarantine")activity="recover";
 else if(h>=14.5&&h<17&&p.health>=70&&near(s,get(s,p.home),"therapy"))activity="reha";
 else activity=trait(p).name==="Genießer"&&h>15?"eat":trait(p).name==="Schüchtern"?"explore":"play";
 return {activity,target:p.home};
}
function staffPlans(s){
 let h=minute(s)/60,slot=Math.floor(s.time/6),roles={},out=[];
 let ordered=[...s.pandas].sort((a,b)=>a.health-b.health||a.id-b.id);
 for(let p of s.biz.people){
  let i=roles[p.role]||0;roles[p.role]=i+1;
  let task="off",target=null,patient=null;
  if(active(p,h)){
   let candidates,types,rotation=slot+i;
   const take=(list,offset=0)=>list.length?list[(rotation+offset)%list.length]:null;
   if(p.role==="care"){candidates=[...s.pandas].sort((a,b)=>a.hunger-b.hunger||a.id-b.id);patient=candidates.length?candidates[(i+Math.floor(slot/2))%candidates.length]:null;task=patient&&(pandaActivity(s,patient).activity==="eat"||patient.hunger<75)?"feed":"care";target=patient?get(s,patient.home):pickBuilding(s,["store","bamboo","office"],p.id)}
   if(p.role==="vet"){candidates=ordered.filter(a=>a.health<90);patient=candidates.length?candidates[i%candidates.length]:null;task=patient&&count(s,"clinic")?"treat":"check";target=patient?get(s,patient.home):pickBuilding(s,["clinic","office"],p.id)}
   if(p.role==="ranger"){candidates=ordered.filter(a=>a.stage==="care"&&a.health>=70);patient=take(candidates);task=patient?"reha":"check";target=patient?get(s,patient.home):pickBuilding(s,["release","forest","office"],p.id)}
   if(p.role==="service"){types=["gate","cafe","shop","visitor"];task="serve"}
   if(p.role==="guide"){types=["visitor","lookout","office"];task="guide"}
   if(p.role==="cleaner"){types=["toilet","cafe","shop","visitor","gate"];task="clean"}
   if(p.role==="tech"){types=["workshop","solar","greenhouse","clinic"];task="maintain"}
   if(types){let options=s.buildings.filter(b=>types.includes(b.type));target=take(options)||pickBuilding(s,["office"],p.id)}
   // Staggered break every 4 hours; effective service capacity and individual task pause.
   if((s.time+p.id*7)%24<2){task="break";patient=null;target=pickBuilding(s,["staffroom","office"],p.id)}
  }
  out.push({id:p.id,role:p.role,name:p.name,activity:task,target:target?.id||null,patient:patient?.id||null});
 }
 return out;
}
function lifeMetrics(s){
 let groups=Object.fromEntries(Object.keys(GROUPS).map(k=>[k,{groups:0,people:0,admitted:s.life?.visits[k]||0}]));
 for(let g of s.biz.batches){let r=groups[g.kind];if(r){r.groups++;r.people+=g.n}}
 return {groups,plans:staffPlans(s),pandas:s.pandas.map(p=>({id:p.id,...pandaActivity(s,p)}))};
}
function guestTick(s,m,plans){
 const b=s.biz,st=b.stats,h=minute(s)/60,isOpen=b.open&&h>=8&&h<18;
 const available=role=>plans.filter(p=>p.role===role&&p.activity!=="off"&&p.activity!=="break").reduce((n,p)=>n+efficiency(b.people.find(x=>x.id===p.id)),0);
 const service=available("service"),guides=available("guide"),atService=types=>plans.filter(p=>p.activity==="serve"&&types.includes(get(s,p.target)?.type)).reduce((n,p)=>n+efficiency(b.people.find(x=>x.id===p.id)),0);
 const gateStaff=atService(["gate","visitor","office"]),cafeStaff=atService(["cafe"]),shopStaff=atService(["shop"]);
 let cafeCap=Math.min(count(s,"cafe")*3,Math.max(0,Math.floor(count(s,"cafe")+cafeStaff*2))),shopCap=Math.min(count(s,"shop")*2,Math.max(0,Math.floor(count(s,"shop")+shopStaff*2)));
 for(let g of b.batches){
  let a=guestActivity(s,g),d=GROUPS[g.kind];
  if(a.activity==="info"||a.activity==="lookout"){if(guides>0&&plans.some(p=>p.activity==="guide"&&p.target===a.target))g.guided=Math.min(30,g.guided+1);}
  // Purchases occur at the destination, not at admission. Wait for capacity until the next stop.
  if(!g.cafeDone&&a.activity==="cafe"&&cafeCap>0){
   let n=Math.min(g.n,cafeCap,Math.floor(g.n*clamp(d.cafe-b.cafePrice*.041,0,.9)+stable(g.id,11)));
   g.cafeDone=true;g.cafeBought=n;cafeCap-=n;if(n){st.cafeSales+=n;gain(s,n*b.cafePrice*(hasProject(s,"education")?1.2:1),"cafe");pay(s,n*1.6,"merchandise")}
  }
  if(!g.shopDone&&a.activity==="shop"&&shopCap>0){
   let n=Math.min(g.n,shopCap,Math.floor(g.n*clamp(d.shop-b.shopPrice*.025,0,.9)+stable(g.id,12)));
   g.shopDone=true;g.shopBought=n;shopCap-=n;if(n){st.shopSales+=n;gain(s,n*b.shopPrice*(hasProject(s,"education")?1.2:1),"shop");pay(s,n*2.7,"merchandise")}
  }
  if(g.leave<=s.time){
   let congestion=currentVisitors(s)/Math.max(1,m.capacity),rating=clamp(35+b.clean*.32+b.condition*.16+Math.min(10,g.guided*d.guide*2.4)+Math.min(7,count(s,"toilet")*3)+(g.cafeBought?7:count(s,"cafe")?2:-4)+(g.shopBought?3:0)-Math.max(0,congestion-.65)*25-Math.max(0,b.ticket-10)*1.8);
   st.departed+=g.n;st.ratingSum=round(st.ratingSum+rating*g.n);
   if(!g.legacy){s.life.reviews.unshift({day:day(s),id:g.id,kind:g.kind,n:g.n,rating:Math.round(rating),cafe:g.cafeBought,shop:g.shopBought,guided:!!g.guided});s.life.reviews=s.life.reviews.slice(0,18)}
  }
 }
 b.batches=b.batches.filter(g=>g.leave>s.time);
 if(isOpen&&m.capacity>0){b.arrivalRemainder+=m.visitors/60;let newcomers=Math.floor(b.arrivalRemainder+1e-8);b.arrivalRemainder=Math.max(0,round(b.arrivalRemainder-newcomers));st.arrived+=newcomers;b.queue+=newcomers;
  let gateRate=Math.max(1,Math.floor(1+count(s,"gate")*2+gateStaff*3)),admitted=Math.max(0,Math.min(b.queue,gateRate,m.capacity-currentVisitors(s)));
  if(admitted){b.queue-=admitted;st.admitted+=admitted;
   let left=admitted;while(left){let r=rand(s),kind=left===1?(r<.55?"solo":"tourist"):r<.36?"family":r<.53&&left>=3&&day(s)%7!==0&&day(s)%7!==6?"school":r<.84?"tourist":"solo",n=Math.min(left,GROUPS[kind].max);b.batches.push(guestGroup(s,n,kind));s.life.visits[kind]+=n;left-=n;}
   gain(s,admitted*b.ticket,"tickets");gain(s,admitted*Math.max(.2,b.rating/100),"donation");
  }
  let lost=Math.max(0,b.queue-30)+(b.queue>6?1:0);lost=Math.min(b.queue,lost);b.queue-=lost;st.lost+=lost;
 }else if(b.queue){st.lost+=b.queue;b.queue=0}
 let guests=currentVisitors(s),cleaners=available("cleaner"),techs=available("tech");
 b.clean=round(clamp(b.clean+.04+cleaners*.7-guests*(count(s,"toilet")?.013:.027)));
 b.condition=round(clamp(b.condition+.015+techs*(count(s,"workshop")?.18:.08)-(s.buildings.length-1)*.0015-guests*.0015));
 if(s.time%6===0&&s.cash>800){if(b.autoFood&&s.food<Math.min(50,m.need*.8))buy(s,"food");if(b.autoMeds&&s.meds<5)buy(s,"meds")}
}
function businessClose(s){
 let b=s.biz,st=b.stats;
 if(st.departed)b.rating=round(clamp(b.rating*.45+st.ratingSum/st.departed*.55-Math.min(15,st.lost/Math.max(1,st.arrived)*35)));
 if(b.loan>0)pay(s,Math.max(.01,round(b.loan*.003)),"interest");
 // Sustainable workload improves morale; chronic understaffing lowers performance.
 for(let p of b.people){let demand=p.role==="care"?s.pandas.length/3:p.role==="vet"?s.pandas.filter(a=>a.health<90).length/3:p.role==="ranger"?s.pandas.length/4:p.role==="service"?st.admitted/40:p.role==="guide"?st.admitted/45:p.role==="cleaner"?st.admitted/35:s.buildings.length/28;
  let workload=demand/Math.max(1,s.staff[p.role]),rest=count(s,"staffroom")?3:0;
  p.morale=round(clamp(p.morale+(workload>1?-Math.min(9,3*(workload-1)):2)+rest+(p.shift==="flex"&&workload>1?-1:0)));
 }
 b.history.unshift({day:day(s)-1,flow:{...b.flow},stats:{...st},rating:b.rating,clean:b.clean,condition:b.condition,loan:b.loan});b.history=b.history.slice(0,30);
 s.life.history.unshift({day:day(s)-1,visits:{...s.life.visits}});s.life.history=s.life.history.slice(0,30);for(const k of Object.keys(GROUPS))s.life.visits[k]=0;
 b.stats=statZero();b.flow=flowZero();b.arrivalRemainder=0;
}
function validBiz(s,num){
 const b=s.biz;if(!b||b.schema!==1||!Number.isInteger(b.nextWorker)||!num(b.nextWorker,1,1e8)||!Array.isArray(b.people)||b.people.length>100||!Array.isArray(b.batches)||b.batches.length>MAX_VISITORS||!Array.isArray(b.history)||b.history.length>30)return false;
 const ints=(v,l,h)=>Number.isInteger(v)&&num(v,l,h),flag=x=>typeof x==="boolean";
 if(!ints(b.ticket,0,18)||!ints(b.cafePrice,2,12)||!ints(b.shopPrice,4,20)||!flag(b.open)||!flag(b.autoFood)||!flag(b.autoMeds)||!ints(b.marketingUntil,0,1e8)||!num(b.clean,0,100)||!num(b.condition,0,100)||!num(b.rating,0,100)||!num(b.loan,0,20000)||!ints(b.queue,0,30)||!num(b.arrivalRemainder,0,1.001))return false;
 let ids=new Set(),counts={};for(let role of Object.keys(ROLES))counts[role]=0;
 for(let p of b.people){if(!p||!ints(p.id,1,b.nextWorker-1)||ids.has(p.id)||typeof p.name!=="string"||p.name.length>40||!Object.prototype.hasOwnProperty.call(ROLES,p.role)||!Object.prototype.hasOwnProperty.call(SHIFTS,p.shift)||!num(p.skill,60,100)||!num(p.morale,0,100))return false;ids.add(p.id);counts[p.role]++}
 if(Object.keys(ROLES).some(k=>counts[k]!==s.staff[k]))return false;
 if(b.batches.some(g=>!g||!ints(g.n,1,MAX_VISITORS)||!ints(g.leave,s.time-1,s.time+30))||currentVisitors(s)>MAX_VISITORS)return false;
 const goodFlow=x=>x&&[...PAY_IN,...PAY_OUT].every(k=>num(x[k],0,1e9));
 const goodStats=x=>x&&["arrived","admitted","lost","departed","cafeSales","shopSales"].every(k=>ints(x[k],0,1e8))&&num(x.ratingSum,0,1e10)&&x.admitted<=x.arrived&&x.cafeSales<=x.admitted&&x.shopSales<=x.admitted;
 const sum=(f,keys)=>keys.reduce((a,k)=>a+f[k],0);
 if(!goodFlow(b.flow)||!goodStats(b.stats)||Math.abs(sum(b.flow,PAY_IN)-s.earned)>.02||Math.abs(sum(b.flow,PAY_OUT)-s.spent)>.02||b.stats.admitted+b.stats.lost+b.queue!==b.stats.arrived||b.history.some(x=>!x||!ints(x.day,1,day(s)-1)||!goodFlow(x.flow)||!goodStats(x.stats)||!num(x.rating,0,100)||!num(x.clean,0,100)||!num(x.condition,0,100)||!num(x.loan,0,20000)))return false;
 return true
}

function note(s,title,desc,kind="info"){s.log.unshift({time:s.time,title,desc,kind});s.log=s.log.slice(0,40)}
function add(s,type,x,y){const b={id:s.nextId++,type,x,y};s.buildings.push(b);return b}
function panda(s,base,home,stage){return {id:s.nextId++,name:base.name,age:base.age,health:base.health,hunger:base.hunger||75,mood:base.mood||60,ready:base.ready||0,home,stage,arrived:s.time,attention:0,treatment:0}}
function initial(){
 const s={version:1,time:48,cash:28500,food:82,meds:18,rep:8,rng:330831,nextId:1,staff:{care:2,vet:0,ranger:1},buildings:[],pandas:[],offers:[],log:[],ledger:[],earned:0,spent:0,released:0,rescued:0,goals:[],weather:"sun",speed:1};
 for(let x=0;x<=10;x++)add(s,"path",x,5);
 add(s,"office",0,4);let h=add(s,"habitat",3,4);let q=add(s,"quarantine",5,4);
 add(s,"bamboo",2,6);add(s,"store",4,6);add(s,"enrichment",7,4);add(s,"pond",8,6);
 s.pandas.push(panda(s,{name:"Bambus",age:6,health:89,hunger:81,mood:86,ready:47},h.id,"care"));
 s.pandas.push(panda(s,{name:"Fiepsi",age:2,health:56,hunger:77,mood:58,ready:8},q.id,"quarantine"));
 note(s,"Willkommen in der Pflegestation","Bambus hat ein sicheres Gehege. Fiepsi braucht eine Klinik und einen Tierarzt.","good");
 note(s,"Station eröffnet","Baue entlang der Naturwege. Behalte Bambusvorrat und Tiergesundheit im Blick.");
 migrate(s);offers(s,true);return s;
}
function neighbors(x,y){return [[x-1,y],[x+1,y],[x,y-1],[x,y+1]].filter(([a,b])=>inside(a,b))}
function roadSet(s,omit){let path=new Set(s.buildings.filter(b=>b.type==="path"&&b.id!==omit).map(b=>key(b.x,b.y))),visited=new Set();const todo=[[0,5]];if(!path.has("0,5"))return visited;while(todo.length){let [x,y]=todo.pop(),k=key(x,y);if(visited.has(k)||!path.has(k))continue;visited.add(k);todo.push(...neighbors(x,y));}return visited}
const touches=(roads,x,y)=>neighbors(x,y).some(([a,b])=>roads.has(key(a,b)));
function buildReason(s,t,x,y){
 if(!Object.prototype.hasOwnProperty.call(TYPES,t)||t==="office")return"Unbekannter Gebäudetyp.";
 if(!inside(x,y))return"Außerhalb des Schutzgebietes.";
 if(at(s,x,y))return"Dieses Feld ist belegt.";
 if(s.rep<(TYPES[t].unlock||0))return"Benötigt "+TYPES[t].unlock+" Ruf.";
 if(s.cash<TYPES[t].cost)return"Zu wenig Stationsbudget.";
 if(!touches(roadSet(s),x,y))return"Baue zuerst einen angeschlossenen Weg.";
 return"";
}
function pay(s,n,cat="otherOut"){n=round(n);s.cash=round(s.cash-n);s.spent=round(s.spent+n);if(s.biz)s.biz.flow[cat]=round(s.biz.flow[cat]+n)}
function gain(s,n,cat="otherIn"){n=round(n);s.cash=round(s.cash+n);s.earned=round(s.earned+n);if(s.biz)s.biz.flow[cat]=round(s.biz.flow[cat]+n)}
function build(s,t,x,y){let reason=buildReason(s,t,x,y);if(reason)return{ok:false,reason};pay(s,TYPES[t].cost,"construction");let b=add(s,t,x,y);note(s,TYPES[t].name+" gebaut","Neuer Baustein deiner Pflegestation.","good");checkGoals(s);return{ok:true,id:b.id}}
function demolishReason(s,id){const b=get(s,id);if(!b)return"Nicht gefunden.";if(b.type==="office"||(b.x===0&&b.y===5))return"Der Eingang bleibt erhalten.";if(s.pandas.some(p=>p.home===id))return"Hier lebt noch ein Panda.";if(b.type==="path"){let connected=roadSet(s,id);if(s.buildings.some(o=>o.id!==id&&(o.type==="path"?!connected.has(key(o.x,o.y)):!touches(connected,o.x,o.y))))return"Dieser Weg trennt Gebäude vom Eingang."}return""}
function demolish(s,id){let reason=demolishReason(s,id);if(reason)return{ok:false,reason};const b=get(s,id);gain(s,Math.floor(TYPES[b.type].cost*.28),"refund");s.buildings=s.buildings.filter(o=>o.id!==id);s.food=Math.min(s.food,metrics(s).storage);note(s,TYPES[b.type].name+" entfernt","Teil der Baukosten zurückerstattet.");return{ok:true}}
function occupants(s,id){return s.pandas.filter(p=>p.home===id).length}
function available(s,age){return s.buildings.filter(b=>(TYPES[b.type].cap||0)>occupants(s,b.id)&&(b.type!=="nursery"||age<=3)).sort((a,b)=>(age<=3&&b.type==="nursery"?5:b.type==="forest"?2:1)-(age<=3&&a.type==="nursery"?5:a.type==="forest"?2:1))}
function qAvailable(s){return s.buildings.find(b=>(TYPES[b.type].qcap||0)>occupants(s,b.id))}
function metrics(s){const n=s.pandas.length,places=s.buildings.reduce((a,b)=>a+(TYPES[b.type].cap||0),0),qplaces=s.buildings.reduce((a,b)=>a+(TYPES[b.type].qcap||0),0),storage=100+count(s,"store")*150;
 const production=(count(s,"bamboo")*75*WEATHER[s.weather].food*season(s).food+count(s,"greenhouse")*105)*(hasProject(s,"harvest")?1.2:1),need=s.pandas.reduce((a,p)=>a+(p.age<=3?16:23),0),health=n?s.pandas.reduce((a,p)=>a+p.health,0)/n:100,welfare=n?s.pandas.reduce((a,p)=>a+(p.health+p.hunger+p.mood)/3,0)/n:100;
 const guest=guestMetrics(s),{visitors,visitorIncome}=guest;
 const solar=Math.round(count(s,"solar")*(s.weather==="rain"?50:s.weather==="cloud"?85:135));
 const ecoScore=Math.min(100,count(s,"meadow")*13+count(s,"hideout")*10+count(s,"solar")*8+count(s,"forest")*12+count(s,"pond")*7);
 const salaries=wage(s),buildingCost=Math.max(0,s.buildings.reduce((a,b)=>a+TYPES[b.type].upkeep,0)-solar);
 const subsidy=1600+s.rep*18+count(s,"visitor")*(250+s.rep*3)+s.released*35+Math.round(ecoScore*2);
 const loanInterest=(s.biz?.loan||0)*.003,upkeep=salaries+buildingCost+guest.projectedGoods+loanInterest,grants=subsidy+visitorIncome;
 return {places,qplaces,storage,production,need,health,welfare,upkeep,grants,subsidy,salaries,buildingCost,loanInterest,balance:grants-upkeep,careCap:Math.round(workforce(s,"care")*3)+count(s,"volunteers")*2,...guest,solar,ecoScore,researchRate:count(s,"research")*4,vetCap:Math.min(count(s,"clinic")*3,Math.round(workforce(s,"vet")*3)),rangerCap:Math.round(workforce(s,"ranger")*4)};

}
function offers(s,first=false){s.offers=s.offers.filter(o=>o.expires>=day(s));while(s.offers.length<3){const i=s.nextId++,name=NAMES[(i+day(s)*3)%NAMES.length],age=1+Math.floor(rand(s)*13),health=Math.round(43+rand(s)*32);s.offers.push({id:i,name:first&&s.offers.length===0?"Momo":name,age,health,expires:day(s)+2,chance:health<58?"Eilige Rettung":"Pflegefall"});}}
function rescueReason(s,id){if(!s.offers.some(o=>o.id===id))return"Diese Rettungsanfrage ist abgelaufen.";if(s.pandas.length>=MAX_PANDAS||!qAvailable(s))return"Kein freier Quarantäneplatz.";if(s.cash<350)return"350 € Transportkosten nötig.";return""}
function rescue(s,id){const reason=rescueReason(s,id);if(reason)return{ok:false,reason};let o=s.offers.find(x=>x.id===id),q=qAvailable(s);pay(s,350,"supplies");let p=panda(s,{...o,hunger:66,mood:50,ready:4},q.id,"quarantine");s.pandas.push(p);s.offers=s.offers.filter(x=>x.id!==id);s.rescued++;s.rep=clamp(s.rep+3);note(s,p.name+" gerettet","Die Quarantäne beginnt. Sorge für Versorgung und tierärztliche Hilfe.","good");checkGoals(s);return{ok:true,id:p.id}}
function moveReason(s,p,id){let b=get(s,id);if(!b||!(TYPES[b.type].cap>occupants(s,id))||b.type==="nursery"&&p.age>3)return"Kein passender freier Pflegeplatz.";if(p.stage==="quarantine"&&(s.time-p.arrived<72||p.health<65))return"Quarantäne: 12 Spielstunden und mindestens 65 Gesundheit.";return""}
function move(s,pid,id){let p=s.pandas.find(p=>p.id===pid);if(!p)return{ok:false,reason:"Panda nicht gefunden."};let reason=moveReason(s,p,id);if(reason)return{ok:false,reason};p.home=id;p.stage="care";note(s,p.name+" zieht um","Die Rehabilitation kann beginnen.","good");return{ok:true}}
function releaseReason(s,p){if(!p||p.stage!=="care")return"Noch in Quarantäne.";if(!count(s,"release")||!s.staff.ranger)return"Auswilderungszentrum und Ranger erforderlich.";if(p.health<85||p.hunger<65||p.mood<70||p.ready<80)return"Benötigt Gesundheit ≥ 85, Sättigung ≥ 65, Wohlbefinden ≥ 70 und Wildnisreife ≥ 80.";return""}
function release(s,id){let p=s.pandas.find(p=>p.id===id),reason=releaseReason(s,p);if(reason)return{ok:false,reason};s.pandas=s.pandas.filter(p=>p.id!==id);s.released++;s.rep=clamp(s.rep+9);gain(s,3800,"funding");note(s,p.name+" ist wieder frei!","Ein betreutes Schutzgebiet-Team übernimmt. 3.800 € Naturschutzförderung.","good");checkGoals(s);return{ok:true}}
function hire(s,r){if(!Object.prototype.hasOwnProperty.call(ROLES,r)||s.staff[r]>=ROLES[r].max)return{ok:false,reason:"Teamlimit erreicht."};if(s.cash<ROLES[r].hire)return{ok:false,reason:"Zu wenig Budget."};migrate(s);pay(s,ROLES[r].hire,"hiring");s.staff[r]++;addPerson(s.biz,r);note(s,ROLES[r].name+" eingestellt","Dein Team wächst.","good");checkGoals(s);return{ok:true}}
function fire(s,r){if(!Object.prototype.hasOwnProperty.call(ROLES,r)||s.staff[r]<1)return{ok:false,reason:"Keine Person verfügbar."};migrate(s);let p=[...s.biz.people].reverse().find(p=>p.role===r);return dismissStaff(s,p.id)}
function buy(s,t){let m=metrics(s);if(t==="food"){let n=Math.min(60,m.storage-s.food);if(n<1||s.cash<n*5)return{ok:false,reason:n<1?"Lager voll.":"Zu wenig Budget."};pay(s,n*5,"supplies");s.food=round(s.food+n);return{ok:true}}if(t==="meds"){if(s.meds>980||s.cash<480)return{ok:false,reason:"Lager voll oder zu wenig Budget."};pay(s,480,"supplies");s.meds+=12;return{ok:true}}return{ok:false,reason:"Unbekannte Lieferung."}}
function patientAction(s,id,action){let p=s.pandas.find(p=>p.id===id);if(!p)return{ok:false,reason:"Nicht gefunden."};if(action==="feed"){if(s.food<3)return{ok:false,reason:"Mindestens 3 kg Bambus nötig."};if(p.hunger>=96)return{ok:false,reason:"Bereits satt."};s.food=round(s.food-3);p.hunger=clamp(p.hunger+(trait(p).name==="Genießer"?25:20));return{ok:true}}if(action==="play"){if(p.stage!=="care"||p.attention>s.time)return{ok:false,reason:"Noch nicht bereit für Beschäftigung."};p.mood=clamp(p.mood+trait(p).play);p.attention=s.time+6;return{ok:true}}if(action==="treat"){if(!metrics(s).vetCap||s.meds<1||p.treatment>s.time)return{ok:false,reason:"Klinik, Tierarzt, Medizin und freie Behandlung nötig."};s.meds--;p.health=clamp(p.health+8*(hasProject(s,"medicine")?1.25:1));p.treatment=s.time+12;return{ok:true}}if(action==="train"){let b=get(s,p.home);if(p.stage!=="care"||p.health<75||p.hunger<65||p.attention>s.time||!s.staff.ranger||!near(s,b,"therapy"))return{ok:false,reason:"Gesunder, satter Panda, Ranger und naher Therapieparcours nötig."};p.ready=clamp(p.ready+(trait(p).name==="Neugierig"?10:7));p.mood=clamp(p.mood+3);p.hunger=clamp(p.hunger-5);p.attention=s.time+12;return{ok:true}}return{ok:false,reason:"Unbekannte Aktion."}}
function checkGoals(s){GOALS.forEach((g,i)=>{if(!s.goals.includes(i)&&g.check(s)){s.goals.push(i);gain(s,g.reward,"funding");s.rep=clamp(s.rep+3);note(s,"Meilenstein: "+g.name,"+"+money(g.reward)+" Förderung, +3 Ruf.","good")}})}
function closeDay(s){
 businessClose(s);let m=metrics(s);s.ledger.unshift({day:day(s)-1,earned:round(s.earned),spent:round(s.spent),balance:round(s.earned-s.spent),welfare:Math.round(m.welfare),pandas:s.pandas.length});s.ledger=s.ledger.slice(0,30);s.earned=0;s.spent=0;
 if(m.welfare>83)s.rep=clamp(s.rep+1);else if(m.welfare<48)s.rep=clamp(s.rep-2);
 const r=rand(s);s.weather=r<.22?"rain":r<.36?"heat":r<.56?"cloud":"sun";note(s,"Tag "+day(s)+" · "+WEATHER[s.weather].name,"Tagesabschluss: "+money(s.ledger[0].balance),s.ledger[0].balance>=0?"good":"warn");
 if(rand(s)<.18&&m.welfare>70){gain(s,850,"donation");note(s,"Überraschungsspende","Eine Stiftung unterstützt deine Pflegestation mit 850 €.","good")}
 if(s.eco.mission&&day(s)>s.eco.mission.until){note(s,"Förderauftrag abgelaufen","Ein neuer Auftrag steht bereit.","warn");s.eco.mission=null}
 if((day(s)-1)%8===0)note(s,season(s).name+" im Grünen Tal","Die Jahreszeit verändert Ernte und Besucherverkehr.");
 offers(s);checkGoals(s);
}
function tick(s,steps=1){if(!Number.isInteger(steps)||steps<0||steps>14400)return;migrate(s);for(let i=0;i<steps;i++){
 const m=metrics(s),plans=staffPlans(s);s.food=round(Math.min(m.storage,s.food+m.production/144));gain(s,m.subsidy/144,"subsidy");pay(s,m.salaries/144,"wages");pay(s,m.buildingCost/144,"buildings");guestTick(s,m,plans);s.eco.points=Math.min(500,Math.round((s.eco.points+m.researchRate/144)*10000)/10000);
 let care=Math.min(1,m.careCap/Math.max(1,s.pandas.length)),ranger=Math.min(1,m.rangerCap/Math.max(1,s.pandas.length)),treatment=Math.min(m.vetCap,plans.filter(p=>p.activity==="treat").length*3);
 const ordered=[...s.pandas].sort((a,b)=>a.health-b.health);
 for(const p of ordered){
  let b=get(s,p.home),activity=pandaActivity(s,p).activity,assigned=plans.some(j=>j.patient===p.id&&(j.activity==="feed"||j.activity==="care")),targetedVet=plans.some(j=>j.patient===p.id&&j.activity==="treat"),targetedRanger=plans.some(j=>j.patient===p.id&&j.activity==="reha");
  let ration=(p.age<=3?16:23)/144*(activity==="sleep"?.65:activity==="eat"?1.5:1),canFeed=Math.min(s.food,ration*care);
  s.food=round(Math.max(0,s.food-canFeed));p.hunger=clamp(p.hunger+(canFeed>=ration*.85?(activity==="eat"?.22:activity==="sleep"?.1:.17):-.75+(canFeed/ration)*.45));
  let extra=(count(s,"enrichment")>0?.14:0)+(count(s,"pond")>0?.12:0)+(b&&b.type==="forest"?.21:0)+(near(s,b,"meadow")?.09:0)+(near(s,b,"hideout")?(trait(p).name==="Schüchtern"?.25:.12):0);
  let social=s.pandas.filter(a=>a.id!==p.id&&a.home===p.home),compat= social.length?(trait(p).name==="Schüchtern"&&!near(s,b,"hideout")?-.10:.035):0;
  p.mood=clamp(p.mood+(p.hunger>65?.12:-.24)+extra+compat+(assigned?.06:0)+(activity==="sleep"?.04:activity==="play"&&p.stage==="care"?.07:0)-(p.stage==="quarantine"?.05:0)-(1-care)*.3-(s.weather==="heat"&&!count(s,"pond")?.42:0));
  let recovering=p.health<90&&treatment>0&&s.meds>.04;
  if(recovering){p.health=clamp(p.health+(.28+(targetedVet?.08:0))*(hasProject(s,"medicine")?1.25:1));s.meds=round(s.meds-.035);treatment--}
  else p.health=clamp(p.health+(p.hunger>=65&&p.mood>=60?.045:-.18)-(p.hunger<20?.34:0));
  if(p.stage==="care"&&p.health>=70&&p.hunger>=60&&p.mood>=65){let rate=(.12+(b.type==="forest"?.13:0)+(count(s,"research")?.08:0)+(near(s,b,"therapy")?.13:0))*ranger*(targetedRanger?1.18:1)*(activity==="reha"?1.14:1)*(hasProject(s,"wildlife")?1.25:1);p.ready=clamp(p.ready+rate)}
  else if(p.hunger<40||p.mood<35)p.ready=clamp(p.ready-.05);
  for(const k of ["hunger","mood","health","ready"])p[k]=round(p[k]);
 }
 s.time++;if(s.time%144===0)closeDay(s);
 }
}
function valid(s){
 if(!s||s.version!==1||!Number.isInteger(s.time)||s.time<0||s.time>10000000||!Number.isInteger(s.nextId)||s.nextId<1||s.nextId>1e8||
 !Number.isInteger(s.rng)||s.rng<0||s.rng>4294967295||!["sun","rain","heat","cloud"].includes(s.weather)||![0,1,2,4].includes(s.speed))return false;
 const num=(v,l,h)=>Number.isFinite(v)&&v>=l&&v<=h;
 if(!num(s.cash,-1e9,1e9)||!num(s.food,0,50000)||!num(s.meds,0,1000)||!num(s.rep,0,100)||!num(s.earned,0,1e8)||!num(s.spent,0,1e8)||!Number.isInteger(s.released)||s.released<0||!Number.isInteger(s.rescued)||s.rescued<0)return false;
 if(!s.staff||Object.keys(ROLES).some(k=>{let v=s.staff[k];return v===undefined&&!s.biz&&!["care","vet","ranger"].includes(k)?false:!Number.isInteger(v)||v<0||v>ROLES[k].max}))return false;
 if(!Array.isArray(s.buildings)||s.buildings.length>W*H||!Array.isArray(s.pandas)||s.pandas.length>MAX_PANDAS||!Array.isArray(s.offers)||s.offers.length>3)return false;
 let ids=new Set(),cells=new Set();const idOK=o=>o&&Number.isInteger(o.id)&&o.id>0&&o.id<s.nextId&&!ids.has(o.id)&&(ids.add(o.id),true),nameOK=o=>typeof o.name==="string"&&o.name.length>0&&o.name.length<=40&&num(o.health,0,100)&&Number.isInteger(o.age)&&num(o.age,1,40);
 for(const b of s.buildings){if(!idOK(b)||!Object.prototype.hasOwnProperty.call(TYPES,b.type)||!inside(b.x,b.y)||cells.has(key(b.x,b.y)))return false;cells.add(key(b.x,b.y))}
 if(at(s,0,5)?.type!=="path"||at(s,0,4)?.type!=="office"||count(s,"office")!==1)return false;
 let connected=roadSet(s);if(s.buildings.some(b=>b.type==="path"?!connected.has(key(b.x,b.y)):!touches(connected,b.x,b.y)))return false;
 for(const p of s.pandas){if(!idOK(p)||!nameOK(p)||!["care","quarantine"].includes(p.stage)||!["hunger","mood","ready"].every(k=>num(p[k],0,100))||!Number.isInteger(p.arrived)||!num(p.arrived,0,s.time)||!Number.isInteger(p.attention)||!num(p.attention,0,1e8)||!Number.isInteger(p.treatment)||!num(p.treatment,0,1e8))return false;let b=get(s,p.home);if(!b)return false;if(p.stage==="care"?(!(TYPES[b.type].cap>0)||occupants(s,b.id)>TYPES[b.type].cap||b.type==="nursery"&&p.age>3):(!TYPES[b.type].qcap||occupants(s,b.id)>TYPES[b.type].qcap))return false}
 for(const o of s.offers){if(!idOK(o)||!nameOK(o)||!Number.isInteger(o.expires)||!num(o.expires,1,1e8)||!["Eilige Rettung","Pflegefall"].includes(o.chance))return false}
 if(!Array.isArray(s.goals)||s.goals.length>GOALS.length||new Set(s.goals).size!==s.goals.length||s.goals.some(i=>!Number.isInteger(i)||i<0||i>=GOALS.length))return false;
 if(!Array.isArray(s.log)||s.log.length>40||s.log.some(x=>!x||!Number.isInteger(x.time)||!num(x.time,0,s.time)||typeof x.title!=="string"||x.title.length>200||typeof x.desc!=="string"||x.desc.length>500||!["good","warn","info"].includes(x.kind)))return false;
 if(!Array.isArray(s.ledger)||s.ledger.length>30||s.ledger.some(x=>!x||!Number.isInteger(x.day)||!num(x.day,1,day(s)-1)||!num(x.earned,0,1e9)||!num(x.spent,0,1e9)||!num(x.balance,-1e9,1e9)||!num(x.welfare,0,100)||!num(x.pandas,0,MAX_PANDAS)))return false;
 if(s.eco!==undefined){const e=s.eco;if(!e||!num(e.points,0,500)||!Array.isArray(e.done)||e.done.length>PROJECTS.length||new Set(e.done).size!==e.done.length||e.done.some(id=>!PROJECTS.some(p=>p.id===id))||!Number.isInteger(e.offered)||!num(e.offered,0,1e8)||!Number.isInteger(e.completed)||!num(e.completed,0,1e8)||e.lastPeriod!==undefined&&(!Number.isInteger(e.lastPeriod)||!num(e.lastPeriod,0,1e8)))return false;
 if(e.mission!==null){let m=e.mission;if(!m||!Number.isInteger(m.index)||!num(m.index,0,MISSIONS.length-1)||!Number.isInteger(m.baseline)||!num(m.baseline,0,1e8)||!Number.isInteger(m.until)||!num(m.until,day(s),1e8))return false}}
 if(s.biz!==undefined&&!validBiz(s,num))return false;
 if(s.life!==undefined){
 const l=s.life,ints=(v,a,b)=>Number.isInteger(v)&&num(v,a,b),kind=k=>Object.prototype.hasOwnProperty.call(GROUPS,k),vis=v=>v&&Object.keys(GROUPS).every(k=>ints(v[k],0,1e8));
 if(!s.biz||!l||l.schema!==1||!ints(l.nextGroup,1,1e8)||!vis(l.visits)||!Array.isArray(l.reviews)||l.reviews.length>18||!Array.isArray(l.history)||l.history.length>30)return false;
 if(l.reviews.some(r=>!r||!kind(r.kind)||!ints(r.id,1,l.nextGroup-1)||!ints(r.day,1,day(s))||!ints(r.n,1,MAX_VISITORS)||!ints(r.rating,0,100)||!ints(r.cafe,0,r.n)||!ints(r.shop,0,r.n)||typeof r.guided!=="boolean")||l.history.some(d=>!d||!ints(d.day,1,day(s)-1)||!vis(d.visits)))return false;
 let ids=new Set();for(const g of s.biz.batches){if(!ints(g.id,1,l.nextGroup-1)||ids.has(g.id)||!kind(g.kind)||!ints(g.start,0,s.time)||g.leave<=g.start||g.leave-g.start>30||!["legacy","cafeDone","shopDone"].every(k=>typeof g[k]==="boolean")||!ints(g.cafeBought,0,g.n)||!ints(g.shopBought,0,g.n)||!ints(g.guided,0,30)||(!g.cafeDone&&g.cafeBought)||(!g.shopDone&&g.shopBought))return false;ids.add(g.id)}
 }

 return true;
}
return {W,H,TYPES,ROLES,WEATHER,GOALS,SEASONS,PROJECTS,MISSIONS,SHIFTS,GROUPS,ACTIVITIES,guestActivity,pandaActivity,staffPlans,lifeMetrics,PAY_IN,PAY_OUT,active,efficiency,workforce,currentVisitors,setBusiness,setShift,trainStaff,dismissStaff,marketing,repair,borrow,repay,season,trait,near,migrate,currentMission,missionStatus,takeMission,claimMission,projectReason,completeProject,initial,at,get,count,day,minute,money,metrics,buildReason,build,demolishReason,demolish,rescueReason,rescue,available,moveReason,move,releaseReason,release,hire,fire,buy,patientAction,tick,valid,occupants,roadSet};
});
