/* Accès protégé par un mot de passe simple, pour que le lien seul ne suffise pas.
   Protection légère (dans le navigateur) : elle arrête les curieux, pas une personne déterminée.
   Le mot de passe est demandé une fois par navigateur, puis retenu.
   Dans un cadre (iframe) d'une page déjà déverrouillée, rien n'est demandé. */
(function(){
  var KEY='levelup-acces',H='1c287ee4'; /* empreinte du mot de passe */
  function h(s){var x=0x811c9dc5;for(var i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,0x01000193)>>>0}return ('0000000'+x.toString(16)).slice(-8)}
  try{if(window.top!==window.self)return}catch(e){return}
  try{if(localStorage.getItem(KEY)===H)return}catch(e){}
  var st=document.createElement('style');
  st.textContent='html.lu-lock body>*:not(#luGate){visibility:hidden!important}'+
  '#luGate{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;padding:24px;font-family:Manrope,system-ui,sans-serif;-webkit-font-smoothing:antialiased;'+
  'background:radial-gradient(1200px 700px at 50% -10%,#2a1172 0%,#14063f 50%,#08021c 100%);color:#F6F2FF}'+
  '#luGate form{width:min(340px,100%);text-align:center}'+
  '#luGate h1{font-weight:300;font-size:30px;letter-spacing:-.02em;margin:0}'+
  '#luGate h1 span{background:linear-gradient(135deg,#F3EBDA,#C9B48A);-webkit-background-clip:text;background-clip:text;color:transparent}'+
  '#luGate p{font-size:13.5px;line-height:1.6;color:rgba(209,214,252,.7);margin:10px 0 28px}'+
  '#luGate input{width:100%;height:50px;padding:0 22px;border-radius:999px;border:1px solid rgba(201,180,138,.3);background:rgba(255,255,255,.05);color:#F6F2FF;font:400 15px Manrope,system-ui,sans-serif;outline:none;text-align:center;letter-spacing:.08em;box-sizing:border-box}'+
  '#luGate input:focus{border-color:rgba(233,220,192,.7)}'+
  '#luGate input.err{border-color:#ff8a8a;animation:luShake .4s}'+
  '#luGate button{width:100%;height:50px;margin-top:12px;border:0;border-radius:999px;cursor:pointer;font:600 13px Manrope,system-ui,sans-serif;letter-spacing:.04em;color:#220B64;background:linear-gradient(135deg,#F3EBDA,#E9DCC0 45%,#C9B48A)}'+
  '#luGate small{display:block;min-height:18px;margin-top:14px;font-size:12px;color:#ff9e9e}'+
  '@keyframes luShake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}';
  document.documentElement.classList.add('lu-lock');
  (document.head||document.documentElement).appendChild(st);
  function show(){
    var g=document.createElement('div');g.id='luGate';
    g.innerHTML='<form autocomplete="off"><h1>Level Up <span>by Genuine</span></h1><p>Maquette privée. Entrez le mot de passe pour continuer.</p><input type="password" aria-label="Mot de passe" placeholder="Mot de passe" autofocus><button type="submit">Accéder à la maquette</button><small></small></form>';
    document.body.appendChild(g);
    var f=g.querySelector('form'),i=g.querySelector('input'),m=g.querySelector('small');
    setTimeout(function(){i.focus()},50);
    f.addEventListener('submit',function(e){e.preventDefault();
      if(h(i.value.replace(/\s+/g,'').toLowerCase())===H){try{localStorage.setItem(KEY,H)}catch(x){}
        document.documentElement.classList.remove('lu-lock');g.remove();st.remove();}
      else{m.textContent='Mot de passe incorrect.';i.classList.remove('err');void i.offsetWidth;i.classList.add('err');i.select()}});
  }
  if(document.body)show();else document.addEventListener('DOMContentLoaded',show);
})();
