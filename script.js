/* shared drawing helpers */
function P(x,y,s,c){return '<circle cx="'+x+'" cy="'+(y-64*s)+'" r="'+9*s+'" fill="'+c+'"/><rect x="'+(x-12*s)+'" y="'+(y-54*s)+'" width="'+24*s+'" height="'+54*s+'" rx="'+10*s+'" fill="'+c+'"/>'}
function H(a,b,y,c){return '<path d="M'+a+' '+y+'L'+b+' '+y+'" stroke="'+c+'" stroke-width="5" stroke-linecap="round"/>'}
function fam(x,c,k,y){var a=[[0,1],[42,.6],[76,.72],[118,1]],s='';a.forEach(function(q,i){s+=P(x+q[0]*k,y,q[1]*k,c);if(i)s+=H(x+(a[i-1][0]+11)*k,x+(q[0]-11)*k,y-30*k,c)});return s}
function pair(x,c,k,y){return P(x,y,k,c)+P(x+44*k,y,.6*k,c)+H(x+10*k,x+38*k,y-28*k,c)}
function tree(x,y,k,c){return '<rect x="'+(x-6*k)+'" y="'+(y-120*k)+'" width="'+12*k+'" height="'+120*k+'" fill="'+c+'"/><circle cx="'+x+'" cy="'+(y-140*k)+'" r="'+40*k+'" fill="'+c+'"/><circle cx="'+(x-30*k)+'" cy="'+(y-118*k)+'" r="'+28*k+'" fill="'+c+'"/><circle cx="'+(x+30*k)+'" cy="'+(y-118*k)+'" r="'+28*k+'" fill="'+c+'"/>'}
/* Somdaka Funeral Services: site behaviour */
try{(function(){
var s={spouse:0,kids:0,ext:0},max={spouse:1,kids:9,ext:9};
var amt=document.getElementById('amt');if(!amt)return;
function fmt(n){return 'R'+n.toLocaleString('en-ZA').replace(/\s/g,',')}
function total(){return s.spouse+s.kids+s.ext}
function render(){
 var c=document.getElementById('circle'),h='<span class="dot you" title="You">You</span>';
 for(var i=0;i<s.spouse;i++)h+='<span class="dot" title="Spouse">S</span>';
 for(i=0;i<s.kids;i++)h+='<span class="dot" title="Child">C</span>';
 for(i=0;i<s.ext;i++)h+='<span class="dot" title="Family">F</span>';
 c.innerHTML=h;
 for(var k in s)document.getElementById('o-'+k).textContent=s[k];
 document.getElementById('amtv').textContent=fmt(+amt.value);
 var t=total();
 document.getElementById('count').textContent=t?('Covering you and '+t+(t===1?' dependant':' dependants')+'. Up to 9 allowed.'):'Covering you only. Up to 9 dependants allowed.';
 var m='Hi Somdaka, I’d like funeral cover of '+fmt(+amt.value)+' for myself'+(t?' and '+t+' dependant'+(t>1?'s':'')+' (spouse: '+s.spouse+', children: '+s.kids+', parents/extended: '+s.ext+')':'')+'. Please send me a quote.';
 document.getElementById('send').href='https://wa.me/27820561219?text='+encodeURIComponent(m);
}
document.querySelectorAll('.step button').forEach(function(b){
 b.addEventListener('click',function(){
  var k=b.dataset.k,d=+b.dataset.d,n=s[k]+d;
  if(n<0||n>max[k]||total()+d>9)return;
  s[k]=n;render();
 });
});
amt.addEventListener('input',render);
render();
})()}catch(e){console.error(e)}

try{(function(){
var SC=[
{c:['#1b3a4b','#8a5560','#f0b45a'],sx:800,sy:390,sr:70,sc:'#ffd98a',h:['#2f5058','#21404a','#10282e'],dv:1,f:fam(560,'#0b1c20',1.5,505),m:['#c27a12','#e8b04a'],w:['When the worst happens, your family','shouldn’t have to find the money.','Funeral cover for the people you love, arranged from your phone in minutes. No branch visit, no paperwork queue.'],t:'A new day, and a family looked after'},
{c:['#0f2a30','#1c6b66','#9bd8cc'],sx:290,sy:190,sr:54,sc:'#f3fbf8',h:['#2a7f78','#1c615c','#0f3d3f'],dv:1,f:pair(650,'#0b2326',1.5,505),m:['#17766f','#3fb3a8'],w:['Peace of mind for','every person you love.','Cover yourself and up to 9 dependants on one policy, with cover up to R50,000.'],t:'Peace of mind, whatever tomorrow brings'},
{c:['#1a1838','#6b3f6e','#e08a5a'],sx:930,sy:430,sr:80,sc:'#ffb27a',h:['#3c2650','#2a1b3e','#160f26'],f:tree(470,505,1.5,'#150e22')+P(580,505,1.6,'#150e22'),m:['#7b4a95','#c27ab8'],w:['You don’t have to face','the hardest night alone.','Call us when you need help. We’ll guide your family through every step, with care.'],t:'Comfort in the hardest evenings'},
{c:['#05080c','#120d09','#2a1a08'],candle:1,h:['#17120d','#0f0b08','#080605'],m:['#b5521b','#e69a3c'],w:['Honour the life.','Protect the family it leaves behind.','Plan ahead with funeral cover up to R50,000, and arrange it from your phone.'],t:'A light that stays with your family'}];
var hp=['M0 470C200 420 380 455 560 432S900 400 1200 450V600H0Z','M0 510C220 470 420 520 640 490S1000 450 1200 500V600H0Z','M0 560C260 530 520 570 760 545S1050 525 1200 550V600H0Z'];
function build(o,i){
 var s='<svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g'+i+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+o.c[0]+'"/><stop offset=".6" stop-color="'+o.c[1]+'"/><stop offset="1" stop-color="'+o.c[2]+'"/></linearGradient><radialGradient id="r'+i+'"><stop offset="0" stop-color="'+(o.sc||'#ffb54a')+'" stop-opacity=".75"/><stop offset="1" stop-color="'+(o.sc||'#ffb54a')+'" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="600" fill="url(#g'+i+')"/>';
 if(o.sr)s+='<circle cx="'+o.sx+'" cy="'+o.sy+'" r="'+o.sr*3.4+'" fill="url(#r'+i+')"/><circle cx="'+o.sx+'" cy="'+o.sy+'" r="'+o.sr+'" fill="'+o.sc+'"/>';
 if(o.candle){for(var k=0;k<46;k++)s+='<circle cx="'+(k*197%1200)+'" cy="'+(k*83%330)+'" r="'+(1+k%3*.6)+'" fill="#fff" opacity=".'+(3+k%5)+'"/>';
  s+='<circle cx="860" cy="340" r="300" fill="url(#r'+i+')"/><rect x="840" y="380" width="40" height="120" rx="5" fill="#efe3c8"/><g class="flame"><path d="M860 318C846 340 848 368 860 376C872 368 874 340 860 318Z" fill="#ffcf5a"/></g>';}
 if(o.dv)s+='<g class="dv" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M300 180q12-14 24 0q12-14 24 0"/><path d="M360 140q9-10 18 0q9-10 18 0"/><path d="M250 120q8-9 16 0q8-9 16 0"/></g>';
 o.h.forEach(function(c,j){if(j===1&&o.f)s+=o.f;s+='<path d="'+hp[j]+'" fill="'+c+'"/>'});
 return s+'</svg>';
}
var box=document.getElementById('scenes'),dots=document.getElementById('dots'),cap=document.getElementById('cap'),pp=document.getElementById('pp'),els=[],bs=[],cur=0,tm=null;if(!box)return;
SC.forEach(function(o,i){
 var d=document.createElement('div');d.className='scene';d.innerHTML=build(o,i);d.style.transform=i?'translateX(100%)':'none';box.appendChild(d);els.push(d);
 var b=document.createElement('button');b.type='button';b.className='sd';b.setAttribute('aria-label','Show scene '+(i+1)+': '+o.t);b.onclick=function(){go(i);restart()};dots.appendChild(b);bs.push(b);
});
var fst=1;function sw(){var o=SC[cur],a=document.getElementById('hl'),b=document.getElementById('hs');a.innerHTML=o.w[0]+' <span class="gold">'+o.w[1]+'</span>';b.textContent=o.w[2]}
function ui(){bs.forEach(function(b,i){b.classList.toggle('on',i===cur)});var o=SC[cur],r=document.documentElement.style,a=document.getElementById('hl'),b2=document.getElementById('hs');cap.textContent=o.t;r.setProperty('--mood',o.m[0]);r.setProperty('--mood2',o.m[1]);if(fst){fst=0;sw()}else{a.classList.add('fx');b2.classList.add('fx');setTimeout(function(){sw();a.classList.remove('fx');b2.classList.remove('fx')},380)}}
function go(n){if(n===cur)return;var a=els[cur],b=els[n];b.style.transition='none';b.style.transform='translateX(100%)';void b.offsetWidth;b.style.transition='';a.style.transform='translateX(-100%)';b.style.transform='none';cur=n;ui()}
function start(){tm=setInterval(function(){go((cur+1)%SC.length)},6500);pp.textContent='❚❚';pp.setAttribute('aria-label','Pause slideshow')}
function stop(){clearInterval(tm);tm=null;pp.textContent='▶';pp.setAttribute('aria-label','Play slideshow')}
function restart(){if(tm){stop();start()}}
pp.onclick=function(){tm?stop():start()};
ui();
var fit=function(){var a=document.getElementById('hl'),b=document.getElementById('hs');a.style.minHeight=b.style.minHeight='0';var ha=0,hb=0;SC.forEach(function(o){a.innerHTML=o.w[0]+' <span class="gold">'+o.w[1]+'</span>';b.textContent=o.w[2];ha=Math.max(ha,a.offsetHeight);hb=Math.max(hb,b.offsetHeight)});a.style.minHeight=ha+'px';b.style.minHeight=hb+'px';sw()};
fit();addEventListener('resize',function(){clearTimeout(window.__ft);window.__ft=setTimeout(fit,200)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
if(window.matchMedia('(prefers-reduced-motion:reduce)').matches)stop();else start();
document.querySelectorAll('.card,blockquote').forEach(function(el){el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')})});
})()}catch(e){console.error(e)}

try{(function(){
var n=0;
function pan(b,sun,g,body){n++;return '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="q'+n+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+b[0]+'"/><stop offset=".55" stop-color="'+b[1]+'"/><stop offset="1" stop-color="'+b[2]+'"/></linearGradient></defs><rect width="400" height="500" fill="url(#q'+n+')"/><circle cx="'+sun[0]+'" cy="'+sun[1]+'" r="'+sun[2]+'" fill="'+sun[3]+'" opacity=".95"/>'+body+'<path d="M0 410C120 392 260 420 400 396V500H0Z" fill="'+g+'"/></svg>'}
var c1='#0b1c20',c2='#150e22',c3='#06201f',c4='#2a1a0a';
var fl='';for(var i=0;i<7;i++)fl+='<circle cx="'+(168+i*7)+'" cy="'+(372+i%3*6)+'" r="4" fill="#f3d68f"/>';
var G=[
['Standing together','Families lean on each other. We stand beside them.',pan(['#1b3a4b','#a9606a','#f4c06a'],[290,300,60,'#ffe2a0'],c1,fam(70,c1,2.1,430))],
['Grief, held','No one should carry the first night alone.',pan(['#1a1838','#6b3f6e','#e08a5a'],[120,250,46,'#ffc58f'],c2,P(170,430,2.3,c2)+P(214,430,2.15,c2))],
['Remembering','A life honoured the way your family wants.',pan(['#07181b','#0e3a3c','#1f6b6a'],[300,110,34,'#f2fbf8'],c3,tree(300,430,2.2,c3)+P(130,430,2.3,c3)+fl)],
['Carrying on','Strength grows quietly, one day at a time.',pan(['#3a2a14','#c98b3c','#ffe0a0'],[200,300,90,'#fff3cf'],c4,pair(140,c4,2.2,430))]];
var galEl=document.getElementById('gal');if(galEl)galEl.innerHTML=G.map(function(g){return '<figure class="pic" role="img" aria-label="Illustration: '+g[0]+'">'+g[2]+'<figcaption><b>'+g[0]+'</b><span>'+g[1]+'</span></figcaption></figure>'}).join('');
var q=document.getElementById('qt');
if(q&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 var box=q.parentNode,orig=[].slice.call(q.children),x=0,last=0,paused=false;
 q.style.animation='none';
 var tw=function(){var w=0;[].forEach.call(q.children,function(c){w+=c.offsetWidth+18});return w};
 var fill=function(){var g=0;while(tw()<box.offsetWidth*2+500&&g++<12)orig.forEach(function(o){var c=o.cloneNode(true);c.setAttribute('aria-hidden','true');q.appendChild(c)})};
 var tick=function(t){var dt=Math.min(.05,((t-last)/1000)||0);last=t;
  if(!paused){x-=55*dt;var f=q.firstElementChild,w=f.offsetWidth+18;while(-x>=w){x+=w;q.appendChild(f);f=q.firstElementChild;w=f.offsetWidth+18}q.style.transform='translate3d('+x+'px,0,0)'}
  requestAnimationFrame(tick)};
 fill();addEventListener('resize',fill);
 box.addEventListener('mouseenter',function(){paused=true});box.addEventListener('mouseleave',function(){paused=false});
 box.addEventListener('focusin',function(){paused=true});box.addEventListener('focusout',function(){paused=false});
 requestAnimationFrame(tick)}
var hd=document.querySelector('header.top'),ug=document.querySelector('.urgent'),sb=document.getElementById('scenes');
function sc(){var y=window.scrollY,m=document.documentElement.scrollHeight-innerHeight;hd.style.setProperty('--ht',Math.max(12,(ug?ug.offsetHeight+10:12)-y)+'px');hd.classList.toggle('on',y>30);var ac='';document.querySelectorAll('header nav a').forEach(function(a){var hf=a.getAttribute('href'),s=hf.charAt(0)=='#'&&document.querySelector(hf);if(s&&s.getBoundingClientRect().top<innerHeight*.4)ac=a.getAttribute('href')});document.querySelectorAll('header nav a').forEach(function(a){a.classList.toggle('act',a.getAttribute('href')===ac)});hd.style.setProperty('--p',m>0?Math.min(1,y/m):0);if(sb)sb.style.transform='translateY('+Math.min(y*.15,80)+'px)'}
addEventListener('scroll',function(){requestAnimationFrame(sc)},{passive:true});addEventListener('resize',sc);sc();
function cnt(){}
var els=document.querySelectorAll('section h2,.lead,.card,.steps li,.check li,.pic,.stats,.finder');els.forEach(function(e){e.classList.add('rv')});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var e=x.target;e.classList.add('in');io.unobserve(e);setTimeout(function(){e.classList.remove('rv','in')},1000);e.querySelectorAll&&e.querySelectorAll('[data-n]').forEach(cnt)}})},{threshold:.15});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.remove('rv')});document.querySelectorAll('[data-n]').forEach(cnt)}
var st=document.querySelector('.steps');if(st){if('IntersectionObserver' in window){new IntersectionObserver(function(es,o){if(es[0].isIntersecting){st.classList.add('go');o.disconnect()}},{threshold:.45}).observe(st)}else st.classList.add('go')}
})()}catch(e){console.error(e)}

try{(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var S='fill="#fff" stroke="#9db4b0" stroke-width="1.2" stroke-linejoin="round"',W='<path d="M44 28C40 14 30 4 16 3C22 12 26 22 34 32Z" '+S+'/>';
var d=document.createElement('div');d.className='dove';d.setAttribute('aria-hidden','true');
d.innerHTML='<svg viewBox="0 0 80 60"><g class="wing far" opacity=".85">'+W+'</g><path d="M20 30L3 24L6 32L3 40L21 36Z" '+S+'/><ellipse cx="40" cy="32" rx="22" ry="11" '+S+'/><circle cx="62" cy="24" r="7" '+S+'/><g class="wing">'+W+'</g><path d="M68 23L75 25L68 27Z" fill="#e0a43a"/><circle cx="64" cy="22" r="1.3" fill="#12262b"/><path d="M36 43V52M44 43V52" stroke="#d98f6a" stroke-width="2" stroke-linecap="round"/></svg>';
document.body.appendChild(d);
var sv=d.firstChild,busy=false;
function face(f,s,ms){sv.style.transition='transform '+(ms||0)+'ms';sv.style.transform='scale('+f*s+','+s+')'}
function go(x,y,ms,e){d.style.transition=ms?'transform '+ms+'ms '+e+',opacity .6s':'opacity .6s';d.style.transform='translate('+x+'px,'+y+'px)'}
function pick(){var L=[].filter.call(document.querySelectorAll('.card,.finder,.stats,blockquote,.tile,.pic,.check li,.steps li,details'),function(e){var r=e.getBoundingClientRect();return r.width>130&&r.top>110&&r.top<innerHeight-90&&r.left>=0&&r.right<=innerWidth});return L[Math.floor(Math.random()*L.length)]}
function cycle(){
 if(busy||document.hidden)return;var t=pick();if(!t)return;busy=true;
 var r=t.getBoundingClientRect(),sx=scrollX,sy=scrollY,tx=sx+r.left+10+Math.random()*(r.width-84),ty=sy+r.top-41,dir=Math.random()<.5?-1:1;
 var x0=Math.max(sx+10,Math.min(sx+innerWidth-74,tx-dir*(200+Math.random()*120))),y0=Math.max(sy+100,ty-110-Math.random()*60),f=x0<tx?1:-1;
 d.classList.add('fly');d.style.transition='none';d.style.opacity=0;d.style.transform='translate('+x0+'px,'+y0+'px)';face(f,.15,0);void d.offsetWidth;
 d.style.opacity=1;face(f,1,600);
 setTimeout(function(){go(tx,ty,1700,'cubic-bezier(.4,0,.2,1)')},500);
 setTimeout(function(){d.classList.remove('fly')},2200);
 setTimeout(function(){
  var fa=Math.random()<.5?-1:1;face(fa,1,300);d.classList.add('fly');
  go(fa>0?scrollX+innerWidth+60:scrollX-130,scrollY-90,2300,'cubic-bezier(.5,0,.9,.6)');
  setTimeout(function(){d.style.opacity=0},1800);
  setTimeout(function(){d.classList.remove('fly');busy=false},2500);
 },7200);
}
setTimeout(cycle,3500);setInterval(cycle,10000);
})()}catch(e){console.error(e)}

/* Stats counters: count one by one, each from 0 to its target, once per page load */
try{(function(){
var box=document.querySelector('.stats');if(!box)return;
var els=[].slice.call(box.querySelectorAll('[data-n]'));
function fmt(e,v){var d=+e.dataset.d||0;return (e.dataset.p||'')+(d?v.toFixed(d):Math.round(v).toLocaleString('en-US'))+(e.dataset.s||'')}
if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
els.forEach(function(e){e.textContent=fmt(e,0)});
function run(e,done){var t=+e.dataset.n,t0=null;function f(ts){t0=t0||ts;var k=Math.min(1,(ts-t0)/1700);e.textContent=fmt(e,k>=1?t:t*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f);else setTimeout(done,250)}requestAnimationFrame(f)}
function seq(i){if(i<els.length)run(els[i],function(){seq(i+1)})}
var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();seq(0)}},{threshold:.5});
io.observe(box);
})()}catch(e){console.error(e)}

/* FAQ topic tabs */
try{(function(){
var t=document.querySelectorAll('.ftab');if(!t.length)return;
t.forEach(function(b){b.addEventListener('click',function(){t.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on})})});
})()}catch(e){console.error(e)}
