// Pixel art for xqyhy. Run with node scripts/draw.mjs. No font or network dependencies.
import { writeFileSync } from 'node:fs'

const folder = new URL('../assets/', import.meta.url)
const W = 480, H = 172
let seed, layers, paint, palette

function random(n) {
  seed = Math.imul(1664525, seed) + 1013904223 >>> 0
  return Math.floor(seed / 4294967296 * n)
}
function layer(name = '') {
  paint = new Map()
  layers.push({ name, paint })
}
function path(color, d) {
  const c = palette[color] || color
  paint.set(c, (paint.get(c) || '') + d)
}
function box(x, y, w, h, c) {
  if (w > 0 && h > 0) path(c, 'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z')
}
function line(x1, y1, x2, y2, c, w=1) {
  const n = Math.max(Math.abs(y2-y1), Math.abs(x2-x1), 1)
  for (let i=0; i<=n; i++) box(Math.round(x1+(x2-x1)*i/n),Math.round(y1+(y2-y1)*i/n),w,w,c)
}
function ellipse(cx, cy, rx, ry, c) {
  for (let y=-ry; y<=ry; y++) {
    const r = Math.round(rx*Math.sqrt(1-(y/(ry+0.3))**2))
    box(cx-r,cy+y,r*2+1,1,c)
  }
}
function sprite(x,y,rows,colors,scale=1) {
  rows.trim().split('\n').forEach((row,j)=>{
    for (const match of row.trim().matchAll(/(.)\1*/g)) {
      const c = colors[match[1]]
      if (c) box(x+match.index*scale,y+j*scale,match[0].length*scale,scale,c)
    }
  })
}
function save(name, title, w=W, h=H, effects='') {
  const data = layers.map(({name,paint,xml})=>{
    if (xml) return xml
    const shapes = [...paint].map(([c,d])=> '    <path fill="'+c+'" d="'+d+'"/>').join('\n')
    return '  <g'+(name ? ' class="'+name+'"' : '')+'>\n'+shapes+'\n  </g>'
  }).join('\n')
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 '+w+' '+h+'" width="'+w*3+'" height="'+h*3+'" shape-rendering="crispEdges">\n  <title>'+title+'</title>\n'+effects+data+'\n</svg>\n'
  writeFileSync(new URL(name+'.svg',folder),svg)
}

// The harbour, train and observatory share a 480 × 172 pixel stage.
// SVG groups keep the moving parts independent. No live data or scripts in the art.
function raw(xml) { layers.push({xml}) }
function group(name, draw) {
  raw('  <g class="'+name+'">')
  draw()
  raw('  </g>')
}
function glint(x,y,size,c='#FFF8D4') {
  box(x-size,y,1+2*size,1,c)
  box(x,y-size,1,1+2*size,c)
  if (size>=3) box(x-1,y-1,3,3,c)
}
const station = {
  roof:'#0B2638', ink:'#061929', ledge:'#1F5260', edge:'#FFC665',
  light:'#FFFFEC', type:'#FFD275', outline:'#052136', bevel:'#DF762B'
}

function sky(dusk) {
  return `<defs>
  <linearGradient id="noon" x2="0" y2="1">
    <stop stop-color="#007FAB"/><stop offset=".27" stop-color="#36C8D4"/>
    <stop offset=".5" stop-color="#C1E9BC"/><stop offset=".7" stop-color="#FFD67C"/>
    <stop offset=".98" stop-color="#FF8346"/>
  </linearGradient>
  <linearGradient id="afterglow" x2="0" y2="1">
    <stop stop-color="#112B51"/><stop offset=".23" stop-color="#526997"/>
    <stop offset=".48" stop-color="#F18758"/><stop offset=".65" stop-color="#FFC35A"/>
    <stop offset="1" stop-color="#FD662A"/>
  </linearGradient>
  <linearGradient id="midnight" x2="0" y2="1">
    <stop stop-color="#030E25"/><stop offset=".42" stop-color="#07365A"/>
    <stop offset=".76" stop-color="#087785"/><stop offset="1" stop-color="#53DAC1"/>
  </linearGradient>
  <radialGradient id="haze">
    <stop stop-color="#FFF6A4"/><stop offset=".42" stop-color="#FFBA47" stop-opacity=".56"/>
    <stop offset="1" stop-color="#FFC65A" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="glow">
    <stop stop-color="#98FFDC" stop-opacity=".87"/><stop offset=".43" stop-color="#26F8D6" stop-opacity=".37"/>
    <stop offset="1" stop-color="#1FBCEC" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="ice" x2=".35" y2="1">
    <stop stop-color="#FFFDDC"/><stop offset=".32" stop-color="#A3FFE3"/>
    <stop offset=".67" stop-color="#39C9C8"/><stop offset="1" stop-color="#0E709D"/>
  </linearGradient>
  <linearGradient id="curtain" x2="0" y2="1">
    <stop stop-color="#338AF7" stop-opacity="0"/><stop offset=".49" stop-color="#12FABB" stop-opacity=".18"/>
    <stop offset=".84" stop-color="#24FFC6" stop-opacity=".55"/><stop offset="1" stop-color="#64FFBC" stop-opacity=".06"/>
  </linearGradient>
  <linearGradient id="water" x2="0" y2="1">
    <stop stop-color="#148F9C"/><stop offset="1" stop-color="#155277"/>
  </linearGradient>
  <linearGradient id="inlet" x2="0" y2="1">
    <stop stop-color="#0B5A6E"/><stop offset="1" stop-color="#061C37"/>
  </linearGradient>
  <linearGradient id="beam">
    <stop stop-color="#FFE88D" stop-opacity="0"/><stop offset="1" stop-color="#FFE88D" stop-opacity=".68"/>
  </linearGradient>
  <linearGradient id="glass">
    <stop stop-color="#FFFFFF" stop-opacity="0"/><stop offset=".42" stop-color="white" stop-opacity=".8"/>
    <stop offset=".47" stop-color="#FFE396"/><stop offset=".53" stop-color="white"/>
    <stop offset=".65" stop-color="#FFFBE8" stop-opacity=".5"/><stop offset="1" stop-color="white" stop-opacity="0"/>
  </linearGradient>
</defs>` + motion(dusk)
}

function afternoon() {
  raw('<rect width="480" height="130" fill="url(#noon)"/>')
  group('sun',()=>{
    raw('<ellipse cx="260" cy="55" rx="117" ry="102" fill="url(#haze)"/>')
    layer()
    ellipse(260,55,28,28,'#FFD067')
    layer()
    ellipse(260,55,25,25,'#FFEE92')
    layer()
    ellipse(260,55,23,23,'#FFFFD6')
  })
}

// A curved vertical gradient painted in narrow columns to give the aurora folds.
function aurora() {
  for(let i=0;i<2;i++){
    let strips=''
    for(let x=-55;x<540;x+=3){
      const y=Math.round(41+18*Math.sin(x/39+i*3.2)+8*Math.sin(x/21+i*1.5)+3*Math.cos(x/9))
      const h=51+random(23)
      const alpha=(0.26+(Math.cos(x/18)+1)*0.22+random(24)/100).toFixed(2)
      strips+='<rect x="'+x+'" y="'+(y-h)+'" width="3" height="'+h+'" opacity="'+alpha+'"/>'
    }
    raw('<g class="ribbon'+i+'" fill="url(#curtain)">'+strips+'</g>')
  }
}

function planet() {
  raw('<ellipse cx="264" cy="46" rx="73" ry="67" fill="url(#glow)"/>')
  const orbit=(front)=>{
    // Draw the far half first so that the planet occludes it.
    const arc=front?0:1
    raw(`<path d="M-47 0 A47 8 0 0 ${arc} 47 0" fill="none" transform="translate(264 46) rotate(-23)" stroke="#56DACA" stroke-width="6" opacity=".68"/>
    <path d="M-47 0 A47 8 0 0 ${arc} 47 0" fill="none" transform="translate(264 46) rotate(-23)" stroke="#DEFFF0" stroke-width="2"/>
    <path d="M-52 0 A52 12 0 0 ${arc} 52 0" fill="none" transform="translate(264 46) rotate(-23)" stroke="#8EFFD9" opacity=".88"/>`)
  }
  orbit(false)
  raw('<circle cx="264" cy="46" r="26" fill="url(#ice)" stroke="#ABFFE2"/>')
  raw(`<clipPath id="globe"><circle cx="264" cy="46" r="25"/></clipPath>
    <g clip-path="url(#globe)">
      <g transform="rotate(-23 264 46)">
        <path d="M234 29H292M240 34H273M253 39H293M230 59H299M230 63H272" stroke="#FAFFD2" opacity=".45" stroke-width="2"/>
        <path d="M244 35H289M234 43H299M253 53H291M238 56H282M232 67H289" stroke="#078DA6" opacity=".32"/>
      </g>
    </g>`)
  orbit(true)
  layer()
  glint(299,37,3)
  glint(226,64,2,'#FFFEE3')
  box(245,17,2,2,'#AFFFE2')
}

function shootingStar(x,y,name,length) {
  layer(name)
  for(let i=0;i<length;i++){
    const c=i<3?'#FFFFFF':i<9?'#98FFDC':i<19?'#38DABF':i<30?'#268C9B':'#236584'
    if(i<29 || i%4!==0) box(x+2*i, y-Math.floor(i*0.72), 2, i<7?2:1, c)
  }
  glint(x,y,2)
}

function midnight() {
  raw('<rect width="480" height="130" fill="url(#midnight)"/>')
  aurora()
  layer('stars')
  for (let i=0;i<156;i++) {
    const x=random(480), y=random(86)
    box(x,y,1,1,['#B5FFE5','#FFDFC0','#42B9D6','#53CDCD'][i%4])
  }
  layer('blink')
  for(const [x,y,r] of [[12,17,2],[42,32,2],[106,18,1],[186,18,3],[216,32,1],[396,21,2],[431,44,3],[312,10,1],[150,92,1]]) glint(x,y,r)
  raw('<g transform="translate(12 0)">')
  group('planet',planet)
  raw('</g>')
  shootingStar(0,0,'meteor-one',44)
  raw('<g transform="translate(70 -15)">')
  shootingStar(0,0,'meteor-two',28)
  raw('</g>')
  shootingStar(0,0,'meteor-three',32)
}

function cloud(x,y,peaks) {
  for(const [drop,c] of [[0,'#FFFBD7'],[3,'#FFDC86'],[8,'#FFA852'],[13,'#F37E46']]) {
    layer()
    for(const [dx,r,h] of peaks) {
      for(let j=0;j<h-drop;j+=2) {
        const half=Math.round(r*Math.sqrt(1-((j+drop)/h)**2))
        box(x+dx-half+Math.floor(drop/2),y-j,half*2+1,2,c)
      }
    }
  }
  layer()
  for(const [dx,r] of peaks) {
    box(x+dx-r+random(r),y+3+random(4),random(r)+3,1,'#FFEDAB')
  }
}

function cloudBanks() {
  group('clouds-west',()=>{
    cloud(0,49,[[-6,42,31],[23,22,20],[50,11,10],[68,13,5]])
    cloud(186,91,[[0,18,7],[36,24,12],[61,22,6],[92,27,9],[120,28,25],[144,18,14]])
    layer()
    for (const [x,y,w] of [[6,26,9],[34,15,15],[43,17,18],[208,64,45],[236,61,28],[258,62,12],[255,54,22],[264,52,29],[289,56,21],[8,58,20]]) box(x,y,w,1,'#FFF4C7')
  })
  group('clouds-east',()=>{
    cloud(432,59,[[0,20,8],[17,22,19],[51,29,34],[76,34,47]])
    cloud(-8,88,[[2,42,26],[45,31,17],[89,41,9],[130,32,7]])
    layer()
    for(const [x,y,w] of [[419,24,21],[396,28,35],[353,18,29],[206,13,28],[217,11,22],[129,19,33],[142,17,14],[88,23,15]]) box(x,y,w,1,'#FFEDB2')
  })
}

function gulls(){
  for (const [x,y] of [[123,25],[140,21],[151,14],[160,24],[170,18]]) {
    layer('bird')
    box(x,y,2,1,'#15506A')
    box(x-2,y-1,2,1,'#15506A')
    box(x+2,y-1,2,1,'#15506A')
    box(x-4,y-2,2,1,'#15506A')
    box(x+4,y-2,2,1,'#15506A')
  }
}


function ridges(dark) {
  const colors = dark?['#207480','#105269','#093752']:['#C17D56','#905959','#503F50']
  for (let i=0;i<3;i++) {
    layer()
    for(let x=0;x<W;x+=2) {
      const y=Math.round(87+i*7+Math.sin(x/24+i*3)*6+Math.sin(x/7)*1.8
                 +Math.cos(x/42)*3 +random(3))
      box(x,y,2,129-y,colors[i])
    }
  }
}

function city(dark) {
  const colors = dark?['#0F475E','#0C324A','#09243D']:['#965751','#664652','#26384A']
  const sunny = dark?['#238689','#1D6C78','#10556B']:['#FFC060','#EF7947','#A5604D']
  for(let row=0;row<3;row++){
    layer()
    for(let x=-6;x<W;){
      const w=5+random(7)+row*3
      const y=93+row*9+random(14)-(random(9)===0?12:0)
      const c=colors[row]
      box(x,y,w,40,c)
      box(x+2,y-2,Math.floor(w/2),3,c)
      if(random(4)===0)box(x+2,y-7,1,8,c)
      box(x+w-2,y,2,36,sunny[row])
      if(random(4)===0) box(x,y-1,w,1,dark?'#7CFFCB':'#FFDD75')
      for(let cy=y+3;cy<131;cy+=4) {
        for(let cx=x+1;cx<x+w-3;cx+=3) {
          const lit = random(5)
          if(lit) box(cx,cy,2,2,dark?['','#F89839','#FFD67B','#277B8C','#52D7C9'][lit]:sunny[row])
        }
      }
      x+=w+random(3)
    }
  }
  // A lattice radio mast and two cantilevered maintenance decks.
  layer()
  const steel=dark?'#08283C':'#433249'
  box(226,72,1,40,steel)
  for(let j=0;j<5;j++){
    const w=j+1,y=84+j*5
    line(226-w,y,227+w,y+5,steel)
    line(226+w,y,225-w,y+5,steel)
    box(226-w,y,2*w+1,1,steel)
  }
  line(225,84,218,112,steel)
  line(227,84,234,112,steel)
  box(222,82,9,3,steel)
  box(220,96,13,3,steel)
  layer()
  box(223,82,7,1,'#FFE89D')
  box(221,96,11,1,'#FFA54B')
  layer('beacon')
  box(225,71,3,2,'#FF6528')
}

function sea(dark) {
  layer()
  box(0,135,W,37,dark?'url(#inlet)':'url(#water)')
  const lights=dark?['#0C465E','#1A6B78','#138590','#2DB7B0','#92FBD6']:['#16516A','#1C767E','#35A69A','#EB9250','#FFD46C']
  for(let i=0;i<170;i++){
    const x=random(264),y=136+random(36)
    box(x,y,2+random(14),1,lights[random(3)])
  }
  for(let i=0;i<16;i++){
    const x=4+random(264), color=random(3)===0?'#FFB74F':lights[3+random(2)]
    for(let j=0;j<7;j++) {
      box(x+random(7),137+3*j+random(3),random(6)+1,1,color)
    }
  }
  layer('ripples')
  for(let i=0;i<60;i++) {
    box(random(258),136+random(35),1+random(6),1,lights[random(5)])
  }
}

// Give both banks the same buildings. Only their illumination changes at dusk.
function waterfront(dark) {
  seed=1860
  ridges(dark)
  city(dark)
  sea(dark)
}

function viaduct() {
  layer('viaduct')
  for(let x=-16;x<480;x+=64){
    box(x,133,10,35,'ink')
    box(x-5,136,20,7,'ink')
    box(x-10,135,30,5,'ink')
    box(x+9,141,2,23,'ledge')
    box(x+3,145,2,17,'roof')
    line(x+10,152,x+24,137,'ink',2)
    line(x-1,152,x-15,137,'ink',2)
    box(x-3,163,16,3,'ink')
    box(x-5,166,20,1,'ink')
    box(x-7,168,23,1,'roof')
  }
  box(0,132,W,6,'ink')
  box(0,134,W,2,'ledge')
  box(0,131,W,1,'#9CD8BA')
  for(let x=2;x<W;x+=8) box(x,134,2,2,'#0E394D')
}

function train() {
  // Inter-car gaps, bogies, roofs and doors are painted on the same moving layer.
  const body='#FFF2C2', stripe='#F57822', glass='#0E394D'
  layer()
  box(9,126,301,4,'ink')
  for(let n=0;n<5;n++) {
    const x=3+n*62
    box(x,116,60,13,body)
    box(x+2,115,56,1,body)
    box(x,126,60,2,stripe)
    box(x,128,60,1,'#C79451')
    box(x+5,114,9,1,'ledge')
    box(x+34,114,18,1,'ink')
    box(x+2,129,8,2,'ink')
    box(x+47,129,8,2,'ink')
    if(n===1||n===3) {
      line(x+32,114,x+28,110,'ink')
      line(x+28,110,x+35,107,'ink')
      box(x+31,107,9,1,'ink')
    }
  }
  layer()
  for(let n=0;n<5;n++) {
    const x=3+n*62
    for (let dx=3;dx<54;dx+=7) {
      const door=dx===10||dx===45
      if(door) box(x+dx-1,117,7,12,'#70B7B1')
      box(x+dx,118,5,6,glass)
      box(x+dx+1,119,4,4,'#FFCA5A')
    }
  }
  layer('passengers')
  for(let n=0;n<5;n++) {
    for(let dx=4;dx<54;dx+=7) {
      if (random(3)) box(4+n*62+dx,121,2,2,'#975143')
    }
  }
  layer()
  sprite(311,115,`
bbbbbbbb...............
bbbbbbbbbbb............
bbbbbbbbbbbbb..........
bbggggggggggggg........
bbggguuuuuuuugggg......
bbggggggggggggggggg....
bbgggggggggggggggggg...
bbbbbbbbbbbbbbbbbbbbb..
bbbbbbbbbbbbbbbbbbbbbb.
bbbbbbbbbbbbbbbyyyyyyyb
bbboooooooooooooooooooo
ooooooooooooooooooooooo
oooooooooooooooooooooo.
dddddddddddddddddddd...
..ggggggggggggggg......
..gggggg...............
`,{b:body,g:glass,o:stripe,d:'#AD7441',u:'#66DEDC',y:'#FFFFF2'})
  raw('<path d="M334 124L374 117V131H334Z" fill="url(#beam)" transform="translate(707 0) scale(-1 1)" opacity=".77"/>')
  layer()
  box(331,124,4,1,'#FFFFFF')
  box(3,123,3,2,'#FF472C')
}

function platform() {
  layer('platform')
  box(254,145,226,27,'ink')
  box(257,143,223,2,'edge')
  box(257,145,223,4,'ledge')
  box(260,152,220,20,'roof')
  box(258,151,222,1,'#164056')
  for(let x=274;x<W;x+=36) {
    box(x,143,2,6,'ink')
    box(x+1,143,1,2,'#D37B29')
    box(x+6,145,16,1,'#378293')
    box(x+12,153,2,19,'ink')
    box(x+15,153,1,15,'#215770')
    box(x+18,156,8,2,'#0C374C')
    box(x-2,161,10,2,'#071D31')
  }
  layer()
  box(275,143,178,3,'ink')
  box(327,146,84,1,'ink')
  // A small hardware status light and ventilation slots in the ledge.
  for(let i=0;i<12;i++) box(334+i*4,157,2,8,'ink')
  for(let n=0;n<3;n++)box(291+n*7,159,4,3,n===2?'#FDA630':'#21D5BB')
  layer('beacon')
  box(291,159,4,3,'ink')
  layer('pole')
  for (const [x,top] of [[10,77],[469,45]]) {
    box(x-1,top,3,H-top,'ink')
    box(x-7,top+7,15,2,'ink')
    box(x-7,top+16,15,2,'ink')
    for(let i=-6;i<=6;i+=4) {
      box(x+i,top+4,2,3,'ink')
      box(x+i,top+13,2,3,'ink')
    }
    box(x-4,top+24,8,10,'ink')
    box(x+1,top+24,2,9,'ledge')
  }
  for(const [x,y,d,span,sag] of [[10,82,1,130,33],[10,91,1,107,29],[10,82,-1,16,7],[469,51,-1,89,38],[469,61,-1,99,40],[469,51,1,18,8]]) {
    for(let i=0;i<=span;i++) {
      box(x+d*i,y+Math.round(sag*(1.84*i/span-.84*(i/span)**2)),1,1,'ink')
    }
  }
}

// Custom lowercase lettering, with a two-pixel keyline and a stepped extrusion.
const type = {
  x: ['........','........','........','##....##','###..###','.######.','..####..','.######.','###..###','##....##'],
  q: ['........','........','........','..######','.#######','##....##','##....##','##....##','.#######','..######','......##','......##','......##'],
  y: ['........','........','........','##....##','##....##','##....##','##....##','###..###','.#######','..######','......##','.######.','.#####..'],
  h: ['##......','##......','##......','######..','#######.','###..###','##....##','##....##','##....##','##....##']
}
function lettering() {
  let mask = ""
  const rows = type.y.map((_,y)=>[...'xqyhy'].map(c=>type[c][y] || '........').join('.'))
  for (const [dx,dy,offset,c] of [[1,4,2,'outline'],[0,0,2,'outline'],[1,3,0,'bevel'],[0,1,0,'type'],[0,0,0,'light']]) {
    layer('lettering')
    rows.forEach((row,j)=>{
      for (const r of row.matchAll(/#+/g)) {
        const x=34+4*r.index+2*Math.floor(r.index/9)+dx, y=31+4*j+dy
        if (c==='light') mask+='M'+x+' '+y+'h'+(r[0].length*4)+'v4h-'+(r[0].length*4)+'Z'
        box(x-offset,y-offset,4*r[0].length+2*offset,4+2*offset, c==='light' && j>=9?'type':c)
      }
    })
  }
  raw('<clipPath id="brand"><path d="'+mask+'"/></clipPath>')
  raw('<g clip-path="url(#brand)"><g class="shine"><path d="M0 23H36L11 93H-25Z" fill="url(#glass)"/><path d="M36 23H39L14 93H11Z" fill="#FFF"/></g></g>')
  layer('spark')
  glint(147,32,3,'#FFFFFF')
  glint(71,73,2,'#FFEF9C')
}

function terminal() {
  const shell = '#FFECC9', bright='#FFFFFF', medium='#E9B667', side='#8A8F80', back='#4A5C57'
  layer('computer')
  box(280,70,54,54,'ink')
  box(277,73,60,48,'ink')
  box(280,72,52,49,back)
  box(279,74,55,45,side)
  box(281,75,43,46,medium)
  box(279,75,43,43,shell)
  box(281,72,39,5,shell)
  box(281,72,35,2,bright)
  box(279,75,2,38,bright)
  for(let i=0;i<3;i++) box(326+i*3,82,1,13,back)
  layer('screen')
  box(283,80,35,29,side)
  box(285,78,31,33,side)
  box(285,80,31,29,'ink')
  box(284,82,33,25,'ink')
  box(286,82,29,25,'#073641')
  box(287,83,27,23,'#035953')
  for(let y=85; y<106; y+=3) box(287,y,27,1,'#06464C')
  box(288,83,10,1,'#47BE99')
  box(287,84,1,5,'#47BE99')
  box(285,114,4,2,'#0EA68B')
  box(304,114,11,2,back)
  layer('prompt')
  sprite(291,89,`
##....
.##...
..##..
...##.
....##
...##.
..##..
.##...
##....
`,{'#':'#97FFCC'})
  layer('cursor')
  box(301,96,8,2,'#91FADB')
  raw('<g class="signal"><circle cx="300" cy="94" r="19" fill="url(#haze)" opacity=".34"/></g>')
  layer('signal')
  sprite(292,87,`
..##..##.
.########
.########
..######.
...####..
....##...
`,{'#':'#FFB038'},2)
  layer('keys')
  box(273,125,53,6,'ink')
  box(276,123,48,2,'ink')
  box(275,126,49,3,side)
  box(277,125,45,2,shell)
  for(let x=281;x<320;x+=4) box(x,125,1,2,side)
  box(320,125,2,2,'#FA942F')
  // A coiled cable slipping over the edge of the parapet.
  layer('cable')
  for (const [x,y,a,b] of [[277,112,270,112],[270,112,266,116],[266,116,266,141],[266,141,271,146],[271,146,285,146],[285,146,292,139],[292,139,292,130]]) line(x,y,a,b,'ink',2)
}

const fur = {
  '#':'ink', K:'#392F30', k:'#754339', s:'#B33E20', o:'#D9611F', O:'#FA942F',
  Y:'#FFD15A', y:'#FFEE9B', w:'#FFF8DE', W:'#FFFFFF', a:'#FFC795', b:'#EC8353',
  p:'#FF7D5B', P:'#FF9D68', t:'#05637B', T:'#0DD7B5', A:'#91FADB', h:'#FF521D'
}
function fox() {
  layer('tail')
  sprite(386,64,`
...............................##....
.............................##w#....
..........................###www##...
........................##wwwwwwa#...
......................##wwwwwwwwa#...
....................##wwwwwwwwwww##..
...................#wwwwwwwwwwwwwa#..
..................#wwwwwwwwwwwwwwa#..
.................#wwwwwwwwwwwwwwwa#..
................#wwwwwwwwwwwwwwwaa#..
...............#awwwwwwwwwwwwwwwaa#..
..............#OawwwwwwwwwYYwwwaaa#..
.............#YOaawwwwwwYYOYYwwaa##..
.............#YYOaawwYYOOOOOYwwaa#...
............#YYYOOawYOOOOOOOOYaao#...
............#YYOOOOYOOOOOOOOOOYo##...
...........#YYYOOOOOOOOOOOOOOOoo#....
.........##YYYOOOOOOOOOOOOOOOooo#....
....#####YYYOOOOOOOOOOOOOOOOooo#.....
..##YYYOOOOOOOOOOOOOOOOOOOOooo##.....
.#OOOOOOOOOOOOOOOOOOOOOOOOooo##......
#OOOOOOOOOOOOOOOOOOOOOOOOoooo#.......
#OOOOOOOOOOOOOOOOOOOOOOooooo#........
#OOOOOOOOOOOOOOOOOOOOOooooo#.........
#OOOOOOOOOOOOOOOOOOOoooooo#..........
#OOOOOOOOOOOOOOOOOoooooo##...........
#OOOOOOOOOOOOOOOoooooo##.............
#OOOOOOOOOOOOoooooooss#..............
#oOOOOOOOOooooooooss##...............
#oooooooooooooosss##.................
#ssoooooooossss###...................
.##sssssssss###......................
...#########.........................
`,fur,2)
  layer('coat')
  sprite(342,96,`
........#################..........
......##YOOOOOOOOOOOOOOOO##........
....##YOOOOOOOOOOOOOOOOOOOO##......
...#YOOOOOOOOOOOOOOOOOOOOOOOO#.....
..#YOOOOOOOOOOOOOOOOOOOOOOOOOo#....
.#YYYOOOOOOOOOOOOOOOOOOOOOOOOoo#...
.#YYOOOOOOOOOOOOOOOOOOOOOOOOOoo#...
#YYOOOOOOOOOOOOOOOOOOOOOOOOOoooo#..
#YOOOOOOOOOOOOOOOOOOOOOooooooooo#..
#OOOOOOOOOOOOOOOOOOOOooooooossoo#..
#OOOOOOOOOOOOOOOOOooooooooosooooo#.
#OOOOOOOOOOOOOOOOOOOOOOOOossooOoo#.
#OOOOOOOoOOOOOOOooooooooossooooos#.
#OOOOOOOooOOOOoooooooooossoooooss#.
#oooooooosoooooooooosss#ooooosss#..
#sssssssssssssssssssss#ssssssss#...
.##############################....
`,fur,2)
  layer('scarf')
  sprite(341,109,`
.##############################...
#AAAAAAAAATTTTTTTTTTTTTTTTAAAAA#..
#TTTTTTTTTTTTTTTTTTTTTAAAAAAAA##..
.#ttTTTTTTTTTTTTTTTTTTTTTTTTT#T##.
..##ttttttttttttttttttttttt##TTT#.
....########################ttTT#.
..........................#ttTTT#.
.........................#ttTTTT#.
........................#ttTTTTT#.
.......................#ttTTTAA#..
.......................#tTTAAAT#..
.......................#tAAATTT#..
.......................#tATTTT#...
........................######....
`,fur,2)
  raw('<g class="head">')
  layer('fox')
  sprite(328,45,`
....###...........................###....
....#K##.........................##K#....
...#KKKK##.....................##KKKK#...
...#KKkkKK##.................##KKkkKK#...
...#KkYYOkKK#...............#KKkOOYkK#...
...#kYYOOOOkK#......#..#...#KkOOOOOYk#...
...#YOOssOOOkK######Y##Y###KkOOOssOOO#...
...#YOsaaoOOOOOYYYYYYYYYYOOOOOOoaaosO#...
...#YOsaapoOOOOOOOOOOOOOOOOOOOopaassO#...
...#YOsaappoOOOOOOOOOOOOOOOOOoppaassO#...
...#YOsapppOOOOOOOOOOOOOOOOOOOpppassO#...
...#YOspPpOOOOOOOOOOOOOOOOOOOOOpPpssO#...
...#YOopsOOOOOOOOOOOOOOOOOOOOOOOpssoO#...
...#YOOoOOOOOOOOOOOOOOOOOOOOOOOOOoooO#...
...#YOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOo#...
..#YYOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOoo#..
..#YOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOoo#..
..#YOOOOOOOYYYOOOOOOOOOOOOOYYYOOOOOOoo#..
.#YYOOOOOOwwYOOOOOOOOOOOOOOOYwwOOOOOooo#.
.#YOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOooo#.
.#YOOOOOOOO###OOOOOOOOOOOOO###OOOOOOooo#.
.#YOOOOOOO#W###OOOOOOOOOOO#W###OOOOOooo#.
#OYOOOOOOO#W###OOOOOOOOOOO#W###OOOOOOooo#
.#OOOOOOOO#####OOOOOOOOOOO#####OOOOOooo#.
..#OOOOOOO#####OOOOOOOOOOO#####OOOOooo#..
.#wOOOOOOO#####OOOOOwOOOOO#####OOOOOoow#.
#wwwOOOOOOO###OOOOwwwwwOOOO###OOOOOOwwwW#
.#wwwwwppppOOOOOwww###wwwOOOOOppppwwwaw#.
..#wwwwppppOOOwwwwww#wwwwwwOOOppppwwaa#..
...#awwwwwwwwwwwwwwwwwwwwwwwwwwwwwwaa#...
....##awwwwwwwwww##www##wwwwwwwwwaa##....
......##aawwwwwwwww###wwwwwwwwwaa##......
........##aaaawwwwwwwwwwwwwaaaa##........
..........####aaaaaaaaaaaaa####..........
..............#############..............
`,fur,2)
  layer('eyelids')
  for(const x of [348,380]) {
    box(x,85,10,14,'#FA942F')
    box(x+1,90,8,2,'ink')
    box(x,92,2,2,'ink')
    box(x+8,92,2,2,'ink')
  }
  raw('</g>')
  layer('paws')
  for(const x of [338,371]) sprite(x,115,`
....#####....
..##wwwww##..
.#wwwwwwwww#.
.#wwwwwwwww#.
#wwwwwwwwwwa#
#wwwawwwawwa#
#awwaawwaaaa#
.###########.
`,fur,2)
  layer('love')
  sprite(357,19,`
...##########...
..#wwwwwwwwww#..
.#wwwwwwwwwwww#.
#wwwwhhwwhhwwww#
#wwwhpphhhhhwww#
#wwwhphhhhhhwww#
#wwwwhhhhhhwwww#
#wwwwwhhhhwwwww#
.#wwwwwhhwwwww#.
..#wwwwwwwwww#..
...####ww####...
.....#ww#.......
.....###........
`,fur,2)
}


// One continuous 16-second cycle. The dark image starts eight seconds later.
// Use a negative phase so both themes have a finished first frame.
function motion(dark) {
  return `
  <style>
    svg { --phase:${dark?'-8s':'0s'} }
    .sun,.planet,.night,.day,.dusk,.squadron,.signal,.prompt,.love,.shine,.meteor-one,.meteor-two,.meteor-three {
      animation: nightfall 16s linear var(--phase) infinite both
    }
    .night {opacity:${dark?1:0}}
    .day {opacity:${dark?0:1}; animation-name: daylight}
    .sun {animation-name:set;animation-timing-function:ease-in-out}
    .planet {animation-name:rise; animation-timing-function:ease-in-out}
    .dusk {opacity:0;animation-name:golden}
    .clouds-west {animation: west 16s ease-in-out var(--phase) infinite}
    .clouds-east {animation: east 16s ease-in-out var(--phase) infinite}
    .ribbon0 {animation: wave 8s ease-in-out infinite}
    .ribbon1 {animation: wave 8s ease-in-out -4s infinite reverse;opacity:.6}
    .squadron {animation-name:flight}
    .bird {transform-box:fill-box;transform-origin:center;animation: wings 1.6s steps(3) infinite}
    .bird:nth-child(2n) {animation-delay:-.5s}
    .bird:nth-child(3n) {animation-delay:-.2s}
    .meteor-one,.meteor-two,.meteor-three {opacity:0}
    .meteor-one {animation-name:streak}
    .meteor-two {animation-name:streak;animation-delay:calc(var(--phase) - 15.52s);transform-origin:0 0}
    .meteor-three {animation-name:streakB}
    .blink,.beacon {animation:pulse 2s steps(4) infinite}
    .ripples {animation: tide 2s steps(5) infinite}
    .express {animation: train 8s linear -2.15s infinite;}
    .shine {animation-name:sweep}
    .lettering path[fill="#FFD275"] {animation: neon 16s linear var(--phase) infinite}
    .lettering path[fill="#DF762B"] {animation: shade 16s linear var(--phase) infinite}
    .spark {animation:flash 8s linear infinite;opacity:0}
    .eyelids {opacity:0;animation: eyes 8s steps(1) infinite}
    .head {animation: breathe 4s steps(2) infinite}
    .love {animation-name:pop;transform-origin:373px 40px}
    .tail {transform-origin:403px 120px;animation:wag 4s steps(7) infinite}
    .cursor {animation:cursor .8s steps(1) infinite}
    .signal {opacity:0;animation-name:received}
    .prompt {animation-name:waiting}

    @keyframes neon {0%,18%,90%,100%{fill:#FFD275} 30%,77%{fill:#89FFDB}}
    @keyframes shade {0%,18%,90%,100%{fill:#DF762B} 30%,77%{fill:#04B29E}}
    @keyframes nightfall {0%,18%,90%,100%{opacity:0} 28%,79%{opacity:1}}
    @keyframes daylight {0%,18%,90%,100%{opacity:1} 27%,79%{opacity:0}}
    @keyframes golden {0%,13%,31%,74%,94%,100%{opacity:0} 22%,84%{opacity:.91}}
    @keyframes set {0%,100%{transform:translate(0,0)} 12%{transform:translate(1px,6px)} 30%,75%{transform:translate(4px,76px)} 89%{transform:translate(-3px,14px)}}
    @keyframes rise {0%,19%,93%,100%{transform:translate(12px,91px)} 37%{transform:translate(5px,5px)} 54%{transform:translate(0,0)} 71%{transform:translate(-4px,4px)}}
    @keyframes west {0%,100%{transform:translate(0,0)} 50%{transform:translate(40px,-5px)}}
    @keyframes east {0%,100%{transform:translate(0,0)} 50%{transform:translate(-36px,3px)}}
    @keyframes wave {0%,100%{transform:translate(-35px,0);opacity:.6} 50%{transform:translate(36px,-6px);opacity:1}}
    @keyframes flight {0%{transform:translate(0,0)} 40%{transform:translate(205px,14px)} 60%{transform:translate(-210px,19px)} 100%{transform:translate(0,0)}}
    @keyframes wings {0%,100%{transform:scaleY(1)} 50%{transform:scaleY(-.5)}}
    @keyframes streak {0%,34%{transform:translate(251px,-8px);opacity:0} 35%{opacity:1} 39%{opacity:1} 42%,100%{transform:translate(34px,70px);opacity:0}}
    @keyframes streakB {0%,52%{transform:translate(502px,-11px);opacity:0} 54%,58%{opacity:1} 62%,100%{transform:translate(300px,62px);opacity:0}}
    @keyframes pulse {50%{opacity:.18}}
    @keyframes tide {0%,100%{transform:translateX(-2px);opacity:.9}50%{transform:translateX(4px);opacity:.2}}
    @keyframes train {from{transform:translateX(-342px)} to{transform:translateX(490px)}}
    @keyframes sweep {0%,2%,50%,52%{transform:translateX(-20px);opacity:0} 3%,9%,53%,59%{opacity:1}10%,49%,60%,100%{transform:translateX(261px);opacity:0} }
    @keyframes flash {0%,10%,16%,100%{opacity:0}12%,14%{opacity:1}}
    @keyframes eyes {0%,21%,70%,74%,100%{opacity:0} 19%,68%,72%{opacity:1}}
    @keyframes breathe {0%,100%{transform:translateY(1px)} 50%{transform:translateY(-1px)}}
    @keyframes pop {0%,5%,49%,53%,57%,100%{opacity:1;transform:translateY(0)} 8%,46%,60%,96%{opacity:0;transform:translateY(3px) scale(.2)} 11%,44%,63%,94%{opacity:0} 48%,98%{opacity:1;transform:translateY(-4px) scale(1.08)}}
    @keyframes wag {0%,100%{transform:rotate(0)} 25%{transform:rotate(-6deg)} 53%{transform:rotate(2deg)} 75%{transform:rotate(-3deg)}}
    @keyframes cursor {55%{opacity:.15}}
    @keyframes waiting {0%,4%,40%,55%,91%,100%{opacity:1} 42%,53%,93%,99%{opacity:0}}
    @keyframes received {0%,4%,40%,55%,91%,100%{opacity:0} 42%,53%,93%,99%{opacity:1}}
    @media (prefers-reduced-motion:reduce) {
      .spark,.meteor-one,.meteor-two,.meteor-three,.shine {display:none}
      .bird,.blink,.beacon,.ripples,.tail,.head {animation:none}
    }
  </style>`
}

for (const dark of [false,true]) {
  seed=407
  layers=[]
  palette=station
  afternoon()
  group('night',midnight)
  raw('<rect class="dusk" width="480" height="128" fill="url(#afterglow)"/>')
  group('day',()=>{
    cloudBanks()
    group('squadron',gulls)
  })
  waterfront(false)
  group('night',()=>waterfront(true))
  // Broken reflections follow the same train, behind the bridge piers.
  raw('<clipPath id="reflected"><path d="M0 140H480V143H0ZM0 145H480V147H0ZM0 150H480V151H0ZM0 154H480V155H0ZM0 157H480V158H0Z"/></clipPath>')
  raw('<g clip-path="url(#reflected)" opacity=".4">')
  layer('express')
  for(let x=6;x<316;x+=7){
    box(x,140,5,12,'#FFB134')
    box(x+3,151,4,7,'#FFDA66')
  }
  raw('</g>')
  viaduct()
  group('express',train)
  platform()
  lettering()
  raw('<g transform="translate(0 13)">')
  terminal()
  fox()
  raw('</g>')
  save(dark?'rooftop-night':'rooftop-day','xqyhy · 海湾列车、极光和守着终端的小狐狸', W,H,sky(dark))
}


// Project sprites share a 32 pixel canvas and a common outline.
const spriteColors = {
  '#':'#071D2D', k:'#143647', v:'#176071', l:'#21A797', L:'#82F7C7', P:'#FFCF61', p:'#FF952F',
  r:'#AA3B21', R:'#FD5229', o:'#D05D26', O:'#FFAB37', Y:'#FFE992', w:'#FFF5D4', W:'#FFFFFF',
  G:'#244456', g:'#407987', a:'#8ED6C9', A:'#E4F9DA', b:'#11628B', B:'#26A1B2', u:'#4DE6E7',
  t:'#00888B', T:'#10D0AC', m:'#5AFFC6', M:'#E3FFEB', n:'#0E3349', f:'#FFBF56'
}
function icon(name, rows, w=32,h=32){
  layers=[]
  layer()
  sprite(0,0,rows,spriteColors)
  save(name,'',w,h)
}

icon('shaft',`
................................
.................##.............
................#WL#............
...............#WWPL#...........
.........##...#WLLPp#...........
........#Wl#..#WLLPpv#.....L....
........#WLl#.#LLLppv#....LLL...
...L...#WWLlv##LLLppv#.....L....
..LLL..#LLLlv#WLLLppv#..##......
...L....#LLlv#WLLLppv###WL#.....
........#LLlv#WLLpppv#WWLl#.....
......##.##lv#LLLpppv#WLLlv#....
....##WL##Llv#LLLppv#WLLlv#.....
...#WLLLlv#lv#LLpppv#LLllv#.....
...#WLLLlv#pl#Lpppv#Lllvv#......
..###lllvv#ppplppvvllvvv###.....
.#llv#vvvllppppvvvllvv##lll#....
.#lkvv##vppvvv##vvv##vkkvvk#....
#vlkkvkk##vv##vv###llv#kkkvl#...
#kk#kkkvll##kklvv#kllv#vvkkv#...
.##k#kkkvlv##kvvk#kkk#vvk###....
..#vkv##kkk#v#kkkk#kk#kk#v#.....
..#kkv#v#kk#v#kkv#v##vkk#k#.....
...#kk#kk##kkk##v#k##vkk##......
....#k#kkv#kkkv#k#kk#kk#........
.....#.#kv#kvkk##kkk#k#.........
.......#kk##kkk#k#k###..........
........##..#kk###k#............
.............##...#.............
................................
................................
................................
`)

icon('logs',`
................................
................................
......################..........
.....#WAAAAAAAAAAAAAAa#.........
....#WAaaaaaaaaaaaaaaag#........
...#Waaaaaaaaaaaaaaaaaag#.......
...######################.......
...#AaaaaaaagggggggggggG#.......
...#anTTnnnnnnnnnnnnnGnG#.......
...#anmmnnnnnnnnnnnnnGnG#.......
...#annnnnnnnnnnnnnnnGnG#.......
...#gggggggggggggggggggG#.......
...######################.......
...#Aaaaaaaaaa#######ggG#.......
...#anOYnnnnn#MmmmmmT#nG#.......
...#anOOnnnn#MmtttttTT#G#.......
...#annnnnn#MmtnnnnntTT##.......
...#ggggggg#MtnnnmnnntT##.......
...#########MtnnmMnnmtt##.......
...#Aaaaaaa#MtmMmMmmMtt##.......
...#anmmnnn#MtnnnMmnnTt##.......
...#anTTnnnn#TtnnmnntT##k#......
...#annnnnnnn#TtttttT##kgk#.....
...#gggggggggg#######.##kYO#....
...####################.#YYOo#...
....#GG#...........#GG#..#OOoo#..
....####...........####...#Oor#..
...........................#r#..
............................#...
................................
................................
................................
`)

icon('chat',`
................................
................................
................................
.....###############............
...##WAAAAAAAAAAAAAA##..........
..#WAuuuuuuuuuuuuuuuua#.........
..#Auuuuuuuuuuuuuuuuuu#.........
..#uuuuuuuuuuuuuuuuuuB#.........
..#uuu##uuu##uuu##uuuB#.........
..#uuu##uuu##uuu##uuuB#.........
..#BuuuuuuuuuuuuuuuuuB#.........
..#BuuuuuuuuuuuuuuuuuB#.........
..#BBuuuuuuuuuuuuuuuBB#.........
...##BBBBBB###########.####.....
.....##BB##wYYYwwwwwwwwwwf##....
......#B##wYOOOOOOOOOOOOOOOf#...
......###wYOOOOOOOOOOOOOOOOO#...
......#.#YOOOOOOOOOOOOOOOOOo#...
........#OOOOOOwwOOOwwOOOOOo#...
........#OOOOOOwwOOOwwOOOOOo#...
........#OOOOOOwwOOOwwOOOOOo#...
........#OOOOOOwwOOOwwOOOOoo#...
........#oOOOOOwwOOOwwOOOOoo#...
.........#ooOOOOOOOOOOOOooo#....
..........##ooooooooooooo##.....
............#########ooo#.......
.....................#oo#.......
......................#o#.......
.......................##.......
................................
................................
................................
`)

icon('mail',`
....................
....................
....................
..################..
.#WWWWWWWWWWWWWWWa#.
.#Wffwwwwwwwwwwffa#.
.#Wwrffwwwwwwffraa#.
.#Wwwrrffwwffrrwga#.
.#Wwwwwrrffrrwwwga#.
.#Wwwwwwwrrwwwwwga#.
.#Wwwwwwgwwgwwwwga#.
.#Wwwwggwwwwggwwga#.
.#Wwggwwwwwwwwggga#.
.#agwwwwwwwwwwwwga#.
.#aaaaaaaaaaaaaaaa#.
..################..
....................
....................
....................
....................
`,20,20)

icon('gamepad',`
....................
....................
....................
....####....####....
...#WAAA####WAAA#...
..#WAAAAAAAAAAAAA#..
..#WAA#AAAAAAARAA#..
.#WAA###AAAAAuAOAa#.
.#AAAa#AAAAAAATAAa#.
.#AAAaaAaggaAaaaag#.
.#Aaaaaa####aaaaag#.
#Aaaaag#....#aaaagg#
#aaaag#......#aaggg#
#agg##........##ggg#
.###............###.
....................
....................
....................
....................
....................
`,20,20)

icon('stack',`
....................
........###.........
......##WWW##.......
....##WWAAALL##.....
..##WWAAAAAALLL##...
.#WWAAAAAALLLLLLL#..
..##AAAALLLLLLL##...
..#g##LLLLLLL##gg#..
.#wuub##LLL##bbbbu#.
..##uuu#####bbbu##..
..#p##uuubbBbb##p#..
.#wwPP##ubbB##PPPP#.
..##PPPP###PPPPP##..
....##PPPPPPPP##....
......##PPPP##......
........####........
....................
....................
....................
....................
`,20,20)

icon('snake',`
....................
....................
....................
........########....
.......#wwwwwwww#...
......#wPPPPPPPPP#..
......#wPPPPPP#PP#..
......#wPPPPPPPPP#..
......#wPp#######.r.
......#wPp#........r
..##..#wPp#.........
.#wu#.#wPp#.........
.#wu###wPp#.........
.#wuuuuPPp#.........
..#bbbbpp#..........
...######...........
....................
....................
....................
....................
`,20,20)
