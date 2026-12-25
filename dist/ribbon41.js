/* Artwork is packed as two sheets so the offline shell only needs three images. */
const Ribbon41=(()=>{
 const theme={id:'ribbon',name:'缎带手账',en:'RIBBON DIARY',note:'樱粉格纹 · 缎带与心形贴纸',meta:'#fff9fc',swatches:['#ffdeeb','#dff5ea','#efe6ff','#ae5677']};
 const first=['wechat','homeland','diary','album','shop','music','calendar','weather'];
 // Centre and square viewport in the 768 × 576 sheet. Leave a gutter between motifs.
 const cells={
  todos:[112,103,171],period:[293,103,181],expenses:[474,103,176],memos:[658,103,179],
  read22:[111,282,193],book:[294,282,186],memory:[475,281,176],stickers:[658,282,208],
  forum:[109,461,194],simulator:[287,460,198],api:[467,463,190],settings:[659,461,191]
 };
 function icon(id){
  const n=first.indexOf(id),[x,y,s]=n<0?cells[id]:[96+n%4*192,96+Math.floor(n/4)*192,190];
  const h=n<0?576:384;
  return '<i aria-hidden="true" class="charm41 '+(n<0?'extra41':'')+'" style="background-size:'+76800/s+'% auto;background-position:'+100*(x-s/2)/(768-s)+'% '+100*(y-s/2)/(h-s)+'%"></i>';
 }
 const paths={
  home:'M3 10 10.5 3.6Q12 2.4 13.5 3.6L21 10V19Q21 21 19 21H15V15A3 3 0 0 0 9 15V21H5Q3 21 3 19Z',
  calendar:'M6 5H18Q21 5 21 8V18Q21 21 18 21H6Q3 21 3 18V8Q3 5 6 5ZM7.5 3V7M16.5 3V7M3 10H21M8 14H9M12 14H13M8 17H9',
  api:'M8 3V8M16 3V8M5 8H19V10A7 7 0 0 1 5 10ZM12 17V21',
  me:'M16.2 7.1a4.2 4.2 0 1 1-8.4 0 4.2 4.2 0 1 1 8.4 0ZM4 21C4 12 20 12 20 21',
  chat:'M7 19 3.5 21 4.4 16A9 8.5 0 1 1 7 19ZM8 10H16M8 14H13',
  contacts:'M5 4Q5 3 7 3H18Q20 3 20 5V19Q20 21 18 21H7Q5 21 5 19ZM3 8H6M3 16H6M15 10A2.5 2.5 0 1 1 10 10A2.5 2.5 0 1 1 15 10M9 17Q12.5 12 16 17',
  discover:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12ZM16 8 13.5 13.5 8 16 10.5 10.5Z'
 };
 const nav=id=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[id==='wxme'?'me':id]+'"/></svg>';
 const lace='<img class="lace41" alt="" src="lace41.png">';
 const hero='<span class="paper41" aria-hidden="true">'+lace+'<i>♡</i><i>✧</i><i>✦</i></span>';
 const glass='<svg viewBox="0 0 60 68" fill="none" aria-hidden="true"><path d="M30 40 43 5h10" stroke="#87bfb5" stroke-width="3.2" stroke-linecap="round"/><path d="M9 16H51L46 58Q46 62 41 62H19Q14 62 14 58Z" stroke="#94c6ba" stroke-width="1.6" fill="#fffc"/><path d="M13 31Q20 27 30 31T47 31L44 56Q44 59 40 59H20Q16 59 16 56Z" fill="#a6e5d7"/><path d="M30 51C13 40 27 36 30 41C33 36 47 40 30 51" fill="white"/><path d="M8 16H52" stroke="#94c6ba" stroke-width="3" stroke-linecap="round"/></svg>';
 return {theme,icon,nav,lace,hero,glass};
})();
