/* Aufklapp-Chips fuer die Shortcodes mehr-wissen + bereich */
(function(){
  function init(root){
    if(root.dataset.mwReady){return;}
    root.dataset.mwReady='1';
    var chips=[].slice.call(root.querySelectorAll('.kl-chip'));
    var panels=chips.map(function(c){return document.getElementById(c.getAttribute('aria-controls'));});
    var all=root.querySelector('.kl-mw-all');
    function set(i,open){
      chips[i].setAttribute('aria-expanded',open?'true':'false');
      if(open){panels[i].removeAttribute('hidden');}else{panels[i].setAttribute('hidden','until-found');}
    }
    function allOpen(){return chips.every(function(c){return c.getAttribute('aria-expanded')==='true';});}
    function sync(){if(all){all.textContent=allOpen()?all.dataset.labelClose:all.dataset.labelOpen;}}
    chips.forEach(function(c,i){
      c.addEventListener('click',function(){
        var open=c.getAttribute('aria-expanded')!=='true';
        chips.forEach(function(_,j){set(j,j===i&&open);});
        sync();
      });
      panels[i].addEventListener('beforematch',function(){chips[i].setAttribute('aria-expanded','true');sync();});
    });
    if(all){all.addEventListener('click',function(){var o=!allOpen();chips.forEach(function(_,j){set(j,o);});sync();});}
    var h=location.hash&&document.getElementById(location.hash.slice(1));
    if(h){panels.forEach(function(p,i){if(p.contains(h)){set(i,true);sync();}});}
  }
  function run(){[].forEach.call(document.querySelectorAll('[data-mehr-wissen]'),init);}
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}
})();
