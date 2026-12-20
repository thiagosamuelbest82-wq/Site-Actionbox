/* Aviso de cookies (LGPD) + carregamento do Google Tag Manager / Analytics somente após aceite.
   Usa o Consent Mode v2 do Google: tudo começa negado e só muda com "Aceitar". */
(function(){
  var C=window.ACTIONBOX_TAGS||{},ID=C.gtm||C.ga4;if(!ID)return;
  var KEY="actionbox_cookies",d=document,w=window;
  w.dataLayer=w.dataLayer||[];function gtag(){w.dataLayer.push(arguments)}
  gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",wait_for_update:500});
  function load(){
    if(w.__abxLoaded)return;w.__abxLoaded=1;
    gtag("consent","update",{analytics_storage:"granted",ad_storage:"granted",ad_user_data:"granted",ad_personalization:"granted"});
    var s=d.createElement("script");s.async=true;
    if(C.gtm){w.dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});s.src="https://www.googletagmanager.com/gtm.js?id="+encodeURIComponent(C.gtm)}
    else{s.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(C.ga4);gtag("js",new Date());gtag("config",C.ga4)}
    d.head.appendChild(s);
  }
  var saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
  if(saved==="yes"){load();return}
  if(saved==="no")return;
  function banner(){
    var b=d.createElement("div");b.setAttribute("role","dialog");b.setAttribute("aria-label","Aviso de cookies");
    b.style.cssText="position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:760px;margin:auto;background:#17181c;color:#e6e8ee;border:1px solid #3a3d47;border-radius:16px;padding:18px 20px;font:500 14px/1.5 Inter,system-ui,sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.45);display:flex;gap:16px;flex-wrap:wrap;align-items:center";
    b.innerHTML='<span style="flex:1 1 320px">Usamos cookies para entender como o site é usado e melhorar sua experiência. Você pode aceitar ou recusar os cookies de análise e publicidade.</span>';
    function btn(t,primary,val){var x=d.createElement("button");x.type="button";x.textContent=t;x.style.cssText="cursor:pointer;border-radius:12px;padding:10px 20px;font:700 14px Inter,system-ui,sans-serif;border:1px solid #5a5e6b;"+(primary?"background:linear-gradient(135deg,#ff4650,#bf0b15);color:#fff;border-color:transparent":"background:transparent;color:#e6e8ee");x.onclick=function(){try{localStorage.setItem(KEY,val)}catch(e){}b.remove();if(val==="yes")load()};return x}
    b.appendChild(btn("Recusar",false,"no"));b.appendChild(btn("Aceitar",true,"yes"));d.body.appendChild(b);
  }
  if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",banner);else banner();
})();
