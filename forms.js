/* Presentation request form: sends the details to Somdaka on WhatsApp */
(function(){
var f=document.getElementById('prf');if(!f)return;
f.addEventListener('submit',function(e){
 e.preventDefault();
 if(!f.reportValidity())return;
 function v(n){return (f.elements[n].value||'').trim()}
 var L=['Free presentation request','Group: '+v('group'),'Name: '+v('name'),'Role: '+v('role'),'Mobile: '+v('mobile'),'Town: '+v('town'),'Venue: '+v('venue')];
 if(v('email'))L.push('Email: '+v('email'));
 if(v('members'))L.push('Approx. members: '+v('members'));
 if(v('date'))L.push('Preferred date: '+v('date'));
 if(v('time'))L.push('Preferred time: '+v('time'));
 if(v('questions'))L.push('Questions: '+v('questions'));
 window.open('https://wa.me/27820561219?text='+encodeURIComponent(L.join('\n')),'_blank','noopener');
 var m=document.getElementById('prm');
 m.textContent='Thank you. WhatsApp should open with your request ready to send. If it does not, call +27 11 920 2002 and we will take it from there.';
 m.hidden=false;m.scrollIntoView({behavior:'smooth',block:'nearest'});
});
})();
