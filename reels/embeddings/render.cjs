// Renders reel.html frames. Usage: node render.cjs <outdir> [fps=30] [from=0] [to=end]  |  node render.cjs --stills <outdir> t1 t2 ...
const {chromium}=require('playwright');
(async()=>{const a=process.argv.slice(2);const stills=a[0]==='--stills';if(stills)a.shift();const dir=a[0];
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+__dirname+'/reel.html'+(process.env.COVER?'?cover':process.env.NOCAP?'?nocap':''));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 if(a[0]==='--cues'){require('fs').writeFileSync(__dirname+'/cues.json',JSON.stringify(await p.evaluate(()=>window.CUES)));await b.close();return}
 if(stills){for(const t of a.slice(1)){await p.evaluate(t=>setT(t),+t);await p.screenshot({path:`${dir}/s_${t}.png`})}}
 else{const fps=+(a[1]||30),from=+(a[2]||0),to=+(a[3]||56);const n0=Math.round(from*fps),n1=Math.round(to*fps);
  for(let i=n0;i<n1;i++){await p.evaluate(t=>setT(t),i/fps);await p.screenshot({path:`${dir}/f${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:92})}}
 await b.close();})();
