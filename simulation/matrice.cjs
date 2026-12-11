#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const dir=__dirname,root=path.join(dir,"..");
const cfg=JSON.parse(fs.readFileSync(path.join(dir,"profils.json"),"utf8"));
const readme=fs.readFileSync(path.join(root,"README.md"),"utf8");
const active=[...readme.matchAll(/^- \[[^\]]+ : v[\d.]+\]\((decks\/[^)]+)\)/gm)].map(m=>m[1]);
if(JSON.stringify(active)!==JSON.stringify(cfg.sources.map(s=>s.path)))throw Error("Versions actives modifiées : actualiser profils.json avant recalcul.");
for(const s of cfg.sources){const b=fs.readFileSync(path.join(root,s.path));const sha=crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");if(sha!==s.blob)throw Error("Liste modifiée : "+s.path+" ; réévaluer les profils et le SHA.");}
function calculate(cfg){
 const {profiles:p,weights:w,scale,counterScale}=cfg;
 const groups=Array.from({length:cfg.sources.length},(_,i)=>p.map((x,j)=>x.project===i+1?j:-1).filter(j=>j>=0));
 const base=p.map(x=>x.scores.reduce((a,v,k)=>a+v*w[k],0));
 const pressure=(i,j)=>p[i].counters.reduce((a,v,k)=>a+v*p[j].dependence[k],0)/9;
 const delta=(i,j)=>counterScale*(pressure(i,j)-pressure(j,i));
 const pair=p.map((x,i)=>p.map((y,j)=>i===j?50:100/(1+Math.exp(-(scale*(base[i]-base[j])+delta(i,j))))));
 const sums=p.map(()=>0),den=p.map(()=>0);let pods=0;
 const conditional=p.map(()=>p.map(()=>[0,0]));
 for(let a=0;a<groups.length;a++)for(let b=a+1;b<groups.length;b++)for(let c=b+1;c<groups.length;c++)for(let d=c+1;d<groups.length;d++){
 const g=[groups[a],groups[b],groups[c],groups[d]],weight=1/g.reduce((n,x)=>n*x.length,1);
 for(const i of g[0])for(const j of g[1])for(const k of g[2])for(const l of g[3]){
 const pod=[i,j,k,l];pods++;
 const log=pod.map(i=>scale*base[i]+p[i].multiplayer+pod.filter(j=>j!==i).reduce((s,j)=>s+delta(i,j),0)/3);
 const exp=log.map(Math.exp),total=exp.reduce((s,v)=>s+v,0);
 pod.forEach((i,k)=>{const chance=exp[k]/total*100;sums[i]+=weight*chance;den[i]+=weight;for(const j of pod.filter(x=>x!==i)){conditional[i][j][0]+=weight*chance;conditional[i][j][1]+=weight;}});
 }}
 const multi=sums.map((s,i)=>s/den[i]);
 const meanDuel=p.map((x,i)=>groups.filter(g=>!g.includes(i)).map(g=>g.reduce((s,j)=>s+pair[i][j],0)/g.length).reduce((s,v)=>s+v,0)/(groups.length-1));
 const cond=conditional.map(row=>row.map(([s,n])=>n?s/n:null));
 if(pair.some((row,i)=>row.some((v,j)=>Math.abs(v+pair[j][i]-100)>1e-8)))throw Error("Symétrie duel invalide");
 const projectMean=groups.reduce((s,g)=>s+g.reduce((n,i)=>n+multi[i],0)/g.length,0)/groups.length;
 if(Math.abs(projectMean-25)>1e-8)throw Error("Moyenne multi invalide");
 return {pair,multi,meanDuel,cond,pods,base,groups};
}
function outputs(cfg){
 const r=calculate(cfg),p=cfg.profiles,ids=p.map((_,i)=>String(i+1).padStart(2,"0"));
 const fmt=x=>x==null?"—":x.toFixed(1),names=p.map(x=>x.name);
 const table=(m,skip)=>["| ID | "+ids.join(" | ")+" |","|---|"+"---:|".repeat(p.length),...p.map((x,i)=>"| "+ids[i]+" | "+m[i].map((v,j)=>skip&&x.project===p[j].project?"—":fmt(v)).join(" | ")+" |")].join("\n");
 const csv=(m,skip)=>["configuration;"+names.join(";"),...p.map((x,i)=>x.name+";"+m[i].map((v,j)=>skip&&x.project===p[j].project?"":v==null?"":v.toFixed(3)).join(";"))].join("\n")+"\n";
 const order=p.map((_,i)=>i).sort((a,b)=>r.multi[b]-r.multi[a]);
 const md=`# Matrice Commander — ${cfg.date}\n\nModèle heuristique ${cfg.model}, non calibré. ${p.length} configurations, ${r.groups.length} projets, ${r.pods} tables distinctes de quatre configurations (sans ordre de siège). Les pourcentages sont des poids normalisés du modèle, pas des taux de victoire observés ni des parties jouées/simulées par un moteur de règles. Voir [méthode](README.md) et [profils](profils.json).\n\n## Classement à quatre\n\nChaque trio de projets adverses est équiprobable ; pour chaque projet, ses configurations sont équiprobables. Jamais deux configurations du même projet à la même table.\n\n| ID | Configuration | Version | Score brut /5 | Part estimée à quatre (%) | Indice moyen duel (%) |\n|---|---|---|---:|---:|---:|\n${order.map(i=>`| ${ids[i]} | ${names[i]} | ${cfg.sources[p[i].project-1].path.split("/").pop().replace(".md","")} | ${r.base[i].toFixed(2)} | ${fmt(r.multi[i])} | ${fmt(r.meanDuel[i])} |`).join("\n")}\n\n## Matrice duel (indice relatif %, ligne contre colonne)\n\n50 = équilibre ; les cases opposées totalisent 100 avant arrondi. Diagonale 50 par convention, alternatives d'un même projet en duel hypothétique uniquement.\n\n${table(r.pair,false)}\n\n## Matrice multijoueur (part estimée %, ligne en présence de la colonne)\n\nLes deux autres projets sont tirés uniformément parmi les projets restants, leurs configurations équiprobables. Les cases opposées ne totalisent pas 100 car il reste deux adversaires. — = même projet, exclu.\n\n${table(r.cond,true)}\n\n## Légende et justification des profils\n\n${p.map((x,i)=>`- ${ids[i]} **${x.name}** : ${x.note} ([liste](../${cfg.sources[x.project-1].path})).`).join("\n")}\n`;
 return {md,duel:csv(r.pair,false),multi:csv(r.cond,true),r,order};
}
const o=outputs(cfg);for(const [f,v] of Object.entries({"resultats.md":o.md,"duel.csv":o.duel,"multijoueur.csv":o.multi}))fs.writeFileSync(path.join(dir,f),v,"utf8");
console.log(cfg.profiles.length+" configurations ; "+o.r.pods+" tables ; calcul terminé.");
