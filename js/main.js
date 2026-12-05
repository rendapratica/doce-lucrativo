(function(){
var $=function(i){return document.getElementById(i)},f=function(n){return "R$ "+n.toFixed(2).replace(".",",")};
var c=$("c"),p=$("p"),q=$("q");
function calc(){var u=p.value-c.value,m=u*q.value*4.33;
$("vc").textContent=f(+c.value);$("vp").textContent=f(+p.value);$("vq").textContent=q.value+" un.";
$("u").textContent=u>0?f(u):"Sem lucro: revise o preço";
$("m").textContent=u>0?"R$ "+Math.round(m).toLocaleString("pt-BR"):"R$ 0";
$("pay").textContent=u>0?Math.ceil(29.9/u)+" unidades vendidas":"—"}
[c,p,q].forEach(function(e){e.addEventListener("input",function(){document.querySelectorAll(".presets button").forEach(function(b){b.setAttribute("aria-pressed","false")});calc()})});
document.querySelectorAll(".presets button").forEach(function(b){b.addEventListener("click",function(){
document.querySelectorAll(".presets button").forEach(function(x){x.setAttribute("aria-pressed","false")});b.setAttribute("aria-pressed","true");
c.value=b.dataset.c;p.value=b.dataset.p;q.value=b.dataset.q;calc()})});
calc();
var bar=$("bar"),h=document.querySelector(".hero");
function s(){bar.classList.toggle("on",window.scrollY>h.offsetHeight*.8)}
addEventListener("scroll",s,{passive:true});s();
/* repassa ?src=... da página para o checkout da Hotmart (rastreio por canal) */
try{var src=new URLSearchParams(location.search).get("src");
if(src){document.querySelectorAll('a[href*="pay.hotmart.com"]').forEach(function(a){a.href+=(a.href.indexOf("?")>-1?"&":"?")+"src="+encodeURIComponent(src)})}}catch(e){}
})();
