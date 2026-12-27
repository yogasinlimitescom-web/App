// node prueba-libre.cjs [carpeta de capturas] — modo «Solo guitarra» con dedos simulados
const {chromium}=require('playwright'),out=process.argv[2]||'/tmp';
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let mal=0;
const ok=(n,v,d='')=>{console.log(v?'BIEN':'MAL ',n,d);if(!v)mal++};
await Promise.all([['ipad',1180,760],['ipad-panel',720,900],['movil',844,390],['movil-vertical',390,800]].map(async([nom,w,h])=>{
 const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
 await p.goto('file://'+__dirname+'/index.html');await p.waitForTimeout(500);await p.click('#go');
 const cdp=await c.newCDPSession(p),T=(type,t)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:t}),S=()=>p.evaluate(()=>__g.est().suenan),es=ms=>p.waitForTimeout(ms);
 const pos=(s,t,id=1,dx=0,dy=0)=>p.evaluate(([s,t,id,dx,dy])=>{const g=__g.geo(),r=document.getElementById('c').getBoundingClientRect();return{id,x:r.left+(t===null?g.fm+30:t?g.ca+g.an*(t-.5):g.ca/2)+dx*g.an,y:r.top+__g.Y(s)+dy*g.la}},[s,t,id,dx,dy]);
 const pon=(k,v)=>p.click(`#${k} [data-v="${v}"]`),tiene=(l,s,m)=>l.some(k=>k[0]===s&&Math.abs(k[2]-m)<.15);
 ok(nom+' sin desbordar',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const pi=[];for(const t of[0,1,2]){await pon('tono',t);await T('touchStart',[await pos(5,5)]);let m=0;for(let i=0;i<8;i++){await es(25);m=Math.max(m,await p.evaluate(()=>__g.pico()))}pi.push(+m.toFixed(2));if(!t)ok(nom+' cuerda A, traste 5 = D',tiene(await S(),5,50));await T('touchEnd',[]);await es(400)}
 ok(nom+' suenan limpia, rock y metal',pi.every(v=>v>.05&&v<1),pi.join(' '));ok(nom+' al soltar calla',!(await S()).length);
 await T('touchStart',[await pos(2,3)]);await T('touchMove',[await pos(2,5)]);await es(120);ok(nom+' deslizar del 3 al 5',tiene(await S(),2,64));
 await T('touchMove',[await pos(2,5,1,0,1.4)]);await es(120);ok(nom+' estirar dos semitonos',tiene(await S(),2,66),JSON.stringify(await S()));await T('touchEnd',[]);
 await pon('quinta',1);await T('touchStart',[await pos(6,5)]);await es(80);let l=await S();ok(nom+' acorde A5 con un dedo',tiene(l,6,45)&&tiene(l,5,52),JSON.stringify(l));await p.screenshot({path:`${out}/libre-${nom}.png`});await T('touchEnd',[]);
 await pon('quinta',0);await pon('manos',2);await es(100);
 const a=await pos(5,2,1),d=await pos(4,2,2);await T('touchStart',[a,d]);await T('touchStart',[a,d,await pos(6,null,3)]);for(const s of[5,4,3,2,1])await T('touchMove',[a,d,await pos(s,null,3)]);await es(60);l=await S();
 ok(nom+' rasgueo Em con dos manos',[[6,40],[5,47],[4,52],[3,55],[2,59],[1,64]].every(k=>tiene(l,...k)),l.length);await T('touchEnd',[]);
 ok(nom+' sin errores',!er.length,er.join());await c.close()}));
await b.close();process.exit(mal?1:0)})();
