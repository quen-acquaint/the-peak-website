// Shared by every page.
// Menu page: one section at a time, each with its own link (menu.html#rice, menu.html#noodles ...).
function tab(){
  var box=document.querySelector('.panels');if(!box)return;
  box.classList.add('js');
  // A link can point at a section (menu.html#rice) or at something inside one (menu.html#lunch).
  var id=(location.hash||'').slice(1),el=id&&document.getElementById(id),on=el&&el.closest('.panel');
  if(!on||!box.contains(on)){on=box.querySelector('.panel[data-first]')||box.querySelector('.panel');el=null;}
  box.querySelectorAll('.panel').forEach(function(p){p.classList.toggle('on',p===on);});
  document.querySelectorAll('#tabs a').forEach(function(a){
    if(a.getAttribute('href')==='#'+on.id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
  });
  if(el&&el!==on)el.scrollIntoView();
}
function init(){
  try{
    var p=new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Sydney',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date());
    var h=0,m=0;p.forEach(function(x){if(x.type==='hour')h=+x.value;if(x.type==='minute')m=+x.value;});
    var t=h*60+m,open=t>=690&&t<1260,s=document.getElementById('status');
    if(s)s.textContent=open?'open now until 9pm':(t<690?'opens 11:30am':'closed now, opens 11:30am tomorrow');
    document.querySelectorAll('[data-from]').forEach(function(li){
      if(t>=+li.dataset.from&&t<+li.dataset.to)li.classList.add('now');
    });
  }catch(e){}
  tab();
  var v=document.getElementById('reel');
  if(v&&window.matchMedia('(prefers-reduced-motion:reduce)').matches){v.removeAttribute('autoplay');v.pause();}
}
init();
window.addEventListener('hashchange',tab);
