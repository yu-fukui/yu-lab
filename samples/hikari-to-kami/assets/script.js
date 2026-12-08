// 小さな動き：スマホのメニュー開閉、予約ページで選んだ体験を表示
(function(){
  var btn=document.querySelector('.menu-toggle'), nav=document.getElementById('mobile-nav');
  if(btn&&nav){
    btn.addEventListener('click',function(){
      var open=btn.getAttribute('aria-expanded')==='true';
      btn.setAttribute('aria-expanded',String(!open));
      nav.hidden=open;
    });
    nav.addEventListener('click',function(e){ if(e.target.tagName==='A'){ btn.setAttribute('aria-expanded','false'); nav.hidden=true; } });
  }
  // 体験ページの「予約する」から来たとき、どの体験かを予約ページの上に出す
  var m=location.search.match(/[?&]exp=([^&]+)/);
  var head=document.querySelector('.reserve .section-lead');
  if(m&&head){
    var link=document.querySelector('.reserve a[href$="experiences/'+decodeURIComponent(m[1])+'.html"]');
    if(link){ var p=document.createElement('p'); p.className='note'; p.textContent='ご希望の体験：'+link.textContent; head.insertAdjacentElement('afterend',p); }
  }
})();
