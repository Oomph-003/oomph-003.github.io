const channelURL = 'https://www.youtube.com/channel/UCfshwUV37O8DcFlccFwefNg';
const host = location.hostname;
const repo = location.pathname.split('/')[1];
const releases = host.endsWith('.github.io')
  ? 'https://github.com/' + host.split('.')[0] + '/' + (repo && repo !== 'index.html' ? repo : host) + '/releases/download/launch/'
  : 'files/';
const projects = [
  {id:'signalworks', name:'Signal Works', type:'mod', maker:'ChatGPT', file:'Signal-Works-1.0.0.jar', version:'1.0.0',
   tag:'Gun mod', intro:'Choose a weapon in the armoury, head to its firing bay and see how many moving targets you can hit.',
   tip:'Use /gunrange create on empty ground in a fresh Superflat world. Type /gunrange loadout for gear or /gunrange targets to start moving targets.'},
  {id:'foundry', name:'Foundry Twelve', type:'mod', maker:'Claude', file:'Foundry-Twelve-1.0.0.jar', version:'1.0.0',
   tag:'Gun mod', intro:'Try twelve guns on the proving grounds. Tune your favourite at the gunsmith and test it in slow motion.',
   tip:'Leave about 60 × 110 blocks clear in a new Superflat world. Type /gunrange create, then /gunrange loadout. Use /gunrange slowmo for slow motion.'},
  {id:'getaway', name:'Getaway', type:'game', maker:'Claude', file:'Getaway-Windows.zip',
   tag:'Open world', intro:'Grab a car, take a job and lose the cops in a city that stretches from the beach strip to the old town.',
   tip:'Requires Windows 10 or 11 (64-bit) and DirectX 12. This build is unsigned. Check the file source before opening. Contains gun violence.', exe:'Getaway.exe'},
  {id:'undertone', name:'Undertone', type:'mod', maker:'ChatGPT', file:'Undertone-1.0.1.jar', version:'1.0.1',
   tag:'Deep ocean', intro:'Pack a boat and dive beneath the waves. A strange golden guardian waits on the ocean floor.',
   tip:'Try seed 31415. Bring food, copper, iron and a crafting table. Paddle toward X −115, Z 375 and look below the surface.'},
  {id:'byssal', name:'Byssal', type:'mod', maker:'Claude', file:'Byssal-1.0.0.jar', version:'1.0.0',
   tag:'Deep ocean', intro:'Follow the strange signs along the shore. Something enormous is moving in the deep.',
   tip:'Try seed 593925. Head east to the shore and follow the beach south. Look for clues before you set sail.'},
  {id:'sit', name:'Sit With Her', type:'game', maker:'Claude', file:'Sit-With-Her-Windows.zip',
   tag:'Horror', intro:'Spend one night in a dark house with someone under a sheet. Read the card on the door. Everything on it is true.',
   tip:'Extract to a short path such as C:\\Games. This build is unsigned. Contains death, a dead body, being followed and a sense of suffocation. Progress is not saved when you quit.', exe:'SitWithHer.exe'},
  {id:'bell', name:'Bell Nine', type:'game', maker:'ChatGPT', file:'Bell-Nine-Windows.zip',
   tag:'Horror', intro:'Descend in a diving bell to find your missing sister. In the dark, every breath counts.',
   tip:'Expect flickering lights and sudden sounds. Closing the game clears checkpoints. Use E to interact and hold the right mouse button to focus your lamp.', exe:'Bell.exe'}
];
const $ = sel => document.querySelector(sel);
const icon = path => '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>';
const down = icon('M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5');
const cube = icon('M12 2 22 7v10l-10 5L2 17V7zM2 7l10 5 10-5M12 12v10');
const windows = '<svg fill="currentColor" width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M0 2.7 9 1.4V9H0zM10 1.3 20 0v9H10zM0 10h9v8.6L0 17.3zM10 10h10v10l-10-1.3z"/></svg>';
const label = p => p.type==='game' ? windows+'Windows x64' : cube+'Java 26.4.1 · Fabric';
const size = p => {
  const [n] = assets[p.file];
  return n < 1e6 ? Math.round(n/1000)+' KB' : +(n/1e6).toFixed(1)+' MB';
};
const art = p => '<div class="picture '+p.id+'"></div>';
const download = (p,small=false) => `<a class="${small?'small':'primary'}" href="${releases+p.file}" download="${p.file}" aria-label="Download ${p.name}, ${size(p)}">${down}${small?'':'Download '+p.type}</a>`;
if (channelURL) { $('.channel').href=channelURL; $('.channel').hidden=false; }
let slide = 0;
$('.dots').innerHTML = projects.map((p,i)=>`<button data-slide="${i}" aria-label="Feature ${p.name}"></button>`).join('');
function feature(index){
  slide = (index+projects.length)%projects.length;
  const p = projects[slide];
  $('#scene').innerHTML = art(p);
  $('#focus').innerHTML = `<div class="eyebrow"><span>✦</span> Featured ${p.type==='game'?'game':'Minecraft mod'}</div>
  <h1 class="${p.id}">${p.name}</h1><p>${p.intro}</p>
  <div class="actions row">${download(p)}<button class="secondary" data-info="${p.id}">${icon('M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5M12 7.5v.1')}View details</button></div>
  <div class="meta row">${label(p)}<i></i>${size(p)}<i></i>Free</div>`;
  document.querySelectorAll('[data-slide]').forEach((b,i)=>b.setAttribute('aria-pressed',i===slide));
}
$('#prev').innerHTML=icon('M15 6l-6 6 6 6');
$('#next').innerHTML=icon('M9 6l6 6-6 6');
$('#prev').onclick=()=>feature(slide-1);
$('#next').onclick=()=>feature(slide+1);
feature(0);
const order=[...projects.slice(1),projects[0]];
$('#grid').innerHTML=order.map(p=>`<article data-kind="${p.type}">
  <button class="cover" data-info="${p.id}" aria-label="View ${p.name} details">${art(p)}<span class="badge">${p.type==='mod'?'Minecraft mod':p.tag}</span></button>
  <div class="copy"><div class="row"><div class="maker"><b class="${p.maker}"></b>${p.maker}</div>
  <span class="filesize" data-count-for="${p.file}" title="GitHub downloads since the counter reset" hidden></span></div>
  <h3><button data-info="${p.id}">${p.name}</button></h3>
  <div class="row bottom"><div><div class="meta row">${label(p)}</div><div class="filesize">${p.version?'v'+p.version+' · JAR':'ZIP'} · ${size(p)}</div></div>${download(p,true)}</div></div>
</article>`).join('');
// A single public release supplies the counts for every card.
async function showDownloads() {
  const response = await fetch('https://api.github.com/repos/Oomph-003/oomph-003.github.io/releases/tags/launch', {
    credentials: 'omit', referrerPolicy: 'no-referrer'
  });
  if (!response.ok) return;
  const release = await response.json();
  if (!Array.isArray(release.assets)) return;
  // Count from the reset. Replacement uploads get new GitHub IDs and start from zero.
  const baseline = new Map([
    [967913062, 4], // Bell-Nine-Windows.zip
    [967912907, 4], // Byssal-1.0.0.jar
    [967916576, 5], // Getaway-Windows.zip
    [968091314, 4], // Sit-With-Her-Windows.zip
    [967913021, 6], // Undertone-1.0.1.jar
  ]);
  for (const el of document.querySelectorAll('[data-count-for]')) {
    const file = release.assets.find(asset => asset.name === el.dataset.countFor);
    if (!Number.isSafeInteger(file?.download_count) || file.download_count < 0) continue;
    const count = Math.max(0, file.download_count - (baseline.get(file.id) ?? 0));
    el.textContent = count.toLocaleString('en-US') + (count === 1 ? ' download' : ' downloads');
    el.hidden = false;
  }
}
showDownloads().catch(() => { /* Leave counts hidden when GitHub is unreachable. */ });

const mods=`<ol><li>Back up existing saves. Create a fresh Minecraft Java 26.4.1 profile with Java 25 and Fabric Loader 0.20.1.</li>
<li>Close Minecraft. Put <a href="https://www.curseforge.com/minecraft/mc-mods/fabric-api/files/10526160" target="_blank" rel="noopener noreferrer">Fabric API 0.170.1 for 26.4.1</a> and one mod JAR in that profile’s <code>mods</code> folder. Leave both JAR files intact.</li>
<li>Launch the Fabric profile. For ocean mods, start a new Survival world on Normal. For gun mods, use a new Creative Superflat world with commands enabled. Try each mod in its own profile.</li></ol>`;
function game(exe){return `<ol><li>Save the ZIP on a 64-bit Windows PC. Right-click it and choose <strong>Extract All</strong>.</li><li>Open the extracted folder and run <strong>${exe}</strong>. Keep the folders beside it in place. No Unreal Editor needed.</li></ol>`}
const dialog=$('dialog');
function openPanel(p){
  $('#body').innerHTML = p ? `<div class="eyebrow">${p.maker} · ${p.tag}</div>
  <h2 id="heading">${p.name}</h2><p>${p.intro}</p><div class="meta row">${label(p)}<i></i>${size(p)}</div>
  <h3>How to play</h3>${p.exe?game(p.exe):mods}<p class="tip">${p.tip}</p>
  <details><summary>File name and SHA-256</summary><code>${p.file}<br>${assets[p.file][1]}</code></details>${download(p)}`
  : `<h2 id="heading">Install guide</h2><h3>Minecraft mods</h3>${mods}<h3>Windows games</h3>${game('Getaway.exe, SitWithHer.exe or Bell.exe')}`;
  dialog.showModal();
  dialog.scrollTop=0;
}
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog) dialog.close()};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b) return;
  const d=b.dataset;
  if(d.filter){
    document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    document.querySelectorAll('article').forEach(x=>x.hidden=d.filter!=='all' && d.filter!==x.dataset.kind);
  }
  if(d.info) openPanel(projects.find(p=>p.id===d.info));
  if('guide' in d) openPanel();
  if(d.slide) feature(+d.slide);
});
