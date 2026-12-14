// Rebuild the standalone, script-free SVG with node build-console.mjs.
import {writeFileSync} from 'node:fs'
const out=[]
const add=s=>out.push(s)
const path=(d,c)=>add('<path fill="#'+c+'" d="'+d+'"/>')
const box=(x,y,w,h,c)=>path('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',c)
const start=(t,cls='')=>add('<g transform="'+t+'" class="'+cls+'">')
const stop=()=>add('</g>')
const pixels=(x,y,w,h,c)=>path('M'+(x+2)+' '+y+'h'+(w-4)+'v1h1v1h1v'+(h-4)+'h-1v1h-1v1h-'+(w-4)+'v-1h-1v-1h-1v-'+(h-4)+'h1v-1h1Z',c)
const font={
 '@':'EHLNNGF','~':'0009M00','$':'4FKE5U4',
 J:'7111HHE',H:'HHHVHHH',O:'EHHHHHE',Q:'EHHHLIF',U:'HHHHHHE',A:'EHHVHHH',B:'UHHUHHU',C:'FGGGGGF',D:'UHHHHHU',E:'VGGUGGV',F:'VGGUGGG',G:'FGGNHHF',
 I:'E44444E',L:'GGGGGGV',M:'HRLLHHH',N:'HPPLJHH',P:'UHHUGGG',S:'FGGE11U',T:'V444444',R:'UHHUKIH',W:'HHHLLLH',
 a:'00E1FHF',b:'GGUHHHU',c:'00FGGGF',e:'00EHVGE',h:'GGUHHHH',i:'4044444',k:'GGIKOKI',
 l:'4444444',m:'00QLLLL',n:'00UHHHH',o:'00EHHHE',p:'00UHHUGG',q:'00FHHF11',r:'00MOGGG',d:'11FHHHF',s:'00FGE1U',t:'88U8886',u:'00HHHHF',w:'00HHLLA',x:'00HA4AH',y:'00HHHF1E',
 '0':'EHHHHHE','1':'4C4444E','2':'EH1248V','7':'V112444',':':'0040040','.':'0000004','-':'000E000'
}
function lettering(str,x,y,size,c,center=false) {
 const widths=Array.from(str,ch=>' il.:'.includes(ch)?3:6)
 const w=widths.reduce((a,b)=>a+b,0)-1
 start('translate('+(center?x-w*size/2:x)+' '+y+') scale('+size+')')
 let xpos=0,points=''
 Array.from(str).forEach((ch,i)=>{
  if(ch!==' '){
   if(!font[ch])throw Error('Unknown glyph '+ch)
   ;[...font[ch]].forEach((row,j)=>{
    for(let k=0;k<5;k++)if(parseInt(row,32)&(16>>k))points+='M'+(xpos+k-(widths[i]===3?2:0))+' '+j+'h1v1h-1Z'
   })
  }
  xpos+=widths[i]
 })
 path(points,c);stop()
}
const palette={k:'101b24',d:'293544',w:'fff6cd',g:'adb699',s:'708575',b:'2867a1',a:'419bd4',l:'96d7ed',y:'ffd049',o:'f08424',r:'e74c28',m:'98371e',f:'57ad81',z:'fffaf0'}
function sprite(rows,x,y,scale=1,colorset=palette){
 const art=rows.trim().split(/\s+/),w=Math.max(...art.map(row=>row.length)),colors={}
 start('translate('+(x-w*scale/2)+' '+y+') scale('+scale+')')
 art.forEach((row,j)=>{
  for(let i=0;i<row.length;){
   let k=row[i],a=i++
   while(row[i]===k)i++
   if(k==='.')continue
   if(!colorset[k])throw Error(k)
   ;(colors[k]??=[]).push('M'+a+' '+j+'h'+(i-a)+'v1h-'+(i-a)+'Z')
  }
 })
 for(let [k,ps] of Object.entries(colors))path(ps.join(''),colorset[k])
 stop()
}
add(`<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="156" viewBox="0 0 560 78" shape-rendering="crispEdges" role="img" aria-label="mason's terminal. $ whoami — mason. Equipment: Python, Git, TypeScript, JavaScript, HTML.">
<style>
.signal{animation:signal 8s steps(1) infinite}
@keyframes signal{0%,100%{opacity:1}8%,17%,24%,79%{opacity:.08}12%,20%,69%,85%{opacity:1}}
.cursor{animation:cursor 1.1s steps(1) infinite}
@keyframes cursor{0%,100%{opacity:1}55%{opacity:0}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>`)
const steel='31383c',dark='0b1119',mint='91efac',gold='ffd38c'
function casework(x){
 pixels(x,2,276,75,'080e14')
 pixels(x,1,276,73,'636161')
 pixels(x,3,276,71,'1c2027')
 pixels(x+2,4,272,67,steel)
 box(x+4,4,268,1,'484c49')
 box(x+4,70,268,1,'141e25')
 for(const dx of [6,270])for(const y of [7,68]){
  pixels(x+dx-3,y-3,6,6,'171d22')
  box(x+dx-2,y-2,4,4,'74736a')
  box(x+dx-2,y,4,1,'1c272d')
 }
}
casework(0);casework(284)
// CRT terminal
pixels(11,8,222,60,'59605b')
pixels(11,7,222,60,dark)
pixels(14,10,216,54,'1b493d')
pixels(15,11,214,52,'092923')
for(let y=13;y<62;y+=3)box(16,y,212,1,'0e3128')
// Pixel laptop with a code glyph and a tiny power light.
pixels(22,20,39,27,'51ad88')
pixels(23,21,37,25,'b4f4bc')
box(25,23,33,21,'06201e')
box(26,24,31,19,'0c3932')
path('M34 29h2v2h-2v2h-2v2h2v2h2v2h-2v-2h-2v-2h-2v-2h2v-2h2Z',mint)
path('M47 29h2v2h2v2h2v2h-2v2h-2v2h-2v-2h2v-2h2v-2h-2v-2h-2Z',mint)
path('M43 27h2v4h-1v3h-1v3h-1v3h-1v1h-2v-4h1v-3h1v-3h1v-3h1Z',gold)
path('M22 47h39v2h2v2h2v3H18v-3h2v-2h2Z','59b892')
box(19,53,45,2,'b4f4bc')
box(22,55,39,1,'376e62')
for(let i=0;i<9;i++)box(24+i*4,48,3,2,'164f46')
box(37,51,9,2,'22705c')
box(57,53,3,1,gold)
box(71,17,1,41,'28604c')
// Shell prompt, response and waiting cursor
function prompt(y){
 lettering('mason@lab',80,y,1.25,mint)
 lettering(':',144,y,1.25,'c6ffb8')
 lettering('~',149,y,1.25,'7cd6ef')
 lettering('$',159,y,1.25,gold)
}
prompt(17)
lettering('whoami',172,17,1.25,'efffe3')
lettering('mason',80,32,1.5,'efffe3')
prompt(48)
start('translate(172 47)','cursor');box(0,0,7,10,mint);stop()
// Tuning dial, signal indicator and speaker grille
pixels(241,10,23,7,dark)
for(let k=0;k<5;k++)box(243+k*4,12,3,3,k<3?'62bf7d':'56503b')
start('translate(0 0)','signal');box(255,12,3,3,'f8cd61');box(259,12,3,3,'ff7946');stop()
for(const [r,c] of [[14,dark],[12,'a17642'],[11,'ffc763'],[9,'49362f'],[7,'674131']]){
 for(let y=-r;y<r;y+=2){
  let w=Math.round(Math.sqrt(r*r-(y+1)**2))
  box(252-w,35+y,w*2,2,c)
 }
}
path('M252 32h2v-2h2v-2h2v-2h2v4h-2v2h-2v2h-4Z',gold)
for(let i=0;i<4;i++)box(241,53+i*4,22,2,dark)
// Equipment bay
lettering('EQUIPMENT',422,7,1.25,gold,true)
box(298,11,80,1,'736048');box(466,11,80,1,'736048')
for(const x of [320,371,422,473,524]){
 pixels(x-23,21,46,38,'4c5351')
 pixels(x-23,20,46,38,'0a1119')
 pixels(x-21,22,42,34,'1d2730')
 box(x-18,22,36,1,'101822')
 box(x-14,53,28,1,'101a21')
}
// Equipment sprites
sprite(`
 ......kkkkkk
 .....kaaaaabk
 ....kazzkaaabk
 ....kazzkaaabk
 ....kbbbaaaabk
 ..kkkkkkaaaabkkk
 .kaaaaaaaaaabkyok
 kaaaaaaaaaaabkyyok
 kabbbkkkkkkkkkyyok
 kabbkoyyyyyyyyyyok
 kabbkyyyyyyyyyyyok
 .kbbkyyyykkkkkkok
 ..kkkyyyyyyyyykk
 ....kyyyyyyyyok
 ....kyyyyykzzok
 ....koyyyykzzok
 .....koooooook
 ......kkkkkkk`,320,25,1.5)
sprite(`
 ........rr
 .......rrrr
 ......rkrrrr
 .....rrrkrrrr
 ....rrrkkkrrrr
 ...rrrrkkkrrrrr
 ..rrrrrrkrkrrrrr
 .rrrrrrrkrrkrrrrr
 rrrrrrrrkrrkkkrrrr
 rrrrrrrrkrrkkkrrrr
 .rrrrrrrkrrrrrrrr
 ..rrrrrrkrrrrrrr
 ...rrrrkkkrrrrr
 ....rrrkkkrrrr
 .....rrrkrrrr
 ......rrrrrr
 .......rrrr
 ........rr`,371,25,1.5)
// Language tiles and HTML shield
function langTile(x,letters,bg,fg,shade){
 pixels(x-14,24,28,28,shade)
 pixels(x-14,23,28,27,bg)
 box(x-12,24,24,1,'ffffff')
 lettering(letters,x-10,35,1.9,fg)
}
langTile(422,'TS','3178c6','ffffff','164479')
langTile(473,'JS','f5d839','181c20','b28a19')
sprite(`
 rrrrrrrrrrrrrrrr
 rrooooooooooooorr
 .rooooooooooooor
 .rozzzzzzzzzzzor
 .rozzzzzzzzzzzor
 .rozwooooooooor
 .rozwooooooooor
 .rozzzzzzzzzorr
 .rozzzzzzzzzorr
 .roooooooozzorr
 ..ozwooooozzor
 ..ozwooooozzor
 ..rozzzzzzzorr
 ..rooozzzoorr
 ...rrooooor
 .....rrorr`,524,24,1.7)
for(let [x,label] of [[320,'Python'],[371,'Git'],[422,'TS'],[473,'JS'],[524,'HTML']])lettering(label,x,61,1,'f7dfb9',true)
add('</svg>')
writeFileSync(new URL('./console.svg',import.meta.url),out.join('\n'))
