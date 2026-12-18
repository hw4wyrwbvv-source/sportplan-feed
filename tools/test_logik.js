const fs=require("fs");const src=fs.readFileSync(process.argv[2],"utf8");
const l=src.split("// ==LOGIK==")[1].split("// ==/LOGIK==")[0];
const f=new Function(l+";return {vereinige,auswahl,tagLabel,countdown,laeuft}")();
const d=JSON.parse(fs.readFileSync(process.argv[3],"utf8"));
const at=(s)=>new Date(s);
for(const [s,m] of [["2026-12-17T20:00:00+01:00","glocke"],["2026-12-17T22:00:00+01:00","glocke"],["2026-12-18T09:00:00+01:00","glocke"],["2026-12-17T20:00:00+01:00","top"],["2026-12-17T20:00:00+01:00","alle"]]){
 const j=at(s),r=f.auswahl(d,m,j);
 console.log(s,m,"folge="+r.folge,r.liste.length,r.liste.slice(0,3).map(e=>f.tagLabel(at(e.start),j)+" "+e.start.slice(11,16)+" "+e.titel+" ["+f.countdown(at(e.start),j)+"]").join(" | "));
 const k=r.liste.map(e=>e.start+e.titel);if(new Set(k).size!==k.length)console.log("DUP!");}
console.log(f.laeuft({start:"2026-12-17T21:00:00+01:00",sport:"fb"},at("2026-12-17T21:34:00+01:00")),f.countdown(at("2026-12-17T21:00:00+01:00"),at("2026-12-17T20:50:00+01:00")),f.countdown(at("2026-12-19T21:00:00+01:00"),at("2026-12-17T20:50:00+01:00")));
