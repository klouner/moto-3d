// Счётчик посещений GoatCounter: без cookies и личных данных. Пока код пустой, ничего не отправляется.
const GC_CODE='klouner',GC_HOST='klouner.github.io';
const stat=(()=>{const sent={},q=[];let ok=false;const on=GC_CODE&&location.hostname===GC_HOST;
 const go=(n,t)=>{try{window.goatcounter.count({path:n,title:t,event:true})}catch(e){}};
 if(on){const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter=`https://${GC_CODE}.goatcounter.com/count`;s.onload=()=>{ok=true;q.splice(0).forEach(a=>go(...a))};document.head.append(s)}
 // каждое событие считается один раз за визит
 return(n,t)=>{if(!on||sent[n])return;sent[n]=1;ok?go(n,t):q.push([n,t])}})();
