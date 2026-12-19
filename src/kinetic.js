import {
  ExtrudeGeometry, Group, Mesh, OrthographicCamera, Scene,
  ShaderMaterial, Shape, Vector2, WebGLRenderer
} from 'three';

// Trace the same two outlines as the owner's MU stamp, in its 76 x 33 units.
function outlines() {
  const m = new Shape();
  m.moveTo(0,-32);
  for (const [x,y] of [[6,1],[14,1],[20,18],[32,1],[41,1],[35,32],[27,32],
    [30.4,14.9],[19,30],[17,30],[11.5,15],[8,32]]) m.lineTo(x,-y);
  m.closePath();
  const u = new Shape();
  u.moveTo(44,-1);
  u.lineTo(52,-1);
  u.lineTo(48.8,-18.5);
  u.bezierCurveTo(47.9,-23,49.1,-24.9,53.1,-24.9);
  u.bezierCurveTo(57.1,-24.9,59.2,-22.8,60,-18.5);
  u.lineTo(63.4,-1);
  u.lineTo(71.4,-1);
  u.lineTo(67.8,-19.6);
  u.bezierCurveTo(66.2,-28.3,61,-33,52.1,-33);
  u.bezierCurveTo(43.5,-33,39,-28.4,40.6,-19);
  u.closePath();
  const dot = new Shape();
  dot.absarc(74.3,-29.3,3.55,0,Math.PI*2,false);
  return [[m,u],[dot]];
}

const vertex = `
  varying vec3 normalEye, local, view;
  void main(){
    normalEye=normalMatrix*normal;
    local=position;
    view=(modelViewMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*vec4(view,1.);
  }`;

// Rectangular softboxes and a narrow strip light reflected in milled metal.
// Reflections use view space so a drag moves them across the individual bevels.
const fragment = `
  varying vec3 normalEye, local, view;
  uniform float layer, clock, lineMode, isDark;
  float band(float x,float center,float width,float edge) {
    return 1.-smoothstep(width,width+edge,abs(x-center));
  }
  float hash(vec2 p) {return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545);}
  void main(){
    vec3 n=normalize(normalEye);
    vec3 r=reflect(normalize(vec3(view.xy*.006,-1.)),n);
    float x=view.x*.031, y=view.y*.033;
    float tilt=.16*sin(clock*.45);
    float h=r.y+.37*r.x+.27*x+.38*y+tilt;
    float u=r.x-.14*r.y+.27*x+.05*y+.15*sin(clock*.53);
    float panel=band(h,-.44,.18,.045)+.55*band(h,.48,.15,.3);
    float light=.09+.36*smoothstep(-.7,-.25,h)+.28*smoothstep(.1,.32,u);
    light+=.39*panel+.67*band(u,.33,.046,.085)+.69*band(u,-.75,.095,.02);
    light-=.33*band(h,-.08,.105,.18)+.19*band(u,.83,.29,.23);
    light+=.68*band(h,.04,.012,.024)+.48*band(h,-.88,.056,.068);
    float brush=hash(floor(vec2((local.x+local.y*.19)*3.,local.y*92.)))-.5;
    light+=brush*.042;
    float fresnel=pow(1.-abs(n.z),3.);
    vec3 silver=mix(vec3(.023,.032,.035),vec3(.95,.98,1.),clamp(light,0.,1.));
    vec3 lime=mix(vec3(.18,.29,.012),vec3(.81,1.,.18),clamp(.32+light,0.,1.));
    lime+=vec3(.12,.1,.45)*smoothstep(.93,1.24,light);
    silver+=vec3(.34,.42,.065)*band(h,-1.08,.028,.12);
    vec3 c=silver;
    if(layer==1.) c=lime;
    if(layer==2.) c=silver*.31+.012;
    if(layer==3.) c=silver*.7;
    if(layer==0. && local.z>.99 && abs(n.z)>.64){
      float sweep=local.x*.032+local.y*.019+.28*sin(clock*.48);
      float satin=.48+.46*cos(sweep*3.1+.42)+.25*band(sweep,-.19,.015,.26);
      c=mix(c,vec3(.21,.23,.25)+vec3(.77,.76,.74)*satin,.76)+brush*.044;
    }
    c+=fresnel*.115;
    if(lineMode>.5) c=mix(vec3(.19,.33,.01),vec3(.76,.98,.27),isDark);
    gl_FragColor=vec4(c,1.);
  }`;

export function createSculpture(canvas, context) {
  const renderer=new WebGLRenderer({canvas,context,alpha:true,antialias:true,powerPreference:'low-power'});
  const scene=new Scene();
  const camera=new OrthographicCamera(-44,44,44,-44,.1,300);
  camera.position.z=135;
  const model=new Group();
  scene.add(model);
  const [letters,point]=outlines();
  const clock={value:0}, lineMode={value:0}, isDark={value:1};
  const materials=[0,1,2,3].map(value=>new ShaderMaterial({
    uniforms:{layer:{value},clock,lineMode,isDark}, vertexShader:vertex, fragmentShader:fragment
  }));
  const geometries=new Set();
  function slab(shape,at,depth,bevel,finish){
    const geo=new ExtrudeGeometry(shape,{depth,bevelThickness:bevel,bevelSize:bevel,bevelSegments:5,curveSegments:14});
    geo.translate(-37.3,17,0);
    geometries.add(geo);
    const mesh=new Mesh(geo,materials[finish]);
    mesh.position.z=at;
    model.add(mesh);
    return mesh;
  }
  slab(letters,3.05,2.4,.64,0);
  slab(point,2.8,2.9,.55,1);
  slab(letters,.56,1.48,.29,1);
  slab(point,-5.55,7.55,.34,2);
  slab(letters,-5.7,5.91,.2,2);
  const fin=slab(letters,-5.42,.28,.23,3);
  for(let i=1;i<6;i++){
    const rib=fin.clone();
    rib.position.z+=i*1.03;
    model.add(rib);
  }
  slab(letters,-7.0,.72,.33,1);
  slab(point,-7.0,.78,.31,1);
  const size=new Vector2();
  return {
    resize() {
      const dpr=Math.min(window.devicePixelRatio||1,2);
      const length=Math.min(1360,Math.max(1,Math.round(canvas.clientWidth*dpr)));
      if (renderer.getSize(size).x!==length) renderer.setSize(length,length,false);
    },
    wireframe(on) {
      lineMode.value=Number(on);
      for (const m of materials) m.wireframe=on;
    },
    draw(t,x,y,rotation,dark){
      clock.value=t;
      isDark.value=Number(dark);
      model.rotation.set(-.45+y*.26+.055*Math.sin(t*.65),-.41+x*.32+.085*Math.sin(t*.49)+rotation,.255+.04*Math.sin(t*.41),'ZXY');
      model.position.y=.84*Math.sin(t*.9);
      renderer.render(scene,camera);
    },
    dispose(){
      for(const geometry of geometries) geometry.dispose();
      materials.forEach(m=>m.dispose());
      renderer.dispose();
    }
  };
}
