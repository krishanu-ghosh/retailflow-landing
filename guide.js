/* Shared by business-guide.html and user-manual.html. */
(function(){
  var toggle=document.getElementById('navToggle'), nav=document.getElementById('guideNav');
  function setNav(open){
    document.body.classList.toggle('nav-open',open);
    toggle.setAttribute('aria-expanded',String(open));
  }
  toggle.addEventListener('click',function(){setNav(!document.body.classList.contains('nav-open'));});
  document.getElementById('navBackdrop').addEventListener('click',function(){setNav(false);});
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&document.body.classList.contains('nav-open')){setNav(false);toggle.focus();}
  });
  var links=Array.prototype.slice.call(nav.querySelectorAll('nav a'));
  links.forEach(function(a){a.addEventListener('click',function(){setNav(false);});});

  /* Find: filters the contents list and opens the groups that match. */
  var find=document.getElementById('navFind'), none=document.getElementById('navNone');
  var groups=Array.prototype.slice.call(nav.querySelectorAll('details'));
  find.addEventListener('input',function(){
    var q=find.value.trim().toLowerCase(), any=false;
    links.forEach(function(a){
      var hit=!q||a.textContent.toLowerCase().indexOf(q)>-1;
      a.hidden=!hit; if(hit)any=true;
    });
    groups.forEach(function(d){
      var hit=!!d.querySelector('a:not([hidden])');
      d.hidden=!hit; d.open=!!q&&hit;
    });
    /* Keep a chapter's name above whatever matched inside it. */
    var hit=false;
    Array.prototype.slice.call(nav.querySelector('nav').children).reverse().forEach(function(el){
      if(el.classList.contains('lvl1')){if(hit)el.hidden=false; hit=false;}
      else if(!el.hidden)hit=true;
    });
    none.hidden=any;
  });

  /* Mark the part being read. */
  var byId={}; links.forEach(function(a){byId[a.getAttribute('href').slice(1)]=a;});
  var heads=Array.prototype.filter.call(document.querySelectorAll('main [id]'),function(h){return byId[h.id];});
  var current, waiting=false;
  function mark(){
    waiting=false;
    var lo=0, hi=heads.length-1, at=-1;
    while(lo<=hi){var mid=(lo+hi)>>1; if(heads[mid].getBoundingClientRect().top<140){at=mid;lo=mid+1;}else hi=mid-1;}
    var a=at<0?null:byId[heads[at].id];
    if(a===current)return;
    if(current)current.removeAttribute('aria-current');
    current=a;
    if(!a)return;
    a.setAttribute('aria-current','true');
    if(find.value)return;
    var d=a.closest('details');
    groups.forEach(function(g){g.open=g===d;});
    var top=a.offsetTop;
    if(top<nav.scrollTop+80||top>nav.scrollTop+nav.clientHeight-80)nav.scrollTop=top-nav.clientHeight/2;
  }
  addEventListener('scroll',function(){if(!waiting){waiting=true;requestAnimationFrame(mark);}},{passive:true});
  mark();

  /* Column names on each cell, so tables can restack as cards on phones. */
  document.querySelectorAll('.table-scroll table').forEach(function(t){
    var names=Array.prototype.map.call(t.querySelectorAll('thead th'),function(th){return th.textContent.trim();});
    t.setAttribute('role','table');
    t.querySelectorAll('thead,tbody').forEach(function(g){g.setAttribute('role','rowgroup');});
    t.querySelectorAll('tr').forEach(function(r){r.setAttribute('role','row');});
    t.querySelectorAll('th').forEach(function(h){h.setAttribute('role','columnheader');});
    t.querySelectorAll('tbody tr').forEach(function(r){
      Array.prototype.forEach.call(r.children,function(c,i){
        c.setAttribute('role','cell');
        if(names[i])c.setAttribute('data-label',names[i]);
      });
    });
  });
})();
