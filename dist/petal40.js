/* Petal stationery. SVGs are local and scale without bitmap crops. */
const Petal40=(()=>{
 const rose='#ffcddc',green='#bce6d3',lilac='#ded4fc',white='#fff',butter='#ffe7b7';
 const svg=(body,box='0 0 48 48')=>`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="${box}" fill="none" stroke="#946c7b" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
 const p=(d,c='none')=>`<path d="${d}" fill="${c}"/>`, c=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
 const rect=(x,y,w,h,r,color)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
 const place=(x,y,s,body,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${body}</g>`;
 const heart=p('M0 6C-16-2-6-10 0-5C6-10 16-2 0 6Z',rose);
 const bow=p('M0 0C-19-16-19 12 0 0C19 12 19-16 0 0ZM-1 1Q-4 8-9 10M1 1Q5 8 9 10',rose)+c(0,0,2.3,white);
 const blossom=p('M0-6C5-16 13-5 6-2C17 1 8 12 3 6C3 16-10 12-6 4C-15 7-15-6-6-4C-10-13 0-15 0-6Z',white)+c(0,0,3,butter);
 const star=p('M0-10Q2-1 8 0Q2 2 0 10Q-2 2-8 0Q-2-1 0-10Z',butter);
 const notebook=(color,motif)=>rect(10,8,28,33,5,white)+rect(10,6,28,31,5,color)+p('M15 7V36M8 14H12M8 22H12M8 30H12')+place(26,22,.86,motif);
 const icons={
  wechat:p('M28 18C42 17 47 31 39 36L40 41 33 38Q23 41 19 33Z',green)+p('M11 28C0 19 9 7 21 8C40 8 41 32 19 31L10 35Z',white)+place(21,20,.72,heart),
  homeland:p('M11 20V39H37V20',white)+p('M5 21L22 7Q24 5 26 7L43 21Q42 27 36 23L24 13 12 23Q6 27 5 21Z',rose)+p('M20 39V31A4 4 0 1 1 28 31V39',green)+place(33,22,.45,blossom),
  diary:notebook(rose,heart),book:notebook(lilac,star),memos:notebook(butter,p('M-7-5H7M-7 0H7M-7 5H0')),
  album:rect(6,13,36,26,6,lilac)+p('M13 13L17 8H29L33 13',white)+c(24,26,9,white)+c(24,26,5,green)+c(35,18,1.2,white),
  shop:p('M10 16H38L41 39Q24 43 7 39ZM17 20V13C17 3 31 3 31 13V20',rose)+place(24,28,.9,bow),
  music:p('M18 32V12L37 7V28M18 18L37 13')+c(12,34,6,rose)+c(31,29,6,lilac)+place(10,14,.48,star),
  calendar:rect(7,10,34,30,6,white)+p('M7 19V15Q7 10 13 10H35Q41 10 41 15V19Z',rose)+p('M16 6V13M32 6V13')+place(24,29,.68,heart),
  weather:c(31,17,8,butter)+p('M31 4V6M42 16H44M39 8L41 6M21 7L23 9')+p('M11 37C1 37 4 25 11 25C13 13 30 13 30 25C42 22 43 37 33 37Z',white)+place(17,30,.4,heart),
  todos:rect(10,8,28,33,6,green)+rect(17,5,14,8,3,white)+p('M16 24L22 30L32 19'),
  period:p('M24 6Q10 21 12 30A12 12 0 0 0 36 30Q38 21 24 6Z',rose)+place(24,27,.68,blossom),
  expenses:p('M9 18Q12 10 24 16Q36 10 39 18Q46 41 24 40Q2 41 9 18Z',butter)+c(20,11,3,white)+c(28,11,3,white)+place(24,28,.79,heart),
  read22:p('M24 13Q15 8 5 10V35Q16 33 24 39Q32 33 43 35V10Q33 8 24 13Z',white)+p('M24 13V39M11 18L18 19M11 24L18 25M31 11V23L34 20L37 23V10Z',rose),
  memory:p('M24 39V22M24 37Q24 26 38 26Q37 38 24 37M24 34Q24 23 10 23Q10 34 24 34',green)+place(24,16,.94,blossom),
  stickers:c(24,24,17,rose)+p('M17 21V23M31 21V23M20 28Q24 33 28 28')+place(35,11,.58,bow,25),
  forum:p('M12 9H36Q41 9 41 16V29Q41 34 34 34H22L14 40V34Q7 34 7 28V15Q7 9 12 9Z',lilac)+p('M14 18H34M14 25H26'),
  simulator:c(24,25,13,lilac)+p('M12 24C-8 41 31 30 42 19Q46 12 36 16')+place(33,10,.66,star),
  settings:place(24,24,1.53,blossom),api:p('M15 16V7M33 16V7M24 35V42')+p('M10 16H38Q39 35 24 35Q9 35 10 16Z',green)+place(24,24,.65,heart),
  glass:p('M11 10H37L33 40H15Z',white)+p('M13 24Q20 19 24 24T35 24L33 40H15Z',green)+p('M26 21L30 5H38')+place(24,31,.54,heart),
  home:p('M10 20L24 8L38 20V39H10ZM6 23L24 7L42 23',white)+place(24,27,.85,heart),
  me:c(24,16,8,white)+p('M9 39Q10 26 24 26Q38 26 39 39Z',rose)+place(35,14,.52,bow,12)
 };
 const pet=kind=>svg((kind==='bunny'?p('M14 19C2-3 19-2 21 17M27 17C29-2 46-3 34 19',white):kind==='cat'?p('M9 25L9 9L20 16M28 16L39 9V25',white):p('M14 18C4 11-3 35 9 33M34 18C44 11 51 35 39 33',butter))+p('M7 28C7 9 41 9 41 28C41 45 7 45 7 28Z',white)+p('M17 27V29M31 27V29M21 31Q24 34 27 31')+place(35,17,.49,bow,24));
 const tulip=(a,b)=>p('M0 0Q1 32-7 70','none')+p('M-5 60Q-31 43-25 19Q-8 30-5 60M-4 47Q1 25 19 20Q18 37-4 47',green)+p('M-20-33Q-8-30 0-19Q8-33 19-35Q26 0 0 4Q-25 0-20-33Z',a)+p('M-16-27Q-6-46 0-39L13-24Q7-17-4-11Z',b)+p('M-20-33Q8-19 7 2Q-23 6-20-33Z',a)+p('M20-34Q21 0-7 3Q-7-18 20-34Z',b);
 const flowers=place(265,72,.83,tulip('#ffbcd3','#ffdeea'),-19)+place(310,87,.72,tulip('#cdbdfa','#e9defe'),24)+place(282,96,.8,tulip('#ffafc9','#ffdfeb'),6)+place(274,132,1.6,bow,7);
 const hero=()=>svg(`<defs><linearGradient id="mist40" x2="1" y2=".35"><stop stop-color="#ffeff5"/><stop offset=".6" stop-color="#fff9fb"/><stop offset="1" stop-color="#f5efff"/></linearGradient></defs><path fill="url(#mist40)" stroke="none" d="M0 0H360V170H0Z"/><g stroke="#da9eb2" stroke-width="1.15">${flowers}${place(330,37,.7,star)}${place(208,68,.57,star)}${place(317,142,.53,heart,-20)}${place(194,128,.52,blossom)}</g>`,'0 0 360 170');
 return {icon:id=>svg(icons[id]||icons.diary),mascot:pet,hero,logo:svg(place(24,21,1.45,bow)),flower:svg(place(24,23,1.42,blossom)),bow:svg(place(24,19,1.43,bow))};
})();
