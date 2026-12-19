const fs=require('fs');let s=fs.readFileSync(process.argv[2],'utf8');
const rep=(a,b,l)=>{const n=s.split(a).length-1;if(n!==1){console.log('MISS '+l+' count='+n);process.exitCode=1;return}s=s.replace(a,()=>b);console.log('ok '+l)};
rep('ai:Yh(),','ai:void 0,','ai api');
rep('q("sparkle","Ask AI",()=>Sr(!F.open),`${s}-aitoggle`),','','ask ai button');
fs.writeFileSync(process.argv[3],s);console.log('size',Buffer.byteLength(s));
