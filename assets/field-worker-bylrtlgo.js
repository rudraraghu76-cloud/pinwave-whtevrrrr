var e=`"use strict";(()=>{var qe=self,Me={width:0,height:0,left:0,top:0,hidden:!1,reducedMotion:!1,darkScheme:!1};for(let e of["HTMLElement","HTMLImageElement","HTMLVideoElement","HTMLCanvasElement","Element"])typeof qe[e]!="function"&&(qe[e]=class{});var Zn=e=>({addEventListener(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},removeEventListener(t,n){e.get(t)?.delete(n)}}),Kr=(e,t,n)=>{for(let a of[...e.get(t)??[]])a(n)},So=new Map,Jn={...Zn(So),load:()=>Promise.resolve([]),check:()=>!0,ready:Promise.resolve(),announce(e){Kr(So,"loadingdone",Object.assign(new Event("loadingdone"),{fontfaces:[{family:e}]}))}},ea=new Map;qe.document={...Zn(ea),get hidden(){return Me.hidden},fonts:Jn,documentElement:null,body:null,createElement(e){if(e==="canvas")return new OffscreenCanvas(1,1);throw new Error(\`A glyph field in a worker cannot create a <\${e}>.\`)}};var ta=e=>{Me.hidden=e,Kr(ea,"visibilitychange",new Event("visibilitychange"))};qe.window=self;typeof qe.devicePixelRatio!="number"&&(qe.devicePixelRatio=1);var Qn=new Map,ko=e=>/reduced-motion/.test(e)?Me.reducedMotion:/color-scheme:\\s*dark/.test(e)?Me.darkScheme:!1;qe.matchMedia=e=>{let t=Qn.get(e);t||Qn.set(e,t={matches:ko(e),events:new Map});let n=t;return{media:e,get matches(){return n.matches},...Zn(n.events)}};var ra=(e,t)=>{Me.reducedMotion=e,Me.darkScheme=t;for(let[n,a]of Qn){let i=ko(n);i!==a.matches&&(a.matches=i,Kr(a.events,"change",Object.assign(new Event("change"),{matches:i,media:n})))}},jr=new Set;qe.ResizeObserver=class{constructor(e){this.callback=e}observe(){jr.add(this.callback)}unobserve(){jr.delete(this.callback)}disconnect(){jr.delete(this.callback)}};var $r=new Set,na=null,Ao=!0;qe.IntersectionObserver=class{constructor(e){this.callback=e}observe(e){na=e,$r.add(this.callback),queueMicrotask(()=>this.callback([{target:e,isIntersecting:Ao}]))}unobserve(){$r.delete(this.callback)}disconnect(){$r.delete(this.callback)}};var aa=(e,t,n,a)=>{let i=e!==Me.width||t!==Me.height;if(Object.assign(Me,{width:e,height:t,left:n,top:a}),i)for(let l of[...jr])l([{target:na}])},oa=e=>{Ao=e;for(let t of[...$r])t([{target:na,isIntersecting:e}])},Ro=(e,t)=>{if(e==="pointerleave"){Kr(ea,"pointerleave",new Event("pointerleave"));return}let n=Object.assign(new Event(e),t,{composedPath:()=>[]});qe.dispatchEvent(n)};typeof qe.requestAnimationFrame!="function"&&(qe.requestAnimationFrame=e=>setTimeout(()=>e(performance.now()),16),qe.cancelAnimationFrame=e=>clearTimeout(e));function Lo(e){let t=e;return Object.defineProperties(t,{clientWidth:{get:()=>Me.width,configurable:!0},clientHeight:{get:()=>Me.height,configurable:!0},ownerDocument:{value:void 0,configurable:!0}}),t.getBoundingClientRect=()=>({left:Me.left,top:Me.top,x:Me.left,y:Me.top,width:Me.width,height:Me.height,right:Me.left+Me.width,bottom:Me.top+Me.height}),t.setAttribute=()=>{},t.removeAttribute=()=>{},t.dataset={},t.style={},e}var ia=e=>Object.keys(e.params);function Co(e){if(!e.length)return null;let t=e.map((l,c)=>{let o=ia(l);return\`struct Fx\${c}Params{\${o.length?o.map(u=>\`float \${u};\`).join(""):"float unused;"}};\`}).join(\`
\`),n=(l,c)=>{let o=ia(l),u=o.length?o.map((d,m)=>\`uFx[\${c*2+(m>>2)}].\${"xyzw"[m&3]}\`).join(","):"0.";return\`Fx\${c}Params params=Fx\${c}Params(\${u});\`},a={displace:["vec2 at=sampleAt;","sampleAt=at;"],shade:["vec3 color=rgb;vec3 ink=fxInk;float inkAmount=fxInkAmount;float glyph=fxGlyph;","fxInk=ink;fxInkAmount=inkAmount;fxGlyph=glyph;"]},i=l=>e.map((c,o)=>c[l]?\`{// effect "\${c.name}"
\${n(c,o)}\${a[l][0]}
\${c[l]}
\${a[l][1]}}\`:"").filter(Boolean).join(\`
\`);return{declarations:\`uniform vec4 uFx[8];
uniform vec4 uFxPointer;
uniform float uFxTime;
\${t}\`,displace:i("displace"),shade:i("shade")}}function Po(e,t=new Float32Array(32)){return t.fill(0),e.slice(0,4).forEach((n,a)=>{ia(n).forEach((i,l)=>{t[a*8+l]=n.params[i]})}),t}var ll={none:3,flow:1,orb:2,drift:4,swell:5,caustics:6,contour:7,aurora:8,ripple:9,halo:10,interference:11,mesh:12,cascade:13,constellation:14,topographic:15,ribbon:16,zine:17},la=e=>ll[e]??3,Io=\`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}\`,Do=e=>e?\`
const float VSCALE=6.;
vec4 decodeFluid(vec4 t){return vec4((t.xy*2.-1.)*VSCALE,t.z,t.w);}
vec4 encodeFluid(vec4 v){return vec4(clamp(v.xy/VSCALE*.5+.5,0.,1.),clamp(v.z,0.,1.),1.);}\`:\`
vec4 decodeFluid(vec4 t){return t;}
vec4 encodeFluid(vec4 v){return vec4(v.xyz,1.);}\`,Go=e=>\`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uPrevious;
uniform vec2 uSize;
uniform float uAspect, uDt, uDecay, uEnergyDecay, uRadius, uSplat;
uniform vec2 uFrom, uTo, uForce;
out vec4 outColor;
\${Do(e)}
float segment(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-8),0.,1.);return length(pa-ba*h);}
void main(){
  vec2 uv=gl_FragCoord.xy/uSize;
  vec4 here=decodeFluid(texture(uPrevious,uv));
  vec4 state=decodeFluid(texture(uPrevious,uv-uDt*here.xy*vec2(1./uAspect,1.)));
  state.xy*=exp(-uDt*uDecay);
  state.z*=exp(-uDt*uEnergyDecay);
  if(uSplat>.5){
    vec2 scale=vec2(uAspect,1.);
    float d=segment(uv*scale,uFrom*scale,uTo*scale);
    float g=exp(-d*d/(uRadius*uRadius));
    state.xy+=uForce*g;
    state.z=min(1.,state.z+g*min(1.,length(uForce)*.5+.08));
  }
  float speed=length(state.xy);
  if(speed>5.)state.xy*=5./speed;
  outColor=encodeFluid(state);
}\`,sl=e=>\`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uSource, uFluid;
uniform vec2 uResolution, uCell;
uniform float uCount, uBlend;
const float BAYER[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
uniform vec3 uRamp[6];
uniform float uRampCount;
// The gradient map: the tone run through the ramp's stops, evenly spaced, faintest first.
vec3 rampAt(float t){
  float x=clamp(t,0.,1.)*(uRampCount-1.);
  int i=int(min(floor(x),uRampCount-2.));
  vec3 a=uRamp[0],b=uRamp[1];
  for(int k=1;k<5;k++)if(k==i){a=uRamp[k];b=uRamp[k+1];}
  return mix(a,b,clamp(x-float(i),0.,1.));
}
uniform vec4 uSourceMap;
uniform int uScene;
uniform vec3 uInk, uHighlight;
uniform vec4 uBackground;
uniform float uBrightness, uContrast, uGamma, uInvert, uVignette, uSourceColor;
uniform float uRefraction, uGlow, uTime, uDrift, uFluidOn, uLod, uSaturation, uBackdrop, uShade, uHighlightAuto, uFluidMode;
uniform vec2 uFluidTexel;
uniform int uHoverMode;
uniform vec3 uLight;
uniform vec3 uTrail[12];
uniform float uLightRadius, uLightGain, uClock, uFlicker, uTrailAmount;
uniform sampler2D uTrailMap, uScope;
uniform float uScopeMode;
uniform vec2 uLevels;
// A moving source's levels, measured on the GPU (field-measure.ts), when uLevelsFromMap is set.
uniform sampler2D uLevelMap;
uniform float uLevelsFromMap;
// Shape sampling: each cell read in 3 by 5 parts and matched to the glyphs' own ink in those parts (see GlyphFieldOptions.sample).
uniform float uShapeOn, uShapeLod, uShapeTone, uShapeWindow, uShapeGate;
uniform sampler2D uShapes;
uniform int uMark;
uniform float uScale, uClearFeather, uClearShape, uOrder, uClearPointer;
// Text order by rows: each word's first glyph index and length, and how many words there are (0 reads the charset as one stream).
uniform vec2 uWords[8];
uniform float uWordCount;
uniform vec4 uClear;
uniform vec4 uPulse[4];
uniform sampler2D uTapMap;
uniform float uTapOn;
uniform sampler2D uClearMap;
uniform float uClearMapOn, uClearBend;
uniform vec2 uClearTexel;
uniform float uStoreTone;
layout(location=0) out vec4 outInk;
layout(location=1) out vec4 outUnder;
// The cell's light for bloom: its ink weighted by its tone, empty where the cell is blank. Only kept when bloom is on.
layout(location=2) out vec4 outGlow;
\${Do(e)}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
vec3 generated(vec2 uv,float aspect){
  vec2 p=(uv-.5)*vec2(aspect,1.)*uScale;
  if(uScene==1){
    float t=uTime*.08;
    vec2 q=vec2(fbm(p*1.6+t),fbm(p*1.6-t+3.1));
    return vec3(smoothstep(.28,.86,fbm(p*1.8+q*1.6+vec2(t*.6,-t*.4))));
  }
  if(uScene==2){
    float r=.36,d=length(p),a=uTime*.25;
    vec3 l=normalize(vec3(cos(a)*.8,.55,sin(a)*.6+.6));
    if(d<r){
      vec3 n=normalize(vec3(p.x,-p.y,sqrt(r*r-d*d)));
      float diffuse=max(dot(n,l),0.),rim=pow(1.-n.z,2.5);
      float lon=atan(n.x,n.z)+uTime*.35,lat=asin(clamp(n.y,-1.,1.));
      float bands=.5+.25*sin(lat*14.)+.25*sin(lon*6.);
      return vec3(clamp(diffuse*.85+rim*.5+bands*.12,0.,1.));
    }
    return vec3(exp(-pow((d-r)*9.,2.))*.35);
  }
  if(uScene==4){
    // Drift: a few broad lobes that wander slowly. Built for halftone, where large soft shapes read best.
    float t=uTime*.045;
    vec2 q=p*1.15;
    vec2 w=vec2(fbm(q*.7+vec2(t,-t*.7)),fbm(q*.7+vec2(4.3-t*.8,t+1.7)));
    float n=fbm(q+w*1.3+vec2(t*.4,t*.25));
    return vec3(smoothstep(.36,.74,n));
  }
  if(uScene==5){
    // Swell: three crossing swells, the second bent by the first, so crests roll diagonally instead of pooling.
    float t=uTime;
    float s=sin((dot(p,vec2(.94,.33))/.95-t/9.)*6.2831853);
    float c=sin((dot(p,vec2(.6,-.8))/.58-t/13.)*6.2831853+s*.9);
    float k=sin((dot(p,vec2(-.29,.96))/.36+t/17.)*6.2831853);
    return vec3(smoothstep(.3,.9,.5+.5*(s*.5+c*.35+k*.15)));
  }
  // The kit's background scenes. Each starts a little way in, so a reduced-motion still is already composed.
  float t=uTime+40.,px=uCell.y/uResolution.y*uScale;
  if(uScene==6){
    // Caustics: light focused by a moving water surface. Two layers of warped sine waves drift against each other; each draws
    // smooth filaments along its zero line, about a character wide. Where they cross the light lifts a little, never to a blot.
    float tt=t*.12,a=0.,b=0.;
    for(int l=0;l<2;l++){
      float f=float(l),sc=5.4+f*2.4;
      vec2 q=(l==0?p:mat2(.8,-.6,.6,.8)*p)*sc;
      q+=vec2(sin(q.y*.45+tt*(1.+f*.3)),cos(q.x*.4-tt*(.8+f*.4)))*1.3;
      float v=sin(q.x+1.4*sin(q.y*.7+tt))+sin(q.y*1.1+1.2*sin(q.x*.8-tt*1.3))*.9;
      float wv=max(fwidth(v),1e-4);
      float line=(1.-smoothstep(.2,1.5,abs(v)/wv))*(l==0?.78:.62)+exp(-abs(v)/(wv*5.))*.16;
      if(l==0)a=line;else b=line;
    }
    float pulse=.85+.15*sin(tt*3.+p.x*1.7-p.y*1.1);
    float light=max(a,b)+.3*min(a,b);
    return vec3(clamp(light*light*pulse,0.,.78));
  }
  if(uScene==7){
    // Contour: a slow terrain read as survey lines about a character wide at any size; every fifth is an index line.
    float tt=t*.02;
    vec2 q=p*1.15+vec2(tt,-tt*.6);
    float h=noise(q)*.62+noise(q*2.07+3.1)*.27+noise(q*4.3-tt+7.)*.11;
    h+=.08*sin(tt*2.+p.x*.8);
    float k=h*13.,w=max(fwidth(k),1e-4),d=abs(fract(k+.5)-.5)/w;
    float major=mod(floor(k+.5),5.)<.5?1.:0.;
    return vec3((1.-smoothstep(.35,1.25-major*.25,d))*mix(.55,1.,major));
  }
  if(uScene==8){
    // Aurora: three curtains at different distances hang from the top. Far ones sit higher and dimmer; the nearest is tallest
    // and brightest. Each folds slowly and is brightest along its lower hem, fading upward. The rays are set per character
    // column, so the curtains read as vertical strokes at any stage size, from a small card to a phone.
    float tt=t*.05,a=0.,cw=uCell.x/uResolution.x;
    float col=floor(uv.x/cw+.5);
    for(int n=0;n<3;n++){
      float f=float(n),near=f/2.;
      float x=p.x*(1.3-near*.4)+f*3.7;
      float hem=-.28+near*.3+.16*sin(x*1.3+tt*(.9+f*.25)+f*2.)+.045*sin(x*3.4-tt*1.5+f);
      float d=hem-p.y;
      float body=d>0.?exp(-d/(.14+near*.26))*(.45+.55*exp(-d/.03)):exp(-d*d/.0002);
      float fold=.5+.5*sin(x*2.1+tt*.9+f*1.7+.7*sin(x*.8-tt*.6));
      float ray=mix(hash(vec2(col,f*7.1)),noise(vec2(col*.18+f*9.,tt*.7+f)),.55);
      float layer=clamp(body*(.1+.9*fold*fold)*(.2+.8*ray)*(.4+near*.6)*4.2,0.,1.);
      a=1.-(1.-a)*(1.-layer);
    }
    return vec3(smoothstep(.12,.9,a));
  }
  if(uScene==9){
    // Ripple: still water. Drops land here and there, each a few rings that widen and fade; the pointer drops its own.
    float tone=0.,g=.72;
    vec2 q=p/g,id=floor(q);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j),h=vec2(hash(c),hash(c+7.3));
      float period=5.+h.x*5.,age=fract(t*.3/period*4.+h.y);
      vec2 at=(c+.2+.6*h)*g;
      float d=length(p-at),r=age*.62;
      float rings=max(0.,cos((d-r)*34.))*exp(-pow((d-r)/.11,2.));
      tone+=rings*pow(1.-age,1.8)*smoothstep(0.,.06,age)*(.7+.3*h.x);
    }
    return vec3(clamp(tone*1.25,0.,1.));
  }
  if(uScene==10){
    // Halo: a slow breathing corona that frames the content, its rays turning seamlessly 360 degrees (no atan seam).
    vec2 r=vec2(min(.46,aspect*.4),min(.34,.36/max(aspect,.01)*.5+.2));
    vec2 e=p/r;
    float d=length(e),tt=t*.07,k=min(r.x,r.y);
    float breathe=1.+.04*sin(tt*3.1);
    vec2 dir=normalize(e+vec2(1e-5,0.));
    float c1=cos(tt),s1=sin(tt),c2=cos(-tt*1.35),s2=sin(-tt*1.35);
    vec2 d1=mat2(c1,-s1,s1,c1)*dir,d2=mat2(c2,-s2,s2,c2)*dir;
    float rays=.5+.5*noise(d1*2.4+vec2(3.1,1.7))*(.6+.4*noise(d2*5.2+vec2(7.3,4.9)));
    float s=(d-breathe)*k;
    float rim=exp(-pow(s/.03,2.));
    float corona=exp(-max(0.,s)/(.1+.08*rays))*smoothstep(-.04,.015,s)*rays*smoothstep(.36,.12,s);
    return vec3(clamp(rim*(.55+.45*rays)+corona*.85,0.,1.));
  }
  if(uScene==11){
    // Interference: two ring grids from slowly orbiting centres. Where they cross, broad moire bands open and close.
    float tt=t*.05;
    vec2 a=vec2(-.3+.12*sin(tt),.07*cos(tt*1.3)),b=vec2(.3+.1*cos(tt*.8),-.06*sin(tt*1.1));
    float f=6.2831853/max(px*4.6,.004);
    float m=cos(length(p-a)*f)+cos(length(p-b)*f);
    return vec3(smoothstep(.7,2.,m));
  }
  if(uScene==12){
    // Mesh: four soft lights on slow Lissajous paths, a gradient mesh written in characters.
    float tt=t*.07,m=0.;
    for(int n=0;n<4;n++){
      float f=float(n)*1.7;
      vec2 c=vec2(.66*sin(tt*(.7+f*.13)+f),.34*cos(tt*(.9-f*.07)+f*1.3));
      float s=.3+.07*sin(tt+f);
      m+=exp(-dot(p-c,p-c)/(s*s))*(.8-float(n)*.1);
    }
    return vec3(smoothstep(.06,1.1,m));
  }
  if(uScene==13){
    // Cascade: streaks fall in three depths. Far ones are frequent, faint, short and slow; near ones rare, long, bright and
    // quick. Each has a bright head and a tail that fades behind it, and a column can carry two streaks at once.
    float tone=0.,cw=uCell.x/uResolution.x,ch=uCell.y/uResolution.y;
    float col=floor(uv.x/cw+.5);
    for(int n=0;n<3;n++){
      float f=float(n);
      for(int k=0;k<2;k++){
        float seed=f*13.1+float(k)*41.7,h=hash(vec2(col,seed));
        if(h<1.-(.5-f*.15))continue;
        float speed=(.045+f*.07)*(.75+.5*hash(vec2(col,seed+2.)));
        float tail=.12+f*.16,y=fract(t*speed+hash(vec2(col,seed+5.)))*(1.+tail*2.)-tail;
        float d=y-uv.y;
        if(d<0.||d>tail)continue;
        float head=d<ch*1.2?1.:0.;
        tone=max(tone,max(head*(.55+f*.22),pow(1.-d/tail,1.7)*(.28+f*.3)));
      }
    }
    return vec3(clamp(tone,0.,1.));
  }
  if(uScene==14){
    // Constellation: points wander in their own cells; neighbours close enough are linked by fine lines. Each point is a
    // bright core in a soft halo, so it reads at card size as well as full width.
    float g=.23,tt=t*.18;
    vec2 q=p/g,id=floor(q);
    vec2 pts[9];
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j);
      float h=hash(c),k=hash(c+3.7);
      pts[(j+1)*3+i+1]=c+.5+.36*vec2(sin(tt*(.6+h)+h*6.28),cos(tt*(.5+k)+k*6.28));
    }
    float line=0.,star=0.,lw=max(px/g,.02);
    for(int n=0;n<9;n++){
      vec2 e=q-pts[n];
      float d2=dot(e,e),tw=.8+.2*sin(tt*3.+float(n)*1.7);
      star=max(star,max(exp(-d2/(lw*lw*1.6)),.38*exp(-d2/(lw*lw*7.)))*tw);
      for(int m=n+1;m<9;m++){
        vec2 a=pts[n],ba=pts[m]-a;
        float len=length(ba);
        if(len>1.35)continue;
        float hh=clamp(dot(q-a,ba)/dot(ba,ba),0.,1.);
        float d=length(q-a-ba*hh);
        line=max(line,(1.-smoothstep(lw*.3,lw*.75,d))*smoothstep(1.35,.6,len)*.72);
      }
    }
    return vec3(clamp(max(line,star),0.,1.));
  }
  if(uScene==15){
    // Topographic: domain-warped seismic elevation contours + heavier every-4th index isoline.
    float tt=t*.16;
    vec2 q=p*1.22;
    vec2 w=vec2(noise(q*.78+vec2(tt*.45,-tt*.32)+11.7),noise(q*.78+vec2(-tt*.35+7.1,tt*.42+11.7)))*.88;
    float elev=clamp(fbm(q+w)*1.24-.08,0.,1.);
    float band=elev*8.5,wb=max(fwidth(band),1e-4),dLine=abs(fract(band+.5)-.5)/wb;
    float contour=1.-smoothstep(.3,1.35,dLine);
    float idxBand=elev*2.125,wi=max(fwidth(idxBand),1e-4),dIdx=abs(fract(idxBand+.5)-.5)/wi;
    float indexLine=1.-smoothstep(.35,1.45,dIdx);
    float terrace=smoothstep(.26,.92,elev)*.22;
    return vec3(clamp(terrace+contour*.54+indexLine*.42,0.,1.));
  }
  if(uScene==16){
    // Ribbon: sweeping domain-warped silk ribbon folds with luminous crests and clean troughs.
    float tt=t*.22;
    vec2 q=p*1.12;
    vec2 w=vec2(fbm(q*.92+vec2(tt*.35,-tt*.22)+17.3),fbm(q*.92+vec2(-tt*.25+4.8,tt*.31+17.3)));
    float flow=q.x*1.48+q.y*.86+w.x*2.35+w.y*1.65-tt*.62;
    float fold=sin(flow*2.6)*.65+cos((q.x*.92-q.y*1.28+w.y*2.25)*2.2+tt*.48)*.35;
    float body=smoothstep(-.22,.76,fold)*.56;
    float crest=exp(-pow((fold-.62)/.18,2.))*.58;
    return vec3(clamp(body+crest,0.,1.));
  }
  if(uScene==17){
    // Zine: kinetic orbiting concentric ring grids with editorial 45-degree halftone moire.
    float tt=t*.30;
    vec2 ca=vec2(-.24+.16*cos(tt*.42+1.9),-.06+.16*sin(tt*.34+1.9));
    vec2 cb=vec2(.24+.18*sin(tt*.31+3.2),.06+.16*cos(tt*.39+2.5));
    float dA=length(p-ca),dB=length(p-cb);
    float rA=.5+.5*cos(dA*19.-tt*1.5),rB=.5+.5*cos(dB*16.+tt*1.2);
    float moire=abs(rA-rB);
    float carrier=(rA*.55+rB*.45)*.45+moire*.64;
    float c45=.70710678;
    vec2 rp=mat2(c45,-c45,c45,c45)*p;
    float screen=.88+.12*cos(rp.x*36.)*cos(rp.y*36.);
    float env=smoothstep(1.35,.22,min(dA,dB));
    return vec3(clamp(smoothstep(.16,.92,carrier*screen)*(.38+.62*env),0.,1.));
  }
  return vec3(0.);
}
// The source's brightness to the field's tone: levels, contrast and brightness, gamma, invert.
float transfer(float tone){
  vec2 levels=uLevelsFromMap>.5?texelFetch(uLevelMap,ivec2(0),0).rg:uLevels;
  tone=clamp((tone-levels.x)/max(levels.y-levels.x,.01),0.,1.);
  tone=clamp((tone-.5)*uContrast+.5+uBrightness,0.,1.);
  tone=pow(tone,1./uGamma);
  return uInvert>.5?1.-tone:tone;
}
// Hover scope: 1 where the pointer response may act. The map holds the source's soft subject coverage in alpha.
float hoverScope(vec2 uv){
  if(uScopeMode<.5||uScene!=0)return 1.;
  vec2 s=uv*uSourceMap.xy+uSourceMap.zw;
  vec4 scope=texture(uScope,clamp(s,0.,1.));
  // Red set: a source with no subject to key (measured on the GPU), where every scope acts everywhere.
  if(scope.r>.5)return 1.;
  float c=(s.x<0.||s.y<0.||s.x>1.||s.y>1.)?0.:scope.a;
  return uScopeMode<1.5?c:1.-c;
}
void main(){
  vec2 cell=floor(gl_FragCoord.xy);
  vec2 uv=(cell+.5)*uCell/uResolution;
  float aspect=uResolution.x/uResolution.y;
  float hs=hoverScope(uv);
  vec4 fluid=vec4(0.);
  // lift: signed tone change. The solver's flow brightens one side of each eddy and opens the other into gaps.
  float lift=0.,wake=0.,bend=1.,swirl=0.,speed=0.;
  if(uFluidOn>.5){
    vec4 raw=texture(uFluid,vec2(uv.x,1.-uv.y));
    if(uFluidMode>.5){
      vec2 v=raw.xy*uFluidTexel*vec2(aspect,1.)*hs;
      fluid=vec4(v,0.,1.);
      swirl=clamp(dot(v,vec2(.4,.65))*uGlow*.32,-.65,.65);
      speed=clamp(length(v)*uGlow*.055,0.,.38);
      bend=.4;
    } else {
      fluid=decodeFluid(raw);
      fluid.xyz*=hs;
      wake=clamp(fluid.z*uGlow,0.,1.);
      lift=wake*.55;
    }
  }
  vec2 drift=uDrift*.006*vec2(sin(uv.y*5.3+uTime*.6),cos(uv.x*4.1-uTime*.5));
  vec2 sampleAt=uv-vec2(fluid.x/aspect,-fluid.y)*uRefraction*bend+drift;
  float keep=0.;
  if(uClearMapOn>0.){
    // Text-shaped clear map: quiet right behind the content, and the field leans away from its edges so it flows round them.
    keep=texture(uClearMap,uv).r;
    vec2 t=uClearTexel*1.5;
    vec2 g=vec2(texture(uClearMap,uv+vec2(t.x,0.)).r-texture(uClearMap,uv-vec2(t.x,0.)).r,texture(uClearMap,uv+vec2(0.,t.y)).r-texture(uClearMap,uv-vec2(0.,t.y)).r);
    sampleAt+=g*vec2(1./aspect,1.)*uClearBend;
  }
  float spot=0.;
  if(uHoverMode==4||uHoverMode==5){
    vec2 d=(uv-uLight.xy)*vec2(aspect,1.);
    float q2=dot(d,d)/(uLightRadius*uLightRadius*2.2);
    // Loupe: flat-topped zoom with a soft rim. Reveal: a soft spot in the source's colours.
    if(uHoverMode==4) sampleAt-=(uv-uLight.xy)*exp(-q2*q2)*.45*uLight.z*min(1.,uLightGain*1.6)*hs;
    else spot=exp(-q2*1.6)*uLight.z*min(1.,uLightGain*1.6)*hs;
  }
  vec3 rgb,glow=vec3(0.);
  float sub[15];float subMean=-1.,subLo=0.,subHi=0.;
  if(uScene==0){
    vec2 s=sampleAt*uSourceMap.xy+uSourceMap.zw;
    bool inside=!(s.x<0.||s.y<0.||s.x>1.||s.y>1.);
    rgb=inside?textureLod(uSource,s,uLod).rgb:vec3(0.);
    if(uShapeOn>.5){
      vec2 cu=uCell/uResolution;
      subMean=0.;subLo=1.;subHi=0.;
      for(int j=0;j<5;j++)for(int i=0;i<3;i++){
        vec2 o=(vec2((float(i)+.5)/3.,(float(j)+.5)/5.)-.5)*cu,ss=(sampleAt+o)*uSourceMap.xy+uSourceMap.zw;
        float v=(ss.x<0.||ss.y<0.||ss.x>1.||ss.y>1.)?transfer(0.):transfer(dot(textureLod(uSource,ss,uShapeLod).rgb,vec3(.2126,.7152,.0722)));
        sub[j*3+i]=v;subMean+=v;subLo=min(subLo,v);subHi=max(subHi,v);
      }
      subMean/=15.;
    }
    if(uBackdrop>0.){
      vec2 b=(uv-vec2(fluid.x/aspect,-fluid.y)*uRefraction*bend*.5)*uSourceMap.xy+uSourceMap.zw;
      glow=(b.x<0.||b.y<0.||b.x>1.||b.y>1.)?vec3(0.):textureLod(uSource,b,uLod+3.).rgb*uBackdrop;
    }
  } else rgb=generated(sampleAt,aspect);
  float tone=transfer(dot(rgb,vec3(.2126,.7152,.0722)));
  // Shape sampling takes its tone from its parts, so the character's ink matches the cell's.
  if(subMean>=0.)tone=subMean;
  float flick=0.,trailFold=0.;
  // Reveal: under the spot the characters take the source's own colour and a little more ink.
  if(spot>0.)lift=spot*.22;
  if(uHoverMode==2){
    // Lantern: a soft light and its fading tail lift the characters they pass. Nothing moves the image.
    vec2 ap=vec2(aspect,1.),d=(uv-uLight.xy)*ap;
    float r2=uLightRadius*uLightRadius,glowL=uLight.z*exp(-dot(d,d)/r2);
    for(int i=0;i<12;i++){vec2 e=(uv-uTrail[i].xy)*ap;glowL+=uTrail[i].z*exp(-dot(e,e)/(r2*.55));}
    glowL=min(glowL,1.)*hs;
    float grain=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);
    lift=glowL*uLightGain*(.7+.6*grain);
    wake=glowL*.4;
    // A few letters at the light's rim step up the ramp and back, as if being retyped.
    flick=uFlicker*step(.9,fract(grain*13.7+floor(uClock*7.+grain*5.)*.37))*glowL*(1.-glowL)*4.;
  }
  if(uHoverMode==3){
    // Trail: the studio's ink field, as a 16-bit density. Sparse marks fill in, dense marks open up.
    vec4 ink=texture(uTrailMap,uv);
    float density=(ink.r*65280.+ink.g*255.)/65535.*uTrailAmount;
    float t=clamp(density/.38,0.,1.);
    trailFold=t*t*(3.-2.*t)*hs;
  }
  if(uFluidMode>.5&&uHoverMode==1){
    // Dark ground: any motion lights the characters. Lit ground: the flow lights one side of each eddy and opens the other.
    // A little cell-to-cell grain keeps the lit area a shimmer of letters rather than a solid block.
    float grain=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);
    lift=mix(abs(swirl)*.5+speed,swirl+speed*.35,smoothstep(.12,.55,tone))*(.65+.7*grain);
    wake=clamp(lift*1.6,0.,1.);
  }
  // The resting tone, before the pointer's response: a clear zone may quiet the one and keep part of the other.
  float calm=tone;
  tone=clamp(tone+lift,0.,1.);
  tone+=(1.-2.*tone)*trailFold;
  float hoverWake=clamp(max(wake,max(0.,tone-calm)),0.,1.);
  // Pulses: rings sent by the interface (field.pulse()), e.g. on a save or a notification.
  for(int i=0;i<4;i++){
    if(uPulse[i].w<=0.)continue;
    float dist=length((uv-uPulse[i].xy)*vec2(aspect,1.)),front=uPulse[i].z*.95;
    float ring=exp(-pow((dist-front)/.1,2.))*uPulse[i].w*exp(-uPulse[i].z*.85);
    tone=clamp(tone+ring*.85,0.,1.);
  }
  if(uTapOn>0.){
    // A surface tap: a signed lift (16 bits) and a glint, worked out on the CPU over the photo's own medium.
    vec4 tap=texture(uTapMap,uv);
    float lift=(tap.r*65280.+tap.g*255.)/65535.*2.-1.;
    tone=clamp(tone+(lift*1.25+tap.b)*uTapOn,0.,1.);
  }
  float rawTone=tone;
  tone*=1.-uVignette*smoothstep(.35,1.05,length((uv-.5)*vec2(min(aspect,1.8),1.)*2.));
  if(uClearMapOn>0.)tone*=1.-uClearMapOn*smoothstep(0.,1.,keep);
  if(uClear.z>0.){
    // Clear zone: the field fades out around content so text above it stays readable.
    vec2 half_=uClear.zw*.5*vec2(aspect,1.),q=(uv-uClear.xy-uClear.zw*.5)*vec2(aspect,1.);
    float dz;
    if(uClearShape>.5){vec2 e=abs(q)-half_;dz=length(max(e,0.))+min(max(e.x,e.y),0.);}
    else dz=(length(q/max(half_,vec2(1e-4)))-1.)*min(half_.x,half_.y);
    float keepZone=smoothstep(0.,uClearFeather,dz);
    tone=calm*keepZone+(tone-calm)*mix(keepZone,1.,uClearPointer);
  }
  // Blend: a shade between two characters takes the upper one in the share of cells a 4x4 Bayer pattern gives it.
  float level=tone*(uCount-1.),upper=fract(level)>=.5?1.:0.;
  if(uBlend>.5&&tone>.02&&tone<.98){
    ivec2 q=ivec2(mod(gl_FragCoord.xy,4.));
    upper=fract(level)>(BAYER[q.y*4+q.x]+.5)/16.?1.:0.;
  }
  if(subMean>=0.&&uOrder<.5&&tone>.008){
    // Shape: among the characters near the cell's tone, the one whose ink in each part best matches the cell's parts after the
    // hovers' lift. Each glyph's ink is scaled to its place on the ramp, so shape decides among glyphs and the ramp keeps the tone.
    float n=uCount-1.,d=tone-subMean,best=1e9,c0=floor(tone*n+.5);
    upper=0.;
    level=c0;
    // A cell without an edge in it keeps the character its tone gives: shape only decides where there is shape to follow.
    if(subHi-subLo>=uShapeGate){
      float subP[15], peakC=1e-4;
      for(int i=0;i<15;i++){float v=clamp(sub[i]+d,0.,1.);subP[i]=v;peakC=max(peakC,v);}
      for(int i=0;i<15;i++)subP[i]=pow(subP[i]/peakC,1.4);
      for(int k=-6;k<=6;k++){
        float g=c0+float(k);
        if(abs(float(k))>uShapeWindow||g<1.||g>n)continue;
        float r=g/n,invPeak=1./max(texelFetch(uShapes,ivec2(15,int(g)),0).r,.004),e=0.;
        for(int i=0;i<15;i++){float q=subP[i]-texelFetch(uShapes,ivec2(i,int(g)),0).r*invPeak;e+=q*q;}
        e=e/15.+uShapeTone*(tone-r)*(tone-r);
        if(e<best){best=e;level=g;}
      }
    }
  }
  float index=min(uCount-1.,floor(level)+upper+(flick>.5&&tone>.02?1.:0.));
  if(uOrder>1.5){
    // Scatter order: each cell keeps one character picked from the charset by a hash of its place, and the tone sets how
    // strongly it shows rather than which character it is, so a field of letters brightens and fades like a lit screen.
    index=tone>.008?1.+min(uCount-2.,floor(hash(cell*.731+vec2(19.17,3.71))*(uCount-1.))):0.;
  } else if(uOrder>.5){
    // Text order: the charset after its blank is read in sequence along each row, each row a few letters on, so words stay
    // legible. Every letter is there; the tone sets how strongly it shows, so the words fade out toward the field's quiet edges.
    float n=max(1.,uCount-1.);
    index=tone>.015?1.+mod(cell.x+cell.y*(floor(n*.38)+1.),n):0.;
    if(uWordCount>.5&&tone>.015){
      // One word a row, repeated with a space between, rows taking the words in turn and each a few letters along.
      int k=int(mod(cell.y,uWordCount));
      vec2 word=uWords[0];
      for(int i=1;i<8;i++)if(i==k)word=uWords[i];
      float at=mod(cell.x+cell.y*3.,word.y+1.);
      index=at<word.y?word.x+at:0.;
    }
  }
  vec3 hue=rgb/max(max(rgb.r,rgb.g),max(rgb.b,.03));
  hue=mix(vec3(dot(hue,vec3(.2126,.7152,.0722))),hue,uSaturation);
  vec3 base=uRampCount>1.5?rampAt(tone):uInk;
  vec3 ink=mix(base*mix(1.,.3+.7*tone,uRampCount>1.5?0.:uShade),clamp(hue*(.38+.62*tone),0.,1.),uSourceColor);
  // Scatter, text and inlay carry the tone in the ink's strength, which the pixel pass reads back as opacity or tile shade.
  if(uOrder>1.5||(uOrder>.5&&uMark==0)||uMark==17)ink=mix(base,hue,uSourceColor)*tone;
  vec3 lifted=uHighlightAuto>.5?ink/max(max(ink.r,ink.g),max(ink.b,.06)):uHighlight;
  ink=mix(ink,lifted,wake*.7);
  if(spot>0.)ink=mix(ink,clamp(rgb/max(max(rgb.r,rgb.g),max(rgb.b,.08))*(.45+.55*tone),0.,1.),spot);
  float underAlpha=max(uBackground.a,min(1.,max(glow.r,max(glow.g,glow.b))));
  vec3 under=min(uBackground.rgb*uBackground.a+glow,vec3(underAlpha));
  // Glyphs keep their atlas index, exact in 8 bits; the other marks keep the tone, and empty where the charset is blank.
  outInk=vec4(ink,uMark==0||uMark==17?index/255.:uMark==1?(tone>.003?tone:0.):index>0.?max(tone,1./255.):0.);
  outUnder=uStoreTone>.5?vec4(tone,rawTone,hoverWake,1.):vec4(under,underAlpha);
  // Highlights carry most of the light, as a lens blooms: the tone squared, so mid tones glow a little and shadows not at all.
  float lit=outInk.a>0.?tone*tone:0.;
  outGlow=vec4(ink*lit,lit);
}\`,Yr=(e,t=[])=>{let n=sl(e),a=Co(t);if(!a)return n;let i=(c,o,u,d=!1)=>{let m=c.indexOf(o);if(m<0||c.indexOf(o,m+1)>=0)throw new Error(\`The cell pass lost its effect anchor: \${o}\`);return d?c.slice(0,m)+u+c.slice(m):c.slice(0,m+o.length)+u+c.slice(m+o.length)},l=i(n,"void main(){",\`\${a.declarations}
\`,!0);return l=i(l,"float aspect=uResolution.x/uResolution.y;",\`
  vec2 pointer=uFxPointer.xy;float pointerOn=uFxPointer.z,motion=uFxPointer.w,time=uFxTime;
  vec3 fxInk=vec3(0.);float fxInkAmount=0.,fxGlyph=0.;\`),l=i(l,\`+drift;
\`,\`\${a.displace}
\`),l=i(l,"  tone*=1.-uVignette*",\`\${a.shade}
  tone=clamp(tone,0.,1.);
\`,!0),l=i(l,"+(flick>.5&&tone>.02?1.:0.));",\`
  if(tone>.008)index=clamp(index+floor(fxGlyph+.5),tone>.008?1.:0.,uCount-1.);\`),l=i(l,"ink=mix(ink,lifted,wake*.7);",\`
  ink=mix(ink,clamp(fxInk,0.,1.),clamp(fxInkAmount,0.,1.));\`),l},cl=\`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uAtlas, uCells, uUnder;
uniform vec2 uResolution, uCell, uPitch;
uniform float uColumns, uDotScale, uSourceColor;
uniform vec2 uDir;
uniform int uMark;
uniform int uSurface;
uniform vec2 uSurfaceInfo;
// Inlay accents: share of tiles, letter shuffle span, a seed that steps a few times a second, charset length.
uniform vec4 uInlay;
// Line marks: pitch in cell heights, weight, the share of cells that sparkle.
uniform vec4 uLine;
uniform vec4 uFade;
// Finishing passes: bloom amount and radius in cells, scanlines, grain; chromatic split, curvature, time, rows per scanline pair.
uniform vec4 uPost, uPost2;
// Vignette, glitch, dust, tint amount; the tint's colour and blend (0 colour, 1 multiply, 2 screen, 3 overlay).
uniform vec4 uPost3, uTint;
uniform sampler2D uGlow, uBlueNoise;
out vec4 outColor;
// Exact 64-level 8x8 ordered Bayer threshold (bit-interleave recurrence, zero texture overhead) and Jimenez Interleaved Gradient Noise (pattern-free blue-noise spectrum).
float bayer8(ivec2 p){
  int x=p.x&7,y=p.y&7;
  int q0=(((x&1)^(y&1))<<1)|(y&1);
  int q1=((((x>>1)&1)^((y>>1)&1))<<1)|((y>>1)&1);
  int q2=((((x>>2)&1)^((y>>2)&1))<<1)|((y>>2)&1);
  return (float((q0<<4)|(q1<<2)|q2)+.5)/64.;
}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
uint pcg(uint v){
  uint s=v*747796405u+2891336453u;
  uint w=((s>>((s>>28u)+4u))^s)*277803737u;
  return (w>>22u)^w;
}
float randU(uvec2 p,uint seed){return float(pcg(p.x^pcg(p.y^pcg(seed))))*(1./4294967295.);}
// 24fps monochrome silver-halide film grain at native Retina + CSS pixels (matches thermal camera darkroom craft).
vec3 surfThermalGrain(vec3 col,vec2 fc,float dpr,float timeSec,float strength){
  uvec2 px=uvec2(fc),cssPx=uvec2(fc/max(1.,dpr));
  uint fr=uint(floor(timeSec*24.))+29u;
  float fine=(randU(px,fr)+randU(px,fr+1013u))-1.;
  float tooth=(randU(cssPx,fr+2027u)+randU(cssPx,fr+3041u))-1.;
  float mono=fine*.58+tooth*.42;
  return clamp(col+vec3(mono*strength),0.,1.);
}
uniform vec3 uRamp[6];
uniform float uRampCount;
// The gradient map: the tone run through the ramp's stops, evenly spaced, faintest first.
vec3 rampAt(float t){
  float x=clamp(t,0.,1.)*(uRampCount-1.);
  int i=int(min(floor(x),uRampCount-2.));
  vec3 a=uRamp[0],b=uRamp[1];
  for(int k=1;k<5;k++)if(k==i){a=uRamp[k];b=uRamp[k+1];}
  return mix(a,b,clamp(x-float(i),0.,1.));
}
vec3 rampQuant(float t,float th){
  float x=clamp(t,0.,1.)*(uRampCount-1.);
  int i=int(min(floor(x),uRampCount-2.));
  int pick=fract(x)>th?min(int(uRampCount)-1,i+1):i;
  vec3 col=uRamp[0];
  for(int k=1;k<6;k++)if(k==pick)col=uRamp[k];
  return col;
}
// The Studio's print defaults: roughness .35, seed 7, registration .2 and its coral second ink. The screen angle is uDir (-35deg).
const float ROUGH=.35,SEED=7.;
const vec3 SECOND=vec3(.925,.404,.322);
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
/*__SURFACE_DECLS__*/
// Coverage of a signed distance given in device pixels.
float cover(float d){return clamp(.5-d,0.,1.);}
float box(vec2 p,vec2 lo,vec2 hi){vec2 a=clamp(p-lo,0.,1.)*clamp(hi-p,0.,1.);return a.x*a.y;}
float disc(vec2 p,vec2 c,float r){return r>.05?cover(length(p-c)-r):0.;}
float ellipse(vec2 p,vec2 c,vec2 r,float a){vec2 d=p-c;d=vec2(cos(a)*d.x+sin(a)*d.y,-sin(a)*d.x+cos(a)*d.y);float k=length(d/r);return cover((k-1.)*min(r.x,r.y));}
// World-anchored parallel cuts across direction d: period and width in cell heights, so lines run on from cell to cell.
float cuts(vec2 w,vec2 d,float period,float width,float px){
  if(width<=0.)return 0.;
  float proj=dot(vec2(-d.y,d.x),w);
  return cover((abs(fract(proj/period+.5)-.5)*period-width*.5)*px);
}
// Lays an ink over what is already down, multiplying where they overlap, as transparent inks do on paper.
void lay(inout vec3 rgb,inout float a,vec3 c,float k){
  float next=a+k*(1.-a);
  rgb=next>0.?(rgb*a*(1.-k)+mix(c,rgb*c,a)*k)/next:c;
  a=next;
}
vec4 drawAt(vec2 frag){
  vec2 DIR=uDir;
  // The pitch is the atlas cell, or a fractional one under cellFit 'fill', where each glyph sits centred in its stretched cell.
  vec2 cell=floor(frag/uPitch);
  vec4 ink=texelFetch(uCells,ivec2(cell),0),under=texelFetch(uUnder,ivec2(cell),0);
  vec2 local=frag-cell*uPitch;
  float coverage;
  vec3 rgb=ink.rgb;
  // Scatter and inlay: the cell's strength, read back from its ink, and the ink itself at full strength.
  float strength=1.;
  if(uFade.w>.5){
    float top=max(rgb.r,max(rgb.g,rgb.b));
    strength=uSourceColor>.5?top:clamp(top/max(max(uFade.r,max(uFade.g,uFade.b)),.004),0.,1.);
    rgb=uSourceColor>.5?rgb/max(top,.004):uFade.rgb;
  }
  if(uMark==0||uMark==17){
    float index=floor(ink.a*255.+.5);
    // Inlay shuffle: every tiled cell takes a letter from the upper charset, traded for a neighbour a few times a second, so a
    // tiled body flickers through its letters rather than banding by tone; the tile's shade still carries the tone.
    float hs=hash(cell*.917+uInlay.z*1.37);
    if(uMark==17&&uInlay.y>0.&&index>0.&&(index>=uInlay.w*.62||strength>=.2))index=clamp(max(index,ceil(uInlay.w*.62)+1.)+floor((hs-.5)*(2.*uInlay.y+1.)),ceil(uInlay.w*.62),uInlay.w-1.);
    ivec2 tile=ivec2(int(mod(index,uColumns)),int(floor(index/uColumns)));
    vec2 texel=floor(local-floor((uPitch-uCell)*.5));
    coverage=all(greaterThanEqual(texel,vec2(0.)))&&all(lessThan(texel,uCell))?texelFetch(uAtlas,tile*ivec2(uCell)+ivec2(texel),0).a:0.;
    if(uMark==17){
      // Inlay: a gapped tile in the ink, lighter the denser the cell, with its character set into it in a darker shade. Faint
      // cells keep only the character, so a shape's edge frays into specks; empty cells show a hairline grid.
      vec2 p=local+.5;
      float gap=max(1.,floor(min(uPitch.x,uPitch.y)*.08+.5));
      float plate=index>0.?smoothstep(.2,.32,strength)*box(p,vec2(0.),uPitch-gap):0.;
      // Tile and letter are the ink at two strengths over whatever ground lies below, so the inlay reads on light and dark pages:
      // the tile strengthens with the tone and the letter is cut back toward the ground.
      float face=(.18+.8*smoothstep(.05,.8,strength))*plate;
      // With shuffle on, tiles also vary a little in shade, as worn inlay does.
      if(uInlay.y>0.)face*=.8+.34*hs;
      float speck=coverage*min(1.,strength*6.)*(1.-plate);
      float grid=index>0.?0.:(1.-box(p,vec2(0.),uPitch-1.))*.035;
      float a=mix(face,face*.22,coverage*plate)+speck;
      // Accents: a few lit tiles carry a coloured letter, a tinted tile or a white glint, picked afresh with the seed.
      float ha=hash(cell*1.31+uInlay.z*.71+vec2(7.3,1.9));
      if(plate>0.&&ha<uInlay.x){
        float pick=hash(cell+uInlay.z*2.11+vec2(3.1,8.7));
        vec3 hue=pick<.16?vec3(.86,.27,.27):pick<.3?vec3(.92,.55,.2):pick<.42?vec3(.9,.78,.25):pick<.58?vec3(.35,.72,.38):pick<.72?vec3(.3,.72,.8):pick<.84?vec3(.32,.42,.92):vec3(.66,.42,.86);
        float kind=ha/uInlay.x;
        if(kind<.55){float k=coverage*plate;rgb=mix(rgb,hue,k);a=mix(a,1.,k);}
        else if(kind<.88){rgb=mix(rgb,hue,.55);}
        else{float k=coverage*plate;rgb=mix(rgb,vec3(1.),1.-k);a=mix(max(a,.96),face*.3,k);}
      }
      coverage=a>0.?a:grid;
    } else coverage*=strength;
  } else if(uMark==1){
    // Halftone: dot area follows tone, so midtones read true; edges are antialiased to one device pixel.
    float r=sqrt(ink.a)*min(uPitch.x,uPitch.y)*.5*uDotScale;
    coverage=ink.a>.003?clamp(r-length(local-uPitch*.5)+.5,0.,1.):0.;
  } else if(ink.a<=0.){
    coverage=0.;
  } else {
    float tone=ink.a,side=min(uPitch.x,uPitch.y);
    vec2 q=local/uPitch,c=uPitch*.5,p=local+.5;
    // Tiles fade with the tone in one ink, as the Studio's do; in source colour the colour already carries it.
    float fade=uSourceColor>.5?1.:tone,gap=max(.5,uPitch.x*.06),grain=hash(cell+SEED);
    vec2 w=(cell+q)*uPitch/uPitch.y;
    if(uMark==2)coverage=fade;
    else if(uMark==3)coverage=box(p,vec2(0.),uPitch-gap)*fade;
    else if(uMark==4){
      // Lego: a gapped brick, lit from above, with a raised stud ringed by its shadow.
      coverage=box(p,vec2(0.),uPitch-gap)*fade;
      rgb*=1.06-.14*q.y;
      float r=side*.28,d=length(local-c)-r,lit=clamp(dot(c-local,vec2(.6,.8))/r,-1.,1.);
      rgb=mix(rgb,mix(rgb,vec3(1.),.2+.12*lit),cover(d));
      rgb=mix(rgb,rgb*.72,cover(abs(d)-max(.5,side*.04)));
    } else if(uMark==5){
      // Voxel: an isometric cube; top, left and right faces at full, .72 and .42 strength.
      float h=.5*abs(q.x-.5);
      coverage=cover(-min(q.y-h,1.-h-q.y)*uPitch.y)*cover(-min(q.x,1.-q.x)*uPitch.x);
      coverage*=mix(q.x<.5?.72:.42,1.,cover((q.y-(.5-h))*uPitch.y))*fade;
    } else if(uMark==6){
      // Disco: a gapped mirror tile, its upper facet catching light and its lower in shade.
      coverage=box(p,vec2(0.),uPitch-gap)*fade;
      rgb=q.y<.35?mix(rgb,vec3(1.),.1+grain*.25):q.y>.65?rgb*.75:rgb;
    } else if(uMark==18){
      // Tick: a printed glow. A smooth wash carries the light; over it every cell holds one short upright tick whose strength
      // steps through four levels by a 64-level 8x8 ordered Bayer threshold, so mid tones read as a silky printed screen that melts into the core.
      float th=bayer8(ivec2(cell));
      float tw=max(1.,floor(uPitch.x*.28+.5)),tl=max(2.,floor(uPitch.y*.46+.5));
      vec2 lo=floor(c-vec2(tw,tl)*.5);
      float bar=box(p,lo,lo+vec2(tw,tl));
      float lvl=clamp(floor(tone*4.+th)/4.,0.,1.);
      float melt=1.-smoothstep(.7,.96,tone);
      float at=bar*melt*(.42+.58*lvl);
      bool ramped=uRampCount>1.5&&uSourceColor<.5;
      float aw=ramped?pow(smoothstep(.08,.88,tone),1.4):tone*tone*.92;
      vec3 W=ramped?rampAt(tone):rgb,T=ramped?rampAt(min(1.,lvl+.38)):rgb;
      float a=at+aw*(1.-at);
      rgb=a>0.?(T*at+W*aw*(1.-at))/a:W;
      coverage=a;
    } else if(uMark==19){
      // Bayer: one gapped square a cell, on or off by a 64-level 8x8 ordered threshold at two strengths, so a picture steps smoothly
      // through empty, half and full squares in the brand's tones without coarse 4x4 grid blocks.
      float th=bayer8(ivec2(cell)),g=max(1.,floor(min(uPitch.x,uPitch.y)*(1.-uDotScale)+.5));
      float lvl=tone>.5+th*.5?1.:tone>th*.5?.5:0.;
      // An empty cell keeps a small faint square, so the ground reads as a dot grid that the picture fills.
      vec2 d=floor(c-max(1.,floor(min(uPitch.x,uPitch.y)*.3))*.5);
      coverage=lvl>0.?box(p,vec2(0.),uPitch-g)*lvl:box(p,d,d+max(1.,floor(min(uPitch.x,uPitch.y)*.3)))*.35;
    } else if(uMark==20){
      // Blue noise: GPU-baked 128x128 isotropic toroidal Void-and-Cluster + radial FFT blue-noise threshold (zero 4K tiling or crosshatch).
      float th=texelFetch(uBlueNoise,ivec2(cell)&127,0).r;
      float g=uDotScale>=.98?0.:max(1.,floor(min(uPitch.x,uPitch.y)*(1.-uDotScale)+.5));
      coverage=tone>th?(g>0.?box(p,vec2(0.),uPitch-g):1.):0.;
    } else if(uMark==7){
      // Dither: a fine 64-level 8x8 Bayer screen at about five dots a cell, lit where the cell's tone passes the threshold.
      ivec2 b=ivec2(floor(frag/max(1.,floor(side/5.))));
      coverage=tone>bayer8(b)?1.:0.;
    } else if(uMark==8){
      // Hex: a flat-topped hexagon filling the cell.
      vec2 h=abs((local-c)/(uPitch*.49));
      coverage=cover(max(h.y-.866,h.x*.866+h.y*.5-.866)*side*.49)*fade;
    } else if(uMark==9){
      // LED: a round lamp with a soft halo and a specular glint, separated by an unlit matrix.
      float r=side*.39,d=length(local-c);
      coverage=max(cover(d-r),.3*exp(-pow(max(0.,d-r)/(side*.12),2.)))*fade;
      rgb=mix(rgb,vec3(1.),.35*disc(local,uPitch*vec2(.43,.4),side*.11));
    } else if(uMark==10){
      // CMYK: the cell's hue separated into offset cyan, magenta and yellow dots, each sized by its share of the tone. The
      // key screen carries the neutral share in the ink's own lightness, since a light ink on a dark page has no black.
      float top=max(rgb.r,max(rgb.g,rgb.b)),low=min(rgb.r,min(rgb.g,rgb.b));
      vec3 cmy=(top-rgb)/max(top,.001);
      float a=0.;vec3 col=vec3(1.);
      lay(col,a,vec3(top),disc(local,c,side*.48*sqrt(tone*low/max(top,.001))));
      lay(col,a,vec3(0.,1.,1.),disc(local,uPitch*vec2(.36,.36),side*.48*sqrt(tone*cmy.x)));
      lay(col,a,vec3(1.,0.,1.),disc(local,uPitch*vec2(.64,.36),side*.48*sqrt(tone*cmy.y)));
      lay(col,a,vec3(1.,1.,0.),disc(local,uPitch*vec2(.5,.66),side*.48*sqrt(tone*cmy.z)));
      rgb=col;coverage=a;
    } else if(uMark==11||uMark==16){
      // Stipple and pointillism: four jittered marks a cell, their size following the tone.
      coverage=0.;vec3 col=rgb;
      for(int m=0;m<4;m++){
        vec2 o=vec2(float(m%2),float(m/2));
        float j=hash(cell*2.+o+SEED),jy=hash(cell+o*11.+SEED+1.);
        vec2 at=((o+.5)/2.+(vec2(j,jy)-.5)*ROUGH*.28)*uPitch;
        float r=min(min(min(at.x,uPitch.x-at.x),min(at.y,uPitch.y-at.y)),side*min(.245,.21*sqrt(tone)*(1.-ROUGH*j*.35)));
        float k=uMark==11?disc(local,at,r):ellipse(local,at,vec2(r,r*.64),j*3.14159);
        if(uMark==16&&k>coverage)col=uSourceColor>.5?clamp(rgb+(j-.5)*ROUGH*.25*vec3(1.,-.4,-1.),0.,1.):rgb*(1.+(j-.5)*ROUGH*.5);
        coverage=max(coverage,k);
      }
      rgb=col;
    } else if(uMark==12||uMark==13){
      // Engraving and crosshatch: parallel cuts whose weight follows the tone; crossings join only in the darker tones.
      float cv=tone*(1.-ROUGH*grain*.3),px=uPitch.y,P=uLine.x,W=uLine.y*.72*P;
      coverage=cuts(w,DIR,P,min(.94*P,W*cv),px);
      if(uMark==13){
        coverage=max(coverage,cuts(w,vec2(-DIR.y,DIR.x),P,min(.94*P,W*max(0.,cv*1.5-.3)),px)*step(.2,cv));
        coverage=max(coverage,cuts(w,normalize(DIR+vec2(-DIR.y,DIR.x)),P,min(.94*P,W*max(0.,cv*2.-1.2)),px)*step(.6,cv));
      }
      // Sparkle: now and then a lit cell catches a small bright square, picked afresh a few times a second.
      if(uLine.z>0.&&tone>.2&&hash(cell*1.7+uInlay.z*.53)<uLine.z){float sq=max(1.,floor(side*.3+.5));vec2 lo=floor(c-sq*.5);float k=box(p,lo,lo+sq);coverage=max(coverage,k);rgb=mix(rgb,vec3(1.),k*.6);}
    } else if(uMark==14){
      // Woodblock: broad carved bands in five stepped weights, their edges wavering along the grain.
      float cv=ceil(tone*(1.-ROUGH*grain*.3)*5.)/5.,width=min(.94,.72*cv);
      float proj=dot(vec2(-DIR.y,DIR.x),w),line=floor(proj+.5),along=dot(DIR,w);
      float cut=sin(along*5.3+line*1.9+SEED)*.5+sin(along*13.1+line)*.25;
      coverage=cover((abs(proj-line)-width*.5*(1.+ROUGH*cut*.5))*uPitch.y);
    } else if(uMark==15){
      // Risograph: two offset screens, the main ink and the coral second ink, misregistered along the screen angle.
      float split=uSourceColor>.5?clamp(.5+(rgb.r-rgb.b)*.5,0.,1.):.5,r=side*min(.48,.44*sqrt(tone));
      float a=0.;vec3 col=rgb;
      lay(col,a,rgb,disc(local,c,r*sqrt(.35+(1.-split)*.65)));
      lay(col,a,SECOND,disc(local,c+DIR*.2*.38*side,r*sqrt(.3+split*.7)*(1.-ROUGH*hash(cell+SEED+13.)*.3)));
      rgb=col;coverage=a;
    } else coverage=0.;
  }
  if(uSurface>0)return vec4(rgb,coverage);
  return vec4(rgb*coverage+under.rgb*(1.-coverage),coverage+under.a*(1.-coverage));
}
void main(){
  vec2 frag=vec2(gl_FragCoord.x,uResolution.y-gl_FragCoord.y);
  if(uPost2.y>0.){
    // Curvature: the picture bows outward as on a tube, normalised so its corners stay near the frame; outside it is empty.
    vec2 q=frag/uResolution-.5;
    float k=uPost2.y*.5;
    q=q*(1.+k*dot(q,q)*vec2(1.,1.))/(1.+k*.5);
    frag=(q+.5)*uResolution;
    if(frag.x<0.||frag.y<0.||frag.x>=uResolution.x||frag.y>=uResolution.y){outColor=vec4(0.);return;}
  }
  // Glitch: a few bands of rows slip sideways, new ones a few times a second, each with its colour split apart.
  float slip=0.;
  if(uPost3.y>0.){
    float band=floor(frag.y/(uPitch.y*1.5)),step=floor(uPost2.z*6.);
    if(hash(vec2(band,step))>1.-uPost3.y*.3)slip=(hash(vec2(band,step+3.))-.5)*uResolution.x*.1*uPost3.y;
    frag.x=clamp(frag.x+slip,0.,uResolution.x-1.);
  }
  vec4 c=uSurface<=2?drawAt(frag):vec4(0.);
  /*__SURFACE_BODY__*/
  if(slip!=0.){
    vec2 o=vec2(max(2.,abs(slip)*.15),0.);
    vec4 r=drawAt(clamp(frag+o,vec2(0.),uResolution-1.)),b=drawAt(clamp(frag-o,vec2(0.),uResolution-1.));
    c=vec4(r.r,c.g,b.b,max(c.a,max(r.a,b.a)));
  }
  if(uPost2.x>0.){
    // Chromatic split: red and blue drawn a little apart, more toward the edges.
    vec2 q=frag/uResolution-.5,d=q*dot(q,q)*uPost2.x*uResolution.y*.08+normalize(q+1e-5)*uPost2.x*1.5;
    vec4 r=drawAt(clamp(frag+d,vec2(0.),uResolution-1.)),b=drawAt(clamp(frag-d,vec2(0.),uResolution-1.));
    c=vec4(r.r,c.g,b.b,max(c.a,max(r.a,b.a)));
  }
  if(uPost.x>0.){
    // Bloom: the cells' light, blurred through its mip chain at two radii, laid over in screen-like fashion.
    vec2 uv=frag/uPitch/vec2(textureSize(uGlow,0));
    float l=log2(max(uPost.y,.5));
    vec3 g=textureLod(uGlow,uv,l).rgb*.55+textureLod(uGlow,uv,l+1.5).rgb*.45;
    vec3 add=g*uPost.x;
    c.rgb=c.rgb+add*(1.-c.rgb*.5);
    c.a=max(c.a,min(1.,max(add.r,max(add.g,add.b))));
  }
  if(uPost.z>0.){
    // Scanlines: two thin dark bands a text row, as on a tube.
    float s=.5-.5*cos(frag.y*6.2831853*uPost2.w/uPitch.y);
    c.rgb*=1.-uPost.z*.45*s;
  }
  if(uPost.w>0.){
    // Film grain, new each frame, in the drawn light only so a transparent ground stays clear.
    float n=hash(floor(frag)+fract(uPost2.z*7.13)*vec2(91.7,37.3))-.5;
    c.rgb=clamp(c.rgb+n*uPost.w*.22*c.a,0.,1.);
  }
  if(uPost3.w>0.&&c.a>0.){
    // Tint, on the colour before its alpha: 'color' keeps each character's lightness and takes the tint's hue.
    vec3 rgb=c.rgb/c.a,t=uTint.rgb,m;
    float lum=dot(rgb,vec3(.299,.587,.114));
    if(uTint.w<.5)m=clamp(t+(lum-dot(t,vec3(.299,.587,.114))),0.,1.);
    else if(uTint.w<1.5)m=rgb*t;
    else if(uTint.w<2.5)m=1.-(1.-rgb)*(1.-t);
    else m=mix(2.*rgb*t,1.-2.*(1.-rgb)*(1.-t),step(.5,rgb));
    c.rgb=mix(rgb,m,uPost3.w)*c.a;
  }
  if(uPost3.z>0.){
    // Film dust: sparse specks and short hairs of the ink, drifting to new places twice a second.
    vec2 g=floor(frag/max(2.,uPitch.y*.2));float tt=floor(uPost2.z*2.);
    float speck=step(1.-uPost3.z*.004,hash(g+tt*vec2(17.,29.)));
    vec2 h=floor(frag/vec2(max(2.,uPitch.y*.15),uPitch.y*3.));
    float hair=step(1.-uPost3.z*.0015,hash(h+tt*vec2(5.,11.)+3.))*step(abs(fract(frag.x/max(2.,uPitch.y*.15))-.5),.18);
    float k=max(speck,hair)*.7;
    c=vec4(c.rgb+uFade.rgb*k*(1.-c.a),c.a+k*(1.-c.a));
  }
  if(uPost3.x>0.){
    // Vignette: the drawn layer fades toward the edges, so it works over a light page and a dark one alike.
    vec2 q=frag/uResolution-.5;
    c*=1.-uPost3.x*smoothstep(.18,.72,length(q*vec2(uResolution.x/uResolution.y,1.)*.75));
  }
  outColor=c;
}\`,ul=\`
uniform sampler2D uSurfSource;
uniform vec4 uSurfSourceMap;
uniform int uSurfScene;
uniform float uSurfScale;
uniform vec4 uSurfClear, uSurfClearInfo;
uniform vec4 uSurfPulse[4];
float sNoise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float sFbm(vec2 p){float v=0.,a=.5;mat2 rot=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){v+=a*sNoise(p);p=rot*p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
// Exact 4-tap hardware-bilinear cubic B-spline filter (C2 smooth, strictly non-negative weights -> zero ringing or stair-stepping).
vec4 sampleSurfCubic(sampler2D tex,vec2 uv){
  vec2 sz=vec2(textureSize(tex,0));
  vec2 p=uv*sz-.5,f=fract(p),i=p-f,f2=f*f,f3=f2*f;
  vec2 w0=(1./6.)*(-f3+3.*f2-3.*f+1.);
  vec2 w1=(1./6.)*(3.*f3-6.*f2+4.);
  vec2 w2=(1./6.)*(-3.*f3+3.*f2+3.*f+1.);
  vec2 w3=(1./6.)*f3;
  vec2 s0=w0+w1,s1=w2+w3;
  vec2 t0=clamp((i-.5+w1/s0)/sz,vec2(.5)/sz,vec2(1.)-.5/sz);
  vec2 t1=clamp((i+1.5+w3/s1)/sz,vec2(.5)/sz,vec2(1.)-.5/sz);
  return (textureLod(tex,vec2(t0.x,t0.y),0.)*s0.x+textureLod(tex,vec2(t1.x,t0.y),0.)*s1.x)*s0.y
       +(textureLod(tex,vec2(t0.x,t1.y),0.)*s0.x+textureLod(tex,vec2(t1.x,t1.y),0.)*s1.x)*s1.y;
}
// Smooth 3x3 B-spline hover wake read from uUnder.b (captures Lantern, Fluid, Trail, and custom hover effects cleanly).
float sampleSurfWake(vec2 frag){
  ivec2 sz=textureSize(uUnder,0);
  vec2 p=frag/uPitch-.5,i=floor(p),f=fract(p);
  vec2 w0=(1.-f)*(1.-f)*.5,w1=.5+f-f*f,w2=f*f*.5;
  float sum=0.;
  for(int dy=-1;dy<=1;dy++){
    float wy=dy==-1?w0.y:dy==0?w1.y:w2.y;
    for(int dx=-1;dx<=1;dx++){
      float wx=dx==-1?w0.x:dx==0?w1.x:w2.x;
      ivec2 cc=clamp(ivec2(i)+ivec2(dx,dy),ivec2(0),sz-1);
      sum+=texelFetch(uUnder,cc,0).b*(wx*wy);
    }
  }
  return clamp(sum,0.,1.);
}
float generatedSurf(vec2 uv,float aspect){
  vec2 p=(uv-.5)*vec2(aspect,1.)*uSurfScale;
  float uTime=uSurfaceInfo.x;
  float t=uTime+40.,px=uPitch.y/max(1.,uResolution.y)*uSurfScale;
  float fwScale=max(1.,uPitch.y*.32);
  if(uSurfScene==1){
    float tt=uTime*.08;
    vec2 q=vec2(sFbm(p*1.6+tt),sFbm(p*1.6-tt+3.1));
    return smoothstep(.24,.84,sFbm(p*1.8+q*1.6+vec2(tt*.6,-tt*.4)));
  }
  if(uSurfScene==2){
    float r=.36,d=length(p),a=uTime*.25;
    vec3 l=normalize(vec3(cos(a)*.8,.55,sin(a)*.6+.6));
    if(d<r){
      vec3 n=normalize(vec3(p.x,-p.y,sqrt(r*r-d*d)));
      float diffuse=max(dot(n,l),0.),rim=pow(1.-n.z,2.5);
      float lon=atan(n.x,n.z)+uTime*.35,lat=asin(clamp(n.y,-1.,1.));
      float bands=.5+.25*sin(lat*14.)+.25*sin(lon*6.);
      return clamp(diffuse*.85+rim*.5+bands*.12,0.,1.);
    }
    return exp(-pow((d-r)*9.,2.))*.42;
  }
  if(uSurfScene==4){
    float tt=uTime*.045;
    vec2 q=p*1.15;
    vec2 w=vec2(sFbm(q*.7+vec2(tt,-tt*.7)),sFbm(q*.7+vec2(4.3-tt*.8,tt+1.7)));
    float n=sFbm(q+w*1.3+vec2(tt*.4,tt*.25));
    return smoothstep(.34,.74,n);
  }
  if(uSurfScene==5){
    float s=sin((dot(p,vec2(.94,.33))/.95-uTime/9.)*6.2831853);
    float c=sin((dot(p,vec2(.6,-.8))/.58-uTime/13.)*6.2831853+s*.9);
    float k=sin((dot(p,vec2(-.29,.96))/.36+uTime/17.)*6.2831853);
    return smoothstep(.26,.90,.5+.5*(s*.5+c*.35+k*.15));
  }
  if(uSurfScene==6){
    float tt=t*.12,a=0.,b=0.;
    for(int l=0;l<2;l++){
      float f=float(l),sc=5.4+f*2.4;
      vec2 q=(l==0?p:mat2(.8,-.6,.6,.8)*p)*sc;
      q+=vec2(sin(q.y*.45+tt*(1.+f*.3)),cos(q.x*.4-tt*(.8+f*.4)))*1.3;
      float v=sin(q.x+1.4*sin(q.y*.7+tt))+sin(q.y*1.1+1.2*sin(q.x*.8-tt*1.3))*.9;
      float wv=max(fwidth(v),1e-4)*fwScale;
      float line=(1.-smoothstep(.25,1.6,abs(v)/wv))*(l==0?.84:.68)+exp(-abs(v)/(wv*3.8))*.34;
      if(l==0)a=line;else b=line;
    }
    float pulse=.88+.12*sin(tt*3.+p.x*1.7-p.y*1.1);
    float light=max(a,b)+.34*min(a,b);
    return clamp(pow(max(0.,light),1.25)*pulse*.94,0.,1.);
  }
  if(uSurfScene==7){
    float tt=t*.02;
    vec2 q=p*1.15+vec2(tt,-tt*.6);
    float h=sNoise(q)*.62+sNoise(q*2.07+3.1)*.27+sNoise(q*4.3-tt+7.)*.11;
    h+=.08*sin(tt*2.+p.x*.8);
    float k=h*13.,w=max(fwidth(k),1e-4)*fwScale,d=abs(fract(k+.5)-.5)/w;
    float major=mod(floor(k+.5),5.)<.5?1.:0.;
    float line=(1.-smoothstep(.35,1.45-major*.2,d))*mix(.60,1.,major);
    float glow=exp(-d*.52)*mix(.18,.36,major);
    float relief=smoothstep(.28,.88,h)*.18;
    return clamp(relief+line*.78+glow,0.,1.);
  }
  if(uSurfScene==8){
    float tt=t*.05,a=0.;
    for(int n=0;n<3;n++){
      float f=float(n),near=f/2.;
      float x=p.x*(1.3-near*.4)+f*3.7;
      float hem=-.28+near*.3+.16*sin(x*1.3+tt*(.9+f*.25)+f*2.)+.045*sin(x*3.4-tt*1.5+f);
      float d=hem-p.y;
      float body=d>0.?exp(-d/(.14+near*.26))*(.45+.55*exp(-d/.03)):exp(-d*d/.0004);
      float fold=.5+.5*sin(x*2.1+tt*.9+f*1.7+.7*sin(x*.8-tt*.6));
      float ray=.35+.65*sNoise(vec2(p.x*22.+f*9.,tt*.7+f))*(.65+.35*sNoise(vec2(p.x*64.-f*4.,tt*1.1)));
      float layer=clamp(body*(.12+.88*fold*fold)*(.25+.75*ray)*(.4+near*.6)*4.0,0.,1.);
      a=1.-(1.-a)*(1.-layer);
    }
    return smoothstep(.10,.90,a);
  }
  if(uSurfScene==9){
    float tone=0.,g=.72;
    vec2 q=p/g,id=floor(q);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j),h=vec2(hash(c),hash(c+7.3));
      float period=5.+h.x*5.,age=fract(t*.3/period*4.+h.y);
      vec2 at=(c+.2+.6*h)*g;
      float d=length(p-at),r=age*.62;
      float rings=max(0.,cos((d-r)*34.))*exp(-pow((d-r)/.11,2.));
      tone+=rings*pow(1.-age,1.8)*smoothstep(0.,.06,age)*(.7+.3*h.x);
    }
    return clamp(tone*1.32,0.,1.);
  }
  if(uSurfScene==10){
    vec2 r=vec2(min(.46,aspect*.4),min(.34,.36/max(aspect,.01)*.5+.2));
    vec2 e=p/r;
    float d=length(e),tt=t*.07,k=min(r.x,r.y);
    float breathe=1.+.04*sin(tt*3.1);
    vec2 dir=normalize(e+vec2(1e-5,0.));
    float c1=cos(tt),s1=sin(tt),c2=cos(-tt*1.35),s2=sin(-tt*1.35);
    vec2 d1=mat2(c1,-s1,s1,c1)*dir,d2=mat2(c2,-s2,s2,c2)*dir;
    float rays=.5+.5*sNoise(d1*2.4+vec2(3.1,1.7))*(.6+.4*sNoise(d2*5.2+vec2(7.3,4.9)));
    float s=(d-breathe)*k;
    float rim=exp(-pow(s/.024,2.));
    float corona=exp(-max(0.,s)/(.11+.08*rays))*smoothstep(-.045,.015,s)*rays*smoothstep(.38,.12,s);
    return clamp(rim*(.52+.40*rays)+corona*.74,0.,1.);
  }
  if(uSurfScene==11){
    float tt=t*.05;
    vec2 a=vec2(-.3+.12*sin(tt),.07*cos(tt*1.3)),b=vec2(.3+.1*cos(tt*.8),-.06*sin(tt*1.1));
    float f=6.2831853/max(px*4.6,.004);
    float m=cos(length(p-a)*f)+cos(length(p-b)*f);
    return smoothstep(.55,1.98,m);
  }
  if(uSurfScene==12){
    float tt=t*.07,m=0.;
    for(int n=0;n<4;n++){
      float f=float(n)*1.7;
      vec2 c=vec2(.66*sin(tt*(.7+f*.13)+f),.34*cos(tt*(.9-f*.07)+f*1.3));
      float s=.3+.07*sin(tt+f);
      m+=exp(-dot(p-c,p-c)/(s*s))*(.8-float(n)*.1);
    }
    return smoothstep(.05,1.08,m);
  }
  if(uSurfScene==13){
    float tone=0.,cw=uPitch.x/max(1.,uResolution.x),ch=uPitch.y/max(1.,uResolution.y);
    float col=floor(uv.x/cw);
    float xProf=exp(-pow((fract(uv.x/cw)-.5)*2.9,2.));
    for(int n=0;n<3;n++){
      float f=float(n);
      for(int k=0;k<2;k++){
        float seed=f*13.1+float(k)*41.7,h=hash(vec2(col,seed));
        if(h<1.-(.5-f*.15))continue;
        float speed=(.045+f*.07)*(.75+.5*hash(vec2(col,seed+2.)));
        float tail=.12+f*.16,y=fract(t*speed+hash(vec2(col,seed+5.)))*(1.+tail*2.)-tail;
        float d=y-uv.y;
        if(d<0.||d>tail)continue;
        float head=exp(-pow(d/(ch*1.1),2.));
        tone=max(tone,max(head*(.65+f*.18),pow(1.-d/tail,1.6)*(.32+f*.32))*xProf);
      }
    }
    return clamp(tone,0.,1.);
  }
  if(uSurfScene==14){
    float g=.23,tt=t*.18;
    vec2 q=p/g,id=floor(q);
    vec2 pts[9];
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j);
      float h=hash(c),k=hash(c+3.7);
      pts[(j+1)*3+i+1]=c+.5+.36*vec2(sin(tt*(.6+h)+h*6.28),cos(tt*(.5+k)+k*6.28));
    }
    float line=0.,star=0.,lw=max(px/g*.65,.016);
    for(int n=0;n<9;n++){
      vec2 e=q-pts[n];
      float d2=dot(e,e),tw=.82+.18*sin(tt*3.+float(n)*1.7);
      star=max(star,max(exp(-d2/(lw*lw*2.0)),.44*exp(-d2/(lw*lw*11.)))*tw);
      for(int m=n+1;m<9;m++){
        vec2 a=pts[n],ba=pts[m]-a;
        float len=length(ba);
        if(len>1.35)continue;
        float hh=clamp(dot(q-a,ba)/dot(ba,ba),0.,1.);
        float d=length(q-a-ba*hh);
        float seg=(1.-smoothstep(lw*.22,lw*.82,d))*.78+exp(-d/(lw*2.2))*.30;
        line=max(line,seg*smoothstep(1.35,.55,len));
      }
    }
    return clamp(max(line,star),0.,1.);
  }
  if(uSurfScene==15){
    float tt=t*.16;
    vec2 q=p*1.22;
    vec2 w=vec2(sNoise(q*.78+vec2(tt*.45,-tt*.32)+11.7),sNoise(q*.78+vec2(-tt*.35+7.1,tt*.42+11.7)))*.88;
    float elev=clamp(sFbm(q+w)*1.24-.08,0.,1.);
    float band=elev*8.5,wb=max(fwidth(band),.0028*uSurfScale)*fwScale,dLine=abs(fract(band+.5)-.5)/wb;
    float contour=1.-smoothstep(.32,1.4,dLine);
    float idxBand=elev*2.125,wi=max(fwidth(idxBand),.0008*uSurfScale)*fwScale,dIdx=abs(fract(idxBand+.5)-.5)/wi;
    float indexLine=1.-smoothstep(.36,1.5,dIdx);
    float terrace=smoothstep(.25,.92,elev)*.26;
    float halo=exp(-dLine*.55)*.18+exp(-dIdx*.48)*.26;
    return clamp(terrace+contour*.54+indexLine*.42+halo,0.,1.);
  }
  if(uSurfScene==16){
    float tt=t*.22;
    vec2 q=p*1.12;
    vec2 w=vec2(sFbm(q*.92+vec2(tt*.35,-tt*.22)+17.3),sFbm(q*.92+vec2(-tt*.25+4.8,tt*.31+17.3)));
    float flow=q.x*1.48+q.y*.86+w.x*2.35+w.y*1.65-tt*.62;
    float fold=sin(flow*2.6)*.65+cos((q.x*.92-q.y*1.28+w.y*2.25)*2.2+tt*.48)*.35;
    float body=smoothstep(-.22,.76,fold)*.58;
    float crest=exp(-pow((fold-.62)/.18,2.))*.58;
    return clamp(body+crest,0.,1.);
  }
  if(uSurfScene==17){
    float tt=t*.30;
    vec2 ca=vec2(-.24+.16*cos(tt*.42+1.9),-.06+.16*sin(tt*.34+1.9));
    vec2 cb=vec2(.24+.18*sin(tt*.31+3.2),.06+.16*cos(tt*.39+2.5));
    float dA=length(p-ca),dB=length(p-cb);
    float rA=.5+.5*cos(dA*19.-tt*1.5),rB=.5+.5*cos(dB*16.+tt*1.2);
    float moire=abs(rA-rB);
    float carrier=(rA*.55+rB*.45)*.45+moire*.64;
    float c45=.70710678;
    vec2 rp=mat2(c45,-c45,c45,c45)*p;
    float screen=.92+.08*cos(rp.x*42.)*cos(rp.y*42.);
    float env=smoothstep(1.35,.22,min(dA,dB));
    return clamp(smoothstep(.16,.92,carrier*screen)*(.38+.62*env),0.,1.);
  }
  return 0.;
}\`,fl=\`
  {
    vec2 uv=frag/max(vec2(1.),uResolution);
    float aspect=uResolution.x/max(1.,uResolution.y);
    float rawVal=0.;
    if(uSurfScene==0){
      vec2 s=uv*uSurfSourceMap.xy+uSurfSourceMap.zw;
      bool inside=!(s.x<0.||s.y<0.||s.x>1.||s.y>1.);
      rawVal=inside?dot(sampleSurfCubic(uSurfSource,s).rgb,vec3(.2126,.7152,.0722)):0.;
    } else if(uSurfScene!=3){
      rawVal=generatedSurf(uv,aspect);
    }
    float wake=sampleSurfWake(frag);
    float pulseAdd=0.;
    for(int i=0;i<4;i++){
      if(uSurfPulse[i].w<=0.)continue;
      float dist=length((uv-uSurfPulse[i].xy)*vec2(aspect,1.)),front=uSurfPulse[i].z*.95;
      float ring=exp(-pow((dist-front)/.085,2.))*uSurfPulse[i].w*exp(-uSurfPulse[i].z*.9);
      pulseAdd+=ring*.82;
    }
    float calm=1.;
    if(uSurfClear.z>0.){
      vec2 half_=uSurfClear.zw*.5*vec2(aspect,1.),q=(uv-uSurfClear.xy-uSurfClear.zw*.5)*vec2(aspect,1.);
      float dz;
      if(uSurfClearInfo.y>.5){vec2 e=abs(q)-half_;dz=length(max(e,0.))+min(max(e.x,e.y),0.);}
      else dz=(length(q/max(half_,vec2(1e-4)))-1.)*min(half_.x,half_.y);
      calm=mix(.12,1.,smoothstep(-.04,max(.06,uSurfClearInfo.x),dz));
    }
    float val=clamp(rawVal*calm+(wake*.60+pulseAdd)*mix(calm,1.,uSurfClearInfo.z),0.,1.);
    float ridge=clamp(length(vec2(dFdx(val),dFdy(val)))*max(2.5,uPitch.y*.48),0.,1.);
    vec3 ground=uRampCount>1.5?uRamp[0]:vec3(.102,.102,.110);
    vec3 peak=uRampCount>1.5?rampAt(1.):vec3(.96);
    float tCol=clamp(val,0.,1.);
    vec3 palCol=uRampCount>1.5?rampAt(tCol):mix(ground,peak,tCol);
    if(uSurface==1){
      vec3 bg=surfThermalGrain(ground,gl_FragCoord.xy,uSurfaceInfo.y,uSurfaceInfo.x,.042);
      vec3 gCol=uRampCount>1.5?mix(rampAt(clamp(tCol*1.06+.10,.14,1.)),peak,clamp(ridge*.24+wake*.35,0.,.55)):mix(c.rgb,peak,clamp(wake*.35,0.,.55));
      float vis=smoothstep(.02,.12,val+wake*.45+c.a*.25);
      c=vec4(mix(bg,gCol,clamp(c.a*1.15,0.,1.)*vis),1.);
    } else if(uSurface==2){
      vec3 base=mix(palCol,peak,clamp(ridge*.20+wake*.26,0.,.45)*smoothstep(.08,.55,val));
      base=surfThermalGrain(base,gl_FragCoord.xy,uSurfaceInfo.y,uSurfaceInfo.x,.045);
      vec3 rInk=uRampCount>1.5?mix(rampAt(clamp(tCol+.22,.25,1.)),peak,smoothstep(.42,.92,tCol)*.62):peak;
      float mask=clamp(c.a*smoothstep(.09,.44,val+ridge*.28+wake*.42),0.,1.);
      c=vec4(mix(base,rInk,mask*.88),1.);
    } else if(uSurface==3){
      vec3 base=mix(palCol,peak,clamp(ridge*.18+wake*.24,0.,.42)*smoothstep(.10,.60,val));
      c=vec4(surfThermalGrain(base,gl_FragCoord.xy,uSurfaceInfo.y,uSurfaceInfo.x,.082),1.);
    } else if(uSurface==4){
      vec3 base=mix(palCol,peak,clamp(ridge*.24+wake*.28,0.,.50)*smoothstep(.10,.62,val));
      c=vec4(surfThermalGrain(base,gl_FragCoord.xy,uSurfaceInfo.y,uSurfaceInfo.x,.012),1.);
    } else if(uSurface==5){
      float pitch=max(1.5,uPitch.y/max(1.,uSurfaceInfo.y)*.22);
      vec2 px=gl_FragCoord.xy/max(1.,uSurfaceInfo.y);
      float b=bayer8(ivec2(floor(px/pitch)));
      vec3 col=uRampCount>1.5?rampQuant(tCol,b):mix(ground,peak,step(b,tCol));
      c=vec4(col,1.);
    } else {
      float pitch=max(4.,uPitch.y/max(1.,uSurfaceInfo.y)*.62);
      vec2 px=gl_FragCoord.xy/max(1.,uSurfaceInfo.y);
      float c45=.70710678;
      vec2 rot=mat2(c45,-c45,c45,c45)*px;
      float r=length(fract(rot/pitch)-.5);
      float rad=sqrt(clamp(tCol,0.,.96))*.50;
      float dotMask=smoothstep(rad+.06,rad-.06,r)*smoothstep(.03,.12,tCol);
      vec3 inkCol=uRampCount>1.5?rampAt(clamp(tCol*.92+.16,.18,1.)):peak;
      c=vec4(mix(ground,inkCol,dotMask),1.);
    }
  }\`,_o=new Map;function vr(e,t=!1,n=0){let a=\`\${e}\${t?"p":""}s\${n}\`,i=_o.get(a);return i||(i=cl.replace("uniform int uMark;",\`const int uMark=\${e};\`).replace("uniform int uSurface;",\`const int uSurface=\${n};\`).replace("/*__SURFACE_DECLS__*/",n>0?ul:"").replace("/*__SURFACE_BODY__*/",n>0?fl:""),t||(i=i.replace("uniform vec4 uPost, uPost2;","const vec4 uPost=vec4(0.), uPost2=vec4(0.,0.,0.,2.);").replace("uniform vec4 uPost3, uTint;","const vec4 uPost3=vec4(0.), uTint=vec4(0.);")),_o.set(a,i)),i}var kt=\`#version 300 es
precision highp float;
precision highp sampler2D;
uniform vec2 uTexel;
out vec4 outColor;
vec2 here(){return gl_FragCoord.xy*uTexel;}
\`,hl=kt+\`
uniform sampler2D uVelocity;
uniform vec2 uFrom, uTo, uForce;
uniform float uAspect, uRadius;
float segment(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-8),0.,1.);return length(pa-ba*h);}
void main(){
  vec2 uv=here(),scale=vec2(uAspect,1.);
  float d=segment(uv*scale,uFrom*scale,uTo*scale);
  outColor=vec4(texture(uVelocity,uv).xy+uForce*exp(-d*d/(uRadius*uRadius)),0.,1.);
}\`,dl=kt+\`
uniform sampler2D uVelocity;
void main(){
  vec2 uv=here();
  float l=texture(uVelocity,uv-vec2(uTexel.x,0.)).y,r=texture(uVelocity,uv+vec2(uTexel.x,0.)).y;
  float t=texture(uVelocity,uv+vec2(0.,uTexel.y)).x,b=texture(uVelocity,uv-vec2(0.,uTexel.y)).x;
  outColor=vec4(.5*(r-l-t+b),0.,0.,1.);
}\`,ml=kt+\`
uniform sampler2D uVelocity, uCurl;
uniform float uStrength, uDt;
void main(){
  vec2 uv=here();
  float l=texture(uCurl,uv-vec2(uTexel.x,0.)).x,r=texture(uCurl,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uCurl,uv+vec2(0.,uTexel.y)).x,b=texture(uCurl,uv-vec2(0.,uTexel.y)).x,c=texture(uCurl,uv).x;
  vec2 force=.5*vec2(abs(t)-abs(b),abs(r)-abs(l));
  force=force/(length(force)+1e-4)*uStrength*c;
  force.y=-force.y;
  outColor=vec4(clamp(texture(uVelocity,uv).xy+force*uDt,-1000.,1000.),0.,1.);
}\`,pl=kt+\`
uniform sampler2D uVelocity;
void main(){
  vec2 uv=here(),c=texture(uVelocity,uv).xy;
  float l=texture(uVelocity,uv-vec2(uTexel.x,0.)).x,r=texture(uVelocity,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uVelocity,uv+vec2(0.,uTexel.y)).y,b=texture(uVelocity,uv-vec2(0.,uTexel.y)).y;
  if(uv.x-uTexel.x<0.)l=-c.x;
  if(uv.x+uTexel.x>1.)r=-c.x;
  if(uv.y+uTexel.y>1.)t=-c.y;
  if(uv.y-uTexel.y<0.)b=-c.y;
  outColor=vec4(.5*(r-l+t-b),0.,0.,1.);
}\`,vl=kt+\`
uniform sampler2D uSource;
uniform float uAmount;
void main(){outColor=vec4(texture(uSource,here()).x*uAmount,0.,0.,1.);}\`,gl=kt+\`
uniform sampler2D uPressure, uDivergence;
void main(){
  vec2 uv=here();
  float l=texture(uPressure,uv-vec2(uTexel.x,0.)).x,r=texture(uPressure,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uPressure,uv+vec2(0.,uTexel.y)).x,b=texture(uPressure,uv-vec2(0.,uTexel.y)).x;
  outColor=vec4((l+r+b+t-texture(uDivergence,uv).x)*.25,0.,0.,1.);
}\`,xl=kt+\`
uniform sampler2D uPressure, uVelocity;
void main(){
  vec2 uv=here();
  float l=texture(uPressure,uv-vec2(uTexel.x,0.)).x,r=texture(uPressure,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uPressure,uv+vec2(0.,uTexel.y)).x,b=texture(uPressure,uv-vec2(0.,uTexel.y)).x;
  outColor=vec4(texture(uVelocity,uv).xy-vec2(r-l,t-b),0.,1.);
}\`,bl=kt+\`
uniform sampler2D uVelocity;
uniform float uDt, uDissipation;
void main(){
  vec2 uv=here();
  vec2 back=uv-uDt*texture(uVelocity,uv).xy*uTexel;
  outColor=vec4(texture(uVelocity,back).xy/(1.+uDissipation*uDt),0.,1.);
}\`,yl=20;function Uo(e,t,n){let a={splat:t(hl),curl:t(dl),vorticity:t(ml),divergence:t(pl),fade:t(vl),pressure:t(gl),gradient:t(xl),advect:t(bl)},i=Object.values(a),l=0,c=0,o=[],u=[],d=null,m=null,g=k=>{let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,k),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,k),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,l,c,0,e.RGBA,e.HALF_FLOAT,null);let y=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE?(e.deleteFramebuffer(y),e.deleteTexture(r),null):(e.viewport(0,0,l,c),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),{texture:r,buffer:y})},S=k=>{k&&(e.deleteTexture(k.texture),e.deleteFramebuffer(k.buffer))},T=()=>{[...o,...u,d,m].forEach(S),o=[],u=[],d=m=null},M=(k,r)=>{let y=k.locations;return e.useProgram(k.program),e.bindFramebuffer(e.FRAMEBUFFER,r.buffer),e.uniform2f(y.uTexel,1/l,1/c),y},E=(k,r,y,L)=>{e.activeTexture(e.TEXTURE0+y),e.bindTexture(e.TEXTURE_2D,L),e.uniform1i(k[r],y)},F=()=>e.drawArrays(e.TRIANGLES,0,3),x=k=>{let r=k[0];k[0]=k[1],k[1]=r};return{resize(k,r){T(),l=k,c=r;let y=[g(e.LINEAR),g(e.LINEAR),g(e.NEAREST),g(e.NEAREST),g(e.NEAREST),g(e.NEAREST)];return e.bindFramebuffer(e.FRAMEBUFFER,null),y.some(L=>!L)?(y.forEach(S),!1):(o=[y[0],y[1]],u=[y[2],y[3]],d=y[4],m=y[5],!0)},ready(){return i.every(n)},step(k,r){if(!o.length||!d||!m)return;e.viewport(0,0,l,c);let y;k&&(y=M(a.splat,o[1]),E(y,"uVelocity",0,o[0].texture),e.uniform2f(y.uFrom,k.from[0],k.from[1]),e.uniform2f(y.uTo,k.to[0],k.to[1]),e.uniform2f(y.uForce,k.force[0],k.force[1]),e.uniform1f(y.uAspect,r.aspect),e.uniform1f(y.uRadius,r.radius),F(),x(o)),r.curl>0&&(y=M(a.curl,m),E(y,"uVelocity",0,o[0].texture),F(),y=M(a.vorticity,o[1]),E(y,"uVelocity",0,o[0].texture),E(y,"uCurl",1,m.texture),e.uniform1f(y.uStrength,r.curl),e.uniform1f(y.uDt,r.dt),F(),x(o)),y=M(a.divergence,d),E(y,"uVelocity",0,o[0].texture),F(),y=M(a.fade,u[1]),E(y,"uSource",0,u[0].texture),e.uniform1f(y.uAmount,.8),F(),x(u);for(let L=0;L<yl;L++)y=M(a.pressure,u[1]),E(y,"uPressure",0,u[0].texture),E(y,"uDivergence",1,d.texture),F(),x(u);y=M(a.gradient,o[1]),E(y,"uPressure",0,u[0].texture),E(y,"uVelocity",1,o[0].texture),F(),x(o),y=M(a.advect,o[1]),E(y,"uVelocity",0,o[0].texture),e.uniform1f(y.uDt,r.dt),e.uniform1f(y.uDissipation,r.dissipation),F(),x(o),e.bindFramebuffer(e.FRAMEBUFFER,null)},get velocity(){return o[0]?.texture??null},get size(){return[l,c]},release:T,dispose(){T(),i.forEach(({program:k})=>e.deleteProgram(k))}}}function Qr(e,t,n){let a=0;for(;Math.max(e>>a,t>>a)>n&&e>>a+1>=1&&t>>a+1>=1;)a++;return{level:a,width:Math.max(1,e>>a),height:Math.max(1,t>>a)}}function Bo(e){let t=null,n=null,a=null,i=0,l=0,c=0,o=!1,u=null,d=-1;return{get pending(){return!!a},request(m,g,S,T){if(a||o||!g||!S)return!1;let M=Qr(g,S,T);try{t??(t=e.createFramebuffer()),n??(n=e.createBuffer());let E=e.getParameter(e.FRAMEBUFFER_BINDING);if(e.bindFramebuffer(e.FRAMEBUFFER,t),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,m,M.level),u!==m||d!==M.level){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)return e.bindFramebuffer(e.FRAMEBUFFER,E),o=!0,!1;u=m,d=M.level}let F=M.width*M.height*4;return e.bindBuffer(e.PIXEL_PACK_BUFFER,n),F!==i&&(e.bufferData(e.PIXEL_PACK_BUFFER,F,e.STREAM_READ),i=F),e.pixelStorei(e.PACK_ALIGNMENT,4),e.readPixels(0,0,M.width,M.height,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,E),a=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),l=M.width,c=M.height,!!a}catch{return o=!0,!1}},poll(){if(!a)return null;let m=e.clientWaitSync(a,0,0);if(m!==e.ALREADY_SIGNALED&&m!==e.CONDITION_SATISFIED)return m===e.WAIT_FAILED&&(e.deleteSync(a),a=null,o=!0),null;e.deleteSync(a),a=null;let g=new Uint8Array(l*c*4);return e.bindBuffer(e.PIXEL_PACK_BUFFER,n),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,g),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),{data:g,width:l,height:c}},dispose(){a&&e.deleteSync(a),t&&e.deleteFramebuffer(t),n&&e.deleteBuffer(n),a=t=n=null}}}var El=\`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}\`,Oo=\`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uSource;
uniform int uLevel;
float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
\`,Ml=\`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uSource;
uniform int uLevel, uWidth;
void main(){
  vec4 c=texelFetch(uSource,ivec2(gl_VertexID%uWidth,gl_VertexID/uWidth),uLevel);
  float bin=floor(dot(c.rgb,vec3(.2126,.7152,.0722))*255.+.5);
  gl_Position=c.a*255.<8.?vec4(2.,2.,0.,1.):vec4((bin+.5)/128.-1.,0.,0.,1.);
  gl_PointSize=1.;
}\`,Tl=\`#version 300 es
precision highp float;
out vec4 o;
void main(){ o=vec4(1.); }\`,wl=\`#version 300 es
precision highp float;
uniform sampler2D uHistogram;
out vec4 o;
void main(){
  float count=0.;
  for(int v=0;v<256;v++)count+=texelFetch(uHistogram,ivec2(v,0),0).r;
  if(count<.5){o=vec4(0.,1.,0.,1.);return;}
  float low=1.,high=1.,seen=0.;bool lowFound=false;
  for(int v=0;v<256;v++){
    seen+=texelFetch(uHistogram,ivec2(v,0),0).r;
    if(!lowFound&&seen>=count*.02){low=float(v)/255.;lowFound=true;}
    if(seen>=count*.98){high=float(v)/255.;break;}
  }
  o=high-low<.08?vec4(0.,1.,0.,1.):vec4(low,high,0.,1.);
}\`,Fl=\`\${Oo}
uniform ivec2 uSize;
out vec4 o;
void main(){
  int ring=max(1,int(floor(float(min(uSize.x,uSize.y))*.03+.5)));
  float clear=0.,sum=0.,square=0.,count=0.;
  for(int y=0;y<128;y++){
    if(y>=uSize.y)break;
    for(int x=0;x<128;x++){
      if(x>=uSize.x)break;
      vec4 c=texelFetch(uSource,ivec2(x,y),uLevel);
      if(c.a*255.<249.5)clear+=1.;
      if(x>=ring&&y>=ring&&x<uSize.x-ring&&y<uSize.y-ring)continue;
      float l=lum(c.rgb);sum+=l;square+=l*l;count+=1.;
    }
  }
  float ground=sum/max(1.,count);
  o=vec4(clear/float(uSize.x*uSize.y),ground,sqrt(max(0.,square/max(1.,count)-ground*ground)),1.);
}\`,Sl=\`\${Oo}
uniform sampler2D uStats;
out vec4 o;
void main(){
  vec4 stats=texelFetch(uStats,ivec2(0),0);
  vec4 c=texelFetch(uSource,ivec2(gl_FragCoord.xy),uLevel);
  if(stats.x>.01){o=vec4(0.,0.,0.,c.a);return;}
  if(stats.z>=.07){o=vec4(1.,0.,0.,1.);return;}
  float t=clamp((abs(lum(c.rgb)-stats.y)-.035)/.12,0.,1.);
  o=vec4(0.,0.,0.,t*t*(3.-2.*t));
}\`,kl=\`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uImage;
uniform ivec2 uStep;
uniform int uRadius;
out vec4 o;
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy),last=textureSize(uImage,0)-1;
  float sum=0.,total=0.;
  for(int k=-16;k<=16;k++){
    if(k<-2*uRadius||k>2*uRadius)continue;
    float w=float(2*uRadius+1-abs(k));
    sum+=texelFetch(uImage,clamp(at+uStep*k,ivec2(0),last),0).a*w;total+=w;
  }
  o=vec4(texelFetch(uImage,at,0).r,0.,0.,sum/total);
}\`,sa=new WeakMap,No=e=>{sa.delete(e)};function Wo(e){if(!e.getExtension("EXT_color_buffer_float")||!e.getExtension("EXT_float_blend"))return null;let t=(x,k=El)=>{let r=(re,J)=>{let ne=e.createShader(re);return e.shaderSource(ne,J),e.compileShader(ne),ne},y=e.createProgram(),L=r(e.VERTEX_SHADER,k),Y=r(e.FRAGMENT_SHADER,x);if(e.attachShader(y,L),e.attachShader(y,Y),e.linkProgram(y),e.deleteShader(L),e.deleteShader(Y),!e.getProgramParameter(y,e.LINK_STATUS))return e.deleteProgram(y),null;let Q=new Map;return{program:y,at:re=>(Q.has(re)||Q.set(re,e.getUniformLocation(y,re)),Q.get(re))}},n=sa.get(e);n||sa.set(e,n=new Map);let a=n,i=(x,k)=>{let r=a.get(x);if(r)return r;let y=k();if(!y)throw new Error("The glyph field could not build its GPU measure.");return a.set(x,y),y},l=[],c=(x,k,r,y)=>{let L=e.createTexture(),Y=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,L);for(let[re,J]of[[e.TEXTURE_MIN_FILTER,y],[e.TEXTURE_MAG_FILTER,y],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,re,J);let Q={texture:L,buffer:Y,width:0,height:0,format:x,type:k,base:r};return l.push(Q),Q},o=(x,k,r)=>{let y=x;x.width===k&&x.height===r||(x.width=k,x.height=r,e.bindTexture(e.TEXTURE_2D,x.texture),e.texImage2D(e.TEXTURE_2D,0,y.format,k,r,0,y.base,y.type,null),e.bindFramebuffer(e.FRAMEBUFFER,x.buffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,x.texture,0))},u=null,d=null,m=null,g=null,S=null,T=null,M=e.createVertexArray(),E=(x,k)=>{e.bindFramebuffer(e.FRAMEBUFFER,k.buffer),e.viewport(0,0,k.width,k.height),e.useProgram(x.program)},F=(x,k,r)=>{e.activeTexture(e.TEXTURE11),e.bindTexture(e.TEXTURE_2D,x),e.uniform1i(k.at(r),11)};return{get levels(){return d?.texture??null},get scope(){return T?.texture??null},measureLevels(x,k,r){let y=Qr(k,r,128),L=i("histogram",()=>t(Tl,Ml)),Y=i("levels",()=>t(wl));u??(u=c(e.R32F,e.FLOAT,e.RED,e.NEAREST)),d??(d=c(e.RGBA32F,e.FLOAT,e.RGBA,e.NEAREST)),o(u,256,1),o(d,1,1),E(L,u),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),F(x,L,"uSource"),e.uniform1i(L.at("uLevel"),y.level),e.uniform1i(L.at("uWidth"),y.width),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.bindVertexArray(M),e.drawArrays(e.POINTS,0,y.width*y.height),e.disable(e.BLEND),E(Y,d),F(u.texture,Y,"uHistogram"),e.drawArrays(e.TRIANGLES,0,3)},measureScope(x,k,r){let y=Qr(k,r,128),L=Math.min(128,y.width),Y=Math.min(128,y.height),Q=i("stats",()=>t(Fl)),re=i("subject",()=>t(Sl)),J=i("blur",()=>t(kl));m??(m=c(e.RGBA32F,e.FLOAT,e.RGBA,e.NEAREST)),g??(g=c(e.RGBA8,e.UNSIGNED_BYTE,e.RGBA,e.NEAREST)),S??(S=c(e.RGBA8,e.UNSIGNED_BYTE,e.RGBA,e.NEAREST)),T??(T=c(e.RGBA8,e.UNSIGNED_BYTE,e.RGBA,e.LINEAR)),o(m,1,1),o(g,L,Y),o(S,L,Y),o(T,L,Y),e.bindVertexArray(M),E(Q,m),F(x,Q,"uSource"),e.uniform1i(Q.at("uLevel"),y.level),e.uniform2i(Q.at("uSize"),L,Y),e.drawArrays(e.TRIANGLES,0,3),E(re,g),F(x,re,"uSource"),e.uniform1i(re.at("uLevel"),y.level),e.activeTexture(e.TEXTURE12),e.bindTexture(e.TEXTURE_2D,m.texture),e.uniform1i(re.at("uStats"),12),e.drawArrays(e.TRIANGLES,0,3);let ne=Math.min(8,Math.max(1,Math.round(Math.min(L,Y)*.02)));E(J,S),F(g.texture,J,"uImage"),e.uniform2i(J.at("uStep"),1,0),e.uniform1i(J.at("uRadius"),ne),e.drawArrays(e.TRIANGLES,0,3),E(J,T),F(S.texture,J,"uImage"),e.uniform2i(J.at("uStep"),0,1),e.drawArrays(e.TRIANGLES,0,3)},dispose(){for(let x of l)e.deleteTexture(x.texture),e.deleteFramebuffer(x.buffer);M&&e.deleteVertexArray(M),l.length=0,u=d=m=g=S=T=null}}}var Al=\`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}\`,Zt=new Set,Ho=new Set,At=0,ma=0,qo=null,rn=120,ri=new Float64Array(rn),Jt=0,ni=(e=Jt)=>{let t=Math.min(e,Jt),n=new Array(t);for(let a=0;a<t;a++)n[a]=ri[(Er-t+a)%rn];return n},Yt=0,Er=0,br=1,Zr=0,zo=0;function Rl(e){At=0,Yt&&e>Yt&&(ri[Er%rn]=e-Yt,Er++,Jt<rn&&Jt++),Yt=e,ma=performance.now();let t=Zt;Zt=Ho,Ho=t;for(let a of t)try{a(e)}catch(i){typeof console<"u"&&console.error(i)}t.clear(),Rt?.endFrame(e);let n=performance.now()-ma;if(Zr=Zr*.9+n*.1,e-zo>500){zo=e;let a=oi(),i=!!Rt?.overloaded;(Zr>a*.5||i)&&br<3?br++:Zr<a*.2&&!i&&br>1&&br--}Zt.size||(Yt=0)}var ai=()=>br;function ga(e){Zt.add(e),At&&qo!==requestAnimationFrame&&(At=0),At||(qo=requestAnimationFrame,At=requestAnimationFrame(Rl))}function xa(e){Zt.delete(e),!Zt.size&&At&&(cancelAnimationFrame(At),At=0,Yt=0)}var Xo=1e3/60,Vo=-1/0;function oi(){if(Jt<20)return 1e3/60;if(Er-Vo<15)return Xo;Vo=Er;let e=ni().sort((t,n)=>t-n);return Xo=Math.min(1e3/60,Math.max(1e3/360,e[Math.floor(e.length*.2)]))}var Mr=new Set,ba=new Set,ya=new Set,ii=new Set,Ea=new Set,tn=new Map,ca=!1,jo=null,ua=null,fa=null,Jr=null,$o=e=>{let t=null;for(let n of Mr){if(n.target===window){(!n.near||n.near()||n.inside)&&n.move(e);continue}t??(t=e.composedPath()),t.includes(n.target)?(n.inside=!0,n.move(e)):n.inside&&(n.inside=!1,n.leave())}},Ll=()=>{for(let e of Mr)e.inside=!1,e.leave()},Cl=()=>{for(let e of[...ba])e()},Pl=()=>{for(let e of[...ya])e()},Ko=()=>{for(let e of[...ii])e()},_l=e=>{for(let t of[...Ea])t(e)},Yo=e=>{pa=-1,queueMicrotask?.(hi);let t=e.currentTarget??(typeof document>"u"?null:document);for(let n of[...(t&&tn.get(t))??[]])n()},Il=()=>typeof document>"u"?void 0:document.fonts;function Qo(){let e=Mr.size+ba.size+ya.size+ii.size+Ea.size>0;if(typeof document>"u"||(jo!==document&&(ca=!1,jo=document,ua=fa=null,Jr=null),e===ca))return;ca=e;let t=e?"addEventListener":"removeEventListener";if(typeof window<"u"&&(window[t]?.("pointermove",$o,{capture:!0,passive:!0}),window[t]?.("pointerdown",$o,{capture:!0,passive:!0})),document[t]?.("pointerleave",Ll),document[t]?.("visibilitychange",Cl),Il()?.[t]?.("loadingdone",_l),ua??(ua=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null),fa??(fa=typeof matchMedia=="function"?matchMedia("(prefers-color-scheme: dark)"):null),ua?.[t]?.("change",Pl),fa?.[t]?.("change",Ko),e){Jr??(Jr=typeof MutationObserver=="function"?new MutationObserver(Ko):null);for(let n of[document.documentElement,document.body])n&&Jr?.observe(n,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]})}else Jr?.disconnect()}var Tr=(e,t)=>(e.add(t),Qo(),()=>{e.delete(t)&&Qo()});function li(e){let t=e.target;if(typeof window>"u"||t===window||typeof document>"u")return Tr(Mr,e);let n=t,a=n.getRootNode?.();if(n.ownerDocument===document&&(!a||a===document))return Tr(Mr,e);let i=e.move,l=()=>e.leave();return n.addEventListener("pointermove",i,{passive:!0}),n.addEventListener("pointerdown",i,{passive:!0}),n.addEventListener("pointerleave",l),()=>{n.removeEventListener("pointermove",i),n.removeEventListener("pointerdown",i),n.removeEventListener("pointerleave",l)}}var si=e=>Tr(ba,e),ci=e=>Tr(ya,e);var ui=e=>Tr(Ea,e);function fi(e){if(typeof document>"u")return()=>{};let t=document,n=tn.get(t);return n||(tn.set(t,n=new Set),t.addEventListener?.("close",Yo,!0)),n.add(e),()=>{!n.delete(e)||n.size||(tn.delete(t),t.removeEventListener?.("close",Yo,!0))}}var pa=-1,ha=null;function Dl(){if(typeof document>"u")return null;let e=typeof performance<"u"?Math.floor(performance.now()/8):0;if(e!==pa){pa=e;try{let t=document.querySelectorAll("dialog:modal");ha=t.length?t[t.length-1]:null}catch{ha=null}}return ha}function Fr(e){let t=Dl();if(!t)return!1;for(let m=e;m;){if(t.contains(m))return!1;let g=m.getRootNode?.();m=g&&g!==m&&"host"in g?g.host:null}let n=t.getBoundingClientRect(),a=e.getBoundingClientRect(),i=typeof innerWidth=="number"?innerWidth:a.right,l=typeof innerHeight=="number"?innerHeight:a.bottom,c=Math.max(a.left,0),o=Math.max(a.top,0),u=Math.min(a.right,i),d=Math.min(a.bottom,l);return u<=c||d<=o?!0:n.left<=c+1&&n.top<=o+1&&n.right>=u-1&&n.bottom>=d-1}var Qt=new Map,yr=0;function hi(){for(let[e,t]of[...Qt]){if(e.isConnected===!1){Qt.delete(e);continue}if(!Fr(e)){Qt.delete(e);for(let n of t)n()}}!Qt.size&&yr&&(clearInterval(yr),yr=0)}function Ma(e,t){let n=Qt.get(e);n||Qt.set(e,n=new Set),n.add(t),!yr&&typeof setInterval=="function"&&(yr=setInterval(hi,250))}var gr=new Map,xr=null,da=new Map,di=e=>t=>{for(let n of t)for(let a of[...e.get(n.target)??[]])a(n)},mi=(e,t,n)=>{let a=e.get(t);return a?(a.add(n),!1):(e.set(t,new Set([n])),!0)},pi=(e,t,n)=>{let a=e.get(t);return!a?.delete(n)||a.size?!1:(e.delete(t),!0)};function nn(e,t){return typeof ResizeObserver!="function"?()=>{}:(xr??(xr=new ResizeObserver(di(gr))),mi(gr,e,t)?xr.observe(e):queueMicrotask(()=>{gr.get(e)?.has(t)&&t({target:e})}),()=>{pi(gr,e,t)&&xr?.unobserve(e),gr.size||(xr?.disconnect(),xr=null)})}function vi(e,t,n){if(typeof IntersectionObserver!="function")return()=>{};let a=da.get(t);if(!a){let c=new Map;a={observer:new IntersectionObserver(di(c),{rootMargin:t}),watch:c},da.set(t,a)}let{observer:i,watch:l}=a;return mi(l,e,n)||i.unobserve(e),i.observe(e),()=>{pi(l,e,n)&&i.unobserve(e),l.size||(i.disconnect(),da.delete(t))}}var Zo=new WeakMap;function Ta(e){let t=Zo.get(e);if(t)return t;let n={activeTexture:e.activeTexture.bind(e),bindTexture:e.bindTexture.bind(e),deleteTexture:e.deleteTexture.bind(e),useProgram:e.useProgram.bind(e),deleteProgram:e.deleteProgram.bind(e),bindFramebuffer:e.bindFramebuffer.bind(e),deleteFramebuffer:e.deleteFramebuffer.bind(e),viewport:e.viewport.bind(e),pixelStorei:e.pixelStorei.bind(e)},a=e.TEXTURE0,i=e.TEXTURE_2D,l=e.FRAMEBUFFER,c=[],o=-1,u,d,m="",g=new Map,S=()=>{c.length=0,o=-1,u=void 0,d=void 0,m="",g.clear()},T=e;return T.activeTexture=M=>{let E=M-a;E!==o&&(o=E,n.activeTexture(M))},T.bindTexture=(M,E)=>{if(M===i&&o>=0){if(c[o]===E)return;c[o]=E}else M===i&&(c.length=0);n.bindTexture(M,E)},T.deleteTexture=M=>{for(let E=0;E<c.length;E++)c[E]===M&&(c[E]=void 0);n.deleteTexture(M)},T.useProgram=M=>{M!==u&&(u=M,n.useProgram(M))},T.deleteProgram=M=>{M===u&&(u=void 0),n.deleteProgram(M)},T.bindFramebuffer=(M,E)=>{if(M===l){if(E===d)return;d=E}else d=void 0;n.bindFramebuffer(M,E)},T.deleteFramebuffer=M=>{M===d&&(d=void 0),n.deleteFramebuffer(M)},T.pixelStorei=(M,E)=>{g.get(M)!==E&&(g.set(M,E),n.pixelStorei(M,E))},T.viewport=(M,E,F,x)=>{let k=\`\${M},\${E},\${F},\${x}\`;k!==m&&(m=k,n.viewport(M,E,F,x))},Zo.set(e,S),S}var Gl=3e3,Jo=256*1024*1024,Ul=32,en=[1,.85,.7,.58,.5],wr=class{constructor(t,n){this.gl=t;this.onChange=n;this.level=0;this.overloaded=!1;this.queries=[];this.open=null;this.drew=!1;this.gpuMs=[];this.cpuMs=[];this.changedAt=0;this.checkedAt=-1/0;this.frameNo=0;this.timer=t.getExtension("EXT_disjoint_timer_query_webgl2")}begin(){if(!this.drew&&(this.drew=!0,this.timer&&!this.open&&this.queries.length<4&&(this.frameNo++&7)===0)){let t=this.gl.createQuery();t&&(this.gl.beginQuery(this.timer.TIME_ELAPSED_EXT,t),this.open=t)}}end(t,n){let a=this.gl,i=this.timer;if(this.drew&&(this.cpuMs.push(n),this.cpuMs.length>60&&this.cpuMs.shift(),i&&this.open&&(a.endQuery(i.TIME_ELAPSED_EXT),this.queries.push({query:this.open,frame:t}),this.open=null)),this.drew=!1,i&&this.queries.length&&a.getQueryParameter(this.queries[0].query,a.QUERY_RESULT_AVAILABLE)){let l=a.getParameter(i.GPU_DISJOINT_EXT);for(;this.queries.length&&a.getQueryParameter(this.queries[0].query,a.QUERY_RESULT_AVAILABLE);){let{query:c}=this.queries.shift();l||(this.gpuMs.push(a.getQueryParameter(c,a.QUERY_RESULT)/1e6),this.gpuMs.length>60&&this.gpuMs.shift()),a.deleteQuery(c)}}this.adapt(t)}skip(){this.drew=!1}reset(){this.queries=[],this.open=null,this.gpuMs=[],this.cpuMs=[]}adapt(t){if(t-this.checkedAt<250)return;this.checkedAt=t;let n=oi(),a=this.gpuMs.length>=5&&Math.min(...this.gpuMs.slice(-5))>n*1.5,i=this.gpuMs.length>=10||a?this.gpuMs:null,l;if(i)l=i.slice().sort((o,u)=>o-u)[Math.floor(i.length*.75)]/n;else{if(Jt<30||this.cpuMs.length<10)return;let o=ni(30).sort((d,m)=>d-m),u=this.cpuMs.slice().sort((d,m)=>d-m)[this.cpuMs.length>>1];l=o[Math.floor(o.length*.75)]/n>1.6&&u<n*.5?1:.5}if(this.overloaded=l>.8&&this.atMinimum,t-this.changedAt<(l>.8?800:4e3))return;let c=this.level;l>2?c=en.length-1:l>.8&&c<en.length-1?c++:l<.3&&c>0&&c--,c!==this.level&&(this.level=c,this.changedAt=t,this.gpuMs=[],this.cpuMs=[],this.onChange())}get scale(){return en[this.level]}get atMinimum(){return this.level===en.length-1}},va=class{constructor(){this.lost=!1;this.programs=new Map;this.atlases=new Map;this.vertex=null;this.vao=null;this.clients=new Set;this.parallel=null;this.lostTimer=0;this.renderer="";this.forgetState=()=>{};this.onLost=t=>{t.preventDefault(),this.lost=!0,this.forgetState(),this.reset();for(let n of[...this.clients])n.lost();clearTimeout(this.lostTimer),this.lostTimer=setTimeout(()=>{if(this.lost){this.canvas.removeEventListener?.("webglcontextlost",this.onLost),this.canvas.removeEventListener?.("webglcontextrestored",this.onRestored);try{this.create()}catch{return}this.restored()}},1e3)};this.onRestored=()=>{clearTimeout(this.lostTimer),this.lost=!1,this.forgetState(),this.restored()};this.idleTimer=0;this.create()}create(){let t=null,n=null,a={alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"};if(typeof document<"u"&&(t=document.createElement("canvas"),n=t.getContext("webgl2",a)),!n&&typeof OffscreenCanvas=="function")try{t=new OffscreenCanvas(1,1),n=t.getContext("webgl2",a)}catch{n=null}if(!n||!t)throw new Error("WebGL2 is not available for the glyph field.");this.canvas=t,this.gl=n,this.forgetState=Ta(n),this.lost=!1,t.width=t.height=1,this.parallel=n.getExtension("KHR_parallel_shader_compile");let i=this.frames?.level??0;this.frames=new wr(n,()=>{for(let o of[...this.clients])o.rescale()}),this.frames.level=i;let l=n.getExtension("WEBGL_debug_renderer_info");this.renderer=String(n.getParameter(l?l.UNMASKED_RENDERER_WEBGL:n.RENDERER)??""),t.addEventListener?.("webglcontextlost",this.onLost),t.addEventListener?.("webglcontextrestored",this.onRestored);let c=!n.getExtension("EXT_color_buffer_float")&&!n.getExtension("EXT_color_buffer_half_float");this.program(Yr(c)),this.program(vr(0))}restored(){for(let t of[...this.clients])t.restored()}reset(){this.programs.clear(),this.atlases.clear(),this.vertex=null,this.vao=null,this.frames.reset()}join(t){this.clients.add(t),clearTimeout(this.idleTimer)}leave(t){if(this.clients.delete(t),this.clients.size){this.fit();return}this.lost||(this.canvas.width=this.canvas.height=1,this.frames.level=0),clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.clients.size||this.dispose()},Gl)}dispose(){if(clearTimeout(this.lostTimer),this.canvas.removeEventListener?.("webglcontextlost",this.onLost),this.canvas.removeEventListener?.("webglcontextrestored",this.onRestored),!this.lost)try{this.gl.getExtension("WEBGL_lose_context")?.loseContext()}catch{}this.reset(),Rt===this&&(Rt=null)}program(t){let n=this.programs.get(t);if(n)return n;let a=this.gl,i=(u,d)=>{let m=a.createShader(u);return a.shaderSource(m,d),a.compileShader(m),m};this.vertex??(this.vertex=i(a.VERTEX_SHADER,Al));let l=a.createProgram(),c=i(a.FRAGMENT_SHADER,t);a.attachShader(l,this.vertex),a.attachShader(l,c),a.linkProgram(l);let o={program:l,locations:null,fragment:c};return this.programs.set(t,o),o}linked(t,n=!1){if(t.locations)return!0;let a=this.gl;if(!n&&this.parallel&&!a.getProgramParameter(t.program,this.parallel.COMPLETION_STATUS_KHR))return!1;if(!a.getProgramParameter(t.program,a.LINK_STATUS)){if(a.isContextLost())return!1;throw new Error(t.fragment&&a.getShaderInfoLog(t.fragment)||a.getProgramInfoLog(t.program)||"Glyph field program failed to link.")}let i={};for(let l=a.getProgramParameter(t.program,a.ACTIVE_UNIFORMS)-1;l>=0;l--){let c=a.getActiveUniform(t.program,l).name.replace(/\\[0\\]$/,"");i[c]=a.getUniformLocation(t.program,c)}return t.locations=i,!0}get canCompileInParallel(){return!!this.parallel}vertexArray(){return this.vao??(this.vao=this.gl.createVertexArray())}atlas(t,n,a){let i=this.atlases.get(t);if(i)i.refs||(this.atlases.delete(t),this.atlases.set(t,i));else{let l=this.gl,c=l.createTexture();l.bindTexture(l.TEXTURE_2D,c);for(let[o,u]of[[l.TEXTURE_MIN_FILTER,l.NEAREST],[l.TEXTURE_MAG_FILTER,l.NEAREST],[l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE],[l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE]])l.texParameteri(l.TEXTURE_2D,o,u);i={key:t,texture:c,refs:0,final:!1,users:new Set,bytes:0},this.atlases.set(t,i),this.paintAtlas(i,n)}return i.refs++,i.users.add(a),i}hasAtlas(t){return this.atlases.has(t)}paintAtlas(t,n){let a=this.gl,{image:i,final:l}=n();a.bindTexture(a.TEXTURE_2D,t.texture),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,i),t.bytes=i.width*i.height*4,t.final=l;for(let c of[...t.users])c()}releaseAtlas(t,n){!t||!t.users.delete(n)||--t.refs>0||this.evictAtlases()}evictAtlases(){let t=[...this.atlases.values()].filter(a=>!a.refs),n=t.length-Ul;for(let a of t){if(n<=0&&!this.overBudget)break;n--,this.atlases.delete(a.key),this.lost||this.gl.deleteTexture(a.texture)}}fit(){if(this.lost)return;let t=1,n=1;for(let l of this.clients){let[c,o]=l.size();t=Math.max(t,c),n=Math.max(n,o)}let a=this.canvas,i=l=>Math.ceil(l/256)*256;a.width*a.height>i(t)*i(n)*2&&(a.width=i(t),a.height=i(n))}get bytes(){let t=this.canvas.width*this.canvas.height*4*2;for(let n of this.clients)t+=n.bytes();for(let n of this.atlases.values())t+=n.bytes;return t}get overBudget(){return this.bytes>Jo}get roomy(){return this.bytes<Jo*.85}begin(t,n){let a=this.canvas;if(a.width<t||a.height<n){let i=l=>Math.ceil(l/256)*256;a.width=Math.max(a.width,i(t)),a.height=Math.max(a.height,i(n))}this.frames.begin()}present(t,n,a){t.globalCompositeOperation="copy",t.imageSmoothingEnabled=!1,t.drawImage(this.canvas,0,this.canvas.height-a,n,a,0,0,n,a)}endFrame(t){if(this.lost){this.frames.skip();return}this.frames.end(t,performance.now()-ma)}get level(){return this.frames.level}get overloaded(){return this.frames.overloaded}get scale(){return this.frames.scale}get atMinimum(){return this.frames.atMinimum}},Rt=null,ei=!1;function gi(){if(Rt||ei)return Rt;try{Rt=new va}catch{ei=!0}return Rt}var ti=new WeakSet,xi=(e,t)=>{t?ti.add(e):ti.delete(e)};var Bl=/^[\\u1100-\\u115f\\u2e80-\\ua4cf\\uac00-\\ud7a3\\uf900-\\ufaff\\ufe30-\\ufe4f\\uff00-\\uff60\\uffe0-\\uffe6]|^[\\u{20000}-\\u{3fffd}]/u,an=e=>Bl.test(e),bi='"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", YuGothic, "Noto Sans JP", "Noto Sans CJK JP", Meiryo, sans-serif';var on=class{constructor(t,n,a){this.previous=null;this.peak=0;this.width=t,this.height=n,this.span=a??Math.min(t,n);let i=t*n;this.pixels=new Uint8Array(i*4),this.signal=new Float32Array(i),this.offsetX=new Float32Array(i),this.offsetY=new Float32Array(i),this.driftX=new Float32Array(i),this.driftY=new Float32Array(i),this.u=new Float32Array(i),this.v=new Float32Array(i),this.ink=new Float32Array(i),this.a=new Float32Array(i),this.b=new Float32Array(i),this.c=new Float32Array(i),this.pressure=new Float32Array(i),this.pressureNext=new Float32Array(i),this.divergence=new Float32Array(i),this.curl=new Float32Array(i)}get active(){return this.peak>2e-4}clear(){for(let t of[this.u,this.v,this.ink,this.a,this.b,this.c,this.pressure,this.pressureNext,this.divergence,this.curl,this.signal,this.pixels,this.offsetX,this.offsetY,this.driftX,this.driftY])t.fill(0);this.previous=null,this.peak=0}leave(){this.previous=null}move(t,n,a,i=performance.now()){if(!Number.isFinite(t+n+a+i))return;t=Math.max(0,Math.min(1,t)),n=Math.max(0,Math.min(1,n)),a=Math.max(.1,Math.min(1,a));let l=this.previous;if(this.previous={x:t,y:n,time:i},!l)return;let c=(t-l.x)*(this.width-1),o=(n-l.y)*(this.height-1),u=Math.hypot(c,o);if(u<.001)return;let d=this.span,m=i>l.time?Math.max(1/240,(i-l.time)/1e3):1/60,g=Math.min(12,u/d/m),S=1-Math.exp(-g/2.2),T=d*(.022+a*.075)*(.65+S*.95),M=Math.min(128,Math.max(1,Math.ceil(u/(T*.4)))),E=u/T*(.32+S*.22)/M,F=c/u,x=o/u,k=-x,r=F,y=u*(2+S*18)/M;for(let L=0;L<M;L++){let Y=(L+.5)/M,Q=(l.x+(t-l.x)*Y)*(this.width-1),re=(l.y+(n-l.y)*Y)*(this.height-1),J=Math.max(1,Math.floor(Q-T*3)),ne=Math.min(this.width-2,Math.ceil(Q+T*3)),_=Math.max(1,Math.floor(re-T*3)),ee=Math.min(this.height-2,Math.ceil(re+T*3));for(let K=_;K<=ee;K++)for(let R=J;R<=ne;R++){let I=((R-Q)*F+(K-re)*x)/T,Z=((R-Q)*k+(K-re)*r)/T,V=Math.exp(-I*I*.65-Z*Z*1.7),C=K*this.width+R;this.ink[C]=1-(1-this.ink[C])*Math.exp(-V*E);let B=1-Z*Z*.55,z=I*Z*.7;this.u[C]=Math.max(-80,Math.min(80,this.u[C]+(F*B+k*z)*V*y)),this.v[C]=Math.max(-80,Math.min(80,this.v[C]+(x*B+r*z)*V*y))}}this.peak=1}read(t,n,a){n=Math.max(.5,Math.min(this.width-1.5,n)),a=Math.max(.5,Math.min(this.height-1.5,a));let i=n|0,l=a|0,c=n-i,o=a-l,u=l*this.width+i;return(t[u]*(1-c)+t[u+1]*c)*(1-o)+(t[u+this.width]*(1-c)+t[u+this.width+1]*c)*o}sample(t,n){return this.read(this.signal,t*(this.width-1),n*(this.height-1))}displacement(t,n,a){a[0]=this.read(this.offsetX,t*(this.width-1),n*(this.height-1)),a[1]=this.read(this.offsetY,t*(this.width-1),n*(this.height-1))}step(t){if(!this.active||!Number.isFinite(t))return;let n=Math.max(0,Math.min(.05,t)),a=this.width,i=this.height;for(;n>1e-7;){let l=Math.min(.016666666666666666,n);n-=l;let c=Math.exp(-1.9*l),o=Math.exp(-3.2*l);for(let d=1;d<i-1;d++)for(let m=1;m<a-1;m++){let g=d*a+m,S=Math.max(.5,Math.min(a-1.5,m-this.u[g]*l)),T=Math.max(.5,Math.min(i-1.5,d-this.v[g]*l)),M=S|0,E=T|0,F=S-M,x=T-E,k=E*a+M,r=(1-F)*(1-x),y=F*(1-x),L=(1-F)*x,Y=F*x;this.a[g]=(this.u[k]*r+this.u[k+1]*y+this.u[k+a]*L+this.u[k+a+1]*Y)*c,this.b[g]=(this.v[k]*r+this.v[k+1]*y+this.v[k+a]*L+this.v[k+a+1]*Y)*c,this.c[g]=(this.ink[k]*r+this.ink[k+1]*y+this.ink[k+a]*L+this.ink[k+a+1]*Y)*o}[this.u,this.a]=[this.a,this.u],[this.v,this.b]=[this.b,this.v],[this.ink,this.c]=[this.c,this.ink];for(let d=1;d<i-1;d++)for(let m=1;m<a-1;m++){let g=d*a+m;this.curl[g]=(this.v[g+1]-this.v[g-1]-this.u[g+a]+this.u[g-a])*.5}for(let d=1;d<i-1;d++)for(let m=1;m<a-1;m++){let g=d*a+m,S=Math.abs(this.curl[g+1])-Math.abs(this.curl[g-1]),T=Math.abs(this.curl[g+a])-Math.abs(this.curl[g-a]),M=Math.hypot(S,T)+1e-4,E=this.curl[g]*l*10,F=Math.hypot(this.u[g],this.v[g]);this.u[g]+=T/M*E,this.v[g]-=S/M*E;let x=Math.min(1,F/(Math.hypot(this.u[g],this.v[g])+1e-6));this.u[g]*=x,this.v[g]*=x,this.divergence[g]=-.5*(this.u[g+1]-this.u[g-1]+this.v[g+a]-this.v[g-a])}this.pressure.fill(0);for(let d=0;d<4;d++){for(let m=1;m<i-1;m++)for(let g=1;g<a-1;g++){let S=m*a+g;this.pressureNext[S]=(this.divergence[S]+this.pressure[S-1]+this.pressure[S+1]+this.pressure[S-a]+this.pressure[S+a])*.25}[this.pressure,this.pressureNext]=[this.pressureNext,this.pressure]}let u=0;for(let d=1;d<i-1;d++)for(let m=1;m<a-1;m++){let g=d*a+m;this.u[g]=Math.max(-80,Math.min(80,this.u[g]-(this.pressure[g+1]-this.pressure[g-1])*.5)),this.v[g]=Math.max(-80,Math.min(80,this.v[g]-(this.pressure[g+a]-this.pressure[g-a])*.5)),this.driftX[g]+=(this.u[g]*3.6-58*this.offsetX[g]-12*this.driftX[g])*l,this.driftY[g]+=(this.v[g]*3.6-58*this.offsetY[g]-12*this.driftY[g])*l,this.offsetX[g]=Math.max(-2,Math.min(2,this.offsetX[g]+this.driftX[g]*l)),this.offsetY[g]=Math.max(-2,Math.min(2,this.offsetY[g]+this.driftY[g]*l)),this.signal[g]=1-Math.exp(-Math.hypot(this.u[g],this.v[g])*.06-this.ink[g]*.16),u=Math.max(u,this.signal[g])}this.peak=u}if(!this.active){this.clear();return}for(let l=0;l<this.ink.length;l++){let c=Math.round(Math.min(1,this.signal[l])*65535);this.pixels[l*4]=c>>>8,this.pixels[l*4+1]=c&255,this.pixels[l*4+2]=Math.round(128+this.offsetX[l]*63.5),this.pixels[l*4+3]=Math.round(128+this.offsetY[l]*63.5)}}};var yi=e=>e==="subject"||e==="outside"?e:"all";function Ee(e,t,n,a,i){if(!(i<1))for(let l=0;l<2;l++){for(let c=0;c<a;c++){let o=0,u=c*n;for(let d=-i;d<=i;d++)o+=e[u+Math.max(0,Math.min(n-1,d))];for(let d=0;d<n;d++)t[u+d]=o/(i*2+1),o+=e[u+Math.min(n-1,d+i+1)]-e[u+Math.max(0,d-i)]}for(let c=0;c<n;c++){let o=0;for(let u=-i;u<=i;u++)o+=t[Math.max(0,Math.min(a-1,u))*n+c];for(let u=0;u<a;u++)e[u*n+c]=o/(i*2+1),o+=t[Math.min(a-1,u+i+1)*n+c]-t[Math.max(0,u-i)*n+c]}}}var wa=new Float32Array(0);function ln(e,t,n,a,i){let l=t*n,c=i&&i.width===t&&i.height===n?i:{width:t,height:n,subject:new Float32Array(l),depth:new Float32Array(l),key:"none"},{subject:o,depth:u}=c,d=0;for(let M=0;M<l;M++)e[M*4+3]<250&&d++;let m=M=>(e[M*4]*.2126+e[M*4+1]*.7152+e[M*4+2]*.0722)/255,g="none",S=0;if(d>l*.01)g="alpha";else if(a)g="mask";else{let M=0,E=0,F=0,x=Math.max(1,Math.round(Math.min(t,n)*.03));for(let r=0;r<n;r++)for(let y=0;y<t;y++){if(y>=x&&r>=x&&y<t-x&&r<n-x)continue;let L=m(r*t+y);M+=L,E+=L*L,F++}S=M/Math.max(1,F),Math.sqrt(Math.max(0,E/Math.max(1,F)-S*S))<.07&&(g="ground")}for(let M=0;M<l;M++){let E=e[M*4+3]/255,F=m(M),x=1;if(g==="alpha")x=E;else if(g==="ground"){let k=Math.max(0,Math.min(1,(Math.abs(F-S)-.035)/.12));x=k*k*(3-2*k)}o[M]=x*(a?Math.max(0,Math.min(1,a[M])):1),u[M]=F*E}c.key=g,wa.length<l&&(wa=new Float32Array(l));let T=wa;return Ee(o,T,t,n,Math.max(1,Math.round(Math.min(t,n)*.02))),Ee(u,T,t,n,Math.max(1,Math.round(Math.min(t,n)*.035))),c}var Bt=11,ze=e=>Math.max(0,Math.min(1,e)),D=(e,t,n)=>{let a=ze((n-e)/(t-e));return a*a*(3-2*a)};function Ze(e,t,n=256){let a=0;for(let o=0;o<e.length;o++)e[o]>a&&(a=e[o]);if(a<=0)return 0;let i=new Uint32Array(n);for(let o=0;o<e.length;o++)i[Math.min(n-1,Math.floor(Math.max(0,e[o])/a*n))]++;let l=0,c=e.length*t;for(let o=0;o<n;o++)if(l+=i[o],l>=c)return(o+1)/n*a;return a}var Ol=12e3,ka=class{constructor(t){this.n=t;this.arrays=[];this.next=0}take(t){this.next===this.arrays.length&&this.arrays.push(new Float32Array(this.n));let n=this.arrays[this.next++];return t?n.set(t):n.fill(0),n}reset(){this.next=0}},sn=null;function Nl(e,t,n,a,i,l,c,o,u){let d=i*l,m=u.take(),g=R=>(Ut(R,m,i,l,c),R),S=(R,I)=>{let Z=u.take();for(let V=0;V<d;V++)Z[V]=R[V]*I[V];return g(Z)},T=g(u.take(t)),M=g(u.take(n)),E=g(u.take(a)),F=g(u.take(e)),x=S(t,t),k=S(t,n),r=S(t,a),y=S(n,n),L=S(n,a),Y=S(a,a),Q=S(t,e),re=S(n,e),J=S(a,e),ne=u.take(),_=u.take(),ee=u.take(),K=u.take();for(let R=0;R<d;R++){let I=Q[R]-T[R]*F[R],Z=re[R]-M[R]*F[R],V=J[R]-E[R]*F[R],C=x[R]-T[R]*T[R]+o,B=k[R]-T[R]*M[R],z=r[R]-T[R]*E[R],te=y[R]-M[R]*M[R]+o,se=L[R]-M[R]*E[R],ve=Y[R]-E[R]*E[R]+o,Be=te*ve-se*se,j=z*se-B*ve,ae=B*se-z*te,Le=C*ve-z*z,we=B*z-C*se,be=C*te-B*B,_e=C*Be+B*j+z*ae,Fe=Math.abs(_e)>1e-12?1/_e:0;ne[R]=(Be*I+j*Z+ae*V)*Fe,_[R]=(j*I+Le*Z+we*V)*Fe,ee[R]=(ae*I+we*Z+be*V)*Fe,K[R]=F[R]-ne[R]*T[R]-_[R]*M[R]-ee[R]*E[R]}g(ne),g(_),g(ee),g(K);for(let R=0;R<d;R++)e[R]=ne[R]*t[R]+_[R]*n[R]+ee[R]*a[R]+K[R]}function Ut(e,t,n,a,i){let l=i*2+1;for(let c=0;c<a;c++){let o=c*n,u=0;for(let d=-i;d<=i;d++)u+=e[o+Math.max(0,Math.min(n-1,d))];for(let d=0;d<n;d++)t[o+d]=u/l,u+=e[o+Math.min(n-1,d+i+1)]-e[o+Math.max(0,d-i)]}for(let c=0;c<n;c++){let o=0;for(let u=-i;u<=i;u++)o+=t[Math.max(0,Math.min(a-1,u))*n+c];for(let u=0;u<a;u++)e[u*n+c]=o/l,o+=t[Math.min(a-1,u+i+1)*n+c]-t[Math.max(0,u-i)*n+c]}}function Fa(e,t,n,a,i,l,c){let o=n*a,u=c.take(),d=c.take(t),m=c.take(e),g=c.take(),S=c.take();for(let T=0;T<o;T++)g[T]=t[T]*t[T],S[T]=t[T]*e[T];Ut(d,u,n,a,i),Ut(m,u,n,a,i),Ut(g,u,n,a,i),Ut(S,u,n,a,i);for(let T=0;T<o;T++){let M=(S[T]-d[T]*m[T])/(g[T]-d[T]*d[T]+l);g[T]=M,S[T]=m[T]-M*d[T]}Ut(g,u,n,a,i),Ut(S,u,n,a,i);for(let T=0;T<o;T++)e[T]=g[T]*t[T]+S[T]}function Sa(e,t,n,a,i,l=2){for(let c=0;c<l;c++){for(let o=0;o<a;o++)for(let u=0;u<n;u++){let d=o*n+u,m=e[d];u>0&&(m=Math.max(m,Math.min(t[d],e[d-1]*i))),o>0&&(m=Math.max(m,Math.min(t[d],e[d-n]*i),u>0?Math.min(t[d],e[d-n-1]*i):0,u<n-1?Math.min(t[d],e[d-n+1]*i):0)),e[d]=m}for(let o=a-1;o>=0;o--)for(let u=n-1;u>=0;u--){let d=o*n+u,m=e[d];u<n-1&&(m=Math.max(m,Math.min(t[d],e[d+1]*i))),o<a-1&&(m=Math.max(m,Math.min(t[d],e[d+n]*i),u>0?Math.min(t[d],e[d+n-1]*i):0,u<n-1?Math.min(t[d],e[d+n+1]*i):0)),e[d]=m}}}function cn(e,t,n,a,i){for(let l=0;l<a;l++)for(let c=0;c<n;c++){let o=1;for(let u=Math.max(0,c-i);u<=Math.min(n-1,c+i);u++)o=Math.min(o,e[l*n+u]);t[l*n+c]=o}for(let l=0;l<a;l++)for(let c=0;c<n;c++){let o=1;for(let u=Math.max(0,l-i);u<=Math.min(a-1,l+i);u++)o=Math.min(o,t[u*n+c]);e[l*n+c]=o}}function Wl(e,t,n,a,i){let l=n*a,c=Math.min(n,a),o=i.take(),u=i.take(),d=i.take(),m=i.take(),g=i.take();for(let h=0;h<l;h++){let P=e[h*4+3]/255;g[h]=P,o[h]=t[h*4]/255*P,u[h]=t[h*4+1]/255*P,d[h]=t[h*4+2]/255*P,m[h]=(e[h*4]*.299+e[h*4+1]*.587+e[h*4+2]*.114)/255*P}let S=i.take(),T=(h,P)=>{let A=i.take(h);return Ee(A,S,n,a,P),A},M=Math.max(2,Math.round(c*.04)),E=Math.max(M+2,Math.round(c*.12)),F=Math.max(2,Math.round(c*.05)),x=T(m,1),k=T(m,M),r=T(m,E),y=i.take(),L=i.take(),Y=i.take(),Q=i.take(),re=i.take();for(let h=0;h<a;h++)for(let P=0;P<n;P++){let A=h*n+P;y[A]=Math.abs(m[A]-x[A]),L[A]=Math.abs(x[A]-k[A]),Y[A]=Math.abs(k[A]-r[A]),Q[A]=Math.abs(m[h*n+Math.min(n-1,P+1)]-m[h*n+Math.max(0,P-1)]),re[A]=Math.abs(m[Math.min(a-1,h+1)*n+P]-m[Math.max(0,h-1)*n+P])}Ee(y,S,n,a,F),Ee(L,S,n,a,F),Ee(Y,S,n,a,F),Ee(Q,S,n,a,2),Ee(re,S,n,a,2);let J=Math.max(.01,Ze(y,.9)+Ze(L,.9)),ne=T(o,1),_=T(u,1),ee=T(d,1),K=i.take(),R=i.take(),I=i.take(),Z=0;for(let h=0;h<l;h++){let P=ne[h],A=_[h],ge=ee[h],ce=Math.max(P,A,ge),$=Math.min(P,A,ge),fe=ce-$;I[h]=ce,R[h]=ce>.001?fe/ce:0,Z+=fe;let pe=0;fe>1e-4&&(pe=ce===P?((A-ge)/fe+6)%6:ce===A?(ge-P)/fe+2:(P-A)/fe+4),K[h]=pe*60}let V=D(.02,.07,Z/l),C=Math.max(2,Math.round(a*.06)),B=new Float32Array(a);for(let h=0;h<a;h++){let P=0;for(let A=0;A<n;A++)P+=y[h*n+A]+L[h*n+A];B[h]=P/n}let z=.5,te=0;for(let h=Math.max(C,Math.round(a*.12));h<=Math.min(a-C,Math.round(a*.88));h++){let P=0,A=0,ge=0,ce=0;for(let X=0;X<n;X++){let le=0,ue=0,Ce=0,Pe=0,Oe=0,Ne=0;for(let Ie=1;Ie<=C;Ie++){let ft=(h-Ie)*n+X,nt=(h+Ie-1)*n+X;le+=ne[ft],ue+=_[ft],Ce+=ee[ft],Pe+=ne[nt],Oe+=_[nt],Ne+=ee[nt]}let Ke=(Math.abs(le-Pe)+Math.abs(ue-Oe)+Math.abs(Ce-Ne))/C;P+=Ke,A+=Ke>.12?1:0}let $=Math.max(2,Math.round(a*.15)),fe=Math.max(0,h-$),pe=Math.min(a,h+$);for(let X=fe;X<h;X++)ge+=B[X];for(let X=h;X<pe;X++)ce+=B[X];ge/=h-fe,ce/=pe-h;let U=D(-.05,.3,(ce-ge)/(ce+ge+1e-4)),W=D(.08,.35,P/n)*(A/n)*U;W>te&&(te=W,z=h/a)}let se=D(.15,.45,te),ve=i.take(),Be=i.take(),j=i.take();for(let h=0;h<l;h++)ve[h]=Math.min(o[h],u[h],d[h]);cn(ve,S,n,a,1),Ee(ve,S,n,a,M);for(let h=0;h<l;h++)Be[h]=L[h]+Y[h];let ae=0,Le=0,we=0;for(let h=0;h<l;h++)ae+=ne[h],Le+=_[h],we+=ee[h];ae/=l,Le/=l,we/=l;let be=T(ne,M),_e=T(_,M),Fe=T(ee,M),Je=T(ne,E),at=T(_,E),G=T(ee,E);for(let h=0;h<l;h++){let P=Math.hypot(be[h]-ae,_e[h]-Le,Fe[h]-we),A=Math.hypot(be[h]-Je[h],_e[h]-at[h],Fe[h]-G[h]);j[h]=(P+A*1.5)*(.4+.6*R[h]*V+.4*(1-V))}let ye=i.take(),Ve=i.take(),et=i.take(),me=i.take(),tt=i.take(),je=i.take(),Se=i.take(),ot=i.take(),bt=i.take(),it=i.take();for(let h=0;h<a;h++)for(let P=0;P<n;P++)it[h*n+P]=Math.abs(m[Math.min(a-1,h+1)*n+P]-m[Math.max(0,h-1)*n+P]);Ee(it,S,n,a,1);for(let h=0;h<a;h++)for(let P=0;P<n;P++){let A=h*n+P,ge=(h+.5)/a,ce=K[A],$=R[A]*V,fe=I[A],pe=y[A]+L[A],U=D(175,200,ce)*(1-D(250,275,ce))*D(.08,.25,$),W=(1-D(45,65,ce)+D(290,330,ce))*D(.2,.45,$)*D(.3,.55,fe),X=(1-D(.15,.35,$))*D(.45,.7,fe)*se,le=(1-D(.08,.2,fe))*se,ue=se>.3?1-D(z,z+.1,ge):1-D(.4,.8,ge),Ce=1-D(.02,.06,pe),Pe=1-D(.03,.09,pe);Ve[A]=Math.max(U*Ce,le*.7*(1-D(.008,.025,pe)),W*Pe*.9)*ue,et[A]=Math.max(Ve[A],X*Ce*ue),ye[A]=h===0?Ve[A]:0,me[A]=D(150,172,ce)*(1-D(232,250,ce))*D(.25,.45,$),Se[A]=D(1.3,2.2,(Q[A]+.004)/(re[A]+.004))*D(.35,.55,x[A])*(1-D(.1,.18,R[A]*V))*D(.025,.07,pe)*D(.025,.045,it[A]);let Oe=1-D(.18,.4,$),Ne=D(.55,.8,fe)*D(.05,.12,pe);tt[A]=Math.max(me[A],Oe*.85,Ne*.8)}Sa(ye,Ve,n,a,.995,1),Sa(ye,et,n,a,.8,1);let yt=0;for(let h=0;h<l;h++)yt+=ye[h];let lt=yt>l*.04&&se>.3;if(lt)for(let h=0;h<a;h++)for(let P=0;P<n;P++)me[h*n+P]*=D(z,z+.05,(h+.5)/a);if(lt){let h=i.take(),P=i.take(),A=i.take();for(let U=0;U<l;U++)h[U]=be[U]*.299+_e[U]*.587+Fe[U]*.114;for(let U=0;U<a;U++)for(let W=0;W<n;W++)P[U*n+W]=x[Math.min(a-1,U+1)*n+W]-x[Math.max(0,U-1)*n+W];let ge=new Uint8Array(l);for(let U=1;U<a-1;U++)for(let W=0;W<n;W++){let X=Math.abs(P[U*n+W]),le=X>.03;for(let ue=-3;ue<=3&&le;ue++)ue&&U+ue>=0&&U+ue<a&&Math.abs(P[(U+ue)*n+W])>X&&(le=!1);ge[U*n+W]=le?1:0}let ce=(U,W,X,le=!0)=>{let ue=be[W]+_e[W]+Fe[W]+.05,Ce=be[X]+_e[X]+Fe[X]+.05,Pe=Math.abs(be[W]/ue-be[X]/Ce)+Math.abs(_e[W]/ue-_e[X]/Ce)+Math.abs(Fe[W]/ue-Fe[X]/Ce),Oe=Math.min(Math.abs(K[W]-K[X]),360-Math.abs(K[W]-K[X])),Ne=Math.max(1-D(.1,.25,Pe),(1-D(15,35,Oe))*D(.15,.3,Math.min(R[W],R[X]))),Ke=Math.max(D(2,3,(re[W]+.004)/(Q[W]+.004))*D(.015,.04,y[W]+L[W])*D(.4,.55,y[W]/(y[W]+L[W]+1e-4)),1-D(.12,.25,h[W]));return Ne*(le?Ke:1)*(1-D(h[X]*.82+.02,h[X]*1.02+.05,h[W]))},$=0,fe=0;for(let U=Math.max(3,Math.round(a*Math.max(.25,z)));U<Math.round(a*.88);U++){let W=0;for(let le=0;le<n;le++)(ge[(U-1)*n+le]||ge[U*n+le]||ge[(U+1)*n+le])&&W++;if(W<n*.5)continue;let X=0;for(let le=U+1;le<Math.min(a,2*U);le++)for(let ue=0;ue<n;ue++)X+=ce(U,le*n+ue,(2*U-le)*n+ue);X>fe&&(fe=X,$=U)}let pe=D(.05,.1,fe/l);if(pe>0)for(let U=$+1;U<Math.min(a,2*$);U++)for(let W=0;W<n;W++){let X=U*n+W;ot[X]=ce($,X,(2*$-U)*n+W)*pe,bt[X]=ce($,X,(2*$-U)*n+W,!1)*pe,A[X]=ot[X]}Ee(A,S,n,a,1);for(let U=0;U<l;U++)ot[U]=Math.max(ot[U],A[U]),me[U]=Math.max(me[U],ot[U])}let st=T(me,E);for(let h=0;h<l;h++)me[h]*=D(.15,.35,st[h]);let Lr=T(me,M);for(let h=0;h<l;h++){me[h]*=1-Ve[h]*.8;let P=Math.min(Math.abs(K[h]-200),360-Math.abs(K[h]-200));je[h]=D(.28,.45,R[h]*V)*D(55,80,P)*(1-D(.3,.6,bt[h]))}let Cr=T(je,M);for(let h=0;h<l;h++)je[h]=Math.max(je[h]*(1-(1-D(.15,.3,Cr[h]))*D(.55,.7,I[h])*D(.5,.65,R[h])),1-g[h]),tt[h]=Math.min(Math.max(tt[h],bt[h]*.9),Math.max(me[h],D(.25,.6,Lr[h])))*(1-ye[h])*(1-je[h]);Sa(me,tt,n,a,.97);let Wt=i.take(Se),ct=Math.max(2,Math.round(a*.12));for(let h=0;h<n;h++){let P=0;for(let A=-ct;A<=ct;A++)P+=Se[Math.max(0,Math.min(a-1,A))*n+h];for(let A=0;A<a;A++)Wt[A*n+h]=P/(ct*2+1),P+=Se[Math.min(a-1,A+ct+1)*n+h]-Se[Math.max(0,A-ct)*n+h]}Ee(Wt,S,n,a,1);for(let h=0;h<l;h++)Se[h]=D(.2,.45,Wt[h])*D(.2,.5,Se[h]+Wt[h]*.5)*(1-ye[h]);Fa(ye,m,n,a,Math.max(2,Math.round(c*.04)),.002,i),Fa(me,m,n,a,Math.max(2,Math.round(c*.04)),.002,i),Fa(Se,m,n,a,Math.max(2,Math.round(c*.03)),.002,i),Ee(je,S,n,a,1);for(let h=0;h<l;h++)ye[h]=D(.3,.7,ye[h])*g[h],Se[h]=D(.3,.7,Se[h])*g[h]*(1-ye[h]),me[h]=D(.3,.7,me[h])*(1-ye[h])*(1-Se[h])*(1-D(.15,.4,je[h]));cn(ye,S,n,a,2),cn(me,S,n,a,2),cn(Se,S,n,a,1),Ee(ye,S,n,a,1),Ee(me,S,n,a,1),Ee(Se,S,n,a,1);let rt=1/Math.max(.02,Ze(j,.97)),or=1/Math.max(.01,Ze(Be,.9)),ut=Ze(ve,.97),oe=Ze(ve,.1),$e=D(.06,.25,ut-oe),Re=i.take();for(let h=0;h<a;h++)for(let P=0;P<n;P++){let A=h*n+P,ge=(P+.5)/n,ce=(h+.5)/a,$=Math.max(ye[A],me[A]),fe=y[A]+L[A]+Y[A],pe=ze(((y[A]+L[A]*.6)/(fe+.004)-.25)/.55)*.6+ze((y[A]+L[A])/J)*.4,U=D(.04,.35,fe/J)*(1-$),W=ze((ve[A]-oe)/Math.max(.05,ut-oe))*.55+(1-ze(Be[A]*or))*.25+ze((ee[A]-ne[A])*2+.3)*.2*V,X=$e*D(.12,.35,k[A])*(.4+.6*se),le=ce<z?.45:.45+.55*D(0,1,(ce-z)/Math.max(.15,1-z)),ue=se*le+(1-se)*(.5+(ce-.5)*.4),Ce=y[A]/(y[A]+L[A]+1e-4),Pe=D(.2,.7,(y[A]+L[A])/J)*(.35+.65*se)*(1-$),Oe=1-ze(Math.hypot((ge-.5)*1.2,ce-.52)*1.5),Ne=ze(j[A]*rt)*(.55+.45*Oe),Ke=.3*U,Ie=.25*X,ft=.12+.45*se,nt=.12*Pe,ht=.35*(1-.4*se)*(1-$);Re[A]=(Ke*pe+Ie*(1-W)+ft*ue+nt*ze(1.6-Ce*1.6)+ht*Ne+.08*.5)/(Ke+Ie+ft+nt+ht+.08)*(1-.85*ye[A])*(1-.45*me[A]*(1-se))}let Pt=ln(e,n,a);if(Pt.key!=="none")for(let h=0;h<l;h++)Re[h]=Pt.subject[h]*.7+Re[h]*.3;return Ee(Re,S,n,a,Math.max(1,Math.round(c*.03))),Nl(Re,ne,_,ee,n,a,Math.max(2,Math.round(c*.07)),.004,i),{depth:Re,water:me,sky:ye,falls:Se}}function un(e,t,n,a,i,l,c){if(t===l&&n===c)return e[i*l+a];let o=Math.max(0,Math.min(t-1,(a+.5)*t/l-.5)),u=Math.max(0,Math.min(n-1,(i+.5)*n/c-.5)),d=Math.min(t-2,Math.floor(o)),m=Math.min(n-2,Math.floor(u)),g=o-d,S=u-m;if(d<0||m<0)return e[Math.round(u)*t+Math.round(o)];let T=m*t+d,M=T+t;return(e[T]*(1-g)+e[T+1]*g)*(1-S)+(e[M]*(1-g)+e[M+1]*g)*S}function Ei(e,t,n,a,i=e){let l=t*n,c=a?.length===l*Bt?a:new Float32Array(l*Bt);if(!l)return c;let o=Math.min(t,n),u=new Float32Array(l),d=new Float32Array(l),m=new Float32Array(l),g=new Float32Array(l),S=new Float32Array(l),T=new Float32Array(l);for(let C=0;C<l;C++){let B=e[C*4+3]/255;u[C]=(e[C*4]*.299+e[C*4+1]*.587+e[C*4+2]*.114)/255*B}d.set(u),Ee(d,T,t,n,Math.max(1,Math.round(o*.012))),m.set(u),Ee(m,T,t,n,Math.max(1,Math.round(o*.03)));for(let C=0;C<l;C++){g[C]=Math.abs(u[C]-d[C]);let B=Math.max(0,u[C]-.55)/.45;S[C]=B*B}Ee(g,T,t,n,Math.max(1,Math.round(o*.02)));let M=1/Math.max(.02,Ze(g,.95));Ee(S,T,t,n,Math.max(1,Math.round(o*.05)));let E=1/Math.max(.03,Ze(S,.98)),F=Math.max(1,Math.ceil(Math.sqrt(l/Ol))),x=Math.max(1,Math.floor(t/F)),k=Math.max(1,Math.floor(n/F)),r=x*k,y=e,L=i;if(F>1){let C=new Uint8ClampedArray(r*4),B=i===e?C:new Uint8ClampedArray(r*4);for(let z=0;z<k;z++)for(let te=0;te<x;te++){let se=[0,0,0,0,0,0,0];for(let j=z*F;j<(z+1)*F;j++)for(let ae=te*F;ae<(te+1)*F;ae++){let Le=(j*t+ae)*4;for(let we=0;we<4;we++)se[we]+=e[Le+we];if(B!==C)for(let we=0;we<3;we++)se[4+we]+=i[Le+we]}let ve=(z*x+te)*4,Be=F*F;for(let j=0;j<4;j++)C[ve+j]=se[j]/Be;if(B!==C){for(let j=0;j<3;j++)B[ve+j]=se[4+j]/Be;B[ve+3]=C[ve+3]}}y=C,L=B}sn?.n!==r&&(sn=new ka(r)),sn.reset();let{depth:Y,water:Q,sky:re,falls:J}=Wl(y,L,x,k,sn),ne=Ze(Y,.03),_=Ze(Y,.97),ee=Math.max(.05,_-ne),K=0,R=0,I=0,Z=new Float32Array(l);for(let C=0;C<n;C++)for(let B=0;B<t;B++){let z=C*t+B,te=z*Bt,se=ze((un(Y,x,k,B,C,t,n)-ne)/ee);c[te+1]=se,c[te+8]=ze(un(Q,x,k,B,C,t,n)),c[te+9]=ze(un(re,x,k,B,C,t,n)),c[te+10]=ze(un(J,x,k,B,C,t,n));let ve=se*se*se*(.25+u[z]);K+=(B+.5)/t*ve,R+=(C+.5)/n*ve,I+=ve,Z[z]=Math.hypot(m[C*t+Math.min(t-1,B+1)]-m[C*t+Math.max(0,B-1)],m[Math.min(n-1,C+1)*t+B]-m[Math.max(0,C-1)*t+B])}K=I>0?Math.max(.3,Math.min(.7,K/I)):.5,R=I>0?Math.max(.3,Math.min(.7,R/I)):.5;let V=1/Math.max(.004,Ze(Z,.97));for(let C=0;C<n;C++)for(let B=0;B<t;B++){let z=C*t+B,te=z*Bt,se=(m[C*t+Math.min(t-1,B+1)]-m[C*t+Math.max(0,B-1)])*V,ve=(m[Math.min(n-1,C+1)*t+B]-m[Math.max(0,C-1)*t+B])*V;c[te]=m[z],c[te+2]=Math.min(1,S[z]*E),c[te+3]=Math.min(1,g[z]*M),c[te+4]=Math.max(-1,Math.min(1,-se)),c[te+5]=Math.max(-1,Math.min(1,-ve)),c[te+6]=K,c[te+7]=R}return c}var er=(e,t,n)=>{let a=Math.max(0,Math.min(1,(n-e)/(t-e)));return a*a*(3-2*a)},fn=class{constructor(t,n){this.base=40;this.mass=0;this.calm=0;this.drift=[0,0];this.fade=3;this.age=0;this.peak=0;this.front=0;this.live=!1;this.bins=new Uint32Array(64);this.spare=new Float32Array(0);this.cols=Math.max(3,t|0),this.rows=Math.max(3,n|0);let a=this.cols*this.rows;this.h=new Float32Array(a),this.p=new Float32Array(a),this.speed=new Float32Array(a).fill(1),this.damp=new Float32Array(a).fill(1),this.wall=new Float32Array(a),this.trace=new Float32Array(a)}clear(){this.h.fill(0),this.p.fill(0),this.trace.fill(0),this.live=!1,this.peak=0}drop(t,n,a=1,i=3){let{cols:l,rows:c,h:o,p:u}=this,d=Math.max(1,i),m=Math.ceil(d*3);for(let g=Math.max(1,Math.floor(n-m));g<Math.min(c-1,Math.ceil(n+m));g++)for(let S=Math.max(1,Math.floor(t-m));S<Math.min(l-1,Math.ceil(t+m));S++){let T=S-t,M=g-n,E=(T*T+M*M)/(d*d),F=a*(1-E)*Math.exp(-E),x=g*l+S;o[x]+=F,u[x]+=F}this.age=0,this.live=!0,this.peak=Math.max(this.peak,a),this.front=Math.max(this.front,a)}step(t,n=1){if(!this.live||!(t>0))return this.live;t=Math.min(.05,t),this.age+=t;let{cols:a,rows:i,speed:l,damp:c,wall:o,trace:u}=this,d=Math.max(0,this.base*n),m=0;for(let _=0;_<l.length;_++)l[_]>m&&(m=l[_]);let g=Math.max(1,Math.min(8,Math.ceil(d*t*Math.sqrt(m)/.6))),S=this.calm,T=t/g,M=d*T*(d*T),E=this.mass*T*T,F=this.h,x=this.p;for(let _=0;_<g;_++){for(let K=1;K<i-1;K++)for(let R=1,I=K*a+1;R<a-1;R++,I++){let Z=F[I],V=F[I-1]+F[I+1]+F[I-a]+F[I+a]-4*Z,C=u[I],B=C>.02?Math.max(0,1-Math.abs(Z)/C):0,z=S*B*B*T,te=1-Math.min(.5,c[I]*T+z);x[I]=(Z+(Z-x[I])*te+M*l[I]*V-E*Z)*(1-o[I])*(1-Math.min(.5,z*.5))}let ee=F;F=x,x=ee}this.h=F,this.p=x;let k=this.drift[0]*t,r=this.drift[1]*t;(k||r)&&(this.carry(F,k,r),this.carry(x,k,r));for(let _=0;_<a;_++)F[_]=F[a+_]*.5,F[(i-1)*a+_]=F[(i-2)*a+_]*.5;for(let _=0;_<i;_++)F[_*a]=F[_*a+1]*.5,F[_*a+a-1]=F[_*a+a-2]*.5;let y=Math.exp(-t*this.fade),L=0;for(let _=0;_<F.length;_++){let ee=Math.abs(F[_]);ee>L&&(L=ee);let K=u[_]*y;u[_]=ee>=K?ee:K<1e-4?0:K}this.peak=L;let Y=this.bins.fill(0),Q=L*.05,re=0;for(let _=0;_<F.length;_++)F[_]>Q&&(Y[Math.min(63,F[_]/L*64|0)]++,re++);let J=0,ne=63;for(;ne>0&&(J+=Y[ne],!(J>=re*.08));ne--);return this.front=Math.max(L*.15,(ne+1)/64*L),L<.004?(this.clear(),!1):!0}carry(t,n,a){let{cols:i,rows:l}=this;this.spare.length!==t.length&&(this.spare=new Float32Array(t.length));let c=this.spare;for(let o=0,u=0;o<l;o++){let d=Math.min(l-1.001,Math.max(0,o-a)),m=d|0,g=d-m;for(let S=0;S<i;S++,u++){let T=Math.min(i-1.001,Math.max(0,S-n)),M=T|0,E=T-M,F=m*i+M;c[u]=(t[F]*(1-E)+t[F+1]*E)*(1-g)+(t[F+i]*(1-E)+t[F+i+1]*E)*g}}t.set(c)}slope(t,n){let{h:a,cols:i}=this,l=a.length;return n[0]=(a[Math.min(l-1,t+1)]-a[Math.max(0,t-1)])*.5,n[1]=(a[Math.min(l-1,t+i)]-a[Math.max(0,t-i)])*.5,n}};function Ti(e,t,n=[-.5,-.8],a=e.cols,i=e.rows){let{cols:l,rows:c,speed:o,damp:u,wall:d}=e,m=Bt;if(t.length!==a*i*m)return n;let g=0,S=0,T=0;for(let M=0,E=0;M<c;M++){let F=Math.min(i-1,M*i/c|0);for(let x=0;x<l;x++,E++){let k=Math.min(a-1,x*a/l|0),r=(F*a+k)*m,y=t[r+3],L=t[r+8],Y=t[r+9],Q=t[r+2],re=t[r+1],J=k<a-1?m:0,ne=k>0?-m:0,_=F<i-1?a*m:0,ee=F>0?-a*m:0,K=Math.hypot(t[r+1+J]-t[r+1+ne],t[r+1+_]-t[r+1+ee]),R=Math.hypot(t[r+4],t[r+5]),I=Math.max(L,Y*.9),Z=1-er(.2,.8,y),V=Math.max(.12,Math.max(I,.2+.65*Z)*(1-.45*er(.55,.95,re)*(1-L)));o[E]=V*V;let C=Math.max(0,1-I);u[E]=.9*L+1.6*Y*(1-L)+C*(1.4+6.5*er(.25,.9,y)),d[E]=Math.min(.4,.35*er(.12,.35,K)*(1-L*.6)+.1*er(.6,1,R)*(1-I)),g+=(x/(l-1)-.5)*Q,S+=(M/(c-1)-.5)*Q,T+=Q}}if(Mi(o,l,c,2),Mi(u,l,c,1),T>.5){let M=Math.hypot(g,S);M/T>.02&&(n[0]=g/M,n[1]=S/M)}return n}function Mi(e,t,n,a){let i=new Float32Array(e.length);for(let l=0;l<2;l++){let c=l?i:e,o=l?e:i;for(let u=0;u<n;u++)for(let d=0;d<t;d++){let m=0,g=0;for(let S=-a;S<=a;S++){let T=l?d:d+S,M=l?u+S:u;T<0||M<0||T>=t||M>=n||(m+=c[M*t+T],g++)}o[u*t+d]=m/g}}}function wi(e,t,n,a,i=1,l=e.cols,c=e.rows){let{cols:o,rows:u,h:d,trace:m}=e,g=Bt,S=i/Math.max(.01,e.front),T=n[0],M=n[1],E=t.length===l*c*g;for(let F=0,x=0;F<u;F++){let k=Math.min(c-1,F*c/u|0);for(let r=0;r<o;r++,x++){let y=d[x]*S,L=(k*l+Math.min(l-1,r*l/o|0))*g,Y=E?t[L+9]:0,Q=E?Math.max(t[L+8],.75*(1-er(.1,.45,t[L+3]))*(1-Y)):0,re=Math.max(0,1-Math.max(Q,Y)),J=(d[r<o-1?x+1:x]-d[r>0?x-1:x])*.5*S,ne=(d[F<u-1?x+o:x]-d[F>0?x-o:x])*.5*S,_=-J*6+(E?t[L+4]*.35:0),ee=-ne*6+(E?t[L+5]*.35:0),K=_*T+ee*M,R=Math.max(-1,Math.min(1,K)),I=y>0?y:y*.45,Z=Q*(I*.8+R*.4*Math.min(1,Math.abs(y)*4))+Y*(Math.min(1,m[x]*S)*.3+I*.15)+re*(I*.55+R*.25*Math.min(1,Math.abs(y)*4)),V=Q*Math.max(0,R)**3*Math.min(1,Math.max(0,y)*3)*.9+re*Math.max(0,R)**4*Math.min(1,Math.max(0,y)*3)*.25;Z=Math.max(-1,Math.min(1,Z));let C=Math.round(Z*32767+32768);a[x*4]=C>>>8,a[x*4+1]=C&255,a[x*4+2]=Math.round(Math.min(1,V)*255),a[x*4+3]=255}}return a}var Hl=["none","flow","orb","drift","swell","caustics","contour","aurora","ripple","halo","interference","mesh","cascade","constellation","topographic","ribbon","zine"],Ot=["glyph","dot","pixel","mosaic","lego","voxel","disco","dither","hex","led","cmyk","stipple","engraving","crosshatch","woodblock","risograph","pointillism","inlay","tick","bayer","blue-noise"],kr=["plain","ascii","hybrid","grain","gradient","bayer","halftone"],ql=[{value:"fluid",label:"Fluid",description:"An ink-in-water wake that bends the image and swirls the characters."},{value:"lantern",label:"Lantern",description:"A soft light follows the pointer and lifts the characters it passes, without distortion."},{value:"trail",label:"Trail",description:"The Asciify Trail: in the wake, sparse characters fill in and dense ones open up, then settle. No distortion."},{value:"loupe",label:"Loupe",description:"A glass loupe glides after the pointer and magnifies the characters it covers."},{value:"reveal",label:"Reveal",description:"Under a soft spotlight the characters take the source image's own colours. Best over a photo or video in one ink."},{value:"none",label:"Off",description:"The field stays still under the pointer."}],zl={radius:.13,strength:.5,trail:.45,follow:12},Xl={bloom:0,bloomRadius:2,scanlines:0,grain:0,chroma:0,curvature:0,vignette:0,glitch:0,dust:0,tint:"",tintAmount:0,tintBlend:"color"},Vl={strength:.55,radius:.45},vt={radius:.075,force:1,dissipation:1.6,refraction:.03,glow:.55,resolution:128,curl:24},jl={charset:" .,:-=+*#%@",cellSize:12,cellAspect:1,cellFit:"pixel",font:'ui-monospace, "SF Mono", Menlo, Consolas, monospace',fontWeight:500,glyphScale:.8,mark:"glyph",surface:"plain",dotScale:.9,markAngle:-35,accents:0,shuffle:0,sample:"area",linePitch:.5,lineWeight:1,sparkle:0,textRepeat:"flow",glyphOrder:"tone",color:"ink",ink:"#f3ba32",highlight:"auto",background:"transparent",brightness:0,contrast:1,gamma:1,invert:!1,levels:"auto",blend:"auto",saturation:1.1,ramp:[],shade:.5,backdrop:0,fit:"cover",focus:{x:.5,y:.5},vignette:0,drift:0,scene:"flow",scale:1,clear:!1,speed:1,hover:"fluid",fluid:vt,lantern:zl,trail:Vl,post:Xl,scope:"all",tap:"surface",maxPixelRatio:2,respectReducedMotion:!0},O=(e,t,n,a)=>typeof e=="number"&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):a,dn=(e,t)=>typeof e=="string"&&/^#([\\da-f]{3}|[\\da-f]{6})$/i.test(e.trim())?e.trim().toLowerCase():t,Fi=/^[\\u0020-\\u007e\\u00a0-\\u02ff\\u0370-\\u0482\\u048a-\\u052f\\u2010-\\u20cf\\u2100-\\u2bff]*$/,hn;function Lt(e){return mn(e).slice()}var Sr=new Map;function mn(e){let t=Sr.get(e);if(t)return t;let n=$l(e);return Sr.size>=32&&Sr.delete(Sr.keys().next().value),Sr.set(e,n),n}function $l(e){if(!Fi.test(e)&&hn===void 0){let n=Intl.Segmenter;hn=n?new n(void 0,{granularity:"grapheme"}):null}return(hn&&!Fi.test(e)?Array.from(hn.segment(e),n=>n.segment):Array.from(e)).filter(n=>n!==\`
\`&&n!=="\\r"&&n!=="	").slice(0,256)}function Kl(e){let t=Lt(e).filter(n=>n.trim());return t.length>0&&t.filter(an).length*2>t.length}var Yl=(e,t,n)=>{let a=Ot.includes(e)?e:t;return(a==="glyph"||a==="inlay")&&Kl(n)},Ql=(e,t)=>{if(!Array.isArray(e))return t;let n=e.map(a=>dn(a,"")).filter(Boolean).slice(0,6);return n.length>=2?n:[]};function Aa(e={},t=jl){let n=typeof e.charset=="string"&&Lt(e.charset).length>=2?e.charset:t.charset,a=t.fluid||vt,i=e.fluid===void 0?t.fluid:e.fluid,l=i===!1?!1:(()=>{let m=i===!0||!i?a:{...a,...i};return{radius:O(m.radius,.005,.5,vt.radius),force:O(m.force,0,8,vt.force),dissipation:O(m.dissipation,.05,20,vt.dissipation),refraction:O(m.refraction,0,.5,vt.refraction),glow:O(m.glow,0,2,vt.glow),resolution:Math.round(O(m.resolution,16,512,vt.resolution)),curl:O(m.curl,0,80,vt.curl)}})(),c=Hl.includes(e.scene)?e.scene:t.scene,o=!!e.clear&&typeof e.clear=="object"&&("element"in e.clear||"nodeType"in e.clear||"rects"in e.clear),u=e.clear===void 0||o?t.clear:e.clear,d=u?{x:O(u.x,-.5,1.5,.25),y:O(u.y,-.5,1.5,.3),width:O(u.width,0,2,.5),height:O(u.height,0,2,.4),feather:O(u.feather,.005,1,.12),shape:u.shape==="rect"?"rect":"ellipse",pointer:O(u.pointer,0,1,0)}:!1;return{charset:n,cellSize:O(e.cellSize,1,96,t.cellSize),cellAspect:Yl(e.mark,t.mark,n)?Math.max(1,O(e.cellAspect,.3,2,t.cellAspect)):O(e.cellAspect,.3,2,t.cellAspect),cellFit:e.cellFit==="fill"||e.cellFit==="pixel"?e.cellFit:t.cellFit,font:typeof e.font=="string"&&e.font.trim()?e.font:t.font,fontWeight:Math.round(O(e.fontWeight,100,900,t.fontWeight)),glyphScale:O(e.glyphScale,.3,1.6,t.glyphScale),mark:Ot.includes(e.mark)?e.mark:t.mark,surface:kr.includes(e.surface)?e.surface:t.surface,dotScale:O(e.dotScale,.1,1.4,t.dotScale),markAngle:O(e.markAngle,-360,360,t.markAngle),accents:O(e.accents,0,.3,t.accents),shuffle:O(e.shuffle,0,4,t.shuffle),sample:e.sample==="point"||e.sample==="area"||e.sample==="shape"?e.sample:t.sample,linePitch:O(e.linePitch,.2,4,t.linePitch),lineWeight:O(e.lineWeight,.2,3,t.lineWeight),sparkle:O(e.sparkle,0,.05,t.sparkle),textRepeat:e.textRepeat==="row"||e.textRepeat==="flow"?e.textRepeat:t.textRepeat,glyphOrder:e.glyphOrder==="text"||e.glyphOrder==="tone"||e.glyphOrder==="scatter"?e.glyphOrder:t.glyphOrder,color:e.color==="source"||e.color==="ink"?e.color:t.color,ink:dn(e.ink,t.ink),highlight:e.highlight==="auto"?"auto":dn(e.highlight,t.highlight),ramp:Ql(e.ramp,t.ramp),background:e.background==="transparent"?"transparent":dn(e.background,t.background),brightness:O(e.brightness,-1,1,t.brightness),contrast:O(e.contrast,0,4,t.contrast),gamma:O(e.gamma,.2,5,t.gamma),invert:typeof e.invert=="boolean"?e.invert:t.invert,levels:e.levels==="none"||e.levels==="auto"?e.levels:t.levels,blend:e.blend==="auto"||e.blend==="coarse"||e.blend==="on"||e.blend==="off"?e.blend:t.blend,saturation:O(e.saturation,0,3,t.saturation),shade:O(e.shade,0,1,t.shade),backdrop:O(e.backdrop,0,1,t.backdrop),fit:e.fit==="contain"||e.fit==="cover"?e.fit:t.fit,focus:{x:O(e.focus?.x,0,1,t.focus.x),y:O(e.focus?.y,0,1,t.focus.y)},vignette:O(e.vignette,0,1,t.vignette),drift:O(e.drift,0,2,t.drift),scene:c,scale:O(e.scale,.2,6,t.scale),clear:d,speed:O(e.speed,0,5,t.speed),hover:ql.some(m=>m.value===e.hover)?e.hover:t.hover,fluid:l,lantern:{radius:O(e.lantern?.radius,.02,.6,t.lantern.radius),strength:O(e.lantern?.strength,0,1.5,t.lantern.strength),trail:O(e.lantern?.trail,0,3,t.lantern.trail),follow:O(e.lantern?.follow,1,60,t.lantern.follow)},trail:{strength:O(e.trail?.strength,0,1,t.trail.strength),radius:O(e.trail?.radius,.1,1,t.trail.radius)},post:{bloom:O(e.post?.bloom,0,2,t.post.bloom),bloomRadius:O(e.post?.bloomRadius,.5,8,t.post.bloomRadius),scanlines:O(e.post?.scanlines,0,1,t.post.scanlines),grain:O(e.post?.grain,0,1,t.post.grain),chroma:O(e.post?.chroma,0,1,t.post.chroma),curvature:O(e.post?.curvature,0,1,t.post.curvature),vignette:O(e.post?.vignette,0,1,t.post.vignette),glitch:O(e.post?.glitch,0,1,t.post.glitch),dust:O(e.post?.dust,0,1,t.post.dust),tint:typeof e.post?.tint=="string"?e.post.tint.trim():t.post.tint,tintAmount:O(e.post?.tintAmount,0,1,t.post.tintAmount),tintBlend:e.post?.tintBlend==="multiply"||e.post?.tintBlend==="screen"||e.post?.tintBlend==="overlay"||e.post?.tintBlend==="color"?e.post.tintBlend:t.post.tintBlend},scope:e.scope===void 0?t.scope:yi(e.scope),tap:e.tap==="ring"||e.tap==="none"||e.tap==="surface"?e.tap:t.tap,maxPixelRatio:O(e.maxPixelRatio,.5,4,t.maxPixelRatio),respectReducedMotion:typeof e.respectReducedMotion=="boolean"?e.respectReducedMotion:t.respectReducedMotion}}function Ra(e,t,n,a,i,l={x:.5,y:.5}){if(!(e>0&&t>0&&n>0&&a>0))return{scale:[1,1],offset:[0,0]};let c=e/t,o=n/a,u=o>c,d=i==="cover"?u?[c/o,1]:[1,o/c]:u?[1,o/c]:[c/o,1],m=i==="cover"?[(1-d[0])*l.x,(1-d[1])*l.y]:[(1-d[0])*.5,(1-d[1])*.5];return{scale:d,offset:m}}function Si(e,t,n,a,i,l,c=8){if(!(n>=16&&a>=16&&e>0&&t>0&&i>0))return 1;let o=l==="cover"?Math.min(e/n,t/a):Math.max(e/n,t/a),u=c/i/o;return u>.5?1:2**-Math.floor(Math.log2(1/u))}function ki(e,t,n,a,i,l,c){if(e!=="fill"||!(i>0&&l>0))return[c.width,c.height];let o=t*a,u=o*n;return[i/Math.max(1,Math.floor(i/u+1e-6)),l/Math.max(1,Math.floor(l/o+1e-6))]}function pn(e,t,n,a){let i=Math.max(2,Math.round(e*n)),l=Math.max(2,Math.round(i*t)),c=Math.min(16,Math.max(1,a)),o=Math.ceil(a/c);return{width:l,height:i,columns:c,rows:o,atlasWidth:c*l,atlasHeight:o*i}}function tr(e){let t=e.replace("#",""),n=t.length===3?t.split("").map(i=>i+i).join(""):t,a=Number.parseInt(n,16);return Number.isFinite(a)&&n.length===6?[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]:[0,0,0]}function La(e){let t=new Uint32Array(256),n=0;for(let c=0;c+3<e.length;c+=4)e[c+3]<8||(t[Math.round(.2126*e[c]+.7152*e[c+1]+.0722*e[c+2])]++,n++);if(!n)return[0,1];let a=c=>{let o=0;for(let u=0;u<256;u++)if(o+=t[u],o>=n*c)return u/255;return 1},i=a(.02),l=a(.98);return l-i<.08?[0,1]:[i,l]}var rr=e=>e.hover==="fluid"&&!e.fluid?"none":e.hover;function Ai(e,t,n=24,a=.12,i="ellipse"){return e.width>0&&e.height>0?{x:(t.left-n-e.left)/e.width,y:(t.top-n-e.top)/e.height,width:(t.width+n*2)/e.width,height:(t.height+n*2)/e.height,feather:a,shape:i}:!1}function Ri(e){let t=Lt(e),n=[];for(let a=0;a<t.length&&n.length<16;){if(!t[a].trim()){a++;continue}let i=a;for(;a<t.length&&t[a].trim();)a++;n.push(i,a-i)}return n}function Li(e,t,n=256){let a=Math.min(.16666666666666666,n/Math.max(1,e,t));return[Math.max(2,Math.round(e*a)),Math.max(2,Math.round(t*a))]}function Ci(e,t,n,a,i=8,l=28,c=new Uint8Array(n*a)){let o=n*a;if(c.length!==o&&(c=new Uint8Array(o)),c.fill(0),!(t.width>0&&t.height>0)||!e.length)return c;let u=n/t.width,d=a/t.height,m=Math.max(0,Math.round(l/2.56*u)),g=i+l*.5;for(let E of e){if(!(E.width>0&&E.height>0))continue;let F=Math.max(0,Math.round((E.left-g-t.left)*u)),x=Math.min(n,Math.round((E.left+E.width+g-t.left)*u)),k=Math.max(0,Math.round((E.top-g-t.top)*d)),r=Math.min(a,Math.round((E.top+E.height+g-t.top)*d));for(let y=k;y<r;y++)c.fill(255,(a-1-y)*n+F,(a-1-y)*n+Math.max(F,x))}if(!m)return c;let S=new Float32Array(Math.max(n,a)),T=new Float32Array(Math.max(n,a)+1),M=(E,F,x)=>{for(let k=0;k<3;k++){for(let r=0;r<E;r++)S[r]=c[x+r*F];T[0]=0;for(let r=0;r<E;r++)T[r+1]=T[r]+S[r];for(let r=0;r<E;r++){let y=Math.max(0,r-m),L=Math.min(E,r+m+1);c[x+r*F]=Math.round((T[L]-T[y])/(L-y))}}};for(let E=0;E<a;E++)M(n,1,E*n);for(let E=0;E<n;E++)M(a,n,E);return c}var Pi=!1,Zl=6,Jl=4,es=.08,ts=/\\.(mp4|webm|mov|m4v|ogv)(\\?|#|$)/i;var rs=()=>{let e=typeof navigator>"u"?void 0:navigator;return 1e3/(!!e&&(e.hardwareConcurrency>0&&e.hardwareConcurrency<=2||!!e.deviceMemory&&e.deviceMemory<=2||!!e.connection?.saveData)?30:60)-2},ns=3840*2160;var _i=new WeakMap;function Ct(e,t){let n=_i.get(e);(!n||n.length!==t.length)&&_i.set(e,n=new Float64Array(t.length).fill(NaN));let a=!1;for(let i=0;i<t.length;i++)n[i]!==t[i]&&(a=!0,n[i]=t[i]);return a}var as=[new Float64Array(1),new Float64Array(2),new Float64Array(3),new Float64Array(4)],Rr=(e,t,n,a)=>{let i=a!==void 0?4:n!==void 0?3:t!==void 0?2:1,l=as[i-1];return l[0]=e,i>1&&(l[1]=t),i>2&&(l[2]=n),i>3&&(l[3]=a),l},N=(e,t,n)=>{t&&Ct(t,Rr(n))&&e.uniform1f(t,n)},Te=(e,t,n)=>{t&&Ct(t,Rr(n))&&e.uniform1i(t,n)},Ge=(e,t,n,a)=>{t&&Ct(t,Rr(n,a))&&e.uniform2f(t,n,a)},os=(e,t,n,a,i)=>{t&&Ct(t,Rr(n,a,i))&&e.uniform3f(t,n,a,i)},Xe=(e,t,n,a,i,l)=>{t&&Ct(t,Rr(n,a,i,l))&&e.uniform4f(t,n,a,i,l)},is=(e,t,n)=>{t&&Ct(t,n)&&e.uniform2fv(t,n)},Ar=(e,t,n)=>{t&&Ct(t,n)&&e.uniform3fv(t,n)},vn=(e,t,n)=>{t&&Ct(t,n)&&e.uniform4fv(t,n)},Pa=0,ls=2,ss=1280*720,gn={alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance"},_a=(e,t)=>\`\${e.fontWeight} \${Math.max(1,t.height*e.glyphScale)}px \${e.font}\`,Ii=(e,t)=>\`\${mn(e.charset).join("")}\\0\${_a(e,t)}\\0\${t.width}x\${t.height}x\${t.columns}\`;function cs(e,t,n,a){let i=Math.min(globalThis.devicePixelRatio||1,e.maxPixelRatio,Math.sqrt(ns/Math.max(1,t*n)));return a<1&&i>1?Math.max(1,i*a):i}var gt={atlas:(e,t,n)=>Gi(e,t,n),shapes:e=>us(e),blueNoise:()=>null},Di=(e,t)=>Ii(e,t);function Gi(e,t,n){let a=Lt(e.charset),i=document.createElement("canvas");i.width=t.atlasWidth,i.height=t.atlasHeight;let l=i.getContext("2d");l.fillStyle="#fff",l.textAlign="center",l.textBaseline="alphabetic";let c=_a(e,t),o=Math.max(1,t.height*e.glyphScale),u=\`\${e.fontWeight} \${o}px \${bi}, \${e.font}\`;l.font=c;let d=l.measureText("M"),m=d.actualBoundingBoxAscent||t.height*e.glyphScale*.7,g=d.actualBoundingBoxDescent||0,S=(t.height+m-g)/2;a.forEach((E,F)=>{let x=F%t.columns*t.width+t.width/2,k=Math.floor(F/t.columns)*t.height+S,r=an(E);if(l.save(),l.beginPath(),l.rect(x-t.width/2,k-S,t.width,t.height),l.clip(),r){l.font=u;let y=l.measureText(E),L=Math.max(y.width,(y.actualBoundingBoxLeft||0)+(y.actualBoundingBoxRight||0)),Y=(y.actualBoundingBoxAscent||o*.88)+(y.actualBoundingBoxDescent||o*.12),Q=Math.min(1,t.width*.94/Math.max(1,L),t.height*.94/Math.max(1,Y));l.translate(x,Math.floor(F/t.columns)*t.height+t.height/2),l.scale(Q,Q),l.translate(((y.actualBoundingBoxLeft||0)-(y.actualBoundingBoxRight||0))/2,((y.actualBoundingBoxAscent||o*.88)-(y.actualBoundingBoxDescent||o*.12))/2),l.fillText(E,0,0),l.font=c}else{let y=l.measureText(E).width;l.translate(x,k),y>t.width*.96&&l.scale(t.width*.96/y,1),l.fillText(E,0,0)}l.restore()});let T=!0,M=document.fonts;try{T=M?.check?M.check(c,a.join("")):!0}catch{}return n&&queueMicrotask(()=>{i.width=i.height=1}),{image:i,final:T}}function us(e){let t=Lt(e.charset),n=new Uint8Array(t.length*16),a=pn(60,e.cellAspect,1,t.length);try{let{image:i}=Gi(e,a,!1),l=i,c=l.width,o=l.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,l.width,l.height).data;l.width=l.height=1,t.forEach((u,d)=>{let m=d%a.columns*a.width,g=Math.floor(d/a.columns)*a.height,S=new Float64Array(15),T=new Float64Array(15),M=0;for(let F=0;F<a.height;F++)for(let x=0;x<a.width;x++){let k=o[((g+F)*c+m+x)*4+3]/255,r=Math.min(4,Math.floor(F*5/a.height))*3+Math.min(2,Math.floor(x*3/a.width));S[r]+=k,T[r]++,M+=k}let E=0;for(let F=0;F<15;F++){let x=S[F]/Math.max(1,T[F]);x>E&&(E=x),n[d*16+F]=Math.round(255*x)}n[d*16+15]=Math.round(255*Math.max(E,M/(a.width*a.height)))})}catch{}return n}var fs=(e,t)=>e.length===t.length&&e.every((n,a)=>n===t[a]);function Ui(e,t={}){let n=s=>typeof HTMLElement<"u"&&s instanceof HTMLElement,a=s=>{let f=s.clear;return i(f)?{element:null,rest:{...s,clear:!1}}:n(f)?{element:{element:f},rest:{...s,clear:void 0}}:f&&typeof f=="object"&&n(f.element)?{element:f,rest:{...s,clear:void 0}}:{element:null,rest:s}},i=s=>!!s&&typeof s=="object"&&"rects"in s,l=a(t).element,c=i(t.clear)?t.clear:null,o=Aa(a(t).rest),u=t.onError,d=e.ownerDocument,m=!d||typeof document>"u"||d===document,g=t.context??"auto",S=()=>{let s=e.clientWidth||0,f=e.clientHeight||0,p=Math.min(globalThis.devicePixelRatio||1,o.maxPixelRatio);return s*f*p*p},M=!m||g==="own"||g==="auto"&&Pa<ls&&S()>=ss?e.getContext("webgl2",gn):null,E=!M&&m?gi():null,F=E?e.getContext("2d",{alpha:!0}):null,x=!!(E&&F),k=x?E.gl:M??e.getContext("webgl2",gn);if(!k)throw new Error("WebGL2 is not available for the glyph field.");let r=k;x||Pa++;let y=Ta(r),L=x?null:r.getContextAttributes(),Y=!!L&&Object.keys(gn).every(s=>L[s]===gn[s]),Q=x?null:new wr(r,()=>{Dt()&&he()}),re=()=>x?E.frames:Q;x&&xi(e,!0),e.setAttribute("role","img"),e.setAttribute("aria-label",t.label??"ASCII artwork"),e.dataset.renderer="glyph-field";let J=!1,ne=x?null:r.getExtension("KHR_parallel_shader_compile"),_=null,ee=null,K=null,R,I,Z=null,V=null,C=[],B=[],z=null,te=!1,se=null,ve=null,Be=[],j=0,ae=0,Le=1,we=0,be=pn(o.cellSize,o.cellAspect,1,2),_e=2,Fe=0,Je=0,at=0,G=null,ye=!1,Ve=null,et=0,me=0,tt=0,je=null,Se=0,ot=0,bt=0,it=!0,yt=0,lt=[0,1],st=-1/0,Lr=-1/0,Cr=!1,Wt=rs(),ct=new Float32Array(16),rt=!1,or=0,ut=0,oe=!0,$e=!1,Re=!1,Pt=!1,h=!1,P=!0,A=(t.effects??[]).slice(0,4),ge=!!t.live,ce=[],$={target:null,at:[-1,-1],presence:0,data:new Float32Array(32)},fe=null,pe=null,U=1/60,W=0,X=0,le=[],ue=new Float32Array(16),Ce=()=>{if(!l)return;let{element:s,padding:f=32,feather:p=.16,shape:b="rect",pointer:v=0}=l,w=Ai(e.getBoundingClientRect(),s.getBoundingClientRect(),f,p,b),H=w&&v>0?{...w,pointer:Math.min(1,Math.max(0,v))}:w,q=o.clear;JSON.stringify(q)!==JSON.stringify(H)&&(o={...o,clear:H},oe=!0)},Pe=null,Oe=new Uint8Array(0),Ne=0,Ke=0,Ie=!1,ft=null,nt=new Float64Array(0),ht=!0,Wi=()=>{if(!c){Ie&&(Ie=!1,oe=!0);return}let s=c.rects,f=typeof s=="function"?s():s;if(f===ft&&!ht)return;ft=f;let p=e.getBoundingClientRect(),[b,v]=Li(p.width,p.height),w=new Float64Array(f.length*4+6);w[0]=p.left,w[1]=p.top,w[2]=p.width,w[3]=p.height,w[4]=c.padding??8,w[5]=c.softness??28,f.forEach((q,ie)=>{w[6+ie*4]=q.left,w[7+ie*4]=q.top,w[8+ie*4]=q.width,w[9+ie*4]=q.height});let H=!ht&&w.length===nt.length&&w.every((q,ie)=>q===nt[ie]);ht=!1,!(H&&Ie)&&(nt=w,Oe=Ci(f,p,b,v,w[4],w[5],Oe),!Re&&(Pe??(Pe=Qe(r.LINEAR)),r.bindTexture(r.TEXTURE_2D,Pe),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),b!==Ne||v!==Ke?r.texImage2D(r.TEXTURE_2D,0,r.R8,b,v,0,r.RED,r.UNSIGNED_BYTE,Oe):r.texSubImage2D(r.TEXTURE_2D,0,0,0,b,v,r.RED,r.UNSIGNED_BYTE,Oe),r.pixelStorei(r.UNPACK_ALIGNMENT,4),Ne=b,Ke=v,Ie=!0,oe=!0))},Ua=()=>{l&&Ce(),oe=!0,he()},Ba=!1,ir=()=>{let s=(!!l||!!c&&typeof c.rects=="function")&&typeof window<"u"&&typeof window.addEventListener=="function";s!==Ba&&(Ba=s,s?window.addEventListener("scroll",Ua,{passive:!0,capture:!0}):window.removeEventListener("scroll",Ua,{capture:!0}))},bn=s=>s==="lantern"||s==="loupe"||s==="reveal",ke={target:null,at:null,strength:0,trail:[]},lr=new Float32Array(36),We=null,Et=null,Pr=!1,Oa=()=>{if(!j||!ae)return null;let s=j/ae,f=Math.round(s>=1?128:128*s),p=Math.round(s>=1?128/s:128);return(!We||We.width!==f||We.height!==p)&&(We=new on(f,p),Et||(Et=Qe(r.LINEAR)),r.bindTexture(r.TEXTURE_2D,Et),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,f,p,0,r.RGBA,r.UNSIGNED_BYTE,We.pixels),Pr=!0),We},Hi=s=>{let f=Oa();return!f||!f.active?!1:(f.step(s),r.bindTexture(r.TEXTURE_2D,Et),r.texSubImage2D(r.TEXTURE_2D,0,0,0,f.width,f.height,r.RGBA,r.UNSIGNED_BYTE,f.pixels),Pr=!0,!0)},xe=null,Ht=null,yn=new Uint8Array(0),Mt=!1,sr=null,qt=null,En=-1,Na=[-.5,-.8],_r=[0,0],Wa=()=>{if(!(!xe||!G))try{if(qt??(qt=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!qt)return;let s=G instanceof HTMLVideoElement,f=s?xe.cols>>1:xe.cols,p=s?xe.rows>>1:xe.rows,b=qt.canvas;b.width!==f||b.height!==p?(b.width=f,b.height=p):qt.clearRect(0,0,f,p);let v=et||1,w=me||1;qt.drawImage(G,De.offset[0]*v,De.offset[1]*w,De.scale[0]*v,De.scale[1]*w,0,0,f,p),sr=Ei(qt.getImageData(0,0,f,p).data,f,p,sr),_r[0]=f,_r[1]=p,Ti(xe,sr,Na,f,p)}catch{}},Ha=(s,f,p)=>{if(!j||!ae)return;let b=j/ae,v=Math.round(b>=1?128:128*b),w=Math.round(b>=1?128/b:128);(!xe||xe.cols!==v||xe.rows!==w)&&(xe=new fn(v,w),sr=null,yn=new Uint8Array(v*w*4),Ht??(Ht=Qe(r.LINEAR)),r.bindTexture(r.TEXTURE_2D,Ht),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,v,w,0,r.RGBA,r.UNSIGNED_BYTE,null)),xe.base=Math.min(v,w)*1.1,xe.mass=0,xe.calm=7,xe.fade=1.6,Wa(),En=bt,xe.drop(s*(v-1),f*(w-1),p,2.2),he()},qi=s=>{if(!xe?.live||!Ht)return Mt?(Mt=!1,!0):!1;G instanceof HTMLVideoElement&&En!==bt&&(Wa(),En=bt),xe.step(s,.45+.55*Math.exp(-xe.age/.7));let f=Math.min(1,Math.exp(-(xe.age-.9)/.5));return f<.02?(xe.clear(),Mt=!1,!0):(wi(xe,sr??new Float32Array(0),Na,yn,f,_r[0],_r[1]),r.bindTexture(r.TEXTURE_2D,Ht),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texSubImage2D(r.TEXTURE_2D,0,0,0,xe.cols,xe.rows,r.RGBA,r.UNSIGNED_BYTE,yn),Mt=!0,!0)},zi=(s,f)=>{let p=o.lantern,b=ke.target;if(b){let w=ke.at;if(!w)ke.at=[b[0],b[1]];else if(Tt())w[0]=b[0],w[1]=b[1];else{let ie=1-Math.exp(-p.follow*s);w[0]+=(b[0]-w[0])*ie,w[1]+=(b[1]-w[1])*ie}let H=ke.at,q=ke.trail[ke.trail.length-1];p.trail>0&&(!q||f-q.born>28&&Math.hypot(H[0]-q.x,H[1]-q.y)>.004)&&(ke.trail.push({x:H[0],y:H[1],born:f}),ke.trail.length>12&&ke.trail.shift())}ke.strength+=((b?1:0)-ke.strength)*(1-Math.exp(-s*(b?9:5)));let v=ke.trail;for(let w=v.length-1;w>=0;w--)p.trail>0&&f-v[w].born<p.trail*4e3||v.splice(w,1);lr.fill(0);for(let w=0;w<v.length;w++){let H=v[w];lr[w*3]=H.x,lr[w*3+1]=H.y,lr[w*3+2]=.55*Math.exp(-(f-H.born)/1e3/Math.max(.01,p.trail))}return ke.strength>.003||v.length>0},Mn=0,qa=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null,za=!!qa?.matches,Tt=()=>o.respectReducedMotion&&za,Tn,Xi=new Promise(s=>{Tn=s}),dt=!0,zt=s=>u?.(s instanceof Error?s:new Error(String(s))),Xa=(s,f)=>{let p=r.createShader(s);return Be.push(p),r.shaderSource(p,f),r.compileShader(p),p},cr=s=>{if(x)return E.program(s);ve??(ve=Xa(r.VERTEX_SHADER,Io));let f=r.createProgram(),p=Xa(r.FRAGMENT_SHADER,s);return r.attachShader(f,ve),r.attachShader(f,p),r.linkProgram(f),{program:f,locations:null,fragment:p}},Ir=(s,f=!1)=>{if(s.locations)return!0;if(x)return E.linked(s,f);let{program:p,fragment:b}=s;if(!f&&ne&&!r.getProgramParameter(p,ne.COMPLETION_STATUS_KHR))return!1;if(!r.getProgramParameter(p,r.LINK_STATUS)){if(r.isContextLost())return!1;throw new Error(r.getShaderInfoLog(b)||r.getProgramInfoLog(p)||"Glyph field program failed to link.")}let v={};for(let w=r.getProgramParameter(p,r.ACTIVE_UNIFORMS)-1;w>=0;w--){let H=r.getActiveUniform(p,w).name.replace(/\\[0\\]$/,"");v[H]=r.getUniformLocation(p,H)}return s.locations=v,!0},wn=(s=!1)=>{if(!_||!ee)return!1;try{if(!Ir(_,s))return!1}catch(f){if(!A.length)throw f;let p=A.map(b=>b.name).join(", ");return On([]),Ur(),zt(new Error(\`Field effects (\${p}) did not compile, so the field draws without them. \${f instanceof Error?f.message:String(f)}\`)),!1}return Ir(ee,s)},Qe=s=>{let f=r.createTexture();return r.bindTexture(r.TEXTURE_2D,f),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,s),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,s===r.LINEAR_MIPMAP_LINEAR?r.LINEAR:s),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),f},Fn=()=>{V&&(r.deleteTexture(V.ink),r.deleteTexture(V.under),r.deleteFramebuffer(V.buffer),V.glow&&r.deleteTexture(V.glow),V=null)},Va=()=>ki(o.cellFit,o.cellSize,o.cellAspect,Le,j,ae,be),Vi=()=>{let[s,f]=Va(),p=Math.ceil(j/s-1e-4),b=Math.ceil(ae/f-1e-4),v=o.post.bloom>0;if(V&&V.columns===p&&V.rows===b&&!!V.glow===v)return V;Fn();let w=()=>{let pt=Qe(r.NEAREST);return r.texStorage2D(r.TEXTURE_2D,1,J?r.RGBA8:r.RGBA16F,p,b),pt},H=w(),q=w(),ie=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,ie),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,H,0),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT1,r.TEXTURE_2D,q,0);let Ye=null;return v&&(Ye=Qe(r.LINEAR_MIPMAP_LINEAR),r.texStorage2D(r.TEXTURE_2D,Math.floor(Math.log2(Math.max(p,b)))+1,r.RGBA8,p,b),r.bindFramebuffer(r.FRAMEBUFFER,ie),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT2,r.TEXTURE_2D,Ye,0)),r.drawBuffers(Ye?[r.COLOR_ATTACHMENT0,r.COLOR_ATTACHMENT1,r.COLOR_ATTACHMENT2]:[r.COLOR_ATTACHMENT0,r.COLOR_ATTACHMENT1]),V={ink:H,under:q,glow:Ye,buffer:ie,columns:p,rows:b}},Sn=()=>!!o.fluid&&rr(o)==="fluid",kn=()=>{z?.release(),te=!1,C.forEach(s=>r.deleteTexture(s)),B.forEach(s=>r.deleteFramebuffer(s)),C=[],B=[]};function ja(){K&&!x&&r.deleteProgram(K.program),K=cr(Go(J)),x?z?.release():z?.dispose(),z=J?null:Uo(r,cr,s=>Ir(s))}let $a=()=>{kn();let s=o.fluid;if(!s||!Sn()||!j||!ae)return;K||ja();let f=s.resolution,p=j/ae;if(Fe=p>=1?f:Math.max(8,Math.round(f*p)),Je=p>=1?Math.max(8,Math.round(f/p)):f,te=!!z&&z.resize(Fe,Je),te){at=0;return}let b=()=>{kn();for(let v=0;v<2;v++){let w=Qe(r.LINEAR);r.texImage2D(r.TEXTURE_2D,0,J?r.RGBA8:r.RGBA16F,Fe,Je,0,r.RGBA,J?r.UNSIGNED_BYTE:r.HALF_FLOAT,null);let H=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,H),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,w,0),C.push(w),B.push(H)}return r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE};if(!b()){if(J)throw new Error("The glyph field could not allocate its fluid buffers.");J=!0,Ur(),ja(),b()}for(let v of B)r.bindFramebuffer(r.FRAMEBUFFER,v),r.viewport(0,0,Fe,Je),r.clearColor(J?.5:0,J?.5:0,0,1),r.clear(r.COLOR_BUFFER_BIT);r.bindFramebuffer(r.FRAMEBUFFER,null),at=0},Dr=-1,ur=!1,Gr=-1,An=s=>s.post.bloom>0||s.post.scanlines>0||s.post.grain>0||s.post.chroma>0||s.post.curvature>0||s.post.vignette>0||s.post.glitch>0||s.post.dust>0||s.post.tintAmount>0&&!!s.post.tint;function Ur(){_&&!x&&r.deleteProgram(_.program),ee&&!x&&r.deleteProgram(ee.program),Fn(),_=cr(Yr(J,A)),Dr=Ot.indexOf(o.mark),ur=An(o),Gr=kr.indexOf(o.surface),ee=cr(vr(Dr,ur,Gr)),(x?!E.canCompileInParallel:!ne)&&wn(!0)}let Ka=()=>_a(o,be),Rn=()=>{oe=!0,he()},Ln=()=>Ii(o,be),Cn=()=>{if(_e=Lt(o.charset).length,be=pn(o.cellSize,o.cellAspect,Le,_e),we=Le,x){let p=Ln();if(Z?.key!==p){let b=Z;Z=E.atlas(p,Pn,Rn),E.releaseAtlas(b,Rn),R=Z.texture}oe=!0;return}let{image:f}=Pn();r.bindTexture(r.TEXTURE_2D,R),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,r.RGBA,r.UNSIGNED_BYTE,f),typeof f.getContext=="function"&&(f.width=f.height=1),oe=!0};function Pn(){return gt.atlas(o,be,x)}let Ya=typeof document>"u"?void 0:document.fonts,_n=()=>{if(!Ya?.load)return;let s=Ka();Ya.load(s,Lt(o.charset).join("")).then(()=>{if(!($e||Re||Ka()!==s)){if(Nr++,!x){Cn(),he();return}Z&&!Z.final&&Z.key===Ln()&&E.paintAtlas(Z,Pn)}},()=>{})},Qa=s=>s.trim().replace(/^["']|["']$/g,"").toLowerCase(),ji=s=>{let f=s.fontfaces??[],p=o.font.split(",").map(Qa);f.some(b=>p.includes(Qa(b.family)))&&_n()},In=()=>{if(lt=[0,1],Hr=!1,!(!G||o.levels==="none"))try{let s=document.createElement("canvas");s.width=s.height=64;let f=s.getContext("2d",{willReadFrequently:!0});G===je&&(f.imageSmoothingQuality="medium"),f.drawImage(G,0,0,64,64),lt=La(f.getImageData(0,0,64,64).data)}catch{lt=[0,1]}},Xt=null,Br=null,Vt=!1,wt=-1/0,Or=new Uint8Array(0),jt=null,Dn=()=>{if(Vt=!1,hr=!1,!G||o.scope==="all")return;let s=et||1,f=me||1,p=Math.max(8,Math.round(s>=f?96:96*s/f)),b=Math.max(8,Math.round(f>=s?96:96*f/s));try{if(jt??(jt=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!jt)return;let v=jt.canvas;v.width!==p||v.height!==b?(v.width=p,v.height=b):jt.clearRect(0,0,p,b),jt.drawImage(G,0,0,p,b),Za(jt.getImageData(0,0,p,b).data,p,b)}catch{return}},Za=(s,f,p)=>{if(Vt=!1,hr=!1,!(!G||o.scope==="all")&&(Br=ln(s,f,p,null,Br),Br.key!=="none")){Or.length!==f*p*4&&(Or=new Uint8Array(f*p*4));for(let b=0;b<f*p;b++)Or[b*4+3]=Math.round(Br.subject[b]*255);Xt??(Xt=Qe(r.LINEAR)),r.bindTexture(r.TEXTURE_2D,Xt),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,f,p,0,r.RGBA,r.UNSIGNED_BYTE,Or),Vt=!0}},_t=null,Gn="",Nr=0,It=null,Ja="",eo=null,to=null,ro=-1,Ft=!1,$t=null,fr={levels:!1,scope:!1},Wr=0,Un=-1/0,mt,Hr=!1,hr=!1,$i=()=>{let s=$t?.poll();s&&(fr.levels&&o.levels!=="none"&&(lt=La(s.data)),fr.scope&&Za(s.data,s.width,s.height),(fr.levels||fr.scope)&&(oe=!0))},no=null,ao=0,oo=0,dr=()=>{if(!G)return;let s=performance.now(),f=G instanceof HTMLVideoElement||ge;f&&mt===void 0&&(mt=Wo(r));let p=f&&!!mt;f&&!p&&$i(),Wr++;let b=Wr-Un>=8,v=!f||st===-1/0?"now":s-st>1500&&b&&o.levels!=="none"?"later":null,w=!f||wt===-1/0?"now":s-wt>160&&b&&o.scope!=="all"&&o.hover!=="none"?"later":null;!p&&v==="now"&&(In(),st=s),!p&&w==="now"&&(Dn(),wt=s),r.bindTexture(r.TEXTURE_2D,I),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);try{let H=G,q=H.videoWidth||H.naturalWidth||H.width,ie=H.videoHeight||H.naturalHeight||H.height;if(no===I&&ao===q&&oo===ie&&q&&ie?r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,G):(r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,r.RGBA,r.UNSIGNED_BYTE,G),no=I,ao=q,oo=ie),f?Ft=!0:(r.generateMipmap(r.TEXTURE_2D),Ft=!1),ot=q*ie*4*4/3,p){let Kt=!!v&&o.levels!=="none",pr=!!w&&o.scope!=="all"&&o.hover!=="none";(Kt||pr)&&(Ft&&(r.generateMipmap(r.TEXTURE_2D),Ft=!1),Kt&&(mt.measureLevels(I,q,ie),Hr=!0),pr&&(mt.measureScope(I,q,ie),hr=!0,Vt=!0),Un=Wr,oe=!0),v&&(st=s),w&&(wt=s);return}let Ye=v==="later",pt=w==="later";(Ye||pt)&&!$t?.pending&&($t??($t=Bo(r)),Ft&&(r.generateMipmap(r.TEXTURE_2D),Ft=!1),$t.request(I,q,ie,128)?(fr={levels:Ye,scope:pt},Un=Wr,Ye&&(st=s),pt&&(wt=s)):(Ye&&(In(),st=s),pt&&(Dn(),wt=s)))}catch(H){zt(H)}},io=()=>{$t=null,_t=null,Gn="",It=null,J=!r.getExtension("EXT_color_buffer_float")&&!r.getExtension("EXT_color_buffer_half_float"),Ur(),se=x?E.vertexArray():r.createVertexArray(),x||(R=Qe(r.NEAREST)),I=Qe(r.LINEAR_MIPMAP_LINEAR),r.bindTexture(r.TEXTURE_2D,I),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),r.generateMipmap(r.TEXTURE_2D),j=ae=0,we=0,Dt(),_n(),G&&dr()};function Dt(){let s=e.clientWidth||e.clientHeight?{width:e.clientWidth,height:e.clientHeight}:e.getBoundingClientRect();Cr=!s.width||!s.height;let f=cs(o,s.width,s.height,re().scale),p=Math.max(1,Math.round(s.width*f)),b=Math.max(1,Math.round(s.height*f));if(p===j&&b===ae&&f===Le)return!1;let v=!j||Math.abs(p/b-j/ae)>.01;return Le=f,j=p,ae=b,e.width=j,e.height=ae,we!==Le&&Cn(),(v||Sn()&&!C.length&&!te)&&$a(),oe=!0,!0}let Ki=()=>h||X>=2&&!(G instanceof HTMLVideoElement)?!1:G instanceof HTMLVideoElement&&!G.paused&&!G.ended?!0:Tt()?!1:!G&&o.scene!=="none"||o.drift>0||o.surface==="grain"||o.post.grain>0||o.post.glitch>0||o.post.dust>0||A.some(f=>f.animate),Yi=(s,f)=>{let p=o.fluid;if(!p||!B.length&&!te||(te?!z?.ready():!K||!Ir(K)))return;let b=j/ae,v=pe;if(pe=null,te&&z){let ie=5200*p.force*(Tt()?.35:1);v&&(Mn=f+Math.min(9,6/Math.max(.3,p.dissipation))*1e3),z.step(v?{from:v.from,to:v.to,force:[(v.to[0]-v.from[0])*ie,(v.to[1]-v.from[1])*ie]}:null,{dt:Math.min(s,1/60),radius:p.radius*1.1,curl:p.curl,dissipation:p.dissipation,aspect:b});return}let w=0,H=0;if(v){let ie=(Tt()?1:3)*p.force;w=(v.to[0]-v.from[0])*b*ie*4,H=(v.to[1]-v.from[1])*ie*4,Mn=f+7/Math.min(p.dissipation,p.dissipation*1.1)*1e3}let q=K.locations;r.bindFramebuffer(r.FRAMEBUFFER,B[1-at]),r.viewport(0,0,Fe,Je),r.useProgram(K.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,C[at]),Te(r,q.uPrevious,0),Ge(r,q.uSize,Fe,Je),N(r,q.uAspect,b),N(r,q.uDt,s),N(r,q.uDecay,p.dissipation),N(r,q.uEnergyDecay,p.dissipation*1.1),N(r,q.uRadius,p.radius),N(r,q.uSplat,v?1:0),Ge(r,q.uFrom,v?.from[0]??0,v?.from[1]??0),Ge(r,q.uTo,v?.to[0]??0,v?.to[1]??0),Ge(r,q.uForce,w,H),r.drawArrays(r.TRIANGLES,0,3),at=1-at},lo=null,qr=new Float32Array(18),mr=[0,0,0],so=[1,1,1],co=[0,0,0,0],De=Ra(1,1,1,1,"cover"),uo=null,fo=0,ho=0,mo=0,po=0,Qi=()=>{lo!==o&&(lo=o,mr=tr(o.ink),so=tr(o.highlight==="auto"?"#ffffff":o.highlight),co=o.background==="transparent"?[0,0,0,0]:[...tr(o.background),1],qr.fill(0),o.ramp.forEach((s,f)=>qr.set(tr(s),f*3))),(uo!==o||fo!==j||ho!==ae||mo!==et||po!==me)&&(uo=o,fo=j,ho=ae,mo=et,po=me,De=Ra(j,ae,et||1,me||1,o.fit,o.focus))},vo=()=>{Qi(),x?E.begin(j,ae):Q.begin();let s=o.fluid,f=G&&Se?be.height/ae*Se*De.scale[1]:1,p=o.sample==="point"?0:Math.max(0,Math.log2(Math.max(1,f))-.5);Ft&&G&&(p>0||o.backdrop>0)&&(r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,I),r.generateMipmap(r.TEXTURE_2D),Ft=!1);let b=Vi(),v=_.locations,w=ee.locations,H=rr(o),q=!Tt();r.bindFramebuffer(r.FRAMEBUFFER,b.buffer),r.viewport(0,0,b.columns,b.rows),r.useProgram(_.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,I),Te(r,v.uSource,0),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,(te?z?.velocity:C[at])??I),Te(r,v.uFluid,2),r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,Et??I),Te(r,v.uTrailMap,3),r.activeTexture(r.TEXTURE6),r.bindTexture(r.TEXTURE_2D,(hr?mt?.scope:Xt)??I),Te(r,v.uScope,6);let ie=Hr&&G&&o.levels==="auto"?mt?.levels??null:null;r.activeTexture(r.TEXTURE11),r.bindTexture(r.TEXTURE_2D,ie??I),Te(r,v.uLevelMap,11),N(r,v.uLevelsFromMap,ie?1:0),r.activeTexture(r.TEXTURE7),r.bindTexture(r.TEXTURE_2D,Ht??I),Te(r,v.uTapMap,7),N(r,v.uTapOn,Mt&&G&&ye?1:0),N(r,v.uScopeMode,Vt&&o.scope!=="all"?o.scope==="subject"?1:2:0),N(r,v.uFluidMode,te?1:0),Te(r,v.uHoverMode,H==="fluid"?1:H==="lantern"?2:H==="trail"&&Pr?3:H==="loupe"?4:H==="reveal"?5:0),N(r,v.uTrailAmount,o.trail.strength),os(r,v.uLight,ke.at?.[0]??-1,ke.at?.[1]??-1,bn(H)?ke.strength:0),Ar(r,v.uTrail,lr),N(r,v.uLightRadius,o.lantern.radius),N(r,v.uLightGain,o.lantern.strength),N(r,v.uClock,performance.now()/1e3),N(r,v.uFlicker,q?1:0),Ge(r,v.uFluidTexel,1/Math.max(1,Fe),1/Math.max(1,Je)),Ge(r,v.uResolution,j,ae);let[Ye,pt]=Va();Ge(r,v.uCell,Ye,pt),N(r,v.uCount,_e),N(r,v.uBlend,o.blend==="on"||_e<=9&&(o.blend==="coarse"||o.blend==="auto"&&ye)?1:0),Xe(r,v.uSourceMap,De.scale[0],De.scale[1],De.offset[0],De.offset[1]),Te(r,v.uScene,G?0:la(o.scene)),Te(r,v.uMark,Ot.indexOf(o.mark)),N(r,v.uOrder,o.glyphOrder==="text"?1:o.glyphOrder==="scatter"&&o.mark==="glyph"?2:0);let Kt=o.sample==="shape"&&!!G&&o.mark==="glyph"&&o.glyphOrder!=="text"&&o.glyphOrder!=="scatter"&&be.height>=8;if(Kt){(eo!==o||to!==be||ro!==Nr)&&(eo=o,to=be,ro=Nr,Ja=\`\${Ln()}|\${Nr}\`);let Ae=Ja;if(Gn!==Ae||!_t){Gn=Ae;let Gt=gt.shapes(o);r.activeTexture(r.TEXTURE9),_t??(_t=Qe(r.NEAREST)),r.bindTexture(r.TEXTURE_2D,_t),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texImage2D(r.TEXTURE_2D,0,r.R8,16,Math.max(1,Gt.length/16),0,r.RED,r.UNSIGNED_BYTE,Gt),r.pixelStorei(r.UNPACK_ALIGNMENT,4)}}r.activeTexture(r.TEXTURE9),r.bindTexture(r.TEXTURE_2D,Kt&&_t||I),Te(r,v.uShapes,9),N(r,v.uShapeOn,Kt?1:0),N(r,v.uShapeLod,Math.max(0,Math.log2(Math.max(1,f/5))-.5)),N(r,v.uShapeTone,Zl),N(r,v.uShapeWindow,Jl),N(r,v.uShapeGate,es);let pr=o.glyphOrder==="text"&&o.textRepeat==="row"?Ri(o.charset):[];ct.fill(0),ct.set(pr),is(r,v.uWords,ct),N(r,v.uWordCount,pr.length/2),N(r,v.uScale,o.scale);let de=o.clear;Xe(r,v.uClear,de?de.x:0,de?de.y:0,de?de.width:0,de?de.height:0),N(r,v.uClearFeather,de?de.feather:.1),N(r,v.uClearShape,de&&de.shape==="rect"?1:0),N(r,v.uClearPointer,de?de.pointer??0:0),r.activeTexture(r.TEXTURE8),r.bindTexture(r.TEXTURE_2D,Pe??I),Te(r,v.uClearMap,8);let Fo=Ie&&!!c&&!!Pe;N(r,v.uClearMapOn,Fo?Math.min(1,Math.max(0,c.strength??.85)):0),N(r,v.uClearBend,Fo?Math.min(1,Math.max(0,c.bend??.5))*.035:0),Ge(r,v.uClearTexel,1/Math.max(1,Ne),1/Math.max(1,Ke)),N(r,v.uStoreTone,o.surface!=="plain"?1:0);let il=performance.now();ue.fill(0);for(let Ae=0;Ae<le.length;Ae++){let Gt=le[Ae],Vr=Ae*4;ue[Vr]=Gt.x,ue[Vr+1]=Gt.y,ue[Vr+2]=(il-Gt.born)/1e3,ue[Vr+3]=Gt.strength}vn(r,v.uPulse,ue),Ar(r,v.uInk,mr),Ar(r,v.uRamp,qr),N(r,v.uRampCount,o.color==="source"?0:o.ramp.length),Ar(r,v.uHighlight,so),N(r,v.uHighlightAuto,o.highlight==="auto"?1:0),vn(r,v.uBackground,co),N(r,v.uBrightness,o.brightness),N(r,v.uContrast,o.contrast),N(r,v.uGamma,o.gamma),N(r,v.uInvert,o.invert?1:0),N(r,v.uVignette,o.vignette),N(r,v.uSourceColor,o.color==="source"?1:0),N(r,v.uRefraction,s?s.refraction*(q?1:.25):0),N(r,v.uGlow,s?s.glow:0),N(r,v.uTime,ut),N(r,v.uDrift,q?o.drift:0),N(r,v.uFluidOn,s&&H==="fluid"&&(C.length||te)?1:0),N(r,v.uLod,p),N(r,v.uSaturation,o.saturation),N(r,v.uShade,o.shade),N(r,v.uBackdrop,G?o.backdrop:0),Ge(r,v.uLevels,G&&o.levels==="auto"?lt[0]:0,G&&o.levels==="auto"?lt[1]:1),A.length&&Ji(_.locations),r.bindVertexArray(se),r.drawArrays(r.TRIANGLES,0,3),b.glow&&(r.activeTexture(r.TEXTURE10),r.bindTexture(r.TEXTURE_2D,b.glow),r.generateMipmap(r.TEXTURE_2D)),r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,j,ae),r.useProgram(ee.program),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,R),Te(r,w.uAtlas,1),r.activeTexture(r.TEXTURE4),r.bindTexture(r.TEXTURE_2D,b.ink),Te(r,w.uCells,4),r.activeTexture(r.TEXTURE5),r.bindTexture(r.TEXTURE_2D,b.under),Te(r,w.uUnder,5),Ge(r,w.uResolution,j,ae),Ge(r,w.uCell,be.width,be.height),Ge(r,w.uPitch,Ye,pt),N(r,w.uColumns,be.columns),N(r,w.uDotScale,o.dotScale),Ge(r,w.uDir,Math.cos(o.markAngle*Math.PI/180),Math.sin(o.markAngle*Math.PI/180)),Te(r,w.uMark,Ot.indexOf(o.mark)),Te(r,w.uSurface,kr.indexOf(o.surface)),Ge(r,w.uSurfaceInfo,ut,Le),Xe(r,w.uLine,o.linePitch,o.lineWeight,o.sparkle,0),Xe(r,w.uInlay,o.accents,o.shuffle,Math.floor(ut*7),mn(o.charset).length),N(r,w.uSourceColor,o.color==="source"?1:0),Ar(r,w.uRamp,qr),N(r,w.uRampCount,o.color==="source"?0:o.ramp.length),Xe(r,w.uFade,mr[0],mr[1],mr[2],o.mark==="inlay"||o.glyphOrder!=="tone"&&o.mark==="glyph"?1:0);let He=o.post;if(r.activeTexture(r.TEXTURE10),r.bindTexture(r.TEXTURE_2D,b.glow??I),Te(r,w.uGlow,10),o.mark==="blue-noise"&&!It){let Ae=gt.blueNoise();Ae&&(It=Qe(r.NEAREST),r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,It),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texImage2D(r.TEXTURE_2D,0,r.R8,Ae.size,Ae.size,0,r.RED,r.UNSIGNED_BYTE,Ae.data),r.pixelStorei(r.UNPACK_ALIGNMENT,4))}r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,It??I),Te(r,w.uBlueNoise,3),Xe(r,w.uPost,b.glow?He.bloom:0,He.bloomRadius,He.scanlines,He.grain),Xe(r,w.uPost2,He.chroma,He.curvature,ut,2);let Xr=He.tint?tr(He.tint):null;if(Xe(r,w.uPost3,He.vignette,He.glitch,He.dust,Xr?He.tintAmount:0),Xe(r,w.uTint,Xr?.[0]??0,Xr?.[1]??0,Xr?.[2]??0,["color","multiply","screen","overlay"].indexOf(He.tintBlend)),o.surface!=="plain"){let Ae=w;r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,I),Te(r,Ae.uSurfSource,0),Xe(r,Ae.uSurfSourceMap,De.scale[0],De.scale[1],De.offset[0],De.offset[1]),Te(r,Ae.uSurfScene,G?0:la(o.scene)),N(r,Ae.uSurfScale,o.scale),Xe(r,Ae.uSurfClear,de?de.x:0,de?de.y:0,de?de.width:0,de?de.height:0),Xe(r,Ae.uSurfClearInfo,de?de.feather:.1,de&&de.shape==="rect"?1:0,de?de.pointer??0:0,0),vn(r,Ae.uSurfPulse,ue)}r.drawArrays(r.TRIANGLES,0,3),x&&E.present(F,j,ae)},Bn=typeof document<"u"&&document.hidden,go=()=>!$e&&!Re&&!Pt&&!Cr&&(P&&!Fr(e)||dt)&&!Bn;function On(s){ce.forEach(p=>p()),A=s.slice(0,4);let f=()=>{oe=!0,he()};ce=A.map(p=>p.subscribe(f)),A.length||($.target=null,$.presence=0)}function Zi(s){let f=$.target&&!h?1:0,p=!1;if($.target){$.presence===0&&($.at=[...$.target]);let b=1-Math.exp(-s/.035),v=$.target[0]-$.at[0],w=$.target[1]-$.at[1];Math.abs(v)+Math.abs(w)>1e-4&&($.at=[$.at[0]+v*b,$.at[1]+w*b],p=!0)}if($.presence!==f){let b=s/.15;$.presence=f>$.presence?Math.min(f,$.presence+b):Math.max(f,$.presence-b),p=!0}return p}function Ji(s){vn(r,s.uFx,Po(A,$.data)),Xe(r,s.uFxPointer,$.at[0],$.at[1],$.presence,Tt()?0:1),N(r,s.uFxTime,ut)}On(A);let xo=()=>{oe=!0,he()},zr=s=>{if(rt=!1,!go()){P&&!dt&&!$e&&Fr(e)&&Ma(e,xo);return}let f=performance.now(),p=(s-or)/1e3,b=Math.min(1/30,Math.max(1/480,p));or=s,U=U*.9+Math.min(p,.25)*.1,W=U>1/24?W+1:0;try{re().overloaded&&X<2&&W>10&&(X=2),W>45&&X<2&&re().atMinimum&&(W=0,X++,X===1&&Le>1?(o={...o,maxPixelRatio:1},Dt()):X=2);let v=wn(),w=Ki();w&&(ut+=b*o.speed),ge&&G&&!(G instanceof HTMLVideoElement)&&!h&&(dr(),oe=!0),G instanceof HTMLVideoElement&&G.readyState>=2&&it&&("requestVideoFrameCallback"in G?it=!1:it=!0,dr(),bt++,oe=!0);let H=rr(o),q=H==="fluid"&&(pe!==null||s<Mn);if(q?Yi(b,s):pe=null,bn(H)&&(q=zi(b,s)||q),H==="trail"){let ie=!!We?.active;q=Hi(b)||q,ie&&!We?.active&&(oe=!0)}if((xe?.live||Mt)&&(q=qi(b)||q,Mt||(oe=!0)),A.length&&Zi(b)&&(q=!0),le.length){for(let ie=le.length-1;ie>=0;ie--)s-le[ie].born>=2400&&le.splice(ie,1);q=!0,le.length||(oe=!0)}c&&Wi(),v&&(q||oe||w&&s-Lr>=Wt*ai())&&(vo(),Lr=s,oe=!1,dt&&(!tt||G)&&(dt=!1,Tn())),(w||q||pe||!v||ge&&G&&!h)&&(rt=!0,ga(zr)),Q&&!Re&&Q.end(s,performance.now()-f)}catch(v){Pt=!0,zt(v)}};function he(){rt||!go()||(or=performance.now(),rt=!0,ga(zr))}let Nn=(s,f)=>{let p=e.getBoundingClientRect();if(!p.width||!p.height)return null;let b=(s-p.left)/p.width,v=(f-p.top)/p.height;return b<-.05||b>1.05||v<-.05||v>1.05?null:[b,1-v]},Wn=s=>{A.length&&!h&&($.target=s?[s[0],1-s[1]]:null,he());let f=rr(o);if(f==="none"||h){fe=null,ke.target=null;return}if(bn(f)){ke.target=s?[s[0],1-s[1]]:null,fe=null,he();return}if(f==="trail"){let p=Oa();if(!p)return;s?p.move(s[0],1-s[1],o.trail.radius,performance.now()):p.leave(),fe=null,he();return}if(!s){fe=null;return}fe&&(pe=pe?{from:pe.from,to:s}:{from:fe,to:s}),fe=s,he()},el=s=>{s.type==="pointerdown"&&rl(s);let f=Nn(s.clientX,s.clientY);bo===window&&(yo.inside=!!f),Wn(f)},tl=()=>{fe=null,We?.leave(),$.target&&($.target=null,he()),ke.target&&(ke.target=null,he())},bo=t.interactionTarget??window,yo={target:bo,move:el,leave:tl,near:()=>P},St=[li(yo)];function rl(s){if(o.tap==="none"||!G||!ye||h||$e||Tt()||s.button!==0||typeof Element<"u"&&s.target instanceof Element&&s.target.closest("button, a, input, select, summary, textarea, label"))return;let f=Nn(s.clientX,s.clientY);!f||f[0]<0||f[0]>1||f[1]<0||f[1]>1||(o.tap==="surface"?Ha(f[0],1-f[1],1):(le=[...le,{x:f[0],y:1-f[1],born:performance.now(),strength:1}].slice(-4),he()))}let Hn=()=>{let s=Dt();Ce(),c&&(ht=!0,oe=!0),(s||oe)&&he()},qn=l?nn(l.element,Hn):()=>{};St.push(nn(e,Hn),()=>qn()),St.push(vi(e,"25% 0px",s=>{P=s.isIntersecting,P&&(oe=!0,he())})),St.push(si(()=>{Bn=document.hidden,Bn||(oe=!0,he())})),St.push(ci(()=>{za=!!qa?.matches,oe=!0,he()})),St.push(ui(ji)),St.push(fi(()=>{P&&(oe=!0,he())})),ir(),St.push(()=>{l=null,c=null,ir()});let zn=s=>{s?.preventDefault(),Re=!0,x||y(),rt&&xa(zr),rt=!1},Xn=()=>{Re=!1,x?r=E.gl:y(),Q?.reset(),Be.length=0,ve=null,Z=null,_=ee=K=null,V=null,C=[],B=[],z=null,te=!1,Et=null,We=null,Pr=!1,Xt=null,Vt=!1,Ht=null,xe=null,Mt=!1,No(r),mt=void 0,Hr=hr=!1,Pe=null,Ie=!1,Ne=Ke=0,ht=!0;try{io(),oe=!0,he()}catch(s){zt(s)}},Eo={lost:()=>zn(),restored:Xn,rescale:()=>{Dt()&&he()},size:()=>[j,ae],bytes:()=>{let s=J?4:8;return j*ae*4+ot+(V?V.columns*V.rows*(s*2+(V.glow?16/3:0)):0)+Fe*Je*s*(te?6:C.length)+(We?We.width*We.height*4:0)}};x?E.join(Eo):(e.addEventListener("webglcontextlost",zn),e.addEventListener("webglcontextrestored",Xn));let Vn=()=>{Ve&&(Ve.pause(),Ve.removeAttribute("src"),Ve.load(),Ve=null),yt&&G instanceof HTMLVideoElement&&"cancelVideoFrameCallback"in G&&G.cancelVideoFrameCallback(yt),yt=0},jn=()=>{je?.close(),je=null},nl=s=>{let f=s;if(!f.requestVideoFrameCallback)return;let p=()=>{$e||G!==s||(it=!0,he(),yt=f.requestVideoFrameCallback(p))};yt=f.requestVideoFrameCallback(p)},$n=async(s,f=!1)=>{let p=await createImageBitmap(s,{premultiplyAlpha:"none"}),b=[p.width,p.height];if(f)return{element:p,owned:!0,natural:b};let v=Si(p.width,p.height,j,ae,be.height,o.fit);if(v===1)return{element:p,owned:!0,natural:b};try{return{element:await createImageBitmap(p,{resizeWidth:Math.max(1,Math.round(p.width*v)),resizeHeight:Math.max(1,Math.round(p.height*v)),resizeQuality:"medium",premultiplyAlpha:"none"}),owned:!0,natural:b}}finally{p.close()}},Kn=s=>new Promise((f,p)=>{let b=new Image;b.crossOrigin="anonymous",b.decoding="async",b.onload=()=>f({element:b,owned:!1}),b.onerror=()=>p(new Error("The glyph field could not load this image.")),b.src=s}),al=async s=>{if(typeof s!="string"){if(s instanceof HTMLImageElement){s.complete||await s.decode();let b=s.currentSrc||s.src,v=(()=>{try{return typeof location<"u"&&new URL(b,location.href).origin===location.origin}catch{return!1}})();if(b&&v&&!Pi&&typeof fetch=="function"&&typeof createImageBitmap=="function"&&!/\\.svgz?(\\?|#|$)/i.test(b)){let w=null;try{let H=await fetch(b);H.ok&&(w=await H.blob())}catch{Pi=!0}if(w?.size&&!/svg/i.test(w.type))try{return await $n(w,!0)}catch{}}if(await s.decode().catch(()=>{}),typeof createImageBitmap=="function"&&s.naturalWidth)try{return await $n(s,!0)}catch{}return{element:s,owned:!1}}return s instanceof HTMLVideoElement&&s.readyState<2?new Promise((b,v)=>{s.addEventListener("loadeddata",()=>b({element:s,owned:!1}),{once:!0}),s.addEventListener("error",()=>v(new Error("The glyph field could not load this video.")),{once:!0})}):{element:s,owned:!1}}if(ts.test(s))return new Promise((b,v)=>{let w=document.createElement("video");w.crossOrigin="anonymous",w.muted=!0,w.loop=!0,w.playsInline=!0,w.preload="auto",w.addEventListener("loadeddata",()=>{w.play().catch(()=>{}),b({element:w,owned:!0})},{once:!0}),w.addEventListener("error",()=>v(new Error("The glyph field could not load this video.")),{once:!0}),w.src=s});if(typeof createImageBitmap!="function"||typeof fetch!="function")return Kn(s);let f;try{f=await(await fetch(s).then(b=>{if(!b.ok)throw new Error("The glyph field could not load this image.");return b})).blob()}catch(b){if(b instanceof Error&&b.message.startsWith("The glyph field"))throw b;return Kn(s)}if(!/svg/i.test(f.type))try{return await $n(f)}catch{}let p=URL.createObjectURL(f);try{return await Kn(p)}finally{URL.revokeObjectURL(p)}},Mo=(s,f,p)=>{let{element:b,owned:v}=s;if($e||p!==tt){v&&b instanceof HTMLVideoElement?(b.pause(),b.removeAttribute("src"),b.load()):v&&b.close();return}b!==G&&(Vn(),jn()),Ve=v&&b instanceof HTMLVideoElement?b:null,v&&!(b instanceof HTMLVideoElement)&&(je=b);let w=b!==G;G=b,ye=typeof f=="string"||f instanceof HTMLImageElement||f instanceof HTMLVideoElement,Se=b instanceof HTMLVideoElement?b.videoHeight:b instanceof HTMLImageElement?b.naturalHeight:b.height,et=s.natural?.[0]??(b instanceof HTMLVideoElement?b.videoWidth:b instanceof HTMLImageElement?b.naturalWidth:b.width),me=s.natural?.[1]??Se,it=!0,w&&(st=wt=-1/0),b instanceof HTMLVideoElement&&w&&nl(b),Re||dr(),oe=!0,he()},To=(s,f)=>{dt&&s===tt&&(dt=!1,Tn()),zt(f)},ol=s=>typeof s!="string"&&!(typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement)&&!(s instanceof HTMLVideoElement&&s.readyState<2),Yn=s=>{let f=++tt;if(!s)return Vn(),jn(),G=null,et=me=Se=ot=0,ye=!1,oe=!0,he(),Promise.resolve();if(ol(s)){try{Mo({element:s,owned:!1},s,f)}catch(p){To(f,p)}return Promise.resolve()}return al(s).then(p=>Mo(p,s,f),p=>To(f,p))};io(),Ce();let wo=t.source??null;return wo?(tt=1,Yn(wo)):he(),{canvas:e,ready:Xi,get settings(){return o},update(s){let f=o,{element:p,rest:b}=a(s);if("clear"in s&&l?.element!==p?.element?(qn(),l=p,qn=p?nn(p.element,Hn):()=>{},ir()):"clear"in s&&(l=p,ir()),"clear"in s){let H=i(s.clear)?s.clear:null;H!==c&&(c=H,ht=!0,oe=!0,ir(),he())}o=Aa(p?{...b,clear:o.clear}:b,o),Ce(),s.label&&e.setAttribute("aria-label",s.label),o.maxPixelRatio!==f.maxPixelRatio&&Dt(),(o.charset!==f.charset||o.cellSize!==f.cellSize||o.cellAspect!==f.cellAspect||o.font!==f.font||o.fontWeight!==f.fontWeight||o.glyphScale!==f.glyphScale)&&(Cn(),_n()),o.levels!==f.levels&&In(),o.scope!==f.scope&&!Re&&(Dn(),wt=performance.now()),((!!f.fluid&&rr(f)==="fluid")!==Sn()||o.fluid&&f.fluid&&o.fluid.resolution!==f.fluid.resolution)&&$a(),"source"in s&&Yn(s.source??null),"live"in s&&(ge=!!s.live),"effects"in s&&!fs(s.effects??[],A)?(On(s.effects??[]),Re||Ur()):(o.mark!==f.mark||o.surface!==f.surface||An(o)!==ur)&&!Re&&(ee&&!x&&r.deleteProgram(ee.program),Dr=Ot.indexOf(o.mark),ur=An(o),Gr=kr.indexOf(o.surface),ee=cr(vr(Dr,ur,Gr))),oe=!0,he()},setSource:Yn,pointer(s,f=0){if(s===null){Wn(null);return}let p=e.getBoundingClientRect();Wn(Nn(p.left+s,p.top+f))},redraw(){if(!($e||Re||Pt||!j)){if(!dt&&Fr(e)){oe=!0,Ma(e,xo);return}try{wn(!(dt&&(x?E.canCompileInParallel:ne)))&&(ge&&G&&!(G instanceof HTMLVideoElement)&&dr(),vo(),dt||(oe=!1))}catch(s){Pt=!0,zt(s)}}},pulse(s={}){if($e||Tt())return;let f=e.getBoundingClientRect();if(!f.width||!f.height)return;let p=s.x??f.width/2,b=s.y??f.height/2;if(s.element){let w=s.element.getBoundingClientRect();p=w.left+w.width/2-f.left,b=w.top+w.height/2-f.top}let v=Math.max(0,Math.min(2,s.strength??1));if(o.tap==="surface"&&G&&ye){Ha(p/f.width,b/f.height,v);return}le=[...le,{x:p/f.width,y:b/f.height,born:performance.now(),strength:v}].slice(-4),he()},play(){h=!1,G instanceof HTMLVideoElement&&G.play().catch(()=>{}),oe=!0,he()},pause(){h=!0,G instanceof HTMLVideoElement&&G.pause()},resize(){Dt()&&he()},destroy(){if(!$e){if($e=!0,x||Pa--,rt&&xa(zr),rt=!1,St.forEach(s=>s()),ce.forEach(s=>s()),x?E.leave(Eo):(e.removeEventListener("webglcontextlost",zn),e.removeEventListener("webglcontextrestored",Xn)),Vn(),jn(),G=null,!Re)if(kn(),Fn(),r.deleteTexture(I),Et&&r.deleteTexture(Et),Xt&&r.deleteTexture(Xt),$t?.dispose(),mt?.dispose(),_t&&r.deleteTexture(_t),It&&r.deleteTexture(It),Pe&&r.deleteTexture(Pe),x)E.releaseAtlas(Z,Rn),z?.release();else{r.deleteTexture(R);for(let s of[_,ee,K])s&&r.deleteProgram(s.program);z?.dispose(),Be.forEach(s=>r.deleteShader(s)),se&&r.deleteVertexArray(se),Y&&r.getExtension("WEBGL_lose_context")?.loseContext()}Z=null}}}}var xt=(e,t=[])=>self.postMessage(e,t),Ue=null,Nt=null,Bi=null,nr=!1,xn=new Map,Ni=new Map,ar=new Set,Ga=null,hs=e=>\`\${e.charset}\\0\${e.fontWeight} \${e.font}\\0\${e.glyphScale}\`,ds=gt.atlas,ms=gt.shapes;gt.atlas=(e,t,n)=>{let a=Di(e,t),i=xn.get(a);return i?{image:i,final:!0}:(ar.has(a)||(ar.add(a),xt({type:"atlas",key:a,settings:e,layout:t})),{...ds(e,t,n),final:!1})};gt.shapes=e=>{let t=hs(e),n=Ni.get(t);return n||(ar.has(\`shapes:\${t}\`)||(ar.add(\`shapes:\${t}\`),xt({type:"shapes",key:t,settings:e})),ms(e))};gt.blueNoise=()=>Ga||(ar.has("blue-noise")||(ar.add("blue-noise"),xt({type:"blue-noise"})),null);var Oi=()=>{let e=Ue?.settings.font.split(",")[0]?.trim().replace(/^["']|["']$/g,"");e&&Jn.announce(e)},ps=e=>{let t="displayWidth"in e?e.displayWidth:e.width,n="displayHeight"in e?e.displayHeight:e.height;Nt??(Nt=new OffscreenCanvas(t,n)),(Nt.width!==t||Nt.height!==n)&&(Nt.width=t,Nt.height=n),Bi??(Bi=Nt.getContext("2d")),Bi?.drawImage(e,0,0),e.close()};self.onmessage=({data:e})=>{try{switch(e.type){case"init":{self.devicePixelRatio=e.ratio,aa(...e.box),ta(e.hidden),ra(e.reducedMotion,e.darkScheme),oa(e.visible),nr=e.streaming;let t=Lo(e.canvas);Ue=Ui(t,{...e.options,context:"own",live:nr,source:e.url??null,onError:n=>xt({type:"error",message:n.message})}),Ue.ready.then(()=>xt({type:"ready"}),n=>xt({type:"error",message:String(n?.message??n)}));break}case"box":aa(...e.box);break;case"visible":oa(e.value);break;case"hidden":ta(e.value);break;case"media":ra(e.reducedMotion,e.darkScheme);break;case"ratio":self.devicePixelRatio=e.value,Ue?.resize();break;case"pointer":Ro(e.event,{clientX:e.clientX,clientY:e.clientY,pointerType:e.pointerType,buttons:e.buttons});break;case"frame":{if(ps(e.frame),Da||(Da=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>{Da=!1,xt({type:"took"})}))),!Ue)break;e.streaming!==nr&&(nr=e.streaming,Ue.update({live:nr})),(!nr||!Ia)&&(Ue.setSource(Nt),Ia=!0);break}case"url":Ia=!1,Ue?.setSource(e.url);break;case"update":Ue?.update(e.options);break;case"call":{Ue?.[e.method]?.apply(Ue,e.args);break}case"atlas":xn.set(e.key,e.image),Oi();break;case"shapes":Ni.set(e.key,e.data),Oi();break;case"blue-noise":Ga={size:e.size,data:e.data},Ue?.redraw();break;case"destroy":Ue?.destroy(),Ue=null;for(let t of xn.values())t.close();xn.clear(),self.close();break}}catch(t){xt({type:"error",message:String(t?.message??t)})}};var Ia=!1,Da=!1;xt({type:"loaded"});})();
`;export{e as default};
