(function(){var ID="G-NK3NZ5MSQQ";if(!/^G-[A-Z0-9]+$/.test(ID))return;var K="fi-consent";
function get(){try{return localStorage.getItem(K)}catch(e){return null}}
function put(v){try{localStorage.setItem(K,v)}catch(e){}}
function load(){if(window.__ftwga)return;window.__ftwga=1;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",ID);var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+ID;document.head.appendChild(s)}
var TX={en:["We use cookies to count visitors, so we know which guides help most.","Accept","Decline","Cookie settings"],
de:["Wir verwenden Cookies, um Besuche zu zählen und zu sehen, welche Seiten am meisten helfen.","Akzeptieren","Ablehnen","Cookie-Einstellungen"],
nl:["We gebruiken cookies om bezoekers te tellen, zodat we weten welke gidsen het meest helpen.","Accepteren","Weigeren","Cookie-instellingen"],
da:["Vi bruger cookies til at tælle besøgende, så vi ved, hvilke guides der hjælper mest.","Accepter","Afvis","Cookie-indstillinger"],
sv:["Vi använder cookies för att räkna besökare, så vi vet vilka guider som hjälper mest.","Godkänn","Avvisa","Cookie-inställningar"],
nb:["Vi bruker informasjonskapsler for å telle besøkende, så vi vet hvilke guider som hjelper mest.","Godta","Avslå","Informasjonskapsler"]};
function lang(){var l;try{l=(typeof LG!=="undefined"&&LG)||""}catch(e){l=""}return TX[l]?l:"en"}
function t(i){return TX[lang()][i]}
function css(){if(document.getElementById("ckcss"))return;var s=document.createElement("style");s.id="ckcss";s.textContent=".ck{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:560px;margin:0 auto;background:var(--card,#fff);color:var(--ink,#1b1f1a);border:1px solid var(--line,#ddd);border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.15);padding:14px 16px;font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center}.ck p{margin:0;flex:1 1 260px}.ck .ckb{display:flex;gap:8px}.ck button{font:inherit;font-weight:600;padding:8px 16px;border-radius:999px;border:1px solid var(--line,#ccc);background:transparent;color:inherit;cursor:pointer}.ck button.ckyes{background:var(--accent,#2f6b3a);border-color:var(--accent,#2f6b3a);color:#fff}.cklink{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}";document.head.appendChild(s)}
function banner(){css();var o=document.querySelector(".ck");if(o)o.remove();var d=document.createElement("div");d.className="ck";d.setAttribute("role","dialog");d.setAttribute("aria-label",t(3));
var p=document.createElement("p");p.textContent=t(0);var b=document.createElement("div");b.className="ckb";
var n=document.createElement("button");n.textContent=t(2);n.onclick=function(){put("n");d.remove();document.cookie.split(";").forEach(function(c){var k=c.split("=")[0].trim();if(/^_ga/.test(k)){var h=location.hostname;[h,"."+h,"."+h.split(".").slice(-2).join(".")].forEach(function(dm){document.cookie=k+"=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain="+dm});document.cookie=k+"=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/"}});if(window.__ftwga)location.reload()};
var y=document.createElement("button");y.className="ckyes";y.textContent=t(1);y.onclick=function(){put("y");d.remove();load()};
b.appendChild(n);b.appendChild(y);d.appendChild(p);d.appendChild(b);document.body.appendChild(d)}
window.ftwCookieSettings=banner;
function link(){css();document.querySelectorAll("footer").forEach(function(f){if(f.querySelector(".cklink"))return;var a=document.createElement("button");a.className="cklink";a.textContent=t(3);a.onclick=banner;var w=document.createElement("p");w.style.margin="10px 0 0";w.appendChild(a);(f.querySelector(".wrap")||f).appendChild(w)})}
function go(){link();new MutationObserver(function(){link()}).observe(document.body,{childList:true,subtree:true});var c=get();if(c==="y")load();else if(c!=="n")banner()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()})();
