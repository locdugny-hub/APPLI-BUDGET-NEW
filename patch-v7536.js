/* Budget v7.5.64 — iOS standalone: short-lived pairing via Safari.
   Uses existing verified Vercel backend; does not change any Sheet data. */
'use strict';
(function(){
  if(window.__budgetPairV7564)return;window.__budgetPairV7564=true;
  const KEY='budget_device_token_v1';
  const standalone=window.navigator.standalone===true||(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches);
  const css=document.createElement('style');css.textContent='.budget-pair-btn{display:block;width:100%;margin:12px auto;padding:15px 12px;border:0;border-radius:14px;background:#EAF1FA;color:#12284B;font-size:15px;font-weight:700;cursor:pointer}.budget-pair-tip{font-size:13px;color:#6B7280;line-height:1.45;margin:7px 0 12px}';document.head.appendChild(css);
  async function send(action,token,code){
    const res=await fetch('/api/pair',{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify({action,...(code?{code}:{})}),cache:'no-store'});
    const obj=await res.json().catch(()=>({}));
    if(!res.ok)throw new Error(obj.error||'Erreur de connexion '+res.status);
    return obj;
  }
  async function makeCode(btn){
    btn.disabled=true;const original=btn.textContent;btn.textContent='Création du code…';
    try{
      const token=localStorage.getItem(KEY);
      if(!token)throw new Error('Dans Safari, connecte-toi d’abord avec Google et attends que tes catégories chargent.');
      const result=await send('issue',token);
      try{await navigator.clipboard.writeText(result.code);alert('Code copié ! Ouvre maintenant Budget depuis l’écran d’accueil, choisis « Connecter depuis Safari » puis colle le code sous 5 minutes.');}
      catch(_){prompt('Copie ce code puis colle-le dans l’application Budget (valable 5 minutes) :',result.code);}
    }catch(e){alert(e.message||'Impossible de générer le code.');}
    finally{btn.disabled=false;btn.textContent=original;}
  }
  async function useCode(btn){
    const code=prompt('Colle le code de connexion créé dans Budget ouvert dans Safari :');
    if(!code)return;
    btn.disabled=true;const label=btn.textContent;btn.textContent='Connexion en cours…';
    try{
      const result=await send('redeem',null,code);
      if(!result.token)throw new Error('Session non reçue');
      localStorage.setItem(KEY,result.token);
      if(!restoreTok())throw new Error('Session non activée');
      await onAuthed();
    }catch(e){alert('Connexion impossible : '+(e.message||e));}
    finally{btn.disabled=false;btn.textContent=label;}
  }
  function add(){
    const settings=document.getElementById('settings');
    if(settings&&!document.getElementById('budget-safari-pair')){
      const button=document.createElement('button');button.id='budget-safari-pair';button.className='budget-pair-btn';
      button.textContent='Copier un code pour connecter l’app iPhone';
      button.onclick=()=>makeCode(button);
      const paragraph=document.createElement('p');paragraph.className='budget-pair-tip';
      paragraph.textContent='Sur iPhone : connecte-toi dans Safari, copie un code temporaire ici et colle-le dans l’app ajoutée à l’écran d’accueil.';
      const section=document.createElement('div');section.append(paragraph,button);
      const save=document.getElementById('s-save');
      if(save&&save.parentElement)save.parentElement.after(section);else settings.append(section);
    }
    if(standalone&&!document.getElementById('budget-standalone-pair')){
      const btn=document.createElement('button');btn.id='budget-standalone-pair';btn.className='budget-pair-btn';
      btn.textContent='Connecter depuis Safari (sans fenêtre Google)';
      btn.onclick=()=>useCode(btn);
      const connect=document.getElementById('btn-connect');if(connect)connect.after(btn);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();
