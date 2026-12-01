const games=[
{id:"nova-crash",name:"Nova Crash",category:"Originals",tag:"NOVA ORIGINAL",symbol:"↗",colors:["#392452","#9b67e8"],type:"crash"},
{id:"lucky-seven",name:"Lucky Sevens",category:"Slots",tag:"POPULAR",symbol:"7",colors:["#56321e","#e9a64b"],type:"slot"},
{id:"royal-roulette",name:"Royal Roulette",category:"Table",tag:"TABLE GAME",symbol:"◎",colors:["#173b35","#4ab99a"],type:"roulette"},
{id:"nova-dice",name:"Nova Dice",category:"Originals",tag:"ORIGINALS",symbol:"⚄",colors:["#253b57","#69a7e8"],type:"dice"},
{id:"blackjack-21",name:"Blackjack 21",category:"Table",tag:"TABLE GAME",symbol:"♠",colors:["#263d31","#74b58b"],type:"blackjack"},
{id:"plinko",name:"Plinko",category:"Originals",tag:"ORIGINALS",symbol:"●",colors:["#3c2d4d","#d68ce8"],type:"plinko"},
{id:"mines",name:"Mines",category:"Originals",tag:"ORIGINALS",symbol:"✣",colors:["#3d2830","#e87991"],type:"mines"},
{id:"limbo",name:"Limbo",category:"Originals",tag:"ORIGINALS",symbol:"∞",colors:["#282344","#a78bfa"],type:"limbo"},
{id:"keno",name:"Keno",category:"Originals",tag:"ORIGINALS",symbol:"▦",colors:["#1f3542","#62b6d9"],type:"keno"},
{id:"hilo",name:"HiLo",category:"Originals",tag:"ORIGINALS",symbol:"⇅",colors:["#3c3020","#e5b45b"],type:"hilo"},
{id:"coinflip",name:"Coinflip",category:"Originals",tag:"ORIGINALS",symbol:"◉",colors:["#3b3020","#d7ae65"],type:"coinflip"},
{id:"wheel",name:"Wheel",category:"Originals",tag:"ORIGINALS",symbol:"◌",colors:["#332448","#c18bfa"],type:"wheel"}];
const $=s=>document.querySelector(s);
function storageGet(key){try{return window.storageGet(key)}catch{return null}}
function storageSet(key,value){try{window.storageSet(key,String(value))}catch{}}
function readStoredJSON(key,fallback){try{return JSON.parse(storageGet(key))??fallback}catch{return fallback}}
function storedNumber(key,fallback){const raw=storageGet(key);if(raw===null)return fallback;const n=Number(raw);return Number.isFinite(n)&&n>=0?n:fallback}
const audioState={ctx:null,enabled:storageGet("novaSound")!=="off",master:null};
function audioReady(){if(!audioState.enabled)return null;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;if(!audioState.ctx){audioState.ctx=new AC();audioState.master=audioState.ctx.createGain();audioState.master.gain.value=.22;audioState.master.connect(audioState.ctx.destination)}if(audioState.ctx.state==="suspended")audioState.ctx.resume();return audioState.ctx}
function tone(freq,duration=.09,wave="sine",volume=.18,when=0,slide=0){const c=audioReady();if(!c)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+when;o.type=wave;o.frequency.setValueAtTime(freq,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t+duration);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g);g.connect(audioState.master);o.start(t);o.stop(t+duration+.02)}
function noise(duration=.12,volume=.12,filter=1200){const c=audioReady();if(!c)return;const n=Math.floor(c.sampleRate*duration),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();src.buffer=b;f.type="lowpass";f.frequency.value=filter;g.gain.value=volume;src.connect(f);f.connect(g);g.connect(audioState.master);src.start()}
function cardWhoosh(){const c=audioReady();if(!c)return;const duration=.19,n=Math.floor(c.sampleRate*duration),buffer=c.createBuffer(1,n,c.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<n;i++){const t=i/n;data[i]=(Math.random()*2-1)*Math.sin(Math.PI*t)*Math.exp(-t*1.4)}const src=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain(),start=c.currentTime;src.buffer=buffer;filter.type="bandpass";filter.Q.value=.72;filter.frequency.setValueAtTime(950,start);filter.frequency.exponentialRampToValueAtTime(4200,start+.11);filter.frequency.exponentialRampToValueAtTime(1700,start+duration);gain.gain.setValueAtTime(.0001,start);gain.gain.linearRampToValueAtTime(.20,start+.025);gain.gain.exponentialRampToValueAtTime(.0001,start+duration);src.connect(filter);filter.connect(gain);gain.connect(audioState.master);src.start(start);src.stop(start+duration+.01);tone(980,.025,"triangle",.025,.13)}

const SFX={
 tap:()=>{tone(620,.045,"sine",.08);tone(880,.035,"sine",.035,.025)},
 open:()=>{tone(440,.12,"sine",.09);tone(660,.16,"sine",.07,.07)},
 bet:()=>{tone(520,.07,"triangle",.09);tone(390,.09,"triangle",.07,.045)},
 coin:()=>{[880,1175,1568].forEach((f,i)=>tone(f,.16,"sine",.12,i*.065))},
 win:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,.22,"triangle",.13,i*.09))},
 lose:()=>{tone(260,.2,"triangle",.09);tone(185,.3,"sine",.08,.1)},
 card:()=>cardWhoosh(),
 shuffle:()=>{for(let i=0;i<5;i++)noise(.07,.045,1800+i*130)},
 tick:()=>tone(1050,.035,"square",.035),
 spin:()=>{noise(.55,.1,950);tone(260,.5,"sawtooth",.045,0,720)},
 dice:()=>{noise(.28,.13,1500);tone(180,.12,"triangle",.04,.05)},
 bounce:()=>tone(430,.06,"sine",.08),
 rise:()=>tone(480,.12,"sine",.055,0,880),
 crash:()=>{noise(.35,.2,650);tone(170,.42,"sawtooth",.12,0,55)},
 cashout:()=>{[660,880,1320].forEach((f,i)=>tone(f,.16,"triangle",.1,i*.06))}
};
function syncSoundButtons(){document.querySelectorAll("[data-sound-toggle]").forEach(b=>{b.textContent=audioState.enabled?"♫ SOUND ON":"♫ SOUND OFF";b.setAttribute("aria-pressed",String(audioState.enabled));b.classList.toggle("sound-muted",!audioState.enabled)})}
function toggleSound(){audioState.enabled=!audioState.enabled;storageSet("novaSound",audioState.enabled?"on":"off");syncSoundButtons();if(audioState.enabled){audioReady();SFX.open()}}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(b&&!b.disabled&&!b.matches("[data-sound-toggle]"))SFX.tap();if(e.target.closest("[data-sound-toggle]"))toggleSound()});
document.addEventListener("pointerover",e=>{const b=e.target.closest(".game-card,.nav-item,.category");if(b&&b!==e.relatedTarget?.closest(".game-card,.nav-item,.category"))tone(520,.025,"sine",.018)});
let balance=storedNumber("novaBalance",10000),favorites=readStoredJSON("novaFavorites",[]),recent=readStoredJSON("novaRecent",[]),vipWagered=storedNumber("novaVipWagered",0),view="home",category="All";
if(!Array.isArray(favorites))favorites=[];
favorites=favorites.filter(id=>games.some(g=>g.id===id));
if(!Array.isArray(recent))recent=[];
recent=recent.filter(id=>games.some(g=>g.id===id)).slice(0,8);
function save(){storageSet("novaBalance",balance);storageSet("novaFavorites",JSON.stringify(favorites));storageSet("novaRecent",JSON.stringify(recent));storageSet("novaVipWagered",vipWagered);$("#balance").textContent=balance.toLocaleString("en-US")}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove("show"),2200)}
function gameIcon(g){
 const icons={
  "nova-crash":'<path d="M12 70V52l16-12 13 8 25-31"/><path d="M51 17h15v15"/><path d="M12 70h58"/>',
  "lucky-seven":'<text x="41" y="57" text-anchor="middle" font-size="53" font-weight="800" font-family="Space Grotesk, sans-serif" fill="currentColor" stroke="none">7</text><path d="M15 20h12M58 67h12"/>',
  "royal-roulette":'<circle cx="41" cy="41" r="29"/><circle cx="41" cy="41" r="7"/><path d="M41 12v22M41 48v22M12 41h22M48 41h22M20.5 20.5l15.6 15.6M46.9 46.9l15.6 15.6M61.5 20.5 45.9 36.1M36.1 45.9 20.5 61.5"/>',
  "nova-dice":'<path d="m41 12 27 15v29L41 72 14 56V27z"/><path d="m14 27 27 16 27-16M41 43v29"/><circle cx="29" cy="34" r="2.5" fill="currentColor"/><circle cx="53" cy="34" r="2.5" fill="currentColor"/><circle cx="41" cy="56" r="2.5" fill="currentColor"/>',
  "blackjack-21":'<path d="M24 15h35a5 5 0 0 1 5 5v43a5 5 0 0 1-5 5H24a5 5 0 0 1-5-5V20a5 5 0 0 1 5-5z"/><path d="M14 25v38a5 5 0 0 0 5 5h35"/><path d="M41 29c-5-8-15-1-9 7l9 10 9-10c6-8-4-15-9-7z" fill="currentColor" stroke="none"/>',
  "mines":'<path d="M41 12v12M41 58v12M12 41h12M58 41h12M20 20l9 9M53 53l9 9M62 20l-9 9M29 53l-9 9"/><circle cx="41" cy="41" r="14"/><path d="M36 36l10 10M46 36 36 46"/>',
  "limbo":'<path d="M12 42c8-22 19-22 29 0s21 22 29 0-9-22-29 0-21 22-29 0z"/>',
  "keno":'<rect x="13" y="13" width="56" height="56" rx="7"/><path d="M31 13v56M50 13v56M13 31h56M13 50h56"/><circle cx="22" cy="22" r="3" fill="currentColor"/><circle cx="41" cy="41" r="3" fill="currentColor"/><circle cx="59" cy="59" r="3" fill="currentColor"/>',
  "hilo":'<path d="M20 64V18h28l14 14v32z"/><path d="M48 18v15h14M28 48l9-10 8 7 10-13"/>',
  "coinflip":'<circle cx="41" cy="41" r="29"/><circle cx="41" cy="41" r="21"/><path d="M41 26v30M33 33h12a6 6 0 0 1 0 12h-8a6 6 0 0 0 0 12h12"/>',
  "wheel":'<circle cx="41" cy="41" r="29"/><circle cx="41" cy="41" r="5"/><path d="M41 12v24M41 46v24M12 41h24M46 41h24M20.5 20.5l17 17M44.5 44.5l17 17M61.5 20.5l-17 17M37.5 44.5l-17 17"/>',
  "plinko":'<path d="M16 15v43M30 15v43M44 15v43M58 15v43M72 15v43"/><g fill="currentColor" stroke="none"><circle cx="16" cy="24" r="3"/><circle cx="30" cy="35" r="3"/><circle cx="44" cy="24" r="3"/><circle cx="58" cy="35" r="3"/><circle cx="72" cy="24" r="3"/><circle cx="23" cy="49" r="3"/><circle cx="37" cy="57" r="3"/><circle cx="51" cy="49" r="3"/><circle cx="65" cy="57" r="3"/></g><path d="M10 69h62"/>'
 };
 return '<svg class="game-icon" viewBox="0 0 82 82" role="img" aria-label="'+g.name+'" style="color:'+g.colors[1]+'"><g fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">'+icons[g.id]+'</g></svg>';
}
const vipRanks=[
 {name:"Bronze",min:0,benefit:"基本報酬・VIPプロフィール"},
 {name:"Silver",min:10000,benefit:"マンスリーボーナス解放"},
 {name:"Gold",min:50000,benefit:"報酬率アップ"},
 {name:"Platinum",min:150000,benefit:"報酬率アップ"},
 {name:"Jade",min:300000,benefit:"報酬率アップ"},
 {name:"Sapphire",min:500000,benefit:"VIP限定プロモーション"},
 {name:"Ruby",min:1000000,benefit:"限定イベントへの招待"},
 {name:"Diamond",min:2000000,benefit:"最上位報酬・限定イベント"}
];
const rewardRates=[
 {instant:.10,daily:.08,weekly:.12,monthly:.16},
 {instant:.12,daily:.09,weekly:.13,monthly:.17},
 {instant:.14,daily:.10,weekly:.14,monthly:.18},
 {instant:.16,daily:.11,weekly:.15,monthly:.19},
 {instant:.18,daily:.12,weekly:.16,monthly:.20},
 {instant:.20,daily:.13,weekly:.17,monthly:.21},
 {instant:.22,daily:.14,weekly:.18,monthly:.22},
 {instant:.25,daily:.15,weekly:.20,monthly:.24}
];
let rewardState=readStoredJSON("novaRewardState",{instant:0,entries:[],claimed:{}});
if(!rewardState||typeof rewardState!=="object"||Array.isArray(rewardState))rewardState={instant:0,entries:[],claimed:{}};
rewardState.instant=Number.isFinite(Number(rewardState.instant))&&Number(rewardState.instant)>=0?Number(rewardState.instant):0;
rewardState.entries=Array.isArray(rewardState.entries)?rewardState.entries.filter(x=>x&&Number.isFinite(Number(x.at))&&Number.isFinite(Number(x.rake))&&Number(x.rake)>=0):[];
rewardState.claimed=rewardState.claimed&&typeof rewardState.claimed==="object"&&!Array.isArray(rewardState.claimed)?rewardState.claimed:{}
function saveRewards(){storageSet("novaRewardState",JSON.stringify(rewardState))}
function rewardTierIndex(){return getVipProgress().index}
function recordRewardWager(amount,game){
 if(!amount)return;
 const edge={"nova-crash":.03,"lucky-seven":.03,"royal-roulette":.027,"nova-dice":.03,"blackjack-21":.03,"plinko":.03}[game.id]||.03;
 const rake=amount*edge,rate=rewardRates[rewardTierIndex()];
 rewardState.instant+=rake*rate.instant;
 rewardState.entries.push({at:Date.now(),rake});
 if(rewardState.entries.length>5000)rewardState.entries=rewardState.entries.slice(-5000);
 saveRewards();
}
function firstFridayUTC(year,month){
 const firstDay=new Date(Date.UTC(year,month,1)).getUTCDay();
 return Date.UTC(year,month,1+((5-firstDay+7)%7));
}
function periodInfo(type,now=Date.now()){
 const utc=new Date(now);
 if(type==="daily"){const start=Date.UTC(utc.getUTCFullYear(),utc.getUTCMonth(),utc.getUTCDate());return {id:"d"+start,start,end:start+86400000}}
 if(type==="weekly"){
  const day=utc.getUTCDay(),daysSinceThursday=(day-4+7)%7;
  let start=Date.UTC(utc.getUTCFullYear(),utc.getUTCMonth(),utc.getUTCDate()-daysSinceThursday,11,0,0);
  if(now<start)start-=7*86400000;
  return {id:"w"+start,start,end:start+7*86400000};
 }
 const year=utc.getUTCFullYear(),month=utc.getUTCMonth(),thisMonthStart=firstFridayUTC(year,month);
 const start=now>=thisMonthStart?thisMonthStart:firstFridayUTC(year,month-1);
 const end=now>=thisMonthStart?firstFridayUTC(year,month+1):thisMonthStart;
 return {id:"m"+start,start,end};
}
function previousPeriodInfo(type){const current=periodInfo(type),duration=current.end-current.start;return {id:current.id+"-previous",start:current.start-duration,end:current.start}}
function rewardAmount(type){
 const p=previousPeriodInfo(type),rate=rewardRates[rewardTierIndex()][type];
 return Math.floor(rewardState.entries.filter(x=>x.at>=p.start&&x.at<p.end).reduce((n,x)=>n+x.rake,0)*rate);
}
function nextRewardTime(type){
 const now=Date.now();
 if(type==="daily"){const d=new Date(now);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()+1)}
 if(type==="weekly"){const p=periodInfo("weekly",now);return p.end}
 return periodInfo("monthly",now).end;
}
function claimReward(type){
 if(type==="instant"){
  const amount=Math.floor(rewardState.instant);
  if(amount<1){toast("報酬がまだ貯まっていません。");return}
  rewardState.instant-=amount;balance+=amount;
 }else{
  const p=previousPeriodInfo(type);
  if(type==="monthly"&&rewardTierIndex()<1){toast("マンスリーボーナスはシルバーから解放されます。");return}
  if(rewardState.claimed[type]===p.id){toast("この期間の報酬は受取済みです。");return}
  const amount=rewardAmount(type);
  if(amount<1){toast("この期間の報酬はまだありません。");return}
  balance+=amount;rewardState.claimed[type]=p.id;
 }
 saveRewards();save();renderRewards();toast("報酬を受け取りました。");
}
function renderRewards(){
 const panel=$("#rewardsPanel");if(!panel)return;
 const cards=[
  ["instant","RAKE","インスタントレーキバック","賭けごとに発生したゲーム手数料から自動蓄積","即時"],
  ["daily","DAILY BONUS","デイリーボーナス","前回の日次リセット以降のプレイ実績","毎日"],
  ["weekly","WEEKLY BONUS","ウィークリーボーナス","週次期間中のプレイ実績","毎週"],
  ["monthly","MONTHLY BONUS","マンスリーボーナス","月次期間中のプレイ実績","毎月"]
 ];
 panel.innerHTML='<div class="rewards-heading"><span>YOUR REWARDS</span><h2>あなたの報酬</h2><p>ゲームプレイに応じて報酬が蓄積されます。</p></div><div class="reward-balance"><small>利用可能な即時報酬</small><strong>'+Math.floor(rewardState.instant).toLocaleString("ja-JP")+'</strong><span>VIRTUAL COINS</span></div><div class="reward-grid">'+cards.map(([type,kicker,name,desc,cycle])=>{
  const p=type==="instant"?null:previousPeriodInfo(type),claimed=type!=="instant"&&rewardState.claimed[type]===p.id,amount=type==="instant"?Math.floor(rewardState.instant):rewardAmount(type),locked=type==="monthly"&&rewardTierIndex()<1,disabled=claimed||locked||amount<1;
  return '<article class="reward-card"><div class="reward-card-top"><span>'+kicker+'</span><small>'+cycle+'</small></div><h3>'+name+'</h3><p>'+desc+'</p><strong class="reward-amount">'+amount.toLocaleString("ja-JP")+' <small>COINS</small></strong><button data-claim="'+type+'" '+(disabled?'disabled':'')+'>'+(locked?"シルバーで解除":claimed?"受取済み":"すぐに受け取る")+'</button>'+(type==="instant"?"":'<small class="reward-timer" data-timer="'+type+'">次回更新まで計算中…</small>')+'</article>'
 }).join("")+'</div><p class="reward-disclaimer">NOVAの報酬は仮想コインのみです。現金価値・換金性はありません。報酬計算はNOVA独自のデモ仕様であり、Shuffleの非公開計算式を再現したものではありません。</p>';
}
function updateRewardTimers(){
 document.querySelectorAll("[data-timer]").forEach(el=>{const ms=Math.max(0,nextRewardTime(el.dataset.timer)-Date.now()),days=Math.floor(ms/86400000),hours=Math.floor(ms%86400000/3600000),mins=Math.floor(ms%3600000/60000);el.textContent="次回更新まで "+(days?days+"d ":"")+String(hours).padStart(2,"0")+"h "+String(mins).padStart(2,"0")+"m"});
}
function getVipProgress(){let index=0;for(let i=0;i<vipRanks.length;i++)if(vipWagered>=vipRanks[i].min)index=i;const current=vipRanks[index],next=vipRanks[index+1]||null;return {current,next,progress:next?Math.max(0,Math.min(100,(vipWagered-current.min)/(next.min-current.min)*100)):100,index}}
function renderVIP(){
 const p=getVipProgress(),panel=$("#vipPanel");if(!panel)return;
 panel.innerHTML='<div class="vip-hero"><div class="vip-eyebrow">NOVA CASINO · LOYALTY PROGRAM</div><div class="vip-title-row"><div><div class="vip-overline">YOUR CURRENT TIER</div><h2>'+p.current.name+' <span>VIP</span></h2></div><div class="vip-emblem" aria-hidden="true">✦</div></div><p class="vip-copy">Play with virtual coins, build your tier, and unlock exclusive profile styles.</p><div class="vip-progress-head"><span>YOUR PROGRESS</span><b>'+vipWagered.toLocaleString("en-US")+' / '+(p.next?p.next.min.toLocaleString("en-US"):"MAX")+'</b></div><div class="vip-progress"><i style="width:'+p.progress+'%"></i></div><div class="vip-next">'+(p.next?(p.next.min-vipWagered).toLocaleString("en-US")+' virtual coins to '+p.next.name:'最高ランクに到達しました')+'</div><div class="vip-stats"><div><small>CURRENT TIER</small><b>'+p.current.name+'</b></div><div><small>LIFETIME WAGERED</small><b>'+vipWagered.toLocaleString("en-US")+'</b></div><div><small>NEXT TIER</small><b>'+(p.next?p.next.name:"MAX")+'</b></div></div></div><div class="vip-section-head"><div><span>THE NOVA LADDER</span><h3>VIP RANKS & BENEFITS</h3></div><small>Based on cumulative virtual bets</small></div><div class="vip-rank-grid">'+vipRanks.map((r,i)=>'<article class="vip-rank '+(i===p.index?"is-current":i<p.index?"is-unlocked":"")+'"><div class="vip-rank-top"><span class="vip-rank-icon">'+(i<p.index?"✓":"✦")+'</span><span class="vip-rank-state">'+(i===p.index?"CURRENT":i<p.index?"UNLOCKED":"LOCKED")+'</span></div><h4>'+r.name+'</h4><b class="vip-threshold">'+r.min.toLocaleString("en-US")+' <small>COINS WAGERED</small></b><p>'+r.benefit+'</p></article>').join("")+'</div><p class="vip-disclaimer">VIP progress is stored on this device. All wagers and rewards use demo coins only. Virtual coins have no cash value and cannot be withdrawn or redeemed.</p>';
}
function render(){
 const isVip=view==="vip",isRewards=view==="rewards";$("#vipPanel").style.display=isVip?"block":"none";$("#rewardsPanel").style.display=isRewards?"block":"none";document.querySelector(".hero").style.display=(isVip||isRewards)?"none":"";document.querySelector(".quick-row").style.display=(isVip||isRewards)?"none":"";$("#gameSection").style.display=(isVip||isRewards)?"none":"";
 if(isVip){$("#sectionTitle").textContent="VIP Program";$("#crumb").textContent="VIP Program";renderVIP();return}if(isRewards){$("#sectionTitle").textContent="Your Rewards";$("#crumb").textContent="Your Rewards";renderRewards();updateRewardTimers();return}
 let list=[...games];if(view==="favorites")list=list.filter(g=>favorites.includes(g.id));if(view==="recent")list=list.filter(g=>recent.includes(g.id)).sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id));if(view==="originals")list=list.filter(g=>g.category==="Originals");if(["casino","home"].includes(view)&&category!=="All")list=list.filter(g=>g.category===category);const q=$("#search").value.trim().toLowerCase();if(q)list=list.filter(g=>g.name.toLowerCase().includes(q)||g.category.toLowerCase().includes(q));$("#sectionTitle").textContent=({home:"Trending games",casino:"Casino games",originals:"NOVA Originals",favorites:"Your favorites",recent:"Recently played"})[view]||"Games";$("#crumb").textContent=({home:"Home",casino:"Casino",originals:"Originals",favorites:"Favorites",recent:"Recent games"})[view]||"Casino";$("#categories").style.display=["home","casino"].includes(view)?"flex":"none";$("#gameGrid").innerHTML=list.length?list.map(g=>'<article class="game-card" data-game="'+g.id+'"><div class="game-art" style="background:radial-gradient(circle at 50% 40%,'+g.colors[1]+'99,'+g.colors[0]+' 72%)"><span class="game-badge">'+g.tag+'</span><button class="fav-btn" data-fav="'+g.id+'">'+(favorites.includes(g.id)?"♥":"♡")+'</button>'+gameIcon(g)+'</div><div class="game-info"><div><b>'+g.name+'</b><small>'+g.category+'</small></div><span class="play-arrow">↗</span></div></article>').join(""):'<div class="empty-state">No games here yet.<br><small>Choose another category or explore the casino.</small></div>'
}
function setView(v){view=v;category="All";document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===v));document.querySelectorAll(".category").forEach(b=>b.classList.toggle("active",b.dataset.category==="All"));render();closeMenu()}
function closeMenu(){$("#sidebar").classList.remove("open");$("#scrim").classList.remove("show")}
function openGame(id){
 const g=games.find(x=>x.id===id);if(!g)return;recent=[id,...recent.filter(x=>x!==id)].slice(0,8);save();render();
 const dialog=$("#gameDialog"),body=$("#gameBody");let stage="",hint="Choose your stake · 0–balance",betAmount=100;
 if(g.type==="crash")stage='<div class="crash-game"><div class="crash-readout"><span id="crashStatus">READY TO LAUNCH</span><strong id="crashMult">1.00×</strong></div><svg class="crash-chart" viewBox="0 0 520 230"><path class="chart-grid" d="M0 55H520 M0 110H520 M0 165H520 M130 0V230 M260 0V230 M390 0V230"/><path id="crashArea" class="crash-area"/><polyline id="crashLine" class="crash-line" points="0,215 520,215"/><circle id="crashPoint" class="crash-point" cx="0" cy="215" r="6"/></svg><div class="crash-actions"><button class="game-action" id="crashStart">START ROUND · 100</button><button class="game-action cashout-btn" id="cashout" disabled>CASH OUT</button></div><small class="crash-note">Cash out before the multiplier crashes.</small></div>';
 else if(g.type==="plinko")stage='<div class="plinko-game"><div class="plinko-risk"><span>RISK</span><button class="risk-choice selected" data-risk="low">LOW</button><button class="risk-choice" data-risk="medium">MEDIUM</button><button class="risk-choice" data-risk="high">HIGH</button></div><svg id="plinkoBoard" class="plinko-board" viewBox="0 0 360 380"></svg><button class="game-action" id="dropBall">DROP BALL · 100</button></div>';
 else if(g.type==="slot")stage='<div class="slot-machine"><div class="slot-reels"><div class="reel" id="r1">🍒</div><div class="reel" id="r2">7️⃣</div><div class="reel" id="r3">💎</div></div></div><button class="game-action" id="play">SPIN · 100</button>';
 else if(g.type==="roulette")stage='<div class="roulette-wheel" id="wheel">SPIN</div><div class="pick-row"><button class="game-action" data-pick="red">RED</button><button class="game-action" data-pick="black">BLACK</button></div>';
 else if(g.type==="dice")stage='<div class="dice-display" id="die">⚄</div><div class="pick-row"><button class="game-action" data-dice="low">LOW · 2–7 · ×1.66</button><button class="game-action" data-dice="high">HIGH · 8–12 · ×2.33</button></div>';
 else if(g.type==="mines")stage='<div class="mines-game"><div class="mines-toolbar"><label>MINES <select id="mineCount"><option value="3">3</option><option value="5">5</option><option value="8">8</option><option value="12">12</option></select></label><strong id="mineMultiplier">1.00×</strong></div><div class="mines-grid" id="minesGrid"></div><div class="mines-actions"><button class="game-action" id="minesStart">START MINES</button><button class="game-action secondary-action" id="minesCashout" disabled>CASH OUT</button></div><small class="crash-note">Reveal safe tiles and cash out before finding a mine.</small></div>';
 else if(g.type==="limbo")stage='<div class="limbo-game"><label class="limbo-target">TARGET MULTIPLIER <input id="limboTarget" type="number" min="1.01" max="1000" step="0.01" value="2.00"></label><div class="limbo-result" id="limboResult">—<small>×</small></div><button class="game-action" id="limboPlay">ROLL LIMBO</button><small class="crash-note">Set a target. The result must reach or exceed it.</small></div>';
 else if(g.type==="keno")stage='<div class="keno-game"><div class="keno-head"><span>CHOOSE 1–10 NUMBERS</span><b id="kenoCount">0 / 10</b></div><div class="keno-grid" id="kenoGrid"></div><div class="keno-draw" id="kenoDraw">DRAWN NUMBERS</div><button class="game-action" id="kenoPlay" disabled>DRAW NUMBERS</button></div>';
 else if(g.type==="hilo")stage='<div class="hilo-game"><div class="hilo-streak" id="hiloStreak">STREAK 0 · 1.00×</div><div class="hilo-card" id="hiloCard">?</div><div class="pick-row"><button class="game-action" id="hiloHigher">HIGHER</button><button class="game-action" id="hiloLower">LOWER</button></div><button class="game-action secondary-action" id="hiloCashout" disabled>CASH OUT</button><small class="crash-note">Guess the next card. A correct guess builds your multiplier.</small></div>';
 else if(g.type==="coinflip")stage='<div class="coinflip-game"><div class="coinflip-coin" id="coinflipCoin">?</div><div class="pick-row"><button class="game-action" data-coin="heads">HEADS</button><button class="game-action" data-coin="tails">TAILS</button></div><small class="crash-note">Pick a side. Correct calls pay ×1.96.</small></div>';
 else if(g.type==="wheel")stage='<div class="wheel-game"><div class="wheel-pointer">▼</div><div class="wheel-disc" id="wheelDisc"><span>0×</span><span>0.5×</span><span>0.8×</span><span>1×</span><span>1.2×</span><span>1.5×</span><span>2×</span><span>5×</span></div><button class="game-action" id="wheelPlay">SPIN WHEEL</button></div>';
 else if(g.type==="blackjack")stage='<div class="blackjack-table"><div class="blackjack-hand"><div class="hand-heading"><small>DEALER</small><b id="dealerScore">—</b></div><div class="card-row" id="dealerCards"></div></div><div class="blackjack-divider">VS</div><div class="blackjack-hand"><div class="hand-heading"><small>YOU</small><b id="playerScore">—</b></div><div class="card-row" id="playerCards"></div></div><div class="blackjack-controls"><button class="game-action" id="deal">DEAL · 100</button><button class="game-action secondary-action" id="hit" disabled>HIT</button><button class="game-action secondary-action" id="stand" disabled>STAND</button></div></div>';
 else stage='<div class="feature-symbol" id="featureSymbol">'+gameIcon(g)+'</div><button class="game-action" id="play">PLAY · 100</button>';
 body.innerHTML='<div class="game-screen"><header class="game-screen-head"><button id="gameBack" class="back-game">← Lobby</button><div class="game-screen-brand">NOVA <span>ORIGINALS</span></div><button class="sound-toggle" data-sound-toggle>♫ SOUND ON</button><div class="game-wallet">◈ <b id="gameBalance">'+balance.toLocaleString("en-US")+'</b></div></header><section class="game-stage"><div class="game-kicker">MINE CASINO · DEMO PLAY</div><h2>'+g.name+'</h2><p class="game-hint">'+hint+' · Virtual coins only</p><div class="bet-control"><div class="bet-control-head"><label for="betNumber">BET AMOUNT</label><strong><span id="betDisplay">100</span> <small>COINS</small></strong></div><input id="betRange" class="bet-range" type="range" min="0" max="'+Math.max(0,balance)+'" step="1" value="100"><div class="bet-number-row"><span>0</span><input id="betNumber" type="number" min="0" max="'+Math.max(0,balance)+'" step="1" value="100" inputmode="numeric"><span id="betMaxLabel">'+balance.toLocaleString("en-US")+'</span></div></div><div class="game-play-area">'+stage+'</div><div class="round-result" id="result"><span class="result-label">READY?</span><strong>Good luck.</strong><small>Your round result appears here.</small></div></section><footer class="game-screen-foot">FOR ENTERTAINMENT ONLY · VIRTUAL COINS HAVE NO CASH VALUE</footer></div>';
 let closeGameCleanup=()=>{};
 dialog.showModal();document.body.classList.add("playing-game");SFX.open();syncSoundButtons();
 const back=()=>{dialog.close();document.body.classList.remove("playing-game")};$("#gameBack").addEventListener("click",back);dialog.onclose=()=>{closeGameCleanup();document.body.classList.remove("playing-game")};
 const range=$("#betRange"),number=$("#betNumber");const updateBetUI=value=>{betAmount=Math.max(0,Math.min(balance,Math.floor(Number(value)||0)));range.max=String(balance);number.max=String(balance);range.value=String(betAmount);number.value=String(betAmount);$("#betDisplay").textContent=betAmount.toLocaleString("en-US");$("#betMaxLabel").textContent=balance.toLocaleString("en-US");document.querySelectorAll(".game-action").forEach(b=>{if(/START ROUND|DROP BALL|SPIN|DEAL|PLAY/.test(b.textContent))b.textContent=b.textContent.replace(/(START ROUND|DROP BALL|SPIN|DEAL|PLAY)(?: · [\d,]+)?/,"$1 · "+betAmount.toLocaleString("en-US"))})};range.addEventListener("input",()=>updateBetUI(range.value));number.addEventListener("input",()=>updateBetUI(number.value));const spend=()=>{if(betAmount>balance){toast("Not enough virtual coins.");return false}const wager=betAmount;balance-=wager;vipWagered+=wager;recordRewardWager(wager,g);SFX.bet();save();$("#gameBalance").textContent=balance.toLocaleString("en-US");range.max=String(balance);number.max=String(balance);$("#betMaxLabel").textContent=balance.toLocaleString("en-US");range.disabled=true;number.disabled=true;return true};updateBetUI(betAmount);
 const result=(win,amount,title,detail)=>{if(betAmount===0){win=false;amount=0;title="FREE PLAY";detail="No coins were wagered, so your balance is unchanged."}if(win){balance+=amount;SFX.win()}else SFX.lose();save();$("#gameBalance").textContent=balance.toLocaleString("en-US");const box=$("#result");box.className="round-result "+(win?"is-win":"is-loss");box.innerHTML='<span class="result-label">'+(win?"✦ YOU WIN ✦":"ROUND COMPLETE")+'</span><strong>'+(win?"+"+amount.toLocaleString("en-US")+" COINS":title)+'</strong><small>'+(detail||title)+'</small>';if(win){box.classList.remove("celebrate");void box.offsetWidth;box.classList.add("celebrate")}range.disabled=false;number.disabled=false;updateBetUI(Math.min(betAmount,balance))};
 const plinkoPayouts={low:[3.96,1.58,1.11,.87,.79,.87,1.11,1.58,3.96],medium:[8.93,2.23,1.19,.82,.52,.82,1.19,2.23,8.93],high:[23.14,3.86,1.54,.39,.15,.39,1.54,3.86,23.14]};
 if(g.type==="plinko"){
   const svg=$("#plinkoBoard");let art="";
   for(let row=0;row<8;row++)for(let j=0;j<=row;j++){const x=180+(j-row/2)*34,y=38+row*31;art+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="#d9c17a" stroke="#fff0b0"/>'}
   const labels=plinkoPayouts.low.map(v=>v.toFixed(2));
   for(let i=0;i<9;i++){const x=4+i*39.1;art+='<rect x="'+x+'" y="321" width="37" height="43" rx="5" fill="#203b2a" stroke="#c6a457"/><text data-bin="'+i+'" x="'+(x+18.5)+'" y="347" fill="#f6d984" font-size="10" text-anchor="middle">×'+labels[i]+'</text>'}
   art+='<circle id="plinkoBall" cx="180" cy="14" r="8" fill="#ffdf7e" stroke="#fff5c9" stroke-width="2"/>';svg.innerHTML=art;
 }
 if(g.type==="crash"){
   let active=false,timer=null,start=0,crashAt=0,mult=1;const startBtn=$("#crashStart"),cash=$("#cashout"),readout=$("#crashMult"),status=$("#crashStatus"),line=$("#crashLine"),area=$("#crashArea"),dot=$("#crashPoint");
   const finish=()=>{if(timer)clearInterval(timer);timer=null;active=false;startBtn.disabled=false;cash.disabled=true};
   closeGameCleanup=()=>{if(timer)clearInterval(timer);timer=null;active=false};
   const draw=()=>{const sec=(Date.now()-start)/1000,x=Math.min(510,sec*62),y=Math.max(12,215-Math.log(mult)*65),pts=[];for(let i=0;i<=16;i++){const f=i/16,px=x*f,pm=Math.exp(Math.log(mult)*f),py=Math.max(12,215-Math.log(pm)*65);pts.push(px.toFixed(1)+","+py.toFixed(1))}line.setAttribute("points",pts.join(" "));area.setAttribute("d","M0 230 L"+pts.join(" L")+" L"+x+" 230 Z");dot.setAttribute("cx",x);dot.setAttribute("cy",y)};
   startBtn.addEventListener("click",()=>{if(active||!spend())return;SFX.rise();active=true;start=Date.now();mult=1;crashAt=Math.max(1,Math.floor((.97/(1-Math.random()))*100)/100);startBtn.disabled=true;cash.disabled=false;status.textContent="MULTIPLIER RISING";timer=setInterval(()=>{mult=Math.exp((Date.now()-start)/1000*.28);readout.textContent=mult.toFixed(2)+"×";draw();if(mult>=crashAt){finish();mult=crashAt;readout.textContent=mult.toFixed(2)+"×";status.textContent="CRASHED";SFX.crash();result(false,0,"CRASHED AT "+mult.toFixed(2)+"×","The multiplier ended before cash out.");}},40)});
   cash.addEventListener("click",()=>{if(!active)return;const payout=Math.floor(betAmount*mult);finish();status.textContent="CASHED OUT";SFX.cashout();result(true,payout,"","Cashed out at "+mult.toFixed(2)+"× · payout "+payout+" coins.");});
 }
 if(g.type==="plinko"){
   let risk="low",busy=false;const payouts=plinkoPayouts;
   document.querySelectorAll("[data-risk]").forEach(b=>b.addEventListener("click",()=>{if(busy)return;risk=b.dataset.risk;document.querySelectorAll("[data-risk]").forEach(x=>x.classList.toggle("selected",x===b));document.querySelectorAll("[data-bin]").forEach((x,i)=>x.textContent="×"+payouts[risk][i].toFixed(2))}));
   $("#dropBall").addEventListener("click",async()=>{if(busy||!spend())return;busy=true;const btn=$("#dropBall");btn.disabled=true;const ball=$("#plinkoBall");ball.setAttribute("cx","180");ball.setAttribute("cy","14");let rights=0;
     for(let row=0;row<8;row++){rights+=Math.random()<.5?1:0;SFX.bounce();const x=180+(rights-(row+1)/2)*34,y=38+row*31;await new Promise(resolve=>setTimeout(resolve,180));ball.setAttribute("cx",x);ball.setAttribute("cy",y+7)}
     const multiplier=payouts[risk][rights],payout=Math.floor(betAmount*multiplier);ball.setAttribute("cy","305");result(payout>0,payout,"","Landed in ×"+multiplier+" · payout "+payout+" coins.");busy=false;btn.disabled=false;
   });
 }
 if(g.type==="mines"){
  const grid=$("#minesGrid"),count=$("#mineCount"),startBtn=$("#minesStart"),cashBtn=$("#minesCashout"),multLabel=$("#mineMultiplier");
  let active=false,mines=[],revealed=0,mult=1;
  const paint=()=>{grid.innerHTML=Array.from({length:25},(_,i)=>'<button class="mine-tile" data-mine-tile="'+i+'">+</button>').join("")};
  paint();
  const finish=()=>{active=false;cashBtn.disabled=true;startBtn.disabled=false;count.disabled=false;grid.querySelectorAll("button").forEach((b,i)=>{b.disabled=true;if(mines.includes(i)){b.textContent="✕";b.classList.add("is-mine")}else if(b.classList.contains("safe"))b.textContent="✓"})};
  startBtn.addEventListener("click",()=>{if(active||!spend())return;active=true;revealed=0;mult=1;mines=[];const n=Number(count.value);while(mines.length<n){const x=Math.floor(Math.random()*25);if(!mines.includes(x))mines.push(x)}count.disabled=true;startBtn.disabled=true;cashBtn.disabled=true;multLabel.textContent="1.00×";paint();});
  grid.addEventListener("click",e=>{const tile=e.target.closest("[data-mine-tile]");if(!tile||!active||tile.disabled)return;const i=Number(tile.dataset.mineTile);tile.disabled=true;if(mines.includes(i)){tile.textContent="✕";tile.classList.add("is-mine");finish();SFX.crash();result(false,0,"MINE HIT","A mine ended the round after "+revealed+" safe tiles.");return}tile.textContent="✓";tile.classList.add("safe");revealed++;const n=Number(count.value);mult=.99;for(let j=0;j<revealed;j++)mult*=((25-j)/(25-n-j));multLabel.textContent=mult.toFixed(2)+"×";cashBtn.disabled=false;SFX.bounce()});
  cashBtn.addEventListener("click",()=>{if(!active||!revealed)return;const payout=Math.floor(betAmount*mult);finish();result(true,payout,"","Cashed out after "+revealed+" safe tiles · ×"+mult.toFixed(2)+".")});
  closeGameCleanup=()=>{active=false};
 }
 if(g.type==="limbo"){
  const target=$("#limboTarget"),out=$("#limboResult"),btn=$("#limboPlay");
  btn.addEventListener("click",()=>{if(!spend())return;btn.disabled=true;const t=Math.max(1.01,Math.min(1000,Number(target.value)||2));target.value=t.toFixed(2);out.classList.remove("limbo-pop");void out.offsetWidth;const value=Math.min(1000,.99/Math.max(.00099,Math.random()));setTimeout(()=>{out.innerHTML=value.toFixed(2)+'×<small>RESULT</small>';out.classList.add("limbo-pop");const win=value>=t,payout=win?Math.floor(betAmount*t):0;result(win,payout,"","Target ×"+t.toFixed(2)+" · result ×"+value.toFixed(2)+".");btn.disabled=false},500)});
 }
 if(g.type==="keno"){
  const grid=$("#kenoGrid"),count=$("#kenoCount"),draw=$("#kenoDraw"),btn=$("#kenoPlay");let picks=[];
  grid.innerHTML=Array.from({length:40},(_,i)=>'<button class="keno-number" data-keno="'+(i+1)+'">'+(i+1)+'</button>').join("");
  grid.addEventListener("click",e=>{const b=e.target.closest("[data-keno]");if(!b||b.disabled)return;const n=Number(b.dataset.keno);if(picks.includes(n)){picks=picks.filter(x=>x!==n);b.classList.remove("selected")}else if(picks.length<10){picks.push(n);b.classList.add("selected")}count.textContent=picks.length+" / 10";btn.disabled=picks.length<1});
  btn.addEventListener("click",()=>{if(!picks.length||!spend())return;btn.disabled=true;grid.querySelectorAll("button").forEach(b=>b.disabled=true);const pool=Array.from({length:40},(_,i)=>i+1),drawn=[];while(drawn.length<10){const idx=Math.floor(Math.random()*pool.length);drawn.push(pool.splice(idx,1)[0])}const hits=picks.filter(x=>drawn.includes(x)).length;const rates={1:[0,3],2:[0,1,5],3:[0,1,2,10],4:[0,0,1,4,20],5:[0,0,1,2,8,35],6:[0,0,0,2,5,15,60],7:[0,0,0,1,3,8,25,100],8:[0,0,0,0,2,5,15,50,200],9:[0,0,0,1,2,5,12,35,100,300],10:[0,0,0,1,2,4,10,25,75,200,500]};const payout=Math.floor(betAmount*(rates[picks.length]?.[hits]||0));draw.innerHTML='DRAWN: '+drawn.sort((a,b)=>a-b).map(n=>'<b class="'+(picks.includes(n)?"hit":"")+'">'+n+'</b>').join(" ");grid.querySelectorAll("[data-keno]").forEach(b=>{if(drawn.includes(Number(b.dataset.keno)))b.classList.add("drawn")});result(payout>0,payout,payout?"":"No matches paid this round.","Matched "+hits+" of "+picks.length+" picks · payout "+payout+".");btn.disabled=false;grid.querySelectorAll("button").forEach(b=>b.disabled=false)});
 }
 if(g.type==="hilo"){
  let active=false,current=2,streak=0;const card=$("#hiloCard"),higher=$("#hiloHigher"),lower=$("#hiloLower"),cash=$("#hiloCashout"),st=$("#hiloStreak");
  const mult=()=>Math.pow(1.9,streak);
  const reset=()=>{active=false;higher.disabled=false;lower.disabled=false;cash.disabled=true};
  const begin=()=>{if(active||!spend())return;active=true;current=1+Math.floor(Math.random()*13);streak=0;card.textContent=["A","2","3","4","5","6","7","8","9","10","J","Q","K"][current-1];higher.disabled=false;lower.disabled=false;cash.disabled=true;st.textContent="STREAK 0 · 1.00×"};
  const guess=async dir=>{if(!active)return;higher.disabled=true;lower.disabled=true;const previous=current,next=1+Math.floor(Math.random()*13),win=dir==="higher"?next>previous:next<previous;await new Promise(r=>setTimeout(r,320));card.textContent=["A","2","3","4","5","6","7","8","9","10","J","Q","K"][next-1];if(!win){reset();result(false,0,"WRONG GUESS","The next card was "+(next>previous?"higher":next<previous?"lower":"equal")+".");return}current=next;streak++;st.textContent="STREAK "+streak+" · "+mult().toFixed(2)+"×";cash.disabled=false;higher.disabled=false;lower.disabled=false;SFX.card()};
  higher.addEventListener("click",()=>{if(!active)begin();else guess("higher")});lower.addEventListener("click",()=>{if(!active)begin();else guess("lower")});
  cash.addEventListener("click",()=>{if(!active||!streak)return;const payout=Math.floor(betAmount*mult());reset();result(true,payout,"","Cashed out at streak "+streak+" · ×"+mult().toFixed(2)+".")});
  closeGameCleanup=()=>{active=false};
 }
 if(g.type==="coinflip"){
  const coin=$("#coinflipCoin");document.querySelectorAll("[data-coin]").forEach(b=>b.addEventListener("click",()=>{if(!spend())return;document.querySelectorAll("[data-coin]").forEach(x=>x.disabled=true);const pick=b.dataset.coin,land=Math.random()<.5?"heads":"tails";coin.classList.remove("coinflip-spin");void coin.offsetWidth;coin.classList.add("coinflip-spin");SFX.spin();setTimeout(()=>{coin.textContent=land==="heads"?"H":"T";coin.dataset.side=land;const win=pick===land;result(win,win?Math.floor(betAmount*1.96):0,"","You picked "+pick+". It landed "+land+".");document.querySelectorAll("[data-coin]").forEach(x=>x.disabled=false)},850)}));
 }
 if(g.type==="wheel"){
  const disc=$("#wheelDisc"),btn=$("#wheelPlay"),multipliers=[0,.5,.8,1,1.2,1.5,2,5];btn.addEventListener("click",()=>{if(!spend())return;btn.disabled=true;const idx=Math.floor(Math.random()*multipliers.length),m=multipliers[idx],angle=360*5+idx*45+Math.random()*30;disc.style.transform="rotate("+angle+"deg)";SFX.spin();setTimeout(()=>{const payout=Math.floor(betAmount*m);result(payout>0,payout,"","The wheel landed on ×"+m.toFixed(2)+".");btn.disabled=false},1900)});
 }
 $("#play")?.addEventListener("click",()=>{if(!spend())return;const btn=$("#play");btn.disabled=true;$("#result").className="round-result is-playing";$("#result").innerHTML='<span class="result-label">GOOD LUCK</span><strong>Rolling...</strong><small>Let’s see what lands.</small>';if(g.type==="slot"){const symbols=["🍒","7️⃣","💎","🔔","⭐"];let ticks=0;const timer=setInterval(()=>{SFX.tick();[1,2,3].forEach(i=>$("#r"+i).textContent=symbols[Math.floor(Math.random()*symbols.length)]);ticks++;if(ticks>=9){clearInterval(timer);const reels=[1,2,3].map(()=>symbols[Math.floor(Math.random()*symbols.length)]);reels.forEach((v,i)=>$("#r"+(i+1)).textContent=v);const triple=reels[0]===reels[1]&&reels[1]===reels[2],pair=reels[0]===reels[1]||reels[0]===reels[2]||reels[1]===reels[2],win=triple?Math.floor(betAmount*6.25):pair?Math.floor(betAmount*1.5):0;result(win>0,win,win?"":"No match",win?"Three reels aligned!":"No matching combination this time.");btn.disabled=false}},100)}else{setTimeout(()=>{const win=Math.random()<.40?Math.floor(betAmount*2.4):0;$("#featureSymbol").classList.add("feature-pop");result(win>0,win,win?"":"No win this round.",win?"A lucky hit!":"Give it another go.");btn.disabled=false},850)}});
 document.querySelectorAll("[data-pick]").forEach(b=>b.addEventListener("click",()=>{if(!spend())return;document.querySelectorAll("[data-pick]").forEach(x=>x.disabled=true);$("#wheel").classList.remove("spin-wheel");void $("#wheel").offsetWidth;$("#wheel").classList.add("spin-wheel");SFX.spin();setTimeout(()=>{const pocket=Math.floor(Math.random()*37),redPockets=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36],color=pocket===0?"green":redPockets.includes(pocket)?"red":"black",win=color===b.dataset.pick?betAmount*2:0;$("#wheel").textContent=pocket===0?"0":color.toUpperCase();result(win>0,win,"The ball landed "+(pocket===0?"0 · green":pocket+" · "+color)+".",win?"Your color matched the result!":"Your pick missed this round.");document.querySelectorAll("[data-pick]").forEach(x=>x.disabled=false)},1100)}));
 document.querySelectorAll("[data-dice]").forEach(b=>b.addEventListener("click",()=>{if(!spend())return;document.querySelectorAll("[data-dice]").forEach(x=>x.disabled=true);SFX.dice();const n1=1+Math.floor(Math.random()*6),n2=1+Math.floor(Math.random()*6),n=n1+n2;const faces=["⚀","⚁","⚂","⚃","⚄","⚅"];$("#die").textContent=faces[n1-1]+" "+faces[n2-1];$("#die").classList.remove("dice-roll");void $("#die").offsetWidth;$("#die").classList.add("dice-roll");const high=b.dataset.dice==="high",win=(n>=8)===high,payout=win?Math.floor(betAmount*(high?2.33:1.66)):0;setTimeout(()=>{result(win,payout,"Rolled "+n+".",win?"Your prediction was correct · payout ×"+(high?"2.33":"1.66")+".":"The dice went the other way.");document.querySelectorAll("[data-dice]").forEach(x=>x.disabled=false)},450)}));
 if(g.type==="blackjack"){
   const suits=["♠","♥","♦","♣"],ranks=["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
   let shoe=[],player=[],dealer=[],inRound=false,roundOver=true;
   const hitBtn=$("#hit"),standBtn=$("#stand"),dealBtn=$("#deal");
   const makeShoe=()=>{shoe=[];for(const suit of suits)for(const rank of ranks)shoe.push({suit,rank});for(let i=shoe.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shoe[i],shoe[j]]=[shoe[j],shoe[i]]}};
   const score=hand=>{let total=0,aces=0;for(const c of hand){if(c.rank==="A"){total+=11;aces++}else total+=["J","Q","K"].includes(c.rank)?10:Number(c.rank)}while(total>21&&aces){total-=10;aces--}return total};
   const cardsHTML=(hand,hideHole=false,animateIndex=-1,dealOrder=-1,isDealer=false)=>hand.map((c,i)=>{const entering=animateIndex===-2||(animateIndex>=0&&i===animateIndex);const motion=entering?" card-slide-in":"";const order=dealOrder>=0?(isDealer?(i===0?1:3):(i===0?0:2)):0;const delay=entering?Math.max(0,order)*520:0;const anim=entering?"animation:"+(isDealer?"cardSlideDealer":"cardSlidePlayer")+" .72s cubic-bezier(.2,.72,.22,1) both;animation-delay:"+delay+"ms;":"";if(hideHole&&i===1)return '<div class="playing-card card-back'+motion+'" style="'+anim+'">✦</div>';const red=c.suit==="♥"||c.suit==="♦";return '<div class="playing-card '+(red?"red-card":"")+motion+'" style="'+anim+'"><span>'+c.rank+'</span><span>'+c.suit+'</span></div>'}).join("");
   const playDealSounds=(count,offset=0)=>{for(let i=0;i<count;i++)setTimeout(()=>SFX.card(),offset+i*520)};
   const paint=(hide,playerMotion=-1,dealerMotion=-1,dealOrder=-1)=>{$("#playerCards").innerHTML=cardsHTML(player,false,playerMotion,dealOrder,false);$("#dealerCards").innerHTML=cardsHTML(dealer,hide,dealerMotion,dealOrder,true);$("#playerScore").textContent=player.length?score(player):"—";$("#dealerScore").textContent=dealer.length?(hide?"?":score(dealer)):"—"};
   const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
   const endRound=(outcome,title,detail,payout)=>{roundOver=true;inRound=false;hitBtn.disabled=true;standBtn.disabled=true;dealBtn.disabled=false;paint(false);if(outcome==="win")result(true,payout,title,detail);else if(outcome==="push")result(true,betAmount,title,detail+" Your bet is returned.");else result(false,0,title,detail)};
   const dealerTurn=async()=>{const wasHidden=$("#dealerCards .card-back");paint(false);const hole=$("#dealerCards .playing-card:nth-child(2)");if(wasHidden&&hole){hole.classList.add("card-reveal");SFX.card();await wait(380)}while(score(dealer)<17&&dealer.length<12){dealer.push(shoe.pop());paint(false,-1,dealer.length-1);SFX.card();await wait(560)}const p=score(player),d=score(dealer);if(d>21||p>d)endRound("win","", "You beat the dealer · You "+p+" / Dealer "+d+".",betAmount*2);else if(p===d)endRound("push","PUSH","Both hands scored "+p+".",betAmount);else endRound("loss","DEALER WINS","You "+p+" / Dealer "+d+".",0)};
   dealBtn.addEventListener("click",async()=>{if(inRound||!spend())return;makeShoe();SFX.shuffle();player=[shoe.pop(),shoe.pop()];dealer=[shoe.pop(),shoe.pop()];inRound=true;roundOver=false;dealBtn.disabled=true;hitBtn.disabled=true;standBtn.disabled=true;paint(true,-2,-2,1);playDealSounds(4);await wait(1900);if(!inRound)return;hitBtn.disabled=false;standBtn.disabled=false;const p=score(player);if(p===21){const wasHidden=$("#dealerCards .card-back");paint(false);const hole=$("#dealerCards .playing-card:nth-child(2)");if(wasHidden&&hole){hole.classList.add("card-reveal");SFX.card();await wait(380)}if(score(dealer)===21)endRound("push","PUSH","Both you and the dealer have blackjack.",betAmount);else endRound("win","BLACKJACK!","Natural 21 · pays 3:2.",Math.floor(betAmount*2.5))}else $("#result").innerHTML='<span class="result-label">YOUR TURN</span><strong>Hit or stand?</strong><small>Dealer reveals the hole card after you stand.</small>'});
   hitBtn.addEventListener("click",async()=>{if(!inRound)return;hitBtn.disabled=true;standBtn.disabled=true;player.push(shoe.pop());paint(true,player.length-1);SFX.card();await wait(560);const p=score(player);if(p>21)endRound("loss","BUST · "+p,"You went over 21.",0);else if(p===21)await dealerTurn();else{hitBtn.disabled=false;standBtn.disabled=false}});
   standBtn.addEventListener("click",()=>{if(inRound){hitBtn.disabled=true;standBtn.disabled=true;dealerTurn()}});
 }
}
$("#balance").textContent=balance.toLocaleString("en-US");syncSoundButtons();document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));document.querySelectorAll(".category").forEach(b=>b.addEventListener("click",()=>{category=b.dataset.category;document.querySelectorAll(".category").forEach(x=>x.classList.toggle("active",x===b));render()}));$("#gameGrid").addEventListener("click",e=>{const fav=e.target.closest("[data-fav]");if(fav){e.stopPropagation();const id=fav.dataset.fav;favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];save();render();return}const card=e.target.closest("[data-game]");if(card)openGame(card.dataset.game)});$("#search").addEventListener("input",render);
document.querySelector("#rewardsPanel")?.addEventListener("click",e=>{const b=e.target.closest("[data-claim]");if(b)claimReward(b.dataset.claim)});
setInterval(()=>{if(view==="rewards"){updateRewardTimers();renderRewards()}},60000);$("#menuBtn").addEventListener("click",()=>{$("#sidebar").classList.add("open");$("#scrim").classList.add("show")});$("#sideClose").addEventListener("click",closeMenu);$("#scrim").addEventListener("click",closeMenu);$("#dialogClose").addEventListener("click",()=>$("#gameDialog").close());$("#exploreBtn").addEventListener("click",()=>{$("#gameSection").scrollIntoView({behavior:"smooth"});setView("casino")});$("#viewAll").addEventListener("click",()=>setView("casino"));render();