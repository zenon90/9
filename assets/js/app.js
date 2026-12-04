const drawer=document.getElementById('drawer'),overlay=document.getElementById('overlay');
function setDrawer(open){drawer?.classList.toggle('open',open);overlay?.classList.toggle('open',open);drawer?.setAttribute('aria-hidden',String(!open))}
document.getElementById('menuButton')?.addEventListener('click',()=>setDrawer(true));document.getElementById('closeDrawer')?.addEventListener('click',()=>setDrawer(false));overlay?.addEventListener('click',()=>setDrawer(false));
const music=document.getElementById('music'),musicButton=document.getElementById('musicButton');let playing=false;
musicButton?.addEventListener('click',()=>{if(playing){music.pause();musicButton.textContent='▶';playing=false}else{music.play().then(()=>{musicButton.textContent='Ⅱ';playing=true}).catch(()=>{})}});
document.getElementById('assistantButton')?.addEventListener('click',()=>alert('المساعدة الذكية جاهزة للربط الآمن بمفتاح Gemini.'));