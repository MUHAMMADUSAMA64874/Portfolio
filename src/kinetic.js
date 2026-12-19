import {
  Group, Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial,
  SphereGeometry, TorusGeometry, Vector2, WebGLRenderer
} from 'three';

// A folded ring, lit like a studio product shot. Use the same parametric surface
// for both the edge silhouette and its shading. The number of folds is integral
// so there is no seam as the strip wraps around the axis.
const pleats = 72;
const surface = `
  uniform float phase;
  varying vec3 eyeNormal;
  varying vec3 localPosition;
  varying float groove;
  const float PI2 = 6.28318530718;
  vec3 fold(vec2 st) {
    float u = st.x * PI2;
    float v = st.y * PI2;
    float sweep = 3.0 * u - phase;
    float w = u * ${pleats}.0 + v * 3.0 + 1.6*sin(sweep);
    float radius = .129 + .018*sin(sweep) + .008*cos(w) + .003*cos(2.0*w);
    float r = .294 + radius*cos(v) + .013*sin(4.0*u+phase);
    return vec3(r*cos(u), r*sin(u), radius*sin(v) + .043*cos(sweep));
  }
  void main() {
    vec3 pos = fold(uv);
    vec3 tangent = fold(uv+vec2(.00018,0.)) - fold(uv-vec2(.00018,0.));
    vec3 across = fold(uv+vec2(0.,.001)) - fold(uv-vec2(0.,.001));
    eyeNormal = normalMatrix * normalize(cross(tangent,across));
    localPosition = pos;
    groove = cos(PI2*(uv.x*${pleats}.0 + uv.y*3.) + 1.6*sin(3.*uv.x*PI2-phase));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos,1.);
  }`;
const cobalt = `
  varying vec3 eyeNormal;
  varying vec3 localPosition;
  varying float groove;
  void main() {
    vec3 n=normalize(eyeNormal);
    vec3 light=normalize(vec3(-.58,.8,.7));
    float diffuse=clamp(.54+.45*dot(n,light)+localPosition.y*.19+groove*.12,0.,1.);
    float rim=pow(1.-abs(n.z),2.);
    vec3 col=mix(vec3(.021,.055,.31),vec3(.1,.26,.98),smoothstep(.0,.63,diffuse));
    col=mix(col,vec3(.45,.81,1.),pow(diffuse,3.25));
    col+=.29*vec3(.71,.97,1.)*pow(max(dot(n,normalize(light+vec3(0.,0.,1.))),0.),19.);
    col+=rim*vec3(.09,.14,.20);
    gl_FragColor=vec4(col,1.);
  }`;
// Reflected studio lights and a curved horizon on the two chrome bearings.
const metal = `
  varying vec3 eyeNormal;
  void main(){
    vec3 n=normalize(eyeNormal);
    vec3 r=reflect(vec3(0.,0.,-1.),n);
    float h=r.y+.19*r.x+.14*r.z;
    vec3 ink=vec3(.055,.05,.043);
    vec3 silver=vec3(.94,.93,.89);
    vec3 col=mix(ink,silver,smoothstep(-.62,-.53,h)*(1.-smoothstep(-.52,-.06,h)));
    col=mix(col,mix(vec3(.47,.49,.5),silver,smoothstep(.13,.56,h)),smoothstep(.04,.12,h));
    col*=1.-.7*smoothstep(.48,.65,r.x)*(1.-smoothstep(.71,.86,r.x));
    col+=vec3(.55)*pow(max(dot(r,normalize(vec3(-.56,.75,.24))),0.),14.);
    col=mix(col,vec3(.15,.33,1.),.9*smoothstep(.76,.97,dot(r,normalize(vec3(.8,-.66,-.1)))));
    col*=smoothstep(-.15,.32,n.z);
    gl_FragColor=vec4(col,1.);
  }`;
const normals = `
  varying vec3 eyeNormal;
  void main(){
    eyeNormal=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;

export function createSculpture(canvas, context) {
  const renderer = new WebGLRenderer({canvas, context, alpha:true, antialias:true, powerPreference:'low-power'});
  const scene = new Scene();
  const camera = new OrthographicCamera(-.58,.58,.58,-.58,.1,6);
  camera.position.z=3;
  const phase={value:0};
  const ring=new Mesh(new PlaneGeometry(1,1,pleats*12,36),
    new ShaderMaterial({vertexShader:surface, fragmentShader:cobalt, uniforms:{phase}}));
  // The original plane bounds do not describe its folded vertex positions.
  ring.frustumCulled=false;
  scene.add(ring);
  const orbit=new Group();
  const wireShade={value:0.13};
  const wire=new Mesh(new TorusGeometry(.535,.0013,6,180),
    new ShaderMaterial({
      vertexShader:normals, uniforms:{shade:wireShade},
      fragmentShader:'uniform float shade; void main(){gl_FragColor=vec4(vec3(shade),1.);}'
    }));
  orbit.add(wire);
  const chrome=new ShaderMaterial({vertexShader:normals, fragmentShader:metal});
  const sphere=new SphereGeometry(1,40,28);
  const bearings=[.042,.022].map(radius=>{
    const mesh=new Mesh(sphere,chrome);
    mesh.scale.setScalar(radius);
    orbit.add(mesh);
    return mesh;
  });
  scene.add(orbit);
  const size = new Vector2();
  return {
    resize() {
      const dpr=Math.min(window.devicePixelRatio||1,2);
      const length=Math.min(1120,Math.max(1,Math.round(canvas.clientWidth*dpr)));
      if (renderer.getSize(size).x!==length) renderer.setSize(length,length,false);
    },
    draw(t, x, y, rotation, dark) {
      phase.value=.9+t*.41;
      ring.rotation.set(.12+.16*y+.06*Math.cos(t*.63),-.12+x*.24+.09*Math.sin(t*.42),rotation+t*.087);
      wireShade.value=dark ? .88 : .16;
      orbit.rotation.set(1.08+y*.17,.04+x*.21,.46+.085*Math.sin(t*.45),'ZXY');
      bearings.forEach((b,i)=>{
        const angle=(i?0:Math.PI)+.25*Math.sin(t*.62+i)+rotation*.18;
        b.position.set(Math.cos(angle)*.535, Math.sin(angle)*.535,0);
      });
      renderer.render(scene,camera);
    },
    dispose() {
      for(const mesh of [ring,wire,bearings[0]]) {
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
      renderer.dispose();
    }
  };
}
