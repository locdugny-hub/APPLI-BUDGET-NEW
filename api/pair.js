/* One-time, short-lived device pairing. No Google credentials travel through the clipboard. */
const {config,signDeviceToken,verifyDeviceToken}=require('./_google');
module.exports=async function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
  try{
    const {spreadsheetId}=config();
    const input=req.body||{};
    if(input.action==='issue'){
      const auth=String(req.headers.authorization||'');
      const device=verifyDeviceToken(auth.startsWith('Bearer ')?auth.slice(7):'');
      if(!device||device.kind==='pair'||device.sheet!==spreadsheetId)return res.status(401).json({error:'Session Safari non autorisée'});
      const now=Math.floor(Date.now()/1000);
      return res.status(200).json({code:signDeviceToken({v:1,kind:'pair',sheet:spreadsheetId,iat:now,exp:now+300}),expiresIn:300});
    }
    if(input.action==='redeem'){
      const code=String(input.code||'').trim();
      if(code.length>2048)return res.status(400).json({error:'Code trop long'});
      const pair=verifyDeviceToken(code);
      if(!pair||pair.kind!=='pair'||pair.sheet!==spreadsheetId)return res.status(401).json({error:'Code invalide ou expiré. Génère un nouveau code dans Safari.'});
      const now=Math.floor(Date.now()/1000);
      const token=signDeviceToken({v:1,kind:'device',sheet:spreadsheetId,iat:now,exp:now+10*365*24*3600});
      return res.status(200).json({token});
    }
    return res.status(400).json({error:'Action invalide'});
  }catch(e){return res.status(503).json({error:'Connexion serveur indisponible'});}
};