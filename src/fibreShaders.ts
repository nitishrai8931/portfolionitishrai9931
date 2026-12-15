export const strands = `#version 300 es
precision highp float;
uniform vec2 size;
uniform float portrait;
uniform float t,clockTime,growth,dolly,brush,rotation,scale,depth,innerR,outerR,alpha;
uniform int mode;
uniform bool beads;
out vec4 light;
out vec2 uv;
const float PI=3.14159265;
float aspect,mobile,id,seed,a,b,c,d,pan,push,twist,tube,loop;
float hash(float x){return fract(sin(x*17.125+2.31)*4375.545);}
float ease(float x,float y){return smoothstep(x,y,t);}
mat2 turn(float r){return mat2(cos(r),sin(r),-sin(r),cos(r));}
const vec3 path[16]=vec3[16](
 vec3(-2.,-1.,-.4),vec3(-1.4,-.84,-.3),vec3(-.85,-.61,-.15),vec3(-.45,-.22,0),
 vec3(-.25,.48,.12),vec3(.05,.79,.27),vec3(.41,.73,.37),vec3(.53,.4,.54),
 vec3(.26,.08,.6),vec3(-.19,-.13,.69),vec3(-.39,-.47,.81),vec3(-.09,-.7,1.),
 vec3(.48,-.53,1.24),vec3(.96,-.04,1.56),vec3(1.35,.49,1.8),vec3(2.,.8,2.));
vec3 spline(float s){
 float u=clamp(s,0.,.99999)*13.;
 int k=int(u);
 float f=fract(u);
 vec3 A=path[k],B=path[k+1],C=path[k+2],D=path[k+3];
 return .5*(2.*B+f*(C-A+f*(2.*A-5.*B+4.*C-D+f*(3.*(B-C)+D-A))));
}
vec3 curve(float s){
 float freq=1.6+2.*a,phase=b*6.283185,speed=.36+.6*c;
 float wave=(.06+.14*d)*sin(s*freq+phase-clockTime*speed*1.4);
 float curl=sin(s*8.+phase+clockTime*.43)*s*s*s;
 if(mode==0){
   float band=mix(a, floor(a*7.)/6.+(b-.5)*.09,step(c,.55));
   float spread=(band-.5)*2.05*mix(1.,.85,mobile);
   float len=2.1*(.69+.38*d)*mix(1.,1.5,mobile);
   return vec3(1.-len*s+.07*curl,.55-.19*mobile+s*(spread+.27+wave*(1.+push))-.65*s*s+.16*curl*push,(c-.5)*s*2.5+wave*s);
 }
 vec3 node=vec3(.4+.48*pan,.02+.68*pan,0.);
 if(mode==1)return mix(vec3(1.15,node.y,0),node,s);
 if(mode==2){
   float side=mod(id,2.)*2.-1.;
   float trumpet=pow(s,1.6);
   float spread=side*(.06+.94*a)*(1.+.88*pan);
   return node+vec3(-1.3*s*(.77+.29*b)+.09*curl,trumpet*(spread+wave)-2.2*(1.-pan)*s*s*s*.41+.09*curl,(c-.5)*trumpet*1.7);
 }
 if(mode==5){
   float angle=s*2.*PI;
   vec3 p=vec3((id*2.-1.)*1.18,vec2(cos(angle),sin(angle))*(1.+.35*twist));
   p.xy=turn(rotation)*p.xy;
   p.x/=mix(1.,aspect,.75);
   return p*.77*mix(1.,.69,mobile);
 }
 if(mode==3){
   float ph=seed*2.*PI;
   float angle=mod(id,72.)*PI/36.+floor(id/72.)*.014;
   float r=mix(.04,.4,ease(9.,10.55))-.31*ease(10.55,12.);
   float phi=ph+s*3.+clockTime*.3;
   vec3 beam=vec3((s-.5)*2.55,(cos(phi)*r+wave*.14)*(.14+1.8*s*s)+.38*pow(abs(2.*s-1.),2.),sin(phi)*r);
   beam.xy=turn(-.35*ease(9.,12.))*beam.xy;
   float radius=mix(1.+.35*twist,.03,tube);
   vec2 ring=mix(vec2(cos(angle),sin(angle)),vec2(cos(angle+2.83),sin(angle+2.83)),s);
   ring=turn(.36*clockTime+s*.4)*ring;
   vec3 glass=vec3((2.*s-1.)*1.18,ring*radius);
   glass.yz=mix(glass.yz,.03*vec2(cos(phi+s*28.),sin(phi+s*28.)),tube);
   glass.xy=turn(rotation)*glass.xy;
   vec3 p=mix(beam,glass,twist);
   if(loop>0.){
    vec3 q=spline(s);
    vec3 dir=normalize(spline(min(1.,s+.002))-spline(max(0.,s-.002)));
    vec3 n=normalize(cross(dir,vec3(0,0,1)));
    float braid=ph+sin(s*25.+clockTime)*.25;
    q+=(cos(braid)*n+sin(braid)*cross(dir,n))*(.03+.045*s);
    q.xy*=scale;
    q.z+=depth;
    p=mix(p,q,loop);
   }
   p.x/=mix(1.,aspect,twist*.75);
   p.xy*=mix(1.,.69,mobile)*mix(1.,.77,twist*(1.-loop));
   return p;
 }
 float ang=id*PI/360.+.002*sin(clockTime+phase);
 float radius=mix(innerR,outerR*(.74+.35*a),s)*mix(1.,.69,mobile);
 return vec3(cos(ang)*radius/aspect,sin(ang)*radius+.25*ease(19.3,22.6),(.5-b)*s+1.1*(1.-s));
}
vec3 projectPoint(float s){
 vec3 p=curve(s);
 float travel=mode==0?dolly:0.;
 float z=6.-travel;
 float halfHeight=tan(PI/12.)*z;
 p.xy*=vec2(aspect,1.)*halfHeight;
 if(mode==0){
  p.x+=push*.58*aspect*halfHeight;
  p.xy*=6./z;
 }
 p.xz=turn((mode==0?.13*push:(mode==3||mode==5)?.21*twist*(1.-loop):.025*pan))*p.xz;
 float dist=max(.12,z-p.z);
 return vec3(p.xy/(vec2(aspect,1.)*tan(PI/12.)*dist),dist);
}
void main(){
 id=float(gl_InstanceID);
 seed=hash(id+13.);
 a=hash(id+1.);b=hash(id+5.);c=hash(id+18.);d=hash(id+32.);
 aspect=size.x/size.y;mobile=(aspect<1.||portrait>.5)?1.:0.;
 push=ease(3.2,4.6);pan=ease(7.,9.8);twist=ease(12.,14.5);
 tube=ease(15.7,16.4);loop=ease(16.05,17.);
 float s=float(gl_VertexID/2)/96.;
 float end=mode==0?growth:mode==1?ease(4.15,4.6):mode==2?brush:mode==3?ease(9.,10.5):1.;
 s=beads?end:s*end;
 vec3 p=projectPoint(s);
 float focus=mode==0?6.-dolly-.35*push:mode==2?5.-ease(4.6,5.9)*-1.:6.;
 float blur=min(5.,abs(focus-p.z)*1.35);
 float px=clamp(size.y/900.,.75,1.7);
 float strength=(.12+pow(seed,3.)*1.14)*alpha;
 vec2 offset;
 if(beads){
   vec2 corner=vec2(gl_VertexID%2,gl_VertexID/2)*2.-1.;
   float radius=mode==1?24.:2.+a*3.+pow(blur,2.)*(1.+4.*push);
   offset=corner*radius*px;
   uv=corner;
   strength*=mode==1?8.:3./(1.+blur*blur);
 }else{
   vec2 delta=(projectPoint(min(1.,s+.002)).xy-projectPoint(max(0.,s-.002)).xy)*size;
   vec2 normal=normalize(vec2(-delta.y,delta.x)+vec2(1e-7));
   float side=float(gl_VertexID%2)*2.-1.;
   float width=(.56+.92*d+blur*1.25)*px;
   strength/=1.+blur*1.9;
   if(mode==1){width=4.*px;strength=alpha*6.;}
   if(mode==3){
     float rim=pow(abs(cos(seed*2.*PI)),2.);
     strength*=mix(.45,(1.5-1.38*rim)*.23,tube);
     width*=mix(1.,1.4,tube);
   }
   if(mode==4)strength*=mix(2.4,.26,s);
   if(mode!=1&&mode!=3&&mode!=5)strength*=1.-smoothstep(.9,1.,s);
   offset=normal*side*width;
   uv=vec2(side,0.);
 }
 vec3 gold=mix(vec3(.376,.156,.037),vec3(.799,.509,.127),mode==4?1.-s:b);
 light=vec4(gold,strength);
 gl_Position=vec4(p.xy+2.*offset/size,0.,1.);
}`
export const shine=`#version 300 es
precision highp float;
in vec4 light;
in vec2 uv;
uniform bool beads;
out vec4 color;
void main(){
 float x=dot(uv,uv);
 float body=exp(-x*2.4),core=exp(-x*14.);
 if(beads){body*=1.-smoothstep(.64,1.,x);core*=1.8;}
 color=vec4((light.rgb*body+vec3(.93,.79,.55)*core*.52)*light.a,1.);
}`
export const screen=`#version 300 es
out vec2 uv;
void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0,1);}`
export const bloom=`#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D src;
uniform vec2 axis;
out vec4 color;
void main(){
 vec3 c=texture(src,uv).rgb*.227027;
 const float weights[4]=float[4](.194595,.121622,.054054,.016216);
 for(int i=1;i<=4;i++){
  vec2 off=axis*float(i);
  c+=weights[i-1]*(texture(src,uv+off).rgb+texture(src,uv-off).rgb);
 }
 color=vec4(c,1.);
}`
export const composite=`#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D sharp,quarter,eighth;
uniform vec4 iris;
out vec4 color;
void main(){
 vec3 c=texture(sharp,uv).rgb+.26*texture(quarter,uv).rgb+.34*texture(eighth,uv).rgb;
 vec2 point=(uv*2.-1.-vec2(0.,iris.y))*vec2(iris.x,1.);
 float distance2=dot(point,point)/max(.001,iris.z*iris.z);
 c+=iris.w*vec3(1.,.64,.24)*(7.*exp(-6.*distance2)+.8*exp(-.9*distance2));
 vec3 mapped=1.-exp(-c*.95);
 color=vec4(mix(vec3(14.,9.,4.)/255.,vec3(1.),pow(mapped,vec3(1./2.2))),1.);
}`
