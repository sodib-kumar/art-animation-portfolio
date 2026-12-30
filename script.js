const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
// Put your own details between the quotes
const ME={photo:'images/me.jpg',email:'',phone:'',github:'',facebook:'',linkedin:'',instagram:''};
// Project links, in order: websites, animations, games, tools
const PROJECTS=['','','',''];
const link=(t,u)=>u?`<a class="btn" href="${u}" target="_blank" rel="noopener">${t}</a>`:`<span class="btn" style="border-style:dashed;cursor:default">${t}: add yours</span>`;
const face=ME.photo?`<img src="${ME.photo}" alt="Sodib Kumar" style="width:130px;height:130px;object-fit:cover;border-radius:50%;border:4px solid var(--brown)">`:`<div style="width:130px;height:130px;border-radius:50%;border:3px dashed var(--brown);display:grid;place-content:center">Your photo</div>`;
const svg=b=>`<svg class="art" viewBox="0 0 300 150" aria-hidden="true">${b}</svg>`;
const plant=x=>`<g transform="translate(${x} 92)"><path fill="#C8D5C0" d="M18 25Q-12 0 8-8Q22 4 18 25Q16-28 32-26Q42-6 18 25Q30-4 52 4Q46 24 18 25"/><path fill="#EBC8B5" d="M2 25h32l-6 30H8z"/></g>`;
const chips=a=>`<div class="chips">${a.split(',').map(s=>`<span>${s}</span>`).join('')}</div>`;
const door=`<div class="door" aria-hidden="true"><div class="hole"></div><div class="leaf"><i class="knob"></i></div></div>`;
const rooms=[
['#EBC8B5','Home',`<h1>Every door tells a story.</h1><p>Scroll to discover what’s inside.</p>`],
['#F1E9D8','About',`<div class="ring">${face}</div><h2>Hello, I'm Sodib Kumar.</h2><p>I'm a creative web developer passionate about building interactive digital experiences.</p><div class="cards three">${[['✏️','Design','Sketching clear, friendly interfaces.'],['💻','Build','Turning designs into responsive websites.'],['✨','Animate','Adding motion that helps tell the story.']].map((c,i)=>`<article class="card" style="--i:${i}"><b>${c[0]}</b><h3>${c[1]}</h3><p>${c[2]}</p></article>`).join('')}</div>${chips('WordPress,Webflow,Framer,HTML,CSS,JavaScript,UI/UX,Animation')}`],
['#B9CAD5','Projects',`<h2>The little gallery</h2><div class="cards two">${[['Websites','Sites built to feel personal and easy to use.'],['Creative Animations','Motion studies and scroll stories.'],['Games','Small playful things to click and win.'],['Tools & Experiments','Handy helpers and curious prototypes.']].map((c,i)=>`<article class="card" style="--i:${i}"><div class="shot s${i}" aria-hidden="true"><i></i><i></i><i></i></div><h3>${c[0]}</h3><p>${c[1]}</p>${PROJECTS[i]?`<a class="btn" href="${PROJECTS[i]}" target="_blank" rel="noopener">Explore Project</a>`:'<span class="soon">Link coming soon</span>'}</article>`).join('')}</div>`],
['#C8D5C0','Skills',`<h2>The workshop</h2><div class="cards four">${[['🧩','WordPress','Themes and content sites'],['🌊','Webflow','Visual responsive builds'],['🖼️','Framer','Prototypes and landing pages'],['🧱','HTML','Clean page structure'],['🎨','CSS','Layout and styling'],['⚙️','JavaScript','Interactive behaviour'],['📐','UI/UX','User-friendly design'],['🎞️','Animation','Motion and storytelling']].map((c,i)=>`<article class="card tool" style="--i:${i}"><b>${c[0]}</b><h3>${c[1]}</h3><p>${c[2]}</p></article>`).join('')}</div>`],
['#d9d3e0','Play',`<h2>The playground</h2><p>Drag the shapes. The creature watches you.</p><div id="play"><div class="shape" style="left:8%;top:15%;border-radius:50%"></div><div class="shape" style="left:75%;top:20%;background:var(--sage);border-radius:8px"></div><div class="shape" style="left:20%;top:62%;background:var(--blue);border-radius:50% 4px"></div><svg viewBox="0 0 100 80" style="position:absolute;left:calc(50% - 55px);bottom:0;width:110px" stroke="#393832" stroke-width="2"><path fill="#EBC8B5" d="M10 80Q8 8 50 10Q92 8 90 80"/><circle class="eye" cx="36" cy="40" r="11"/><circle class="eye" cx="64" cy="40" r="11"/><circle class="pupil" cx="36" cy="40" r="4"/><circle class="pupil" cx="64" cy="40" r="4"/></svg></div><button id="boing">Make it dance</button>`],
['#f3dcc4','Contact',`<h2>Have an idea? Let's create something together.</h2><div class="row">${link('Email',ME.email&&'mailto:'+ME.email)}${link('Phone',ME.phone&&'tel:'+ME.phone)}${link('GitHub',ME.github)}${link('Facebook',ME.facebook)}${link('LinkedIn',ME.linkedin)}${link('Instagram',ME.instagram)}</div>${svg(`<path fill="#B9CAD5" d="M90 110V45Q150-20 210 45v65z"/><path d="M150 13v97M90 65h120"/><path fill="#fff3bf" stroke="none" opacity=".6" d="M150 20l-90 130h120z"/><path d="M40 120h220"/><path fill="#F8F4EA" d="M115 100h60v20h-60zM115 100l30 13 30-13M230 45l30-8-10 24z"/>${plant(20)}`)}`]];

const clamp=v=>Math.min(1,Math.max(0,v)),ease=(t,a,b)=>{const x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
const list=rooms.slice(1),PX=420,END=19,MAX=16.8,L=MAX*PX,B=document.body,E={k:0};
const doors=list.map((r,i)=>({i,c:r[0],n:r[1],side:i%2?1:-1,z:4+i*2.8}));
const views=list.map(([c,n,h])=>{const v=document.createElement('section');v.className='view';v.style.setProperty('--c',c);v.setAttribute('aria-label',n);v.innerHTML=`<div class="copy">${h}</div>`;$('#rooms').append(v);return v});
doors.forEach(d=>{const b=$('nav').appendChild(document.createElement('button'));b.textContent=d.n;b.onclick=()=>{if(open)return;scrollTo(0,(d.z-2.2)*PX);enter(d)}});
let cam={x:0,z:0,a:0},open=null,looping=false,W,H,F,idle;
const rot=(x,z)=>{const X=x-cam.x,Z=z-cam.z,c=Math.cos(cam.a),n=Math.sin(cam.a);return[X*c-Z*n,X*n+Z*c]};
const pts=a=>{const q=a.map(([x,y,z])=>{const[u,w]=rot(x,z);return[u,y,w]}),r=[];
q.forEach((p,i)=>{const n=q[(i+1)%q.length],A=p[2]>.08,C=n[2]>.08;if(A)r.push(p);if(A!=C){const t=(.08-p[2])/(n[2]-p[2]);r.push(p.map((v,j)=>v+(n[j]-v)*t))}});
return r.map(([x,y,z])=>`${W/2+F*x/z},${H*.5+F*y/z}`).join(' ')};
const poly=(a,fill,extra='')=>`<polygon points="${pts(a)}" fill="${fill}" ${extra}/>`;
const wall=(s,y0,y1,z0,z1)=>[[s,y0,z0],[s,y0,z1],[s,y1,z1],[s,y1,z0]];
const face2=(x0,x1,y0,y1)=>[[x0,y0,END],[x1,y0,END],[x1,y1,END],[x0,y1,END]];
function label(t,x,y,z,size){const[u,w]=rot(x,z);return w>.35?`<text x="${W/2+F*u/w}" y="${H*.5+F*y/w}" font-size="${F*size/w}" text-anchor="middle" fill="#393832" stroke="none" font-family="Caveat,cursive" pointer-events="none">${t}</text>`:''}
// Wall pictures, in order from the first one
const WALL=['images/wall1.jpg','images/wall2.jpg','images/wall3.jpg','images/wall4.jpg'];
let photos={};WALL.forEach((p,i)=>photos['b'+i]=p);try{Object.assign(photos,JSON.parse(localStorage.getItem('wall'))||{})}catch(e){}
const save=()=>{try{localStorage.setItem('wall',JSON.stringify(Object.fromEntries(Object.entries(photos).filter(([k,v])=>v.startsWith('data:')))))}catch(e){alertFull()}},alertFull=()=>{$('#title p').textContent='Browser storage is full, so this photo won’t be saved.'};
function sym(k){let m=document.getElementById('ph-'+k);if(!m){$('#lib').insertAdjacentHTML('beforeend',`<symbol id="ph-${k}" viewBox="0 0 150 100" preserveAspectRatio="none"><image width="150" height="100" preserveAspectRatio="xMidYMid slice"/></symbol>`);m=document.getElementById('ph-'+k)}m.firstChild.setAttribute('href',photos[k])}
Object.keys(photos).forEach(sym);
const xy=(x,y,z)=>{const[u,w]=rot(x,z);return w>.15?[W/2+F*u/w,H*.5+F*y/w]:null};
function picture(s,z,k,i){
 let h=poly(wall(s,-.5,.2,z-.5,z+.5),'#7a5c43')+poly(wall(s,-.43,.13,z-.43,z+.43),['#B9CAD5','#EBC8B5','#C8D5C0'][i%3]);
 if(photos[k])for(let n=0;n<6;n++){const u=n/6,v=(n+1)/6,Z=q=>s<0?z-.43+q*.86:z+.43-q*.86,p=xy(s,-.43,Z(u)),q=xy(s,-.43,Z(v)),r=xy(s,.13,Z(u)),t=xy(s,.13,Z(v));
  if(!(p&&q&&r&&t))continue;const A=(q[0]-p[0])*6,C=(q[1]-p[1])*6;
  h+=`<clipPath id="c${k}-${n}"><polygon points="${p} ${q} ${t} ${r}"/></clipPath><g clip-path="url(#c${k}-${n})"><use href="#ph-${k}" width="1" height="1" stroke="none" transform="matrix(${A} ${C} ${r[0]-p[0]} ${r[1]-p[1]} ${p[0]-A*u} ${p[1]-C*u})"/></g>`}
 else h+=label('+ Add photo',s*.97,-.1,z,.14);
 return `<g data-p="${k}">${h}</g>`;
}
function thing(id,x,y,z,w,hh){const p=xy(x,y,z),d=rot(x,z)[1];if(!p||d<.6)return'';const a=F*w/d,b=F*hh/d;return`<use href="#${id}" x="${p[0]-a/2}" y="${p[1]-b}" width="${a}" height="${b}" ${x>0?`transform="translate(${2*p[0]}) scale(-1 1)"`:''}/>`}
const gone=new Set();
function fly(x,y,size,dir,delay){
 if(calm)return;
 const el=(cls,html,w)=>{const e=document.createElement('div');e.className=cls;e.innerHTML=html;e.style.cssText=`left:${x}px;top:${y}px;width:${w}px`;$('#sky').append(e);return e};
 const go=(e,f,ms)=>e.animate(f,{duration:ms,delay,easing:'cubic-bezier(.3,.1,.6,1)',fill:'both'}).onfinish=()=>e.remove();
 const at=(dx,dy,r=0,z=1)=>({transform:`translate(-50%,-50%) translate(${dx*dir}px,${dy}px) rotate(${r*dir}deg) scale(${dir*z},${z})`});
 go(el('flyer',`<svg viewBox="0 0 100 80" stroke="#393832" stroke-width="2" stroke-linejoin="round"><path class="wing far" fill="#7d8c9c" d="M46 42Q30 8 8 4Q20 30 40 48z"/><path fill="#9aa8b5" d="M4 56L30 40Q50 34 66 36Q70 22 82 26Q92 32 84 40Q78 60 50 58L26 54z"/><path fill="#e2a33b" d="M88 31l10 4-11 3z"/><circle cx="80" cy="33" r="2" fill="#393832"/><path class="wing" fill="#b7c3ce" d="M42 44Q40 6 70 0Q68 8 72 12Q64 16 68 22Q60 28 62 48z"/></svg>`,size*1.5),
  [at(0,0),{...at(innerWidth*.12,-innerHeight*.16,-28,1.3),offset:.25},{...at(innerWidth*.22,-innerHeight*.22,-6,1.25),offset:.5},{...at(innerWidth*.38,-innerHeight*.5,-24,1),offset:.75},{...at(innerWidth*.7,-innerHeight*.7,-12,.6),opacity:0}],2600);
 for(let i=0;i<3;i++){
  go(el('wind','<svg viewBox="0 0 120 30" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M2 18Q30 4 60 16T104 14q14-8 2-10t-8 8"/></svg>',90+i*30),[{...at(-60,i*22-20),opacity:0},{...at(60,-60+i*26),opacity:.9},{...at(220,-130+i*30),opacity:0}],1300+i*250);
  go(el('feather','<svg viewBox="0 0 20 40"><path fill="#dfe6ec" stroke="#6f7f90" d="M10 2Q22 18 10 34Q-2 18 10 2M10 8v30"/></svg>',12),[at(0,0),at((i-1)*50+25,-30,120),{...at((i-1)*30+60,110+i*30,-60),opacity:0}],2400+i*300);
 }
}
function draw(){
 W=innerWidth;H=innerHeight;F=Math.min(W*.55,H*.55);
 const k=E.k,walk=open?ease(k,.2,.7):0;
 if(open&&!looping){const d=open.d;cam={x:d.side*.1*walk,z:open.from+(d.z-open.from)*walk,a:d.side*Math.PI/2*walk}}
 else cam={x:0,z:looping?MAX+(END-.3-MAX)*ease(k,.4,1):scrollY/PX,a:0};
 const a=cam.z-3;
 const bird=(key,x,z,w,hh)=>{
  const dist=z-cam.z,near=open&&Math.abs(open.d.z-z)<1.6;
  if(dist<2.1||near){if(!gone.has(key)){gone.add(key);const p=xy(x,1,z);if(p&&dist>.3&&p[0]>0&&p[0]<W)fly(p[0],p[1]-F*hh/dist/2,F*w/dist,x<0?1:-1,key[0]=='b'?180:0)}}
  else if(dist>3&&!open)gone.delete(key);
  if(!gone.has(key))add(z,x,thing('pigeon',x,1,z,w,hh));
 };
 let h=poly([[-1,-1,a],[1,-1,a],[1,-1,END],[-1,-1,END]],'#5d6f86')+poly([[-1,1,a],[1,1,a],[1,1,END],[-1,1,END]],'#efe3cb')+poly(wall(-1,-1,1,a,END),'#F1E2CC')+poly(wall(1,-1,1,a,END),'#ead7bd');
 for(let z=Math.floor(cam.z)-1;z<END;z++)for(let c=0;c<4;c++)if((z+c)%2==0)h+=poly([[-1+c/2,1,z],[-.5+c/2,1,z],[-.5+c/2,1,z+1],[-1+c/2,1,z+1]],'#b98f6b','stroke="none"');
 for(const s of[-1,1])h+=poly(wall(s,.45,1,a,END),'#8fae9a')+poly(wall(s,.4,.45,a,END),'#7a5c43')+poly(wall(s,-.86,-.8,a,END),'#d9826b');
 const o=looping?ease(k,0,.45)*1.75:0,fx=-.45+Math.cos(o)*.9,fz=END-Math.sin(o)*.9;
 h+=poly(face2(-1,1,-1,1),'#EBC8B5')+poly(face2(-.52,.52,-.57,1),'#7a5c43')+poly(face2(-.45,.45,-.5,1),'#fff0b8')+poly([[-.45,-.5,END],[fx,-.5,fz],[fx,1,fz],[-.45,1,END]],'#a58567')+label('Start again',0,-.7,END,.22);
 const items=[],add=(z,x,f)=>{if(z>cam.z-1.5)items.push([rot(x,z)[1],f])};
 doors.forEach((d,i)=>{const s=d.side,z0=d.z-.45,z1=d.z+.45;
  if(d.z<cam.z-1.5)return;
  if(i<doors.length-1)h+=picture(s,d.z+1.4,'b'+i,i);
  const p=open&&open.d==d?ease(k,0,.35)*1.75:0,z=z1-Math.cos(p)*.9,x=s*(1-Math.sin(p)*.9);
  let g=`<g data-d="${i}">`+poly(wall(s,-.55,1,z0-.07,z1+.07),'#7a5c43')+poly(wall(s,-.48,1,z0,z1),p?'#fff0b8':d.c)+poly([[x,-.48,z],[s,-.48,z1],[s,1,z1],[x,1,z]],d.c,'stroke-width="3"');
  if(!p)g+=poly(wall(s,-.35,.2,z0+.15,z1-.15),'none')+poly(wall(s,.24,.32,z0+.08,z0+.22),'#e2a33b');
  items.push([rot(s*.95,d.z-.2)[1],g+'</g>'+label(d.n,s*.94,-.66,d.z,.22)]);
 });
 for(let z=2.6,n=0;z<END-1;z+=2.8,n++){const s=n%2?1:-1;
  add(z,s*.8,thing(n%3==1?'cat':'plant',s*.8,1,z,.38,n%3==1?.38:.55));
  bird('a'+n,-s*.4,z+.8,.24,.2);
  bird('b'+n,-s*.6,z+1.1,.2,.17);
  const l=xy(0,-.72,z),t=xy(0,-1,z),d=rot(0,z)[1];
  if(l&&t&&d>.5)add(z,0,`<g class="lamp" style="transform-origin:${t[0]}px ${t[1]}px"><path d="M${t}L${l}"/><circle class="halo" cx="${l[0]}" cy="${l[1]}" r="${F*.24/d}" fill="#ffe7a0" stroke="none"/><circle class="bulb" cx="${l[0]}" cy="${l[1]}" r="${F*.07/d}" fill="#ffd66b"/></g>`);
 }
 h+=items.sort((p,q)=>q[0]-p[0]).map(i=>i[1]).join('');
 $('#hall').style.setProperty('--t',-performance.now()/1000+'s');$('#hall').innerHTML=h;
 $('#light').style.opacity=open&&!B.classList.contains('inside')||looping?ease(k,.75,1):0;
 $('#title').style.opacity=1-clamp(cam.z*1.5);
 $('#boy').classList.toggle('side',cam.z>.25);$('#boy').classList.toggle('hi',cam.z<=.25);
}
['📚☕🪴🎧','🖼️🎨💡📷','🛠️✏️⚙️📐','🎈🪁🧸🎲','✉️🕊️🌻🕰️'].forEach((t,i)=>['📚'&&0,1,2,3].forEach(n=>views[i].insertAdjacentHTML('beforeend',`<span class="toy" aria-hidden="true" style="${n%2?'right':'left'}:4%;top:${n<2?12:80}%;animation-delay:-${n}s">${[...new Intl.Segmenter().segment(t)][n].segment}</span>`)));
let slot;
const show=()=>{$('#zoom img').src=photos[slot];$('#zoom').classList.add('show');$('#shut').focus()},hide=()=>$('#zoom').classList.remove('show');
$('#shut').onclick=hide;$('#change').onclick=()=>$('#pick').click();
$('#remove').onclick=()=>{delete photos[slot];save();hide();draw()};
$('#zoom').onclick=e=>{if(e.target.id=='zoom')hide()};addEventListener('keydown',e=>{if(e.key=='Escape')hide()});
$('#pick').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{const r=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*r;c.height=im.height*r;c.getContext('2d').drawImage(im,0,0,c.width,c.height);photos[slot]=c.toDataURL('image/jpeg',.82);sym(slot);save();draw();show();URL.revokeObjectURL(im.src)};im.src=URL.createObjectURL(f);e.target.value=''};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function enter(d){
 if(open||looping||B.classList.contains('plain'))return;
 open={d,from:scrollY/PX};B.classList.add('inside');$('#rooms').style.display='none';
 gsap.fromTo(E,{k:0},{k:1,duration:calm?0:2.8,ease:'none',onUpdate:draw,onComplete:()=>{views.forEach((v,i)=>v.classList.toggle('show',i==d.i));$('#rooms').style.display='';$('#rooms').scrollTop=0;gsap.to('#light',{opacity:0,duration:.6})}});
}
function leave(){
 views.forEach(v=>v.classList.remove('show'));$('#rooms').style.display='none';
 gsap.to(E,{k:0,duration:calm?0:1.6,ease:'none',onUpdate:draw,onComplete:()=>{open=null;B.classList.remove('inside');$('#rooms').style.display='';draw()}});
}
function restart(){
 looping=true;B.style.overflow='hidden';
 gsap.fromTo(E,{k:0},{k:1,duration:calm?0:2.8,ease:'none',onUpdate:draw,onComplete:()=>{scrollTo(0,0);looping=false;E.k=0;B.style.overflow='';draw();gsap.fromTo('#light',{opacity:1},{opacity:0,duration:1})}});
}
$('#back').onclick=leave;addEventListener('keydown',e=>{if(e.key=='Escape'&&open)leave()});
$('#hall').onclick=e=>{const g=e.target.closest('[data-d]'),p=e.target.closest('[data-p]');if(p&&!open&&!looping){slot=p.dataset.p;photos[slot]?show():$('#pick').click()}if(g)enter(doors[g.dataset.d])};
$('#exit').onclick=()=>{const plain=!B.classList.contains('plain');gsap.killTweensOf(E);open=null;looping=false;E.k=0;B.style.overflow='';B.classList.remove('inside');B.classList.toggle('plain',plain);$('#rooms').style.display='';$('#light').style.opacity=0;views.forEach(v=>v.classList.toggle('show',plain));$('#exit').textContent=plain?'↻ Restart journey':'↩ Exit Journey';scrollTo(0,0);if(!plain)draw()};
$('#space').style.height=`calc(${L}px + 100vh)`;
history.scrollRestoration='manual';scrollTo(0,0);
let lastY=0;addEventListener('scroll',()=>{const dy=scrollY-lastY;lastY=scrollY;if(open||looping||B.classList.contains('plain'))return;if(Math.abs(dy)>2)$('#boy').classList.toggle('return',dy<0);$('#boy').classList.add('walking');clearTimeout(idle);idle=setTimeout(()=>$('#boy').classList.remove('walking'),200);if(scrollY>=L-2)restart();else draw()},{passive:true});
addEventListener('resize',()=>{if(!B.classList.contains('plain'))draw()});draw();
const notes=['Sites built to feel personal and easy to use.','Motion studies and scroll stories.','Small playful things to click and win.','Handy helpers and curious prototypes.'];
$$('.frames button').forEach((b,i)=>{const show=()=>{$$('.frames button').forEach(x=>x.classList.toggle('on',x==b));$('#info').innerHTML=`<h3>${b.textContent}</h3><p>${notes[i]}</p><button>Explore Project</button>`;$('#info button').onclick=e=>e.target.textContent='Project link coming soon'};b.onclick=b.onmouseenter=show});
$$('.shape').forEach(s=>{s.onpointerdown=e=>s.setPointerCapture(e.pointerId);s.onpointermove=e=>{if(!s.hasPointerCapture(e.pointerId))return;const r=$('#play').getBoundingClientRect(),k=r.width/$('#play').offsetWidth;s.style.left=clamp((e.clientX-r.left)/r.width-29*k/r.width)*85+'%';s.style.top=clamp((e.clientY-r.top)/r.height)*75+'%'}});
addEventListener('pointermove',e=>$$('.pupil').forEach(p=>{const r=p.ownerSVGElement.getBoundingClientRect(),a=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2);p.style.translate=`${Math.cos(a)*5}px ${Math.sin(a)*5}px`}));
$('#boing').onclick=()=>$$('.shape').forEach((s,i)=>s.animate([{transform:'none'},{transform:'translateY(-35px) rotate(180deg)'},{transform:'rotate(360deg)'}],{duration:800,delay:i*100}));
let n=0;const tick=setInterval(()=>{n+=4;$('#pct').textContent=n+'%';if(n>=100){clearInterval(tick);$('#load').style.opacity=0;setTimeout(()=>$('#load').remove(),800)}},80);
