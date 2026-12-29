(async()=>{

const queue153=["assets/sea-geometry-38dbe9f97d4c7ed7.bin","assets/whale-78f25c8ba9b74906.bin","assets/swim-965cef39ff0d0155.bin","assets/marine-life-0162ad159d7c2791.bin","assets/fish-track-51688eb64bf20583.bin"].map(async (file,i)=>{
let response=await window.take155(file)
if(!response.ok)throw Error(file+' '+response.status)
const stream=response.body.pipeThrough(new DecompressionStream('gzip'))

return new Response(stream).arrayBuffer()
})
const get153=i=>{let item=queue153[i];queue153[i]=null;return item}
let bytes153
const take153=i=>{const b=bytes153[i];bytes153[i]=null;return new Uint8Array(b)}
const paths156=await (await parent.maps156).sea;
bytes153=await Promise.all(queue153.splice(0));
const [groups,views]=JSON.parse(new TextDecoder().decode(take153(0))),T=THREE,V=T.Vector3,scene=new T.Scene(),cam=new T.PerspectiveCamera(55,1,.025,80),r=new T.WebGLRenderer({antialias:true}),c=r.domElement;
document.body.append(c);cam.up.set(0,0,1);scene.background=new T.Color(0x377594);scene.fog=new T.FogExp2(0x4a92b3,.033);r.setPixelRatio(density60());
function bytes60(s){return Uint8Array.fromBase64?Uint8Array.fromBase64(s):Uint8Array.from(atob(s),x=>x.charCodeAt(0))}
function density60(){

 const px=innerWidth*innerHeight,mode=window.mode60||0;
 if(window.sharp701!==false&&mode===0)return Math.min(devicePixelRatio,3840/innerWidth,2160/innerHeight);return Math.min(devicePixelRatio,mode===2?1:2,Math.sqrt([2580000,5800000,1170000][mode]/px))
}

for(let [color,[p,i]] of Object.entries(groups)){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(i);if(groups[color][2])g.setAttribute('color',new T.Float32BufferAttribute(groups[color][2],3));g.computeVertexNormals();let mat=new T.MeshStandardMaterial({color:'#'+color,vertexColors:!!groups[color][2],flatShading:i.length<10000,side:T.DoubleSide});if(color==='153751'||color==='ffda94')mat.emissive.set('#'+color);let mesh=new T.Mesh(g,mat);if(color==='83c7d2'){mat.transparent=true;mat.opacity=.075;mat.depthWrite=false;mesh.raycast=()=>{};}if(color==='ffe6b2'){mat.emissive.set('#ffe6b2');mat.emissiveIntensity=1.35;};mesh.name=color;scene.add(mesh)}
const pad=document.createElement('canvas');pad.width=1024;pad.height=576;let ctx=pad.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,576);grad.addColorStop(0,'#0b1f38');grad.addColorStop(1,'#2c6174');ctx.fillStyle=grad;ctx.fillRect(0,0,1024,576);ctx.textAlign='center';ctx.fillStyle='#ffebce';ctx.font='italic 94px Georgia';ctx.fillText('MoreYuu',512,264);ctx.font='38px Microsoft YaHei';ctx.fillText('查看作品  ↗',512,372);let tex=new T.CanvasTexture(pad);tex.colorSpace=T.SRGBColorSpace;const screen=new T.Mesh(new T.PlaneGeometry(.797,.4483125),new T.MeshBasicMaterial({map:tex}));screen.rotation.order='ZXY';screen.rotation.z=1.9498501876976828;screen.rotation.x=Math.PI/2;screen.position.set(-1.7980985641479492,-1.817085862159729,1.2970000505447388);screen.name='153751';scene.add(screen);
let sky=new T.HemisphereLight(0xeaf6ff,0xbba598,1.85);sky.position.set(0,0,1);scene.add(sky);
let sun=new T.DirectionalLight(0xffefd9,2);sun.position.set(-3,4,8);scene.add(sun);
for(let [x,y,z] of [[-1.7182316780090332,-1.2933547496795654,1.2079999446868896],[4.619,.789,.85],[3.793,2.863,.85]]){let l=new T.PointLight(0xffbe76,x<0?3:1.45,x<0?3:2.5);l.position.set(x,y-.24,z);scene.add(l)}
scene.background=null;scene.fog=new T.FogExp2(0x225069,.039);
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true;
sky.intensity=.9;sky.color.set(0xe5eef6);sky.groundColor.set(0xbd927e);
sun.position.set(-4,3,5);sun.color.set(0xffdebd);sun.intensity=1.04;sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:19});sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00025;sun.shadow.normalBias=.002;
let bounce=new T.DirectionalLight(0xffd5b2,.51);bounce.position.set(2,-5,3);scene.add(bounce);
let ocean=new T.Mesh(new T.SphereGeometry(53,48,32),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
varying vec3 w;
void main(){
vec3 d=normalize(w-cameraPosition);float h=smoothstep(-.45,.62,d.z);
vec2 uv=d.xy/(.15+max(.0,d.z));float v=atan(d.x,d.y)+.32*d.z+.04*sin(5.*d.z);
float ray=pow(max(0.,.5+.26*sin(v*18.)+.16*sin(v*41.)+.08*sin(v*110.)),4.);
float a=uv.x*17.+sin(uv.y*37.)+sin(uv.y*13.+uv.x*5.);
float surf=pow(.5+.5*sin(a+sin(a*1.4+uv.y*41.)),6.);
vec3 col=mix(vec3(.024,.123,.17),vec3(.29,.61,.78),h)+vec3(.38,.55,.65)*(ray*.28*h*h+surf*.69*smoothstep(.2,.85,d.z));
gl_FragColor=vec4(col,1.);
}`}));ocean.raycast=()=>{};scene.add(ocean);
for(let o of scene.children){
if(o.isPointLight){o.intensity*=o.position.x<0?.44:.51;o.color.set(0xffad64)}
if(!o.material?.isMeshStandardMaterial||o.name==='83c7d2')continue;
let m=o.material,n=o.name;if(n==='897969'){o.visible=false;continue}
o.receiveShadow=true;o.castShadow=!['83c7d2','564d45','715e50','92785e','c7b299','897765','665042','c5b5a3'].includes(n)&&!['a89279','b69d80','866e58','82694d','705d4a','463933','50839b','7796a3','708f9c','426e82','91c1ca'].includes(n);
let wood='815d45 ac8363 9c7253 d3bda3 b3aba0 75533b a89279 b69d80 81684e 745339 835e44 664637 9c7253 684833 967455'.split(' ').includes(n);
let cloth='55595b 565a5c 434548 f7efe4 fff9ee 8e8780'.split(' ').includes(n);
if(n==='55595b'||n==='565a5c')m.color.set('#392f2a');if(n==='9c7253')m.color.set('#6c4232');if(wood){m.roughness=.54;m.color.multiply(new T.Color(0xffdfc9))}
if(n==='b3aba0')m.color.set('#815744');
if(n==='d3bda3')m.color.set('#a37655');
if(n==='ac8363')m.color.set('#764634');
if(['b39872','c29b64','b9ad99','494b50','353538','27323c'].includes(n)){m.metalness=.52;m.roughness=.29}
if(['242225','443b36','a97847','493932','302a2a','f6e2c9','534238','51433c'].includes(n)){m.flatShading=false;m.roughness=.55}
if(n==='ffdfaa'){m.emissive.set('#ffdb98');m.emissiveIntensity=2.5}
if(n==='51433c'){m.transparent=true;m.opacity=.56;m.depthWrite=false}
if(n==='534238')m.roughness=.94;
let desk45=n==='ac8363',woven=n==='534238'||n==='51433c';
let meshFabric=n==='565a5c'||n==='55595b';m.customProgramCacheKey=()=>''+wood+cloth+meshFabric+desk45+woven;
m.onBeforeCompile=s=>{
s.uniforms.link59=link59;s.uniforms.tWater=pulse52;s.fragmentShader=shader59+s.fragmentShader;s.vertexShader='varying vec3 wp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwp=position;');
s.fragmentShader=`varying vec3 wp;
float hash43(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ns43(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);return mix(mix(hash43(a),hash43(a+vec2(1,0)),b.x),mix(hash43(a+vec2(0,1)),hash43(a+1.),b.x),b.y);}
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
vec2 q43=wp.xy+wp.z*vec2(.48,.29);
${wood?`float u43=dot(wp.xy,vec2(.929,.37))+wp.z*.86+.014*ns43(q43*3.)+.006*sin(wp.y*5.);
float g43=ns43(vec2(u43*54.,wp.y*4.))+.48*ns43(vec2(u43*155.,wp.y*12.));
diffuseColor.rgb*=.83+.21*g43+.044*sin(u43*188.+g43*3.);`:cloth?'diffuseColor.rgb*=.925+.145*hash43(floor(q43*680.));':''}
${meshFabric?`vec2 weave=vec2(dot(wp.xy,vec2(-.37,.929)),wp.z+dot(wp.xy,vec2(.929,.37))*.98)*1190.;diffuseColor.rgb*=.85+.33*sin(weave.x)*sin(weave.y);`:''}
${woven?`vec2 yarn=vec2(dot(wp.xy,vec2(-.37,.929)),wp.z+dot(wp.xy,vec2(.929,.37)))*1350.;diffuseColor.rgb*=.77+.48*sin(yarn.x)*sin(yarn.y)+.27*hash43(floor(yarn));`:''}
${desk45?`
vec2 xy=wp.xy-vec2(-1.375,-1.649);
vec2 uv=vec2(dot(xy,vec2(.929,.37)),dot(xy,vec2(-.37,.929)));
float fx=uv.x+.012*sin(uv.y*4.)+.003*ns43(uv*11.);
float pore=ns43(vec2(fx*540.,uv.y*21.));
diffuseColor.rgb*=.69+.36*pore+.19*ns43(vec2(fx*89.,uv.y*3.))+.07*sin(fx*750.+pore*4.);
${[[-.477,0,.102,.16],[-.50,.54,.104,.104],[-.119,0,.097,.257],[.225,0,.148,.26],[.21,.46,.102,.102],[-.345,-.673,.061,.061],[-.117,.4,.123,.13],[.25,-.61,.18,.17]].map(([x,y,w,h],i)=>'diffuseColor.rgb*=.35+.65*smoothstep(.68,1.35,'+([2,3,6,7].includes(i)?'max(abs(uv.x-('+x+'))/'+w+',abs(uv.y-('+y.toFixed(4)+'))/'+h+')':'length((uv-vec2('+x+','+y.toFixed(4)+'))/vec2('+w+','+h+'))')+');').join('\n')}
`:''}

vec3 wave59=tide59(wp);q43+=wave59.xy*link59;float a43=ns43(q43*2.65+ns43(q43*1.65)*.84);
float b43=exp(-abs(a43-.52)*8.)*exp(-.65*dot(q43-vec2(.68,.45),q43-vec2(.68,.45)));
diffuseColor.rgb*=(1.+3.35*b43)*spill59(wp,wave59);
`);
}}

// A small series of original seascape prints in the existing ten frames.
function ink60(ctx,w,h,n){
 const colors=[
 ['#eee6cb','#a3bec1','#608696','#2a5365','#dd683f'],['#12354a','#28627a','#29556a','#0c273a','#ffe6b3'],
 ['#eacb99','#cd8562','#a44d39','#432b32','#fff1cf'],['#e7dfcb','#a0babc','#436171','#1c3948','#e2a361'],
 ['#193747','#496975','#234758','#0a2433','#f5c786'],['#9cbfc0','#54828d','#285468','#103345','#fff7db'],
 ['#f2deb9','#d9af86','#956453','#483b40','#ae392b'],['#e3d9c2','#abb4ae','#56808a','#163e51','#f28653'],
 ['#23465b','#6c9096','#366070','#132838','#ffd999'],['#e4dfc9','#a4bec0','#647e88','#1f4050','#cd5a3d']
 ][n];
 const [sky,haze,shore,deep,sun]=colors,TAU=Math.PI*2;
 ctx.save();ctx.scale(w,h);let seed=9383+101*n;
 const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const gradient=ctx.createLinearGradient(0,0,0,.94);
 gradient.addColorStop(0,sky);gradient.addColorStop(1,haze);ctx.fillStyle=gradient;ctx.fillRect(0,0,1,1);
 const x=[.39,.817,.5,.34,.66,.24,.5,.63,.31,.64][n],y=n===1?.223:.32+.06*Math.sin(n*1.87);
 function disk(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,r*h/w,r,0,0,TAU);ctx.fill()}
 if(![3,4,7,9].includes(n))disk(x,y,[.19,.095,.27,.07,.23,.11,.16,.18,.145,.09][n],sun);
 if(n===1||n===8)disk(x+.035,y-.036,n===1?.086:.129,sky);
 
 if(n===3||n===9){
   ctx.strokeStyle=deep;ctx.lineWidth=.012;
   for(let k=0;k<4;k++){
     const bx=.21+.155*k,by=.34-.085*Math.sin(1.8*k);
     ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx+.044,by-.045,bx+.078,by);ctx.quadraticCurveTo(bx+.10,by-.036,bx+.137,by-.018);ctx.stroke()
   }
 }
 if(n===7||n===4){
   ctx.fillStyle=n===4?'#729197':'#d7c3a3';
   for(let k=0;k<4;k++){const left=.11+.205*k,top=.14+k*.046;ctx.fillRect(left,top,.076,.57);ctx.fillRect(left-.015,top,.106,.031)}
   ctx.save();ctx.translate(.078,.14);ctx.rotate(.222);ctx.fillRect(0,-.042,.8,.048);ctx.restore()
 }
 for(let j=0;j<3;j++){
   const phase=random()*TAU,amplitude=.065+random()*.104;
   ctx.beginPath();ctx.moveTo(0,1);
   for(let k=0;k<=420;k++){
     const u=k/420, slope=Math.sin(u*(4+n%4)+phase)+.32*Math.sin(15*u+phase)+.115*Math.sin(42*u)+.04*Math.sin(u*110);
     ctx.lineTo(u,.5+.135*j+amplitude*slope+.008*random());
   }
   ctx.lineTo(1,1);ctx.fillStyle=[haze,shore,deep][j];ctx.fill()
 }
 ctx.fillStyle=deep;ctx.fillRect(0,.78,1,.22);
 for(let i=0;i<170;i++){
   ctx.globalAlpha=random()*.47;ctx.fillStyle=i%3?haze:sun;ctx.fillRect(x+(random()-.5)*random()*.62,.784+.21*random(),random()*.13,.0028)
 }
 for(let i=0;i<10500;i++){ctx.globalAlpha=random()*.09;ctx.fillStyle=random()<.5?'#fff':'#001522';ctx.fillRect(random(),random(),.003,.003)}
 ctx.restore();
}
function gallery60(){
 const board=document.createElement('canvas');board.width=1600;board.height=672;
 const brush=board.getContext('2d');brush.fillStyle='#e9dcc4';brush.fillRect(0,0,1600,672);
 for(let i=0;i<10;i++){brush.save();brush.translate(i%5*320+21,Math.floor(i/5)*336+22);ink60(brush,278,292,i);brush.restore()}
 const paper=new T.CanvasTexture(board);paper.colorSpace=T.SRGBColorSpace;paper.anisotropy=8;
 for(const name of ['b9c7c5','a29482','d8bda1']){
   const mesh=scene.getObjectByName(name),g=mesh.geometry,p=g.attributes.position,uv=new Float32Array(2*p.count);
   for(let k=0;k<p.count;k+=56){
     const xx=[],yy=[];
     for(let j=k;j<k+56;j++){xx.push(.37*p.getX(j)-.929*p.getY(j));yy.push(p.getZ(j))}
     const left=Math.min(...xx),bottom=Math.min(...yy),col=Math.round((left+.31)/.739)+2,row=bottom>2?1:0;
     for(let j=0;j<56;j++){
       uv[2*(k+j)]=(col+.005+.99*(xx[j]-left)/.62)/5;
       uv[2*(k+j)+1]=(row+.005+.99*(yy[j]-bottom)/.65)/2;
     }
   }
   g.setAttribute('uv',new T.BufferAttribute(uv,2));
   mesh.material.map=paper;mesh.material.color.set('#fffaf2');mesh.material.emissiveMap=paper;
   mesh.material.emissive.set('#59606b');mesh.material.roughness=.94;
 }
}
gallery60();
// A calm title card for the computer view. The portfolio itself comes later.
ink60(ctx,1024,576,1);
ctx.fillStyle='rgba(0,17,35,.24)';ctx.fillRect(0,0,1024,576);
ctx.fillStyle='#f9efdc';ctx.textAlign='center';ctx.font='22px Georgia';ctx.fillText('Y U    I N    F R A M E',512,119);
ctx.font='italic 118px Georgia';ctx.fillText('MoreYuu',512,290);
ctx.beginPath();ctx.roundRect(360,358,304,83,43);ctx.fill();
ctx.fillStyle='#112e40';ctx.font='36px Microsoft YaHei';ctx.fillText('查看作品   ↗',512,413);
tex.needsUpdate=true;




tex.anisotropy=8;tex.needsUpdate=true;


const link59={value:1},shader59="uniform float tWater;float rand52(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}\r\nfloat seaNoise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(rand52(i),rand52(i+vec2(1,0)),u.x),mix(rand52(i+vec2(0,1)),rand52(i+1.),u.x),u.y);}\r\nuniform float link59;\nvec3 tide59(vec3 p){\n vec2 uv=p.xy+vec2(-.48,.27)*(11.-p.z);\n float t=tWater;\n float sun=seaNoise(uv*.61+vec2(.065*t,0.))+.39*seaNoise(uv*1.37+vec2(0.,.119*t));\n vec2 a=p.xy+p.z*vec2(.48,.29);\n float d=seaNoise(a*1.25+vec2(.052,-.039)*t);\n float e=seaNoise(a*1.8+vec2(-.044,.07)*t);\n vec2 flow=vec2(d-.5,e-.5)*.34;\n return vec3(flow,sun);\n}\nvec3 spill59(vec3 p,vec3 wave){\n vec2 q=p.xy+p.z*vec2(.48,.29)+wave.xy;\n float face=.24+.76*max(0.,dot(normalize(cross(dFdx(p),dFdy(p))),normalize(vec3(-.48,.27,1.))));\n float fall=exp(-.115*dot(q-vec2(.45,.52),q-vec2(.45,.52)));\n float beam=smoothstep(.32,1.18,wave.z);\n float ridge=sin(4.8*q.x+sin(q.y*3.4))+sin(q.y*6.1+cos(q.x*4.2))+sin(3.6*q.x-4.4*q.y);\n float line=exp(-abs(ridge)*3.8);\n return vec3(1.)+link59*face*fall*(vec3(.13,.24,.32)*(beam-.52)+vec3(.24,.54,.74)*line*(.24+.76*beam));\n}\n";const pulse52={value:0};ocean.material.uniforms.tWater=pulse52;const water52=`
uniform float tWater;float rand52(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float seaNoise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(rand52(i),rand52(i+vec2(1,0)),u.x),mix(rand52(i+vec2(0,1)),rand52(i+1.),u.x),u.y);}
float ripples(vec2 q){float a=0.;for(int j=0;j<5;j++){a+=seaNoise(q)*exp2(-float(j));q=mat2(1.68,1.26,-1.26,1.68)*q;}return a;}
float shafts52(vec3 d){
 float reach=min(26.,(11.-cameraPosition.z)/max(.12,d.z));
 float sum=0.;
 for(int j=0;j<12;j++){
  float dist=mix(4.,reach,(float(j)+.5)/12.);
  vec3 p=cameraPosition+d*dist;
  vec2 uv=p.xy+vec2(-.48,.27)*(11.-p.z);
  float ca=seaNoise(uv*.43+vec2(tWater*.068,0.))+seaNoise(uv*1.12+vec2(0.,tWater*.11))*.46;
  sum+=smoothstep(.80,1.33,ca)*exp(-.083*(11.-p.z)-dist*.034);
 }
 float u=atan(d.x+.48*d.z,d.y-.27*d.z);float detail=seaNoise(vec2(u*24.,.06*tWater))*.69+seaNoise(vec2(u*72.,1.+.07*tWater))*.31;return sum*reach*.009+.53*pow(detail,3.)*smoothstep(-.31,.54,d.z);
}

vec3 haze52(vec3 d){
 float h=smoothstep(-.42,.48,d.z);
 float glow=pow(max(0.,dot(d,normalize(vec3(-.58,.67,.57)))),6.);
 return mix(vec3(.012,.063,.115),vec3(.108,.405,.574),h)+glow*vec3(.15,.205,.22)+shafts52(d)*vec3(.29,.46,.54);
}
`;
ocean.material.fragmentShader=water52+`
varying vec3 w;
void main(){
vec3 d=normalize(w-cameraPosition);vec3 col=haze52(d);
float az=atan(d.x,d.y);
for(int j=0;j<3;j++){
 float z=float(j),ridge=-.205-.085*z+.17*(ripples(vec2(az*4.+z*22.,z+2.))-.85);
 col=mix(col,vec3(.015,.064,.106)+vec3(.015,.042,.060)*(2.-z),1.-smoothstep(ridge-.006,ridge+.005,d.z));}
vec2 uv=cameraPosition.xy+d.xy*(11.-cameraPosition.z)/max(.12,d.z);
vec2 q=uv*vec2(.63,1.04)+tWater*vec2(.055,.081);
float h0=ripples(q),hx=ripples(q+vec2(.048,0.)),hy=ripples(q+vec2(0.,.048));
vec3 N=normalize(vec3((hx-h0)*2.95,(hy-h0)*3.6,-1.));
float incidence=max(0.,dot(-d,N));
vec3 through=refract(d,N,1.333);
float transmitted=smoothstep(.70,.82,incidence);
float surf=smoothstep(.12,.65,d.z);
float glint=pow(max(0.,dot(through,normalize(vec3(-.53,.52,.80)))),22.);
col=mix(col,col*.74+vec3(.042,.084,.12)+vec3(.21,.25,.27)*transmitted+vec3(.44,.45,.44)*glint+vec3(.06,.12,.155)*(h0-.82),surf);

col+=(rand52(gl_FragCoord.xy)-.5)*.005;
gl_FragColor=vec4(col,1.);
}`;
for(const obj of scene.children){
 if(!['50839b','477388','708f9c','233f50','426e82','375866','142737','e3e2ca','91c1ca','7796a3'].includes(obj.name))continue;
 const m=obj.material,prev=m.onBeforeCompile,key=m.customProgramCacheKey();m.fog=false;m.customProgramCacheKey=()=>key+'sea52';
 m.onBeforeCompile=(s,r)=>{prev(s,r);s.fragmentShader=s.fragmentShader.replace(shader59,shader59.slice(shader59.indexOf("uniform float link59")));s.uniforms.tWater=pulse52;s.fragmentShader=water52+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 rd52=normalize(wp-cameraPosition);
 float dist52=max(0.,length(wp-cameraPosition)-4.);
 vec3 trans52=exp(-vec3(.107,.051,.035)*dist52);
 vec3 scatter52=pow(haze52(rd52),vec3(2.2));
 float sheen52=seaNoise(wp.xy*.64+wp.z*.21);
 outgoingLight=outgoingLight*trans52*vec3(.50,.82,1.02)*(.86+.52*sheen52)+scatter52*(1.-trans52);
 outgoingLight+=vec3(.032,.076,.105)*pow(max(0.,dot(normal,mat3(viewMatrix)*vec3(0.,0.,1.))),2.)*(.22+sheen52);
 #include <opaque_fragment>`)}
}
let seed52=1857;const rnd52=()=>((seed52=Math.imul(seed52,1664525)+1013904223>>>0)/4294967296);
const dust52=[];for(let i=0;i<4600;i++){let a=rnd52()*6.28,l=7+rnd52()*19;dust52.push(Math.cos(a)*l,Math.sin(a)*l,rnd52()*15-5)}
let grain52=new T.BufferGeometry();grain52.setAttribute('position',new T.Float32BufferAttribute(dust52,3));
let motes52=new T.Points(grain52,new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:`
varying float alpha;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(21./max(1.,-p.z),1.,3.);alpha=.46*exp(.082*p.z);}`,fragmentShader:`
varying float alpha;void main(){float a=1.-smoothstep(.0,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(.59,.87,1.,alpha*a);}`}));
motes52.raycast=()=>{};scene.add(motes52);
let play52=false,last52=0,tick52=0;
const waterBtn=document.createElement('button');waterBtn.textContent='海面与水草　关';document.querySelector('header').appendChild(waterBtn);
// A click, drag or camera tween must never suspend only one of the layers.
// The camera tween already draws every frame. Its render hook advances water.
function updateWater5621(now){
 if(!play52||document.hidden)return;if(!window.start60){last52=now;return}
 tick52+=Math.max(0,now-last52)*.001;last52=now;
 pulse52.value=tick52;
 motes52.rotation.z=.006*tick52;
 motes52.position.z=.23*Math.sin(.21*tick52);
}
function drift52(now){
 if(!play52)return;
 if(!document.hidden && !tween && now-last52>=1000/36)render();
 if(play52&&!window.sync675)raf52=requestAnimationFrame(drift52);
}
let raf52;waterBtn.onclick=()=>{play52=!play52;waterBtn.textContent=play52?'海面与水草　开':'海面与水草　关';cancelAnimationFrame(raf52);if(play52){last52=performance.now();raf52=requestAnimationFrame(drift52)}};

{
const bed=window.bed692={value:1};const P=[],C=[],I=[],H=[],rnd=rnd52;
function strip(fn,steps,tint,phase){
 const k=P.length/3;
 for(let i=0;i<=steps;i++){
 let u=i/steps,[x,y,z,w,ang]=fn(u);
 for(let j=-1;j<=1;j++){
 P.push(x+w*j*Math.cos(ang),y+w*j*Math.sin(ang),z+w*.23*(1-Math.abs(j)));
 H.push(phase);let light=(.47+.58*u)*(j===0?1.22:j===1?.81:1.03);
 C.push(...tint.map(x=>x*light))}
 let b=k+i*3;if(i)for(let j=0;j<2;j++)I.push(b+j-3,b+j-2,b+j,b+j,b+j-2,b+j+1)
 }}
for(let i=0;i<155;i++){
 let a=-.49+rnd()*2.45,dist=6.25+10*rnd(),X=-dist*Math.cos(a),Y=dist*Math.sin(a),phase=rnd()*6.28;
 let height=(2.15+3.32*rnd())*(.8+.22*Math.sin(6*a)),base=-3.5+(dist<9?.74:0),lean=rnd()*.94-.46;
 height*=1-.315*Math.exp(-Math.pow((a-1.15)/.38,2));let tone=[.009+rnd()*.005,.154+rnd()*.101,.164+rnd()*.087];
 function stem(t){return [X+lean*t+.14*Math.sin(t*7+phase),Y+.23*Math.sin(t*5+phase),base+height*t]}
 strip(t=>[...stem(t),.035*(1.-t*.85),1.1+phase],18,tone,phase);
 for(let j=0;j<13;j++){
 let u=.08+j*.068,az=j*2.39+phase,L=(.34+.42*rnd())*(1.16-.54*u),[x,y,z]=stem(u);
 strip(t=>[x+L*Math.cos(az)*t+.08*t*t,y+L*Math.sin(az)*t,z+L*(.82*t+.12*Math.sin(t*5)),.21*L*Math.sin(Math.PI*t)**.73*(1+.22*Math.sin(t*19)),az+1.57+t*1.85],9,tone,phase)
 }}
let g=new T.BufferGeometry();for(let [n,arr,k] of [['position',P,3],['tint',C,3],['seed',H,1]])g.setAttribute(n,new T.Float32BufferAttribute(arr,k));g.setIndex(I);
let kelp=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{bed,time:{value:0},pulse:pulse52},vertexShader:`
uniform float bed;uniform float pulse;attribute vec3 tint;attribute float seed;varying vec3 shade;
void main(){vec3 p=position;float t=pulse*.6+seed;p.xy+=vec2(.065*sin(t+p.z*.82),.040*cos(t*.79+p.z)) * smoothstep(-3.,2.,p.z);vec4 v=modelViewMatrix*vec4(p,1.);float f=smoothstep(5.,22.,-v.z);

shade=mix(tint,vec3(.038,.202,.285),f*.87);
float gleam=.5+.5*sin(3.*p.x+1.7*p.y+sin(5.*p.z+.48*pulse)+.39*pulse);
float tip=smoothstep(-2.8,1.8,p.z);
vec3 olive=mix(vec3(.14,.95,.89),vec3(.64,1.13,.68),.5+.5*sin(seed*3.));
vec3 leaf=tint.g*olive*(.94+.44*gleam+.21*tip)+vec3(.006,.052,.068);
shade=mix(shade,mix(leaf,vec3(.025,.28,.39),f*.86),bed);gl_Position=projectionMatrix*v;}`,fragmentShader:`varying vec3 shade;void main(){gl_FragColor=vec4(pow(shade,vec3(2.2)),1.);}`}));

kelp.raycast=()=>{};scene.add(kelp);
let seed692=8421;const rand=()=>((seed692=Math.imul(seed692,1664525)+1013904223>>>0)/4294967296);
const stone=new T.IcosahedronGeometry(1,2);
const sm=new T.ShaderMaterial({uniforms:{bed,clock:pulse52},vertexShader:`
varying vec3 w;
void main(){
 vec3 p=position;
 p*=1.+.119*sin(5.*p.x+1.2)*cos(4.*p.y)*sin(6.*p.z)+.055*sin(11.*p.y+3.*p.z);
 p.z=min(p.z,.89+.09*p.x);
 w=(instanceMatrix*vec4(p,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,fragmentShader:`
uniform float clock,bed;varying vec3 w;
float hash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noiseR(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
void main(){
 if(bed<.5)discard;
 vec3 n=normalize(cross(dFdx(w),dFdy(w)));
 vec2 p=w.xy+w.z*vec2(.44,1.6);
 float grit=.47*noiseR(p*3.)+.30*noiseR(p*13.)+.23*noiseR(p*49.);
 float top=smoothstep(.28,.95,n.z+.55*(grit-.5));
 float light=max(dot(n,normalize(vec3(-.6,.27,1.))),0.);
 float caust=pow(1.-abs(sin(4.*p.x+2.*p.y+2.9*noiseR(p+clock*.065)+clock*.17)),4.);
 vec3 col=mix(vec3(.036,.128,.185),vec3(.19,.35,.34),top*(.56+.44*noiseR(p)));
 col*= (.58+.54*light)*(.53+.91*grit);
 col+=vec3(.066,.117,.103)*light*caust;
 col=mix(col,vec3(.018,.21,.33),.76*smoothstep(10.,29.,distance(cameraPosition,w)));
 gl_FragColor=vec4(pow(col,vec3(2.2)),1.);
}`});
const bank=new T.InstancedMesh(stone,sm,330),o=new T.Object3D();
for(let k=0;k<30;k++){
 let a=.12+k*.051,d=14+rand()*8,x=-d*Math.cos(a),y=d*Math.sin(a),r=(.63+rand()*1.36)*(.79+.22*Math.cos(1.35*k));
 for(let b=0;b<11;b++){
 let q=b===0?r:r*(.09+.58*rand()),angle=6.28*rand(),spread=b===0?0:r*(.62+rand());
 o.position.set(x+spread*Math.cos(angle),y+spread*Math.sin(angle),-3.48+q*.32);
 o.scale.set(q*1.09,q,.68*q+rand()*.36);o.rotation.set(.32*rand(),.44*rand()-.22,angle);
 o.updateMatrix();bank.setMatrixAt(k*11+b,o.matrix);
 }}
bank.raycast=()=>{};scene.add(bank);
}

scene.getObjectByName('83c7d2').visible=false;
/* V5.6.2.2 | Fixed distant dome, independent of any animal geometry. */
const plate541=new T.TextureLoader().load('assets/sea-4-c4f88d7275ae097c.webp',()=>{window.plateReady=true;render()});
plate541.anisotropy=8;
ocean.material.uniforms.cleanShelf={value:plate541};
const sea541=water52+`
uniform sampler2D cleanShelf; varying vec3 w;
void main(){
 vec3 d=normalize(w-cameraPosition);
 float up=smoothstep(-.40,.26,d.z);
 vec3 col=mix(vec3(.009,.067,.112),vec3(.029,.225,.341),up);
 float az=atan(d.x,d.y);
 for(int j=0;j<3;j++){
   float k=float(j);
   float ridge=-.113-.048*k+.065*(ripples(vec2(az*5.+k*23.,1.+k))-.98);
   vec3 rock=vec3(.014,.077,.119)+vec3(.002,.034,.056)*(2.-k);
   col=mix(col,rock,1.-smoothstep(ridge-.014,ridge+.007,d.z));
 }
 // Continue the rocky shelf around the outside of the image, using the
 // animal-free lower band for both clean view and B comparison.
 vec3 back=normalize(w-vec3(.638,-4.639,2.344));
 float bearing=atan(back.x,back.y);
 float sideMask=(1.-smoothstep(-1.055,-.885,bearing))+smoothstep(.085,.29,bearing);
 if(sideMask>.0 && back.z<.055){
   float th=bearing<-.5?-bearing-.88:bearing-.10;
   float rough=ripples(vec2(bearing*6.,3.22))-.91;
   float u=.22+.65*th+.008*rough;
   float floorHeight=.463+back.z*1.46+.017*rough+.013*sin(6.*th);
   vec2 coord=vec2(u,clamp(floorHeight,.015,.45));
   vec3 shelf=texture2D(cleanShelf,coord,0.65).rgb;
   float shade=(1.-smoothstep(.33,.45,floorHeight))*smoothstep(.016,.116,floorHeight);
   col=mix(col,shelf*(.84+.07*rough),sideMask*shade*(1.-smoothstep(.84,1.,u)));
 }
 float key=pow(max(0.,dot(d,normalize(vec3(-.97,1.,.44)))),13.);
 float a=atan(d.x-.43*d.z,d.y+.26*d.z);
 float beam=seaNoise(vec2(a*31.,.5+.094*tWater))+.37*seaNoise(vec2(a*86.,.7-.15*tWater));
 col+=vec3(.09,.19,.25)*key*(.45+beam)*smoothstep(-.35,.26,d.z);
 col=max(col+vec3(.002,.008,.012)*(1.-smoothstep(-.32,.04,d.z))+(rand52(gl_FragCoord.xy)-.5)*.0012,vec3(.0015,.003,.006));
 gl_FragColor=vec4(col,1.);
}`;
ocean.material.fragmentShader=sea541;
const depth7110=window.depth7110={value:1};const life691=window.life691={value:1};const reef69=window.reef69={value:1};const projection541=(()=>{
 const anchor=new V(...views[0][0]),verts=[],uv=[],ix=[],nx=240,ny=110;
 function point(u,v){
   let sx=(u-.5)*1.68-.55,sz=(v-.5)*.70-.012;
   // Extend tangent projection by angle outside the center instead of
   // repeating or exponentially stretching the last strip of pixels.
   const base=Math.max(-1.02,Math.min(.03,sx));
   const theta=Math.atan(base)+(sx-base)/(1+base*base);
   sx=Math.tan(theta);
   sz*=Math.sqrt((1+sx*sx)/(1+base*base));
   const y=43.5/Math.hypot(sx,1,sz);
   return new V(sx*y,y,sz*y).add(anchor);
 }
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   let u=i/nx,v=j/ny;verts.push(...point(u,v).toArray());uv.push(u,v);
   let k=j*(nx+1)+i;if(i&&j)ix.push(k-nx-2,k-nx-1,k,k-nx-2,k,k-1);
 }
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute(verts,3));
 geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geom.setIndex(ix);
 const mat=new T.ShaderMaterial({side:T.FrontSide,transparent:true,depthWrite:false,
 uniforms:{depth7110,bed:window.bed692,reef69,t69:pulse52,fit55:{value:new T.Vector2(1,1)},mapB:{value:plate541}},
 vertexShader:`varying vec2 st;
 void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float bed;uniform float depth7110,reef69,t69;uniform sampler2D mapB;uniform vec2 fit55; varying vec2 st;
 void main(){
   float x=smoothstep(.001,.119,min(st.x,1.-st.x));
   float y=smoothstep(.001,.118,st.y)*(1.-smoothstep(.812,.995,st.y));
   vec3 rgb=texture2D(mapB,(st-.5)*fit55+.5).rgb;
   
   float u69=(st.x-.29)/(1.24-st.y);
   float ph69=t69*.36;
   u69+=.008*sin(54.*u69+ph69*.45)+.005*sin(83.*u69-.2*ph69);float fan69=.51+.21*sin(47.*u69+sin(19.*u69+ph69))+.16*sin(109.*u69-ph69)+.12*sin(217.*u69+ph69);
   float sun69=exp(-4.8*abs(u69-.14))+.36*exp(-9.*abs(u69-.64));
   float lit69=sun69*(.21+1.72*fan69*fan69)*smoothstep(.03,.72,st.y);
   vec3 depth69=mix(vec3(.73,.85,.95),vec3(.97,1.08,1.025),smoothstep(.16,.72,st.y));
   rgb=mix(rgb,rgb*depth69+vec3(.054,.125,.128)*lit69+vec3(.0,.026,.024)*smoothstep(.04,.4,st.y),reef69);
   
float shelf=(1.-smoothstep(.13,.305,st.y))*bed;
rgb+=shelf*(vec3(.008,.038,.042)+rgb*vec3(.43,.32,.14));

 if(depth7110>.5){
   float path=1.-smoothstep(.04,.97,st.y);
   float fall=exp(-2.42*path);
   float ribbons=smoothstep(.34,.91,fan69);
   float source=exp(-3.4*abs(u69-.12));
   float shafts=source*(.19+1.54*ribbons)*fall;
   rgb*=mix(vec3(.77,.85,.94),vec3(.97,1.,1.),fall);
   rgb+=vec3(.121,.214,.219)*shafts*(1.-rgb);
   rgb=mix(rgb,vec3(.018,.142,.223),.16*path*path);
 }
 gl_FragColor=vec4(pow(rgb,vec3(2.2)),x*y);
 }`});
 const mesh=new T.Mesh(geom,mat);mesh.name='outside561';mesh.renderOrder=-2;
 ocean.name='outside561';ocean.raycast=T.Mesh.prototype.raycast;
 scene.add(mesh);
 return {point,mesh};
})();
scene.getObjectByName('83c7d2').raycast=()=>{};





// Viewed from below. Keep points in world space so the swell, surface
// detail and light travel together across the skylight and the front arch.
const surface5622=(()=>{
 const geo=new T.RingGeometry(1,48,512,160);
 const mat=new T.ShaderMaterial({
   side:T.BackSide,transparent:true,depthWrite:false,
   uniforms:{tWater:pulse52},
   vertexShader:`
   uniform float tWater;
   varying vec3 seaPos;
   varying vec2 parcel, slope;
   varying float swell;
   void wave(in vec2 dir,in float lengthM,in float amp,in float phase,in float rate,
             inout vec3 offset,inout vec2 grad){
      float k=6.2831853/lengthM;
      vec2 axis=normalize(dir);
      float phi=k*dot(position.xy,axis)-sqrt(9.81*k)*rate*tWater+phase;
      float s=sin(phi),c=cos(phi);
      offset.z+=amp*s;
      offset.xy+=.14*amp*c*axis;
      grad+=k*amp*c*axis;
   }
   void main(){
      vec3 dp=vec3(0.);
      vec2 g=vec2(0.);
      wave(vec2(.29,1.), 9.7,.121,1.52,.56,dp,g);
      wave(vec2(-.72,-1.), 7.6,.086,2.74,.58,dp,g);
      wave(vec2(-.34,1.), 5.2,.065,4.08,.49,dp,g);
      wave(vec2(.20,-1.), 4.1,.043,1.26,.51,dp,g);
      wave(vec2(1.,.47), 3.2,.034,5.28,.44,dp,g);
      wave(vec2(-1.,.11), 2.7,.024,.32,.46,dp,g);
      wave(vec2(-.63,.77), 2.1,.018,4.56,.40,dp,g);
      wave(vec2(.47,-1.), 1.8,.012,1.93,.43,dp,g);
      float fade=1.-smoothstep(23.,43.,distance(cameraPosition.xy,position.xy));
      slope=g*fade;
      swell=dp.z*fade;
      parcel=position.xy;
      seaPos=vec3(position.xy,11.)+dp*fade;
      gl_Position=projectionMatrix*viewMatrix*vec4(seaPos,1.);
   }`,
   fragmentShader:water52+`
   varying vec3 seaPos;
   varying vec2 parcel,slope;
   varying float swell;
   void main(){
     vec3 d=normalize(seaPos-cameraPosition);
     float mask=smoothstep(.157,.316,d.z)*(1.-smoothstep(39.,46.,length(parcel)));
     if(mask<.001)discard;
     vec3 N=normalize(vec3(-slope,1.));
     float tilt=dot(N.xy,normalize(d.xy+vec2(.0001)));
     float sun=pow(max(0.,dot(d,normalize(vec3(-.74,.91,.61)))),7.);
     float scatter=smoothstep(.135,.56,d.z);
     // Detail belongs to each water parcel. Phase oscillation replaces UV advection.
     vec2 q=parcel*vec2(.62,.94);
     q+=.73*vec2(seaNoise(q*.49),seaNoise(q*.64+11.));
     float bend=sin(tWater*1.56+1.24*parcel.y+.72*parcel.x)*.52
               +sin(tWater*1.15-1.58*parcel.y+.35*parcel.x)*.48;
     q+=vec2(.09*N.x,.24*N.y+.035*bend);
     float b=ripples(q);
     float n=ripples(q+vec2(.025*N.x,.091+.014*bend))-b;
     float glint=smoothstep(.059,.312,n+.056*(b-.8)+.088*sun+.122*tilt+.015*bend);
     vec3 surface=mix(vec3(.028,.17,.28),vec3(.08,.36,.53),scatter);
     surface+=vec3(.085,.185,.24)*(b-.82+.56*tilt+.25*swell)+sun*vec3(.175,.217,.235);
     surface+=vec3(.69,.75,.8)*glint*(.16+.61*sun+.16*scatter);
     surface+=(rand52(gl_FragCoord.xy)-.5)*.0035;
     gl_FragColor=vec4(pow(max(surface,vec3(.001)),vec3(2.2)),mask);
   }`});
 const mesh=new T.Mesh(geo,mat);
 mesh.frustumCulled=false;mesh.renderOrder=-3;mesh.raycast=()=>{};
 mesh.name='Swell5622';scene.add(mesh);return mesh;
})();
const floorLight=new T.TextureLoader().load(paths156['assets/sea-5-df54c56b64f3fa8f.png'],()=>{window.floorReady=true;render()});floorLight.colorSpace=T.SRGBColorSpace;
const deskLight=new T.TextureLoader().load(paths156['assets/sea-6-2181013cf5396ab3.png'],()=>{window.ready49=true;render()});deskLight.colorSpace=T.SRGBColorSpace;
document.querySelector('#aoSwitch').title='增强物体接触处与缝隙的暗部，关闭后保留主桌烘焙光照和灯光投影';
const composer=new EffectComposer(r),ao=new N8AOPass(scene,cam,innerWidth,innerHeight);
composer.addPass(ao);const fx=new ShaderPass(FXAAShader);
const toneSea14=window.toneSea14={value:1};const grade705=window.grade705={value:1};

const lens7110={value:1},basis7110={value:new T.Matrix4()},eye7110={value:new T.Vector3()};
Object.assign(fx.material.uniforms,{toneSea14,grade705,lens7110,basis7110,eye7110});
fx.material.fragmentShader='uniform mat4 basis7110;uniform vec3 eye7110;uniform float toneSea14,lens7110,grade705;\n'+fx.material.fragmentShader.replace(/void\s+main\s*\(/,'void original705(')+`
void main(){
 original705();
 vec3 src=gl_FragColor.rgb;
 if(lens7110>.5){
  vec3 dir=normalize((basis7110*vec4(vUv*2.-1.,1.,1.)).xyz);
  float ty=(3.85-eye7110.y)/max(.001,dir.y);
  float tz=(3.11-eye7110.z)/max(.001,dir.z);
  vec3 hit=eye7110+dir*ty;
  vec2 radial=(hit.xz-vec2(.98,1.92))*vec2(1.16,1.);
  float arc=1.-smoothstep(.91,1.11,length(radial));
  float lip=smoothstep(.70,.98,length(radial))*arc*smoothstep(.86,1.28,hit.x);
  float roof=smoothstep(.03,.32,dir.z)*smoothstep(-.15,.34,ty-tz);
  float oblique=1.-clamp(dir.z,0.,1.);
  vec2 offset=(vUv-.5)*(.0036*roof*oblique)+vec2(radial.x,radial.y)*.0029*lip;
  src=mix(src,texture2D(tDiffuse,clamp(vUv+offset,.001,.999)).rgb,.65*max(roof,lip));
  src*=1.-.085*lip-.08*roof*oblique;
  src+=vec3(.009,.027,.033)*(lip+.42*roof*oblique);
 }
 float y=dot(src,vec3(.2126,.7152,.0722));
 float low=1.-smoothstep(.12,.62,y);
 float bright=smoothstep(.43,.88,y);
 vec3 sea=src*mix(vec3(1.02,.986,1.),vec3(.65,.73,.86),low);
 sea+=vec3(.058,.05,.033)*bright*(1.-src);
 sea+=vec3(.005,.009,.013)*exp(-16.*y);
 gl_FragColor.rgb=mix(src,sea,grade705);
 if(toneSea14>.5){
   vec3 c14=gl_FragColor.rgb;
   float m14=smoothstep(.06,.38,y)*(1.-smoothstep(.47,.85,y));
   c14*=vec3(.976,1.023,.984)+vec3(.018,.043,.026)*m14;
   c14+=vec3(.001,.004,.008)*(1.-smoothstep(.01,.15,y));
   vec3 peak14=max(c14-.76,vec3(0.));
   gl_FragColor.rgb=c14-peak14+peak14/(1.+1.68*peak14);
 }
}`;
composer.addPass(fx);ao.configuration.gammaCorrection=true;ao.configuration.halfRes=innerWidth*innerHeight*density60()**2>1750000;ao.configuration.aoRadius=.18;ao.configuration.distanceFalloff=.32;ao.configuration.intensity=3.1;ao.configuration.aoSamples=20;ao.configuration.denoiseSamples=6;
let enabled=true;document.querySelector('#aoSwitch').onclick=()=>{enabled=!enabled;ao.configuration.intensity=enabled?3.1:0;document.querySelector('#aoSwitch').textContent='接触阴影　'+(enabled?'开':'关');render()};
const pm=new T.PMREMGenerator(r);scene.environment=pm.fromScene(new RoomEnvironment(),.032).texture;pm.dispose();
for(let o of scene.children)if(o.material?.isMeshStandardMaterial)o.material.envMapIntensity=.095;
ocean.material.fragmentShader=ocean.material.fragmentShader.replace('vec4(col,1.)','vec4(pow(col,vec3(2.2)),1.)');ocean.material.needsUpdate=true;
const raw=take153(1);
new GLTFLoader().parse(raw.buffer,'',data=>{
data.scene.traverse(o=>{if(!o.isMesh)return;
let n=o.material.name,old=scene.getObjectByName(n),m=o.material;console.log(o.name,n,!!m.map,!!m.normalMap,!!m.roughnessMap);
if(!old)throw Error(n);old.visible=false;o.name=n;
o.receiveShadow=o.castShadow=true;m.envMapIntensity=.10;m.color.set(n==='b3aba0'?'#c58a62':'#ec956b');m.roughness=.98;
m.normalScale.set(.36,.36);m.map.anisotropy=8;
m.onBeforeCompile=s=>{s.uniforms.link59=link59;s.uniforms.tWater=pulse52;s.fragmentShader=shader59+s.fragmentShader;s.vertexShader='varying vec3 ws;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nws=(modelMatrix*vec4(position,1.)).xyz;');
s.fragmentShader='varying vec3 ws;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
vec3 wave59=tide59(ws);
float floor591=link59*(1.-smoothstep(.06,.18,ws.z));
float u591=tWater*1.4;
vec2 drift591=vec2(.242*sin(.39*u591+ws.y*.48)+.064*sin(.72*u591+ws.x*.8),.147*sin(.46*u591+ws.x*.74+.8));
vec2 p46=ws.xy+ws.z*.4+link59*wave59.xy+floor591*(drift591+.36*wave59.xy);
float x46=p46.x*6.+sin(p46.y*4.3)+sin(p46.x*5.2+p46.y*2.);
float z46=sin(x46)+sin(p46.y*7.+cos(x46*.71))+sin(p46.x*3.-p46.y*6.);

float lane60=(ws.x+2.42675+(ws.y+5.8)*.387864)/.24;
float width60=max(.008,fwidth(lane60));
float seam60=1.-smoothstep(.0,.012+width60*.65,abs(fract(lane60+.5)-.5));
diffuseColor.rgb*=1.-.36*seam60*min(1.,.026/width60)*(1.-smoothstep(.05,.10,ws.z));
diffuseColor.rgb=pow(diffuseColor.rgb,vec3(1.12))*1.36*spill59(ws,wave59);diffuseColor.rgb*=1.+vec3(2.7,3.45,4.4)*(1.+floor591*(.09+.16*sin(u591*.63+ws.x*1.9-ws.y)))*exp(-abs(z46)*2.75)*exp(-(.58-.139*floor591)*dot(p46-vec2(.65,.4),p46-vec2(.65,.4)));
`);if(n==='ac8363'||n==='b3aba0'){
s.uniforms.bakedDesk={value:n==='ac8363'?deskLight:floorLight};
s.fragmentShader='uniform sampler2D bakedDesk;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
vec2 delta49=ws.xy-vec2(-1.375,-1.649);
vec2 uv49=vec2(dot(delta49,vec2(.929,.370)),dot(delta49,vec2(-.370,.929)))/7.+vec2(1.6/7.);if(ws.z<.1)uv49=ws.xy/12.+.5;
vec3 light49=texture2D(bakedDesk,uv49).rgb;
vec3 surface49=diffuseColor.rgb*(light49*2.15+.115)+reflectedLight.directSpecular*.64+reflectedLight.indirectSpecular;
outgoingLight=mix(outgoingLight,surface49,ws.z<.1?.62:.89*smoothstep(.814,.820,ws.z));
#include <opaque_fragment>`);
}
};});scene.add(data.scene);r.shadowMap.needsUpdate=true;render();window.loaded46=true},console.error);



// Skeleton and trajectory are baked by rig5642.py and course565.py. Bone matrices are column-major.
function bindSwimmer(whale){
 const raw=take153(2);
 const [joints,count,frames,fps]=new Uint32Array(raw.buffer,0,4);
 const pivot=new V().fromArray(new Float32Array(raw.buffer,16,3));
 const road=new Float32Array(raw.buffer,32,6*(60*fps+1));
 const stride=joints*16, poses=new Float32Array(raw.buffer,32+road.byteLength,stride*(frames+1));
 const weights=new Uint8Array(raw.buffer,poses.byteOffset+poses.byteLength);
 if(count!==whale.geometry.attributes.position.count||weights.length!==count*3)throw Error('Swim rig mismatch');
 whale.geometry.setAttribute('links',new T.BufferAttribute(weights,3));
 const palette=new Float32Array(stride);
 whale.material.uniforms.boneSwim={value:palette};
 whale.geometry.computeBoundingSphere();whale.geometry.boundingSphere.radius+=2;
 const bar=document.createElement('div');
 bar.id='swim564';bar.innerHTML='<button type="button" id="pause564" title="暂停或继续鲸鱼游动（P）">暂停鲸鱼</button><input type="range" min="0" max="60" step=".05" value="0" aria-label="鲸鱼游动进度，秒"><button type="button" id="reset564" title="鲸鱼回到初始位置（G）">重播</button>';
 document.body.appendChild(bar);
 const range=bar.querySelector('input'),pause=bar.firstChild,reset=bar.lastChild;
 let elapsed=36.9,prev=0,frozen=false,dragging=false,manual=false,hidden=false;
 const travel=new V(),rotation=new T.Euler(0,0,0,'ZYX');
 function freeze(state){
   frozen=state;pause.textContent=state?'继续游动':'暂停鲸鱼';
   pause.setAttribute('aria-pressed',String(state))
 }
  // The desk looks almost parallel to the glass. Dissolve far out in the
 // water before the course wraps, using a depth prepass for overlapping fins.
 whale.material.uniforms.waterVisibility={value:1};
 whale.material.fragmentShader='uniform float waterVisibility;\n'+whale.material.fragmentShader.replace('col),vec3(2.2)),1.);','col),vec3(2.2)),waterVisibility);');
 const zSkin=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,colorWrite:false,depthWrite:true,uniforms:whale.material.uniforms,vertexShader:whale.material.vertexShader,fragmentShader:'void main(){gl_FragColor=vec4(0.);}'});
 zSkin.forceSinglePass=true;
 const depthHull=new T.Mesh(whale.geometry,zSkin);depthHull.visible=false;depthHull.raycast=()=>{};depthHull.renderOrder=-1.5;
 whale.add(depthHull);whale.renderOrder=-1;
 whale.material.forceSinglePass=true;
 function pose(t){
   window.whaleClock717=t;const fog=1-T.MathUtils.smoothstep(t,24.8,27.0)+T.MathUtils.smoothstep(t,36.9,42.0);
   const far=fog<1;
   whale.material.uniforms.waterVisibility.value=fog;
   if(whale.material.transparent!==far){whale.material.transparent=far;whale.material.needsUpdate=true}
   depthHull.visible=far&&fog>0;
   whale.material.visible=fog>0;
   const u=(t%60)*fps,k=Math.floor(u),a=u-k;
   const i=(k%frames)*stride;
   for(let j=0;j<stride;j++)palette[j]=poses[i+j]*(1-a)+poses[i+stride+j]*a;
   // Never interpolate between the two ends of the off-camera path.
   const at=d=>road[k*6+d]*(1-a)+road[(k+(k===33*fps-1?0:1))*6+d]*a;
   whale.quaternion.setFromEuler(rotation.set(at(5),at(3),at(4)));
   whale.position.copy(pivot).applyQuaternion(whale.quaternion).negate().add(pivot).add(travel.set(at(0),at(1),at(2)));
   if(!dragging&&!manual)range.value=String(t%60);
 }
 function update(){
   const now=pulse52.value;
   const active=whale.visible&&photo.style.display==='none';
   if(parent.shown154&&!hidden&&!frozen&&!dragging&&!manual&&active)elapsed=(elapsed+Math.max(0,now-prev))%60;
   hidden=!active;prev=now;bar.hidden=hidden;
   if(active){pose(elapsed);const label=!play52?'开启动态':frozen?'继续游动':'暂停鲸鱼';if(pause.textContent!==label)pause.textContent=label}
 }
 const jump=document.createElement('button');jump.id='return565';jump.textContent='看游入';jump.title='从右侧深海游入（J）';bar.append(jump);
 jump.onclick=()=>{freeze(false);manual=true;elapsed=36.9;range.value=elapsed;if(!play52)waterBtn.click();render();manual=false};
 const release=()=>{dragging=false;prev=pulse52.value};
 range.onpointerdown=()=>{dragging=true};range.onpointerup=release;range.onpointercancel=release;
 range.onlostpointercapture=release;range.onblur=release;
 range.oninput=()=>{manual=true;elapsed=Number(range.value)%60;render();manual=false};
 pause.onclick=()=>{if(!play52){freeze(false);waterBtn.click();return}freeze(!frozen);prev=pulse52.value;render()};
 reset.onclick=()=>{elapsed=0;freeze(false);manual=true;range.value='0';render();manual=false};
 addEventListener('keydown',e=>{
   if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||bar.hidden)return;
   if(e.key.toLowerCase()==='j')jump.click();
   if(e.key.toLowerCase()==='p')pause.click();
   if(e.key.toLowerCase()==='g')reset.click();
 });
 const mode=document.createElement('button');
 mode.id='light566';mode.type='button';mode.title='在同一机位切换 V5.6.6 与 V5.6.5 的鲸鱼光影（L）';
 const use=whale.material.uniforms.use566;
 function label566(){
   mode.textContent=use.value?'新光影':'旧光影';
   mode.setAttribute('aria-pressed',String(!!use.value));
 }
 label566();bar.append(mode);
 mode.onclick=()=>{use.value=1-use.value;label566();render()};
 addEventListener('keydown',e=>{
   if(!bar.hidden&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&e.key.toLowerCase()==='l')mode.click();
 });

 pose(0);return {update,get seconds(){return elapsed},get frozen(){return frozen}};
}
// 5.6.4 • Skinning. Source UVs are vertex attributes and stay on the animal.
const humpback563=(()=>{
 const arr=take153(3);
 const [nv,nt]=new Uint32Array(arr.buffer,0,2);
 const g=new T.BufferGeometry(),buf=new T.InterleavedBuffer(new Float32Array(arr.buffer,8,nv*10),10);
 for(const [nm,n,off] of [['position',3,0],['normal',3,3],['uv',2,6],['part',1,8],['along',1,9]])g.setAttribute(nm,new T.InterleavedBufferAttribute(buf,n,off));
 g.setIndex(new T.BufferAttribute(new Uint32Array(arr.buffer,8+40*nv,nt*3),1));
 const src=document.querySelector('#photo');
 const skin=new T.Texture(src);skin.anisotropy=8;
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{depth7110,fin942:window.fin942={value:1},detail693:window.detail693={value:1},reef69,map563:{value:skin},tWater:pulse52,environment566:projection541.mesh.material.uniforms.mapB,fit566:projection541.mesh.material.uniforms.fit55,anchor566:{value:new V(...views[0][0])},use566:{value:1}},
 vertexShader:`
 attribute float part,along;attribute vec3 links;uniform mat4 boneSwim[15];
 varying vec3 wp,nn;
 varying vec2 pigment;
 varying float piece,lengthU;
 void main(){
  float blendW=links.z/255.;
  mat4 transform=modelMatrix*(boneSwim[int(links.x)]*(1.-blendW)+boneSwim[int(links.y)]*blendW);
  vec4 P=transform*vec4(position,1.);
  wp=P.xyz;nn=mat3(transform)*normal;piece=part;lengthU=along; pigment=uv;
  gl_Position=projectionMatrix*viewMatrix*P;
 }`,
 fragmentShader:water52+`
 // Water columns in metres. Match the dome projection used by plate5622.js.
uniform sampler2D environment566;
uniform vec2 fit566;
uniform float use566;
uniform vec3 anchor566;
vec3 scatter566(vec3 ray){
  vec3 offset=cameraPosition-anchor566;
  float b=dot(ray,offset);
  vec3 d=normalize(offset+ray*(sqrt(b*b+43.5*43.5-dot(offset,offset))-b));
  float theta=atan(d.x,d.y);
  float mid=clamp(theta,atan(-1.02),atan(.03));
  float base=tan(mid);
  float sx=base+(theta-mid)*(1.+base*base);
  float sz=d.z*sqrt((1.+base*base)/max(.001,1.-d.z*d.z));
  vec2 uv=vec2((sx+.55)/1.68,(sz+.012)/.70)+.5;
  vec2 edge=min(uv,1.-uv);
  float strength=smoothstep(.008,.128,edge.x)*smoothstep(.02,.21,edge.y);
  vec2 q=clamp((uv-.5)*fit566+.5,.025,.975);
  // Gather over an angular patch, so rocks and weeds can't print onto the animal.
  vec2 h=vec2(.010,.017);
  vec3 env=.25*(texture2D(environment566,q+h).rgb+texture2D(environment566,q-h).rgb+
                texture2D(environment566,q+h*vec2(1.,-1.)).rgb+texture2D(environment566,q-h*vec2(1.,-1.)).rgb);
  vec3 water=mix(vec3(.012,.135,.229),vec3(.04,.265,.41),smoothstep(-.32,.32,ray.z));
  return mix(water,clamp(env,vec3(.008,.095,.17),vec3(.35,.62,.78)),strength*.88);
}
// First order area change of the refracted light footprint from the surface Hessian.
// xx, xy, yy are accumulated from the actual waves of the glass roof.
void curve566(vec2 dir,float wavelength,float amp,float phase,float rate,vec2 q,inout vec3 H){
  float k=6.2831853/wavelength;
  vec2 axis=normalize(dir);
  float s=sin(k*dot(q,axis)-sqrt(9.81*k)*rate*tWater+phase);
  H+=k*k*amp*s*vec3(axis.x*axis.x,axis.x*axis.y,axis.y*axis.y);
}
float focus566(vec2 q,float depth){
  vec3 H=vec3(0.);
  curve566(vec2(.29,1.), 9.7,.121,1.52,.56,q,H);
  curve566(vec2(-.72,-1.), 7.6,.086,2.74,.58,q,H);
  curve566(vec2(-.34,1.), 5.2,.065,4.08,.49,q,H);
  curve566(vec2(.20,-1.), 4.1,.043,1.26,.51,q,H);
  curve566(vec2(1.,.47), 3.2,.034,5.28,.44,q,H);
  curve566(vec2(-1.,.11), 2.7,.024,.32,.46,q,H);
  curve566(vec2(-.63,.77), 2.1,.018,4.56,.40,q,H);
  curve566(vec2(.47,-1.), 1.8,.012,1.93,.43,q,H);
  H*=.245*depth;
  float area=(1.-H.x)*(1.-H.z)-H.y*H.y;
  float blur=.105+min(.18,.53*fwidth(area));
  return blur*blur/(area*area+blur*blur)+.29*(1.-smoothstep(.04,.95,abs(area)));
}

uniform float depth7110,fin942,detail693,reef69;uniform sampler2D map563;
 varying vec3 wp,nn;
 varying vec2 pigment;
 varying float piece,lengthU;
 void main(){
   vec3 v=normalize(cameraPosition-wp),n=normalize(nn);if(dot(n,v)<0.)n=-n;
   vec3 albedo=texture2D(map563,pigment).rgb;
   vec2 xy=vec2(pigment.x*2944.-140.,(1.-pigment.y)*1648.-240.);
   vec2 p=wp.xz+.35*wp.y;
   float mottled=seaNoise(4.*p)+.5*seaNoise(13.*p)+.22*seaNoise(39.*p)-.86;
   float facing=max(.0,dot(v,n));
   vec3 l=normalize(vec3(-.43,.19,.88));
   float light=smoothstep(-.16,.93,dot(n,l));
   float rim=pow(1.-facing,3.5)*smoothstep(.08,.85,n.z);
   vec2 sunuv=wp.xy+vec2(-.48,.27)*(11.-wp.z);
   float rays=seaNoise(sunuv*.61+vec2(.065*tWater,0.))+.39*seaNoise(sunuv*1.37+vec2(0.,.119*tWater));
   float caustic=smoothstep(.83,1.25,rays);
   if(piece<1.5){
     // Restore ventral pigment behind the near flipper as parallax exposes it.
     float shadow=smoothstep(323.,362.,xy.y)*(1.-smoothstep(62.,83.,abs(xy.x-(818.+.93*(xy.y-330.)))));
     float pleat=.5+.5*cos(.79*(xy.y-.26*xy.x));
     vec3 under=vec3(.044,.088,.128)+vec3(.026,.044,.05)*(pleat+mottled);
     albedo=mix(albedo,under,shadow*.92);
   }
   if(abs(piece-2.)<.5 && xy.y>441.)albedo=mix(albedo,min(albedo,vec3(.115,.158,.219)),smoothstep(441.,477.,xy.y));
   if(abs(piece-3.)<.5)albedo=vec3(.076,.148,.212)*(.88+.38*mottled+.16*facing);
   if(piece>4.5 && piece<6.5)albedo=mix(albedo,vec3(.057,.104,.146)*(.7+.35*facing+.18*mottled),.56);
   if(piece>4.5 && piece<6.5)albedo*=.93+.076*lengthU+.15*(seaNoise(xy*.52)-.5)+.125*(seaNoise(xy*1.71)-.5);
   if(piece<1.5)albedo=mix(albedo,min(albedo,vec3(.21,.29,.37)),smoothstep(1134.,1207.,xy.x));
   vec3 col=albedo*(vec3(.84,.97,1.045)+.054*mottled+light*.06);
   col+=vec3(.036,.073,.099)*(light*(.28+caustic)+rim*.92);
   col+=vec3(.012,.026,.042)*smoothstep(-.4,.5,n.z);
   vec2 ca=wp.xy*vec2(1.3,2.1)+wp.z*.35;
   float noiseLens=seaNoise(ca*1.1+.28*seaNoise(ca*1.8+.05*tWater)+.036*tWater);
   float causticLine=1.-smoothstep(.0,.073,abs(noiseLens-.49));
   col+=vec3(.092,.123,.144)*causticLine*light*(.13+.87*caustic)*smoothstep(.1,.75,n.z);
   col+=vec3(.059,.08,.091)*smoothstep(.58,.98,n.z)*(.20+.80*caustic);
   // Skylight rim follows the actual crown of the ridge and tapers at the stock.
   if(piece<1.5){
     float k=smoothstep(1010.,1105.,xy.x)*(1.-smoothstep(1285.,1325.,xy.x));
     col+=vec3(.14,.195,.221)*k*pow(1.-clamp(facing,0.,1.),6.)*smoothstep(.15,.7,n.z);
   }
   float dist=length(cameraPosition-wp);
   vec3 trans=exp(-max(0.,dist-7.)*vec3(.033,.019,.014));
   vec3 fog=vec3(.015,.218,.336)+.28*vec3(.18,.27,.32)*max(n.z,0.);
   col=col*trans+fog*(1.-trans);
   if(use566>.5){
     // Work in the same display-referred space as the source photograph.
     float depth=max(1.,11.-wp.z);
     float waterPath=max(.1,dist-dot(cameraPosition,v)-4.);
     float farMix=smoothstep(12.,24.,.48*waterPath+.52*(wp.y-3.));
     vec3 base=albedo;
     // Soften the projected skin detail in the distance, not the silhouette.
     if(piece<1.5){
       float chin=(1.-smoothstep(136.,215.,xy.x))*smoothstep(85.,102.,xy.y);
       float drop=1.-smoothstep(12.,32.,abs(xy.x-84.));
       base=mix(base,vec3(.052,.097,.143)*(.95+.12*mottled+.10*seaNoise(.19*xy)),chin*drop);
       float throat=smoothstep(120.,260.,xy.x)*(1.-smoothstep(880.,1030.,xy.x))*
          smoothstep(56.,116.,xy.y-.305*xy.x);
       base+=vec3(.010,.018,.022)*throat*(.75+.25*cos(.70*(xy.y-.34*xy.x)));
       base=mix(base,min(base,vec3(.135,.22,.32)),smoothstep(395.,457.,xy.y)*smoothstep(820.,960.,xy.x));
     }
     float farFin=1.-smoothstep(.05,.45,abs(piece-3.));
     float nearFin=1.-smoothstep(.05,.45,abs(piece-2.));
     base=mix(base,vec3(.066,.129,.190)*(.80+.24*facing+.12*mottled+.15*seaNoise(.31*xy)),farFin);
     base=mix(base,min(base,vec3(.11,.171,.23)),nearFin*smoothstep(337.,394.,xy.y));
     vec2 q=sunuv;
     float lens=focus566(q,depth);
     float gate=.30+.70*smoothstep(.43,1.15,rays);
     float tailFade=1.-.62*smoothstep(1120.,1290.,xy.x);
     float lit=smoothstep(.04,.88,dot(n,l))*smoothstep(-.24,.65,n.z);
     float shaft=pow(max(0.,dot(-v,normalize(vec3(-.89,1.,.35)))),10.);
     float column=seaNoise(vec2(atan(-v.x+.48*v.z,-v.y-.27*v.z)*36.,.074*tWater));
     float beam=shaft*(.23+column*.77)*smoothstep(-.15,.23,-v.z);
     vec3 pigmentLit=base*(vec3(.91,1.,1.034)+.041*mottled+.105*light);
     pigmentLit+=vec3(.045,.085,.113)*light*(.19+.78*gate);
     pigmentLit+=vec3(.079,.135,.179)*tailFade*rim*(.36+.64*gate);
     pigmentLit+=vec3(.061,.082,.092)*tailFade*lit*(.17+.83*gate);
     pigmentLit+=vec3(.32,.425,.49)*tailFade*lit*gate*lens*exp(-.042*depth);
     pigmentLit+=vec3(.019,.042,.053)*tailFade*smoothstep(.0,.82,n.z);
     float optical=waterPath*.012+pow(max(0.,waterPath-10.)*.048,2.)+.18*farFin+1.36*farMix;
     pigmentLit+=farFin*vec3(.014,.029,.037)*(.35+.65*facing+.34*sin(33.*lengthU+2.*mottled));
     
 pigmentLit+=reef69*(vec3(.29,.46,.43)*tailFade*lit*gate*lens+vec3(.026,.063,.064)*lit*gate);
 optical+=reef69*.47*(1.-smoothstep(.0,1.,tailFade)) + reef69*.32*smoothstep(770.,1280.,xy.x);
 
 if(detail693>.5){
   vec2 texel=1./vec2(2944.,1648.);
   vec2 along=vec2(.95,-.31)*texel;
   vec2 across=vec2(.31,.95)*texel;
   vec3 blur=.25*(texture2D(map563,pigment+along*2.).rgb+texture2D(map563,pigment-along*2.).rgb+texture2D(map563,pigment+across*3.).rgb+texture2D(map563,pigment-across*3.).rgb);
   float relief=clamp(dot(texture2D(map563,pigment).rgb-blur,vec3(.22,.63,.15)),-.055,.055);
   float ventral=(1.-step(1.5,piece))*smoothstep(90.,225.,xy.x)*(1.-smoothstep(735.,980.,xy.x))*smoothstep(38.,101.,xy.y-.31*xy.x);
   float fin=nearFin*smoothstep(308.,423.,xy.y)+.44*farFin;
   vec2 skin=vec2(xy.x+.24*xy.y,xy.y-.27*xy.x);
   float grain=seaNoise(skin*vec2(.125,.32))-.5;
   float patina693=seaNoise(skin*.039+.46*grain);
   
   float fade942=fin942*(nearFin*smoothstep(313.,408.,xy.y)+.33*farFin);
   float flecks=smoothstep(.67,.91,patina693+.32*grain)*(1.-.83*fade942);
   relief*=1.-.43*fade942;
   float wrap=.35+.65*smoothstep(-.66,.58,n.z);
   float mask=tailFade*(1.-farMix);
   vec3 detail=vec3(.83,.99,1.)*relief*(.44+.52*ventral+.11*nearFin);
   detail+=vec3(.048,.066,.075)*wrap*(grain*.64+flecks*.86+(patina693-.5)*.61);
   detail+=vec3(.033,.057,.068)*ventral*(.73+.33*patina693);
   detail+=vec3(.051,.089,.108)*fin*(.35+.54*patina693*(1.-.62*fade942)+.64*flecks+.75*pow(1.-min(facing,1.),2.));
   float sheen=pow(max(0.,dot(n,normalize(l+v))),13.)*(.52+.48*patina693);
   detail+=vec3(.085,.128,.144)*gate*sheen+vec3(.064,.104,.119)*lit*lens*(.35+.65*gate);
   pigmentLit+=detail*mask*(1.-smoothstep(.51,.89,pigmentLit.g));
 }
 
 float limb942=fin942*nearFin*smoothstep(320.,418.,xy.y);
 float peak942=max(0.,pigmentLit.g-.178);
 float ratio942=(.178+peak942/(1.+7.*peak942))/max(.178,pigmentLit.g);
 pigmentLit=mix(pigmentLit,pigmentLit*ratio942*vec3(.91,.98,1.01),limb942);
 vec3 transmission=exp(-vec3(1.37,1.03,.91)*optical);
     vec3 ambient=scatter566(-v);
     col=mix(ambient+reef69*vec3(.0,.063,.048),pigmentLit,transmission);
     
 if(depth7110>.5){
   float edge=pow(1.-clamp(dot(n,v),0.,1.),2.6);
   float facing=smoothstep(-.18,.72,dot(n,normalize(vec3(-.52,-.13,1.))));
   float reach=exp(-.045*waterPath)*(1.-.68*farMix);
   col+=vec3(.20,.335,.38)*edge*facing*reach*(.61+.39*gate)*(1.-col);
   col+=vec3(.046,.092,.104)*beam*reach;
   col=mix(col,ambient,.13*farMix);
 }
 col+=vec3(.062,.105,.134)*beam*(.32+.68*smoothstep(.0,15.,waterPath))*(1.-.8*farMix);
   }



   gl_FragColor=vec4(pow(max(vec3(.001),col),vec3(2.2)),1.);
 }`});
 const whale=new T.Mesh(g,m);whale.name='outside561';whale.visible=false;scene.add(whale);
 const raycast=T.Mesh.prototype.raycast;
 whale.raycast=function(ray,hits){if(this.visible)raycast.call(this,ray,hits)};
 let on=true,masked=false;
 
 const toggle60=document.createElement('button');toggle60.id='whale60';toggle60.title='显示或隐藏鲸鱼（W）';
 document.querySelector('header').append(toggle60);
 function apply(){
   whale.visible=!!window.whaleReady&&on&&!masked;
   toggle60.disabled=masked;toggle60.textContent='鲸鱼　'+(whale.visible?'开':'关');
   toggle60.setAttribute('aria-pressed',String(whale.visible))
 }
 toggle60.onclick=()=>{on=!on;apply();render()};

 function ready(){skin.needsUpdate=true;window.whaleReady=true;apply();render()}
 if(src.complete&&src.naturalWidth)queueMicrotask(ready);else src.addEventListener('load',ready,{once:true});
 addEventListener('keydown',e=>{if(e.key.toLowerCase()==='w'&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!masked){on=!on;apply();render()}});
 return {mesh:whale,swim:bindSwimmer(whale),mask(value){masked=value;apply()}};
})();

// All local files are decoded by this browser and revoked on reset.
// One repeatable pulse sequence shared by the realtime meshes and Blender.
// Coordinates are in bell radii, +Z points in the direction of propulsion.
function medusa57(){
 const {sin,cos,sqrt,PI,exp,pow}=Math,TAU=PI*2,indices=[],attrs=[],groups=[];
 let output=[],offset=0,first=true;
 function point(x,y,z,part,u,v,s){
   if(first)attrs.push(part,u,v,s);
   output[offset++]=x;output[offset++]=y;output[offset++]=z;
 }
 function patch(n,m,label,fn){
   const base=offset/3,begin=indices.length;
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
     fn(i/n,j/m,i,j);
     if(first&&i&&j){const k=base+j*(n+1)+i;indices.push(k-n-2,k-n-1,k,k-n-2,k,k-1)}
   }
   if(first)groups.push([label,base,offset/3,begin,indices.length]);
 }
 function stroke(x){
   // Short power stroke, longer elastic refill.
   const a=TAU*(x-Math.floor(x));
   return pow(.5-.5*cos(a+.46*(1.-cos(a))),1.72);
 }
 function bake(time){
   offset=0;
   const q=3*time,beat=stroke(q),edge=stroke(q-.071),b=TAU*time;
   const wave=a=>.024*cos(16*a+.25*sin(4*a))+.017*cos(8*a)+.012*sin(5*a+b);
   const rimZ=a=>wave(a)-.14*edge+.022*sin(3*a+b);
   const rimR=a=>(.958-.245*edge+.019*sin(TAU*q-.65))*(1+.014*sin(8*a)+.021*cos(4*a+b));
   patch(80,22,'Bell',(u,v)=>{
     let a=u*TAU,theta=.003+v*1.745,k=pow(v,3);
     let r=sin(theta)*(1-.123*beat+(rimR(a)/sin(1.748)-1+.123*beat)*k);
     let z=(cos(theta)-cos(1.748))*(.619+.10*beat)+k*rimZ(a);
     point(r*cos(a),r*sin(a),z,0,u,v,0);
   });
   patch(80,6,'Margin',(u,v)=>{
     let a=TAU*u,w=TAU*v,r=rimR(a)+.018*cos(w);
     point(r*cos(a),r*sin(a),rimZ(a)+.016*sin(w),1,u,v,0);
   });
   patch(48,10,'Subumbrella',(u,v)=>{
     const a=u*TAU,r=(.79-.18*edge)*v+.002;
     point(r*cos(a),r*sin(a),.41*(1-v*v)+rimZ(a)*v*v+.015,2,u,v,0);
   });
   for(let i=0;i<4;i++){
     const a=i*PI*.5+.34,cs=cos(a),sn=sin(a);
     patch(28,6,'Rosette',(u,v)=>{
       const t=(u-.5)*5.25,th=v*TAU,w=.038+.018*sin(PI*u),r=.326+.156*cos(t)+w*cos(t)*cos(th);
       const h=(.165+w*cos(th))*sin(t),z=.318+.05*beat+.043*cos(t)+w*sin(th);
       point((r*cs-h*sn)*(1-.16*beat),(r*sn+h*cs)*(1-.16*beat),z,3,u,v,i);
     });
   }
   // Integrate unit tangents down each arm. Local lateral waves travel away
   // from the bell with increasing phase delay, without stretching strands.
   for(let i=0;i<20;i++){
     const arm=i<4,idx=arm?i:i-4;
     const angle=arm?idx*PI*.5+.34:idx*TAU/16+.085;
     const ca=cos(angle),sa=sin(angle),seed=i*7.731;
     const L=arm?1.95+.34*sin(seed+1):2.58+.79*cos(seed)+.32*sin(seed*3);
     const radius=arm?.24*(1-.16*beat):rimR(angle)*.998;
     let x=radius*ca,y=radius*sa,z=arm?.337:rimZ(angle)+.004;
     const steps=arm?44:32;
     patch(arm?6:3,steps,arm?'Oral arm':'Tentacle',(u,v,k,j)=>{
       const phi=seed+v*6.7-b*2,fall=stroke(q-.07-v*.41);
       if(!k&&j){
         const radial=(arm?.16:.04)+.26*sin(9*v+seed-b*2)-.21*fall-.16*v;
         const sway=.37*sin(5.7*v-b+.42)+.12*sin(v*12.3+seed-b*3);
         const dx=radial*ca+sway+.19*cos(phi)+.08*sin(19*v+seed-b*3),dy=radial*sa+.26*cos(7*v-b*2+seed*.29)+.12*sin(phi);
         const ds=L/steps/sqrt(1+dx*dx+dy*dy);
         x+=dx*ds;y+=dy*ds;z-=ds;
       }
       if(arm){
         const w=(u*2-1)*(.03+.162*pow(sin(PI*(.08+.92*v)),.65))*(1.-.62*v);
         const twist=angle+v*6.45+.47*sin(phi);
         const fold=.056*sin(55*v+seed+3*u-b*2)*pow(Math.abs(2*u-1),1.3)*(1-v*.7);
         point(x+w*cos(twist)-fold*sin(twist),y+w*sin(twist)+fold*cos(twist),z+.04*sin(35*v+seed+4*u-b)*w*6,4,u,v,i);
       }else{
         const w=(.006+.003*sin(seed))*(1.-.87*v);
         point(x+w*cos(u*TAU),y+w*sin(u*TAU),z,5,u,v,i);
       }
     });
   }
   if(first){first=false;output=new Float32Array(output)}
   return output.slice();
 }
 const rest=bake(0);
 return {indices,attrs,groups,rest,bake,stroke};
}
if(typeof module!=='undefined'&&module.exports)module.exports=medusa57;


// Independent depth-tested transparent meshes. Drift uses the sea clock, never the whale scrubber.
const jelly57=(()=>{
 const model=medusa57(),N=72,cache=Array.from({length:N},(_,j)=>model.bake(j/N));
 const {sin,cos,PI}=Math;
 const specimens=[],ui=document.createElement('button');let on=true,masked=false,previous=-1;
 ui.id='medusa57';ui.type='button';ui.title='显示或隐藏水母（M）';document.querySelector('header').append(ui);
 const origin=new V(...views[0][0]),forward=new V(...views[0][1]).sub(origin).normalize();
 const side=forward.clone().cross(cam.up).normalize(),up=side.clone().cross(forward);
 const focal=736/Math.tan(views[0][2]*PI/360);
 // Curated in the master camera, then resolved to fixed world positions. No billboards.
 // x, y in half-resolution plate, depth, radius in metres, lean, tint exposure
 const layout=[
 [295,432,10.55,.238,-.39,1.04],[366,395,11.9,.223,-.29,.93],
 [90,459,11.50,.144,.19,.75],[129,437,10.12,.178,-.14,.87],
 [112,273,12.4,.173,.17,.80],[162,310,10.9,.182,.35,1.],[-234,387,10.74,.218,-.23,.94],
 [853,357,10.22,.157,.31,.93],[879,335,12.54,.142,-.29,.62],
 [-104,267,13.14,.172,.26,.76],[801,287,13.42,.124,-.29,.56],
 [759,305,12.08,.105,.24,.54],[730,377,11.43,.094,.34,.50]
 ];
 const index=new T.Uint16BufferAttribute(model.indices,1);
 const attr=new T.Float32BufferAttribute(model.attrs,4);
 const samples60=cache.map(arr=>{
   const geo=new T.BufferGeometry();geo.setIndex(index);
   geo.setAttribute('position',new T.BufferAttribute(arr,3));geo.computeVertexNormals();
   return geo.attributes;
 });

 const material=new T.ShaderMaterial({
    uniforms:{blend60:{value:0},resolutionY:{value:1},tide:pulse52,brightness:{value:1}},
    side:T.DoubleSide,transparent:true,depthTest:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
    uniform float resolutionY,brightness;
    attribute vec4 tissue;
attribute vec3 next60,normal60;uniform float blend60;
    varying vec4 layer;
    varying vec3 eye57,n57;
    varying float exposure;
    void main(){
      layer=tissue;
      vec4 p=modelViewMatrix*vec4(mix(position,next60,blend60),1.);
      n57=normalMatrix*normalize(mix(normal,normal60,blend60));
      eye57=-p.xyz;
      exposure=brightness*exp(-.047*max(0.,length(p.xyz)-7.));
      if(tissue.x>4.5){
        float screenRadius=.5*projectionMatrix[1][1]*resolutionY*length(modelMatrix[0].xyz)/max(.01,-p.z);
        // Give the fine strands a pixel footprint and reduce their opacity at distance.
        float thickness=.006+.003*sin(tissue.w*7.731);
        vec2 radial=vec2(cos(tissue.y*6.283185),sin(tissue.y*6.283185));
        float radius=thickness*(1.-.87*tissue.z);
        float width=max(radius,.73/max(1.,screenRadius));
        p.xyz+=mat3(modelViewMatrix)*vec3(radial*(width-radius),0.);
        exposure*=clamp(1.45*radius*screenRadius,.028,1.);
      }
      gl_Position=projectionMatrix*p;
    }`,
    fragmentShader:`
    uniform float tide;
    varying vec4 layer;
    uniform float life691,tint691;varying vec3 eye57,n57;
    varying float exposure;
    void main(){
      float part=layer.x,u=layer.y,t=layer.z;
      float a=u*6.2831853;
      vec3 N=normalize(n57),E=normalize(eye57);
      float fres=pow(1.-min(1.,abs(dot(N,E))),2.6);
      vec3 ice=vec3(.59,.84,1.);
      float alpha;
      if(part<.5){
         float ribs=pow(max(.0,.5+.5*cos(16.*a+.6*sin(8.*a+t*5.))),14.)*smoothstep(.06,.5,t);
         float rim=smoothstep(.88,.997,t);
         float line=pow(max(0.,cos(8.*a)),24.)*smoothstep(.21,.72,t);
         float stripe=.5+.5*sin(7.*a+9.*t+.85*tide);
         float detail=.5+.5*sin(36.*a+t*24.)*sin(67.*t+5.*a);
         alpha=.041+.038*stripe+.02*detail+.54*fres+.165*rim+.074*ribs+.056*line;
         ice=mix(vec3(.31,.61,1.),vec3(.71,.93,1.),clamp(.26+fres+.4*rim+.22*stripe,0.,1.));
      }else if(part<1.5){
         alpha=.245+.066*sin(32.*a);ice=vec3(.79,.94,1.);
      }else if(part<2.5){
         alpha=(.047+.074*pow(.5+.5*cos(16.*a),8.)+.082*fres)*(1.-.54*t);
      }else if(part<3.5){
         alpha=.123+.061*sin(3.14159*u)+.067*fres;ice=vec3(.6,.83,1.);
      }else if(part<4.5){
         float edge=pow(abs(u*2.-1.),2.);
         alpha=(.16+.24*edge+.121*fres+.052*sin(61.*t+4.*u))*(1.-smoothstep(.35,1.,t))+.026;
         ice=mix(vec3(.48,.73,1.),vec3(.89,.96,1.),edge);
      }else{
         alpha=(.33+.096*sin(24.*t+layer.w))*(1.-smoothstep(.42,1.,t));ice=vec3(.67,.87,1.);
      }
      
      if(life691>.5){
        vec3 aqua=mix(vec3(.23,.83,.98),vec3(.51,.55,1.),tint691);
        if(part<.5){
          float canal=pow(.5+.5*cos(a*16.+.42*sin(a*8.+t*6.)),9.)*smoothstep(.12,.48,t);
          float lip=exp(-35.*abs(t-.94-.022*cos(32.*a)));
          float petal=exp(-16.*abs(t-.36-.13*cos(4.*a)));
          ice=mix(aqua,vec3(.87,1.,1.),clamp(.12+fres+.68*lip+.36*canal,0.,1.));
          alpha=alpha*.81+.19*lip+.12*canal+.22*petal;
        }else{
          ice=mix(ice,aqua,.56);
          alpha*=part>4.5?1.32:1.09;
        }
      }
      gl_FragColor=vec4(ice,alpha*exposure);
    }`
 });
 material.forceSinglePass=true;
 layout.forEach(([x,y,d,radius,tilt,gain],i)=>{
    const home=origin.clone().addScaledVector(forward,d).addScaledVector(side,(x-736)*d/focal).addScaledVector(up,(412-y)*d/focal);
    const geo=new T.BufferGeometry();
    geo.setIndex(index);geo.setAttribute('tissue',attr);
    geo.setAttribute('position',samples60[0].position);
    geo.boundingSphere=new T.Sphere(new V(0,0,-1.15),3.35);
    let mat=material.clone();mat.forceSinglePass=true;mat.uniforms.life691=life691;mat.uniforms.tint691={value:.5+.5*Math.sin(2.4*i)};mat.uniforms.tide=pulse52;mat.uniforms.brightness.value=gain;
    const obj=new T.Mesh(geo,mat);
    obj.name='Medusa '+(i+1);obj.renderOrder=1;obj.scale.setScalar(radius);
    obj.raycast=()=>{};scene.add(obj);
    specimens.push({obj,home,tilt,radius,phase:(.071+.618033*i)%1,period:9.5+1.62*sin(2.74*i+.25)+.18*i});
 });
 function update(){
   const t=pulse52.value;
   if(!on||masked)return;
   for(const {obj} of specimens)obj.material.uniforms.resolutionY.value=c.height;
   if(previous===t)return;
   previous=t;
   specimens.forEach(({obj,home,tilt,radius,phase,period},i)=>{
     const s=t/period+phase,F=s%1*N,k=Math.floor(F),w=F-k,A=cache[k],B=cache[(k+1)%N];

     const g=obj.geometry,first=samples60[k],second=samples60[(k+1)%N];
     obj.material.uniforms.blend60.value=w;
     if(g.attributes.position!==first.position||!g.attributes.next60){
       g.setAttribute('position',first.position);g.setAttribute('normal',first.normal);
       g.setAttribute('next60',second.position);g.setAttribute('normal60',second.normal);
     }


     const a=phase*2*PI,z=.158*t+a,m=t*.284+1.9*a;
     const lift=radius*(.51*model.stroke(3*s-.115)-.19);
     obj.position.copy(home);if(i===6){obj.position.z+=.40*sin(.217*t-.85);obj.position.x+=.29*sin(.164*t)}if(i===9){obj.position.z+=.25*sin(.179*t+1.2);obj.position.x-=.32*sin(.136*t)}
     obj.position.x+=.122*sin(z)+.065*cos(m)+lift*sin(tilt);
     obj.position.y+=.138*cos(.147*t+a)+.07*sin(m);
     obj.position.z+=.172*sin(.187*t+a)+.067*sin(m-.51)+lift;
     obj.rotation.set(.20*cos(m)+.16*sin(5.71*i),tilt+.115*sin(z+.3)+.036*sin(6*PI*s),a+.26*sin(z),'XYZ');
   });
 }
 function apply(){
    ui.disabled=masked;ui.textContent='水母　'+(on&&!masked?'开':'关');ui.setAttribute('aria-pressed',String(on&&!masked));
    specimens.forEach(({obj})=>obj.visible=on&&!masked);
 }
 ui.onclick=()=>{on=!on;apply();render()};
 addEventListener('keydown',e=>{if(!masked&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&e.key.toLowerCase()==='m')ui.click()});
 apply();update();
 return {update,specimens,mask(flag){masked=flag;apply()}};
})();


// Body length = 1. Axis +X faces the direction of travel.
function silver58(){
 const {PI,sin,cos,sqrt}=Math,TAU=PI*2,P=[],A=[],I=[],parts=[];
 function grid(name,kind,w,h,sample){
    let a=P.length/3,first=I.length;
    for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
       const u=i/w,v=j/h,k=P.length/3;
       P.push(...sample(u,v,i,j));A.push(kind,u,v);
       if(i*j)I.push(k-w-2,k-w-1,k,k-w-2,k,k-1);
    }
    parts.push([name,kind,a,P.length/3,first,I.length]);
 }
 const rings=[
 [-.364,.007,.014,.007],[-.344,.009,.016,.006],[-.315,.012,.017,.004],[-.269,.017,.024,.003],
 [-.208,.025,.039,.004],[-.136,.034,.058,.005],[-.06,.044,.076,.004],[.032,.052,.091,.002],
 [.118,.057,.099,.001],[.186,.057,.097,0],[.252,.053,.089,-.003],[.295,.048,.077,-.006],
 [.341,.040,.060,-.008],[.375,.029,.044,-.010],[.406,.018,.026,-.012],[.433,.002,.005,-.011]];
 grid("Body",0,16,rings.length-1,(u,v,i,j)=>{
   const [x,w,h,c]=rings[j];return [x,w*cos(TAU*u),c+h*sin(TAU*u)];
 });
 for(const side of [-1,1]){
   grid("Fork",1,6,4,(u,v)=>{
      const x=-.315-v*(.088+.155*u),z=(.005+.008*u)*(1-v)+(.001+.117*u)*v;
      return [x,.004*sin(PI*u)*v,side*z+.006]
   });
   grid("Pectoral",2,5,3,(u,v)=>[.226-.146*v-.029*u,side*(.051+.046*v+.002*sin(PI*u)),.005-.039*u*(1-v*.84)-.039*v]);
   for(let [kind,dy,rx,rz] of [[3,.041,.021,.020],[4,.048,.013,.014],[5,.052,.004,.004]]){
     grid("Eye",kind,10,5,(u,v)=>{
       const b=(.01+.98*v)*PI;return [.335+rx*cos(TAU*u)*sin(b)+(kind===5?.004:0),side*(dy+rx*.33*cos(b)),.008+rz*sin(TAU*u)*sin(b)+(kind===5?.005:0)]
     });
   }
 }
 grid("Dorsal",2,6,3,(u,v)=>[.105-.18*u-v*(.092-.031*u),0,.097-.028*u+v*(.054*(1-u)+.006)]);
 grid("Anal",2,5,3,(u,v)=>[-.094-.131*u-.082*v+.027*u*v,0,-.053+.03*u-v*(.041-.027*u)]);
 return {P,A,I,parts};
}
if(typeof module!=='undefined'&&module.exports)module.exports=silver58;

const oceanLife58=(()=>{
 const keys=[[0.4149850152271241,3.876670364458412,134,0],[0.4194985011408478,4.840713281126897,123,0],[0.4114527621688694,0.8072998873950213,110,0],[0.4072362500304729,0.2975846656758022,133,0],[0.39009816755712035,1.6206345386193222,130,0],[0.5037649083940685,4.365761713807707,126,0],[0.38127450252085926,4.295002774276713,115,0],[0.4021088333202899,4.867506679876644,124,0],[0.41397926936730745,1.7245643205119023,122,0],[0.36155834034033124,5.961244319445206,129,0],[0.3541604081968219,1.9091049979089876,123,0],[0.38686846394449476,1.0922003876958513,114,0],[0.4723754830973596,4.5345874121328364,120,0],[0.5251218587698788,1.5933859733900642,145,0],[0.36186999943912035,1.386522845533317,120,0],[0.4846872233121098,0.39842202453940767,116,0],[0.4736604248846323,2.9265527894363013,148,0],[0.415582907236591,0.4778096952402613,123,0],[0.3541365330698341,3.1342653445836763,134,0],[0.4184094662117213,3.9696370645974897,114,0],[0.3774500872349739,2.638933812837165,137,0],[0.4044471702756733,3.4051599242474073,121,0],[0.4866722380908579,6.220258743269904,146,0],[0.5182409500318022,3.490252959365304,146,0],[0.38440177127182484,4.441576872727677,116,0],[0.4192047130057961,0.16670813464581588,115,0],[0.49307899048276244,2.4783277157714214,123,0],[0.4577849034296722,2.3444609362998707,138,0],[0.47346321137346326,5.219509573524356,112,0],[0.38411815154090523,3.6307189871620364,142,0],[0.46298018304206434,2.6501690778139055,114,0],[0.22363565288377926,5.40816182168201,122,1],[0.27443116810718554,1.0730893130600254,120,1],[0.2102379284337722,4.756861979652191,136,1],[0.230790249676127,4.888233366129179,119,1],[0.20797038214463742,2.7522699414675573,125,1],[0.25138599674642087,0.3864540819122733,136,1],[0.254963421413824,0.6096256932428179,137,1],[0.28475813255194576,5.002713512789657,110,1],[0.28153119256660347,3.0731111746841755,142,1],[0.19775902194377035,1.6137003742178273,131,1],[0.2663560859101452,1.408728843325115,150,1],[0.2330560875454545,6.265284220864631,147,1],[0.23442580785971137,6.197366736377359,126,1],[0.24640107357600705,4.183668992823547,145,1],[0.21497493693089115,3.035111934629016,116,1],[0.29356169194342574,4.052543356103023,126,1],[0.23898045028267428,1.1173668606204643,116,1],[0.28793553293399515,1.7723945061111184,124,1],[0.24954757817570122,6.168510214981701,142,1],[0.3247152564758063,4.517006684396387,143,2],[0.35678969849735503,4.03790964465306,137,2],[0.3372956140609086,5.318181275276793,146,2],[0.2623579253358394,0.6504123071861452,140,2],[0.3419621629723907,2.795058296940025,140,2],[0.28703852980636063,4.401774545178115,143,2],[0.24886699466571213,2.803948897760664,111,2],[0.31021507264167075,1.8192907560310216,149,2],[0.3320268638403714,0.3374900996915913,119,2],[0.33001330545708535,2.2618207042424956,144,2],[0.29354567787140606,1.1496636108926064,114,2],[0.2835288078428805,4.445060095303593,147,2],[0.3474486343497038,5.1190882919691845,138,2],[0.28367034785017375,0.12438282639255162,126,2],[0.29264220649577677,3.786789956258639,139,2],[0.36152962264619765,3.7443468026394995,141,2],[0.27083415225833657,2.0589356617232557,113,2],[0.2617866298498213,2.9546448439717032,110,2],[0.32367407172262674,3.310793909318395,114,2],[0.32118251897074285,4.8283295567007825,136,2],[0.2519486775302887,1.9354290545030355,111,2],[0.36282958900496365,0.7712233254614089,138,2],[0.3457575421878696,5.548472753829815,114,2]],model=silver58(),num=keys.length;
 const track=new Float32Array(take153(4).buffer);
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(model.P,3));
 geometry.setAttribute('organ',new T.Float32BufferAttribute(model.A,3));
 geometry.setAttribute('rhythm',new T.InstancedBufferAttribute(new Float32Array(keys.flat()),4));
 geometry.setIndex(model.I);geometry.computeVertexNormals();
 const silvery=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{life691,clock58:pulse52},
 vertexShader:`
 attribute vec3 organ;
 attribute vec4 rhythm;
 uniform float clock58;
 varying vec3 uvk,nrm,eye,loc;
 varying float species,flash;
 void main(){
   vec3 p=position;
   float s=clamp(.46-p.x,0.,1.04);
   float a=clock58*.104719755;
   float pulse=a*rhythm.z+rhythm.y+.78*sin(9.*a+rhythm.y);
   float w=pulse-5.62*s;
   float gain=.092+.027*sin(a*11.+rhythm.y);
   p.y+=gain*(s*s*s*sin(w)-.08*(1.-s)*sin(pulse));
   float slope=-gain*(3.*s*s*sin(w)-5.62*s*s*s*cos(w)+.08*sin(pulse));
   p.x+=.029*pow(s,4.)*cos(w)*cos(w);
   vec3 N=normal;N.x-=slope*N.y;
   vec4 world=instanceMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*viewMatrix*world;
   uvk=organ;loc=position;nrm=mat3(instanceMatrix)*N;eye=cameraPosition-world.xyz;
   species=rhythm.w;flash=.5+.5*sin(a*19.+rhythm.y+6.*s);
 }`,
 fragmentShader:`
 varying vec3 uvk,nrm,eye,loc;
 uniform float life691;varying float species,flash;
 void main(){
   vec3 v=normalize(eye),n=normalize(nrm);
   if(dot(n,v)<0.)n=-n;
   vec3 light=normalize(vec3(-.39,.16,.91));
   vec3 halfv=normalize(v+light);
   float spec=pow(max(0.,dot(n,halfv)),31.);
   float edge=pow(1.-abs(dot(n,v)),3.);
   float side=sin(6.283185*uvk.y);
   vec3 col;
   if(uvk.x<.5){
     float line=exp(-abs(side-.24)*12.);
     float gill=exp(-abs(loc.x-.248+.028*side*side)*175.);
     float row=floor(side*9.);
     float scales=sin(246.*loc.x+row*3.14159+5.*side);
     col=mix(vec3(.335,.474,.581),vec3(.058,.125,.17),smoothstep(-.41,.68,side));
     col+=vec3(.31,.36,.395)*line;
     col+=vec3(.59,.684,.72)*smoothstep(.18,.67,side)*(1.-smoothstep(.70,.95,side))*(.63+.37*flash);
     col+=vec3(.54,.65,.68)*spec+vec3(.044,.076,.081)*edge;
     col*=1.-.32*gill;
     col+=.024*scales*smoothstep(.31,.56,uvk.z)*(1.-smoothstep(.67,.75,uvk.z));
     if(loc.x>.37)col*=1.-.57*exp(-abs(loc.z+.019+.22*(loc.x-.42))*220.);
   }else if(uvk.x<2.5){
     col=mix(vec3(.045,.11,.158),vec3(.205,.329,.405),uvk.y)*(.82+.14*sin(uvk.y*36.));
     col+=.16*spec+vec3(.046,.068,.08);
   }else if(uvk.x<3.5)col=vec3(.71,.71,.51);
   else if(uvk.x<4.5)col=vec3(.008,.028,.041);
   else col=vec3(.9,.99,1.);
   
   if(life691>.5 && uvk.x<.5){
     float band=exp(-abs(side-.06)*7.);
     float sheen=smoothstep(.46,.99,flash);
     col*=mix(vec3(1.14,1.19,1.16),vec3(.46,.78,.89),smoothstep(-.36,.68,side));
     col+=band*mix(vec3(.08,.22,.26),vec3(.45,.53,.48),sheen);
     col+=vec3(.20,.32,.35)*spec+.09*edge;
   }
   float path=max(0.,length(eye)-6.);
   float fog=1.-exp(-.023*path-.00076*path*path-life691*.019*max(path-5.,0.));
   vec3 water=mix(vec3(.016,.173,.28),vec3(.061,.34,.502),smoothstep(-.22,.33,-v.z));
   col=mix(col,water,clamp(fog+.043*species-.17*step(1.5,species),0.,.94));
   gl_FragColor=vec4(pow(max(col,vec3(.002)),vec3(2.2)),1.);
 }`});
 const school=new T.InstancedMesh(geometry,silvery,num);
 school.instanceMatrix.setUsage(T.DynamicDrawUsage);school.frustumCulled=false;school.name='Silver shoals';school.raycast=()=>{};scene.add(school);
 // Replace the old rigid point field while preserving it for archived comparison.
 motes52.visible=false;
 let randState=78012;function random(){randState=(Math.imul(randState,1664525)+1013904223)>>>0;return randState/4294967296}
 const dust=new T.BufferGeometry(),points=[],turb=[];
 for(let i=0;i<7200;i++){
   const a=-1.46+random()*2.25,d=6.25+random()*19;
   points.push(Math.sin(a)*d,Math.cos(a)*d,-3+random()*13.4);
   turb.push(6.283*random(),random(),random(),random());
 }
 dust.setAttribute('position',new T.Float32BufferAttribute(points,3));
 dust.setAttribute('drift',new T.Float32BufferAttribute(turb,4));
 const plankton=new T.Points(dust,new T.ShaderMaterial({
   transparent:true,blending:T.AdditiveBlending,depthWrite:false,
   uniforms:{reef69,tide:pulse52,resY:{value:1}},
   vertexShader:`
   uniform float tide,resY;
   uniform float reef69;attribute vec4 drift;
   varying float alpha;
   void main(){
     vec3 q=position;
     float a=tide*(.079+.064*drift.y)+drift.x;
     q.x+=.52*sin(a+.37*q.z)+.18*cos(a*2.7+drift.x);
     q.y+=.31*cos(a+.42*q.x)+.095*sin(a*2.2+q.z);
     q.z+=.22*sin(a*.74+q.y)+.14*sin(1.7*a+.35*q.x);
     vec4 p=modelViewMatrix*vec4(q,1.);
     float d=max(1.,-p.z);
     float beam=exp(-.06*pow(abs(q.x+.79*q.y-.43*(q.z-2.)),2.));
     beam+=reef69*(.30+.50*beam)*drift.w;float glimmer=.74+.26*sin(drift.x+q.x*.4+tide*.65);
     float strength=(.054+.197*beam)*(.43+.57*drift.w)*glimmer*exp(-.047*d);
     alpha=strength*(.65+.62*drift.z);
     gl_PointSize=clamp(resY*(.013+.023*drift.z)/d,1.14,4.2);
     gl_Position=projectionMatrix*p;
   }`,
   fragmentShader:`varying float alpha;void main(){
     float r=length(gl_PointCoord-.5);
     gl_FragColor=vec4(.54,.835,1.,alpha*(1.-smoothstep(.025,.50,r)));
   }`
 }));
 plankton.raycast=()=>{};plankton.frustumCulled=false;plankton.name='Suspended particles';plankton.renderOrder=2;scene.add(plankton);
 const dummy=new T.Object3D(),positions=keys.map(()=>new V()),vel=new V(),prevVel=new V(),up=new V(0,0,1),vertical=new V(),right=new V(),basis=new T.Matrix4();
 let last=-1,masked=false;
 function update(){
   plankton.material.uniforms.resY.value=c.height;
   const t=pulse52.value;if(!school.visible||last===t)return;last=t;
   const z=(t%60)*12,k=Math.floor(z),u=z-k;
   for(let i=0;i<num;i++){
     let p=positions[i];
     for(let j=0;j<3;j++){
       const get=h=>track[(((k+h+720)%720)*num+i)*3+j];
       const a=get(-1),b=get(0),d=get(1),e=get(2);
       const l=.5*(d-a),m=.5*(2*a-5*b+4*d-e),n=.5*(-a+3*b-3*d+e);
       p.setComponent(j,b+u*(l+u*(m+u*n)));vel.setComponent(j,l+u*(2*m+3*u*n));prevVel.setComponent(j,(1-u)*(b-get(-3))+u*(d-get(-2)));
     }
     vel.normalize();right.crossVectors(up,vel).normalize();
     basis.makeBasis(vel,right,vertical.crossVectors(vel,right).normalize());
     dummy.quaternion.setFromRotationMatrix(basis);
     dummy.rotateX(.092*Math.sin(t*1.56+keys[i][1])+Math.max(-.37,Math.min(.37,prevVel.normalize().dot(right)*1.17)));
     dummy.position.copy(p);dummy.scale.setScalar(keys[i][0]);dummy.updateMatrix();school.setMatrixAt(i,dummy.matrix);
   }
   school.instanceMatrix.needsUpdate=true;
 }
 const toggles=[];
 function add(name,id,key,mesh){
   const button=document.createElement('button');button.id=id;button.type='button';
   button.title='显示或隐藏'+name+'（'+key.toUpperCase()+'）';document.querySelector('header').append(button);
   let enabled=true;
   function sync(){mesh.visible=enabled&&!masked;button.disabled=masked;button.textContent=name+'　'+(mesh.visible?'开':'关');button.setAttribute('aria-pressed',String(mesh.visible))}
   button.onclick=()=>{enabled=!enabled;sync();render()};
   addEventListener('keydown',e=>{if(!masked&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.repeat&&e.key.toLowerCase()===key)button.click()});
   sync();toggles.push(sync);
 }
 add('鱼群','fish58','f',school);add('微粒','dust58','d',plankton);add('光影','link59','k',{set visible(x){link59.value=+x},get visible(){return !!link59.value}});
 update();return {update,school,plankton,positions,mask(x){masked=x;toggles.forEach(f=>f());motes52.visible=x}};
})();



const seaControls=(()=>{
 const uniforms=projection541.mesh.material.uniforms;
 const oldPlate=new T.TextureLoader().load('assets/sea-7-bd005d6018652f8b.webp',()=>{
   compare.disabled=false;window.compareReady=true;
 });
 oldPlate.anisotropy=8;
 const compare=document.createElement('button'),load=document.createElement('button'),pick=document.createElement('input');
 compare.id='compare561';compare.disabled=true;compare.title='在同一机位对比 B 版与三维座头鲸（快捷键 B）';
 pick.type='file';pick.accept='video/mp4,video/webm,video/quicktime';
 load.id='load55';load.title='仅在本机试放，建议使用 2.4∶1 固定机位海景。';
 document.querySelector('header').append(compare,load);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const toast=document.createElement('div');toast.role='status';toast.id='toast55';toast.hidden=true;document.body.append(toast);
 let timer,rev=0,run=false,refB=false,local=null,builtin=null;
 const notify=s=>{clearTimeout(timer);toast.textContent=s;toast.hidden=false;timer=setTimeout(()=>toast.hidden=true,3600)};
 function pause(){play52=false;cancelAnimationFrame(raf52);local?.clip.pause();builtin?.clip.pause()}
 function release(obj){if(!obj)return;obj.clip.onerror=null;obj.clip.pause();obj.texture?.dispose();obj.clip.removeAttribute('src');obj.clip.load();URL.revokeObjectURL(obj.path)}
 function sync(){
   pause();humpback563.mask(refB||!!local);jelly57.mask(refB||!!local);oceanLife58.mask(refB||!!local);const item=local || (run && !refB ? builtin : null);
   waterBtn.textContent=refB?'静态对照':'海洋动态　'+(run?'开':'关');
   waterBtn.disabled=refB;waterBtn.setAttribute('aria-pressed',String(run&&!refB));
   load.textContent=local?'恢复内置':'试放视频';
   compare.textContent=refB?'返回三维':'看 B 版';compare.setAttribute('aria-pressed',String(refB));
   compare.disabled=!window.compareReady||!!local;
   uniforms.mapB.value=item?item.texture:(refB?oldPlate:plate541);
   const ratio=item?item.clip.videoWidth/item.clip.videoHeight:2.4;
   uniforms.fit55.value.set(Math.min(1,2.4/ratio),Math.min(1,ratio/2.4));
   if(run&&!refB&&!document.hidden){
     if(item)item.clip.play().catch(e=>{if((item===local||item===builtin)&&e.name!=='AbortError'){run=false;sync();notify('播放受限，请点击「海洋动态」重试。')}});
     play52=true;last52=performance.now();raf52=requestAnimationFrame(drift52);
   }
   render()
 }
 function reset(){++rev;let previous=local;local=null;refB=false;sync();release(previous)}
 function test(file){
   const id=++rev,clip=document.createElement('video'),next={clip,path:URL.createObjectURL(file)};
   function fail(s){if(local===next)reset();else release(next);notify(s)}
   clip.loop=true;clip.muted=true;clip.defaultMuted=true;clip.playsInline=true;
   clip.onerror=()=>fail('无法解码，建议选择 H.264 MP4 或 WebM。');
   clip.onloadeddata=()=>{
     clip.onloadeddata=null;if(id!==rev){release(next);return}
     const ratio=clip.videoWidth/clip.videoHeight;
     if(!(ratio>=1.66&&ratio<=2.75&&Number.isFinite(clip.duration)&&clip.duration>0))return fail('请选择横向海景视频，建议画幅 2.4∶1。');
     next.texture=new T.VideoTexture(clip);
     release(local);local=next;run=true;refB=false;sync();
     notify(Math.abs(ratio-2.4)>.025?'已居中裁切至 2.4∶1。点击「恢复内置」返回。':'本地试放中。点击「恢复内置」返回。')
   };
   clip.src=next.path;clip.load();
 }
 waterBtn.id='ocean55';waterBtn.onclick=()=>{run=!run;sync()};
 compare.onclick=()=>{if(local)return;if(photo.style.display!=='none')ref.click();refB=!refB;sync()};
 addEventListener('keydown',e=>{if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&e.key.toLowerCase()==='b')compare.click()});
 load.onclick=()=>{if(local)reset();else pick.click()};
 pick.onchange=()=>{if(pick.files[0])test(pick.files[0]);pick.value=''};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else sync()});
 reduced.addEventListener('change',()=>{if(reduced.matches){run=false;sync()}});
 // The bundled clip remains available after local tests and comparisons.
 const movie=document.createElement('video');
 movie.defaultMuted=true;movie.muted=true;movie.loop=true;movie.playsInline=true;
 movie.onloadeddata=()=>{
   movie.onloadeddata=null;
   builtin={clip:movie,texture:new T.VideoTexture(movie)};
   if(!local&&!refB)sync();
 };
 movie.onerror=()=>{
   const prev=builtin;builtin=null;
   if(!local&&!refB)sync();
   prev?.texture.dispose();
   notify('内置视频无法解码，已保留静态海景。');
 };
 movie.src='assets/sea-8-a1f28c3c991012ee.mp4';
 movie.load();
 queueMicrotask(sync);
 window.begin717=()=>{if(!builtin||document.hidden)return;run=true;sync()};
 window.motion695=()=>{run=!run;sync()};return {get playing(){return play52},get comparing(){return refB},get custom(){return !!local},get video(){return local?.clip||builtin?.clip},get active(){return !!builtin&&uniforms.mapB.value===builtin.texture&&!builtin.clip.paused}};
})();

let pos=new V(...views[0][0]),aim=new V(...views[0][1]),f=views[0][2],idx=0,move=false,tween=null,d=null,yaw=0,pitch=0;let btn=[...document.querySelectorAll('nav button')];

function portrait541(){
 let ratio=T.MathUtils.smoothstep(cam.aspect,.44,.98);
 if(ratio>=1||photo.style.display!=='none')return [0,1,0];
 let weight=views.map(([p])=>1/(.00001+pos.distanceToSquared(new V(...p))));
 let total=weight.reduce((a,b)=>a+b,0);
 const blend=values=>(1-ratio)*weight.reduce((a,w,i)=>a+w*values[i],0)/total;
 return [blend([.332,0,.119,.125]),1+blend([.032,.76,.295,.22]),blend([-.118,0,0,0])];
}
function render(){updateWater5621(performance.now());humpback563.swim.update();jelly57.update();oceanLife58.update();cam.position.copy(pos);const [bias541,scale541,tilt541]=portrait541();let dir=aim.clone().sub(pos).normalize().applyAxisAngle(cam.up,yaw+bias541),right=dir.clone().cross(cam.up).normalize();dir.applyAxisAngle(right,pitch+tilt541*(1+Math.max(0,pitch)*3));cam.lookAt(pos.clone().add(dir));cam.fov=2*Math.atan(scale541*Math.tan(f*Math.PI/360)/Math.max(1,cam.aspect))*180/Math.PI;if(window.pose675){cam.position.fromArray(pose675.p);cam.quaternion.fromArray(pose675.q);cam.fov=pose675.f;cam.aspect=pose675.a;}cam.updateProjectionMatrix();cam.updateMatrixWorld();eye7110.value.copy(cam.position);basis7110.value.copy(cam.matrixWorld).setPosition(0,0,0).multiply(cam.projectionMatrixInverse);lens7110.value=window.pose675?.lens??1;if(window.loaded46&&window.whaleReady&&window.floorReady&&window.ready49&&window.plateReady)composer.render()}
ref.onclick=()=>{let prev=move;move=false;go(0);move=prev;photo.style.display=photo.style.display==="none"?"block":"none";ref.textContent=photo.style.display==="none"?"对照原图":"关闭对照";render()};onresize=()=>{photo.style.width=Math.max(innerWidth,innerHeight)+"px";photo.style.height=Math.max(innerWidth,innerHeight)*1648/2944+"px";photo.style.top="50%";photo.style.left="50%";photo.style.transform="translate(-50%,-50%)";cam.aspect=innerWidth/innerHeight;
 const scale60=density60();
 if(r.getPixelRatio()!==scale60){r.setPixelRatio(scale60);composer.setPixelRatio(scale60)}
 const low60=window.mode60===2;
 const half60=low60||(!window.mode60&&innerWidth*innerHeight*scale60**2>1750000);
 if(ao.configuration.halfRes!==half60)ao.configuration.halfRes=half60;
 if(ao.configuration.aoSamples!==(low60?10:20))ao.configuration.aoSamples=low60?10:20;
 r.setSize(innerWidth,innerHeight);composer.setSize(innerWidth,innerHeight);fx.uniforms.resolution.value.set(1/c.width,1/c.height);render()};
function go(j){if(tween)return;d=null;if(j){photo.style.display="none";ref.textContent="对照原图";}document.getElementById("hint").textContent=["点击电脑或弧窗换位　·　W 切换鲸鱼　·　小幅转头","电脑机位　·　屏幕为示意图","窗前机位　·　小幅转头","工作区　·　拖动转头"][j];let start=performance.now(),a=pos.clone(),b=aim.clone(),end=new V(...views[j][0]),target=new V(...views[j][1]),old=f,yy=yaw,pp=pitch;idx=j;btn.forEach((e,i)=>e.classList.toggle('active',i===j));function frame(now){let u=move?Math.min((now-start)/1750,1):1,t=u*u*(3-2*u);pos.lerpVectors(a,end,t);aim.lerpVectors(b,target,t);f=old+(views[j][2]-old)*t;yaw=yy*(1-t);pitch=pp*(1-t);render();tween=u<1?requestAnimationFrame(frame):null}frame(start)}
btn.forEach((e,i)=>e.onclick=()=>go(i));motion.onclick=()=>{move=!move;motion.textContent='镜头移动　'+(move?'开':'关')};
c.onpointerdown=e=>{if(!tween&&photo.style.display==='none'){d=[e.clientX,e.clientY,yaw,pitch];c.setPointerCapture(e.pointerId)}};
c.onpointermove=e=>{if(!d||tween)return;let limit=[.20,.032,.24,.14][idx];yaw=T.MathUtils.clamp(d[2]+(e.clientX-d[0])*.00125,-limit,limit);pitch=T.MathUtils.clamp(d[3]+(e.clientY-d[1])*.002,-[.105,.07,.115,.10][idx],[.085,.045,.16,.10][idx]);if(!play52)render()};
c.onpointerup=e=>{if(!d)return;let click=Math.hypot(e.clientX-d[0],e.clientY-d[1])<6;d=null;if(click){let ray=new T.Raycaster();ray.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},cam);let n=ray.intersectObjects(scene.children)[0]?.object.name;if(['153751','1b2630','555963'].includes(n))go(1);if(n==='outside561'&&idx!==2)go(2)}};
c.onpointercancel=()=>d=null;onkeydown=e=>{if(e.key.toLowerCase()==="h")document.body.classList.toggle("clean");if(e.key.toLowerCase()==="r")ref.click();if(e.key==='Escape')go(0);if(['1','2','3','4'].includes(e.key))go(+e.key-1)};onresize();go(0);
(()=>{
const $=id=>document.getElementById(id),head=document.querySelector('header'),nav=document.querySelector('nav'),bar=$('swim564');
const icon=d=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
const wave=icon('M2 8 Q5 5 8 8 T14 8 T22 8 M2 13 Q5 10 8 13 T14 13 T22 13 M2 18 Q5 15 8 18 T14 18 T22 18');
let tools=document.createElement('aside');tools.id='tools60';document.body.append(tools);
tools.innerHTML='<div class="brand60"><i>MoreYuu</i><span>YU IN FRAME</span></div><div class="controls60"><button id="journey60" aria-expanded="false" aria-controls="swim564">'+wave+'鲸鱼巡游</button><button id="menu60" aria-expanded="false" aria-controls="panel60">'+icon('M3 7h6m4 0h8M3 17h11m4 0h3M9 4v6m8 4v6')+'场景设置</button></div>';
head.id='panel60';head.setAttribute('aria-label','场景设置');head.querySelector('i').remove();head.querySelector('small').remove();
const cap=document.createElement('div');cap.className='cap60';cap.innerHTML='<strong>场景设置</strong><button id="close60" aria-label="关闭设置">'+icon('M6 6l12 12M6 18L18 6')+'</button>';head.prepend(cap);
const quality=document.createElement('button');quality.id='quality60';quality.textContent='画质　自动';head.append(quality);
const tip=document.createElement('div');tip.className='note60';tip.textContent='拖动转头　·　1–4 切换机位　·　H 隐藏界面';head.append(tip);
let mode=0;quality.onclick=()=>{mode=(mode+1)%3;quality.textContent='画质　'+['自动','高清','流畅'][mode];window.mode60=mode;onresize()};
const menu=$('menu60'),journey=$('journey60');
function panels(which){
 head.classList.toggle('open60',which===menu);bar.classList.toggle('open60',which===journey);
 for(const b of [menu,journey])b.setAttribute('aria-expanded',String(which===b));
}
for(const b of [journey,menu])b.onclick=()=>panels(b.getAttribute('aria-expanded')==='true'?null:b);
$('close60').onclick=()=>{panels();menu.focus()};
function availability(){journey.disabled=bar.hidden;if(bar.hidden&&bar.classList.contains('open60'))panels()}
new MutationObserver(availability).observe(bar,{attributes:true,attributeFilter:['hidden']});availability();
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#tools60,header,#swim564'))panels()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&(head.classList.contains('open60')||bar.classList.contains('open60'))){const b=head.classList.contains('open60')?menu:journey;panels();b.focus();e.stopImmediatePropagation()}
 if(e.key.toLowerCase()==='h')panels()
},true);
head.addEventListener('click',e=>{if(e.target.id==='ref')panels()});
nav.setAttribute('aria-label','选择机位');
btn.forEach((b,i)=>{b.innerHTML='<span>0'+(i+1)+'</span>'+['全景','电脑前','窗前','工作区'][i];const mark=()=>b.setAttribute('aria-pressed',String(b.classList.contains('active')));new MutationObserver(mark).observe(b,{attributeFilter:['class']});mark()});
const control=document.createElement('button');control.id='wide60';control.title='切换全屏';control.setAttribute('aria-label','切换全屏');control.innerHTML=icon('M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5');
control.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{control.hidden=true}};
if(document.fullscreenEnabled)tools.append(control);
const help=document.createElement('div');help.id='guide60';help.innerHTML=icon('M3 12h18m-4-4 4 4-4 4M7 8l-4 4 4 4')+'拖动转头';tools.append(help);
$('motion').title='切换机位时使用平滑过渡';$('link59').title='切换室内水波光影（K）';
const ready=()=>{if(window.loaded46&&window.whaleReady&&window.ready49&&window.floorReady&&window.plateReady){window.start60=true;last52=performance.now();document.body.classList.add('ready60');setTimeout(()=>$('boot60')?.remove(),720)}else requestAnimationFrame(ready)};

 const notice=document.createElement('div');notice.id='stage60';notice.setAttribute('role','status');tools.append(notice);
 let clear60;
 c.addEventListener('pointerdown',()=>{c.dataset.prev60=idx});
 c.addEventListener('pointerup',e=>{
   if(idx!==1||c.dataset.prev60!=='1'||tween||photo.style.display!=='none')return;
   const ray=new T.Raycaster();ray.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},cam);
   if(!ray.intersectObject(screen).length)return;
   notice.textContent='作品页正在制作中';clearTimeout(clear60);clear60=setTimeout(()=>notice.textContent='',2300)
 });
 ready()
})();

let boot675=setInterval(()=>{
 if(!(window.start60&&window.loaded46&&window.whaleReady&&window.floorReady&&window.ready49&&window.plateReady&&!document.querySelector('#boot60')))return;
 clearInterval(boot675);
 document.body.classList.add('clean');
 for(const o of scene.children)if(o.isGroup||o===screen||/^[0-9a-f]{6}$/.test(o.name))o.visible=false;
 for(const e of document.body.children)if(e!==c&&!e.contains(c))e.style.setProperty('visibility','hidden','important');
 c.style.setProperty('visibility','visible','important');
 cancelAnimationFrame(raf52);last52=performance.now();
 window.setScale701=flag=>{window.sharp701=flag;window.onresize()};window.sync675=(pose)=>{window.pose675=pose;render();window.seaClock694=pulse52.value;window.moving695=play52};
},80)
window.seaControls=seaControls;
})().catch(e=>{console.error(e);parent.fail153?.(e)})