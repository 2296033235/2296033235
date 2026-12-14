// Reads the calendar via GitHub CLI and renders the profile without pushing changes.
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const local = path=>new URL(path,import.meta.url)
const read = path=>readFileSync(local(path),'utf8')
const login='2296033235'
const query=`query($login:String!){
 user(login:$login){login contributionsCollection{contributionCalendar{
  totalContributions weeks{contributionDays{date weekday contributionCount contributionLevel}}
 }}}
}`
const {data}=JSON.parse(execFileSync('gh',['api','graphql','-f','query='+query,'-f','login='+login],{encoding:'utf8'}))
assert.equal(data.user.login,login)
const {weeks,totalContributions:total}=data.user.contributionsCollection.contributionCalendar
const days=weeks.flatMap(w=>w.contributionDays)
const active=days.filter(d=>d.contributionCount>0).length
assert.ok(weeks.length<=54 && days.length>=365 && days.length<=367)
assert.equal(new Set(days.map(d=>d.date)).size,days.length)
assert.equal(total,days.reduce((sum,d)=>sum+d.contributionCount,0))
const tiers=['FIRST_QUARTILE','SECOND_QUARTILE','THIRD_QUARTILE','FOURTH_QUARTILE']
const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
function render(season){
 const {labelColor,palette}=JSON.parse(read('templates/'+season+'.json'))
 let clips=[],calendar=[],lastLabel=-50
 const pitch=Math.min(19,1000/(weeks.length-1))
 for(const [i,week] of weeks.entries()){
  const x=59+Math.round(i*pitch)
  const first=week.contributionDays.find(d=>d.date.endsWith('-01'))
  if((i===0||first)&&x-lastLabel>=35){
   const month=Number((first??week.contributionDays[0]).date.slice(5,7))
   calendar.push(`<text x="${x}" y="74" style="fill:${labelColor}">${months[month-1]}</text>`)
   lastLabel=x
  }
  for(const {weekday:j,contributionCount:count,contributionLevel:level,date} of week.contributionDays){
   assert.equal(new Date(date).getUTCDay(),j)
   const y=86+19*j
   const cell=color=>`<rect class="day" data-date="${date}" x="${x}" y="${y}" width="15" height="15" rx="3" fill="#${color}"/>`
   if(!count){calendar.push(cell('151b23'));continue}
   const [deep,lit,edge,rib,base]=palette[tiers.indexOf(level)]
   const lag=(-44+(i-39)*.093+j*.055+.038*Math.sin(i*5+j*11)-1.04).toFixed(5)+'s'
   const id='tile'+clips.length
   clips.push(`<clipPath id="${id}"><path class="surface" style="--lag:${lag}" d="M2 0H13V1H14V2H15V13H14V14H13V15H2V14H1V13H0V2H1V1H2Z"/></clipPath>`)
   calendar.push(`<g class="blade" transform="translate(${x} ${y})" clip-path="url(#${id})" style="--lag:${lag};--deep:#${deep};--lit:#${lit};--edge:#${edge};--rib:#${rib}">
<rect x="0" y="-2" width="15" height="19" fill="#${base}"/><g transform="translate(-${x} -${y})">${cell(base)}</g>
<g class="veins"><use href="#grain${(i+j)%2}" transform="${(i*3+j*2)%5<2?'translate(15 0) scale(-1 1)':'translate(0 0)'}"/></g>
<g class="tension"><g class="sheen"><use href="#gust"/></g></g></g>`)
  }
 }
 for(const [label,y] of [['Mon',118],['Wed',156],['Fri',194]])calendar.push(`<text x="19" y="${y}">${label}</text>`)
 assert.equal(clips.length,active)
 const svg=read('templates/'+season+'.svg.tpl').replaceAll('{{total}}',total).replaceAll('{{active}}',active).replace('{{clips}}',clips.join('\n')).replace('{{calendar}}',calendar.join('\n'))
 assert.ok(!svg.includes('{{') && svg.match(/class="day"/g).length===days.length)
 return svg
}
const seasons={spring:'春',summer:'夏',autumn:'秋',winter:'冬'}
const month=Number(new Intl.DateTimeFormat('en-US',{month:'numeric',timeZone:'Asia/Singapore'}).format(new Date()))
const current=['winter','spring','summer','autumn'][Math.floor((month%12)/3)]
function profile(name){
 const links=Object.entries(seasons).map(([key,label])=>key===name?
   `<strong>${label}</strong>`:`<a href="./${key}.md">${label}</a>`)
 return `<img src="./lab-${name}.svg" width="100%" alt="mason 的神秘研究室 · ${seasons[name]}">

<img src="./console.svg" width="100%" alt="mason@lab · Python / Git / TypeScript / JavaScript / HTML">

<img src="./${name}.svg" width="100%" alt="过去一年的 GitHub 贡献，每片叶子代表一个活跃日">

<p align="center">
  ${links.join(' · ')}
</p>
`
}
const results=Object.keys(seasons).flatMap(name=>[[name+'.svg',render(name)],[name+'.md',profile(name)]])
results.push(['README.md',profile(current)])
for (const [file,content] of results) writeFileSync(local(file),content)
console.log({login,current,total,active,start:days[0].date,end:days.at(-1).date})

