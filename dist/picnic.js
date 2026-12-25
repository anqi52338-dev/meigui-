/* Cloud Picnic — presentation only. Keep the same storage, navigation and widget actions. */
(function(){
 const T=PalaisTheme,original=T.list,oldPaths={...WX19_PATHS};
 const petal={id:'petal',name:'花瓣轻纱',en:'PETAL VEIL',note:'浅粉 · 薄荷 · 淡紫',meta:'#fff8fb',swatches:['#ffe2ec','#d7f1e3','#ebe2ff','#ac5576']};
 const picnic=[
  ['picnic','云朵野餐','晴空蓝','#b2deff','#fff1ad','#bddd97','#3875a9'],
  ['apricot','杏子果酱','蜜桃橙','#ffcfb0','#ffe8a3','#c9dd96','#af5535'],
  ['lilac','紫芋星糖','香芋紫','#d5c8ff','#ffdaed','#badbd3','#7357ae'],
  ['pear','青梨花园','新叶绿','#b6e6cf','#fff1af','#a8d290','#28785e']
 ].map(([id,name,note,sky,sun,grass,accent])=>({id,name,note,en:note,meta:sky,swatches:[sky,sun,grass,accent]}));
 const ribbon=Ribbon41.theme;
 T.list=[ribbon,petal,...original,...picnic];
 T.storageKey='palais.look40';T.fallback='ribbon';
 T.mascots=[{id:'dog',name:'吐司狗'},{id:'cat',name:'牛奶猫'},{id:'bunny',name:'棉花兔'}];
 T.mascot=function(store){try{const id=(store||localStorage).getItem(this.mascotKey);if(this.mascots.some(m=>m.id===id))return id}catch{}return 'dog'};
 const apply=T.apply;
 let A,classic,journal;
 T.apply=function(id,doc){
  const active=apply.call(this,id,doc);
  if(!doc)return active;
  const t=this.find(active),root=doc.documentElement;
  classic=original.includes(t);
  journal=t===ribbon;
  A=journal||t===petal?Petal40:PicnicArt;
  root.dataset.look=classic?'heritage':journal||t===petal?'petal':'picnic';
  doc.getElementById('picnicCSS').media=classic?'not all':'all';
  ['--sky','--sun','--grass','--accent'].forEach((key,i)=>{
   if(classic)root.style.removeProperty(key);else root.style.setProperty(key,t.swatches[i]);
  });
  Object.assign(WX19_PATHS,oldPaths);
  if(!classic)paintGlyphs();
  const brand=doc.querySelector('.pic-brand svg');
  if(brand)brand.outerHTML=A.logo;
  const tool=doc.querySelector('#picStyle svg');
  if(tool)tool.outerHTML=A.flower;
  return active;
 };
 const theme=()=>openThemePicker(()=>{if(tab==='home'||tab==='me')render()});
 openThemePicker=function(after){
  const now=T.current(),pet=T.mascot();
  const item=t=>{
   const [a,b,c,d=b]=t.swatches;
   const art=t===ribbon?Ribbon41.lace:t===petal?Petal40.hero(pet):picnic.includes(t)?PicnicArt.hero(pet):'<i class="paperMoon43"></i>';
   return `<button type="button" data-theme-id="${t.id}" aria-pressed="${t.id===now}" style="--sky:${a};--sun:${b};--grass:${c};--sample:${d}">
    <span class="scene43" aria-hidden="true">${art}</span>
    <b>${t.name}</b><span class="colors43" aria-hidden="true">${t.swatches.map(color=>`<i style="background:${color}"></i>`).join('')}</span>
    ${t.id===now?'<span class="chosen43">使用中</span>':''}</button>`;
  };
  const album=items=>'<div class="album43">'+items.map(item).join('')+'</div>';
  const d=panel(`<div class="palette40 albumTheme43"><h2>主题配色</h2>${album([ribbon,petal])}<h3>经典系列</h3>${album(original)}<h3>野餐系列</h3>${album(picnic)}
    <h3 class="pets-heading41">桌面伙伴</h3><div class="pets40">${T.mascots.map(m=>`<button data-mascot-id="${m.id}" aria-pressed="${m.id===pet}">${A.mascot(m.id)}${m.name}</button>`).join('')}</div>
    <button class="primary full" id="closeTheme">完成</button></div>`);
  d.querySelectorAll('[data-theme-id],[data-mascot-id]').forEach(b=>b.onclick=()=>{
   const {themeId,mascotId}=b.dataset;
   if(!(themeId?T.save(themeId):T.setMascot(mascotId,document)))return toast('保存失败，请检查存储空间');
   if(themeId)T.apply(themeId,document);
   d.close();
   if(typeof after==='function')after();else if(tab==='home'||tab==='me')render();
  });
  $('#closeTheme').onclick=()=>d.close();
 };
 function paintGlyphs(){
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
 }
 T.apply(T.current(),document);
 const page=document.querySelector('.page');
 page.insertAdjacentHTML('afterbegin',`<div class="pic-land" aria-hidden="true"><i>${A.cloud}</i><i>${A.cloud}</i><i>${A.star}</i><i>${A.flower}</i><i>${A.flower}</i><i>${A.star}</i></div>
  <div class="pic-brand">${A.logo}<b>玫瑰小手机</b></div>
  <div class="pic-tools"><button id="picStyle">${A.flower}换主题</button><button id="picShare"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="12" height="13" rx="3"/><path d="M4 16V6Q4 3 7 3H17"/></svg>复制链接</button></div>`);
 $('#picStyle').onclick=theme;$('#picShare').onclick=()=>$('#share').click();
 const app=id=>`<button class="pic-app" data-go="${id}"><span>${journal?Ribbon41.icon(id):A.icon(id)}</span><small>${escapeHtml(desktopApps[id][1])}</small></button>`;
 const row=ids=>`<div class="pic-row">${ids.map(app).join('')}</div>`;
 const oldDesktop=renderDesktop;
 renderDesktop=function(){
  oldDesktop();
  if(classic)return;
  const wrap=$('#desktopPages'),[first,second,third]=wrap.children;
  const music=$('#musicWidget22'),water=$('.water-widget24'),calendar=$('.month-widget'),tasks=$('.todo-widget'),weather=$('#desktopWeather');
  wrap.parentNode.className='pic-desktop';
  wrap.parentNode.querySelector('.desktop-heading').remove();
  wrap.className='pic-pages';
  [...wrap.children].forEach(p=>p.className='pic-sheet');
  first.innerHTML=`<button class="pic-hero" id="desktopTheme" aria-label="切换桌面主题和伙伴">${journal?Ribbon41.hero:A.hero(T.mascot())}<span class="pic-clock"><em class="petal-label">${journal?"dear diary":"Petit jardin"}</em><b id="bigTime"></b><small>${desktopDate()}</small></span></button>
   ${row(['wechat','homeland','diary','album'])}<div class="pic-duo"></div>${row(['shop','music','calendar','weather'])}`;
  $('#desktopTheme').onclick=theme;
  time();
  water.className='pic-water';music.className='pic-music';
  $('#picStyle').title='切换桌面主题';
  water.querySelector('.glass24').outerHTML=journal?Ribbon41.glass:A.icon('glass');
  music.querySelector('.record22').outerHTML=journal?'<i class="record42" aria-hidden="true"></i>':`<i>${A.icon('music')}</i>`;
  if(journal){
   const add=water.querySelector('#addWater24'),undo=water.querySelector('#undoWater24');
   const glyph=path=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
   add.innerHTML=glyph('M12 5v14M5 12h14')+'加一杯';
   undo.innerHTML=glyph('M8 4 3 9l5 5M4 9h10a6 6 0 1 1 0 12h-3');
  }
  first.querySelector('.pic-duo').append(water,music);
  second.innerHTML=`<div class="pic-planner"></div>${row(['todos','period','expenses','memos'])}${row(['read22','book','memory','stickers'])}`;
  second.querySelector('.pic-planner').append(calendar,tasks);
  third.innerHTML=`<div class="pic-story"><span>${A.icon('simulator')}</span><div><small>STORY CLUB</small><b>故事放映室</b></div>${journal?Ribbon41.lace:A.mascot(T.mascot())}</div>
   ${row(['forum','simulator','api','settings'])}<div class="pic-forecast"></div>
   <button class="pic-custom">${A.flower}<b>${journal?"主题配色":"主题与桌面伙伴"}</b><span>›</span></button>`;
  third.querySelector('.pic-forecast').append(weather);
  third.querySelector('.pic-custom').onclick=theme;
  wrap.nextElementSibling.className='pic-dots';
  wrap.scrollLeft=desktopPage*wrap.clientWidth;

 };
 // Move the existing controls so their handlers and confirmations stay intact.
 const originalMe=renderMe;
 renderMe=function(){
  originalMe();
  const view=screen.querySelector('.view');
  if(!view)return;
  view.classList.add('account43');
  const fonts=view.querySelector('#openFonts');
  const fontSize=[...view.querySelectorAll('.menu-button')].find(b=>b.onclick===typography27);
  const group=(id,name,items)=>{
   const area=document.createElement('section');
   area.className='settings43 '+id;
   area.setAttribute('aria-labelledby',id);
   area.innerHTML='<h3 id="'+id+'">'+name+'</h3><div></div>';
   view.append(area);
   for(const item of items)if(item)area.lastChild.append(item);
   return area;
  };
  const find=selector=>view.querySelector(selector);
  const backup=find('#exportData');
  backup.innerHTML='一键搬家 <span>导出 / 导入全部数据 ›</span>';
  const install=[...view.querySelectorAll('.menu-button')].find(b=>b.onclick===install27);
  group('appearance43','外观与字体',[find('#openTheme'),fonts,fontSize,find('[data-update31]')]);
  const data=group('storage43','数据管理',[backup,find('#clearKey'),find('.reset26')]);
  if(install)view.append(install);
  const note=find('.section-note');
  if(note)data.append(note);
  const notice=find('.notice');
  if(notice)data.querySelector('h3').after(notice);
 };
 const dock=configureDock;
 configureDock=function(){
  dock();
  if(classic)return;
  document.querySelector('.phone').dataset.app=tab;
  document.querySelectorAll('.dock [data-tab],.dock [data-wx]').forEach(b=>{
   const id=b.dataset.tab||({chat:'wechat',contacts:'read22',discover:'memory',wxme:'me'})[b.dataset.wx];
   if(!id)return;
   const prev=b.querySelector('.pic-nav')||b.querySelector('svg')||b.querySelector('span');
   if(prev)prev.outerHTML=`<i class="pic-nav">${journal?Ribbon41.nav(b.dataset.wx||id):id==="me"?A.mascot(T.mascot()):A.icon(id)}</i>`;
  });
  const header=screen.querySelector('.heading h2,.view>h2');
  if(header&&(desktopApps[tab]||tab==='me')&&!header.querySelector('.pic-symbol'))header.insertAdjacentHTML('afterbegin',`<i class="pic-symbol">${journal&&tab==="me"?Ribbon41.nav(tab):A.icon(tab)}</i>`);
 };
 if(tab==='home')render();
})();
