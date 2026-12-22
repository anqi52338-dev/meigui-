/* Cloud Picnic — presentation only. Keep the same storage, navigation and widget actions. */
(function(){
 const A=PicnicArt,T=PalaisTheme;
 T.list=[
  ['picnic','云朵野餐','晴空蓝','#b2deff','#fff1ad','#bddd97','#3875a9'],
  ['apricot','杏子果酱','蜜桃橙','#ffcfb0','#ffe8a3','#c9dd96','#af5535'],
  ['lilac','紫芋星糖','香芋紫','#d5c8ff','#ffdaed','#badbd3','#7357ae'],
  ['pear','青梨花园','新叶绿','#b6e6cf','#fff1af','#a8d290','#28785e']
 ].map(([id,name,note,sky,sun,grass,accent])=>({id,name,note,en:note,meta:sky,swatches:[sky,sun,grass,accent]}));
 T.storageKey='palais.theme39';T.fallback='picnic';
 T.mascots=[{id:'dog',name:'吐司狗'},{id:'cat',name:'牛奶猫'},{id:'bunny',name:'棉花兔'}];
 T.mascot=function(store){try{const id=(store||localStorage).getItem(this.mascotKey);if(this.mascots.some(m=>m.id===id))return id}catch{}return 'dog'};
 const apply=T.apply;
 T.apply=function(id,doc){
  const active=apply.call(this,id,doc);
  if(doc)this.find(active).swatches.forEach((v,i)=>doc.documentElement.style.setProperty(['--sky','--sun','--grass','--accent'][i],v));
  return active;
 };
 T.apply(T.current(),document);
 const theme=()=>openThemePicker(()=>{if(tab==='home'||tab==='me')render()});
 openThemePicker=function(after){
  const now=T.current(),pet=T.mascot();
  const d=panel(`<div class="pic-picker"><h2>主题配色</h2><div class="pic-palette">${T.list.map(t=>`<button data-theme-id="${t.id}" aria-pressed="${t.id===now}" style="--sky:${t.swatches[0]};--grass:${t.swatches[2]}"><span>${A.hero(pet)}</span><strong>${t.name}</strong><small>${t.id===now?'使用中':t.note}</small></button>`).join('')}</div>
   <h3>桌面伙伴</h3><div class="pic-pets">${T.mascots.map(m=>`<button data-mascot-id="${m.id}" aria-pressed="${m.id===pet}">${A.mascot(m.id)}${m.name}</button>`).join('')}</div>
   <button class="primary full" id="closeTheme">完成</button></div>`);
  d.querySelectorAll('[data-theme-id],[data-mascot-id]').forEach(b=>b.onclick=()=>{
   const {themeId,mascotId}=b.dataset;
   if(themeId)T.apply(themeId,document);
   if(!(themeId?T.save(themeId):T.setMascot(mascotId,document)))toast('无法保存外观，请检查存储空间');
   d.close();if(typeof after==='function')after();openThemePicker(after);
  });
  $('#closeTheme').onclick=()=>d.close();
 };
 // Channel and action glyphs retain the existing hit areas and accessible labels.
 const glyphs={camera:'album',image:'album',chat:'wechat',book:'read22',moments:'memory',gear:'settings',cal:'calendar',note:'memos',wallet:'expenses',star:'simulator',sun:'weather',smile:'stickers',compass:'memory',card:'book',fav:'diary',folder:'memos'};
 const lines={
  back:'M20 12H4M11 5L4 12L11 19',chev:'M9 6Q12 8 15 12Q12 16 9 18',
  plusc:'M5 4Q12 1 19 4Q23 12 19 20Q12 23 5 20Q1 12 5 4ZM12 8V16M8 12H16',
  voice:'M6 9Q3 12 6 15M11 6Q5 12 11 18M16 4Q24 12 16 20M14 9Q17 12 14 15',
  search:'M16 16L21 21M18 10A7.5 7.5 0 1 1 3 10A7.5 7.5 0 1 1 18 10M7 9Q7 7 10 6',
  heart:'M12 20C-7 9 6-1 12 7C18-1 31 9 12 20Z',comment:'M6 4H18Q22 4 22 9V14Q22 18 17 18H12L6 21V18Q2 18 2 13V9Q2 4 6 4ZM7 10H17M7 14H12',
  bell:'M4 17Q6 13 6 10A6 6 0 0 1 18 10Q18 13 20 17Q12 19 4 17ZM10 21H14M12 2V4',
  pin:'M12 22Q4 15 4 10A8 8 0 1 1 20 10Q20 15 12 22ZM15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10',
  edit:'M5 14L16 3L21 8L10 19L3 21ZM13 6L18 11M13 21H21',
  kbd:'M6 5H18Q22 5 22 9V15Q22 19 18 19H6Q2 19 2 15V9Q2 5 6 5ZM6 10H7M11 10H13M17 10H18M8 14H16'
 };
 for(const [name,id] of Object.entries(glyphs))WX19_PATHS[name]=A.icon(id).replace('<svg ','<svg width="24" height="24" ');
 for(const [name,d] of Object.entries(lines))WX19_PATHS[name]='<path d="'+d+'" stroke-width="2"/>';
 WX19_PATHS.more='<g fill="var(--sky)" stroke="var(--stroke)"><circle cx="4" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="20" cy="12" r="2.2"/></g>';
 const page=document.querySelector('.page');
 page.insertAdjacentHTML('afterbegin',`<div class="pic-land" aria-hidden="true"><i>${A.cloud}</i><i>${A.cloud}</i><i>${A.star}</i><i>${A.flower}</i><i>${A.flower}</i><i>${A.star}</i></div>
  <div class="pic-brand">${A.logo}<b>玫瑰小手机</b></div>
  <div class="pic-tools"><button id="picStyle">${A.flower}换主题</button><button id="picShare"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="12" height="13" rx="3"/><path d="M4 16V6Q4 3 7 3H17"/></svg>复制链接</button></div>`);
 $('#picStyle').onclick=theme;$('#picShare').onclick=()=>$('#share').click();
 const app=id=>`<button class="pic-app" data-go="${id}"><span>${A.icon(id)}</span><small>${escapeHtml(desktopApps[id][1])}</small></button>`;
 const row=ids=>`<div class="pic-row">${ids.map(app).join('')}</div>`;
 const oldDesktop=renderDesktop;
 renderDesktop=function(){
  oldDesktop();
  const wrap=$('#desktopPages'),[first,second,third]=wrap.children;
  const music=$('#musicWidget22'),water=$('.water-widget24'),calendar=$('.month-widget'),tasks=$('.todo-widget'),weather=$('#desktopWeather');
  wrap.parentNode.className='pic-desktop';
  wrap.parentNode.querySelector('.desktop-heading').remove();
  wrap.className='pic-pages';
  [...wrap.children].forEach(p=>p.className='pic-sheet');
  first.innerHTML=`<button class="pic-hero" id="desktopTheme" aria-label="切换桌面主题和伙伴">${A.hero(T.mascot())}<span class="pic-clock"><b id="bigTime"></b><small>${desktopDate()}</small></span></button>
   ${row(['wechat','homeland','diary','album'])}<div class="pic-duo"></div>${row(['shop','music','calendar','weather'])}`;
  $('#desktopTheme').onclick=theme;
  time();
  water.className='pic-water';music.className='pic-music';
  $('#picStyle').title='切换桌面主题';
  water.querySelector('.glass24').outerHTML=A.icon('glass');
  music.querySelector('.record22').outerHTML=`<i>${A.icon('music')}</i>`;
  first.querySelector('.pic-duo').append(water,music);
  second.innerHTML=`<div class="pic-planner"></div>${row(['todos','period','expenses','memos'])}${row(['read22','book','memory','stickers'])}`;
  second.querySelector('.pic-planner').append(calendar,tasks);
  third.innerHTML=`<div class="pic-story"><span>${A.icon('simulator')}</span><div><small>STORY CLUB</small><b>故事放映室</b></div>${A.mascot(T.mascot())}</div>
   ${row(['forum','simulator','api','settings'])}<div class="pic-forecast"></div>
   <button class="pic-custom">${A.flower}<b>主题与桌面伙伴</b><span>›</span></button>`;
  third.querySelector('.pic-forecast').append(weather);
  third.querySelector('.pic-custom').onclick=theme;
  wrap.nextElementSibling.className='pic-dots';
  wrap.scrollLeft=desktopPage*wrap.clientWidth;

 };
 const dock=configureDock;
 configureDock=function(){
  dock();
  document.querySelector('.phone').dataset.app=tab;
  document.querySelectorAll('.dock [data-tab],.dock [data-wx]').forEach(b=>{
   const id=b.dataset.tab||({chat:'wechat',contacts:'read22',discover:'memory',wxme:'me'})[b.dataset.wx];
   if(!id)return;
   const prev=b.querySelector('svg')||b.querySelector('span');
   if(prev)prev.outerHTML=`<i class="pic-nav">${id==="me"?A.mascot(T.mascot()):A.icon(id)}</i>`;
  });
  const header=screen.querySelector('.heading h2,.view>h2');
  if(header&&(desktopApps[tab]||tab==='me')&&!header.querySelector('.pic-symbol'))header.insertAdjacentHTML('afterbegin',`<i class="pic-symbol">${A.icon(tab)}</i>`);
 };
 if(tab==='home')render();
})();
