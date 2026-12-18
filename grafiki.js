const paths={
 home:'M2 9 12 3l10 6-10 6z M5 11v6q7 6 14 0v-6 M22 9v7',
 bank:'M4 5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1-2-2z M4 19q0-2 2-2h14 M9 8h7 M9 12h4',
 star:'M12 2.8 15 9l7 1-5 5 1 7-6-3.5L6 22l1-7-5-5 7-1z',
 stats:'M4 19v-7m8 7V4m8 15V9',
 moon:'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1 M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.4',
 arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',
 bolt:'M13 2 4 14h7l-1 8 10-13h-8z', close:'M6 6l12 12M6 18 18 6',check:'m5 12 4 4L19 6',
 timer:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M9 2h6m-3 0v4m0 8 3-3',
 play:'M7 4v16l13-8z', search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 retry:'M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6', grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 sliders:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 flag:'M5 22V4q4-3 8 0t7 0v10q-3 3-7 0t-8 0',
 down:'m6 9 6 6 6-6', prev:'m15 6-6 6 6 6',next:'m9 6 6 6-6 6',pause:'M8 5v14m8-14v14'
}
const icon=(k,s=19)=>'<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const C=(x,y,r,f='none',s='currentColor',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`
const P=(d,f='none',w=1.6,s='currentColor')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const E=(x,y,rx,ry,f='none',w=1.4)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="currentColor" stroke-width="${w}"/>`
const G=(t,v)=>`<g transform="${t}">${v}</g>`
const dots=(x,y,rx,ry,n,color='currentColor')=>loop(n,i=>C(x+Math.cos(i*2.4)*Math.sqrt(i/n)*rx,y+Math.sin(i*2.4)*Math.sqrt(i/n)*ry,.24+(i*3%7)*.09,color,'none'))
const giardia=(body='none',eye='none')=>P('M39 31Q13 30 9 55 M61 31Q87 30 91 55 M36 47Q19 50 25 72 M64 47Q81 50 75 72 M42 56Q31 75 38 86 M58 56Q69 75 62 86 M49 64Q41 81 49 97M51 64Q59 81 51 97')+P('M50 4C24 4 18 31 33 49Q45 63 50 76Q55 63 67 49C82 31 76 4 50 4Z',body,1.8)+E(50,27,19,18)+C(42,24,5.4,eye)+C(58,24,5.4,eye)+C(42,24,2,'currentColor')+C(58,24,2,'currentColor')+P('M48 13Q45 44 50 70Q55 44 52 13M42 37q8-5 16 0M42 49l14 3m-12 0 10 3', 'none',1.2)
const fluke=P('M50 6Q43 4 42 13C10 22 30 74 50 94C70 74 90 22 58 13Q57 4 50 6Z')+C(50,12,3)+C(50,25,5)+P('M50 15Q29 19 39 56L50 84 61 56Q71 19 50 15M50 31V77M41 31q9 7 18 0M41 36q9 7 18 0')+loop(5,i=>P(`M50 ${46+6*i}l${-10+i} -5m${10-i} 5l${10-i} -5`))
const tape=P('M43 32C24 20 31 4 50 4S76 20 57 32L59 41 70 88Q50 98 30 88L41 41Z')+C(42,19,6)+C(58,19,6)+C(42,19,3)+C(58,19,3)+P('M44 9h12M43 31h14')+loop(8,i=>P(`M${42-i*1.5} ${36+i*4+i*i*.36}q${8+i*1.5} ${1+i*.7} ${16+3*i} 0`))
const round=P('M18 29C15 4 73 0 72 26S24 43 26 69C27 96 86 100 86 53C81 92 32 91 34 68C36 49 83 48 81 24S12-5 18 29Z')+P('M22 16C39 0 79 5 76 27S29 44 30 68Q30 84 54 86','none',1)
const emblems=[giardia(),fluke,tape,round]
const badgeArt=i=>`<svg viewBox="0 0 100 100" aria-hidden="true">${G('rotate(' + [-29,32,28,12][i]+' 50 50)',emblems[i])}</svg>`
function heroArt(){
 const proto=P('M50 4C24 4 18 31 33 49Q45 63 50 76Q55 63 67 49C82 31 76 4 50 4Z','url(#cell)',.7)+dots(50,29,21,21,165)+E(50,28,19,19,'none',.55)+E(50,28,18,18,'none',.25)+[42,58].map(x=>C(x,25,6.3,'#1c7664')+C(x,25,4.7,'#bdf6b3','none')+C(x,25,2.4,'#186354','none')).join('')+P('M48 12Q42 47 50 71Q58 47 52 12M42 38q9-6 17 0M41 49l17 3m-14 0 10 3','none',.7)
 const flag=P('M32 22C-7 16 14 58 -37 68M68 22C96 16 104 46 99 72 M33 46C-2 60 41 84 8 105 M67 46C102 60 57 87 108 105 M43 54C12 81 66 103 20 129M57 54C88 81 34 103 80 129M48 67C54 95 25 99 50 142M52 67C58 95 34 97 55 145','none',.8)
 const ciliate=E(0,0,26,38,'url(#gold)',.7)+loop(66,i=>{let t=i/66*Math.PI*2;return P('M'+26*Math.cos(t)+' '+38*Math.sin(t)+'l'+(6*Math.cos(t)-2*Math.sin(t))+' '+(6*Math.sin(t)+2*Math.cos(t)),'none',.65)})+E(0,0,24,36,'none',.45)+dots(0,0,23,35,180)+P('M-3 -17C-19 -14 -21 8 -6 15S7 10 1 4S11 -19 -3 -17Z','#ffcb86',.6)+C(8,3,3.8,'#ffd397')+C(5,24,5)+C(5,-26,4)
 return `<svg class="art" viewBox="0 0 570 275" aria-hidden="true"><defs><radialGradient id="cell"><stop stop-color="#1b6f60"/><stop offset="1" stop-color="#61ba8f"/></radialGradient><radialGradient id="gold"><stop stop-color="#865643"/><stop offset="1" stop-color="#ca8051"/></radialGradient><pattern id="grid" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".86" fill="#a5efcf" opacity=".22"/></pattern></defs><rect x="60" width="510" height="280" fill="url(#grid)"/><g color="#88d9bb" opacity=".32">${C(325,142,164)+C(325,142,170)+C(325,142,224)}<g stroke-dasharray="3 7">${C(325,142,119)}</g></g><g color="#b4f4ce" opacity=".58">${loop(29,i=>C(72+(i*113)%480,(i*73)%270,1+i%6,'none','currentColor',.8))}</g><g color="#b3f5bd">${G('translate(320 103) rotate(37) scale(2.94) translate(-50 -31)',flag+proto)}</g><g color="#ffce91">${G('translate(489 203) rotate(-35) scale(1.48)',ciliate)}</g><g color="#88ddce">${G('translate(170 41) rotate(-45) scale(.67)',ciliate)}</g></svg>`
}
function figure(k){
 const light='#ffdfac',dark='#784731',seed='#965943'
 const egg=(s)=>P(s,light,2.1)+dots(50,50,21,14,100,seed)
 const hook=loop(6,i=>G('rotate('+60*i+' 50 50)',P('M47 48q-1-12 5-10','none',1.5)))
 const fig={
 tr: E(14,50,6,9,'#fffae9')+E(86,50,6,9,'#fffae9')+egg('M18 42Q50 13 82 42V58Q50 87 18 58Z')+P('M19 45Q50 18 81 45M19 55Q50 82 81 55'),
 ev: P('M9 59C8 18 89 19 91 59Q91 66 79 66L18 66Q9 66 9 59Z','#fff7dd')+P('M19 55Q28 34 54 37C92 39 94 63 49 58S22 54 44 47Q53 44 68 50','none',4,'#b98254'),
 as:E(50,50,37,29,light)+loop(32,i=>C(50+37*Math.cos(i*.19635),50+29*Math.sin(i*.19635),3.7,'#ca8d54','none'))+E(50,50,34,26,light,2.4)+E(50,50,30,22)+E(50,50,25,19,'#dda96c')+dots(50,50,23,17,100,seed),
 sh: egg('M10 50C10 17 78 22 84 47L98 50 84 53C78 78 10 83 10 50Z'),
 sm: egg('M10 50C10 17 90 18 90 50Q89 61 77 68L83 88 64 73C36 81 10 71 10 50Z'),
 sj: egg('M15 50C15 10 85 10 85 50Q85 61 77 69L80 74 73 72C54 90 15 80 15 50Z'),
 hn:C(50,50,41,'#fff6db')+E(50,50,25,23,light)+hook+loop(2,j=>G('rotate('+180*j+' 50 50)',P('M46 26q4-5 8 0','#af7145')+loop(4,i=>G('translate('+(i%2?100:0)+' 0) scale('+(i%2?-1:1)+' 1)',P('M48 25Q'+(20-i*2)+' '+(9+i*2)+' '+(19-i)+' 43T'+(24-i)+' 69','none',.8))))),
 dc:E(50,50,44,40,'#f9dfbc')+loop(7,i=>G('translate('+(i?26*Math.cos(i*1.047):0)+' '+(i?25*Math.sin(i*1.047):0)+') translate(33 33) scale(.34)',C(50,50,35,light,'currentColor',3)+C(50,50,24)+hook)),
 gi:giardia('#e6f4f4','#a8d1d1'),
 ba:E(50,50,31,42,'#e1ebdf')+loop(80,i=>P('M'+(50+31*Math.cos(i*.07854))+' '+(50+42*Math.sin(i*.07854))+'l'+(6*Math.cos(i*.07854)-1)+' '+6*Math.sin(i*.07854),'none',1))+dots(50,50,29,39,120)+P('M48 26C26 30 25 70 46 70S43 57 49 47S63 23 48 26Z','#7c9a9e')+C(58,50,4,'#537489')+C(52,79,6)+C(58,18,5),
 ec:C(50,50,40,'#f9e3b5')+C(50,50,36)+loop(8,i=>G('translate('+(i?24*Math.cos(i*.8976):0)+' '+(i?24*Math.sin(i*.8976):0)+')',C(50,50,7,'#ffefcc')+C(52,48,2.7,dark))),
 bm:C(50,50,41,'#f9cdca','#c08080')+C(50,50,29,'#ffe5df','none')+loop(4,i=>G('rotate('+(45+i*90)+' 50 50)',P('M50 50Q36 28 50 27Q64 28 50 50Z','#d4c6ee')+C(50,32,2.7,'#a33764'))),
 pf:C(49,50,40,'#fce0da','#cf8c7c')+P('M17 25Q15 104 86 42Q32 61 17 25Z','#877bb7')+G('translate(-4 8)',dots(45,50,16,5,21,'#30242d'))+C(58,56,4,'#bc4464','none')}
 return `<div class="figure"><svg viewBox="0 0 100 100" role="img" aria-label="Schemat do rozpoznania" style="color:${['gi','ba','bm','pf'].includes(k)?'#3c486c':dark}">${fig[k]}</svg><small>Schemat poglądowy · bez skali</small></div>`
}
