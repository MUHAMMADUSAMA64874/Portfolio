// Editorial illustrations for three documented projects. Paths are drawn locally,
// without sending any project data or inputs to a model.
const ns = 'http://www.w3.org/2000/svg';
function layer(parent, tag, attrs) {
  const element = document.createElementNS(ns,tag);
  for (const [key,value] of Object.entries(attrs)) element.setAttribute(key,value);
  parent.append(element);
  return element;
}

function field(svg, mode) {
  const lines = layer(svg,'g',{'stroke-width':1.45});
  const positions = [];
  // A projected surface sampled in rows. The highlighted points lie on its ridges.
  for (let i=0; i<=52; i++) {
    const z = i/52;
    const curve = [];
    for (let j=0; j<=96; j++) {
      const u = j/96;
      const x = 820*u - 50 + 100*(.5-z);
      const v = (u-.5)*8;
      const y = 154 + z*195 - Math.sin(v+z*2.2)*50 -
        Math.cos(1.7*v-z*4)*32 - 125*Math.exp(-((u-.32-.27*z)**2)*65)*Math.cos(z*4.1);
      curve.push([x.toFixed(1),y.toFixed(1)]);
    }
    layer(lines,'polyline',{points:curve.join(' '),stroke:i%9===4?'#bbddff':'#719cff',
      opacity:(.3+.7*Math.sin(z*Math.PI)).toFixed(2)});
    if ([8,18,30,39,46].includes(i)) positions.push(curve[[28,46,58,71,81][positions.length]]);
  }
  if(mode===0){
    layer(svg,'polyline',{points:positions.join(' '),stroke:'#c6ff69','stroke-width':2.4,class:'signal'});
    for(const [cx,cy] of positions) {
      layer(svg,'circle',{cx,cy,r:14,stroke:'#c6ff69',opacity:.55});
      layer(svg,'circle',{cx,cy,r:6,class:'point',stroke:'#08183a','stroke-width':2});
    }
  }else lines.setAttribute('opacity','.25');
}
function papers(svg) {
  const pages=layer(svg,'g',{transform:'translate(350 271) rotate(-24) skewX(29) scale(1 .69)'});
  for (const y of [80,0,-80]) {
    const sheet=layer(pages,'g',{transform:'translate('+y+' '+y+')',stroke:'#adc6ff','stroke-width':2.5});
    layer(sheet,'rect',{x:-124,y:-146,width:248,height:292,rx:13,fill:y===-80?'#204dd8':'#0c2157'});
    for(let i=0;i<8;i++)layer(sheet,'path',{d:'M-90 '+(-103+i*25)+'h'+[92,0,162,180,147,131,174,83][i],'stroke-width':i?5:11});
    layer(sheet,'path',{d:'M-90 107h176',stroke:'#c6ff69','stroke-width':9,class:'signal'});
  }
}
function landmarks(svg) {
  const hand = [[354,395],[292,348],[254,305],[215,280],[187,237],
    [287,223],[273,155],[263,110],[254,67],[341,207],[338,135],[337,83],[340,40],
    [388,215],[400,151],[411,106],[422,70],[431,236],[458,191],[479,160],[501,136]];
  const edges = [[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0]];
  for(const path of edges)layer(svg,'polyline',{points:path.map(i=>hand[i]).join(' '),stroke:'#c5dcff','stroke-width':5,class:'signal'});
  for(const [cx,cy] of hand)layer(svg,'circle',{cx,cy,r:7,class:'point',stroke:'#11265a','stroke-width':3});
}
export function initPlate() {
  const plate=document.querySelector('.ai-plate');
  const panels=Array.from(document.querySelectorAll('.ai-list details'));
  const labels=['01   Vector search','02   Structured records','03   Hand landmarks'];
  function show(i) {
    const svg = document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 720 480');
    field(svg,i);
    if(i===1) papers(svg);
    if(i===2) landmarks(svg);
    plate.firstElementChild.replaceWith(svg);
    plate.querySelector('.plate-label').textContent=labels[i];
  }
  panels.forEach((panel,i)=>panel.addEventListener('toggle',()=>{if(panel.open)show(i)}));
  show(Math.max(0,panels.findIndex(panel=>panel.open)));
}
