/* Preview account connection. Chat snapshots are transferred only on explicit action. */
(()=>{
 const base='https://homehomeanan.icu/rose-api/';
 const tokenKey='roseCloud.token';
 const request=async(path,method='GET',data)=>{
  const r=await fetch(base+path,{method,headers:{'Content-Type':'application/json',...(localStorage.getItem(tokenKey)?{Authorization:'Bearer '+localStorage.getItem(tokenKey)}:{})},body:data===undefined?undefined:JSON.stringify(data),cache:'no-store'});
  const x=await r.json().catch(()=>({error:'服务器没有返回有效结果'}));
  if(!r.ok)throw Object.assign(Error(x.error||'连接失败'),{status:r.status});return x;
 };
 function cloudPanel(){
  const d=panel(`<h2>玫瑰账号 · 内测</h2><p class="api-note">目前只同步角色、私聊和家园存档。其他软件、上传图片与歌曲请继续使用「一键搬家」。云端同步由你手动确认，暂时不会在应用关闭时生成消息。</p><div id="cloud49Body"></div>`);
  const area=d.querySelector('#cloud49Body');
  const showError=e=>{const s=area.querySelector('[role=status]');if(s)s.textContent=e.message||String(e)};
  function authForm(){
   area.innerHTML=`<form id="cloud49Form"><label>账号<input name="username" required minlength="3" maxlength="32" autocomplete="username" pattern="[A-Za-z0-9_]+"></label><label>密码<input name="password" type="password" required minlength="12" maxlength="128" autocomplete="current-password"></label><label>内测邀请码（注册时填写）<input name="invite" autocomplete="off"></label><div class="actions"><button class="primary" name="action" value="login">登录</button><button class="secondary" name="action" value="register">注册</button></div><p role="status" class="api-note"></p></form>`;
   area.querySelector('form').onsubmit=async e=>{e.preventDefault();const f=e.currentTarget,action=e.submitter?.value||'login',username=f.elements.namedItem('username').value.trim(),password=f.elements.namedItem('password').value,invite=f.elements.namedItem('invite').value.trim();try{const x=await request('auth/'+action,'POST',{username,password,...(action==='register'?{invite}:{})});localStorage.setItem(tokenKey,x.token);f.elements.namedItem('password').value='';f.elements.namedItem('invite').value='';await connected()}catch(err){showError(err)}};
  }
  async function connected(){
   try{
    const [me,remote,quota]=await Promise.all([request('me'),request('snapshot'),request('quota')]);
    area.innerHTML=`<p>已登录 <strong>${escapeHtml(me.username)}</strong></p><p class="api-note">今日账号额度 ${quota.used}/${quota.limit}。当前云端存档修订 ${remote.revision}。</p><button class="primary full" id="cloud49Upload">上传本机角色与聊天</button><button class="secondary full" id="cloud49Download" ${remote.data?'':'disabled'}>下载云端角色与聊天</button><button class="secondary full" id="cloud49Recover" ${localStorage.getItem('roseCloud.previousChat')?'':'disabled'}>恢复下载前的本机存档</button><button class="text-button full" id="cloud49Logout">退出这个账号</button><p role="status" class="api-note"></p>`;
    area.querySelector('#cloud49Logout').onclick=()=>{localStorage.removeItem(tokenKey);authForm()};
    area.querySelector('#cloud49Recover').onclick=()=>{area.innerHTML='<p>确定恢复上次下载云端存档前的本机角色和聊天吗？</p><button class="primary full" id="cloud49Confirm">确认恢复</button><button class="secondary full" id="cloud49Cancel">取消</button>';area.querySelector('#cloud49Cancel').onclick=connected;area.querySelector('#cloud49Confirm').onclick=()=>{const old=localStorage.getItem('roseCloud.previousChat');if(old){localStorage.setItem('palais.chatState',old);location.reload()}}};
    area.querySelector('#cloud49Upload').onclick=async()=>{
     try{
      const local=localStorage.getItem('palais.chatState');if(!local)throw Error('本机还没有聊天存档');
      const snapshot=JSON.parse(local),fresh=await request('snapshot');
      if(fresh.revision!==remote.revision)throw Error('云端存档刚刚更新，请重新打开此页面确认');
      area.innerHTML=`<p>确定上传本机的角色与聊天吗？这会替换此账号当前的云端聊天存档，本机内容不会删除。</p><button class="primary full" id="cloud49Confirm">确认上传</button><button class="secondary full" id="cloud49Cancel">取消</button><p role="status"></p>`;
      area.querySelector('#cloud49Cancel').onclick=connected;
      area.querySelector('#cloud49Confirm').onclick=async()=>{try{await request('snapshot','PUT',{revision:remote.revision,data:{chatState:snapshot}});await connected()}catch(e){showError(e)}};
     }catch(e){showError(e)}
    };
    area.querySelector('#cloud49Download').onclick=()=>{
     area.innerHTML=`<p>下载后会替换本机的角色、聊天与家园存档。当前本机存档会先留在本设备的临时副本中。其他软件和上传素材不会改变。</p><button class="primary full" id="cloud49Confirm">确认下载</button><button class="secondary full" id="cloud49Cancel">取消</button><p role="status"></p>`;
     area.querySelector('#cloud49Cancel').onclick=connected;
     area.querySelector('#cloud49Confirm').onclick=async()=>{try{const x=await request('snapshot');if(!x.data?.chatState)throw Error('云端没有可下载的聊天存档');const local=localStorage.getItem('palais.chatState');if(local)localStorage.setItem('roseCloud.previousChat',local);localStorage.setItem('palais.chatState',JSON.stringify(x.data.chatState));location.reload()}catch(e){showError(e)}};
    };
   }catch(e){if(e.status===401){localStorage.removeItem(tokenKey);authForm()}else area.innerHTML='<p role="status" class="api-note"></p><button class="secondary full" id="cloud49Retry">重试连接</button>';area.querySelector('#cloud49Retry')?.addEventListener('click',connected);showError(e)}
  }
  if(localStorage.getItem(tokenKey))connected();else authForm();
 }
 const previous=renderMe;
 renderMe=function(){previous();if(screen.querySelector('#cloud49Open'))return;const b=document.createElement('button');b.id='cloud49Open';b.className='menu-button';b.textContent='玫瑰账号 · 云端聊天 ›';b.onclick=cloudPanel;(screen.querySelector('.view')||screen).append(b)};
})();
