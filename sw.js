/* Service worker v7.5.63 : réseau d'abord, cache hors-ligne.
   Charge dashboard, réparation des mois, auth fluide, dashboard premium cash,
   synchronisation automatique des GID Google, filtres déroulants, layout final,
   optimisation iPhone 12 Pro Max, header mobile non sticky, Face ID stabilisé,
   filtres Dashboard mobiles uniformisés, multi-sélection des mois,
   édition universelle des catégories et transactions stables, détail individuel préservé et déplacement direct,
   plus la catégorie récurrente Accompte impots foncier à partir de novembre 2026.
   Important : aucune navigation forcée à l'activation afin de ne pas interrompre Face ID/WebAuthn. */
const CACHE = 'budget-saisie-v7-5-64';
const SHELL = ['./', './index.html', './app.js', './patch-v75.js', './patch-v751.js', './patch-v753.js', './patch-v754.js', './patch-v755.js', './patch-v756.js', './patch-v757.js', './patch-v758.js', './patch-v759.js', './patch-v7510.js', './patch-v7511.js', './patch-v7512.js', './patch-v7513.js', './patch-v7515.js', './patch-v7516.js', './patch-v7517.js', './patch-v7518.js', './patch-v7520.js', './patch-v7521.js', './patch-v7522.js', './patch-v7524.js', './patch-v7530.js', './patch-v7534.js', './patch-v7535.js', './patch-v7536.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png'];

self.addEventListener('install', (e)=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate', (e)=>{
  e.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});

async function networkOrCache(req){
  try{
    const resp=await fetch(req,{cache:'no-store'});
    const copy=resp.clone();
    caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{});
    return resp;
  }catch(_){
    return caches.match(req);
  }
}

async function getPatch(path){
  const req=new Request(new URL(path,self.location.href),{cache:'no-store'});
  try{ return await fetch(req); }
  catch(_){ return caches.match(path); }
}

async function patchedApp(req){
  let base;
  try{ base=await fetch(req,{cache:'no-store'}); }
  catch(_){ base=await caches.match(req); }
  if(!base) throw new Error('app.js indisponible');

  const [p75,p752,p753,p754,p755,p756,p757,p758,p759,p7510,p7511,p7512,p7513,p7515,p7516,p7517,p7518,p7520,p7521,p7522,p7524,p7530,p7534,p7535,p7536]=await Promise.all([
    getPatch('./patch-v75.js'),
    getPatch('./patch-v751.js'),
    getPatch('./patch-v753.js'),
    getPatch('./patch-v754.js'),
    getPatch('./patch-v755.js'),
    getPatch('./patch-v756.js'),
    getPatch('./patch-v757.js'),
    getPatch('./patch-v758.js'),
    getPatch('./patch-v759.js'),
    getPatch('./patch-v7510.js'),
    getPatch('./patch-v7511.js'),
    getPatch('./patch-v7512.js'),
    getPatch('./patch-v7513.js'),
    getPatch('./patch-v7515.js'),
    getPatch('./patch-v7516.js'),
    getPatch('./patch-v7517.js'),
    getPatch('./patch-v7518.js'),
    getPatch('./patch-v7520.js'),
    getPatch('./patch-v7521.js'),
    getPatch('./patch-v7522.js'),
    getPatch('./patch-v7524.js'),
    getPatch('./patch-v7530.js'),
    getPatch('./patch-v7534.js'),
    getPatch('./patch-v7535.js'),
    getPatch('./patch-v7536.js')
  ]);
  const baseText=await base.text();
  const p75Text=p75?await p75.text():'';
  const p752Text=p752?await p752.text():'';
  const p753Text=p753?await p753.text():'';
  const p754Text=p754?await p754.text():'';
  const p755Text=p755?await p755.text():'';
  const p756Text=p756?await p756.text():'';
  const p757Text=p757?await p757.text():'';
  const p758Text=p758?await p758.text():'';
  const p759Text=p759?await p759.text():'';
  const p7510Text=p7510?await p7510.text():'';
  const p7511Text=p7511?await p7511.text():'';
  const p7512Text=p7512?await p7512.text():'';
  const p7513Text=p7513?await p7513.text():'';
  const p7515Text=p7515?await p7515.text():'';
  const p7516Text=p7516?await p7516.text():'';
  const p7517Text=p7517?await p7517.text():'';
  const p7518Text=p7518?await p7518.text():'';
  const p7520Text=p7520?await p7520.text():'';
  const p7521Text=p7521?await p7521.text():'';
  const p7522Text=p7522?await p7522.text():'';
  const p7524Text=p7524?await p7524.text():'';
  const p7530Text=p7530?await p7530.text():'';
  const p7534Text=p7534?await p7534.text():'';
  const p7535Text=p7535?await p7535.text():'';
  const p7536Text=p7536?await p7536.text():'';
  const body=baseText+'\n\n/* === Budget v7.5 dashboard === */\n'+p75Text+'\n\n/* === Budget v7.5.2 month repair === */\n'+p752Text+'\n\n/* === Budget v7.5.3 auth + dashboard polish === */\n'+p753Text+'\n\n/* === Budget v7.5.4 premium cash dashboard === */\n'+p754Text+'\n\n/* === Budget v7.5.5 Google Sheet month GID sync === */\n'+p755Text+'\n\n/* === Budget v7.5.6 premium dropdown filters === */\n'+p756Text+'\n\n/* === Budget v7.5.7 final dashboard layout === */\n'+p757Text+'\n\n/* === Budget v7.5.8 iPhone 12 Pro Max optimization === */\n'+p758Text+'\n\n/* === Budget v7.5.9 mobile visual tuning === */\n'+p759Text+'\n\n/* === Budget v7.5.10 compact mobile header === */\n'+p7510Text+'\n\n/* === Budget v7.5.11 iOS sticky safe-area fix === */\n'+p7511Text+'\n\n/* === Budget v7.5.12 non-sticky header + Face ID recovery === */\n'+p7512Text+'\n\n/* === Budget v7.5.13 Face ID cold-start fix === */\n'+p7513Text+'\n\n/* === Budget v7.5.15 mobile filter bottom sheets === */\n'+p7515Text+'\n\n/* === Budget v7.5.16 edit/delete monthly amounts === */\n'+p7516Text+'\n\n/* === Budget v7.5.17 multi-month dashboard filtering === */\n'+p7517Text+'\n\n/* === Budget v7.5.18 robust transaction editor === */\n'+p7518Text+'\n\n/* === Budget v7.5.20 universal category editor === */\n'+p7520Text+'\n\n/* === Budget v7.5.21 transactional category move + recurring tax advance === */\n'+p7521Text+'\n\n/* === Budget v7.5.22 manual month creation === */\n'+p7522Text+'\n\n/* === Budget v7.5.24 formula detail + individual transactions + November detail repair === */\n'+p7524Text+'\n\n/* === Budget v7.5.30 persistent backend session === */\n'+p7530Text+'\n\n/* === Budget v7.5.52 ticket restaurant indépendant === */\n'+p7534Text+'\n\n/* === Budget v7.5.63 iOS viewport correction === */\n'+p7535Text+'\n\n/* === Budget v7.5.64 standalone Google pairing === */\n'+p7536Text;
  const out=new Response(body,{status:200,headers:{'Content-Type':'application/javascript; charset=utf-8','Cache-Control':'no-store'}});
  caches.open(CACHE).then(c=>c.put(req,out.clone())).catch(()=>{});
  return out;
}

self.addEventListener('fetch', (e)=>{
  const url=new URL(e.request.url);
  if(url.hostname.includes('googleapis.com') || url.hostname.includes('google.com') || url.hostname.includes('gstatic.com')) return;
  if(e.request.method!=='GET' || url.origin!==self.location.origin) return;
  if(url.pathname.endsWith('/app.js')){
    e.respondWith(patchedApp(e.request).catch(()=>caches.match(e.request)));
    return;
  }
  e.respondWith(networkOrCache(e.request));
});
