/* Keep layout preferences separate from delivery of the live interface. */
function updatePanel31(){
 const info=window.roseBuild31||{firstVersion:Update31.CURRENT,mode:'latest'};
 const choices=[['latest','当前布局'],['v38','经典布局'],['v31','旧版布局（二）'],['v30','旧版布局（一）']].filter(([v])=>v==='latest'||Number(v.slice(1))>=info.firstVersion);
 const d=wxPanel(`<h3>界面布局</h3><p class="api-note">当前布局包含全部主题。切换布局会重新打开小手机，角色和存档保留。</p><label>布局和操作方式<select id="layoutMode31">${choices.map(([id,label])=>`<option value="${id}">${label}</option>`).join('')}</select></label><button class="primary full" id="applyLayout31">应用所选布局</button>`);
 d.querySelector('#layoutMode31').value=info.mode;
 d.querySelector('#applyLayout31').onclick=()=>{if(installationBusy29()||visionChecking||wxCall||wxRecording||(typeof voiceRunning32!=='undefined'&&voiceRunning32)){toast('请先完成当前聊天、通话、文件或识图操作');return}try{const mode=d.querySelector('#layoutMode31').value;if(!Object.prototype.hasOwnProperty.call(Update31.LAYOUTS,mode))return;localStorage.setItem('palais.uiMode31',mode);location.replace(new URL(Update31.LAYOUTS[mode]+location.search,location.href).href)}catch{toast('无法保存模式，请检查存储空间')}};
}
function updateButton31(){
 if(window.NativeRose)for(const b of screen.querySelectorAll('button.menu-button'))if(b.textContent.trim()==='安装到手机桌面')b.remove();
 if(window.roseBuild31?.firstVersion>38)return;
 if(screen.querySelector('[data-update31]'))return;const container=screen.querySelector('.view,.wx-body')||screen;const b=document.createElement('button');b.className='menu-button';b.dataset.update31='1';b.textContent='界面布局 ›';b.onclick=updatePanel31;container.append(b)}
const me31=renderMe;renderMe=function(){me31();updateButton31()};
const wxMe31=renderWxMe;renderWxMe=function(){wxMe31();updateButton31()};
const settings31=wxSettings;wxSettings=function(){settings31();updateButton31()};
const installBase31=install27;install27=function(){const result=installBase31();document.querySelectorAll('a[href*="downloads/rose-phone-android-v30.apk"],a[href*="downloads/rose-phone-android-v31.apk"]').forEach(a=>{a.href=new URL('downloads/rose-phone-android-v40.apk',location.href).href;a.download='rose-phone-android-v40.apk'});return result};
