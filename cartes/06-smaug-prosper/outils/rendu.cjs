// Rendu PNG 1260 × 1760 (deviceScaleFactor 2) : node outils/rendu.cjs <svg absolu> <png> [...]
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:630,height:880},deviceScaleFactor:2});
for(let i=2;i<process.argv.length;i+=2){const f=process.argv[i];let s=fs.readFileSync(f,'utf8');
s=s.replace(/xlink:href="(\.\.\/[^"]+)"/g,(m,r)=>`xlink:href="file://${path.resolve(path.dirname(f),r)}"`).replace('width="63mm" height="88mm"','width="630" height="880"');
fs.writeFileSync('/tmp/wrap.html',`<style>html,body{margin:0;background:transparent}svg{display:block}</style>`+s);
await p.goto('file:///tmp/wrap.html');await p.waitForTimeout(500);await p.screenshot({path:process.argv[i+1],omitBackground:true});}
await b.close()})();
