/* Somdaka branches: cards + map (used on index.html and branches.html) */
(function(){
var HRS='Monday - Friday: 8am - 5pm, Saturday: 8am - 5pm';
var B=[
{n:'Mangweni Branch',h:1,a:'1 Msibi Street, Emmangweni Section, Tembisa',p:['+27 11 920 2002','+27 82 056 1219'],e:'info@somdaka.co.za'},
{n:'Sangweni Branch',a:'318 Benjamin Ntihale Street, Tembisa',p:['+27 11 920 2002']},
{n:'Ndulweni Branch',a:'127 George Nyanga Dr, Endulweni, Tembisa',p:['+27 11 920 2002']},
{n:'Kaalfontein Branch',a:'2688 Angelfish Street, Kaalfontein, Midrand',p:['+27 11 920 2002']},
{n:'Daveyton Branch',a:'10049 Eiselen St, Daveyton, Benoni',p:['+27 101 097 640']},
{n:'Westonaria Branch',a:'44 Thusanang Street, Simunye Section, Westonaria',p:['+27 11 920 2002']}];
var G=[['#17766f','#3fb3a8'],['#7b4a95','#c27ab8'],['#c27a12','#e8b04a'],['#1b4d52','#5fa8a0'],['#b5521b','#e69a3c'],['#2f5f8a','#7fb1d9']];
var ICON='<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M20 66V30L60 8l40 22v36z" fill="rgba(255,255,255,.22)"/><path d="M14 32L60 5l46 27" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="50" y="42" width="20" height="24" rx="3" fill="rgba(255,255,255,.55)"/><circle cx="60" cy="26" r="6" fill="#fff"/></svg>';
function tel(p){return 'tel:'+p.replace(/[^+\d]/g,'')}
function q(b){return encodeURIComponent(b.a+', South Africa')}
function card(b,i){
 return '<article class="bcard card" data-i="'+i+'"><div class="bimg" style="background:linear-gradient(135deg,'+G[i%6][0]+','+G[i%6][1]+')">'+ICON+(b.h?'<span class="bbadge">Head Office</span>':'')+'</div><div class="bb"><h3>'+b.n+'</h3><p class="ba">\uD83D\uDCCD '+b.a+'</p>'
 +b.p.map(function(p){return '<p><a href="'+tel(p)+'">'+p+'</a></p>'}).join('')
 +(b.e?'<p><a href="mailto:'+b.e+'">'+b.e+'</a></p>':'')
 +'<p class="bh">'+HRS+'</p><div class="bbtns"><button type="button" class="btn btn-wa">Show on map</button><a class="btn btn-ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='+q(b)+'">Directions</a></div></div></article>';
}
document.querySelectorAll('[data-branches]').forEach(function(host){
 var grid=host.querySelector('.bgrid'),map=host.querySelector('.bmap'),open=host.querySelector('.bopen'),none=host.querySelector('.bnone'),cur=0,page=host.dataset.branches==='page';
 function mark(){[].forEach.call(grid.children,function(c){c.classList.toggle('on',+c.dataset.i===cur)})}
 function show(i){cur=i;var b=B[i];map.src='https://maps.google.com/maps?q='+q(b)+'&z=16&output=embed';open.href='https://www.google.com/maps/search/?api=1&query='+q(b);open.textContent='Open '+b.n+' in Google Maps';mark()}
 function draw(f){f=(f||'').toLowerCase().trim();var h='';B.forEach(function(b,i){if(!f||(b.n+' '+b.a).toLowerCase().indexOf(f)>-1)h+=card(b,i)});grid.innerHTML=h;if(none)none.hidden=!!h;mark()}
 grid.addEventListener('click',function(e){var c=e.target.closest('.bcard');if(!c||e.target.closest('a'))return;show(+c.dataset.i);if(page||window.innerWidth<900)host.querySelector('.bmapbox').scrollIntoView({behavior:'smooth',block:'center'})});
 var s=document.getElementById('bs');if(s&&page)s.addEventListener('input',function(){draw(s.value)});
 draw();show(0);
});
})();
