const fs=require('fs');let s=fs.readFileSync(process.argv[2],'utf8');
const rep=(a,b,l)=>{const n=s.split(a).length-1;if(n!==1){console.log('MISS '+l+' count='+n);process.exitCode=1;return}s=s.replace(a,()=>b);console.log('ok '+l)};
rep('ai:Yh(),','ai:void 0,','ai api');
rep('q("sparkle","Ask AI",()=>Sr(!F.open),`${s}-aitoggle`),','','ask ai button');
const i=s.indexOf('{type:"submenu",id:"maptools",'),j=s.indexOf('{type:"separator",id:"s2"}',i);if(i<0||j<0||j-i>400){console.log('MISS menu');process.exitCode=1}else{s=s.slice(0,i)+s.slice(j);console.log('ok menu')}
rep('Vo(),on(),Wn().open&&!uo("data")&&setTimeout(()=>!p.open&&Xr("data"),1500)','0','map tools init');
rep('onSelect:()=>{if(p.open)return Xr("layout",!0);Wn().open||gc(),setTimeout(()=>Xr("data",!0),200)}','onSelect:()=>{p.open?Xr("layout",!0):Ji()}','tour');
fs.writeFileSync(process.argv[3],s);console.log('size',Buffer.byteLength(s));
