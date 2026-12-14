// Run with Node to rebuild the four standalone animated banners.
import {writeFileSync} from 'node:fs'
const seasons = {
 spring:['182b33','407163','92b86d','537c54','254f3f','132f2a','f4ffd9','e6f5bc'],
 summer:['092337','07605e','25ac81','127664','06473e','05272a','fff099','bcff5d'],
 autumn:['311e30','9b4034','ef963d','b15728','713427','301c26','ffe37d','ff9932'],
 winter:['101d39','345a86','8cbad2','4a7294','254465','14293f','eeffff','caeeff']
}
const ink='0b101a',amber='ffb12c',gold='ffdf90',cream='ffefbc',rust='ac4920',oak='6b301f',wood='381e20',night='18151d'
const font={
 O:'EHHHHHE',M:'HRLLHHH',A:'EHHVHHH',S:'FGGE11U',E:'VGGUGGV',N:'HPPJLHH',"'":'6600000',
 Y:'HHHA444',T:'V444444',R:'UHHUKIH',L:'GGGGGGV',B:'UHHUHHU'
}

for (const [season,colors] of Object.entries(seasons)) {
 const [sky,mid,horizon,far,near,black,moon,accent]=colors
 const snow=season==='winter',summer=season==='summer',fall=season==='autumn'
 let seed=301,out=[]
 function rand(n){seed=(1664525*seed+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
 function add(a){out.push(a)}
 function box(x,y,w,h,c,a=1){add(`<path fill="#${c}"${a===1?'':' opacity="'+a+'"'} d="M${x} ${y}h${w}v${h}h-${w}Z"/>`)}
 function group(x,y,cls='',style=''){add(`<g transform="translate(${x} ${y})"><g class="${cls}" style="${style}">`)}
 function end(){add('</g></g>')}
 function line(x,y,u,v,c,w=1){
   const d=Math.max(Math.abs(u-x),Math.abs(v-y),1);let p=''
   for(let i=0;i<=d;i++)p+='M'+Math.round(x+(u-x)*i/d)+' '+Math.round(y+(v-y)*i/d)+'h'+w+'v'+w+'h-'+w+'Z'
   add('<path fill="#'+c+'" d="'+p+'"/>')
 }
 function rect(x,y,w,h,c,b=ink){box(x-1,y-1,w+2,h+2,b);box(x,y,w,h,c)}
 function sprite(x,y,rows,pal){
   let d={}
   rows.trim().split(/\s+/).forEach((s,j)=>{for(let i=0;i<s.length;){
     let a=i,k=s[i++];while(s[i]===k)i++
     if(k==='.')continue
     if(!pal[k])throw Error(k)
     d[k]=(d[k]||'')+'M'+(x+a)+' '+(y+j)+'h'+(i-a)+'v1h-'+(i-a)+'Z'
   }})
   for(const k in d)add('<path fill="#'+pal[k]+'" d="'+d[k]+'"/>')
 }
 function text(x,y,str,color){
   for(const ch of str){
     if(ch===' '){x+=4;continue}
     ;[...font[ch]].forEach((r,j)=>{for(let i=0;i<5;i++)if((parseInt(r,32)>>(4-i))&1)box(x+i,y+j,1,1,color)})
     x+=ch==="'"?4:6
   }
 }
 function fir(x,y,h,c,w=1,cap=false){
  box(x-1,y+2,2,h,c)
  for(let i=0;i<4;i++){
    let top=y+Math.floor(h*i*.18),m=3+Math.floor(h*.17)+i*2
    for(let j=0;j<m;j+=2){
      let r=Math.floor((j+1)*w*.66)
      box(x-r,top+j,2*r+1,2,c)
      if(cap&&(j===0||j===2)) box(x-r,top+j,r+1,2,'9bc7d6')
    }
  }
 }
 const anim=`
 .type{animation:type .8s steps(1) infinite}.ear{animation:ear 7s steps(1) infinite}
 @keyframes type{30%,70%{transform:translateY(1px)}50%,90%{transform:none}}
 @keyframes ear{52%,56%{transform:translateY(1px)}54%,59%{transform:none}}
 .breath{animation:breath 4s steps(1) infinite}
 @keyframes breath{30%,67%{transform:translateY(-1px)}68%,100%{transform:none}}
 .tail{animation:tail 8s steps(1) infinite}
 @keyframes tail{17%,23%{transform:translateY(-1px)}20%,26%{transform:none}}
 .flick{animation:flick 1.3s steps(1) infinite}
 @keyframes flick{53%,99%{opacity:.12}}
 .hide{animation:hide 19s steps(3) infinite}
 @keyframes hide{0%,19%,29%,78%,92%,100%{opacity:1}23%,24%,81%,88%{opacity:0}}
 .blink{animation:blink 9s steps(1) infinite}
 @keyframes blink{34%,67%{opacity:0}36%,69%{opacity:1}}
 .vapor{animation:steam 3.6s steps(12) infinite}
 @keyframes steam{0%{opacity:0}20%{opacity:.85}60%{transform:translate(2px,-7px)}100%{opacity:0;transform:translate(-1px,-11px)}}
 .drop{animation:drop var(--t) steps(50) var(--d) infinite}
 @keyframes drop{0%{opacity:0;transform:translate(0,-4px)}16%,79%{opacity:.93}48%{transform:translate(-4px,24px)}100%{transform:translate(3px,56px);opacity:0}}
 .bug{animation:glow var(--t) steps(12) var(--d) infinite}
 @keyframes glow{0%,100%{opacity:.15}27%{opacity:1;transform:translate(4px,-5px)}61%{opacity:.6;transform:translate(-2px,-9px)}}
 .scan{animation:scan 5s steps(15) infinite}
 @keyframes scan{to{transform:translateY(15px)}}
 .spider{animation:tap 9s steps(1) infinite}
 @keyframes tap{23%,72%{transform:translateY(-1px)}27%,74%{transform:none}}
 .pulse{animation:pulse 4s steps(1) infinite}
 @keyframes pulse{0%,100%{opacity:1}50%{opacity:.7}}
 .led{animation:led 2.2s steps(1) infinite}
 @keyframes led{0%,100%{opacity:1}22%,44%{opacity:.2}66%{opacity:.85}}
 .spin{animation:spin .6s steps(1) infinite}
 @keyframes spin{0%{transform:rotate(0deg)}50%{transform:rotate(45deg)}}
 .cursor{animation:cursor 1.1s steps(1) infinite}
 @keyframes cursor{0%,100%{opacity:1}55%{opacity:0}}
 @media(prefers-reduced-motion:reduce){*{animation:none!important}.drop{transform:translateY(var(--still))}}
 `
 add(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 90" width="1120" height="360" shape-rendering="crispEdges" role="img" aria-label="mason's Mystery Lab — ${season}"><defs><clipPath id="glass"><path d="M142 3h138v57H142z"/></clipPath></defs><style>${anim}</style>`)
 box(0,0,280,90,ink)
 // Window landscape
 add('<g clip-path="url(#glass)">')
 box(142,0,138,60,sky);box(142,14,138,46,mid,.35);box(142,23,138,37,mid,.57);box(142,31,138,29,horizon,.35)
 for(let i=0;i<42;i++)box(145+rand(134),4+rand(25),1,1,moon,.25+rand(4)*.14)
 sprite(216,7,`
 ....mmmmm
 ..mmmmm
 .mmmmm
 .mmmm
 mmmmm
 mmmmm
 mmmmm
 mmmmmm
 .mmmmmm...m
 .mmmmmmmmmm
 ..mmmmmmmm
 ....mmmmm`,{m:moon})
 for(let x=142;x<280;x+=2){
   let y=Math.round(30+Math.sin(x/10)*4+Math.sin(x/6)*2)+rand(3)
   box(x,y,2,60-y,far)
 }
 for(let x=145;x<286;x+=6+rand(5)){let y=25+rand(12);fir(x,y,51-y,near,.68,snow)}
 box(142,42,138,19,near)
 for(let [x,y] of [[148,17],[164,25],[182,29],[198,16],[217,29],[234,25],[262,19],[277,25]])fir(x,y,55-y,black,1.05,snow)
 box(142,49,138,13,black)
 group(246,28,'hide')
 sprite(0,0,`
 ....kkk
 ...kkkkk
 ..kkkkkkk
 ..kkkkkkk
 ..kkkkkkk
 .kkkkkkkkk
 .kkkkkkkkk
 .kkkkkkkkk
 kkkkkkkkkkk`,{k:black})
 box(0,9,11,14,black)
 group(3,4,'blink');box(0,0,1,2,cream);box(4,0,1,2,cream);end();end()
 for(let i=0;i<(snow?46:24);i++){
   let x=146+rand(134),t=summer?5+rand(5):snow?8+rand(5):6+rand(5)
   group(x,summer?13+rand(41):2,summer?'bug':'drop','--t:'+t+'s;--d:-'+rand(t*100)/100+'s;--still:'+rand(52)+'px')
   if(summer)box(-1,-1,3,3,accent,.24)
   box(0,0,1,1,accent)
   if(fall||(!summer&&!snow)){box(1,-1,2,1,accent);box(1,0,1,1,fall?'e66025':cream)}
   if(snow&&i%6===0){box(-1,0,3,1,moon);box(0,-1,1,3,moon)}
   end()
 }
 add('</g>')
 for(let x of [157,186,208,239,268]){box(x,3,3,57,ink);box(x+2,4,1,55,mid,.45)}
 box(144,55,136,4,ink);box(145,55,135,1,far)
 box(140,0,140,3,ink);box(140,0,140,1,oak)
 // Dark oak cabin and evidence board
 box(0,0,142,66,wood)
 for(let i=0;i<8;i++){
   box(25,i*8+2,115,7,['71321e','7b3922','823c20'][i%3])
   for(let j=0;j<6;j++)box(26+rand(102),i*8+rand(6)+2,rand(9)+2,1,oak)
 }
 box(22,0,120,3,ink);box(25,0,115,1,rust)
 rect(137,0,6,65,oak);box(137,0,1,65,rust)
 line(143,16,157,2,ink,4);line(143,15,155,3,oak,3);line(143,16,156,3,rust)
 rect(61,7,68,36,'49221f',wood);box(62,8,66,34,'914823');box(62,8,66,1,'bf632a')
 // Dev board: a git graph in string, sticky notes and a GPT poster
 function commit(x,y,c){box(x-1,y-1,4,4,ink);box(x,y,2,2,c)}
 line(66,27,101,27,'c7332a')
 line(77,26,81,20,'49c9a6');line(81,20,94,20,'49c9a6');line(94,20,98,26,'49c9a6')
 for(const x of [67,75,83,91,99])commit(x,26,gold)
 for(const x of [82,91])commit(x,19,cream)
 rect(65,10,14,9,'ffe07a',oak)
 sprite(67,12,`
 ..k..k..k
 .k...k...k
 k...k.....k
 .k...k...k
 ..k..k..k`,{k:ink})
 rect(66,33,16,8,'ffe07a',oak)
 for(let i=0;i<3;i++){box(68,34+i*2,2,2,ink);box(71,34+i*2,[8,6,9][i],1,rust)}
 rect(109,31,8,8,'b6e3a0',oak)
 sprite(111,33,`
 ....g
 ...g.
 g.g..
 .g...`,{g:'2f7d4f'})
 rect(89,33,8,8,'ffb3c1',oak)
 sprite(91,35,`
 .k.k.
 ..k..
 kbbbk
 .kbk.
 k...k`,{k:ink,b:'c0392b'})
 rect(107,9,19,19,'efb96b',wood);box(108,10,17,17,night)
 group(108,10,'pulse')
 sprite(0,0,`
 ......####.......
 .....######......
 ....##...######..
 ...##..###....##.
 ..###.##...#...#.
 .#..#.#..#####.#.
 ##.##.####...###.
 ##.##.##..##..##.
 ##..#.#....###.##
 .#...##...#..#..#
 .###..##.##..#..#
 .#####.##....#..#
 .##..###..#..#.##
 ..#......##..###.
 ..###..##...##...
 ....####...##....
 .......#####.....`,{'#':'7df0b8'})
 end()
 // Shelves
 rect(0,3,24,62,'21181e');box(22,2,3,65,oak);box(22,2,1,65,rust)
 let books=['bc4922','26706a','db882e','5b873c','763520','b76a39','325052']
 seed=920
 for(let y of [18,36,54]){
   let x=0
   for(let i=0;i<(y===18?5:y===36?2:0);i++){
    x++;let h=7+rand(7),w=3+rand(2)
    box(x,y-h,w,h,books[rand(7)]);box(x,y-h+2,w,1,gold,.65);box(x,y-2,w,1,ink,.42)
    x+=w
   }
   box(0,y,22,3,oak);box(0,y,23,1,'c26128');box(0,y+3,22,2,ink)
 }
 // rubber duck for talking to
 sprite(11,26,`
 ..kkkk....
 .kyyyykk..
 kyyyyyyokk
 kyyykkyyok
 kyyyyyykk.
 .kyyyk....
 .kyyyyykk.
 kyyyyyyyyk
 kyyyyyyyyk
 .kkkkkkkk.`,{k:ink,y:'ffd23f',o:'f08a24'})
 // home server with blinking drives
 rect(2,42,19,11,'2a3038')
 box(3,43,17,1,'48525c')
 for(let i=0;i<3;i++){box(4,45+i*3,13,2,'151a20');box(5,45+i*3,9,1,'3b4650')}
 group(18,45,'led');box(0,0,2,2,'7df0b8');end()
 group(18,48,'led','animation-delay:-1.1s');box(0,0,2,2,amber);end()
 box(18,51,2,2,'7df0b8')
 // trailing plant
 for(let [x,h] of [[21,8],[27,13],[34,8],[41,16],[54,8]]){
  box(x,0,1,h,'4c7229')
  for(let i=0;i<h;i+=4){
   let a=x+(i%8?-4:1)
   box(a,i,4,3,'395126');box(a,i+1,3,1,'73932c');box(a+1,i+3,2,2,'628621')
  }
 }
 // desktop
 box(0,65,280,7,wood);box(0,65,280,2,'d67228');box(0,67,280,3,'8b361f');box(0,70,280,2,'3a1e20')
 box(20,65,106,2,'ffae32');box(148,65,96,1,'da8d45')
 for(let i=0;i<18;i++)box(rand(275),67+rand(3),rand(9)+1,1,oak)
 for(let x of [21,57,116,199,233])box(x,67,1,3,wood)
 for(let x of [158,176,200,239,264]){box(x,72,5,17,wood);box(x,73,2,14,oak)}
 for(let x of [163,244]){rect(x,74,17,6,oak);rect(x,82,17,6,wood);box(x+6,75,6,2,ink);box(x+6,83,6,2,ink)}
 box(202,76,37,2,oak);box(202,78,37,2,wood)
 // PC tower with a spinning fan
 rect(183,73,15,16,'232a33')
 box(184,74,13,1,'3d4854')
 box(184,76,13,12,'161c24')
 group(190.5,82,'spin');box(-1,-4,2,8,'7df0b8');box(-4,-1,8,2,'7df0b8');end()
 box(190,81,1,2,ink)
 group(185,74,'led');box(0,0,2,1,amber);end()
 // Nameplate
 box(4,74,113,15,night)
 text(7,77,"MASON'S MYSTERY LAB",gold)
 box(7,86,107,1,'935a2b')
 // Anglepoise and stepped light cone
 for(let i=0;i<34;i++){
  let x=46-Math.floor(i*.56),w=17+Math.floor(i*1.53)
  box(x,31+i,w,1,'fd7e0d',.67)
  box(x+3,31+i,w-6,1,'ffb310',.52)
 }
 function strut(x,y,u,v){line(x-1,y-1,u-1,v-1,ink,4);line(x,y,u,v,'e97818',2);line(x,y,u,v,amber)}
 strut(35,57,29,37);strut(29,37,48,20);strut(48,20,53,24)
 for(let [x,y] of [[35,57],[29,37],[48,20]]){rect(x-2,y-2,5,5,amber);box(x-1,y-1,3,3,wood)}
 rect(28,62,15,3,ink);box(29,62,13,2,'ed9323');box(31,61,9,1,gold)
 sprite(44,22,`
 ........kkkkk
 .......kkoookk
 ......kkbbbookk
 .....kkbbbbbbkkk
 ....kkbbbbbbbbkkk
 ...kkbbbkkkbbbbkkk
 ..kkbbkkkkkkkkbbkkk
 .kkbkkkkkkkkkkkkkkk
 kkkkkkggoooooooookk
 kkgggwwwwwwggggggkk
 ...ggwwwwwggg`,{k:ink,o:amber,b:wood,g:gold,w:'ffffc9'})
 // Field notebook
 for(let i=0;i<16;i++){
  let x=46+Math.floor(i*.4)
  box(x,48+i,21,1,ink);box(x+1,48+i,19,1,'a34918');box(x+2,48+i,1,1,amber)
 }
 box(52,63,21,3,ink);box(54,63,17,1,gold);box(53,65,18,1,rust)
 // Five fingers and an outstretched thumb, stamped along the slant of the cover.
 add('<g id="six-finger-print" transform="translate(52.25 50.625) scale(.375)">')
 const print = [
   '................g',
   '...........g...ggg',
   '..........ggg..gyy...g',
   '......g...gyy..gyy..ggg',
   '.....ggg..gyy..gyy..gyy',
   '.....gyy..gyy..gyy..gyy...g',
   '.....gyy..gyy..gyy..gyy..ggg',
   '.....gyy..gyy..gyy..gyy..gyy',
   '.....gyy..gyy..gyy..gyy..gyy',
   '.....gyy..gyy..gyy..gyy..gyy',
   '.....gyy..gyyyyyyyyyyyy..gyy',
   '.....gyyyyyyyyyyyyyyyyyyyyyy',
   '.gg..gyyyyyyyyyyyyyyyyyyyyyy',
   'ggyg..gyyyyyyyyyyyyyyyyyyyya',
   '.gyyg.gyyyyyyyyyyyyyyyyyyya',
   '..gyyyyyyyyyyyyyyyyyyyyyyya',
   '...gyyyyyyyyyyyyyyyyyyyyya',
   '....gyyyyyyyyyyyyyyyyyyyya',
   '.....gyyyyyyyyyyyyyyyyyya',
   '......gyyyyyyyyyyyyyyyya',
   '........gyyyyyyyyyyyyya',
   '..........gyyyyyyyyyya',
   '...........gyyyyyyyya',
   '...........gyyyyyyyya',
   '...........aaaaaaaaaa'
 ]
 sprite(0,0,print.map((row,i)=>'.'.repeat(Math.floor(i*.34))+row).join('\n'),
   {g:cream,y:'ffce54',a:amber})
 add('</g>')
 // Bronze mechanical spider
 for(let shift of [-1,1]){
   for(let j=0;j<3;j++){let x=84+shift*(5+2*j);line(84,61,x,62-j,ink,1);line(x,62-j,x+shift,65,ink,1);box(x,62-j,1,1,amber)}
 }
 group(78,55,'spider')
 sprite(0,0,`
 ....kkkkk
 ..kkggggakk
 .kgyyyyyaabk
 kgyyaaaaabbkk
 kyaakkkkkkbbk
 kkakgkkkgkkbk
 .kkkwwkwwkkk
 ...kkkkkkk`,{k:ink,g:amber,a:'ad4d16',y:gold,b:wood,w:cream});end()
 // Coffee
 rect(108,55,6,7,gold);box(109,56,4,4,oak)
 rect(96,52,13,13,gold);box(97,53,2,10,cream);box(96,52,13,1,cream);box(98,54,9,1,wood)
 sprite(99,56,`
 ..p
 .p.
 p..
 .p.
 ..p`,{p:'16403c'})
 box(103,60,4,1,'16403c')
 for(let i=0;i<3;i++){
  group(101+i,50,'vapor','animation-delay:-'+i*1.2+'s')
  box(0,0,2,2,cream,.8);box(1,-1,2,1,cream,.6);end()
 }
 function stack(x,y,w,h,c){
   rect(x,y,w,h,c)
   box(x+1,y+1,w-5,h-2,gold);box(x+2,y+2,w-8,1,rust)
   box(x+w-3,y,1,h,ink)
 }
 stack(3,60,19,5,'23666b');stack(7,55,17,4,rust)
 stack(236,60,24,5,'2c6643');stack(240,55,18,4,'bd5828')
 // seasonal houseplant
 rect(264,58,12,7,'954122');box(263,57,14,2,'d27a2f')
 for(let [dx,h] of [[-9,6],[-6,12],[1,17],[8,11],[9,5]]){
   line(270,56,270+dx,56-h,'65762c',2)
   box(268+dx,54-h,5,3,fall?'ce6226':'488338')
   box(269+dx,53-h,3,2,fall?'ffae3d':'9fbf39')
   if(snow)box(268+dx,53-h,4,1,'d6e8d7')
   if(season==='spring'){box(269+dx,51-h,3,3,cream);box(270+dx,52-h,1,1,amber)}
 }
 // Green CRT
 rect(162,58,23,6,'273c37')
 rect(165,38,29,18,'254337');box(190,40,5,14,'345844')
 for(let i=0;i<4;i++)box(188,42+i*2,5,1,ink)
 rect(154,35,33,23,'3c6644');box(155,35,30,1,'99c35d');box(154,37,2,19,'6b9e45')
 rect(157,38,27,17,'10272b')
 let phosphor='88ed55'
 for(let i=0;i<6;i++)box(158+i%2,39+i*2,3+rand(6),1,i===0?phosphor:'56b93d')
 for(const [x,y,w] of [[170,39,7],[170,41,11],[172,43,6],[172,45,9],[172,47,5],[174,49,8],[170,51,4]])box(x,y,w,1,'3a9b49')
 box(172,45,6,1,'56b93d');box(174,49,5,1,'56b93d')
 group(175,51,'cursor');box(0,0,2,2,phosphor);end()
 group(158,39,'scan');box(0,0,25,1,phosphor,.18);end()
 group(158,52,'flick');box(0,0,3,1,phosphor);box(24,4,2,1,'dbff8b');end()
 box(165,60,23,5,'3d6146');box(170,61,12,2,ink);box(184,61,2,1,phosphor)
 rect(149,62,18,3,'597a48');for(let i=0;i<6;i++)box(150+3*i,62,2,1,'a7c669')
 const p={k:ink,h:'191c2e',j:'313047',v:'544956',y:'ffd465',r:'9e3619',s:'ffbb6c',l:'ffdf8b',e:'cf703f',w:'fff2c1',g:'365d2e',u:'70933a',m:'152f24',a:'ff8018',o:'ffb325',b:'c54613',t:'25452b'}
 sprite(122,54,`
 ....kkkkkkkkkkkk
 ..kkguuugggmmmggkk
 .kyugggggggggtttgtk
 kuggggtttggggkkaggtk
 kgggttmmttgggkkaggk
 kgttmgugggtttkkoggk
 ktmmgggttgtmtkkaggk
 kmmgggtttggmtkkkkgk
 kmmggggttggmtkkkkgk
 kmmggggttggmtkkkkgk
 kmmggggttggmtkkkkgk
 kmmggggttggmtkkkkgk
 kmmggggttggmtkkkkgk
 kmmggggttggmtkkkkgk
 kmmggggttggmtkkkkgk
 kmmmmmmmmmmmmmmmmmk
 kkkkkkkkkkkkkkkkkkk`,p)
 box(123,51,15,6,p.g)
 box(134,51,5,6,p.k)
 group(118,31,'breath')
 box(13,16,8,6,p.k);box(15,17,5,4,p.e);box(18,18,2,3,p.s)
 sprite(-3,-6,`
 ...............yyyyyk
 ..............ykhhjyyk
 .................kkhjy
 ..................khhy
 ...........yyyyy..khkk
 .........yykjjjhkkhkyyy...y
 ....y..yyhjvvjjjhjhhhjhyyy
 ....kyyhjjjhhhjhhhkhhjhhkyy
 .....khjhhhhjjjhhkhkhhhkk
 ....kkhhhkhjvjhkhhjhkhhhyy
 ....yhjkkjjjhhkhhhhjhkhhhky
 ....ykkhhjhhhkhhhkhhhhhhhhhyk
 ....yhjhkhhhhhhhhhhkhhhhhjjk
 .....khjhhkhhhhhhhhkshhkhhhkk
 ....khhjhhhhhhhkhhksskhhkhhjk
 ...yhjhhjhhhhhhkhkslllkkslhk
 yyyhhjjhhhhhhhkkhkslllllllk
 ..kkjhkhhhhhhsskkkkkkkkkkkkk
 .....khjhhhhseleskllkwwllwkk
 ....khjhhhhhksseskslklwllwklk
 ...ykhkhhhhhksseeksllkllllkllk
 ..ykhhhjhhhhhkkkessllkkkkklllk
 yykhhhjkhhhhhhkkkesssslllllkk
 ....kkhhkhhhhkkkessssllllllk
 ......kkkkkkkkkkeeesssssllk`,p)
 sprite(-2,17,`
 ........kkk
 .....kyyookkkkk
 ...kyoaaabbbbaak
 ..kyobbaaaaaaooaaak...kk
 .kyarkkkbbbaaaaaooaakkook
 .koakggggkkbbaaaaaooooaak
 kyarugggggggkkkkbbbaaabk
 kakkgggggggggggkkkbbrrk
 .kk...............kkkkk`,p)
 group(21,12,'blink');box(0,0,1,3,ink);end()
 end()
 rect(132,71,18,6,'233849');rect(145,76,7,11,'183446');box(147,85,10,4,ink);box(149,85,7,1,'754028')
 group(133,57,'type')
 sprite(0,0,`
 ...kkkkk
 .kkuguugk
 kuggggggk
 kgggggtggk......kkkk
 kggggtttggk....kllllkk
 .kkgttggggkkkktsslllllk
 ..kmtggggggtgtgkesssssk
 ..kmmtttttttmtmkkkkkkk
 ...kmmmmmmmmmmk
 ....kkkkkkkkkk`,p)
 end()
 sprite(116,55,`
 ...kkkkkkkkkkkkkk
 .kkyyyyyyyyyyyyyykk
 kyoaaaaaaaaooooobbbk
 kokkkkkkkkkkkkkkkbak
 kokvjhhhhhhhhhhhjkbk
 kokjjhhhhhhhhhhjjkak
 kajjhhhhhhhhhhhhhkak
 kajhhhhhhhhhhhhhhkak
 kajhhhhhhhhhhhhhhkak
 kbkhhhhhhhhhhhhhhkak
 kbkhhhhhhhhhhhhhhkak
 kbkhhhhhhhhhhhhhhkak
 kbkhhhhhhhhhhhhhhkak
 kbkhhhhhhhhhhhhhhkak
 kbkhhhhhhhhhhhhhhkak
 kbkhhhhhhhhhhhhhhkak
 kbkhhhhhhhhhhhhhhkak
 kbkhhhhhhhhhhhhhhkak
 .kbkhhhhhhhhhhhkkak
 .kbkkkkkkkkkkkkkkbk
 ..kbrrrrrrrrrrrrbk
 ...kkkkkkkkkkkkkk`,{...p,o:'c47639',a:'984623',b:'653024',y:'ed9a44'})
 box(119,70,14,2,'131522');box(121,69,11,1,'131522')
 box(119,72,15,1,'542f24');box(120,72,8,1,'9b532f')
 rect(120,76,24,4,'292638')
 box(121,76,22,1,'634035');box(120,79,24,1,'733720')
 rect(130,81,4,5,'393547');box(131,81,1,4,'736064')
 box(125,86,14,2,'3b3643');box(122,87,5,2,'58372d');box(137,87,5,2,'58372d')
 box(123,88,3,2,'252430');box(139,88,3,2,'252430')
 // curled tabby
 const cat={k:ink,o:'f58d22',c:'e47312',d:'a94317',l:'ffb73a',w:'ffe4a4',r:'d65731'}
 box(201,62,24,3,'b45619')
 group(197,52,'breath')
 sprite(10,0,`
 .......kkkkkkkkkk
 .....kkllllddoollkk
 ...kkllodlloddoooook
 ..klllooddlooddoooook
 .kloolloddooooodooccck
 koooooloddooooooooocck
 kcoooooooddoooooooocck
 kcooooooooooooocccccck
 kccoooooooooccckkkkcck
 .kdccccccccckkklloockk
 ..kkkkkkkkkkloocddooook
 ...kwwwwoollooodddooook
 ...kwwwwloooooooooccck
 ....kkkkkkkkkkkkkkkkk`,cat)
 group(0,0,'tail')
 box(20,10,8,2,'d96118');box(21,10,4,2,'ffad38')
 end()
 group(0,0,'ear')
 sprite(0,-3,`
 ...kk..........kk
 ..klok........klok
 ..klrok......klrok
 ..klrrokkkkkkorrok
 ..klooollddloooook
 ..kooloolddloooook
 .koolloolddlooooook
 .koollooooooollooook
 .kookkklooolkkkoook
 .kkoooowwrwwoooookk
 ..kkowwwwkwwwwook
 ...kkwwwwwwwwwkk
 .....kkkkkkkkk`,cat)
 end();end()
 box(202,61,9,3,cream)
 rect(201,63,5,2,cream);rect(208,63,5,2,cream)
 add('</svg>')
 writeFileSync(new URL('./lab-'+season+'.svg',import.meta.url),out.join('\n'))
}

