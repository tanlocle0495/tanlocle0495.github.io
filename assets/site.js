// Public website settings. Do not put secrets or API keys here.
const SITE_CONFIG = {
  primaryEmail: 'letanloc1941995@gmail.com',
  supportEmail: '', // Optional second public email address
  games: {
    checkers: { googlePlay: '', appStore: '', screenshots: [] },
    zigvane: { googlePlay: '', appStore: '', screenshots: [] }
  }
};
// Screenshots example: { src: '/assets/screenshots/checkers/home.webp', alt: 'Checkers home screen' }
const validStore = (url, platform) => {try {const u=new URL(url);return u.protocol==='https:' && (platform==='googlePlay' ? u.hostname==='play.google.com' && u.pathname==='/store/apps/details' && !!u.searchParams.get('id') : u.hostname==='apps.apple.com' && /\/id\d+/.test(u.pathname));}catch{return false;}};
for (const [id, game] of Object.entries(SITE_CONFIG.games)) {
  let live=false;
  for (const platform of ['googlePlay','appStore']) {
    if(validStore(game[platform],platform)) {document.querySelectorAll(`[data-store="${id}:${platform}"]`).forEach(a=>{a.href=game[platform];a.hidden=false;}); live=true;}
  }
  if(live) document.querySelectorAll(`[data-status="${id}"]`).forEach(e=>e.hidden=true);
  const gallery=document.querySelector(`[data-gallery="${id}"]`);
  if(gallery && game.screenshots.length){const grid=gallery.querySelector('.screen-grid');for(const shot of game.screenshots){if(!shot.src||!shot.alt)continue;const f=document.createElement('figure');const img=document.createElement('img');img.src=shot.src;img.alt=shot.alt;img.loading='lazy';const cap=document.createElement('figcaption');cap.textContent=shot.alt;f.append(img,cap);grid.append(f);} if(grid.children.length)gallery.hidden=false;}
}
if(SITE_CONFIG.supportEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(SITE_CONFIG.supportEmail)){
  document.querySelectorAll('[data-support-email]').forEach(a=>{a.href='mailto:'+SITE_CONFIG.supportEmail;a.textContent=SITE_CONFIG.supportEmail;});
  document.querySelectorAll('[data-extra-support]').forEach(e=>e.hidden=false);
  document.querySelectorAll('[data-game-support]').forEach(a=>a.href='mailto:'+SITE_CONFIG.supportEmail+'?subject='+encodeURIComponent(a.dataset.gameSupport+' support'));
}
document.querySelectorAll('[data-primary-email]').forEach(a=>{a.href='mailto:'+SITE_CONFIG.primaryEmail;a.textContent=SITE_CONFIG.primaryEmail;});
