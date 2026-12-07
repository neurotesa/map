// Atria — боковое меню. Одинаковое на всех страницах; активный пункт по файлу и #хэшу.
(function(){
  const NAV=[
    [null,[["profile.html","Профиль"],["index.html#year","Мой год"],["globe.html","Глобус"],["profile.html#compat","Совместимость"]]],
    ["Разборы",[["profile.html#matrix","Матрица судьбы"],["profile.html#natal","Натальная карта"],["profile.html#work","Работа"],["profile.html#partner","Партнёр"],["profile.html#place","Город и страна"],["profile.html#vedic","Атмакарака"]]],
    ["Прогноз",[["index.html#10","10 лет"]]]
  ];
  const side=document.getElementById("side"); if(!side) return;
  side.innerHTML=`<a class="brand" href="profile.html"><i>A</i><b>Atria</b></a>
<div class="me"><div class="av">А</div><div><b>Анастасия</b><span>6.04.1992 · 00:28 · Тараз</span></div></div>
<nav aria-label="Разделы">`+NAV.map(([g,items])=>(g?`<div class="grp">${g}</div>`:"")+items.map(([h,t])=>`<a href="${h}">${t}</a>`).join("")).join("")+`</nav>
<div class="foot">Atria · личная карта</div>`;
  const links=[...side.querySelectorAll("nav a")];
  const mark=()=>{
    const file=(location.pathname.split("/").pop()||"index.html");
    let h=location.hash.slice(1);
    if(file==="index.html"&&h!=="10") h="year";
    let cur=null;
    for(const a of links){const [f,x=""]=a.getAttribute("href").split("#"); if(f===file&&x===h) cur=a;}
    links.forEach(a=>a===cur?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
    if(cur&&window.matchMedia("(max-width:900px)").matches) cur.scrollIntoView({block:"nearest",inline:"center"});
  };
  mark(); addEventListener("hashchange",mark);
})();
