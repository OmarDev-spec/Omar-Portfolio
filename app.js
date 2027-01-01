const T={hint:["المس صورتك وحرّك صباعك يمين وشمال، أو انزل لتحت","Touch the portrait and drag sideways, or scroll down"],about:["من أنا","About"],skills:["المهارات","Skills"],projects:["المشاريع","Projects"],services:["الخدمات","Services"],contact:["تواصل معي","Contact"],process:["خطوات العمل","How I work"],
headline:["أحوّل الأفكار إلى تجارب رقمية مميزة.","Turning Ideas Into Digital Experiences."],sub:["برمجة، ذكاء اصطناعي، وتصميم وتطوير مواقع.","Programming, AI, and web design and development."],
view:["شاهد مشاريعي","View my projects"],talk:["تواصل معي","Contact me"],cv:["تحميل السيرة الذاتية","Download CV"],wa:["واتساب","WhatsApp"],call:["اتصال","Call"],copy:["نسخ الرقم","Copy number"],copied:["تم النسخ","Copied"],
send:["إرسال عبر واتساب","Send on WhatsApp"],note:["هيفتح واتساب ورسالتك جاهزة، اضغط إرسال هناك.","WhatsApp opens with your message ready; press send there."],
privacy:["الموقع لا يحفظ بيانات النموذج، والرسالة تُرسل عبر واتساب.","This site stores no form data; messages go through WhatsApp."],
all:["الكل","All"],open:["زيارة الموقع","Visit site"],details:["التفاصيل","Details"],close:["إغلاق","Close"],
fname:["الاسم","Name"],femail:["البريد الإلكتروني","Email"],fsubject:["الموضوع","Subject"],fmessage:["رسالتك","Your message"]};
const STEPS=[["فهم الفكرة","Understanding the idea"],["التخطيط","Planning"],["التصميم","Design"],["التطوير","Development"],["الاختبار","Testing"],["التسليم","Delivery"]];
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),t=k=>T[k][L];
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
const link=(text,href,cls='btn')=>{const a=el('a',text,cls);a.href=href;a.target='_blank';a.rel='noopener';return a};
let L=0,filter=-1;try{L=localStorage.getItem('lang')==='1'?1:0}catch(e){}
const waURL=m=>`https://wa.me/${SITE.intl}?text=${encodeURIComponent(m)}`;
function details(p){const d=$('#detail'),r=el('div','','row'),b=el('button',t('close'),'btn');b.onclick=()=>d.close();if(p.url)r.append(link(t('open'),p.url,'btn gold'));r.append(b);d.replaceChildren(el('h2',p.name),el('p',p.cat[L]),el('p',p.desc[L]),r);d.showModal()}
function projects(){
 const list=SITE.projects.filter(p=>p.on),cats=[...new Set(list.map(p=>p.cat[0]))];
 $('#filters').replaceChildren(...[-1,...cats.keys()].map(i=>{const b=el('button',i<0?t('all'):list.find(p=>p.cat[0]===cats[i]).cat[L],'btn'+(i===filter?' on':''));b.onclick=()=>{filter=i;projects()};return b}));
 $('#projectList').replaceChildren(...list.filter(p=>filter<0||p.cat[0]===cats[filter]).map(p=>{const a=el('article'),r=el('div','','row'),b=el('button',t('details'),'btn');b.onclick=()=>details(p);r.append(b);if(p.url)r.append(link(t('open'),p.url,'btn gold'));const v=el('div','','cover');v.append(el('b',p.cover?p.cover[0]:p.name),el('span',p.cover?p.cover[1]:''));a.append(v,el('h3',p.name),el('p',p.desc[L]),r);if(p.featured){a.className='featured';v.prepend(el('i',L?'★ My strongest work':'★ أقوى أعمالي'))}tilt(a);react(a,p.id);return a}));
}
function render(){
 const h=document.documentElement;h.lang=L?'en':'ar';h.dir=L?'ltr':'rtl';
 all('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 $('#lang').textContent=L?'عربي':'EN';
 ['name','email','subject','message'].forEach(n=>{const f=$(`[name=${n}]`);f.placeholder=t('f'+n);f.setAttribute('aria-label',t('f'+n))});
 $('#aboutText').textContent=SITE.about[L];
 $('#skillList').replaceChildren(...SITE.skills.map(s=>el('li',s[L])));
 projects();
 const sv=SITE.services.filter(s=>s.on);
 $('#services').hidden=$('nav [href="#services"]').hidden=!sv.length;
 $('#serviceList').replaceChildren(...sv.map(s=>{const a=el('article');a.append(el('h3',s.name[L]),el('p',s.desc[L]),link(t('talk'),waURL(SITE.wa[L]+'\n'+s.name[L])));return a}));
 $('#steps').replaceChildren(...STEPS.map(s=>el('li',s[L])));
 $('#wa').href=waURL(SITE.wa[L]);
}
$('#lang').onclick=()=>{L=1-L;try{localStorage.setItem('lang',L)}catch(e){}render()};
$('#phone').textContent=SITE.phone;$('#call').href='tel:+'+SITE.intl;
$('#copy').onclick=async e=>{try{await navigator.clipboard.writeText(SITE.phone);e.target.textContent=t('copied');setTimeout(()=>e.target.textContent=t('copy'),1500)}catch(x){getSelection().selectAllChildren($('#phone'))}};
if(SITE.email){$('#mail').hidden=false;$('#mail').href='mailto:'+SITE.email}
if(SITE.cv){$('#cv').hidden=false;$('#cv').href=SITE.cv}
$('#social').append(...Object.entries(SITE.social).filter(x=>x[1]).map(([n,u])=>link(n,u)));
$('#form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);location.href=waURL(['name','email','subject','message'].map(n=>t('f'+n)+': '+f.get(n)).join('\n'))};
$('#year').textContent=new Date().getFullYear();
const menu=o=>{$('#nav').classList.toggle('open',o);$('#menu').setAttribute('aria-expanded',o)};
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
all('nav a').forEach(a=>a.onclick=()=>menu(false));
addEventListener('scroll',()=>{$('header').classList.toggle('solid',scrollY>20);$('#bar').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%'},{passive:true});
render();
if('IntersectionObserver' in window){
 const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)all('nav a').forEach(a=>a.hash==='#'+e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-45% 0px -50% 0px'});
 const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}));
 all('section').forEach(s=>{spy.observe(s);const h=s.querySelector('h2');h.classList.add('reveal');rv.observe(h)});
}
function tilt(a){a.onpointermove=e=>{const r=a.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;a.style.transform=`perspective(800px) rotateX(${(.5-y)*9}deg) rotateY(${(x-.5)*9}deg)`;a.style.setProperty('--x',x*100+'%');a.style.setProperty('--y',y*100+'%')};a.onpointerleave=a.onpointercancel=()=>a.style.transform=''}
$('.avatar').src=$('#stage img').src;
all('.marquee div').forEach((d,i)=>d.textContent=((i?['OUSA STORE','OMARX AI','WEB DESIGN']:['HTML','CSS','JAVASCRIPT','AI','ROBOTICS']).join(' ✦ ')+' ✦ ').repeat(4));
addEventListener('scroll',()=>$('.giant').style.setProperty('--sy',scrollY*.35+'px'),{passive:true});
if(matchMedia('(pointer:fine)').matches){const u=el('div');u.id='cur';document.body.append(u);addEventListener('pointermove',e=>{u.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;u.classList.toggle('on',!!e.target.closest('a,button,article,#stage'))})}
// صورتك من آلاف النقاط + حلقات ذهبية حواليك
(async()=>{const st=$('#stage'),img=st.querySelector('img'),c=$('#gl');
try{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)throw 0;
 await img.decode();
 const W=170,H=212,o=el('canvas');o.width=W;o.height=H;const x=o.getContext('2d');x.drawImage(img,0,0,W,H);
 const d=x.getImageData(0,0,W,H).data,P=[],A=[],K=[],S=[],rnd=s=>(Math.random()-.5)*s,arr=(v,s)=>new THREE.Float32BufferAttribute(v,s);
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=(j*W+i)*4;if(d[k+3]<128)continue;P.push((i+.5)/W-.5,(.5-(j+.5)/H)*1.25,0);A.push(rnd(3),rnd(3),rnd(2.5));K.push(d[k]/255,d[k+1]/255,d[k+2]/255);S.push(Math.random())}
 const R=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:true}),sc=new THREE.Scene(),C=new THREE.PerspectiveCamera(30,.8,.1,20);
 const g=new THREE.BufferGeometry();g.setAttribute('position',arr(P,3));g.setAttribute('start',arr(A,3));g.setAttribute('tint',arr(K,3));g.setAttribute('seed',arr(S,1));
 const U={p:{value:0},t:{value:0},size:{value:1},m:{value:new THREE.Vector2(9,9)},fade:{value:1}};
 const pts=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,
 vertexShader:`attribute vec3 start,tint;attribute float seed;uniform float p,t,size;uniform vec2 m;varying vec3 v;
 void main(){float e=clamp(p*1.8-seed*.8,0.,1.);e=e*e*(3.-2.*e);vec3 q=mix(start,position,e);q.z+=sin(t*1.5+seed*30.)*.01;
 vec2 d=q.xy-m;float f=1.-smoothstep(0.,.25,length(d));q.xy+=normalize(d+.0001)*f*.14;q.z+=f*.3;
 vec4 mv=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*mv;gl_PointSize=size*3.03/-mv.z;v=mix(vec3(.95,.8,.36),tint,e);}`,
 fragmentShader:`uniform float fade;varying vec3 v;void main(){if(length(gl_PointCoord-.5)>.6)discard;gl_FragColor=vec4(v,fade);}`}));
 pts.frustumCulled=false;
 const tex=new THREE.Texture(img);tex.minFilter=THREE.LinearFilter;tex.needsUpdate=true;
 const ph=new THREE.Mesh(new THREE.PlaneGeometry(1,1.25),new THREE.MeshBasicMaterial({map:tex,transparent:true,opacity:0,alphaTest:.01}));ph.position.z=-.004;
 const sun=new THREE.DirectionalLight(0xfff2cc,1.2);sun.position.set(2,3,4);sc.add(ph,pts,sun,new THREE.AmbientLight(0xffffff,.55));
 const gold=new THREE.MeshStandardMaterial({color:0xd4af37,metalness:.6,roughness:.2,emissive:0x332604});
 const rings=[[.6,1.32,.2,-.24],[.66,1.8,-.3,-.08]].map(([r,rx,ry,y])=>{const w=new THREE.Group(),q=new THREE.Group();w.rotation.set(rx,ry,0);w.position.y=y;q.add(new THREE.Mesh(new THREE.TorusGeometry(r,.004,8,120),gold));
  for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.OctahedronGeometry(.024),gold);s.position.set(Math.cos(i*2.1)*r,Math.sin(i*2.1)*r,0);q.add(s)}w.add(q);sc.add(w);return q});
 const dg=new THREE.BufferGeometry();dg.setAttribute('position',arr(Array.from({length:600},()=>rnd(2.2)),3));
 const dust=new THREE.Points(dg,new THREE.PointsMaterial({color:0xf2d675,size:.008}));sc.add(dust);
 const size=()=>{const r=Math.min(devicePixelRatio,1.75);R.setPixelRatio(r);R.setSize(c.clientWidth,c.clientHeight,false);U.size.value=st.clientWidth/W*r*1.3};size();addEventListener('resize',size);
 let held=0,px=0,py=0,mx=0,my=0,t0;
 const aim=e=>{const r=st.getBoundingClientRect();px=(e.clientX-r.left)/r.width-.5;py=(.5-(e.clientY-r.top)/r.height)*1.25};
 st.onpointerenter=st.onpointerdown=e=>{held=1;aim(e)};st.onpointermove=aim;st.onpointerleave=st.onpointercancel=()=>held=0;
 addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
 img.style.opacity=0;
 const loop=ms=>{requestAnimationFrame(loop);const r=st.getBoundingClientRect();if(r.bottom<-100)return;if(window.introDone!==false)t0??=ms;
  const gone=Math.min(1,Math.max(0,(scrollY-60)/(r.height*.8))),p=Math.min(1,(ms-(t0??ms))/2800)*(1-gone),s=ms/1000,o=ph.material;
  U.p.value=p;U.t.value=s;U.m.value.set(held?px:9,held?py:9);
  o.opacity+=((p>.98&&!held?1:0)-o.opacity)*.06;U.fade.value=1-o.opacity;
  rings.forEach((q,i)=>q.rotation.z=s*(i?-.25:.35));dust.rotation.y=s*.05;
  C.position.set(mx*.25,-my*.15,3.032);C.lookAt(0,0,0);R.render(sc,C)};
 requestAnimationFrame(loop);
}catch(e){c.hidden=true}})();

// رياكشنات وفتحة سينمائية
function react(card,id){const d=el('div','','reacts'),key='react:'+id;let mine='';try{mine=localStorage.getItem(key)||''}catch(e){}
 const paint=()=>[...d.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.emo===mine));
 ['❤️','🔥','😍','👏'].forEach(x=>{const b=el('button',x);b.type='button';b.dataset.emo=x;b.onclick=()=>{mine=mine===x?'':x;try{localStorage.setItem(key,mine)}catch(e){}paint()};d.append(b)});
 paint();card.append(d)}
(()=>{const o=$('#opening'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!o||calm){o&&o.remove();window.introDone=true}else{window.introDone=false;let done=false;
 const end=()=>{if(done)return;done=true;o.classList.add('out');window.introDone=true;setTimeout(()=>o.remove(),1100)};
 const num=o.querySelector('.num'),count=()=>{num.textContent=Math.min(100,Math.round(performance.now()/32));if(!done)requestAnimationFrame(count)};count();
 o.onclick=end;setTimeout(end,Math.max(1200,3300-performance.now()))}
if(calm)return;
const fly=(x,y,list,n,spread)=>{for(let i=0;i<n;i++){const e=el('i',list[i%list.length],'fx');e.style.left=x+'px';e.style.top=y+'px';document.body.append(e);const g=Math.random()*6.28,d=spread*(.3+Math.random());
 e.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(${Math.cos(g)*d}px,${Math.sin(g)*d-70}px) rotate(${Math.random()*360}deg) scale(1.4)`,opacity:0}],{duration:700+Math.random()*700,easing:'cubic-bezier(.1,.8,.3,1)'}).onfinish=()=>e.remove()}};
const vibe=v=>{try{navigator.vibrate&&navigator.vibrate(v)}catch(e){}};
document.addEventListener('click',e=>{let x=e.clientX,y=e.clientY;if(!x&&!y){const r=e.target.getBoundingClientRect();x=r.left+r.width/2;y=r.top+r.height/2}
 const b=e.target.closest('[data-emo]');if(b){if(b.getAttribute('aria-pressed')==='true'){fly(x,y,[b.dataset.emo],16,120);vibe(30)}return}
 fly(x,y,['✦','•','✧'],10,60);if(e.target.closest('a,button'))vibe(10)});
const party=el('button','🎉','party');party.setAttribute('aria-label','🎉');document.body.append(party);
party.onclick=e=>{e.stopPropagation();vibe([30,40,60]);for(let i=0;i<6;i++)setTimeout(()=>fly(innerWidth*Math.random(),innerHeight*(.15+Math.random()*.6),['❤️','🔥','😍','✨','🚀','👑'],12,130),i*170)};
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach((x,i)=>{if(!x.isIntersecting)return;io.unobserve(x.target);x.target.animate([{opacity:0,transform:`translateX(${i%2?60:-60}px) scale(.85)`},{opacity:1,transform:'none'}],{duration:700,delay:i*70,easing:'cubic-bezier(.2,1.4,.4,1)',fill:'backwards'})}));
 all('#skillList li,#projectList article,#serviceList article,#steps li').forEach(n=>io.observe(n))}
})();
