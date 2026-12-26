// node prueba.cjs [carpeta de capturas] — toca la canción entera con dedos simulados
const {chromium}=require('playwright'),out=process.argv[2]||'/tmp';
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let mal=0;
const ok=(n,v,d='')=>{console.log(v?'BIEN':'MAL ',n,d);if(!v)mal++};
for(const[nom,w,h]of[['ipad',1180,760],['ipad-panel',720,900],['movil',844,390],['movil-vertical',390,800]]){
 const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true});const p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
 await p.goto('file://'+__dirname+'/index.html');await p.waitForTimeout(400);
 const est=()=>p.evaluate(()=>{const e=__g.est();return{...e,no:e.no.length,n:e.no[e.sig]}});
 ok(nom+' sin desbordar',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await p.click('#go');const cdp=await c.newCDPSession(p);
 const pos=(s,t)=>p.evaluate(([s,t])=>{const g=__g.geo(),r=document.getElementById('c').getBoundingClientRect();return{x:r.left+(t?g.ca+g.an*(t-.5):g.hx+30),y:r.top+__g.Y(s)}},[s,t]);
 const T=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
 const toca=async(s,t)=>{const a=[];if(t){a.push({...await pos(s,t),id:1});await T('touchStart',a)}a.push({...await pos(s,0),id:2});await T('touchStart',a);await T('touchEnd',[])};
 for(const can of[0,1])for(const manos of[1,2]){
  await p.click(`#cancion [data-v="${can}"]`);
  await p.click(`#manos [data-v="${manos}"]`);await p.waitForTimeout(700);
  let e=await est();await toca(e.n.s===1?2:e.n.s-1,0);ok(`${nom} canción ${can} ${manos}m: cuerda equivocada no avanza`,(await est()).sig===0);
  let i=0,foto=0;while(!(e=await est()).fin&&i++<400){
   if(manos===2&&e.n.t&&!foto){foto=1;await toca(e.n.s,0);ok(nom+' 2m: sin pisar no avanza',(await est()).sig===e.sig);await p.waitForTimeout(500);await p.screenshot({path:`${out}/${nom}-${can}.png`})}
   if(e.n.b-e.T<1.1)await toca(e.n.s,manos===2?e.n.t:0);await p.waitForTimeout(15)}
  ok(`${nom} canción ${can} ${manos}m: canción entera`,e.fin,`${e.sig}/${e.no}`)}
 if(nom==='ipad'){
  await p.click('#parte [data-v="3"]');await p.click('#oir');await p.waitForTimeout(15500);let e=await est();ok('Escuchar toca la parte 3 y vuelve',!e.demo&&e.sig===0,JSON.stringify([e.demo,e.sig]));ok('audio en marcha',e.ac==='running');
  await p.click('#ritmo [data-v="2"]');await p.waitForTimeout(15000);ok('a ritmo, sin tocar, termina',(await est()).fin);
  const af=await p.evaluate(()=>[40,45,50,55,59,60,62,64,65,67].map(m=>{const sr=48000,f=440*2**((m-69)/12),y=__g.cuerda(sr,f).slice(9600,33600);let bk=0,bv=-1,A=[];const L=Math.round(sr/f);for(let k=L-6;k<=L+6;k++){let s=0;for(let i=0;i<20000;i++)s+=y[i]*y[i+k];A[k]=s;if(s>bv){bv=s;bk=k}}const a=A[bk-1]??bv,c=A[bk+1]??bv,q=bk+.5*(a-c)/(a-2*bv+c);return Math.round(1200*Math.log2(sr/q/f)*10)/10}));
  ok('afinación (centésimas de semitono)',af.every(v=>Math.abs(v)<6),af.join(' '))}
 ok(nom+' sin errores',!er.length,er.join());await c.close()}
await b.close();process.exit(mal?1:0)})();
