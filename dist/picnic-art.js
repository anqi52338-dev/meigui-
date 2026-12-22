/* Picnic stationery. One vector drawing per app, independent of installed fonts. */
const PicnicArt=(()=>{
const ink='#584945',milk='#fffdf3',blue='var(--sky,#b9e3ff)',gold='#ffdc76',pink='#ffac9d',leaf='#a9d89b',lilac='#d0c4ff';
const svg=(body,box='0 0 64 64',w=2.4)=>'<svg aria-hidden="true" viewBox="'+box+'" fill="none" stroke="'+ink+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
const path=(d,f='none')=>'<path d="'+d+'" fill="'+f+'"/>',circle=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>',rect=(x,y,w,h,r,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>',move=(x,y,s,b,rot=0)=>'<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+s+')">'+b+'</g>';
const face=(x,y,s=1)=>move(x,y,s,'<g stroke="none" fill="'+ink+'"><ellipse cx="-8" rx="1.8" ry="2.45"/><ellipse cx="8" rx="1.8" ry="2.45"/><ellipse fill="#ffb3a4" cx="-11" cy="4" rx="3.1" ry="1.7"/><ellipse fill="#ffb3a4" cx="11" cy="4" rx="3.1" ry="1.7"/></g><path d="M-3 2q3 5 6 0" stroke-width="1.8"/>');
const heart=path('M0 7C-21 -6 -5 -15 0 -7C5 -15 21 -6 0 7Z',pink);
const star=path('M-3-12Q0-18 3-12L6-6 13-5Q18-4 14 1L9 6 10 13Q10 18 5 15L0 12 -6 15Q-11 17-10 12L-9 6 -14 1Q-18-4-13-5L-6-6Z',gold);
const flower=(c=milk)=>path('M-5-7C-6-17 6-17 5-7C15-12 18 0 9 2C17 11 5 16 0 8C-6 16-16 9-9 2C-18 0-14-12-5-7Z',c)+circle(0,0,4,gold);
const cloud=path('M5 21C-4 20-1 8 8 9C11-3 28-3 30 10C42 6 47 21 36 21Z',milk);
function pet(kind='dog'){
 const ears=kind==='bunny'?path('M-23-11C-43-60-15-65-7-22L7-22C14-66 43-60 23-11',milk):kind==='cat'?path('M-29-4L-29-30Q-28-34-11-20H11Q28-34 29-30L29-4',milk):'';
 return ears+path('M-31-3C-27-29 25-32 31-3C39 25 12 25 0 25C-15 25-39 23-31-3',milk)+(kind==='dog'?path('M-17-20C-32-23-47-7-44 8Q-42 18-31 12Q-23 8-17-20ZM17-20C32-23 47-7 44 8Q42 18 31 12Q23 8 17-20Z','#c58e68'):'')+face(0,2,1.45)+path('M-2 3Q0 1 2 3L0 5Z',ink);
}
const book=(c,em)=>rect(11,8,42,49,8,milk)+rect(11,6,42,45,7,c)+path('M20 7V50M9 16H15M9 27H15M9 38H15')+move(36,29,.93,em);
const bag=path('M12 21Q13 16 18 16H46Q51 16 52 21L56 48Q56 56 48 56H16Q8 56 8 48Z',pink)+path('M23 23V14C23 2 41 2 41 14V23')+face(32,34,1.18);
const icons={
 wechat:path('M24 39Q27 54 45 51L53 56 52 47C68 26 41 18 26 27Z',gold)+path('M10 40C-2 30 5 9 27 9C54 9 58 43 26 43L12 50Z',leaf)+face(26,25,1.12),
 homeland:path('M12 27H52V52Q52 56 47 56H17Q12 56 12 52Z',milk)+path('M6 27Q4 25 8 21L28 7Q32 4 36 7L57 22Q63 29 54 30Q48 32 43 27Q37 34 32 27Q26 33 21 27Q14 34 6 27Z',pink)+path('M24 56V43A8 8 0 0 1 40 43V56',gold)+circle(35,46,1,ink)+move(46,36,.46,flower()),
 calendar:rect(8,12,48,44,8,milk)+path('M8 26V20Q8 12 16 12H48Q56 12 56 20V26Z',blue)+path('M20 7V18M44 7V18')+'<text x="32" y="48" text-anchor="middle" fill="'+ink+'" stroke="none" font-family="Arial,sans-serif" font-weight="900" font-size="22">'+new Date().getDate()+'</text>',
 weather:circle(38,24,13,gold)+path('M38 4V7M58 24H55M51 11L53 9M23 9L25 11M59 38L54 35')+move(4,22,1.24,cloud)+face(29,40,.83),
 todos:rect(11,11,42,46,7,leaf)+rect(16,16,32,35,4,milk)+rect(22,6,20,14,5,gold)+path('M23 34L29 40L41 27'),
 period:move(32,32,1.8,flower('#ffbebc'))+face(32,31,.7),
 music:circle(31,33,22,lilac)+circle(31,33,14,milk)+face(31,32,.85)+path('M43 24V9L56 6V14L43 17',gold)+circle(38,25,5,gold),
 expenses:path('M13 26L11 15Q19 11 25 18Q49 12 53 32H59V44H52L46 51V56H38L35 52H24L20 56H13L12 47Q2 36 13 26Z','#ffbbaf')+circle(38,12,8,gold)+path('M27 24H39M43 30V32M54 37V39M9 32Q0 33 6 24'),
 shop:bag,diary:book('#ffbfad',heart),memos:book(gold,path('M-9-6H9M-9 1H9M-9 8H2')),
 album:rect(6,16,52,37,8,blue)+path('M18 16L23 9H41L46 16',gold)+circle(32,34,13,milk)+circle(32,34,8,'#98bedb')+circle(28,31,2,milk)+path('M47 23H50'),
 forum:path('M9 15Q9 9 16 9H47Q55 9 55 17V41Q55 47 48 47H36L25 56V47H16Q9 47 9 40Z',blue)+move(32,29,1.08,heart),
 simulator:move(31,30,1.65,star,-10)+face(31,31,1.1)+path('M51 6V14M47 10H55M10 45V53M6 49H14'),
 book:book(lilac,star),memory:path('M32 54V27M32 51Q35 34 51 36Q48 52 32 51M32 46Q29 31 13 32Q15 48 32 46',leaf)+move(32,22,1.29,flower()),
 stickers:move(32,33,.64,pet('cat'))+move(48,16,.62,flower(pink)),api:rect(12,15,40,39,12,blue)+path('M22 15V6M42 15V6M32 54V60')+face(32,33,1.27),
 settings:move(32,32,1.8,flower(blue))+circle(32,32,9,milk),
 read22:path('M32 18Q22 10 6 12V48Q25 47 32 55Q40 47 58 48V12Q43 10 32 18Z',milk)+path('M32 18V55M12 23Q19 22 25 26M12 30Q19 29 25 33M40 22V13H49V29L44 25L40 29Z',pink),
 me:move(32,32,.65,pet()),home:path('M9 29L32 9 55 29V50Q55 55 50 55H14Q9 55 9 50Z',blue)+move(32,36,1,heart),
 glass:path('M16 14H48L44 54Q32 57 20 54Z',milk)+path('M18 30Q27 24 34 29T47 28L44 54Q32 57 20 54Z',blue)+path('M36 28L40 8 51 5')+face(32,39,.8),
};
function hero(kind){
 const grass=path('M-5 128Q71 103 181 132Q240 110 365 122V190H-5Z','var(--grass,#cce7a1)');
 const puppy=move(261,87,1.32,path('M-20 16Q-34 32-19 42Q-4 47 19 42Q35 37 21 17',milk)+pet(kind)+path('M-19 23Q1 31 19 23L7 36Q-3 38-19 23Z','#81b8f4')+move(2,36,1.04,star,8)+path('M-18 27C-27 26-26 38-13 38Q-5 36-11 30ZM18 27C27 26 26 38 13 38Q5 36 11 30Z',milk)+move(20,-16,.66,flower(gold)),5);
 return svg('<g stroke="none">'+move(150,18,.8,cloud)+move(302,12,1.75,cloud)+move(-18,72,1.2,cloud)+grass+'</g>'+puppy+move(192,139,.7,circle(0,0,20,gold)+face(0,0,1.1)+path('M0-20Q-7-32-10-25M0-20Q6-33 10-26'))+[[17,145,.8],[60,135,.45],[106,152,.72],[154,135,.45],[320,143,.85],[347,130,.5]].map(([x,y,s],i)=>move(x,y,s,flower(i%3?milk:'#ffb19a'),i*27)).join('')+path('M65 146l3 5 4-6M122 131l3 5 5-6M291 151l4 4 4-7M184 62v9m-4-5h8M318 81v10m-5-5h10','none')+move(210,30,.76,heart,-14),'0 0 360 170',2.15);
}
return {icon:id=>svg(icons[id]||icons.simulator),hero,mascot:kind=>svg(move(32,kind==='bunny'?40:33,.67,pet(kind))),flower:svg(move(32,32,2,flower())),star:svg(move(32,32,1.7,star)),cloud:svg(move(2,16,1.39,cloud)),logo:svg(move(32,34,.63,pet('dog')+move(23,-16,.77,flower(gold))))};
})();
