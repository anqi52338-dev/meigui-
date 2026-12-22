/* Version policy is independent of chat backups and never clears user data. */
(function(root){
 const CURRENT=40, LAYOUTS={v38:'layout38.html',latest:'index.html',v31:'layout31.html',v30:'layout30.html'};
 const releases=[{"version":40,"date":"2026-12-22","notes":["花瓣轻纱与九款既有主题可在同一列表自由切换","体验期打开应用自动同步页面，离线沿用本地界面"]},{"version":39,"date":"2026-12-22","notes":["云朵野餐新桌面，重绘应用图标、时钟插画和底部导航","晴空蓝、蜜桃橙、香芋紫、新叶绿四套主题，搭配三只桌面伙伴","更新微信、手账和设置等内页外观，保留旧布局切换"]},{"version":38,"date":"2026-11-25","notes":["心情日记改用粉色爱心日记本图标，修复小屏图标溢出重叠"]},{"version":37,"date":"2026-11-25","notes":["表情独立头像与透明消息行，引用缩小变浅、头像方形裁剪","心情日记接入角色独立记忆，按话题回忆旧摘要和日记","精简发现入口、修正搜索位置与心情图标、清理主动消息姓名标签"]},{version:36,date:'2026-11-25',notes:['原图裁切30个心情标识，卡片选择单人或所有角色','邀请或聊天触发角色心情日记，保存后按人设确认']},{version:35,date:'2026-11-11',notes:['群聊两列头像、移除氛围、@定向回复与引用','修复角色历史图片请求格式，保存识图检测记录','打开朋友圈互动列表即可消除该批未读提示']},{version:34,date:'2026-11-11',notes:['世界书支持JSON/TXT预览导入','上传表情包与文字使用独立气泡，emoji保持原样']},{version:33,date:'2026-11-11',notes:['聊天小工具新增修改头像和信息，背景入口仅修改背景']},{version:32,date:'2026-11-11',notes:['聊天操作移到长按菜单，去除重复按钮','三页API设置与三组聊天API切换','真实主动语音、系统字体与键盘避让']},{version:31,date:'2026-11-11',notes:['修正安卓顶部安全区与首页高度','信封图标；检查更新与旧版布局切换','修正识图测试输出上限与 DeepSeek 思考参数']},{version:30,date:'2026-11-10',notes:['安卓独立安装包；系统文件导出与一键搬家']}];
 const validVersion=n=>Number.isSafeInteger(n)&&n>0&&n<=1000000;
 function history(list,first){return list.filter(r=>r.version>=first).sort((a,b)=>b.version-a.version)}
 function mode(first,saved){if(saved==='v38'&&first<=38)return 'v38';return saved==='latest'?'latest':saved==='v30'&&first<=30?'v30':saved==='v31'&&first<=31?'v31':first<=30?'v30':first<=31?'v31':'latest'}
 function downloadURL(value,version){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.hash&&((u.hostname==='anqi52338-dev.github.io'&&u.pathname===`/meigui-/downloads/rose-phone-android-v${version}.apk`)||(u.hostname==='rose-palais-phone.anqi52338.chatgpt.site'&&u.pathname===`/downloads/rose-phone-android-v${version}.apk`))?u.href:null}catch{return null}}
 function manifest(data){
  if(!data||data.schema!==1||!validVersion(data.latest)||!Array.isArray(data.releases)||data.releases.length>1000)throw Error('更新信息格式无效');
  const seen=new Set(),rows=data.releases.map(r=>{if(!validVersion(r.version)||seen.has(r.version)||typeof r.date!=='string'||r.date.length>20||!Array.isArray(r.notes)||r.notes.length>30||r.notes.some(n=>typeof n!=='string'||n.length>500))throw Error('更新记录格式无效');seen.add(r.version);return {version:r.version,date:r.date,notes:r.notes.slice()}});
  const url=downloadURL(data.apk?.url,data.latest);if(!seen.has(data.latest)||!url||!/^\w{64}$/.test(data.apk?.sha256||'')||!/^[a-f0-9]+$/i.test(data.apk.sha256))throw Error('安装包信息无效');
  return {latest:data.latest,releases:rows,apk:{url,sha256:data.apk.sha256}};
 }
 const api={CURRENT,LAYOUTS,releases,validVersion,history,mode,downloadURL,manifest};root.Update31=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
