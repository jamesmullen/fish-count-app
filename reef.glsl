precision highp float;
uniform float t;
out vec4 color;
uniform vec2 resolution;uniform sampler2D backdrop;
// Two crossing spectra. Crests are level sets, with no stored positions.
vec4 surface(vec2 uv,float phase){
 float x=uv.x,y=uv.y,d=x-.665;
 float range=1./(1.-min(.15,y)*3.3);
 vec2 p=vec2(d*max(1.,resolution.x/resolution.y/.65)*4.8,y*49.+5.2*d*d)*range;
 vec2 swell=sin(mat2(2.6,-3.1,1.3,2.45)*p+vec2(phase,-phase));
 p+=.082*swell;
 vec4 a=sin(p.x*vec4(3.8,6.35,2.1,9.2)+p.y*vec4(4.6,3.5,6.7,8.1)+vec4(-2.,-3.,2.,-4.)*phase);
 vec4 b=sin(p.x*vec4(-4.45,-2.7,-6.7,-10.1)+p.y*vec4(4.15,6.22,3.7,8.4)+vec4(3.,-2.,-3.,4.)*phase+vec4(2.,1.,4.,5.));
 vec2 n=vec2(dot(a,vec4(.61,.39,.27,.17)),dot(b,vec4(.57,.44,.33,.19)));
 float fine=.058*sin(12.1*p.x+13.5*p.y-5.*phase)+.036*sin(18.3*p.y-15.*p.x+4.*phase);
 float h=.92*min(n.x,n.y)+.22*(n.x+n.y)+.13*swell.x+fine;
 float rim=1.-smoothstep(.012,.108,y);
 vec3 ambient=mix(vec3(.004,.44,.57),vec3(.002,.66,.722),exp(-3.9*d*d));
 vec3 sea=mix(ambient,vec3(.0,.329,.427),rim);
 float crest=smoothstep(.01,.087,h);
 sea+=rim*vec3(.005,.343,.305)*(.12+.82*crest+.115*h);
 float dx=d+.013*swell.y+.008*(a.z+b.z);
 float glow=exp(-dx*dx*34.-(y-.03)*(y-.03)*305.);
 float core=exp(-dx*dx*100.-(y-.03)*(y-.03)*530.);
 float glint=h+.32*glow+.26*core+.105*(a.w-b.w);
 float flash=smoothstep(.49,.604,glint)*smoothstep(.16,.55,glow);
 sea=mix(sea,vec3(.45,.96,.85),(.46+.25*crest)*glow);
 sea+=vec3(.51,.27,.125)*core;
 sea=mix(sea,vec3(1.,.986,.843),flash);
 return vec4(sea,1.-smoothstep(.109,.185,y));
}
// World coordinates in the approved 941 x 1672 framing. Parallax is
// constant within each rigid group, interpolating only in open water.
vec2 reefPoint(vec2 uv){
 float shelf=(1.-smoothstep(.39,.49,uv.x))*smoothstep(.29,.36,uv.y)*(1.-smoothstep(.49,.54,uv.y));
 float nearReef=smoothstep(.48,.539,uv.y)*(1.-smoothstep(.26,.42,min(uv.x,1.-uv.x)));
 float depth=max(nearReef,smoothstep(.70,.88,uv.y));
 vec2 drift=vec2(8.*sin(t),3.4*sin(t+.75));
 return (uv-.5)*vec2(922.,1655.)+vec2(470.5,836.)+drift*(.1+.34*shelf+.90*depth);
}
vec3 fetchArt(vec2 p){return texture(backdrop,(p-vec2(0,180))/vec2(941,1492)).rgb;}
// Evaluate a tapered, twisting ribbon at height u. Base remains anchored;
// the travelling bend changes the blade's arc and projected width.
void frond(inout vec3 col,vec2 p,vec2 root,float len,float lean,float radius,float phase,float bright){
 float u=(root.y-p.y)/len;
 if(u<=0.||u>=1.)return;
 float wave=2.*t+phase*.5-2.9*u;
 float arc=(sin(9.2*u+phase)-sin(phase))*.069;
 float bend=.084*sin(wave)+.029*sin(3.*t+phase-5.*u);
 float cx=root.x+u*lean+len*(arc*1.04+u*u*bend);
 float twist=4.5*u+phase+.42*sin(wave);
 float span=radius*(.54+.46*abs(cos(twist)))*(.66+.41*sin(3.14*u))*sqrt(smoothstep(0.,.39,1.-u));
 float dx=p.x-cx;
 if(abs(dx)>span+1.) return;
 float v=dx/max(span,.25);
 float side=cos(twist)*v;
 float shine=smoothstep(.36,.88,side)*(.25+.75*u);
 float light=.18+.49*u+.16*sin(4.*u+phase)+.13*side;
 vec3 c=mix(vec3(.012,.244,.19),vec3(.29,.62,.14),light*bright);
 c+=vec3(.57,.37,.038)*(shine+.48*smoothstep(.62,.99,u))*bright;
 col=mix(col,c,(1.-smoothstep(span-.8,span+.8,abs(dx)))*smoothstep(0.,.014,1.-u));
}
vec3 garden(vec2 p){
 vec3 c=fetchArt(p);
 // Short basalt shelf. Reconstruct the open water from the adjacent
 // clear column, blending into the distant cliffs above and below.
 if(p.x<420. && p.y>540. && p.y<925.){
  float fade=smoothstep(540.,602.,p.y)*(1.-smoothstep(881.,925.,p.y))
             *(1.-smoothstep(359.,420.,p.x));
  vec3 water=fetchArt(vec2(375.+.12*p.x,p.y));
  water*=mix(vec3(.90,.88,.94),vec3(1.),smoothstep(0.,390.,p.x));
  // Broad chipped lip, a shallow upper plane and two receding faces.
  float x=p.x;
  float top=702.+.207*x+.15*max(0.,x-83.)+.36*max(0.,x-139.);
  float rim=min(738.+.285*x,757.+.039*x);
  float bottom=min(909.-.78*x,958.-1.21*x);
  float shape=min(min(p.y-top,bottom-p.y),157.-x);
  float face=smoothstep(756.,877.,p.y);
  vec3 rock=mix(vec3(.008,.255,.375),vec3(.01,.286,.407),face);
  rock-=vec3(.004,.035,.039)*smoothstep(823.,826.,p.y+.43*x);
  rock+=vec3(.006,.022,.028)*smoothstep(80.,83.,x-.83*(p.y-765.));
  float across=clamp(x/157.,0.,1.);
  vec3 cap=mix(vec3(.025,.34,.45),vec3(.19,.54,.60),across);
  cap-=vec3(.046,.059,.055)*smoothstep(713.,715.,p.y-.39*x);
  cap+=vec3(.063,.076,.062)*smoothstep(747.,749.,p.y-.103*x)*across;
  // Soft occlusion below the overhang and blue bounce on the angled face.
  float lip=max(0.,p.y-rim);
  rock-=vec3(.004,.056,.071)*exp(-.06*lip)*(1.-.45*across);
  rock+=vec3(.009,.044,.055)*across*smoothstep(780.,840.,p.y+.36*x);
  cap+=vec3(.043,.072,.068)*exp(-.00045*(x-110.)*(x-110.)-.007*(p.y-rim+5.)*(p.y-rim+5.));
  rock=mix(rock,cap,1.-smoothstep(rim-1.,rim+1.,p.y));
  rock=mix(rock,water,.26+.09*face);
  c=mix(c,mix(water,rock,smoothstep(-1.4,1.4,shape)),fade);
 }
 bool left=p.x<235.&&p.y>890.&&p.y<1265.;
 bool right=p.x>777.&&p.y>865.&&p.y<1189.;
 if(!(left||right))return c;
 vec3 bg=c;
 if(left){
  frond(c,p,vec2(56,1151),165.,-45.,12.,4.,.62);
  frond(c,p,vec2(85,1126),198.,-15.,13.,1.2,1.);
  frond(c,p,vec2(90,1126),124.,-24.,9.,3.,.65);
  frond(c,p,vec2(139,1249),107.,14.,9.,1.4,.69);
  frond(c,p,vec2(165,1260),64.,32.,7.,4.,.94);
  frond(c,p,vec2(145,1250),110.,56.,10.,3.7,1.);
 }
 if(right){
  frond(c,p,vec2(825,1164),151.,116.,10.,1.4,.63);
  frond(c,p,vec2(825,1162),250.,58.,14.,3.6,1.);
  frond(c,p,vec2(821,1164),175.,19.,13.,.9,.86);
 }
 // Keep the nearer coral and shelf in front of the roots.
 float opaque=smoothstep(.064,.155,bg.r);
 if(left && p.x<120.)opaque=max(opaque,smoothstep(1132.,1136.,p.y-.32*p.x));
 return mix(c,bg,opaque);
}
// Projected underwater light cones. Radius and scatter increase with depth.
float beam(float offset,float width,float y){
 float r=abs(offset)/width;
 return (.64+.24*exp(-6.*r*r))*(1.-smoothstep(.50-.44*y,1.+.24*y,r))+.12*exp(-1.6*r*r);
}
float sq(float x){return x*x;}
float caustic(vec2 p){
 // Crossing wave fronts focus into broad, broken arcs without a cell lattice.
 vec2 q=p+.33*sin(mat2(1.4,-1.8,1.9,.82)*p+vec2(t,-t));
 vec3 w=sin(vec3(3.7*q.x+1.2*q.y,3.25*q.y-1.45*q.x,
                  2.75*q.x+3.1*q.y)+vec3(t,-t,2.*t));
 float a=w.x+.67*w.y+.43*w.z;
 float b=w.y-.56*w.z+.4*sin(4.2*q.x-2.6*q.y-t);
 return .74*exp(-3.6*a*a)+.26*exp(-4.2*b*b);
}
void main(){
 vec2 uv=vec2(gl_FragCoord.x/resolution.x,1.-gl_FragCoord.y/resolution.y);
 float x=uv.x,y=uv.y;
 vec2 artUV=uv;
 float stretch=max(1.,resolution.x/resolution.y/.59);
 float edge=min(x,1.-x);
 float bound=.389/stretch;
 float u=edge<bound?edge*stretch:.389+(edge-bound)*.111/(.5-bound);
 artUV.x=x<.5?u:1.-u;
 vec2 world=reefPoint(artUV);vec3 art=garden(world);vec3 col=art;
 if(y<.186){vec4 top=surface(uv,.5*t);col=mix(col,top.rgb,top.a);}
 if(y<.825){
 float depth=y-.05;
 float mid=.699-.383*depth+.009*sin(t)+.008*depth*cos(2.*t);
 float left=.522-.91*depth+.008*cos(t+.5);
 float right=.852-.013*depth+.006*sin(t+2.);
 float mainRay=beam(x-mid,(.087+.197*y)*(1.+.043*sin(2.*t)),y);
 float side=beam(x-left,.036+.118*y,y);
 float thin=beam(x-right,.024+.042*y,y);
 float strength=mainRay*(.86+.07*cos(t))*(1.-smoothstep(.54,.824,y))
  +side*(.58+.08*sin(2.*t))*(1.-smoothstep(.27,.462,y))
  +thin*(.47+.09*cos(t+2.))*(1.-smoothstep(.10,.53,y));
 float start=smoothstep(.037,.073,y);
 float fog=exp(-3.15*max(0.,depth));
 vec3 tint=mix(vec3(.30,.9,.88),vec3(1.,1.,.77),fog*fog);
 col=mix(col,tint,start*strength*(.49+.51*fog));
 }
 if(y>.675){
  // One continuous perspective field. Both the colour and the exposure
  // change at the light boundary, but the wave phase is shared.
  float z=y-.76;
  vec2 p=vec2((x-.44)*stretch,z*5.6)*9.2/(1.+7.5*z);
  float cells=pow(caustic(p),1.+smoothstep(.025,.21,z));
  vec3 pigment=art;
  float blue=smoothstep(.055,.16,pigment.g-pigment.r);
  float bed=smoothstep(.725,.74,y)*blue;
  float exposed=smoothstep(.26,.55,pigment.g);
  float rock=smoothstep(.265,.422,pigment.g);
  float lightness=mix(rock*.157,exposed*.24,smoothstep(.45,.55,pigment.g));
  float ambient=bed*lightness;
  float center=.456+.009*sin(t)+.006*cos(2.*t);
  float r=sq((x-center)*sqrt(stretch)/.25)+sq(z/.030);
  float pool=exp(-.82*r*r)*bed*smoothstep(.38,.52,pigment.g);
  vec3 cool=vec3(.46,.93,.97);
  col=mix(col,cool,ambient*cells);
  vec3 warm=mix(vec3(.795,.605,.408),vec3(.96,.81,.58),cells);
  col=mix(col,warm,pool*(.72+.19*cells));
  col+=vec3(1.,.81,.53)*(.065*exp(-r)*bed*smoothstep(.34,.52,pigment.g)+.027*cells*sqrt(pool));
 }
 // Estimate sun exposure from local painted highlights and material colours.

 if(y>.52 && y<.8 && (x<.26 || x>.73)){
  vec3 c=art;
  float green=smoothstep(.03,.13,c.g-max(c.r,c.b));
  float warm=smoothstep(.03,.16,c.r-c.b);
  float violet=smoothstep(.06,.2,c.r-c.g)*smoothstep(.02,.13,c.b-c.g);
  float lit=max(green*smoothstep(.28,.62,c.g),max(warm*smoothstep(.25,.65,c.g),violet*smoothstep(.21,.56,c.r)));
  if(lit>.001){
   vec2 projected=vec2(x,1.52*y)*13.;
   float pattern=caustic(projected+.22*vec2(c.g,c.r));
   col+=vec3(.145,.135,.09)*lit*pattern;
  }
 }
 // Local colour adjustment on the foreground gold dome only.
 if(artUV.x>.735 && y>.7 && y<.80){
  float dome=smoothstep(.703,.713,y)*smoothstep(.738,.76,artUV.x)*smoothstep(.065,.21,col.r-col.b)
   *smoothstep(.135,.23,col.g-col.b+.03)*smoothstep(.025,.11,col.r-col.g+.063);
  col=mix(col,vec3(dot(col,vec3(.213,.715,.072))),.34*dome);
 }
 color=vec4(col,1.);
}
