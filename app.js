'use strict';
const getar=p=>{if(navigator.userActivation?.hasBeenActive)navigator.vibrate?.(p)};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],D=window.PEK,TP=['Common','Uncommon','Rare','Epic','Legendary','Mythic'],SEK='SK Satu Sultan Alam Shah';
const tenang=matchMedia('(prefers-reduced-motion:reduce)').matches,tidur=ms=>new Promise(r=>setTimeout(r,ms)),rand=(a,b)=>a+Math.random()*(b-a);
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let pek=null,kad=[],n=0,buka=false,sibuk=false,giliran=0; // giliran: batalkan animasi lama apabila skrin bertukar

/* ---------- bunyi ---------- */
const Bunyi={on:localStorage.getItem('bunyi')!=='0',ac:null,
 siap(){if(!this.on)return null;try{this.ac??=new (window.AudioContext||window.webkitAudioContext)();if(this.ac.state==='suspended')this.ac.resume();return this.ac}catch(e){return null}},
 nada(f,t=0,d=.5,v=.12,jenis='sine'){const a=this.siap();if(!a)return;const o=a.createOscillator(),g=a.createGain(),s=a.currentTime+t;o.type=jenis;o.frequency.value=f;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.012);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(a.destination);o.start(s);o.stop(s+d+.05)},
 desir(d=.3,f0=800,f1=4000,v=.2,t=0,kasar=0){const a=this.siap();if(!a)return;const N=Math.ceil(a.sampleRate*d),b=a.createBuffer(1,N,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<N;i++)x[i]=(Math.random()*2-1)*(kasar&&Math.random()<kasar?.15:1);const s=a.createBufferSource(),q=a.createBiquadFilter(),g=a.createGain(),w=a.currentTime+t;s.buffer=b;q.type='bandpass';q.Q.value=.8;q.frequency.setValueAtTime(f0,w);q.frequency.exponentialRampToValueAtTime(f1,w+d);g.gain.setValueAtTime(v,w);g.gain.exponentialRampToValueAtTime(.0001,w+d);s.connect(q).connect(g).connect(a.destination);s.start(w)},
 koyak(){this.desir(.42,1400,5200,.42,0,.5);this.desir(.2,500,1500,.2,.03,.3)},
 balik(){this.desir(.22,500,2400,.13)},
 tahap(t){const nota=[[523],[523,659],[523,659,784],[523,659,784,1047],[392,523,659,784,1047,1319],[262,392,523,622,784,1047,1245,1568]][t];nota.forEach((f,i)=>{this.nada(f,i*.07,.5+t*.22,.1);if(t>2)this.nada(f*2,i*.07+.02,.4+t*.2,.03,'triangle')});if(t>3){this.nada(65,0,1.4,.32);this.desir(1.3,3000,9000,.05,.1)}if(t>4){this.nada(98,.1,2,.22,'sawtooth');this.nada(49,0,2.2,.35)}},
 cas(ms){const a=this.siap();if(!a)return;const o=a.createOscillator(),g=a.createGain(),s=a.currentTime,d=ms/1000;o.type='triangle';o.frequency.setValueAtTime(110,s);o.frequency.exponentialRampToValueAtTime(520,s+d);g.gain.setValueAtTime(.001,s);g.gain.linearRampToValueAtTime(.09,s+d);g.gain.linearRampToValueAtTime(0,s+d+.05);o.connect(g).connect(a.destination);o.start(s);o.stop(s+d+.06)}};
const papar=()=>{$('#bBunyi').setAttribute('aria-pressed',Bunyi.on);$('#bBunyi').setAttribute('aria-label',Bunyi.on?'Matikan bunyi':'Hidupkan bunyi')};papar();
$('#bBunyi').onclick=()=>{Bunyi.on=!Bunyi.on;localStorage.setItem('bunyi',Bunyi.on?1:0);papar();if(Bunyi.on)Bunyi.nada(784,0,.3)};

/* ---------- langit ---------- */
function langit(){
 const c=$('#langit'),W=c.clientWidth,H=Math.max(c.clientHeight,1),r=Math.min(devicePixelRatio||1,2);c.width=W*r;c.height=H*r;const x=c.getContext('2d');x.scale(r,r);
 let g=x.createLinearGradient(0,0,0,H);[['#05062a',0],['#0d0c42',.35],['#1c1560',.68],['#2b1a6b',1]].forEach(([k,p])=>g.addColorStop(p,k));x.fillStyle=g;x.fillRect(0,0,W,H);
 g=x.createRadialGradient(W/2,H*.3,0,W/2,H*.3,Math.max(W,H)*.45);g.addColorStop(0,'#5a34c480');g.addColorStop(1,'#5a34c400');x.fillStyle=g;x.fillRect(0,0,W,H);
 let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=0;i<W*H/4200;i++){x.globalAlpha=.25+R()*.75;x.fillStyle=R()>.8?'#ffe6ae':'#fff';x.beginPath();x.arc(R()*W,R()*H*.86,R()*1.1+.25,0,7);x.fill()}x.globalAlpha=1;
 // awan: gumpalan bulat berlapis dari belakang ke depan
 const u=Math.max(W,380)/390,gumpal=(cx,cy,r,l)=>{const q=x.createRadialGradient(cx-r*.28,cy-r*.42,r*.05,cx,cy,r),c=(k,al)=>`rgba(${k.map((v,i)=>Math.round(v+([34,19,92][i]-v)*l)).join()},${al})`;q.addColorStop(0,c([176,138,232],.95));q.addColorStop(.38,c([118,82,192],.9));q.addColorStop(.72,c([70,45,143],.72));q.addColorStop(1,c([44,27,108],0));x.fillStyle=q;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()};
 for(let k=0;k<4;k++){const y0=H*(.75+k*.075),B=Math.ceil(W/(74*u))+2;for(let i=-1;i<B;i++){const cx=(i+R())*74*u,tepi=Math.pow(Math.abs(cx/W-.5)*2,1.6),cy=y0-tepi*H*.13+R()*H*.03,r=(46+R()*30)*u,l=Math.min(.85,.12+k*.17+R()*.12);
  for(let j=0;j<16;j++){const a=Math.PI*(1.02+R()*.96),d=r*(.55+R()*.5);gumpal(cx+Math.cos(a)*d*1.25,cy+Math.sin(a)*d*.8,r*(.2+R()*.28),l+.16-R()*.1)}
  gumpal(cx,cy+r*.45,r*1.35,l+.3);for(let j=0;j<9;j++){const a=Math.PI*(1.05+R()*.9),d=r*(.2+R()*.45);gumpal(cx+Math.cos(a)*d*1.4,cy+Math.sin(a)*d*.7+r*.15,r*(.24+R()*.24),l+.1+R()*.15)}}}
 g=x.createLinearGradient(0,H*.72,0,H);g.addColorStop(0,'rgba(18,12,64,0)');g.addColorStop(1,'rgba(18,12,64,.38)');x.fillStyle=g;x.fillRect(0,H*.72,W,H*.28);
}
langit();let tr;let lw=innerWidth;addEventListener('resize',()=>{clearTimeout(tr);tr=setTimeout(()=>{if(innerWidth!==lw||innerWidth>700){lw=innerWidth;langit()}saizFx()},200)});
$('#kerlip').innerHTML=Array.from({length:16},(_,i)=>`<i style="left:${(i*37+6)%97}%;top:${(i*23+5)%72}%;--s:${10+(i*7)%16}px;--d:${2.4+i%5*.7}s;--l:-${i*.6}s"></i>`).join('');
const berlian=(w,h)=>`M0 ${-h}L${w} 0L0 ${h}L${-w} 0Z`;
$('#orbit').innerHTML=`<g class="p"><circle r="168"/><circle r="162" stroke-dasharray="1 9" stroke-width="3"/>${[0,45,90,135,180,225,270,315].map(a=>`<path transform="rotate(${a}) translate(0 -168)" d="${berlian(a%90?2.5:3.5,a%90?9:14)}"/>`).join('')}</g><g class="q"><ellipse rx="188" ry="130" transform="rotate(38)"/><ellipse rx="188" ry="138" transform="rotate(-42)" opacity=".6"/></g>`;
const permata=t=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l7.5 4.500v10L12 22l-7.5-5.500v-10z" fill="var(--t)"/><path d="M12 2l7.5 4.500L12 11 4.5 6.500z" fill="#fff" opacity=".6"/><path d="M12 11v11l7.5-5.500v-10z" fill="#000" opacity=".22"/></svg>`;
$('#tahap').innerHTML=TP.map((t,i)=>`<li data-t="${i}">${permata()}${t}</li>`).join('');

/* ---------- kesan zarah ---------- */
const fx=$('#fx'),fc=fx.getContext('2d');let zarah=[],gel=[],fxr=1,hidup=false;
function saizFx(){fxr=Math.min(devicePixelRatio||1,2);fx.width=fx.clientWidth*fxr;fx.height=fx.clientHeight*fxr}saizFx();
function gerak(){fc.setTransform(1,0,0,1,0,0);fc.clearRect(0,0,fx.width,fx.height);fc.setTransform(fxr,0,0,fxr,0,0);
 zarah=zarah.filter(p=>(p.u+=1/60)<p.h);for(const p of zarah){p.vx*=.985;p.vy=p.vy*.985+p.g;p.x+=p.vx;p.y+=p.vy;p.a+=p.p;fc.save();fc.globalAlpha=Math.min(1,(1-p.u/p.h)*1.6);fc.translate(p.x,p.y);fc.rotate(p.a);fc.fillStyle=p.w;if(p.b){const s=p.s;fc.beginPath();for(let i=0;i<8;i++){const r=i%2?s*.22:s,a=i*Math.PI/4;fc.lineTo(Math.cos(a)*r,Math.sin(a)*r)}fc.fill()}else fc.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);fc.restore()}
 gel=gel.filter(p=>(p.u+=1/60)<p.h);for(const p of gel){const k=p.u/p.h;fc.globalAlpha=1-k;fc.strokeStyle=p.w;fc.lineWidth=5*(1-k)+1;fc.beginPath();fc.arc(p.x,p.y,p.r*(1-Math.pow(1-k,3)),0,7);fc.stroke()}fc.globalAlpha=1;
 if(zarah.length||gel.length)requestAnimationFrame(gerak);else hidup=false}
function letup(x,y,b,warna,laju=8,g=.08,bint=.5){if(tenang)return;for(let i=0;i<b;i++){const a=rand(0,6.3),v=rand(.2,1)*laju;zarah.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g,u:0,h:rand(.6,1.7),s:rand(4,11),a:rand(0,6),p:rand(-.2,.2),w:warna[i%warna.length],b:Math.random()<bint})}if(!hidup){hidup=true;requestAnimationFrame(gerak)}}
function gelang(x,y,w,r){if(tenang)return;gel.push({x,y,w,r,u:0,h:.9});if(!hidup){hidup=true;requestAnimationFrame(gerak)}}
const kilat=(k,ms)=>{if(!tenang)$('#kilat').animate([{opacity:0},{opacity:k,offset:.18},{opacity:0}],{duration:ms,easing:'ease-out'})};
const WT=[['#dfe6f5','#fff'],['#5be3a0','#d6ffe9'],['#6cbcff','#e2f2ff'],['#c68cff','#f3e6ff','#ffd36b'],['#ffc94d','#fff1bf','#ff9f2e'],['#ff6a5e','#ffd36b','#fff','#ff2f2f']];

/* ---------- lukis pek ---------- */
const PW=300,PH=500,logo=new Image();logo.src='img/logo.png';
function jarak(x,t,cx,y,sp){const w=[...t].map(c=>x.measureText(c).width+sp),L=w.reduce((a,b)=>a+b,0)-sp;let p=cx-L/2;x.textAlign='left';[...t].forEach((c,i)=>{x.fillText(c,p,y);p+=w[i]});x.textAlign='center'}
function bentuk(x){x.beginPath();x.moveTo(8,8);for(let i=0;i<=36;i++)x.lineTo(8+i*284/36,i%2?3:9);x.bezierCurveTo(288,60,297,140,295,250);x.bezierCurveTo(297,360,288,440,292,491);for(let i=36;i>=0;i--)x.lineTo(8+i*284/36,i%2?497:491);x.bezierCurveTo(12,440,3,360,5,250);x.bezierCurveTo(3,140,12,60,8,9);x.closePath()}
function lukisPek(c){
 const r=Math.min(devicePixelRatio||1,2)*1.4;c.width=PW*r;c.height=PH*r;const x=c.getContext('2d');x.scale(r,r);x.save();bentuk(x);x.clip();
 let g=x.createLinearGradient(0,0,PW,60);[['#0a3a26',0],['#17694a',.16],['#0f4d35',.34],['#2a8a60',.6],['#125239',.8],['#07301f',1]].forEach(([k,p])=>g.addColorStop(p,k));x.fillStyle=g;x.fillRect(0,0,PW,PH);
 // lipatan kerajang
 const lipat=(p,k)=>{x.beginPath();x.moveTo(p[0],p[1]);x.quadraticCurveTo(p[2],p[3],p[4],p[5]);x.quadraticCurveTo(p[2]+p[6],p[3]+p[7],p[0],p[1]);x.fillStyle=k;x.fill()};
 x.shadowBlur=14*r;[[20,30,70,90,26,210,26,8,'#fff'],[282,34,240,110,280,240,-30,10,'#fff'],[16,470,60,420,22,300,30,0,'#fff'],[284,468,236,400,284,300,-24,0,'#000'],[60,28,110,70,190,30,0,18,'#fff'],[120,472,170,440,250,474,0,-16,'#fff'],[290,150,270,250,288,330,-14,0,'#fff'],[12,120,34,230,12,330,14,0,'#000']].forEach(p=>{x.shadowColor=p[8]==='#fff'?'rgba(190,255,220,.55)':'rgba(0,20,10,.8)';lipat(p,p[8]==='#fff'?'rgba(205,255,228,.13)':'rgba(0,20,10,.28)')});x.shadowBlur=0;
 // lipatan emas
 for(const y of [0,472]){g=x.createLinearGradient(0,0,PW,0);[['#8a5a14',0],['#f7d987',.2],['#c48a2a',.42],['#fff0b8',.6],['#b87a1f',.82],['#7a4c0e',1]].forEach(([k,p])=>g.addColorStop(p,k));x.fillStyle=g;x.fillRect(0,y,PW,28);for(let i=0;i<75;i++){x.fillStyle=i%2?'rgba(80,45,0,.28)':'rgba(255,250,220,.28)';x.fillRect(i*4,y,2,28)}x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,y?470:28,PW,2)}
 const emas=(y,h)=>{const q=x.createLinearGradient(0,y-h,0,y+2);q.addColorStop(0,'#fff3c6');q.addColorStop(.5,'#f0c768');q.addColorStop(1,'#c08a30');return q};
 x.strokeStyle='#e2b85a';x.lineWidth=1.1;x.strokeRect(20,40,260,420);x.lineWidth=.6;x.strokeRect(24,44,252,412);for(const [a,b] of [[20,40],[280,40],[20,460],[280,460]]){x.fillStyle='#f3cf78';x.save();x.translate(a,b);x.rotate(.785);x.fillRect(-4,-4,8,8);x.restore()}
 x.textAlign='center';x.fillStyle='#f5d68a';x.font='600 8.5px Outfit,sans-serif';jarak(x,SEK.toUpperCase(),150,64,1.5);
 x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=12*r;x.fillStyle='#fffdf5';x.beginPath();x.arc(150,132,54,0,7);x.fill();x.restore();x.strokeStyle='#e2b85a';x.lineWidth=3;x.beginPath();x.arc(150,132,54,0,7);x.stroke();x.lineWidth=.8;x.beginPath();x.arc(150,132,49,0,7);x.stroke();
 if(logo.complete&&logo.naturalWidth)x.drawImage(logo,150-32,132-39,64,78);
 x.shadowColor='rgba(0,0,0,.55)';x.shadowOffsetY=1.5*r;x.shadowBlur=2*r;x.fillStyle=emas(216,14);x.font='700 15px Cinzel,Georgia,serif';jarak(x,'BUKU PENGURUSAN',150,217,2);
 x.fillRect(88,231,48,1);x.fillRect(164,231,48,1);x.save();x.translate(150,231.5);x.rotate(.785);x.fillRect(-3.5,-3.5,7,7);x.restore();
 x.fillStyle=emas(274,28);x.font='800 38px Cinzel,Georgia,serif';x.fillText('PEK',150,275);x.fillStyle=emas(313,28);x.fillText('TUGASAN',150,314);x.fillStyle=emas(347,20);x.font='700 28px Cinzel,Georgia,serif';jarak(x,'2027',150,348,5);x.shadowColor='transparent';x.shadowOffsetY=0;
 // bangunan sekolah
 x.strokeStyle='#eec76d';x.fillStyle='rgba(238,199,109,.16)';x.lineWidth=1.1;const k=(a,b,w,h)=>{x.fillRect(a,b,w,h);x.strokeRect(a,b,w,h)};k(48,398,72,34);k(180,398,72,34);k(120,388,60,44);x.beginPath();x.moveTo(114,388);x.lineTo(150,370);x.lineTo(186,388);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(44,398);x.lineTo(54,389);x.lineTo(120,389);x.moveTo(180,389);x.lineTo(246,389);x.lineTo(256,398);x.stroke();
 for(const a of [52,184])for(let i=0;i<5;i++)for(const b of [403,418])x.strokeRect(a+i*13,b,8,9);for(let i=0;i<4;i++){x.beginPath();x.moveTo(128+i*14.7,392);x.lineTo(128+i*14.7,432);x.stroke()}
 x.beginPath();x.moveTo(150,370);x.lineTo(150,354);x.stroke();x.fillStyle='#eec76d';x.fillRect(150,354,11,6);for(const [a,s] of [[36,1],[264,-1],[42,.7],[258,-.7]]){x.beginPath();x.moveTo(a,432);x.quadraticCurveTo(a+2*s,416,a,406);for(const [u,v] of [[-9,4],[-7,-4],[0,-7],[7,-4],[9,4]]){x.moveTo(a,406);x.quadraticCurveTo(a+u*.6,406+v-3,a+u,406+v)}x.stroke()}x.beginPath();x.moveTo(28,432.5);x.lineTo(272,432.5);x.stroke();
 x.fillStyle='#f5d68a';x.font='600 8px Outfit,sans-serif';jarak(x,'KOLEKSI KAD TUGASAN GURU',150,449,1.4);
 // kilauan dan bayang tepi
 g=x.createLinearGradient(0,0,PW,PH);[['rgba(255,255,255,.18)',0],['rgba(255,255,255,0)',.22],['rgba(255,255,255,0)',.42],['rgba(255,255,255,.16)',.5],['rgba(255,255,255,0)',.58],['rgba(0,0,0,.2)',1]].forEach(([q,p])=>g.addColorStop(p,q));x.fillStyle=g;x.fillRect(0,0,PW,PH);
 g=x.createLinearGradient(0,0,PW,0);[['rgba(0,0,0,.45)',0],['rgba(0,0,0,0)',.07],['rgba(0,0,0,0)',.93],['rgba(0,0,0,.45)',1]].forEach(([q,p])=>g.addColorStop(p,q));x.fillStyle=g;x.fillRect(0,0,PW,PH);x.restore();
}

/* ---------- koyak ---------- */
let baki=1,koyakan=0,habisKoyak=false;const cv=()=>$('#cvPek');
function pekBaru(){$$('#pek canvas.cebis').forEach(e=>e.remove());cv().getAnimations().forEach(a=>a.cancel());cv().style.opacity='';lukisPek(cv());baki=1;koyakan=0;habisKoyak=false;$('#kilau').style.display='';$('#dalam').style.visibility='hidden';$('#dalam').getAnimations().forEach(a=>a.cancel());$('#bKoyak').disabled=false}
function kawasan(x,L,sisi,nx,ny){x.beginPath();L.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));const a=L.at(-1),b=L[0],K=1500*sisi;x.lineTo(a[0]+nx*K,a[1]+ny*K);x.lineTo(b[0]+nx*K,b[1]+ny*K);x.closePath()}
function isi(c){const s=document.createElement('canvas');s.width=45;s.height=75;const x=s.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,45,75);const d=x.getImageData(0,0,45,75).data;let k=0;for(let i=3;i<d.length;i+=4)if(d[i]>120)k++;return k}
let penuh=0;
function koyak(A,B){ // A,B dalam koordinat pek 300x500
 if(habisKoyak)return false;const c=cv(),dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy);if(l<40)return false;const ux=dx/l,uy=dy/l,nx=-uy,ny=ux,r=c.width/PW,mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;
 const L=[];let o=0;for(let s=-640;s<=640;s+=7){o=o*.8+rand(-3.4,3.4);const z=o+rand(-1.3,1.3);L.push([mx+ux*s+nx*z,my+uy*s+ny*z])}
 const potong=(sisi)=>{const p=document.createElement('canvas');p.width=c.width;p.height=c.height;const x=p.getContext('2d');x.drawImage(c,0,0);x.scale(r,r);x.globalCompositeOperation='destination-in';kawasan(x,L,sisi,nx,ny);x.fill();return p};
 const p1=potong(1),p2=potong(-1),a=isi(p1),b=isi(p2),kecil=a<=b?p1:p2,besar=a<=b?p2:p1,s=a<=b?1:-1;if(!penuh||baki===1)penuh=isi(c);if(Math.min(a,b)<penuh*.02)return false;
 for(const q of [kecil,besar]){const x=q.getContext('2d');x.globalCompositeOperation='source-atop';x.lineJoin='round';const garis=(w,k)=>{x.beginPath();L.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.lineWidth=w;x.strokeStyle=k;x.stroke()};garis(13,'rgba(0,30,18,.35)');garis(8,'#cfe9da');garis(4.5,'#fbfffc')}
 const x=c.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.drawImage(besar,0,0);x.restore();
 $('#dalam').style.visibility='';$('#dalam').style.visibility='visible';$('#kilau').style.display='none';kecil.className='cebis';$('#pek').append(kecil);
 kecil.animate([{transform:'none',opacity:1},{transform:`translate(${nx*s*18+ux*6}%,${ny*s*12-3}%) rotate(${s*9}deg)`,opacity:1,offset:.35},{transform:`translate(${nx*s*95}%,${ny*s*55+22}%) rotate(${s*48}deg)`,opacity:0}],{duration:tenang?10:1050,easing:'cubic-bezier(.3,.1,.6,1)'}).finished.then(()=>kecil.remove(),()=>{});
 Bunyi.koyak();getar(35);const R=$('#pek').getBoundingClientRect(),kx=R.left+mx/PW*R.width,ky=R.top+my/PH*R.height;for(let i=-2;i<=2;i++)letup(kx+ux*i*34,ky+uy*i*34,9,['#fff','#ffe39a','#9be8c2'],5,.14,.35);
 baki=isi(c)/penuh;koyakan++;if(baki<.56||koyakan>=3)selesaiKoyak();return true}
async function selesaiKoyak(){habisKoyak=true;$('#bKoyak').disabled=true;const g=giliran;await tidur(tenang?50:650);if(g!==giliran)return;
 cv().animate([{transform:'none',opacity:1},{transform:'translateY(70%) rotate(3deg)',opacity:0}],{duration:700,easing:'cubic-bezier(.5,0,.8,.6)',fill:'forwards'});$('#dalam').animate([{transform:'none'},{transform:'translateY(-4%) scale(1.22)'}],{duration:700,easing:'ease-out',fill:'forwards'});
 const r=$('#pek').getBoundingClientRect();letup(r.left+r.width/2,r.top+r.height/2,60,['#ffd36b','#fff','#c68cff'],10);await tidur(tenang?50:680);if(g===giliran)kipas()}
$('#bKoyak').onclick=async()=>{const g=giliran;$('#bKoyak').disabled=true;if(koyakan===0){koyak([10,150],[175,5]);await tidur(620)}if(g===giliran&&!habisKoyak){koyak([0,300],[300,215]);if(!habisKoyak)selesaiKoyak()}};
{let P=null;const ptg=$('#pentas'),pt=e=>{const r=$('#pek').getBoundingClientRect();return[(e.clientX-r.left)/r.width*PW,(e.clientY-r.top)/r.height*PH]};
ptg.addEventListener('pointerdown',e=>{if(document.body.dataset.skrin!=='pek'||habisKoyak)return;P=[pt(e)];ptg.setPointerCapture(e.pointerId);Bunyi.siap()});
ptg.addEventListener('pointermove',e=>{if(!P)return;P.push(pt(e));const q=P.at(-1);if(q[0]>0&&q[0]<PW&&q[1]>0&&q[1]<PH){letup(e.clientX,e.clientY,2,['#fff','#ffd36b'],2.5,.05,.8);if(P.length%4===0)Bunyi.desir(.07,1800,3600,.09)}});
const tamat=()=>{if(!P)return;const a=P[0],b=P.at(-1);P=null;koyak(a,b)};ptg.addEventListener('pointerup',tamat);ptg.addEventListener('pointercancel',()=>P=null)}

/* ---------- kad ---------- */
const sBalik=`<svg viewBox="0 0 100 143" aria-hidden="true"><rect x="5" y="5" width="90" height="133" rx="3"/><path d="M5 18h7v-6h6V5M95 18h-7v-6h-6V5M5 125h7v6h6v7M95 125h-7v6h-6v7"/><g transform="translate(50 60)"><circle r="33"/><circle r="30.5" stroke-dasharray=".5 2.5"/><circle r="22"/>${[0,30,60].map(a=>`<rect x="-23.3" y="-23.3" width="46.6" height="46.6" transform="rotate(${a})"/>`).join('')}${[0,45,90,135,180,225,270,315].map(a=>`<path fill="#f3cf78" transform="rotate(${a}) translate(0 -33)" d="${berlian(1,3.4)}"/>`).join('')}</g></svg>`;
const belakang=()=>`<div class="kad"><div class="lkg"><div class="in">${sBalik}<img src="img/logo.png" alt=""><strong>Pek Tugasan</strong><small>2027</small></div></div></div>`;
function lukisan(k){ // gambar sementara sehingga ilustrasi sebenar dimasukkan
 let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))%997;const a=185+h%50,b=20+h%40,s=h%3;
 return `<svg viewBox="0 0 156 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g${k}" x2="0" y2="1"><stop stop-color="hsl(${a} 75% 72%)"/><stop offset="1" stop-color="hsl(${b} 90% 88%)"/></linearGradient></defs><rect width="156" height="100" fill="url(#g${k})"/><circle cx="${30+h%96}" cy="24" r="9" fill="#fff6cf"/><g fill="#fff" opacity=".85"><path d="M${14+s*30} 30q3-8 11-6 5-7 12 0 9-1 9 7z"/><path d="M${100-s*20} 20q3-6 9-4 4-6 10 0 7-1 7 5z"/></g><path d="M0 68q40-20 78-8t78-6v46H0z" fill="hsl(${120+h%30} 38% 62%)"/><g stroke="#5a4636" stroke-width=".7"><path d="M33 48h90v28H33z" fill="#fff3da"/><path d="M29 48l8-9h82l8 9z" fill="hsl(${h%360} 55% 52%)"/><path d="M64 44l14-13 14 13v32H64z" fill="#fffaf0"/><path d="M61 45l17-16 17 16z" fill="hsl(${h%360} 58% 44%)"/><path d="M72 60h12v16H72z" fill="#7a5237"/><path d="M39 54h8v8h-8zM51 54h8v8h-8zM97 54h8v8h-8zM109 54h8v8h-8z" fill="#9fd3ec"/><path d="M78 29V17" fill="none"/><path d="M78 17h10l-3 3 3 3H78z" fill="#ffd34d"/></g><path d="M0 76h156v24H0z" fill="hsl(${100+h%30} 42% 50%)"/><path d="M70 76h16l14 24H56z" fill="#e8d3a8"/><g><path d="M14 88V66M142 90V64" stroke="#6d4a2e" stroke-width="3"/><circle cx="14" cy="58" r="12" fill="hsl(${130+h%25} 45% 40%)"/><circle cx="142" cy="56" r="13" fill="hsl(${125+h%25} 45% 42%)"/></g></svg>`}
const gambar=k=>D.gambar.includes(k)?`<img src="img/${k}.webp" alt="" decoding="async">`:lukisan(k);
function depan(i){const [j,l,g,b,t,d]=D.kad[i],m=j.length>44?'q':j.length>27?'p':'';return `<div class="kad" data-t="${t}"><div class="muka"><div class="in"><div class="kt"><b>${TP[t].toUpperCase()}</b>${t<5?`<em>${l}</em>`:''}<u aria-label="${t+1} bintang">${'★'.repeat(t+1)}</u></div><h3 class="${m}">${esc(j)}</h3><div class="gb">${gambar(g)}</div><div class="rb">${D.bidang[b]}</div><p>${esc(d)}</p><div class="kk"><img src="img/logo.png" alt="">SKSSAS<span>Edisi 2027</span></div></div></div></div>`}

/* ---------- skrin ---------- */
function skrin(s){giliran++;document.body.dataset.skrin=s;$('#sinar').style.opacity=0;scrollTo(0,0);delete document.body.dataset.t;if(s==='masuk'){pek=null;kad=[];pekBaru();kotak()}}
function mula(p){pek=p;kad=p.k.slice();n=0;$('#namaPek').textContent=p.n;$('#namaKol').textContent=p.n;$('#pin').value='';$('#pin').blur();skrin('pek');$('#dalam').innerHTML=belakang();pekBaru();for(const i of kad){const g=D.kad[i][2];if(D.gambar.includes(g))new Image().src=`img/${g}.webp`}}
const tj=(t,i)=>{$('#namaTahap span').textContent=t;$('#sKad').dataset.t=i??2;$('#umum').textContent=t};
const butang=(t,off)=>{const b=$('#bSeterus');b.firstElementChild.textContent=t;b.disabled=!!off};
async function kipas(){skrin('kad');const g=giliran,d=$('#dek'),m=Math.min(kad.length,18);tj(kad.length+' kad tugasan');butang('Menyusun kad',1);$('#petua').textContent='';$('#bLangkau').style.visibility='hidden';
 d.innerHTML=Array.from({length:m},()=>`<div class="kipas">${belakang()}</div>`).join('');const e=[...d.children],sp=Math.min(64,m*5);
 e.forEach((el,i)=>{const a=m>1?-sp/2+sp*i/(m-1):0;el.animate([{transform:'scale(.86)'},{transform:`scale(.62) rotate(${a}deg)`,offset:.32,easing:'ease-in-out'},{transform:`scale(.62) rotate(${a}deg)`,offset:.68,easing:'ease-in'},{transform:'none'}],{duration:tenang?20:2300,easing:'cubic-bezier(.2,.8,.3,1)',fill:'forwards'})});
 Bunyi.desir(.5,700,3200,.13);Bunyi.desir(.4,3200,700,.13,1.55);await tidur(tenang?60:2350);if(g===giliran)tunjuk()}
let masaBuka=null,dibuka=null;
function tunjuk(){const g=giliran,i=kad[n],t=D.kad[i][4],d=$('#dek');buka=false;sibuk=false;$('#sinar').style.opacity=0;
 const L=Math.min(3,kad.length-n-1);d.innerHTML=Array.from({length:L},(_,k)=>`<div class="lapis" style="--x:${[2.2,-1.8,3][k]}%;--y:${[1,1.6,2.2][k]}%;--r:${[1.3,-1.2,2][k]}deg">${belakang()}</div>`).reverse().join('')+`<div class="semasa"><div class="balik">${belakang()}<div class="depan kad-luar"></div></div></div>`;
 const f=d.querySelector('.balik'),dp=f.querySelector('.depan');dp.outerHTML=depan(i).replace('class="kad"','class="kad depan"');
 tj('Kad misteri');butang('Balikkan kad');$('#petua').textContent=`Kad ${n+1} daripada ${kad.length}`;$('#bLangkau').style.visibility=kad.length-n>1?'visible':'hidden';
 const lama=tenang?200:[380,480,650,1150,1700,2300][t];if(t>2&&!tenang){setTimeout(()=>{if(g===giliran&&!buka&&kad[n]===i){$('#sKad').dataset.t=t;f.classList.add('cas');Bunyi.cas(lama-260)}},260)}
 clearTimeout(masaBuka);masaBuka=setTimeout(()=>{if(g===giliran)balikkan()},lama)}
function balikkan(){if(buka)return;clearTimeout(masaBuka);buka=true;const i=kad[n],[j,,,,t]=D.kad[i],f=$('#dek .balik');f.classList.remove('cas');f.classList.add('buka');Bunyi.balik();const g=giliran;sibuk=true;
 setTimeout(()=>{if(g!==giliran)return;sibuk=false;tj(TP[t],t);$('#umum').textContent=`${TP[t]}. ${j}`;const akhir=n===kad.length-1;butang(akhir?'Lihat koleksi':'Kad seterusnya');$('#petua').textContent=akhir?'Semua kad telah dibuka':'Ketik kad atau leret ke kiri';if(akhir)$('#bLangkau').style.visibility='hidden';
  const s=$('#sinar');s.dataset.t=t;s.style.opacity=[.1,.2,.32,.6,.8,.95][t];kilat([0,.12,.35,.75,.95,1][t],[0,250,400,650,1000,1300][t]);const r=$('#dek').getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;Bunyi.tahap(t);
  letup(x,y,[8,18,34,80,150,240][t],WT[t],[5,7,9,13,17,21][t]);for(let k=0;k<Math.max(0,t-1);k++)setTimeout(()=>g===giliran&&gelang(x,y,WT[t][0],r.width*(1+k*.35)),k*150);
  if(t>3){getar([40,50,90]);for(let k=1;k<(t>4?5:3);k++)setTimeout(()=>g===giliran&&letup(x+rand(-.6,.6)*r.width,y+rand(-.6,.4)*r.height,40,WT[t],9),k*330);if(!tenang)$('#dek').animate([{scale:1},{scale:1.07,offset:.25},{scale:1}],{duration:600,easing:'ease-out'})}},tenang?20:300)}
async function seterus(dx=-1){if(!buka){balikkan();return}if(sibuk)return;sibuk=true;if(n===kad.length-1)return koleksi(true);const g=giliran;Bunyi.balik();const e=$('#dek .semasa');$('#sinar').style.opacity=0;
 await e.animate([{transform:e.style.transform||'none',opacity:1},{transform:`translateX(${dx*125}vw) rotate(${dx*18}deg)`,opacity:.4}],{duration:tenang?10:330,easing:'ease-in'}).finished.catch(()=>{});if(g!==giliran)return;n++;tunjuk()}
$('#bSeterus').onclick=()=>seterus();$('#bLangkau').onclick=()=>koleksi(true);
{let P=null;const d=$('#dek');d.addEventListener('pointerdown',e=>{P={x:e.clientX,y:e.clientY,dx:0};d.setPointerCapture(e.pointerId)});
d.addEventListener('pointermove',e=>{if(!P||!buka||sibuk)return;P.dx=e.clientX-P.x;const s=d.querySelector('.semasa');if(s)s.style.transform=`translateX(${P.dx}px) rotate(${P.dx/22}deg)`});
const u=e=>{if(!P)return;const {dx,x,y}=P;P=null;const s=d.querySelector('.semasa');if(e.type==='pointerup'&&(dx<-60||(Math.abs(dx)<8&&Math.hypot(e.clientX-x,e.clientY-y)<12)))seterus();else if(s){s.animate([{transform:s.style.transform||'none'},{transform:'none'}],{duration:220,easing:'ease-out'});s.style.transform=''}};d.addEventListener('pointerup',u);d.addEventListener('pointercancel',u)}
addEventListener('keydown',e=>{if(document.body.dataset.skrin!=='kad'||document.querySelector('dialog[open]'))return;if(e.key==='ArrowRight'||(e.key===' '&&e.target===document.body)){e.preventDefault();seterus()}});

/* ---------- koleksi ---------- */
let pilih=-1;
function koleksi(terbang){clearTimeout(masaBuka);const r=$('#dek').getBoundingClientRect(),ax=r.left+r.width/2,ay=r.top+r.height/2;skrin('koleksi');pilih=-1;const bd=[...new Set(kad.map(i=>D.kad[i][3]))].sort();
 $('#tapis').innerHTML=(bd.length>1?[-1,...bd]:[]).map(b=>`<button data-b="${b}" aria-pressed="${b<0}">${b<0?'Semua':D.bidang[b]} (${b<0?kad.length:kad.filter(i=>D.kad[i][3]===b).length})</button>`).join('');
 $('#grid').innerHTML=kad.slice().reverse().map(i=>`<button data-i="${i}" data-b="${D.kad[i][3]}" aria-label="Besarkan ${esc(D.kad[i][0])}">${depan(i)}</button>`).join('');
 const mak=Math.max(...kad.map(i=>D.kad[i][4]));$('#ringkas').textContent=`${kad.length} kad, ${bd.length} bidang, tahap tertinggi ${TP[mak]}`;$('#umum').textContent=`Koleksi tugasan, ${kad.length} kad`;
 if(terbang&&!tenang){letup(ax,ay,70,['#ffd36b','#fff','#c68cff'],12);[...$('#grid').children].forEach((e,k)=>{const q=e.getBoundingClientRect(),jauh=q.top>innerHeight*1.3;if(jauh)return;e.animate([{transform:`translate(${ax-q.left-q.width/2}px,${ay-q.top-q.height/2}px) scale(1.1) rotate(${rand(-30,30)}deg)`,opacity:0},{opacity:1,offset:.25},{transform:'none',opacity:1}],{duration:760,delay:k*85,easing:'cubic-bezier(.2,.75,.25,1)',fill:'backwards'});Bunyi.desir(.12,900,2600,.05,k*.085+.3)});Bunyi.tahap(Math.min(4,mak))}}
$('#tapis').onclick=e=>{const b=e.target.closest('button');if(!b)return;pilih=+b.dataset.b;$$('#tapis button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('#grid>button').forEach(x=>x.hidden=pilih>=0&&+x.dataset.b!==pilih)};
$('#grid').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('#dKad>div').innerHTML=depan(+b.dataset.i);$('#dKad').showModal()};
$('#bSemula').onclick=()=>pek&&mula(pek);
$('#bSalin').onclick=async e=>{const s=pek.n+'\nTugasan 2027, '+SEK+'\n'+D.bidang.map((b,x)=>{const v=kad.filter(i=>D.kad[i][3]===x);return v.length?`\n${b}\n`+v.slice().reverse().map(i=>`- ${D.kad[i][0]} (${TP[D.kad[i][4]]})`).join('\n')+'\n':''}).join('');const b=e.currentTarget;let ok=true;try{await navigator.clipboard.writeText(s)}catch(_){const t=document.createElement('textarea');t.value=s;document.body.append(t);t.select();ok=document.execCommand('copy');t.remove()}b.textContent=ok?'Senarai disalin':'Gagal disalin';setTimeout(()=>b.textContent='Salin senarai',1800)};
const muat=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
function balut(x,t,w){const o=[''];for(const p of t.split(' ')){const c=(o.at(-1)+' '+p).trim();if(x.measureText(c).width>w&&o.at(-1))o.push(p);else o[o.length-1]=c}return o}
async function poster(){const v=kad.slice().reverse(),K=v.length<5?2:3,cw=330,ch=452,gp=22,W=K*cw+(K+1)*gp+20,at=210,H=at+Math.ceil(v.length/K)*(ch+gp)+50,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');await document.fonts.ready;
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#07082f');g.addColorStop(1,'#2b1a6b');x.fillStyle=g;x.fillRect(0,0,W,H);for(let i=0;i<H/6;i++){x.fillStyle=`rgba(255,240,200,${rand(.2,.9)})`;x.fillRect(rand(0,W),rand(0,H),2,2)}
 x.textAlign='center';if(logo.naturalWidth)x.drawImage(logo,W/2-26,18,52,64);x.fillStyle='#ffe9ad';x.font='700 44px Cinzel,Georgia,serif';x.fillText('KOLEKSI TUGASAN 2027',W/2,130);x.fillStyle='#fff';x.font='500 25px Outfit,sans-serif';x.fillText(pek.n,W/2,172);
 const warna=[['#c9d2e3','#5b6474'],['#5be3a0','#14704a'],['#6cbcff','#1d57a4'],['#c68cff','#6127ab'],['#ffc94d','#8a4d0c'],['#ff6a5e','#a3131c']],mm={};
 for(const i of v){const k=D.kad[i][2];mm[k]??=await muat(D.gambar.includes(k)?`img/${k}.webp`:'data:image/svg+xml,'+encodeURIComponent(lukisan(k).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="624" height="400"')))}
 const kot=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
 v.forEach((i,q)=>{const [j,,k,b,t,d]=D.kad[i],[T1,T2]=warna[t],X=gp+10+q%K*(cw+gp),Y=at+Math.floor(q/K)*(ch+gp);x.save();if(t>3){x.shadowColor=T1;x.shadowBlur=26}x.fillStyle=T1;kot(X,Y,cw,ch,18);x.fill();x.restore();x.fillStyle='#fffaf0';kot(X+8,Y+8,cw-16,ch-16,12);x.fill();
  x.fillStyle=T2;x.font='600 14px Outfit,sans-serif';x.textAlign='left';x.fillText(TP[t].toUpperCase(),X+22,Y+34);x.textAlign='right';x.fillText('★'.repeat(t+1),X+cw-22,Y+34);x.textAlign='center';x.fillStyle='#1d1b2e';let u=21;x.font=`600 ${u}px Outfit,sans-serif`;let L=balut(x,j,cw-48);while(L.length>2&&u>13){u--;x.font=`600 ${u}px Outfit,sans-serif`;L=balut(x,j,cw-48)}L.forEach((s,z)=>x.fillText(s,X+cw/2,Y+72+(z-(L.length-1)/2)*(u+3)));
  const m=mm[k],iw=cw-40,ih=188;if(m){const s=Math.max(iw/m.width,ih/m.height);x.save();kot(X+20,Y+102,iw,ih,8);x.clip();x.drawImage(m,X+20+(iw-m.width*s)/2,Y+102+(ih-m.height*s)/2,m.width*s,m.height*s);x.restore()}
  x.fillStyle=T2;kot(X+20,Y+298,iw,30,5);x.fill();x.fillStyle='#fff';x.font='600 14px Outfit,sans-serif';x.fillText(D.bidang[b].toUpperCase(),X+cw/2,Y+318);x.fillStyle='#1d1b2e';x.font='400 16px Outfit,sans-serif';const M=balut(x,d,cw-56);M.forEach((s,z)=>x.fillText(s,X+cw/2,Y+372+(z-(M.length-1)/2)*21));x.fillStyle=T2;x.font='500 13px Outfit,sans-serif';x.fillText('SKSSAS, Edisi 2027',X+cw/2,Y+ch-22)});
 return new Promise(r=>c.toBlob(r,'image/jpeg',.88))}
$('#bSimpan').onclick=async e=>{const b=e.currentTarget,s=b.querySelector('span');b.disabled=true;s.textContent='Menyediakan gambar';try{const f=new File([await poster()],'koleksi-tugasan-2027.jpg',{type:'image/jpeg'});if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}s.textContent='Simpan koleksi'}catch(x){s.textContent=x.name==='AbortError'?'Simpan koleksi':'Gagal, cuba lagi'}b.disabled=false};

/* ---------- PIN ---------- */
const pin=$('#pin');let topeng;
function kotak(){const v=pin.value;$$('.kotak span').forEach((s,i)=>{s.textContent=i<v.length?(i===v.length-1&&topeng?v[i]:'•'):'';s.classList.toggle('isi',i<v.length);s.classList.toggle('kini',i===Math.min(v.length,3))})}
let tt;pin.addEventListener('input',()=>{pin.value=pin.value.replace(/\D/g,'').slice(0,4);$('#ralat').textContent='';topeng=true;kotak();clearTimeout(tt);tt=setTimeout(()=>{topeng=false;kotak()},700)});pin.addEventListener('focus',()=>pin.setSelectionRange(4,4));kotak();
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function cari(p){const S=crypto.subtle,k=await S.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']),b=new Uint8Array(await S.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:b64(D.salt),iterations:D.iter},k,512)),id=[...b.slice(0,16)].map(x=>x.toString(16).padStart(2,'0')).join(''),v=D.pek[id];if(!v)return null;
 const [iv,ct]=v.split('.').map(b64),a=await S.importKey('raw',b.slice(32),'AES-GCM',false,['decrypt']);return JSON.parse(new TextDecoder().decode(await S.decrypt({name:'AES-GCM',iv},a,ct)))}
let salah=0;
$('#fMasuk').onsubmit=async e=>{e.preventDefault();const p=pin.value,r=$('#ralat'),b=$('#bBuka');if(b.disabled)return;const gagal=m=>{r.textContent=m;const k=$('.kotak');k.classList.remove('goyang');void k.offsetWidth;k.classList.add('goyang');Bunyi.nada(180,0,.25,.12,'triangle')};
 if(p.length<4){gagal('Masukkan 4 digit dahulu.');pin.focus();return}b.disabled=true;b.querySelector('span').textContent='Membuka';Bunyi.siap();let v=null,m='PIN tidak dijumpai. Semak 4 digit terakhir IC cikgu.';try{v=await cari(p)}catch(x){m='Pelayar ini tidak dapat membuka pek. Cuba guna Chrome atau Safari terkini.'}
 b.querySelector('span').textContent='Buka pek saya';b.disabled=false;if(v){salah=0;Bunyi.tahap(1);mula(v);return}pin.value='';kotak();gagal(m);if(++salah>=5){b.disabled=true;let s=30;const t=()=>{r.textContent=`Terlalu banyak cubaan. Cuba lagi dalam ${s} saat.`;if(s--<=0){salah=0;b.disabled=false;r.textContent=''}else setTimeout(t,1000)};t()}};
$('#bKeluar').onclick=()=>skrin('masuk');$('#bBantu').onclick=()=>$('#dBantu').showModal();
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-tutup]'))d.close()}));
const contoh=()=>mula(structuredClone(D.contoh));$('#bContoh').onclick=()=>{$('#dBantu').close();contoh()};
const sedia=()=>{if(document.body.dataset.skrin==='masuk'||(document.body.dataset.skrin==='pek'&&koyakan===0))lukisPek(cv())};
pekBaru();logo.complete?sedia():logo.onload=sedia;document.fonts?.load('800 38px Cinzel').then(()=>Promise.all([document.fonts.load('600 9px Outfit'),document.fonts.load('700 15px Cinzel')])).then(sedia,()=>{});
if(location.hash==='#contoh')contoh();
