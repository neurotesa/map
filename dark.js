/* жидкий переключатель: рисуем выбранный пункт и скругления одной фигурой */
(function(){
  var r=14,R=14,NS="http://www.w3.org/2000/svg";
  function draw(){
    var a=document.querySelector('.side nav a[aria-current="page"]'); if(!a) return;
    var old=a.querySelector('.liq'); if(old) old.remove();
    var W=a.offsetWidth,H=a.offsetHeight; if(!W) return;
    var t=r, h=H+2*r;
    var edge="M0,0 A"+r+","+r+" 0 0 0 "+r+","+t+" L"+(W-R)+","+t+" A"+R+","+R+" 0 0 1 "+W+","+(t+R)+" L"+W+","+(t+H-R)+" A"+R+","+R+" 0 0 1 "+(W-R)+","+(t+H)+" L"+r+","+(t+H)+" A"+r+","+r+" 0 0 0 0,"+h;
    var svg=document.createElementNS(NS,"svg"); svg.setAttribute("class","liq");
    svg.setAttribute("width",W); svg.setAttribute("height",h); svg.style.top=(-r)+"px";
    svg.innerHTML='<defs><linearGradient id="liqF" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1b1c27"/><stop offset="1" stop-color="#21222e"/></linearGradient>'+
      '<linearGradient id="liqS" gradientUnits="userSpaceOnUse" x1="'+W+'" y1="0" x2="0" y2="'+h+'"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#A09BFF" stop-opacity=".2"/></linearGradient></defs>'+
      '<path d="'+edge+' Z" fill="url(#liqF)"/><path d="'+edge+'" fill="none" stroke="url(#liqS)" stroke-width="1" vector-effect="non-scaling-stroke"/>';
    a.appendChild(svg);
  }
  function go(){draw(); setTimeout(draw,300);}
  if(document.readyState!=="loading") go(); else document.addEventListener("DOMContentLoaded",go);
  window.addEventListener("load",draw); window.addEventListener("resize",draw); window.addEventListener("hashchange",function(){setTimeout(draw,0)});
  /* меню перерисовывается при выборе пункта — возвращаем фигуру, если её нет */
  new MutationObserver(function(){var a=document.querySelector('.side nav a[aria-current="page"]'); if(a&&!a.querySelector('.liq')) draw();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["aria-current"]});
})();
