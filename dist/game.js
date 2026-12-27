var ou=Uint8Array.fromBase64||(()=>{for(var s=new Uint8Array(128),e=0;e<64;e++)s[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var n=t.length,i=new Uint8Array((n-(t[n-1]=="=")-(t[n-2]=="="))*3/4|0),r=0,o=0;r<n;){var a=s[t.charCodeAt(r++)],l=s[t.charCodeAt(r++)],c=s[t.charCodeAt(r++)],u=s[t.charCodeAt(r++)];i[o++]=a<<2|l>>4,i[o++]=l<<4|c>>2,i[o++]=c<<6|u}return i}})();var Xu=0,Sc=1,qu=2;var Tc=1,Yu=2,En=3,fn=0,Ft=1,Rt=2,qn=0,mi=1,mr=2,Ac=3,Ec=4,Zu=5,si=100,$u=101,Ku=102,Ju=103,ju=104,Qu=200,eh=201,th=202,nh=203,ro=204,oo=205,ih=206,sh=207,rh=208,oh=209,ah=210,ch=211,lh=212,uh=213,hh=214,wo=0,Ro=1,Co=2,gi=3,Io=4,Po=5,Lo=6,Do=7,wc=0,fh=1,dh=2,Yn=0,ph=1,mh=2,gh=3,_h=4,xh=5,yh=6,vh=7,hc="attached",bh="detached",Rc=300,wi=301,Ri=302,Uo=303,No=304,gr=306,dn=1e3,vn=1001,ns=1002,Ct=1003,Oo=1004;var Ci=1005;var Ot=1006,ys=1007;var gn=1008;var _n=1009,Cc=1010,Ic=1011,vs=1012,Fo=1013,oi=1014,tn=1015,bs=1016,Bo=1017,zo=1018,Ms=1020,Pc=35902,Lc=35899,Dc=1021,Uc=1022,Kt=1023,is=1026,Ss=1027,Vo=1028,ko=1029,Nc=1030,Ho=1031;var Go=1033,_r=33776,xr=33777,yr=33778,vr=33779,Wo=35840,Xo=35841,qo=35842,Yo=35843,Zo=36196,$o=37492,Ko=37496,Jo=37808,jo=37809,Qo=37810,ea=37811,ta=37812,na=37813,ia=37814,sa=37815,ra=37816,oa=37817,aa=37818,ca=37819,la=37820,ua=37821,ha=36492,fa=36494,da=36495,pa=36283,ma=36284,ga=36285,_a=36286;var _i=2300,xi=2301,so=2302,fc=2400,dc=2401,pc=2402,Mh=2500;var Oc=0,br=1,Ts=2,Sh=3200,Th=3201;var Fc=0,Ah=1,Zn="",Mt="srgb",It="srgb-linear",Xs="linear",rt="srgb";var pi=7680;var mc=519,Eh=512,wh=513,Rh=514,Bc=515,Ch=516,Ih=517,Ph=518,Lh=519,ao=35044,zc=35048;var Vc="300 es",ln=2e3,qs=2001;var Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],au=1234567,Gs=Math.PI/180,yi=180/Math.PI;function hn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[s&255]+Pt[s>>8&255]+Pt[s>>16&255]+Pt[s>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function qe(s,e,t){return Math.max(e,Math.min(t,s))}function kc(s,e){return(s%e+e)%e}function Wf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Xf(s,e,t){return s!==e?(t-s)/(e-s):0}function Ws(s,e,t){return(1-t)*s+t*e}function qf(s,e,t,n){return Ws(s,e,1-Math.exp(-t*n))}function Yf(s,e=1){return e-Math.abs(kc(s,e*2)-e)}function Zf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function $f(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Kf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Jf(s,e){return s+Math.random()*(e-s)}function jf(s){return s*(.5-Math.random())}function Qf(s){s!==void 0&&(au=s);let e=au+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ed(s){return s*Gs}function td(s){return s*yi}function nd(s){return(s&s-1)===0&&s!==0}function id(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function sd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function rd(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function st(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var wn={DEG2RAD:Gs,RAD2DEG:yi,generateUUID:hn,clamp:qe,euclideanModulo:kc,mapLinear:Wf,inverseLerp:Xf,lerp:Ws,damp:qf,pingpong:Yf,smoothstep:Zf,smootherstep:$f,randInt:Kf,randFloat:Jf,randFloatSpread:jf,seededRandom:Qf,degToRad:ed,radToDeg:td,isPowerOfTwo:nd,ceilPowerOfTwo:id,floorPowerOfTwo:sd,setQuaternionFromProperEuler:rd,normalize:st,denormalize:cn},We=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*x,T=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let w=Math.sqrt(S),R=Math.atan2(w,p*T);m=Math.sin(m*R)/w,a=Math.sin(a*R)/w}let v=a*T;if(l=l*m+f*v,c=c*m+d*v,u=u*m+g*v,h=h*m+x*v,m===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fa.copy(this).projectOnVector(e),this.sub(Fa)}reflect(e){return this.sub(Fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fa=new I,cu=new en,He=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],T=i[1],S=i[4],v=i[7],w=i[2],R=i[5],C=i[8];return r[0]=o*x+a*T+l*w,r[3]=o*m+a*S+l*R,r[6]=o*p+a*v+l*C,r[1]=c*x+u*T+h*w,r[4]=c*m+u*S+h*R,r[7]=c*p+u*v+h*C,r[2]=f*x+d*T+g*w,r[5]=f*m+d*S+g*R,r[8]=f*p+d*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(i*c-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(u*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ba.makeScale(e,t)),this}rotate(e){return this.premultiply(Ba.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ba.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ba=new He;function Hc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ss(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dh(){let s=ss("canvas");return s.style.display="block",s}var lu={};function rs(s){s in lu||(lu[s]=!0,console.warn(s))}function Uh(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var uu=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function od(){let s={enabled:!0,workingColorSpace:It,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===rt&&(i.r=zn(i.r),i.g=zn(i.g),i.b=zn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rt&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?Xs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[It]:{primaries:e,whitePoint:n,transfer:Xs,toXYZ:uu,fromXYZ:hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:uu,fromXYZ:hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),s}var Ke=od();function zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ki,co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ki===void 0&&(ki=ss("canvas")),ki.width=e.width,ki.height=e.height;let i=ki.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=zn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zn(t[n]/255)*255):t[n]=zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ad=0,os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(za(i[o].image)):r.push(za(i[o]))}else r=za(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function za(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?co.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cd=0,Va=new I,Et=class s extends Vn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=vn,i=vn,r=Ot,o=gn,a=Kt,l=_n,c=s.DEFAULT_ANISOTROPY,u=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=hn(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Va).x}get height(){return this.source.getSize(Va).y}get depth(){return this.source.getSize(Va).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dn:e.x=e.x-Math.floor(e.x);break;case vn:e.x=e.x<0?0:1;break;case ns:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dn:e.y=e.y-Math.floor(e.y);break;case vn:e.y=e.y<0?0:1;break;case ns:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=Rc;Et.DEFAULT_ANISOTROPY=1;var Je=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(d+1)/2,w=(p+1)/2,R=(u+f)/4,C=(h+x)/4,D=(g+m)/4;return S>v&&S>w?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=R/n,r=C/n):v>w?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=R/i,r=D/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=C/r,i=D/r),this.set(n,i,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(h-x)/T,this.z=(f-u)/T,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends Vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Et(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new os(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends lo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ys=class extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zt=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(e.matrixWorld),this.union(Ur)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ns),Nr.subVectors(this.max,Ns),Hi.subVectors(e.a,Ns),Gi.subVectors(e.b,Ns),Wi.subVectors(e.c,Ns),Jn.subVectors(Gi,Hi),jn.subVectors(Wi,Gi),ui.subVectors(Hi,Wi);let t=[0,-Jn.z,Jn.y,0,-jn.z,jn.y,0,-ui.z,ui.y,Jn.z,0,-Jn.x,jn.z,0,-jn.x,ui.z,0,-ui.x,-Jn.y,Jn.x,0,-jn.y,jn.x,0,-ui.y,ui.x,0];return!ka(t,Hi,Gi,Wi,Nr)||(t=[1,0,0,0,1,0,0,0,1],!ka(t,Hi,Gi,Wi,Nr))?!1:(Or.crossVectors(Jn,jn),t=[Or.x,Or.y,Or.z],ka(t,Hi,Gi,Wi,Nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Dn=[new I,new I,new I,new I,new I,new I,new I,new I],rn=new I,Ur=new Zt,Hi=new I,Gi=new I,Wi=new I,Jn=new I,jn=new I,ui=new I,Ns=new I,Nr=new I,Or=new I,hi=new I;function ka(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){hi.fromArray(s,r);let a=i.x*Math.abs(hi.x)+i.y*Math.abs(hi.y)+i.z*Math.abs(hi.z),l=e.dot(hi),c=t.dot(hi),u=n.dot(hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ld=new Zt,Os=new I,Ha=new I,zt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ld.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);let t=Os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Os,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(Ha)),this.expandByPoint(Os.copy(e.center).sub(Ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Un=new I,Ga=new I,Fr=new I,Qn=new I,Wa=new I,Br=new I,Xa=new I,ri=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ga.copy(e).add(t).multiplyScalar(.5),Fr.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(Ga);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fr),a=Qn.dot(this.direction),l=-Qn.dot(Fr),c=Qn.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ga).addScaledVector(Fr,f),d}intersectSphere(e,t){Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),i=Un.dot(Un)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,i,r){Wa.subVectors(t,e),Br.subVectors(n,e),Xa.crossVectors(Wa,Br);let o=this.direction.dot(Xa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qn.subVectors(this.origin,e);let l=a*this.direction.dot(Br.crossVectors(Qn,Br));if(l<0)return null;let c=a*this.direction.dot(Wa.cross(Qn));if(c<0||l+c>o)return null;let u=-a*Qn.dot(Xa);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,d,g,x,m)}set(e,t,n,i,r,o,a,l,c,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Xi.setFromMatrixColumn(e,0).length(),r=1/Xi.setFromMatrixColumn(e,1).length(),o=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ud,e,hd)}lookAt(e,t,n){let i=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),ei.crossVectors(n,Xt),ei.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),ei.crossVectors(n,Xt)),ei.normalize(),zr.crossVectors(Xt,ei),i[0]=ei.x,i[4]=zr.x,i[8]=Xt.x,i[1]=ei.y,i[5]=zr.y,i[9]=Xt.y,i[2]=ei.z,i[6]=zr.z,i[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],T=n[3],S=n[7],v=n[11],w=n[15],R=i[0],C=i[4],D=i[8],M=i[12],y=i[1],P=i[5],z=i[9],G=i[13],q=i[2],Q=i[6],Y=i[10],de=i[14],H=i[3],xe=i[7],he=i[11],De=i[15];return r[0]=o*R+a*y+l*q+c*H,r[4]=o*C+a*P+l*Q+c*xe,r[8]=o*D+a*z+l*Y+c*he,r[12]=o*M+a*G+l*de+c*De,r[1]=u*R+h*y+f*q+d*H,r[5]=u*C+h*P+f*Q+d*xe,r[9]=u*D+h*z+f*Y+d*he,r[13]=u*M+h*G+f*de+d*De,r[2]=g*R+x*y+m*q+p*H,r[6]=g*C+x*P+m*Q+p*xe,r[10]=g*D+x*z+m*Y+p*he,r[14]=g*M+x*G+m*de+p*De,r[3]=T*R+S*y+v*q+w*H,r[7]=T*C+S*P+v*Q+w*xe,r[11]=T*D+S*z+v*Y+w*he,r[15]=T*M+S*G+v*de+w*De,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-i*c*h-r*a*f+n*c*f+i*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*u-r*l*u)+m*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-i*a*u-t*l*h+t*a*f+i*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],T=h*m*c-x*f*c+x*l*d-a*m*d-h*l*p+a*f*p,S=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,v=u*x*c-g*h*c+g*a*d-o*x*d-u*a*p+o*h*p,w=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,R=t*T+n*S+i*v+r*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return e[0]=T*C,e[1]=(x*f*r-h*m*r-x*i*d+n*m*d+h*i*p-n*f*p)*C,e[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*p+n*l*p)*C,e[3]=(h*l*r-a*f*r-h*i*c+n*f*c+a*i*d-n*l*d)*C,e[4]=S*C,e[5]=(u*m*r-g*f*r+g*i*d-t*m*d-u*i*p+t*f*p)*C,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*C,e[7]=(o*f*r-u*l*r+u*i*c-t*f*c-o*i*d+t*l*d)*C,e[8]=v*C,e[9]=(g*h*r-u*x*r-g*n*d+t*x*d+u*n*p-t*h*p)*C,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*C,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*C,e[12]=w*C,e[13]=(u*x*i-g*h*i+g*n*f-t*x*f-u*n*m+t*h*m)*C,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*m-t*a*m)*C,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,T=l*c,S=l*u,v=l*h,w=n.x,R=n.y,C=n.z;return i[0]=(1-(x+p))*w,i[1]=(d+v)*w,i[2]=(g-S)*w,i[3]=0,i[4]=(d-v)*R,i[5]=(1-(f+p))*R,i[6]=(m+T)*R,i[7]=0,i[8]=(g+S)*C,i[9]=(m-T)*C,i[10]=(1-(f+x))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Xi.set(i[0],i[1],i[2]).length(),o=Xi.set(i[4],i[5],i[6]).length(),a=Xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],on.copy(this);let c=1/r,u=1/o,h=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=u,on.elements[5]*=u,on.elements[6]*=u,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,t.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ln,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ln)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===qs)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ln,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ln)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===qs)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xi=new I,on=new Ve,ud=new I(0,0,0),hd=new I(1,1,1),ei=new I,zr=new I,Xt=new I,fu=new Ve,du=new en,pn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return du.setFromEuler(this),this.setFromQuaternion(du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var as=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fd=0,pu=new I,qi=new en,Nn=new Ve,Vr=new I,Fs=new I,dd=new I,pd=new en,mu=new I(1,0,0),gu=new I(0,1,0),_u=new I(0,0,1),xu={type:"added"},md={type:"removed"},Yi={type:"childadded",child:null},qa={type:"childremoved",child:null},ft=class s extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new pn,n=new en,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new He}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new as,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(mu,e)}rotateY(e){return this.rotateOnAxis(gu,e)}rotateZ(e){return this.rotateOnAxis(_u,e)}translateOnAxis(e,t){return pu.copy(e).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mu,e)}translateY(e){return this.translateOnAxis(gu,e)}translateZ(e){return this.translateOnAxis(_u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vr.copy(e):Vr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Fs,Vr,this.up):Nn.lookAt(Vr,Fs,this.up),this.quaternion.setFromRotationMatrix(Nn),i&&(Nn.extractRotation(i.matrixWorld),qi.setFromRotationMatrix(Nn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xu),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(md),qa.child=e,this.dispatchEvent(qa),qa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xu),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,dd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ft.DEFAULT_UP=new I(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new I,On=new I,Ya=new I,Fn=new I,Zi=new I,$i=new I,yu=new I,Za=new I,$a=new I,Ka=new I,Ja=new Je,ja=new Je,Qa=new Je,ii=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),an.subVectors(e,t),i.cross(an);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){an.subVectors(i,t),On.subVectors(n,t),Ya.subVectors(e,t);let o=an.dot(an),a=an.dot(On),l=an.dot(Ya),c=On.dot(On),u=On.dot(Ya),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(o,Fn.y),l.addScaledVector(a,Fn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Ja.setScalar(0),ja.setScalar(0),Qa.setScalar(0),Ja.fromBufferAttribute(e,t),ja.fromBufferAttribute(e,n),Qa.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ja,r.x),o.addScaledVector(ja,r.y),o.addScaledVector(Qa,r.z),o}static isFrontFacing(e,t,n,i){return an.subVectors(n,t),On.subVectors(e,t),an.cross(On).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),On.subVectors(this.a,this.b),an.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Zi.subVectors(i,n),$i.subVectors(r,n),Za.subVectors(e,n);let l=Zi.dot(Za),c=$i.dot(Za);if(l<=0&&c<=0)return t.copy(n);$a.subVectors(e,i);let u=Zi.dot($a),h=$i.dot($a);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Zi,o);Ka.subVectors(e,r);let d=Zi.dot(Ka),g=$i.dot(Ka);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector($i,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return yu.subVectors(r,i),a=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(yu,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Zi,o).addScaledVector($i,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},kr={h:0,s:0,l:0};function ec(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=kc(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ec(o,r,e+1/3),this.g=ec(o,r,e),this.b=ec(o,r,e-1/3)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=Nh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return Ke.workingToColorSpace(Lt.copy(this),e),Math.round(qe(Lt.r*255,0,255))*65536+Math.round(qe(Lt.g*255,0,255))*256+Math.round(qe(Lt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Lt.copy(this),t);let n=Lt.r,i=Lt.g,r=Lt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=Mt){Ke.workingToColorSpace(Lt.copy(this),e);let t=Lt.r,n=Lt.g,i=Lt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(kr);let n=Ws(ti.h,kr.h,t),i=Ws(ti.s,kr.s,t),r=Ws(ti.l,kr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new ze;ze.NAMES=Nh;var gd=0,Vt=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=hn(),this.name="",this.type="Material",this.blending=mi,this.side=fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ro,this.blendDst=oo,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ro&&(n.blendSrc=this.blendSrc),this.blendDst!==oo&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$t=class extends Vt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var yt=new I,Hr=new We,_d=0,lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_d++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ao,this.updateRanges=[],this.gpuType=tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ao&&(e.usage=this.usage),e}};var Zs=class extends lt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var $s=class extends lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ks=class extends lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},xd=0,Qt=new Ve,tc=new ft,Ki=new I,qt=new Zt,Bs=new Zt,At=new I,_t=class s extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hc(e)?Ks:$s)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return tc.lookAt(e),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(At.addVectors(qt.min,Bs.min),qt.expandByPoint(At),At.addVectors(qt.max,Bs.max),qt.expandByPoint(At)):(qt.expandByPoint(Bs.min),qt.expandByPoint(Bs.max))}qt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)At.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(At));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)At.fromBufferAttribute(a,c),l&&(Ki.fromBufferAttribute(e,c),At.add(Ki)),i=Math.max(i,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new lt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new I,l[D]=new I;let c=new I,u=new I,h=new I,f=new We,d=new We,g=new We,x=new I,m=new I;function p(D,M,y){c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),a[D].add(x),a[M].add(x),a[y].add(x),l[D].add(m),l[M].add(m),l[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,M=T.length;D<M;++D){let y=T[D],P=y.start,z=y.count;for(let G=P,q=P+z;G<q;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let S=new I,v=new I,w=new I,R=new I;function C(D){w.fromBufferAttribute(i,D),R.copy(w);let M=a[D];S.copy(M),S.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(R,M);let P=v.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,P)}for(let D=0,M=T.length;D<M;++D){let y=T[D],P=y.start,z=y.count;for(let G=P,q=P+z;G<q;G+=3)C(e.getX(G+0)),C(e.getX(G+1)),C(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new lt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vu=new Ve,fi=new ri,Gr=new zt,bu=new I,Wr=new I,Xr=new I,qr=new I,nc=new I,Yr=new I,Mu=new I,Zr=new I,xt=class extends ft{constructor(e=new _t,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(nc.fromBufferAttribute(h,e),o?Yr.addScaledVector(nc,u):Yr.addScaledVector(nc.sub(t),u))}t.add(Yr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),fi.copy(e.ray).recast(e.near),!(Gr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Gr,bu)===null||fi.origin.distanceToSquared(bu)>(e.far-e.near)**2))&&(vu.copy(r).invert(),fi.copy(e.ray).applyMatrix4(vu),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],T=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=T,w=S;v<w;v+=3){let R=a.getX(v),C=a.getX(v+1),D=a.getX(v+2);i=$r(this,p,e,n,c,u,h,R,C,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let T=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);i=$r(this,o,e,n,c,u,h,T,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],T=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=T,w=S;v<w;v+=3){let R=v,C=v+1,D=v+2;i=$r(this,p,e,n,c,u,h,R,C,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let T=m,S=m+1,v=m+2;i=$r(this,o,e,n,c,u,h,T,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function yd(s,e,t,n,i,r,o,a){let l;if(e.side===Ft?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===fn,a),l===null)return null;Zr.copy(a),Zr.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Zr);return c<t.near||c>t.far?null:{distance:c,point:Zr.clone(),object:s}}function $r(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Wr),s.getVertexPosition(l,Xr),s.getVertexPosition(c,qr);let u=yd(s,e,t,n,Wr,Xr,qr,Mu);if(u){let h=new I;ii.getBarycoord(Mu,Wr,Xr,qr,h),i&&(u.uv=ii.getInterpolatedAttribute(i,a,l,c,h,new We)),r&&(u.uv1=ii.getInterpolatedAttribute(r,a,l,c,h,new We)),o&&(u.normal=ii.getInterpolatedAttribute(o,a,l,c,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new I,materialIndex:0};ii.getNormal(Wr,Xr,qr,f.normal),u.face=f,u.barycoord=h}return u}var cs=class s extends _t{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2));function g(x,m,p,T,S,v,w,R,C,D,M){let y=v/C,P=w/D,z=v/2,G=w/2,q=R/2,Q=C+1,Y=D+1,de=0,H=0,xe=new I;for(let he=0;he<Y;he++){let De=he*P-G;for(let Ge=0;Ge<Q;Ge++){let tt=Ge*y-z;xe[x]=tt*T,xe[m]=De*S,xe[p]=q,c.push(xe.x,xe.y,xe.z),xe[x]=0,xe[m]=0,xe[p]=R>0?1:-1,u.push(xe.x,xe.y,xe.z),h.push(Ge/C),h.push(1-he/D),de+=1}}for(let he=0;he<D;he++)for(let De=0;De<C;De++){let Ge=f+De+Q*he,tt=f+De+Q*(he+1),et=f+(De+1)+Q*(he+1),je=f+(De+1)+Q*he;l.push(Ge,tt,je),l.push(tt,et,je),H+=6}a.addGroup(d,H,M),d+=H,f+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ii(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Dt(s){let e={};for(let t=0;t<s.length;t++){let n=Ii(s[t]);for(let i in n)e[i]=n[i]}return e}function vd(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Gc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Oh={clone:Ii,merge:Dt},bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends Vt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},vi=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new I,Su=new We,Tu=new We,vt=class extends vi{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yi*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Su,Tu),t.subVectors(Tu,Su)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ji=-90,ji=1,ho=class extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new vt(Ji,ji,e,t);i.layers=this.layers,this.add(i);let r=new vt(Ji,ji,e,t);r.layers=this.layers,this.add(r);let o=new vt(Ji,ji,e,t);o.layers=this.layers,this.add(o);let a=new vt(Ji,ji,e,t);a.layers=this.layers,this.add(a);let l=new vt(Ji,ji,e,t);l.layers=this.layers,this.add(l);let c=new vt(Ji,ji,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Js=class extends Et{constructor(e=[],t=wi,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fo=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Js(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new cs(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:qn});r.uniforms.tEquirect.value=t;let o=new xt(i,r),a=t.minFilter;return t.minFilter===gn&&(t.minFilter=Ot),new ho(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},un=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sd={type:"move"},ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var bi=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},us=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ao,this.updateRanges=[],this.version=0,this.uuid=hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nt=new I,hs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=cn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Au=new I,Eu=new Je,wu=new Je,Td=new I,Ru=new Ve,Kr=new I,ic=new zt,Cu=new Ve,sc=new ri,js=class extends xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hc,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kr),this.boundingBox.expandByPoint(Kr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kr),this.boundingSphere.expandByPoint(Kr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ic.copy(this.boundingSphere),ic.applyMatrix4(i),e.ray.intersectsSphere(ic)!==!1&&(Cu.copy(i).invert(),sc.copy(e.ray).applyMatrix4(Cu),!(this.boundingBox!==null&&sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Je,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Eu.fromBufferAttribute(i.attributes.skinIndex,e),wu.fromBufferAttribute(i.attributes.skinWeight,e),Au.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=wu.getComponent(r);if(o!==0){let a=Eu.getComponent(r);Ru.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Td.copy(Au).applyMatrix4(Ru),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},fs=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qs=class extends Et{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Ct,u=Ct,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Iu=new Ve,Ad=new Ve,er=class s{constructor(e=[],t=[]){this.uuid=hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ad;Iu.multiplyMatrices(a,t[r]),Iu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qs(t,e,e,Kt,tn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new fs),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},mn=class extends lt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qi=new Ve,Pu=new Ve,Jr=[],Lu=new Zt,Ed=new Ve,zs=new xt,Vs=new zt,Mi=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ed)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),Lu.copy(e.boundingBox).applyMatrix4(Qi),this.boundingBox.union(Lu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),Vs.copy(e.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),e.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Qi),Pu.multiplyMatrices(n,Qi),zs.matrixWorld=Pu,zs.raycast(e,Jr);for(let o=0,a=Jr.length;o<a;o++){let l=Jr[o];l.instanceId=r,l.object=this,t.push(l)}Jr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new mn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(i*this.count),i,this.count,Vo,tn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rc=new I,wd=new I,Rd=new He,yn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=rc.subVectors(n,t).cross(wd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(rc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rd.getNormalMatrix(e),i=this.coplanarPoint(rc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},di=new zt,Cd=new We(.5,.5),jr=new I,ds=class{constructor(e=new yn,t=new yn,n=new yn,i=new yn,r=new yn,o=new yn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],T=r[12],S=r[13],v=r[14],w=r[15];if(i[0].setComponents(c-o,d-u,p-g,w-T).normalize(),i[1].setComponents(c+o,d+u,p+g,w+T).normalize(),i[2].setComponents(c+a,d+h,p+x,w+S).normalize(),i[3].setComponents(c-a,d-h,p-x,w-S).normalize(),n)i[4].setComponents(l,f,m,v).normalize(),i[5].setComponents(c-l,d-f,p-m,w-v).normalize();else if(i[4].setComponents(c-l,d-f,p-m,w-v).normalize(),t===ln)i[5].setComponents(c+l,d+f,p+m,w+v).normalize();else if(t===qs)i[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){di.center.set(0,0,0);let t=Cd.distanceTo(e.center);return di.radius=.7071067811865476+t,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(jr.x=i.normal.x>0?e.max.x:e.min.x,jr.y=i.normal.y>0?e.max.y:e.min.y,jr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ps=class extends Vt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},po=new I,mo=new I,Du=new Ve,ks=new ri,Qr=new zt,oc=new I,Uu=new I,Si=class extends ft{constructor(e=new _t,t=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)po.fromBufferAttribute(t,i-1),mo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=po.distanceTo(mo);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(i),Qr.radius+=r,e.ray.intersectsSphere(Qr)===!1)return;Du.copy(i).invert(),ks.copy(e.ray).applyMatrix4(Du);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=u.getX(x),T=u.getX(x+1),S=eo(this,e,ks,l,p,T,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(d),p=eo(this,e,ks,l,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=eo(this,e,ks,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=eo(this,e,ks,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function eo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(po.fromBufferAttribute(a,i),mo.fromBufferAttribute(a,r),t.distanceSqToSegment(po,mo,oc,Uu)>n)return;oc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(oc);if(!(c<e.near||c>e.far))return{distance:c,point:Uu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Nu=new I,Ou=new I,tr=class extends Si{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Nu.fromBufferAttribute(t,i),Ou.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Nu.distanceTo(Ou);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},nr=class extends Si{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ms=class extends Vt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fu=new Ve,gc=new ri,to=new zt,no=new I,kn=class extends ft{constructor(e=new _t,t=new ms){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(i),to.radius+=r,e.ray.intersectsSphere(to)===!1)return;Fu.copy(i).invert(),gc.copy(e.ray).applyMatrix4(Fu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);no.fromBufferAttribute(h,m),Bu(no,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)no.fromBufferAttribute(h,g),Bu(no,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bu(s,e,t,n,i,r,o){let a=gc.distanceSqToPoint(s);if(a<t){let l=new I;gc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ir=class extends Et{constructor(e,t,n=oi,i,r,o,a=Ct,l=Ct,c,u=is,h=1){if(u!==is&&u!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sr=class extends Et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var go=class s extends _t{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let S=new I,v=new I,w=new I;for(let R=0;R<t.length;R+=3)d(t[R+0],S),d(t[R+1],v),d(t[R+2],w),l(S,v,w,T)}function l(T,S,v,w){let R=w+1,C=[];for(let D=0;D<=R;D++){C[D]=[];let M=T.clone().lerp(v,D/R),y=S.clone().lerp(v,D/R),P=R-D;for(let z=0;z<=P;z++)z===0&&D===R?C[D][z]=M:C[D][z]=M.clone().lerp(y,z/P)}for(let D=0;D<R;D++)for(let M=0;M<2*(R-D)-1;M++){let y=Math.floor(M/2);M%2===0?(f(C[D][y+1]),f(C[D+1][y]),f(C[D][y])):(f(C[D][y+1]),f(C[D+1][y+1]),f(C[D+1][y]))}}function c(T){let S=new I;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(T),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function u(){let T=new I;for(let S=0;S<r.length;S+=3){T.x=r[S+0],T.y=r[S+1],T.z=r[S+2];let v=m(T)/2/Math.PI+.5,w=p(T)/Math.PI+.5;o.push(v,1-w)}g(),h()}function h(){for(let T=0;T<o.length;T+=6){let S=o[T+0],v=o[T+2],w=o[T+4],R=Math.max(S,v,w),C=Math.min(S,v,w);R>.9&&C<.1&&(S<.2&&(o[T+0]+=1),v<.2&&(o[T+2]+=1),w<.2&&(o[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function d(T,S){let v=T*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function g(){let T=new I,S=new I,v=new I,w=new I,R=new We,C=new We,D=new We;for(let M=0,y=0;M<r.length;M+=9,y+=6){T.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),R.set(o[y+0],o[y+1]),C.set(o[y+2],o[y+3]),D.set(o[y+4],o[y+5]),w.copy(T).add(S).add(v).divideScalar(3);let P=m(w);x(R,y+0,T,P),x(C,y+2,S,P),x(D,y+4,v,P)}}function x(T,S,v,w){w<0&&T.x===1&&(o[S]=T.x-1),v.x===0&&v.z===0&&(o[S]=w/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var _o=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new We:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,i=[],r=[],o=[],a=new I,l=new Ve;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(qe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(qe(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Id(s,e){let t=1-s;return t*t*t*e}function Pd(s,e){let t=1-s;return 3*t*t*s*e}function Ld(s,e){return 3*(1-s)*s*s*e}function Dd(s,e){return s*s*s*e}function ac(s,e,t,n,i){return Id(s,e)+Pd(s,t)+Ld(s,n)+Dd(s,i)}var gs=class extends _o{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ac(e,i.x,r.x,o.x,a.x),ac(e,i.y,r.y,o.y,a.y),ac(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var rr=class s extends go{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Ti=class s extends _t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let T=p*f-o;for(let S=0;S<c;S++){let v=S*h-r;g.push(v,-T,0),x.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){let S=T+c*p,v=T+c*(p+1),w=T+1+c*(p+1),R=T+1+c*p;d.push(S,v,R),d.push(v,w,R)}this.setIndex(d),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ai=class extends Vt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kt=class extends Ai{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var xo=class extends Vt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yo=class extends Vt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function io(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ud(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Nd(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function zu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Fh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Hn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vo=class extends Hn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case dc:r=e,a=2*t-n;break;case pc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dc:o=e,l=2*n-t;break;case pc:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,T=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+T*o[c+w]+S*o[l+w]+v*o[h+w];return r}},bo=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Mo=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ht=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _i:t=this.InterpolantFactoryMethodDiscrete;break;case xi:t=this.InterpolantFactoryMethodLinear;break;case so:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _i;case this.InterpolantFactoryMethodLinear:return xi;case this.InterpolantFactoryMethodSmooth:return so}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Ud(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===so,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ht.prototype.ValueTypeName="";Ht.prototype.TimeBufferType=Float32Array;Ht.prototype.ValueBufferType=Float32Array;Ht.prototype.DefaultInterpolation=xi;var Gn=class extends Ht{constructor(e,t,n){super(e,t,n)}};Gn.prototype.ValueTypeName="bool";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=_i;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends Ht{constructor(e,t,n,i){super(e,t,n,i)}};or.prototype.ValueTypeName="color";var Mn=class extends Ht{constructor(e,t,n,i){super(e,t,n,i)}};Mn.prototype.ValueTypeName="number";var So=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)en.slerpFlat(r,0,o,c-a,o,c,l);return r}},Sn=class extends Ht{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}};Sn.prototype.ValueTypeName="quaternion";Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends Ht{constructor(e,t,n){super(e,t,n)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=_i;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Tn=class extends Ht{constructor(e,t,n,i){super(e,t,n,i)}};Tn.prototype.ValueTypeName="vector";var ar=class{constructor(e="",t=-1,n=[],i=Mh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=hn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Fd(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Ht.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Nd(l);l=zu(l,1,u),c=zu(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Mn(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,x){if(d.length!==0){let m=[],p=[];Fh(d,m,p,g),m.length!==0&&x.push(new h(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let T=0;T!==f[g].morphTargets.length;++T){let S=f[g];m.push(S.time),p.push(S.morphTarget===x?1:0)}i.push(new Mn(".morphTargetInfluence["+x+"]",m,p))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(Tn,d+".position",f,"pos",i),n(Sn,d+".quaternion",f,"rot",i),n(Tn,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Od(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Mn;case"vector":case"vector2":case"vector3":case"vector4":return Tn;case"color":return or;case"quaternion":return Sn;case"bool":case"boolean":return Gn;case"string":return Wn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Fd(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Od(s.type);if(s.times===void 0){let t=[],n=[];Fh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var bn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},To=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Bh=new To,An=class{constructor(e){this.manager=e!==void 0?e:Bh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};An.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bn={},_c=class extends Error{constructor(e,t){super(e),this.response=t}},_s=class extends An{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=bn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Bn[e]!==void 0){Bn[e].push({onLoad:t,onProgress:n,onError:i});return}Bn[e]=[],Bn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Bn[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){T();function T(){h.read().then(({done:S,value:v})=>{if(S)p.close();else{x+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let R=0,C=u.length;R<C;R++){let D=u[R];D.onProgress&&D.onProgress(w)}p.enqueue(v),T()}},S=>{p.error(S)})}}});return new Response(m)}else throw new _c(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{bn.add(`file:${e}`,c);let u=Bn[e];delete Bn[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Bn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Bn[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var es=new WeakMap,Ao=class extends An{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=es.get(o);h===void 0&&(h=[],es.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=ss("img");function l(){u(),t&&t(this);let h=es.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}es.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),bn.remove(`image:${e}`);let f=es.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}es.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),bn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var cr=class extends An{constructor(e){super(e)}load(e,t,n,i){let r=new Et,o=new Ao(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},xs=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var cc=new Ve,Vu=new I,ku=new I,lr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vu),ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ku),t.updateMatrixWorld(),cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xc=class extends lr{constructor(){super(new vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=yi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ur=class extends xs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new xc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Hu=new Ve,Hs=new I,lc=new I,yc=class extends lr{constructor(){super(new vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new We(4,2),this._viewportCount=6,this._viewports=[new Je(2,1,1,1),new Je(0,1,1,1),new Je(3,1,1,1),new Je(1,1,1,1),new Je(3,0,1,1),new Je(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Hs),lc.copy(n.position),lc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(lc),n.updateMatrixWorld(),i.makeTranslation(-Hs.x,-Hs.y,-Hs.z),Hu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hu,n.coordinateSystem,n.reversedDepth)}},hr=class extends xs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new yc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ei=class extends vi{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vc=class extends lr{constructor(){super(new Ei(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new vc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var uc=new WeakMap,dr=class extends An{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(uc.has(o)===!0)i&&i(uc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return bn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),uc.set(l,c),bn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});bn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Eo=class extends vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Wc="\\[\\]\\.:\\/",Bd=new RegExp("["+Wc+"]","g"),Xc="[^"+Wc+"]",zd="[^"+Wc.replace("\\.","")+"]",Vd=/((?:WC+[\/:])*)/.source.replace("WC",Xc),kd=/(WCOD+)?/.source.replace("WCOD",zd),Hd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),Gd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),Wd=new RegExp("^"+Vd+kd+Hd+Gd+"$"),Xd=["material","materials","bones","map"],bc=class{constructor(e,t,n){let i=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bd,"")}static parseTrackName(e){let t=Wd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Xd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=bc;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nx=new Float32Array(1);var Gu=new Ve,pr=class{constructor(e,t,n=0,i=1/0){this.ray=new ri(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new as,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gu),this}intersectObject(e,t=!0,n=[]){return Mc(e,this,n,t),n.sort(Wu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Mc(e[i],this,n,t);return n.sort(Wu),n}};function Wu(s,e){return s.distance-e.distance}function Mc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Mc(r[o],e,t,!0)}}function qc(s,e,t,n){let i=qd(n);switch(t){case Dc:return s*e;case Vo:return s*e/i.components*i.byteLength;case ko:return s*e/i.components*i.byteLength;case Nc:return s*e*2/i.components*i.byteLength;case Ho:return s*e*2/i.components*i.byteLength;case Uc:return s*e*3/i.components*i.byteLength;case Kt:return s*e*4/i.components*i.byteLength;case Go:return s*e*4/i.components*i.byteLength;case _r:case xr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case yr:case vr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xo:case Yo:return Math.max(s,16)*Math.max(e,8)/4;case Wo:case qo:return Math.max(s,8)*Math.max(e,8)/2;case Zo:case $o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ko:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ea:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ta:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case na:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ia:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case sa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ra:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case oa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case aa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ca:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case la:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ua:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ha:case fa:case da:return Math.ceil(s/4)*Math.ceil(e/4)*16;case pa:case ma:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ga:case _a:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qd(s){switch(s){case _n:case Cc:return{byteLength:1,components:1};case vs:case Ic:case bs:return{byteLength:2,components:1};case Bo:case zo:return{byteLength:2,components:4};case oi:case Fo:case tn:return{byteLength:4,components:1};case Pc:case Lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function lf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Zd(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var $d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ip=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ap=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,lp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,yp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,kp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Yp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$p=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Dm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$m=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,tg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ng=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ig=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ag=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,lg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ug=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,dg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,mg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_g=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Sg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ag=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Eg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xe={alphahash_fragment:$d,alphahash_pars_fragment:Kd,alphamap_fragment:Jd,alphamap_pars_fragment:jd,alphatest_fragment:Qd,alphatest_pars_fragment:ep,aomap_fragment:tp,aomap_pars_fragment:np,batching_pars_vertex:ip,batching_vertex:sp,begin_vertex:rp,beginnormal_vertex:op,bsdfs:ap,iridescence_fragment:cp,bumpmap_pars_fragment:lp,clipping_planes_fragment:up,clipping_planes_pars_fragment:hp,clipping_planes_pars_vertex:fp,clipping_planes_vertex:dp,color_fragment:pp,color_pars_fragment:mp,color_pars_vertex:gp,color_vertex:_p,common:xp,cube_uv_reflection_fragment:yp,defaultnormal_vertex:vp,displacementmap_pars_vertex:bp,displacementmap_vertex:Mp,emissivemap_fragment:Sp,emissivemap_pars_fragment:Tp,colorspace_fragment:Ap,colorspace_pars_fragment:Ep,envmap_fragment:wp,envmap_common_pars_fragment:Rp,envmap_pars_fragment:Cp,envmap_pars_vertex:Ip,envmap_physical_pars_fragment:kp,envmap_vertex:Pp,fog_vertex:Lp,fog_pars_vertex:Dp,fog_fragment:Up,fog_pars_fragment:Np,gradientmap_pars_fragment:Op,lightmap_pars_fragment:Fp,lights_lambert_fragment:Bp,lights_lambert_pars_fragment:zp,lights_pars_begin:Vp,lights_toon_fragment:Hp,lights_toon_pars_fragment:Gp,lights_phong_fragment:Wp,lights_phong_pars_fragment:Xp,lights_physical_fragment:qp,lights_physical_pars_fragment:Yp,lights_fragment_begin:Zp,lights_fragment_maps:$p,lights_fragment_end:Kp,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:jp,logdepthbuf_pars_vertex:Qp,logdepthbuf_vertex:em,map_fragment:tm,map_pars_fragment:nm,map_particle_fragment:im,map_particle_pars_fragment:sm,metalnessmap_fragment:rm,metalnessmap_pars_fragment:om,morphinstance_vertex:am,morphcolor_vertex:cm,morphnormal_vertex:lm,morphtarget_pars_vertex:um,morphtarget_vertex:hm,normal_fragment_begin:fm,normal_fragment_maps:dm,normal_pars_fragment:pm,normal_pars_vertex:mm,normal_vertex:gm,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:xm,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:vm,iridescence_pars_fragment:bm,opaque_fragment:Mm,packing:Sm,premultiplied_alpha_fragment:Tm,project_vertex:Am,dithering_fragment:Em,dithering_pars_fragment:wm,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Cm,shadowmap_pars_fragment:Im,shadowmap_pars_vertex:Pm,shadowmap_vertex:Lm,shadowmask_pars_fragment:Dm,skinbase_vertex:Um,skinning_pars_vertex:Nm,skinning_vertex:Om,skinnormal_vertex:Fm,specularmap_fragment:Bm,specularmap_pars_fragment:zm,tonemapping_fragment:Vm,tonemapping_pars_fragment:km,transmission_fragment:Hm,transmission_pars_fragment:Gm,uv_pars_fragment:Wm,uv_pars_vertex:Xm,uv_vertex:qm,worldpos_vertex:Ym,background_vert:Zm,background_frag:$m,backgroundCube_vert:Km,backgroundCube_frag:Jm,cube_vert:jm,cube_frag:Qm,depth_vert:eg,depth_frag:tg,distanceRGBA_vert:ng,distanceRGBA_frag:ig,equirect_vert:sg,equirect_frag:rg,linedashed_vert:og,linedashed_frag:ag,meshbasic_vert:cg,meshbasic_frag:lg,meshlambert_vert:ug,meshlambert_frag:hg,meshmatcap_vert:fg,meshmatcap_frag:dg,meshnormal_vert:pg,meshnormal_frag:mg,meshphong_vert:gg,meshphong_frag:_g,meshphysical_vert:xg,meshphysical_frag:yg,meshtoon_vert:vg,meshtoon_frag:bg,points_vert:Mg,points_frag:Sg,shadow_vert:Tg,shadow_frag:Ag,sprite_vert:Eg,sprite_frag:wg},ve={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Rn={basic:{uniforms:Dt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Dt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ze(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Dt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Dt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Dt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new ze(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Dt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Dt([ve.points,ve.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Dt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Dt([ve.common,ve.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Dt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Dt([ve.sprite,ve.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Dt([ve.common,ve.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Dt([ve.lights,ve.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Rn.physical={uniforms:Dt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var xa={r:0,b:0,g:0},Pi=new pn,Rg=new Ve;function Cg(s,e,t,n,i,r,o){let a=new ze(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function x(S){let v=!1,w=g(S);w===null?p(a,l):w&&w.isColor&&(p(w,1),v=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,v){let w=g(v);w&&(w.isCubeTexture||w.mapping===gr)?(u===void 0&&(u=new xt(new cs(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:Ii(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Pi.copy(v.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(Pi)),u.material.toneMapped=Ke.getTransfer(w.colorSpace)!==rt,(h!==w||f!==w.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,d=s.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new xt(new Ti(2,2),new wt({name:"BackgroundMaterial",uniforms:Ii(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(w.colorSpace)!==rt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,d=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,v){S.getRGB(xa,Gc(s)),n.buffers.color.setClear(xa.r,xa.g,xa.b,v,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:x,addToRenderList:m,dispose:T}}function Ig(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(y,P,z,G,q){let Q=!1,Y=h(G,z,P);r!==Y&&(r=Y,c(r.object)),Q=d(y,G,z,q),Q&&g(y,G,z,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,v(y,P,z,G),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function h(y,P,z){let G=z.wireframe===!0,q=n[y.id];q===void 0&&(q={},n[y.id]=q);let Q=q[P.id];Q===void 0&&(Q={},q[P.id]=Q);let Y=Q[G];return Y===void 0&&(Y=f(l()),Q[G]=Y),Y}function f(y){let P=[],z=[],G=[];for(let q=0;q<t;q++)P[q]=0,z[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:G,object:y,attributes:{},index:null}}function d(y,P,z,G){let q=r.attributes,Q=P.attributes,Y=0,de=z.getAttributes();for(let H in de)if(de[H].location>=0){let he=q[H],De=Q[H];if(De===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(De=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(De=y.instanceColor)),he===void 0||he.attribute!==De||De&&he.data!==De.data)return!0;Y++}return r.attributesNum!==Y||r.index!==G}function g(y,P,z,G){let q={},Q=P.attributes,Y=0,de=z.getAttributes();for(let H in de)if(de[H].location>=0){let he=Q[H];he===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(he=y.instanceColor));let De={};De.attribute=he,he&&he.data&&(De.data=he.data),q[H]=De,Y++}r.attributes=q,r.attributesNum=Y,r.index=G}function x(){let y=r.newAttributes;for(let P=0,z=y.length;P<z;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){let z=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;z[y]=1,G[y]===0&&(s.enableVertexAttribArray(y),G[y]=1),q[y]!==P&&(s.vertexAttribDivisor(y,P),q[y]=P)}function T(){let y=r.newAttributes,P=r.enabledAttributes;for(let z=0,G=P.length;z<G;z++)P[z]!==y[z]&&(s.disableVertexAttribArray(z),P[z]=0)}function S(y,P,z,G,q,Q,Y){Y===!0?s.vertexAttribIPointer(y,P,z,q,Q):s.vertexAttribPointer(y,P,z,G,q,Q)}function v(y,P,z,G){x();let q=G.attributes,Q=z.getAttributes(),Y=P.defaultAttributeValues;for(let de in Q){let H=Q[de];if(H.location>=0){let xe=q[de];if(xe===void 0&&(de==="instanceMatrix"&&y.instanceMatrix&&(xe=y.instanceMatrix),de==="instanceColor"&&y.instanceColor&&(xe=y.instanceColor)),xe!==void 0){let he=xe.normalized,De=xe.itemSize,Ge=e.get(xe);if(Ge===void 0)continue;let tt=Ge.buffer,et=Ge.type,je=Ge.bytesPerElement,$=et===s.INT||et===s.UNSIGNED_INT||xe.gpuType===Fo;if(xe.isInterleavedBufferAttribute){let ie=xe.data,Re=ie.stride,Z=xe.offset;if(ie.isInstancedInterleavedBuffer){for(let te=0;te<H.locationSize;te++)p(H.location+te,ie.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let te=0;te<H.locationSize;te++)m(H.location+te);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let te=0;te<H.locationSize;te++)S(H.location+te,De/H.locationSize,et,he,Re*je,(Z+De/H.locationSize*te)*je,$)}else{if(xe.isInstancedBufferAttribute){for(let ie=0;ie<H.locationSize;ie++)p(H.location+ie,xe.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let ie=0;ie<H.locationSize;ie++)m(H.location+ie);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let ie=0;ie<H.locationSize;ie++)S(H.location+ie,De/H.locationSize,et,he,De*je,De/H.locationSize*ie*je,$)}}else if(Y!==void 0){let he=Y[de];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(H.location,he);break;case 3:s.vertexAttrib3fv(H.location,he);break;case 4:s.vertexAttrib4fv(H.location,he);break;default:s.vertexAttrib1fv(H.location,he)}}}}T()}function w(){D();for(let y in n){let P=n[y];for(let z in P){let G=P[z];for(let q in G)u(G[q].object),delete G[q];delete P[z]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let z in P){let G=P[z];for(let q in G)u(G[q].object),delete G[q];delete P[z]}delete n[y.id]}function C(y){for(let P in n){let z=n[P];if(z[y.id]===void 0)continue;let G=z[y.id];for(let q in G)u(G[q].object),delete G[q];delete z[y.id]}}function D(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function Pg(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Kt&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let D=C===bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==_n&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==tn&&!D)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:w,maxSamples:R}}function Dg(s){let e=this,t=null,n=0,i=!1,r=!1,o=new yn,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let T=r?0:n,S=T*4,v=p.clippingState||null;l.value=v,v=u(g,f,S,d);for(let w=0;w!==S;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=d;S!==x;++S,v+=4)o.copy(h[S]).applyMatrix4(T,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Ug(s){let e=new WeakMap;function t(o,a){return a===Uo?o.mapping=wi:a===No&&(o.mapping=Ri),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Uo||a===No)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new fo(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Es=4,zh=[.125,.215,.35,.446,.526,.582],Ui=20,Yc=new Ei,Vh=new ze,Zc=null,$c=0,Kc=0,Jc=!1,Di=(1+Math.sqrt(5))/2,As=1/Di,kh=[new I(-Di,As,0),new I(Di,As,0),new I(-As,0,Di),new I(As,0,Di),new I(0,Di,-As),new I(0,Di,As),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Ng=new I,ba=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ng}=r;Zc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zc,$c,Kc),this._renderer.xr.enabled=Jc,e.scissorTest=!1,ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wi||e.mapping===Ri?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ot,minFilter:Ot,generateMipmaps:!1,type:bs,format:Kt,colorSpace:It,depthBuffer:!1},i=Hh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(r)),this._blurMaterial=Fg(r,e,t)}return i}_compileMaterial(e){let t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,Yc)}_sceneToCubeUV(e,t,n,i,r){let l=new vt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Vh),h.toneMapping=Yn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let x=new $t({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),m=new xt(new cs,x),p=!1,T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,p=!0):(x.color.copy(Vh),p=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):v===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));let w=this._cubeSize;ya(i,v*w,S>2?w:0,w,w),h.setRenderTarget(i),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===wi||e.mapping===Ri;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ya(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Yc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kh[(i-r-1)%kh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new xt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ui-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);let p=[],T=0;for(let C=0;C<Ui;++C){let D=C/x,M=Math.exp(-D*D/2);p.push(M),C===0?T+=M:C<m&&(T+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let v=this._sizeLods[i],w=3*v*(i>S-Es?i-S+Es:0),R=4*(this._cubeSize-v);ya(t,w,R,3*v,2*v),l.setRenderTarget(t),l.render(h,Yc)}};function Og(s){let e=[],t=[],n=[],i=s,r=s-Es+1+zh.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Es?l=zh[o-s+Es-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,T=new Float32Array(x*g*d),S=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let R=0;R<d;R++){let C=R%3*2/3-1,D=R>2?0:-1,M=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];T.set(M,x*g*R),S.set(f,m*g*R);let y=[R,R,R,R,R,R];v.set(y,p*g*R)}let w=new _t;w.setAttribute("position",new lt(T,x)),w.setAttribute("uv",new lt(S,m)),w.setAttribute("faceIndex",new lt(v,p)),e.push(w),i>Es&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Hh(s,e,t){let n=new Yt(s,e,t);return n.texture.mapping=gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ya(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Fg(s,e,t){let n=new Float32Array(Ui),i=new I(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Gh(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Wh(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function al(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Bg(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Uo||l===No,u=l===wi||l===Ri;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ba(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new ba(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function zg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&rs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Vg(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let T=d.array;x=d.version;for(let S=0,v=T.length;S<v;S+=3){let w=T[S+0],R=T[S+1],C=T[S+2];f.push(w,R,R,C,C,w)}}else if(g!==void 0){let T=g.array;x=g.version;for(let S=0,v=T.length/3-1;S<v;S+=3){let w=S+0,R=S+1,C=S+2;f.push(w,R,R,C,C,w)}}else return;let m=new(Hc(f)?Ks:$s)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function kg(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let T=0;T<g;T++)p+=d[T]*x[T];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Hg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Gg(s,e,t){let n=new WeakMap,i=new Je;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let R=new Float32Array(v*w*4*h),C=new Ys(R,v,w,h);C.type=tn,C.needsUpdate=!0;let D=S*4;for(let y=0;y<h;y++){let P=m[y],z=p[y],G=T[y],q=v*w*4*y;for(let Q=0;Q<P.count;Q++){let Y=Q*D;d===!0&&(i.fromBufferAttribute(P,Q),R[q+Y+0]=i.x,R[q+Y+1]=i.y,R[q+Y+2]=i.z,R[q+Y+3]=0),g===!0&&(i.fromBufferAttribute(z,Q),R[q+Y+4]=i.x,R[q+Y+5]=i.y,R[q+Y+6]=i.z,R[q+Y+7]=0),x===!0&&(i.fromBufferAttribute(G,Q),R[q+Y+8]=i.x,R[q+Y+9]=i.y,R[q+Y+10]=i.z,R[q+Y+11]=G.itemSize===4?i.w:1)}}f={count:h,texture:C,size:new We(v,w)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Wg(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var uf=new Et,Xh=new ir(1,1),hf=new Ys,ff=new uo,df=new Js,qh=[],Yh=[],Zh=new Float32Array(16),$h=new Float32Array(9),Kh=new Float32Array(4);function Rs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=qh[i];if(r===void 0&&(r=new Float32Array(i),qh[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function St(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Tt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Sa(s,e){let t=Yh[e];t===void 0&&(t=new Int32Array(e),Yh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Xg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function qg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2fv(this.addr,e),Tt(t,e)}}function Yg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;s.uniform3fv(this.addr,e),Tt(t,e)}}function Zg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4fv(this.addr,e),Tt(t,e)}}function $g(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,n))return;Kh.set(n),s.uniformMatrix2fv(this.addr,!1,Kh),Tt(t,n)}}function Kg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,n))return;$h.set(n),s.uniformMatrix3fv(this.addr,!1,$h),Tt(t,n)}}function Jg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,n))return;Zh.set(n),s.uniformMatrix4fv(this.addr,!1,Zh),Tt(t,n)}}function jg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Qg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2iv(this.addr,e),Tt(t,e)}}function e0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3iv(this.addr,e),Tt(t,e)}}function t0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4iv(this.addr,e),Tt(t,e)}}function n0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function i0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2uiv(this.addr,e),Tt(t,e)}}function s0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3uiv(this.addr,e),Tt(t,e)}}function r0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4uiv(this.addr,e),Tt(t,e)}}function o0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Xh.compareFunction=Bc,r=Xh):r=uf,t.setTexture2D(e||r,i)}function a0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ff,i)}function c0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||df,i)}function l0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||hf,i)}function u0(s){switch(s){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return Zg;case 35674:return $g;case 35675:return Kg;case 35676:return Jg;case 5124:case 35670:return jg;case 35667:case 35671:return Qg;case 35668:case 35672:return e0;case 35669:case 35673:return t0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return l0}}function h0(s,e){s.uniform1fv(this.addr,e)}function f0(s,e){let t=Rs(e,this.size,2);s.uniform2fv(this.addr,t)}function d0(s,e){let t=Rs(e,this.size,3);s.uniform3fv(this.addr,t)}function p0(s,e){let t=Rs(e,this.size,4);s.uniform4fv(this.addr,t)}function m0(s,e){let t=Rs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function g0(s,e){let t=Rs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function _0(s,e){let t=Rs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function x0(s,e){s.uniform1iv(this.addr,e)}function y0(s,e){s.uniform2iv(this.addr,e)}function v0(s,e){s.uniform3iv(this.addr,e)}function b0(s,e){s.uniform4iv(this.addr,e)}function M0(s,e){s.uniform1uiv(this.addr,e)}function S0(s,e){s.uniform2uiv(this.addr,e)}function T0(s,e){s.uniform3uiv(this.addr,e)}function A0(s,e){s.uniform4uiv(this.addr,e)}function E0(s,e,t){let n=this.cache,i=e.length,r=Sa(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||uf,r[o])}function w0(s,e,t){let n=this.cache,i=e.length,r=Sa(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||ff,r[o])}function R0(s,e,t){let n=this.cache,i=e.length,r=Sa(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||df,r[o])}function C0(s,e,t){let n=this.cache,i=e.length,r=Sa(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||hf,r[o])}function I0(s){switch(s){case 5126:return h0;case 35664:return f0;case 35665:return d0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return _0;case 5124:case 35670:return x0;case 35667:case 35671:return y0;case 35668:case 35672:return v0;case 35669:case 35673:return b0;case 5125:return M0;case 36294:return S0;case 36295:return T0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return C0}}var Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u0(t.type)}},el=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I0(t.type)}},tl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},jc=/(\w+)(\])?(\[|\.)?/g;function Jh(s,e){s.seq.push(e),s.map[e.id]=e}function P0(s,e,t){let n=s.name,i=n.length;for(jc.lastIndex=0;;){let r=jc.exec(n),o=jc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Jh(t,c===void 0?new Qc(a,s,e):new el(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new tl(a),Jh(t,h)),t=h}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);P0(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function jh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var L0=37297,D0=0;function U0(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Qh=new He;function N0(s){Ke._getMatrix(Qh,Ke.workingColorSpace,s);let e=`mat3( ${Qh.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case Xs:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ef(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+U0(s.getShaderSource(e),a)}else return r}function O0(s,e){let t=N0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function F0(s,e){let t;switch(e){case ph:t="Linear";break;case mh:t="Reinhard";break;case gh:t="Cineon";break;case _h:t="ACESFilmic";break;case yh:t="AgX";break;case vh:t="Neutral";break;case xh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var va=new I;function B0(){Ke.getLuminanceCoefficients(va);let s=va.x.toFixed(4),e=va.y.toFixed(4),t=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function V0(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function k0(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Mr(s){return s!==""}function tf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H0=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(s){return s.replace(H0,W0)}var G0=new Map;function W0(s,e){let t=Xe[e];if(t===void 0){let n=G0.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nl(t)}var X0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(s){return s.replace(X0,q0)}function q0(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function rf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Y0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Tc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Yu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===En&&(e="SHADOWMAP_TYPE_VSM"),e}function Z0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case wi:case Ri:e="ENVMAP_TYPE_CUBE";break;case gr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $0(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ri&&(e="ENVMAP_MODE_REFRACTION"),e}function K0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case wc:e="ENVMAP_BLENDING_MULTIPLY";break;case fh:e="ENVMAP_BLENDING_MIX";break;case dh:e="ENVMAP_BLENDING_ADD";break}return e}function J0(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function j0(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Y0(t),c=Z0(t),u=$0(t),h=K0(t),f=J0(t),d=z0(t),g=V0(r),x=i.createProgram(),m,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mr).join(`
`),p.length>0&&(p+=`
`)):(m=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),p=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Yn?F0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,O0("linearToOutputTexel",t.outputColorSpace),B0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),o=nl(o),o=tf(o,t),o=nf(o,t),a=nl(a),a=tf(a,t),a=nf(a,t),o=sf(o),a=sf(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=T+m+o,v=T+p+a,w=jh(i,i.VERTEX_SHADER,S),R=jh(i,i.FRAGMENT_SHADER,v);i.attachShader(x,w),i.attachShader(x,R),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(P){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(x)||"",G=i.getShaderInfoLog(w)||"",q=i.getShaderInfoLog(R)||"",Q=z.trim(),Y=G.trim(),de=q.trim(),H=!0,xe=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,R);else{let he=ef(i,w,"vertex"),De=ef(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Q+`
`+he+`
`+De)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(Y===""||de==="")&&(xe=!1);xe&&(P.diagnostics={runnable:H,programLog:Q,vertexShader:{log:Y,prefix:m},fragmentShader:{log:de,prefix:p}})}i.deleteShader(w),i.deleteShader(R),D=new ws(i,x),M=k0(i,x)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,L0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=R,this}var Q0=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sl(e),t.set(e,n)),n}},sl=class{constructor(e){this.id=Q0++,this.code=e,this.usedTimes=0}};function e_(s,e,t,n,i,r,o){let a=new as,l=new il,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,P,z,G){let q=z.fog,Q=G.geometry,Y=M.isMeshStandardMaterial?z.environment:null,de=(M.isMeshStandardMaterial?t:e).get(M.envMap||Y),H=de&&de.mapping===gr?de.image.height:null,xe=g[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let he=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,De=he!==void 0?he.length:0,Ge=0;Q.morphAttributes.position!==void 0&&(Ge=1),Q.morphAttributes.normal!==void 0&&(Ge=2),Q.morphAttributes.color!==void 0&&(Ge=3);let tt,et,je,$;if(xe){let nt=Rn[xe];tt=nt.vertexShader,et=nt.fragmentShader}else tt=M.vertexShader,et=M.fragmentShader,l.update(M),je=l.getVertexShaderID(M),$=l.getFragmentShaderID(M);let ie=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),Z=G.isInstancedMesh===!0,te=G.isBatchedMesh===!0,ne=!!M.map,ce=!!M.matcap,A=!!de,Te=!!M.aoMap,pe=!!M.lightMap,se=!!M.bumpMap,X=!!M.normalMap,ye=!!M.displacementMap,K=!!M.emissiveMap,re=!!M.metalnessMap,ge=!!M.roughnessMap,Ee=M.anisotropy>0,E=M.clearcoat>0,_=M.dispersion>0,U=M.iridescence>0,B=M.sheen>0,W=M.transmission>0,F=Ee&&!!M.anisotropyMap,le=E&&!!M.clearcoatMap,J=E&&!!M.clearcoatNormalMap,Se=E&&!!M.clearcoatRoughnessMap,be=U&&!!M.iridescenceMap,ee=U&&!!M.iridescenceThicknessMap,fe=B&&!!M.sheenColorMap,Ie=B&&!!M.sheenRoughnessMap,Ae=!!M.specularMap,me=!!M.specularColorMap,Ne=!!M.specularIntensityMap,L=W&&!!M.transmissionMap,oe=W&&!!M.thicknessMap,_e=!!M.gradientMap,Ce=!!M.alphaMap,ae=M.alphaTest>0,j=!!M.alphaHash,Le=!!M.extensions,ke=Yn;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ke=s.toneMapping);let ut={shaderID:xe,shaderType:M.type,shaderName:M.name,vertexShader:tt,fragmentShader:et,defines:M.defines,customVertexShaderID:je,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:te,batchingColor:te&&G._colorsTexture!==null,instancing:Z,instancingColor:Z&&G.instanceColor!==null,instancingMorph:Z&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:It,alphaToCoverage:!!M.alphaToCoverage,map:ne,matcap:ce,envMap:A,envMapMode:A&&de.mapping,envMapCubeUVHeight:H,aoMap:Te,lightMap:pe,bumpMap:se,normalMap:X,displacementMap:f&&ye,emissiveMap:K,normalMapObjectSpace:X&&M.normalMapType===Ah,normalMapTangentSpace:X&&M.normalMapType===Fc,metalnessMap:re,roughnessMap:ge,anisotropy:Ee,anisotropyMap:F,clearcoat:E,clearcoatMap:le,clearcoatNormalMap:J,clearcoatRoughnessMap:Se,dispersion:_,iridescence:U,iridescenceMap:be,iridescenceThicknessMap:ee,sheen:B,sheenColorMap:fe,sheenRoughnessMap:Ie,specularMap:Ae,specularColorMap:me,specularIntensityMap:Ne,transmission:W,transmissionMap:L,thicknessMap:oe,gradientMap:_e,opaque:M.transparent===!1&&M.blending===mi&&M.alphaToCoverage===!1,alphaMap:Ce,alphaTest:ae,alphaHash:j,combine:M.combine,mapUv:ne&&x(M.map.channel),aoMapUv:Te&&x(M.aoMap.channel),lightMapUv:pe&&x(M.lightMap.channel),bumpMapUv:se&&x(M.bumpMap.channel),normalMapUv:X&&x(M.normalMap.channel),displacementMapUv:ye&&x(M.displacementMap.channel),emissiveMapUv:K&&x(M.emissiveMap.channel),metalnessMapUv:re&&x(M.metalnessMap.channel),roughnessMapUv:ge&&x(M.roughnessMap.channel),anisotropyMapUv:F&&x(M.anisotropyMap.channel),clearcoatMapUv:le&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:J&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&x(M.sheenRoughnessMap.channel),specularMapUv:Ae&&x(M.specularMap.channel),specularColorMapUv:me&&x(M.specularColorMap.channel),specularIntensityMapUv:Ne&&x(M.specularIntensityMap.channel),transmissionMapUv:L&&x(M.transmissionMap.channel),thicknessMapUv:oe&&x(M.thicknessMap.channel),alphaMapUv:Ce&&x(M.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(X||Ee),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Q.attributes.uv&&(ne||Ce),fog:!!q,useFog:M.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Re,skinning:G.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:Ge,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ke,decodeVideoTexture:ne&&M.map.isVideoTexture===!0&&Ke.getTransfer(M.map.colorSpace)===rt,decodeVideoTextureEmissive:K&&M.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(M.emissiveMap.colorSpace)===rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Rt,flipSided:M.side===Ft,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Le&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&M.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function p(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)y.push(P),y.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(T(y,M),S(y,M),y.push(s.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function T(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function S(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let y=g[M.type],P;if(y){let z=Rn[y];P=Oh.clone(z.uniforms)}else P=M.uniforms;return P}function w(M,y){let P;for(let z=0,G=u.length;z<G;z++){let q=u[z];if(q.cacheKey===y){P=q,++P.usedTimes;break}}return P===void 0&&(P=new j0(s,y,M,r),u.push(P)),P}function R(M){if(--M.usedTimes===0){let y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function C(M){l.remove(M)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:R,releaseShaderCache:C,programs:u,dispose:D}}function t_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function n_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function of(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function af(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,g,x,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||n_),n.length>1&&n.sort(f||of),i.length>1&&i.sort(f||of)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function i_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new af,s.set(n,[o])):i>=r.length?(o=new af,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function s_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ze};break;case"SpotLight":t={position:new I,direction:new I,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function r_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var o_=0;function a_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function c_(s){let e=new s_,t=r_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,r=new Ve,o=new Ve;function a(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,T=0,S=0,v=0,w=0,R=0,C=0;c.sort(a_);for(let M=0,y=c.length;M<y;M++){let P=c[M],z=P.color,G=P.intensity,q=P.distance,Q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=z.r*G,h+=z.g*G,f+=z.b*G;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],G);C++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let de=P.shadow,H=t.get(P);H.shadowIntensity=de.intensity,H.shadowBias=de.bias,H.shadowNormalBias=de.normalBias,H.shadowRadius=de.radius,H.shadowMapSize=de.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=Q,n.directionalShadowMatrix[d]=P.shadow.matrix,T++}n.directional[d]=Y,d++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(z).multiplyScalar(G),Y.distance=q,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[x]=Y;let de=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,de.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[x]=de.matrix,P.castShadow){let H=t.get(P);H.shadowIntensity=de.intensity,H.shadowBias=de.bias,H.shadowNormalBias=de.normalBias,H.shadowRadius=de.radius,H.shadowMapSize=de.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=Q,v++}x++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(z).multiplyScalar(G),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=Y,m++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let de=P.shadow,H=t.get(P);H.shadowIntensity=de.intensity,H.shadowBias=de.bias,H.shadowNormalBias=de.normalBias,H.shadowRadius=de.radius,H.shadowMapSize=de.mapSize,H.shadowCameraNear=de.camera.near,H.shadowCameraFar=de.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=Y,g++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(G),Y.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[p]=Y,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==T||D.numPointShadows!==S||D.numSpotShadows!==v||D.numSpotMaps!==w||D.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,D.directionalLength=d,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=T,D.numPointShadows=S,D.numSpotShadows=v,D.numSpotMaps=w,D.numLightProbes=C,n.version=o_++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let S=c[p];if(S.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),h++}else if(S.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function cf(s){let e=new c_(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function l_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new cf(s),e.set(i,[a])):r>=o.length?(a=new cf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function f_(s,e,t){let n=new ds,i=new We,r=new We,o=new Je,a=new xo({depthPacking:Th}),l=new yo,c={},u=t.maxTextureSize,h={[fn]:Ft,[Ft]:fn,[Rt]:Rt},f=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:u_,fragmentShader:h_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tc;let p=this.type;this.render=function(R,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let M=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),z=s.state;z.setBlending(qn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let G=p!==En&&this.type===En,q=p===En&&this.type!==En;for(let Q=0,Y=R.length;Q<Y;Q++){let de=R[Q],H=de.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",de,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let xe=H.getFrameExtents();if(i.multiply(xe),r.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/xe.x),i.x=r.x*xe.x,H.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/xe.y),i.y=r.y*xe.y,H.mapSize.y=r.y)),H.map===null||G===!0||q===!0){let De=this.type!==En?{minFilter:Ct,magFilter:Ct}:{};H.map!==null&&H.map.dispose(),H.map=new Yt(i.x,i.y,De),H.map.texture.name=de.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let he=H.getViewportCount();for(let De=0;De<he;De++){let Ge=H.getViewport(De);o.set(r.x*Ge.x,r.y*Ge.y,r.x*Ge.z,r.y*Ge.w),z.viewport(o),H.updateMatrices(de,De),n=H.getFrustum(),v(C,D,H.camera,de,this.type)}H.isPointLightShadow!==!0&&this.type===En&&T(H,D),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,y,P)};function T(R,C){let D=e.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Yt(i.x,i.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(C,null,D,f,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(C,null,D,d,x,null)}function S(R,C,D,M){let y=null,P=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)y=P;else if(y=D.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let z=y.uuid,G=C.uuid,q=c[z];q===void 0&&(q={},c[z]=q);let Q=q[G];Q===void 0&&(Q=y.clone(),q[G]=Q,C.addEventListener("dispose",w)),y=Q}if(y.visible=C.visible,y.wireframe=C.wireframe,M===En?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:h[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let z=s.properties.get(y);z.light=D}return y}function v(R,C,D,M,y){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===En)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let G=e.update(R),q=R.material;if(Array.isArray(q)){let Q=G.groups;for(let Y=0,de=Q.length;Y<de;Y++){let H=Q[Y],xe=q[H.materialIndex];if(xe&&xe.visible){let he=S(R,xe,M,y);R.onBeforeShadow(s,R,C,D,G,he,H),s.renderBufferDirect(D,null,G,he,R,H),R.onAfterShadow(s,R,C,D,G,he,H)}}}else if(q.visible){let Q=S(R,q,M,y);R.onBeforeShadow(s,R,C,D,G,Q,null),s.renderBufferDirect(D,null,G,Q,R,null),R.onAfterShadow(s,R,C,D,G,Q,null)}}let z=R.children;for(let G=0,q=z.length;G<q;G++)v(z[G],C,D,M,y)}function w(R){R.target.removeEventListener("dispose",w);for(let D in c){let M=c[D],y=R.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var d_={[wo]:Ro,[Co]:Lo,[Io]:Do,[gi]:Po,[Ro]:wo,[Lo]:Co,[Do]:Io,[Po]:gi};function p_(s,e){function t(){let L=!1,oe=new Je,_e=null,Ce=new Je(0,0,0,0);return{setMask:function(ae){_e!==ae&&!L&&(s.colorMask(ae,ae,ae,ae),_e=ae)},setLocked:function(ae){L=ae},setClear:function(ae,j,Le,ke,ut){ut===!0&&(ae*=ke,j*=ke,Le*=ke),oe.set(ae,j,Le,ke),Ce.equals(oe)===!1&&(s.clearColor(ae,j,Le,ke),Ce.copy(oe))},reset:function(){L=!1,_e=null,Ce.set(-1,0,0,0)}}}function n(){let L=!1,oe=!1,_e=null,Ce=null,ae=null;return{setReversed:function(j){if(oe!==j){let Le=e.get("EXT_clip_control");j?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),oe=j;let ke=ae;ae=null,this.setClear(ke)}},getReversed:function(){return oe},setTest:function(j){j?ie(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(j){_e!==j&&!L&&(s.depthMask(j),_e=j)},setFunc:function(j){if(oe&&(j=d_[j]),Ce!==j){switch(j){case wo:s.depthFunc(s.NEVER);break;case Ro:s.depthFunc(s.ALWAYS);break;case Co:s.depthFunc(s.LESS);break;case gi:s.depthFunc(s.LEQUAL);break;case Io:s.depthFunc(s.EQUAL);break;case Po:s.depthFunc(s.GEQUAL);break;case Lo:s.depthFunc(s.GREATER);break;case Do:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ce=j}},setLocked:function(j){L=j},setClear:function(j){ae!==j&&(oe&&(j=1-j),s.clearDepth(j),ae=j)},reset:function(){L=!1,_e=null,Ce=null,ae=null,oe=!1}}}function i(){let L=!1,oe=null,_e=null,Ce=null,ae=null,j=null,Le=null,ke=null,ut=null;return{setTest:function(nt){L||(nt?ie(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(nt){oe!==nt&&!L&&(s.stencilMask(nt),oe=nt)},setFunc:function(nt,Ln,xn){(_e!==nt||Ce!==Ln||ae!==xn)&&(s.stencilFunc(nt,Ln,xn),_e=nt,Ce=Ln,ae=xn)},setOp:function(nt,Ln,xn){(j!==nt||Le!==Ln||ke!==xn)&&(s.stencilOp(nt,Ln,xn),j=nt,Le=Ln,ke=xn)},setLocked:function(nt){L=nt},setClear:function(nt){ut!==nt&&(s.clearStencil(nt),ut=nt)},reset:function(){L=!1,oe=null,_e=null,Ce=null,ae=null,j=null,Le=null,ke=null,ut=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,T=null,S=null,v=null,w=null,R=null,C=new ze(0,0,0),D=0,M=!1,y=null,P=null,z=null,G=null,q=null,Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,de=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(H)[1]),Y=de>=1):H.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),Y=de>=2);let xe=null,he={},De=s.getParameter(s.SCISSOR_BOX),Ge=s.getParameter(s.VIEWPORT),tt=new Je().fromArray(De),et=new Je().fromArray(Ge);function je(L,oe,_e,Ce){let ae=new Uint8Array(4),j=s.createTexture();s.bindTexture(L,j),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<_e;Le++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,ae):s.texImage2D(oe+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ae);return j}let $={};$[s.TEXTURE_2D]=je(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=je(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=je(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=je(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(s.DEPTH_TEST),o.setFunc(gi),se(!1),X(Sc),ie(s.CULL_FACE),Te(qn);function ie(L){u[L]!==!0&&(s.enable(L),u[L]=!0)}function Re(L){u[L]!==!1&&(s.disable(L),u[L]=!1)}function Z(L,oe){return h[L]!==oe?(s.bindFramebuffer(L,oe),h[L]=oe,L===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=oe),L===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=oe),!0):!1}function te(L,oe){let _e=d,Ce=!1;if(L){_e=f.get(oe),_e===void 0&&(_e=[],f.set(oe,_e));let ae=L.textures;if(_e.length!==ae.length||_e[0]!==s.COLOR_ATTACHMENT0){for(let j=0,Le=ae.length;j<Le;j++)_e[j]=s.COLOR_ATTACHMENT0+j;_e.length=ae.length,Ce=!0}}else _e[0]!==s.BACK&&(_e[0]=s.BACK,Ce=!0);Ce&&s.drawBuffers(_e)}function ne(L){return g!==L?(s.useProgram(L),g=L,!0):!1}let ce={[si]:s.FUNC_ADD,[$u]:s.FUNC_SUBTRACT,[Ku]:s.FUNC_REVERSE_SUBTRACT};ce[Ju]=s.MIN,ce[ju]=s.MAX;let A={[Qu]:s.ZERO,[eh]:s.ONE,[th]:s.SRC_COLOR,[ro]:s.SRC_ALPHA,[ah]:s.SRC_ALPHA_SATURATE,[rh]:s.DST_COLOR,[ih]:s.DST_ALPHA,[nh]:s.ONE_MINUS_SRC_COLOR,[oo]:s.ONE_MINUS_SRC_ALPHA,[oh]:s.ONE_MINUS_DST_COLOR,[sh]:s.ONE_MINUS_DST_ALPHA,[ch]:s.CONSTANT_COLOR,[lh]:s.ONE_MINUS_CONSTANT_COLOR,[uh]:s.CONSTANT_ALPHA,[hh]:s.ONE_MINUS_CONSTANT_ALPHA};function Te(L,oe,_e,Ce,ae,j,Le,ke,ut,nt){if(L===qn){x===!0&&(Re(s.BLEND),x=!1);return}if(x===!1&&(ie(s.BLEND),x=!0),L!==Zu){if(L!==m||nt!==M){if((p!==si||v!==si)&&(s.blendEquation(s.FUNC_ADD),p=si,v=si),nt)switch(L){case mi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mr:s.blendFunc(s.ONE,s.ONE);break;case Ac:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ec:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case mi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ac:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,S=null,w=null,R=null,C.set(0,0,0),D=0,m=L,M=nt}return}ae=ae||oe,j=j||_e,Le=Le||Ce,(oe!==p||ae!==v)&&(s.blendEquationSeparate(ce[oe],ce[ae]),p=oe,v=ae),(_e!==T||Ce!==S||j!==w||Le!==R)&&(s.blendFuncSeparate(A[_e],A[Ce],A[j],A[Le]),T=_e,S=Ce,w=j,R=Le),(ke.equals(C)===!1||ut!==D)&&(s.blendColor(ke.r,ke.g,ke.b,ut),C.copy(ke),D=ut),m=L,M=!1}function pe(L,oe){L.side===Rt?Re(s.CULL_FACE):ie(s.CULL_FACE);let _e=L.side===Ft;oe&&(_e=!_e),se(_e),L.blending===mi&&L.transparent===!1?Te(qn):Te(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let Ce=L.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),K(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function se(L){y!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),y=L)}function X(L){L!==Xu?(ie(s.CULL_FACE),L!==P&&(L===Sc?s.cullFace(s.BACK):L===qu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),P=L}function ye(L){L!==z&&(Y&&s.lineWidth(L),z=L)}function K(L,oe,_e){L?(ie(s.POLYGON_OFFSET_FILL),(G!==oe||q!==_e)&&(s.polygonOffset(oe,_e),G=oe,q=_e)):Re(s.POLYGON_OFFSET_FILL)}function re(L){L?ie(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function ge(L){L===void 0&&(L=s.TEXTURE0+Q-1),xe!==L&&(s.activeTexture(L),xe=L)}function Ee(L,oe,_e){_e===void 0&&(xe===null?_e=s.TEXTURE0+Q-1:_e=xe);let Ce=he[_e];Ce===void 0&&(Ce={type:void 0,texture:void 0},he[_e]=Ce),(Ce.type!==L||Ce.texture!==oe)&&(xe!==_e&&(s.activeTexture(_e),xe=_e),s.bindTexture(L,oe||$[L]),Ce.type=L,Ce.texture=oe)}function E(){let L=he[xe];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _(){try{s.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function U(){try{s.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function B(){try{s.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{s.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function F(){try{s.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(){try{s.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{s.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{s.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{s.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{s.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(L){tt.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),tt.copy(L))}function Ie(L){et.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),et.copy(L))}function Ae(L,oe){let _e=c.get(oe);_e===void 0&&(_e=new WeakMap,c.set(oe,_e));let Ce=_e.get(L);Ce===void 0&&(Ce=s.getUniformBlockIndex(oe,L.name),_e.set(L,Ce))}function me(L,oe){let Ce=c.get(oe).get(L);l.get(oe)!==Ce&&(s.uniformBlockBinding(oe,Ce,L.__bindingPointIndex),l.set(oe,Ce))}function Ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},xe=null,he={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,T=null,S=null,v=null,w=null,R=null,C=new ze(0,0,0),D=0,M=!1,y=null,P=null,z=null,G=null,q=null,tt.set(0,0,s.canvas.width,s.canvas.height),et.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:Re,bindFramebuffer:Z,drawBuffers:te,useProgram:ne,setBlending:Te,setMaterial:pe,setFlipSided:se,setCullFace:X,setLineWidth:ye,setPolygonOffset:K,setScissorTest:re,activeTexture:ge,bindTexture:Ee,unbindTexture:E,compressedTexImage2D:_,compressedTexImage3D:U,texImage2D:be,texImage3D:ee,updateUBOMapping:Ae,uniformBlockBinding:me,texStorage2D:J,texStorage3D:Se,texSubImage2D:B,texSubImage3D:W,compressedTexSubImage2D:F,compressedTexSubImage3D:le,scissor:fe,viewport:Ie,reset:Ne}}function m_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return d?new OffscreenCanvas(E,_):ss("canvas")}function x(E,_,U){let B=1,W=Ee(E);if((W.width>U||W.height>U)&&(B=U/Math.max(W.width,W.height)),B<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let F=Math.floor(B*W.width),le=Math.floor(B*W.height);h===void 0&&(h=g(F,le));let J=_?g(F,le):h;return J.width=F,J.height=le,J.getContext("2d").drawImage(E,0,0,F,le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+F+"x"+le+")."),J}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(E,_,U,B,W=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let F=_;if(_===s.RED&&(U===s.FLOAT&&(F=s.R32F),U===s.HALF_FLOAT&&(F=s.R16F),U===s.UNSIGNED_BYTE&&(F=s.R8)),_===s.RED_INTEGER&&(U===s.UNSIGNED_BYTE&&(F=s.R8UI),U===s.UNSIGNED_SHORT&&(F=s.R16UI),U===s.UNSIGNED_INT&&(F=s.R32UI),U===s.BYTE&&(F=s.R8I),U===s.SHORT&&(F=s.R16I),U===s.INT&&(F=s.R32I)),_===s.RG&&(U===s.FLOAT&&(F=s.RG32F),U===s.HALF_FLOAT&&(F=s.RG16F),U===s.UNSIGNED_BYTE&&(F=s.RG8)),_===s.RG_INTEGER&&(U===s.UNSIGNED_BYTE&&(F=s.RG8UI),U===s.UNSIGNED_SHORT&&(F=s.RG16UI),U===s.UNSIGNED_INT&&(F=s.RG32UI),U===s.BYTE&&(F=s.RG8I),U===s.SHORT&&(F=s.RG16I),U===s.INT&&(F=s.RG32I)),_===s.RGB_INTEGER&&(U===s.UNSIGNED_BYTE&&(F=s.RGB8UI),U===s.UNSIGNED_SHORT&&(F=s.RGB16UI),U===s.UNSIGNED_INT&&(F=s.RGB32UI),U===s.BYTE&&(F=s.RGB8I),U===s.SHORT&&(F=s.RGB16I),U===s.INT&&(F=s.RGB32I)),_===s.RGBA_INTEGER&&(U===s.UNSIGNED_BYTE&&(F=s.RGBA8UI),U===s.UNSIGNED_SHORT&&(F=s.RGBA16UI),U===s.UNSIGNED_INT&&(F=s.RGBA32UI),U===s.BYTE&&(F=s.RGBA8I),U===s.SHORT&&(F=s.RGBA16I),U===s.INT&&(F=s.RGBA32I)),_===s.RGB&&(U===s.UNSIGNED_INT_5_9_9_9_REV&&(F=s.RGB9_E5),U===s.UNSIGNED_INT_10F_11F_11F_REV&&(F=s.R11F_G11F_B10F)),_===s.RGBA){let le=W?Xs:Ke.getTransfer(B);U===s.FLOAT&&(F=s.RGBA32F),U===s.HALF_FLOAT&&(F=s.RGBA16F),U===s.UNSIGNED_BYTE&&(F=le===rt?s.SRGB8_ALPHA8:s.RGBA8),U===s.UNSIGNED_SHORT_4_4_4_4&&(F=s.RGBA4),U===s.UNSIGNED_SHORT_5_5_5_1&&(F=s.RGB5_A1)}return(F===s.R16F||F===s.R32F||F===s.RG16F||F===s.RG32F||F===s.RGBA16F||F===s.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function v(E,_){let U;return E?_===null||_===oi||_===Ms?U=s.DEPTH24_STENCIL8:_===tn?U=s.DEPTH32F_STENCIL8:_===vs&&(U=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===oi||_===Ms?U=s.DEPTH_COMPONENT24:_===tn?U=s.DEPTH_COMPONENT32F:_===vs&&(U=s.DEPTH_COMPONENT16),U}function w(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ct&&E.minFilter!==Ot?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function R(E){let _=E.target;_.removeEventListener("dispose",R),D(_),_.isVideoTexture&&u.delete(_)}function C(E){let _=E.target;_.removeEventListener("dispose",C),y(_)}function D(E){let _=n.get(E);if(_.__webglInit===void 0)return;let U=E.source,B=f.get(U);if(B){let W=B[_.__cacheKey];W.usedTimes--,W.usedTimes===0&&M(E),Object.keys(B).length===0&&f.delete(U)}n.remove(E)}function M(E){let _=n.get(E);s.deleteTexture(_.__webglTexture);let U=E.source,B=f.get(U);delete B[_.__cacheKey],o.memory.textures--}function y(E){let _=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(_.__webglFramebuffer[B]))for(let W=0;W<_.__webglFramebuffer[B].length;W++)s.deleteFramebuffer(_.__webglFramebuffer[B][W]);else s.deleteFramebuffer(_.__webglFramebuffer[B]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[B])}else{if(Array.isArray(_.__webglFramebuffer))for(let B=0;B<_.__webglFramebuffer.length;B++)s.deleteFramebuffer(_.__webglFramebuffer[B]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let B=0;B<_.__webglColorRenderbuffer.length;B++)_.__webglColorRenderbuffer[B]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[B]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let U=E.textures;for(let B=0,W=U.length;B<W;B++){let F=n.get(U[B]);F.__webglTexture&&(s.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(U[B])}n.remove(E)}let P=0;function z(){P=0}function G(){let E=P;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),P+=1,E}function q(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function Q(E,_){let U=n.get(E);if(E.isVideoTexture&&re(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&U.__version!==E.version){let B=E.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(U,E,_);return}}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,U.__webglTexture,s.TEXTURE0+_)}function Y(E,_){let U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){$(U,E,_);return}t.bindTexture(s.TEXTURE_2D_ARRAY,U.__webglTexture,s.TEXTURE0+_)}function de(E,_){let U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){$(U,E,_);return}t.bindTexture(s.TEXTURE_3D,U.__webglTexture,s.TEXTURE0+_)}function H(E,_){let U=n.get(E);if(E.version>0&&U.__version!==E.version){ie(U,E,_);return}t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+_)}let xe={[dn]:s.REPEAT,[vn]:s.CLAMP_TO_EDGE,[ns]:s.MIRRORED_REPEAT},he={[Ct]:s.NEAREST,[Oo]:s.NEAREST_MIPMAP_NEAREST,[Ci]:s.NEAREST_MIPMAP_LINEAR,[Ot]:s.LINEAR,[ys]:s.LINEAR_MIPMAP_NEAREST,[gn]:s.LINEAR_MIPMAP_LINEAR},De={[Eh]:s.NEVER,[Lh]:s.ALWAYS,[wh]:s.LESS,[Bc]:s.LEQUAL,[Rh]:s.EQUAL,[Ph]:s.GEQUAL,[Ch]:s.GREATER,[Ih]:s.NOTEQUAL};function Ge(E,_){if(_.type===tn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Ot||_.magFilter===ys||_.magFilter===Ci||_.magFilter===gn||_.minFilter===Ot||_.minFilter===ys||_.minFilter===Ci||_.minFilter===gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,xe[_.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,xe[_.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,xe[_.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,he[_.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,he[_.minFilter]),_.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,De[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ct||_.minFilter!==Ci&&_.minFilter!==gn||_.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function tt(E,_){let U=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",R));let B=_.source,W=f.get(B);W===void 0&&(W={},f.set(B,W));let F=q(_);if(F!==E.__cacheKey){W[F]===void 0&&(W[F]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,U=!0),W[F].usedTimes++;let le=W[E.__cacheKey];le!==void 0&&(W[E.__cacheKey].usedTimes--,le.usedTimes===0&&M(_)),E.__cacheKey=F,E.__webglTexture=W[F].texture}return U}function et(E,_,U){return Math.floor(Math.floor(E/U)/_)}function je(E,_,U,B){let F=E.updateRanges;if(F.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,U,B,_.data);else{F.sort((ee,fe)=>ee.start-fe.start);let le=0;for(let ee=1;ee<F.length;ee++){let fe=F[le],Ie=F[ee],Ae=fe.start+fe.count,me=et(Ie.start,_.width,4),Ne=et(fe.start,_.width,4);Ie.start<=Ae+1&&me===Ne&&et(Ie.start+Ie.count-1,_.width,4)===me?fe.count=Math.max(fe.count,Ie.start+Ie.count-fe.start):(++le,F[le]=Ie)}F.length=le+1;let J=s.getParameter(s.UNPACK_ROW_LENGTH),Se=s.getParameter(s.UNPACK_SKIP_PIXELS),be=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let ee=0,fe=F.length;ee<fe;ee++){let Ie=F[ee],Ae=Math.floor(Ie.start/4),me=Math.ceil(Ie.count/4),Ne=Ae%_.width,L=Math.floor(Ae/_.width),oe=me,_e=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ne),s.pixelStorei(s.UNPACK_SKIP_ROWS,L),t.texSubImage2D(s.TEXTURE_2D,0,Ne,L,oe,_e,U,B,_.data)}E.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,J),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Se),s.pixelStorei(s.UNPACK_SKIP_ROWS,be)}}function $(E,_,U){let B=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(B=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(B=s.TEXTURE_3D);let W=tt(E,_),F=_.source;t.bindTexture(B,E.__webglTexture,s.TEXTURE0+U);let le=n.get(F);if(F.version!==le.__version||W===!0){t.activeTexture(s.TEXTURE0+U);let J=Ke.getPrimaries(Ke.workingColorSpace),Se=_.colorSpace===Zn?null:Ke.getPrimaries(_.colorSpace),be=_.colorSpace===Zn||J===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ee=x(_.image,!1,i.maxTextureSize);ee=ge(_,ee);let fe=r.convert(_.format,_.colorSpace),Ie=r.convert(_.type),Ae=S(_.internalFormat,fe,Ie,_.colorSpace,_.isVideoTexture);Ge(B,_);let me,Ne=_.mipmaps,L=_.isVideoTexture!==!0,oe=le.__version===void 0||W===!0,_e=F.dataReady,Ce=w(_,ee);if(_.isDepthTexture)Ae=v(_.format===Ss,_.type),oe&&(L?t.texStorage2D(s.TEXTURE_2D,1,Ae,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,Ae,ee.width,ee.height,0,fe,Ie,null));else if(_.isDataTexture)if(Ne.length>0){L&&oe&&t.texStorage2D(s.TEXTURE_2D,Ce,Ae,Ne[0].width,Ne[0].height);for(let ae=0,j=Ne.length;ae<j;ae++)me=Ne[ae],L?_e&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,me.width,me.height,fe,Ie,me.data):t.texImage2D(s.TEXTURE_2D,ae,Ae,me.width,me.height,0,fe,Ie,me.data);_.generateMipmaps=!1}else L?(oe&&t.texStorage2D(s.TEXTURE_2D,Ce,Ae,ee.width,ee.height),_e&&je(_,ee,fe,Ie)):t.texImage2D(s.TEXTURE_2D,0,Ae,ee.width,ee.height,0,fe,Ie,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Ae,Ne[0].width,Ne[0].height,ee.depth);for(let ae=0,j=Ne.length;ae<j;ae++)if(me=Ne[ae],_.format!==Kt)if(fe!==null)if(L){if(_e)if(_.layerUpdates.size>0){let Le=qc(me.width,me.height,_.format,_.type);for(let ke of _.layerUpdates){let ut=me.data.subarray(ke*Le/me.data.BYTES_PER_ELEMENT,(ke+1)*Le/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,ke,me.width,me.height,1,fe,ut)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,me.width,me.height,ee.depth,fe,me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ae,Ae,me.width,me.height,ee.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?_e&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,me.width,me.height,ee.depth,fe,Ie,me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ae,Ae,me.width,me.height,ee.depth,0,fe,Ie,me.data)}else{L&&oe&&t.texStorage2D(s.TEXTURE_2D,Ce,Ae,Ne[0].width,Ne[0].height);for(let ae=0,j=Ne.length;ae<j;ae++)me=Ne[ae],_.format!==Kt?fe!==null?L?_e&&t.compressedTexSubImage2D(s.TEXTURE_2D,ae,0,0,me.width,me.height,fe,me.data):t.compressedTexImage2D(s.TEXTURE_2D,ae,Ae,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?_e&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,me.width,me.height,fe,Ie,me.data):t.texImage2D(s.TEXTURE_2D,ae,Ae,me.width,me.height,0,fe,Ie,me.data)}else if(_.isDataArrayTexture)if(L){if(oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Ae,ee.width,ee.height,ee.depth),_e)if(_.layerUpdates.size>0){let ae=qc(ee.width,ee.height,_.format,_.type);for(let j of _.layerUpdates){let Le=ee.data.subarray(j*ae/ee.data.BYTES_PER_ELEMENT,(j+1)*ae/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,ee.width,ee.height,1,fe,Ie,Le)}_.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,Ie,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ae,ee.width,ee.height,ee.depth,0,fe,Ie,ee.data);else if(_.isData3DTexture)L?(oe&&t.texStorage3D(s.TEXTURE_3D,Ce,Ae,ee.width,ee.height,ee.depth),_e&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,Ie,ee.data)):t.texImage3D(s.TEXTURE_3D,0,Ae,ee.width,ee.height,ee.depth,0,fe,Ie,ee.data);else if(_.isFramebufferTexture){if(oe)if(L)t.texStorage2D(s.TEXTURE_2D,Ce,Ae,ee.width,ee.height);else{let ae=ee.width,j=ee.height;for(let Le=0;Le<Ce;Le++)t.texImage2D(s.TEXTURE_2D,Le,Ae,ae,j,0,fe,Ie,null),ae>>=1,j>>=1}}else if(Ne.length>0){if(L&&oe){let ae=Ee(Ne[0]);t.texStorage2D(s.TEXTURE_2D,Ce,Ae,ae.width,ae.height)}for(let ae=0,j=Ne.length;ae<j;ae++)me=Ne[ae],L?_e&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,fe,Ie,me):t.texImage2D(s.TEXTURE_2D,ae,Ae,fe,Ie,me);_.generateMipmaps=!1}else if(L){if(oe){let ae=Ee(ee);t.texStorage2D(s.TEXTURE_2D,Ce,Ae,ae.width,ae.height)}_e&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,Ie,ee)}else t.texImage2D(s.TEXTURE_2D,0,Ae,fe,Ie,ee);m(_)&&p(B),le.__version=F.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ie(E,_,U){if(_.image.length!==6)return;let B=tt(E,_),W=_.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+U);let F=n.get(W);if(W.version!==F.__version||B===!0){t.activeTexture(s.TEXTURE0+U);let le=Ke.getPrimaries(Ke.workingColorSpace),J=_.colorSpace===Zn?null:Ke.getPrimaries(_.colorSpace),Se=_.colorSpace===Zn||le===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let be=_.isCompressedTexture||_.image[0].isCompressedTexture,ee=_.image[0]&&_.image[0].isDataTexture,fe=[];for(let j=0;j<6;j++)!be&&!ee?fe[j]=x(_.image[j],!0,i.maxCubemapSize):fe[j]=ee?_.image[j].image:_.image[j],fe[j]=ge(_,fe[j]);let Ie=fe[0],Ae=r.convert(_.format,_.colorSpace),me=r.convert(_.type),Ne=S(_.internalFormat,Ae,me,_.colorSpace),L=_.isVideoTexture!==!0,oe=F.__version===void 0||B===!0,_e=W.dataReady,Ce=w(_,Ie);Ge(s.TEXTURE_CUBE_MAP,_);let ae;if(be){L&&oe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,Ne,Ie.width,Ie.height);for(let j=0;j<6;j++){ae=fe[j].mipmaps;for(let Le=0;Le<ae.length;Le++){let ke=ae[Le];_.format!==Kt?Ae!==null?L?_e&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Le,0,0,ke.width,ke.height,Ae,ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Le,Ne,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Le,0,0,ke.width,ke.height,Ae,me,ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Le,Ne,ke.width,ke.height,0,Ae,me,ke.data)}}}else{if(ae=_.mipmaps,L&&oe){ae.length>0&&Ce++;let j=Ee(fe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,Ne,j.width,j.height)}for(let j=0;j<6;j++)if(ee){L?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,fe[j].width,fe[j].height,Ae,me,fe[j].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ne,fe[j].width,fe[j].height,0,Ae,me,fe[j].data);for(let Le=0;Le<ae.length;Le++){let ut=ae[Le].image[j].image;L?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Le+1,0,0,ut.width,ut.height,Ae,me,ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Le+1,Ne,ut.width,ut.height,0,Ae,me,ut.data)}}else{L?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ae,me,fe[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ne,Ae,me,fe[j]);for(let Le=0;Le<ae.length;Le++){let ke=ae[Le];L?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Le+1,0,0,Ae,me,ke.image[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Le+1,Ne,Ae,me,ke.image[j])}}}m(_)&&p(s.TEXTURE_CUBE_MAP),F.__version=W.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Re(E,_,U,B,W,F){let le=r.convert(U.format,U.colorSpace),J=r.convert(U.type),Se=S(U.internalFormat,le,J,U.colorSpace),be=n.get(_),ee=n.get(U);if(ee.__renderTarget=_,!be.__hasExternalTextures){let fe=Math.max(1,_.width>>F),Ie=Math.max(1,_.height>>F);W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?t.texImage3D(W,F,Se,fe,Ie,_.depth,0,le,J,null):t.texImage2D(W,F,Se,fe,Ie,0,le,J,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),K(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,B,W,ee.__webglTexture,0,ye(_)):(W===s.TEXTURE_2D||W>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,B,W,ee.__webglTexture,F),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Z(E,_,U){if(s.bindRenderbuffer(s.RENDERBUFFER,E),_.depthBuffer){let B=_.depthTexture,W=B&&B.isDepthTexture?B.type:null,F=v(_.stencilBuffer,W),le=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=ye(_);K(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,J,F,_.width,_.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,J,F,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,F,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,E)}else{let B=_.textures;for(let W=0;W<B.length;W++){let F=B[W],le=r.convert(F.format,F.colorSpace),J=r.convert(F.type),Se=S(F.internalFormat,le,J,F.colorSpace),be=ye(_);U&&K(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,be,Se,_.width,_.height):K(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be,Se,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,Se,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function te(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(_.depthTexture);B.__renderTarget=_,(!B.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Q(_.depthTexture,0);let W=B.__webglTexture,F=ye(_);if(_.depthTexture.format===is)K(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,W,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,W,0);else if(_.depthTexture.format===Ss)K(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,W,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function ne(E){let _=n.get(E),U=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let B=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),B){let W=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,B.removeEventListener("dispose",W)};B.addEventListener("dispose",W),_.__depthDisposeCallback=W}_.__boundDepthTexture=B}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let B=E.texture.mipmaps;B&&B.length>0?te(_.__webglFramebuffer[0],E):te(_.__webglFramebuffer,E)}else if(U){_.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[B]),_.__webglDepthbuffer[B]===void 0)_.__webglDepthbuffer[B]=s.createRenderbuffer(),Z(_.__webglDepthbuffer[B],E,!1);else{let W=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=_.__webglDepthbuffer[B];s.bindRenderbuffer(s.RENDERBUFFER,F),s.framebufferRenderbuffer(s.FRAMEBUFFER,W,s.RENDERBUFFER,F)}}else{let B=E.texture.mipmaps;if(B&&B.length>0?t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),Z(_.__webglDepthbuffer,E,!1);else{let W=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,F),s.framebufferRenderbuffer(s.FRAMEBUFFER,W,s.RENDERBUFFER,F)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ce(E,_,U){let B=n.get(E);_!==void 0&&Re(B.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),U!==void 0&&ne(E)}function A(E){let _=E.texture,U=n.get(E),B=n.get(_);E.addEventListener("dispose",C);let W=E.textures,F=E.isWebGLCubeRenderTarget===!0,le=W.length>1;if(le||(B.__webglTexture===void 0&&(B.__webglTexture=s.createTexture()),B.__version=_.version,o.memory.textures++),F){U.__webglFramebuffer=[];for(let J=0;J<6;J++)if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer[J]=[];for(let Se=0;Se<_.mipmaps.length;Se++)U.__webglFramebuffer[J][Se]=s.createFramebuffer()}else U.__webglFramebuffer[J]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer=[];for(let J=0;J<_.mipmaps.length;J++)U.__webglFramebuffer[J]=s.createFramebuffer()}else U.__webglFramebuffer=s.createFramebuffer();if(le)for(let J=0,Se=W.length;J<Se;J++){let be=n.get(W[J]);be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&K(E)===!1){U.__webglMultisampledFramebuffer=s.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let J=0;J<W.length;J++){let Se=W[J];U.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,U.__webglColorRenderbuffer[J]);let be=r.convert(Se.format,Se.colorSpace),ee=r.convert(Se.type),fe=S(Se.internalFormat,be,ee,Se.colorSpace,E.isXRRenderTarget===!0),Ie=ye(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie,fe,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,U.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(U.__webglDepthRenderbuffer=s.createRenderbuffer(),Z(U.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(F){t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture),Ge(s.TEXTURE_CUBE_MAP,_);for(let J=0;J<6;J++)if(_.mipmaps&&_.mipmaps.length>0)for(let Se=0;Se<_.mipmaps.length;Se++)Re(U.__webglFramebuffer[J][Se],E,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se);else Re(U.__webglFramebuffer[J],E,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);m(_)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let J=0,Se=W.length;J<Se;J++){let be=W[J],ee=n.get(be),fe=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(fe=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,ee.__webglTexture),Ge(fe,be),Re(U.__webglFramebuffer,E,be,s.COLOR_ATTACHMENT0+J,fe,0),m(be)&&p(fe)}t.unbindTexture()}else{let J=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,B.__webglTexture),Ge(J,_),_.mipmaps&&_.mipmaps.length>0)for(let Se=0;Se<_.mipmaps.length;Se++)Re(U.__webglFramebuffer[Se],E,_,s.COLOR_ATTACHMENT0,J,Se);else Re(U.__webglFramebuffer,E,_,s.COLOR_ATTACHMENT0,J,0);m(_)&&p(J),t.unbindTexture()}E.depthBuffer&&ne(E)}function Te(E){let _=E.textures;for(let U=0,B=_.length;U<B;U++){let W=_[U];if(m(W)){let F=T(E),le=n.get(W).__webglTexture;t.bindTexture(F,le),p(F),t.unbindTexture()}}}let pe=[],se=[];function X(E){if(E.samples>0){if(K(E)===!1){let _=E.textures,U=E.width,B=E.height,W=s.COLOR_BUFFER_BIT,F=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=n.get(E),J=_.length>1;if(J)for(let be=0;be<_.length;be++)t.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);let Se=E.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let be=0;be<_.length;be++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(W|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(W|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,le.__webglColorRenderbuffer[be]);let ee=n.get(_[be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,U,B,0,0,U,B,W,s.NEAREST),l===!0&&(pe.length=0,se.length=0,pe.push(s.COLOR_ATTACHMENT0+be),E.depthBuffer&&E.resolveDepthBuffer===!1&&(pe.push(F),se.push(F),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,se)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let be=0;be<_.length;be++){t.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,le.__webglColorRenderbuffer[be]);let ee=n.get(_[be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,ee,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let _=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function ye(E){return Math.min(i.maxSamples,E.samples)}function K(E){let _=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function re(E){let _=o.render.frame;u.get(E)!==_&&(u.set(E,_),E.update())}function ge(E,_){let U=E.colorSpace,B=E.format,W=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||U!==It&&U!==Zn&&(Ke.getTransfer(U)===rt?(B!==Kt||W!==_n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),_}function Ee(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=z,this.setTexture2D=Q,this.setTexture2DArray=Y,this.setTexture3D=de,this.setTextureCube=H,this.rebindTextures=ce,this.setupRenderTarget=A,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=K}function g_(s,e){function t(n,i=Zn){let r,o=Ke.getTransfer(i);if(n===_n)return s.UNSIGNED_BYTE;if(n===Bo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===zo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cc)return s.BYTE;if(n===Ic)return s.SHORT;if(n===vs)return s.UNSIGNED_SHORT;if(n===Fo)return s.INT;if(n===oi)return s.UNSIGNED_INT;if(n===tn)return s.FLOAT;if(n===bs)return s.HALF_FLOAT;if(n===Dc)return s.ALPHA;if(n===Uc)return s.RGB;if(n===Kt)return s.RGBA;if(n===is)return s.DEPTH_COMPONENT;if(n===Ss)return s.DEPTH_STENCIL;if(n===Vo)return s.RED;if(n===ko)return s.RED_INTEGER;if(n===Nc)return s.RG;if(n===Ho)return s.RG_INTEGER;if(n===Go)return s.RGBA_INTEGER;if(n===_r||n===xr||n===yr||n===vr)if(o===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wo||n===Xo||n===qo||n===Yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===$o||n===Ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===$o)return o===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ko)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jo||n===jo||n===Qo||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===ca||n===la||n===ua)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ea)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ta)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===na)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ia)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sa)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ra)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oa)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===aa)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ca)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===la)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ua)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===fa||n===da)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ha)return o===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pa||n===ma||n===ga||n===_a)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var __=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wt({vertexShader:__,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ol=class extends Vn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new rl,p={},T=t.getContextAttributes(),S=null,v=null,w=[],R=[],C=new We,D=null,M=new vt;M.viewport=new Je;let y=new vt;y.viewport=new Je;let P=[M,y],z=new Eo,G=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ie=w[$];return ie===void 0&&(ie=new ls,w[$]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function($){let ie=w[$];return ie===void 0&&(ie=new ls,w[$]=ie),ie.getGripSpace()},this.getHand=function($){let ie=w[$];return ie===void 0&&(ie=new ls,w[$]=ie),ie.getHandSpace()};function Q($){let ie=R.indexOf($.inputSource);if(ie===-1)return;let Re=w[ie];Re!==void 0&&(Re.update($.inputSource,$.frame,c||o),Re.dispatchEvent({type:$.type,data:$.inputSource}))}function Y(){i.removeEventListener("select",Q),i.removeEventListener("selectstart",Q),i.removeEventListener("selectend",Q),i.removeEventListener("squeeze",Q),i.removeEventListener("squeezestart",Q),i.removeEventListener("squeezeend",Q),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",de);for(let $=0;$<w.length;$++){let ie=R[$];ie!==null&&(R[$]=null,w[$].disconnect(ie))}G=null,q=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(S),d=null,f=null,h=null,i=null,v=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",Q),i.addEventListener("selectstart",Q),i.addEventListener("selectend",Q),i.addEventListener("squeeze",Q),i.addEventListener("squeezestart",Q),i.addEventListener("squeezeend",Q),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",de),T.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Z=null,te=null;T.depth&&(te=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=T.stencil?Ss:is,Z=T.stencil?Ms:oi);let ne={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ne),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Yt(f.textureWidth,f.textureHeight,{format:Kt,type:_n,depthTexture:new ir(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Re),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Yt(d.framebufferWidth,d.framebufferHeight,{format:Kt,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),je.setContext(i),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function de($){for(let ie=0;ie<$.removed.length;ie++){let Re=$.removed[ie],Z=R.indexOf(Re);Z>=0&&(R[Z]=null,w[Z].disconnect(Re))}for(let ie=0;ie<$.added.length;ie++){let Re=$.added[ie],Z=R.indexOf(Re);if(Z===-1){for(let ne=0;ne<w.length;ne++)if(ne>=R.length){R.push(Re),Z=ne;break}else if(R[ne]===null){R[ne]=Re,Z=ne;break}if(Z===-1)break}let te=w[Z];te&&te.connect(Re)}}let H=new I,xe=new I;function he($,ie,Re){H.setFromMatrixPosition(ie.matrixWorld),xe.setFromMatrixPosition(Re.matrixWorld);let Z=H.distanceTo(xe),te=ie.projectionMatrix.elements,ne=Re.projectionMatrix.elements,ce=te[14]/(te[10]-1),A=te[14]/(te[10]+1),Te=(te[9]+1)/te[5],pe=(te[9]-1)/te[5],se=(te[8]-1)/te[0],X=(ne[8]+1)/ne[0],ye=ce*se,K=ce*X,re=Z/(-se+X),ge=re*-se;if(ie.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ge),$.translateZ(re),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),te[10]===-1)$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Ee=ce+re,E=A+re,_=ye-ge,U=K+(Z-ge),B=Te*A/E*Ee,W=pe*A/E*Ee;$.projectionMatrix.makePerspective(_,U,B,W,Ee,E),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function De($,ie){ie===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ie.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ie=$.near,Re=$.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),z.near=y.near=M.near=ie,z.far=y.far=M.far=Re,(G!==z.near||q!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),G=z.near,q=z.far),z.layers.mask=$.layers.mask|6,M.layers.mask=z.layers.mask&3,y.layers.mask=z.layers.mask&5;let Z=$.parent,te=z.cameras;De(z,Z);for(let ne=0;ne<te.length;ne++)De(te[ne],Z);te.length===2?he(z,M,y):z.projectionMatrix.copy(M.projectionMatrix),Ge($,z,Z)};function Ge($,ie,Re){Re===null?$.matrix.copy(ie.matrixWorld):($.matrix.copy(Re.matrixWorld),$.matrix.invert(),$.matrix.multiply(ie.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=yi*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function($){return p[$]};let tt=null;function et($,ie){if(u=ie.getViewerPose(c||o),g=ie,u!==null){let Re=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Z=!1;Re.length!==z.cameras.length&&(z.cameras.length=0,Z=!0);for(let A=0;A<Re.length;A++){let Te=Re[A],pe=null;if(d!==null)pe=d.getViewport(Te);else{let X=h.getViewSubImage(f,Te);pe=X.viewport,A===0&&(e.setRenderTargetTextures(v,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(v))}let se=P[A];se===void 0&&(se=new vt,se.layers.enable(A),se.viewport=new Je,P[A]=se),se.matrix.fromArray(Te.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Te.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(pe.x,pe.y,pe.width,pe.height),A===0&&(z.matrix.copy(se.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Z===!0&&z.cameras.push(se)}let te=i.enabledFeatures;if(te&&te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let A=h.getDepthInformation(Re[0]);A&&A.isValid&&A.texture&&m.init(A,i.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let A=0;A<Re.length;A++){let Te=Re[A].camera;if(Te){let pe=p[Te];pe||(pe=new sr,p[Te]=pe);let se=h.getCameraImage(Te);pe.sourceTexture=se}}}}for(let Re=0;Re<w.length;Re++){let Z=R[Re],te=w[Re];Z!==null&&te!==void 0&&te.update(Z,ie,c||o)}tt&&tt($,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let je=new lf;je.setAnimationLoop(et),this.setAnimationLoop=function($){tt=$},this.dispose=function(){}}},Li=new pn,y_=new Ve;function v_(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Gc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,T,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,T,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ft&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ft&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=e.get(p),S=T.envMap,v=T.envMapRotation;S&&(m.envMap.value=S,Li.copy(v),Li.x*=-1,Li.y*=-1,Li.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),m.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(Li)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let T=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function b_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){let v=S.program;n.uniformBlockBinding(T,v)}function c(T,S){let v=i[T.id];v===void 0&&(g(T),v=u(T),i[T.id]=v,T.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(T,w);let R=e.render.frame;r[T.id]!==R&&(f(T),r[T.id]=R)}function u(T){let S=h();T.__bindingPointIndex=S;let v=s.createBuffer(),w=T.__size,R=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,w,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,v),v}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let S=i[T.id],v=T.uniforms,w=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let R=0,C=v.length;R<C;R++){let D=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,y=D.length;M<y;M++){let P=D[M];if(d(P,R,M,w)===!0){let z=P.__offset,G=Array.isArray(P.value)?P.value:[P.value],q=0;for(let Q=0;Q<G.length;Q++){let Y=G[Q],de=x(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,z+q,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,q),q+=de.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(T,S,v,w){let R=T.value,C=S+"_"+v;if(w[C]===void 0)return typeof R=="number"||typeof R=="boolean"?w[C]=R:w[C]=R.clone(),!0;{let D=w[C];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return w[C]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(T){let S=T.uniforms,v=0,w=16;for(let C=0,D=S.length;C<D;C++){let M=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,P=M.length;y<P;y++){let z=M[y],G=Array.isArray(z.value)?z.value:[z.value];for(let q=0,Q=G.length;q<Q;q++){let Y=G[q],de=x(Y),H=v%w,xe=H%de.boundary,he=H+xe;v+=xe,he!==0&&w-he<de.storage&&(v+=w-he),z.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=de.storage}}}let R=v%w;return R>0&&(v+=w-R),T.__size=v,T.__cache={},this}function x(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(let T in i)s.deleteBuffer(i[T]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Ma=class{constructor(e={}){let{canvas:t=Dh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,T=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1;this._outputColorSpace=Mt;let R=0,C=0,D=null,M=-1,y=null,P=new Je,z=new Je,G=null,q=new ze(0),Q=0,Y=t.width,de=t.height,H=1,xe=null,he=null,De=new Je(0,0,Y,de),Ge=new Je(0,0,Y,de),tt=!1,et=new ds,je=!1,$=!1,ie=new Ve,Re=new I,Z=new Je,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function ce(){return D===null?H:1}let A=n;function Te(b,N){return t.getContext(b,N)}try{let b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ae,!1),A===null){let N="webgl2";if(A=Te(N,b),A===null)throw Te(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let pe,se,X,ye,K,re,ge,Ee,E,_,U,B,W,F,le,J,Se,be,ee,fe,Ie,Ae,me,Ne;function L(){pe=new zg(A),pe.init(),Ae=new g_(A,pe),se=new Lg(A,pe,e,Ae),X=new p_(A,pe),se.reversedDepthBuffer&&f&&X.buffers.depth.setReversed(!0),ye=new Hg(A),K=new t_,re=new m_(A,pe,X,K,se,Ae,ye),ge=new Ug(v),Ee=new Bg(v),E=new Zd(A),me=new Ig(A,E),_=new Vg(A,E,ye,me),U=new Wg(A,_,E,ye),ee=new Gg(A,se,re),J=new Dg(K),B=new e_(v,ge,Ee,pe,se,me,J),W=new v_(v,K),F=new i_,le=new l_(pe),be=new Cg(v,ge,Ee,X,U,d,l),Se=new f_(v,U,se),Ne=new b_(A,ye,se,X),fe=new Pg(A,pe,ye),Ie=new kg(A,pe,ye),ye.programs=B.programs,v.capabilities=se,v.extensions=pe,v.properties=K,v.renderLists=F,v.shadowMap=Se,v.state=X,v.info=ye}L();let oe=new ol(v,A);this.xr=oe,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let b=pe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=pe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(Y,de,!1))},this.getSize=function(b){return b.set(Y,de)},this.setSize=function(b,N,V=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=b,de=N,t.width=Math.floor(b*H),t.height=Math.floor(N*H),V===!0&&(t.style.width=b+"px",t.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Y*H,de*H).floor()},this.setDrawingBufferSize=function(b,N,V){Y=b,de=N,H=V,t.width=Math.floor(b*V),t.height=Math.floor(N*V),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(De)},this.setViewport=function(b,N,V,k){b.isVector4?De.set(b.x,b.y,b.z,b.w):De.set(b,N,V,k),X.viewport(P.copy(De).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy(Ge)},this.setScissor=function(b,N,V,k){b.isVector4?Ge.set(b.x,b.y,b.z,b.w):Ge.set(b,N,V,k),X.scissor(z.copy(Ge).multiplyScalar(H).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(b){X.setScissorTest(tt=b)},this.setOpaqueSort=function(b){xe=b},this.setTransparentSort=function(b){he=b},this.getClearColor=function(b){return b.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,V=!0){let k=0;if(b){let O=!1;if(D!==null){let ue=D.texture.format;O=ue===Go||ue===Ho||ue===ko}if(O){let ue=D.texture.type,Me=ue===_n||ue===oi||ue===vs||ue===Ms||ue===Bo||ue===zo,Pe=be.getClearColor(),we=be.getClearAlpha(),Fe=Pe.r,Be=Pe.g,Ue=Pe.b;Me?(g[0]=Fe,g[1]=Be,g[2]=Ue,g[3]=we,A.clearBufferuiv(A.COLOR,0,g)):(x[0]=Fe,x[1]=Be,x[2]=Ue,x[3]=we,A.clearBufferiv(A.COLOR,0,x))}else k|=A.COLOR_BUFFER_BIT}N&&(k|=A.DEPTH_BUFFER_BIT),V&&(k|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),be.dispose(),F.dispose(),le.dispose(),K.dispose(),ge.dispose(),Ee.dispose(),U.dispose(),me.dispose(),Ne.dispose(),B.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",xn),oe.removeEventListener("sessionend",eu),ci.stop()};function _e(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let b=ye.autoReset,N=Se.enabled,V=Se.autoUpdate,k=Se.needsUpdate,O=Se.type;L(),ye.autoReset=b,Se.enabled=N,Se.autoUpdate=V,Se.needsUpdate=k,Se.type=O}function ae(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function j(b){let N=b.target;N.removeEventListener("dispose",j),Le(N)}function Le(b){ke(b),K.remove(b)}function ke(b){let N=K.get(b).programs;N!==void 0&&(N.forEach(function(V){B.releaseProgram(V)}),b.isShaderMaterial&&B.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,V,k,O,ue){N===null&&(N=te);let Me=O.isMesh&&O.matrixWorld.determinant()<0,Pe=Bf(b,N,V,k,O);X.setMaterial(k,Me);let we=V.index,Fe=1;if(k.wireframe===!0){if(we=_.getWireframeAttribute(V),we===void 0)return;Fe=2}let Be=V.drawRange,Ue=V.attributes.position,$e=Be.start*Fe,ot=(Be.start+Be.count)*Fe;ue!==null&&($e=Math.max($e,ue.start*Fe),ot=Math.min(ot,(ue.start+ue.count)*Fe)),we!==null?($e=Math.max($e,0),ot=Math.min(ot,we.count)):Ue!=null&&($e=Math.max($e,0),ot=Math.min(ot,Ue.count));let mt=ot-$e;if(mt<0||mt===1/0)return;me.setup(O,k,Pe,V,we);let ht,at=fe;if(we!==null&&(ht=E.get(we),at=Ie,at.setIndex(ht)),O.isMesh)k.wireframe===!0?(X.setLineWidth(k.wireframeLinewidth*ce()),at.setMode(A.LINES)):at.setMode(A.TRIANGLES);else if(O.isLine){let Oe=k.linewidth;Oe===void 0&&(Oe=1),X.setLineWidth(Oe*ce()),O.isLineSegments?at.setMode(A.LINES):O.isLineLoop?at.setMode(A.LINE_LOOP):at.setMode(A.LINE_STRIP)}else O.isPoints?at.setMode(A.POINTS):O.isSprite&&at.setMode(A.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))at.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Oe=O._multiDrawStarts,dt=O._multiDrawCounts,Qe=O._multiDrawCount,Gt=we?E.get(we).bytesPerElement:1,Vi=K.get(k).currentProgram.getUniforms();for(let Wt=0;Wt<Qe;Wt++)Vi.setValue(A,"_gl_DrawID",Wt),at.render(Oe[Wt]/Gt,dt[Wt])}else if(O.isInstancedMesh)at.renderInstances($e,mt,O.count);else if(V.isInstancedBufferGeometry){let Oe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,dt=Math.min(V.instanceCount,Oe);at.renderInstances($e,mt,dt)}else at.render($e,mt)};function ut(b,N,V){b.transparent===!0&&b.side===Rt&&b.forceSinglePass===!1?(b.side=Ft,b.needsUpdate=!0,Dr(b,N,V),b.side=fn,b.needsUpdate=!0,Dr(b,N,V),b.side=Rt):Dr(b,N,V)}this.compile=function(b,N,V=null){V===null&&(V=b),p=le.get(V),p.init(N),S.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==V&&b.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let k=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ue=O.material;if(ue)if(Array.isArray(ue))for(let Me=0;Me<ue.length;Me++){let Pe=ue[Me];ut(Pe,V,O),k.add(Pe)}else ut(ue,V,O),k.add(ue)}),p=S.pop(),k},this.compileAsync=function(b,N,V=null){let k=this.compile(b,N,V);return new Promise(O=>{function ue(){if(k.forEach(function(Me){K.get(Me).currentProgram.isReady()&&k.delete(Me)}),k.size===0){O(b);return}setTimeout(ue,10)}pe.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let nt=null;function Ln(b){nt&&nt(b)}function xn(){ci.stop()}function eu(){ci.start()}let ci=new lf;ci.setAnimationLoop(Ln),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(b){nt=b,oe.setAnimationLoop(b),b===null?ci.stop():ci.start()},oe.addEventListener("sessionstart",xn),oe.addEventListener("sessionend",eu),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(N),N=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,N,D),p=le.get(b,S.length),p.init(N),S.push(p),ie.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),et.setFromProjectionMatrix(ie,ln,N.reversedDepth),$=this.localClippingEnabled,je=J.init(this.clippingPlanes,$),m=F.get(b,T.length),m.init(),T.push(m),oe.enabled===!0&&oe.isPresenting===!0){let ue=v.xr.getDepthSensingMesh();ue!==null&&Na(ue,N,-1/0,v.sortObjects)}Na(b,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(xe,he),ne=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ne&&be.addToRenderList(m,b),this.info.render.frame++,je===!0&&J.beginShadows();let V=p.state.shadowsArray;Se.render(V,b,N),je===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,O=m.transmissive;if(p.setupLights(),N.isArrayCamera){let ue=N.cameras;if(O.length>0)for(let Me=0,Pe=ue.length;Me<Pe;Me++){let we=ue[Me];nu(k,O,b,we)}ne&&be.render(b);for(let Me=0,Pe=ue.length;Me<Pe;Me++){let we=ue[Me];tu(m,b,we,we.viewport)}}else O.length>0&&nu(k,O,b,N),ne&&be.render(b),tu(m,b,N);D!==null&&C===0&&(re.updateMultisampleRenderTarget(D),re.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(v,b,N),me.resetDefaultState(),M=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],je===!0&&J.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Na(b,N,V,k){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||et.intersectsSprite(b)){k&&Z.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ie);let Me=U.update(b),Pe=b.material;Pe.visible&&m.push(b,Me,Pe,V,Z.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||et.intersectsObject(b))){let Me=U.update(b),Pe=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Z.copy(b.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Z.copy(Me.boundingSphere.center)),Z.applyMatrix4(b.matrixWorld).applyMatrix4(ie)),Array.isArray(Pe)){let we=Me.groups;for(let Fe=0,Be=we.length;Fe<Be;Fe++){let Ue=we[Fe],$e=Pe[Ue.materialIndex];$e&&$e.visible&&m.push(b,Me,$e,V,Z.z,Ue)}}else Pe.visible&&m.push(b,Me,Pe,V,Z.z,null)}}let ue=b.children;for(let Me=0,Pe=ue.length;Me<Pe;Me++)Na(ue[Me],N,V,k)}function tu(b,N,V,k){let O=b.opaque,ue=b.transmissive,Me=b.transparent;p.setupLightsView(V),je===!0&&J.setGlobalState(v.clippingPlanes,V),k&&X.viewport(P.copy(k)),O.length>0&&Lr(O,N,V),ue.length>0&&Lr(ue,N,V),Me.length>0&&Lr(Me,N,V),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function nu(b,N,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new Yt(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?bs:_n,minFilter:gn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let ue=p.state.transmissionRenderTarget[k.id],Me=k.viewport||P;ue.setSize(Me.z*v.transmissionResolutionScale,Me.w*v.transmissionResolutionScale);let Pe=v.getRenderTarget(),we=v.getActiveCubeFace(),Fe=v.getActiveMipmapLevel();v.setRenderTarget(ue),v.getClearColor(q),Q=v.getClearAlpha(),Q<1&&v.setClearColor(16777215,.5),v.clear(),ne&&be.render(V);let Be=v.toneMapping;v.toneMapping=Yn;let Ue=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),je===!0&&J.setGlobalState(v.clippingPlanes,k),Lr(b,V,k),re.updateMultisampleRenderTarget(ue),re.updateRenderTargetMipmap(ue),pe.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ot=0,mt=N.length;ot<mt;ot++){let ht=N[ot],at=ht.object,Oe=ht.geometry,dt=ht.material,Qe=ht.group;if(dt.side===Rt&&at.layers.test(k.layers)){let Gt=dt.side;dt.side=Ft,dt.needsUpdate=!0,iu(at,V,k,Oe,dt,Qe),dt.side=Gt,dt.needsUpdate=!0,$e=!0}}$e===!0&&(re.updateMultisampleRenderTarget(ue),re.updateRenderTargetMipmap(ue))}v.setRenderTarget(Pe,we,Fe),v.setClearColor(q,Q),Ue!==void 0&&(k.viewport=Ue),v.toneMapping=Be}function Lr(b,N,V){let k=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ue=b.length;O<ue;O++){let Me=b[O],Pe=Me.object,we=Me.geometry,Fe=Me.group,Be=Me.material;Be.allowOverride===!0&&k!==null&&(Be=k),Pe.layers.test(V.layers)&&iu(Pe,N,V,we,Be,Fe)}}function iu(b,N,V,k,O,ue){b.onBeforeRender(v,N,V,k,O,ue),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(v,N,V,k,b,ue),O.transparent===!0&&O.side===Rt&&O.forceSinglePass===!1?(O.side=Ft,O.needsUpdate=!0,v.renderBufferDirect(V,N,k,O,b,ue),O.side=fn,O.needsUpdate=!0,v.renderBufferDirect(V,N,k,O,b,ue),O.side=Rt):v.renderBufferDirect(V,N,k,O,b,ue),b.onAfterRender(v,N,V,k,O,ue)}function Dr(b,N,V){N.isScene!==!0&&(N=te);let k=K.get(b),O=p.state.lights,ue=p.state.shadowsArray,Me=O.state.version,Pe=B.getParameters(b,O.state,ue,N,V),we=B.getProgramCacheKey(Pe),Fe=k.programs;k.environment=b.isMeshStandardMaterial?N.environment:null,k.fog=N.fog,k.envMap=(b.isMeshStandardMaterial?Ee:ge).get(b.envMap||k.environment),k.envMapRotation=k.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Fe===void 0&&(b.addEventListener("dispose",j),Fe=new Map,k.programs=Fe);let Be=Fe.get(we);if(Be!==void 0){if(k.currentProgram===Be&&k.lightsStateVersion===Me)return ru(b,Pe),Be}else Pe.uniforms=B.getUniforms(b),b.onBeforeCompile(Pe,v),Be=B.acquireProgram(Pe,we),Fe.set(we,Be),k.uniforms=Pe.uniforms;let Ue=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ue.clippingPlanes=J.uniform),ru(b,Pe),k.needsLights=Vf(b),k.lightsStateVersion=Me,k.needsLights&&(Ue.ambientLightColor.value=O.state.ambient,Ue.lightProbe.value=O.state.probe,Ue.directionalLights.value=O.state.directional,Ue.directionalLightShadows.value=O.state.directionalShadow,Ue.spotLights.value=O.state.spot,Ue.spotLightShadows.value=O.state.spotShadow,Ue.rectAreaLights.value=O.state.rectArea,Ue.ltc_1.value=O.state.rectAreaLTC1,Ue.ltc_2.value=O.state.rectAreaLTC2,Ue.pointLights.value=O.state.point,Ue.pointLightShadows.value=O.state.pointShadow,Ue.hemisphereLights.value=O.state.hemi,Ue.directionalShadowMap.value=O.state.directionalShadowMap,Ue.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ue.spotShadowMap.value=O.state.spotShadowMap,Ue.spotLightMatrix.value=O.state.spotLightMatrix,Ue.spotLightMap.value=O.state.spotLightMap,Ue.pointShadowMap.value=O.state.pointShadowMap,Ue.pointShadowMatrix.value=O.state.pointShadowMatrix),k.currentProgram=Be,k.uniformsList=null,Be}function su(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=ws.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function ru(b,N){let V=K.get(b);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Bf(b,N,V,k,O){N.isScene!==!0&&(N=te),re.resetTextureUnits();let ue=N.fog,Me=k.isMeshStandardMaterial?N.environment:null,Pe=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:It,we=(k.isMeshStandardMaterial?Ee:ge).get(k.envMap||Me),Fe=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Be=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ue=!!V.morphAttributes.position,$e=!!V.morphAttributes.normal,ot=!!V.morphAttributes.color,mt=Yn;k.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(mt=v.toneMapping);let ht=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,at=ht!==void 0?ht.length:0,Oe=K.get(k),dt=p.state.lights;if(je===!0&&($===!0||b!==y)){let Ut=b===y&&k.id===M;J.setState(k,b,Ut)}let Qe=!1;k.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==dt.state.version||Oe.outputColorSpace!==Pe||O.isBatchedMesh&&Oe.batching===!1||!O.isBatchedMesh&&Oe.batching===!0||O.isBatchedMesh&&Oe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Oe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Oe.instancing===!1||!O.isInstancedMesh&&Oe.instancing===!0||O.isSkinnedMesh&&Oe.skinning===!1||!O.isSkinnedMesh&&Oe.skinning===!0||O.isInstancedMesh&&Oe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Oe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Oe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Oe.instancingMorph===!1&&O.morphTexture!==null||Oe.envMap!==we||k.fog===!0&&Oe.fog!==ue||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==J.numPlanes||Oe.numIntersection!==J.numIntersection)||Oe.vertexAlphas!==Fe||Oe.vertexTangents!==Be||Oe.morphTargets!==Ue||Oe.morphNormals!==$e||Oe.morphColors!==ot||Oe.toneMapping!==mt||Oe.morphTargetsCount!==at)&&(Qe=!0):(Qe=!0,Oe.__version=k.version);let Gt=Oe.currentProgram;Qe===!0&&(Gt=Dr(k,N,O));let Vi=!1,Wt=!1,Us=!1,pt=Gt.getUniforms(),Jt=Oe.uniforms;if(X.useProgram(Gt.program)&&(Vi=!0,Wt=!0,Us=!0),k.id!==M&&(M=k.id,Wt=!0),Vi||y!==b){X.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),pt.setValue(A,"projectionMatrix",b.projectionMatrix),pt.setValue(A,"viewMatrix",b.matrixWorldInverse);let Bt=pt.map.cameraPosition;Bt!==void 0&&Bt.setValue(A,Re.setFromMatrixPosition(b.matrixWorld)),se.logarithmicDepthBuffer&&pt.setValue(A,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&pt.setValue(A,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,Wt=!0,Us=!0)}if(O.isSkinnedMesh){pt.setOptional(A,O,"bindMatrix"),pt.setOptional(A,O,"bindMatrixInverse");let Ut=O.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),pt.setValue(A,"boneTexture",Ut.boneTexture,re))}O.isBatchedMesh&&(pt.setOptional(A,O,"batchingTexture"),pt.setValue(A,"batchingTexture",O._matricesTexture,re),pt.setOptional(A,O,"batchingIdTexture"),pt.setValue(A,"batchingIdTexture",O._indirectTexture,re),pt.setOptional(A,O,"batchingColorTexture"),O._colorsTexture!==null&&pt.setValue(A,"batchingColorTexture",O._colorsTexture,re));let jt=V.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&ee.update(O,V,Gt),(Wt||Oe.receiveShadow!==O.receiveShadow)&&(Oe.receiveShadow=O.receiveShadow,pt.setValue(A,"receiveShadow",O.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Jt.envMap.value=we,Jt.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&N.environment!==null&&(Jt.envMapIntensity.value=N.environmentIntensity),Wt&&(pt.setValue(A,"toneMappingExposure",v.toneMappingExposure),Oe.needsLights&&zf(Jt,Us),ue&&k.fog===!0&&W.refreshFogUniforms(Jt,ue),W.refreshMaterialUniforms(Jt,k,H,de,p.state.transmissionRenderTarget[b.id]),ws.upload(A,su(Oe),Jt,re)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ws.upload(A,su(Oe),Jt,re),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&pt.setValue(A,"center",O.center),pt.setValue(A,"modelViewMatrix",O.modelViewMatrix),pt.setValue(A,"normalMatrix",O.normalMatrix),pt.setValue(A,"modelMatrix",O.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Ut=k.uniformsGroups;for(let Bt=0,Oa=Ut.length;Bt<Oa;Bt++){let li=Ut[Bt];Ne.update(li,Gt),Ne.bind(li,Gt)}}return Gt}function zf(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Vf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,N,V){let k=K.get(b);k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),K.get(b.texture).__webglTexture=N,K.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let V=K.get(b);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};let kf=A.createFramebuffer();this.setRenderTarget=function(b,N=0,V=0){D=b,R=N,C=V;let k=!0,O=null,ue=!1,Me=!1;if(b){let we=K.get(b);if(we.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(A.FRAMEBUFFER,null),k=!1;else if(we.__webglFramebuffer===void 0)re.setupRenderTarget(b);else if(we.__hasExternalTextures)re.rebindTextures(b,K.get(b.texture).__webglTexture,K.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ue=b.depthTexture;if(we.__boundDepthTexture!==Ue){if(Ue!==null&&K.has(Ue)&&(b.width!==Ue.image.width||b.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(b)}}let Fe=b.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Me=!0);let Be=K.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Be[N])?O=Be[N][V]:O=Be[N],ue=!0):b.samples>0&&re.useMultisampledRTT(b)===!1?O=K.get(b).__webglMultisampledFramebuffer:Array.isArray(Be)?O=Be[V]:O=Be,P.copy(b.viewport),z.copy(b.scissor),G=b.scissorTest}else P.copy(De).multiplyScalar(H).floor(),z.copy(Ge).multiplyScalar(H).floor(),G=tt;if(V!==0&&(O=kf),X.bindFramebuffer(A.FRAMEBUFFER,O)&&k&&X.drawBuffers(b,O),X.viewport(P),X.scissor(z),X.setScissorTest(G),ue){let we=K.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+N,we.__webglTexture,V)}else if(Me){let we=N;for(let Fe=0;Fe<b.textures.length;Fe++){let Be=K.get(b.textures[Fe]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,V,we)}}else if(b!==null&&V!==0){let we=K.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,we.__webglTexture,V)}M=-1},this.readRenderTargetPixels=function(b,N,V,k,O,ue,Me,Pe=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=K.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(we=we[Me]),we){X.bindFramebuffer(A.FRAMEBUFFER,we);try{let Fe=b.textures[Pe],Be=Fe.format,Ue=Fe.type;if(!se.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-k&&V>=0&&V<=b.height-O&&(b.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Pe),A.readPixels(N,V,k,O,Ae.convert(Be),Ae.convert(Ue),ue))}finally{let Fe=D!==null?K.get(D).__webglFramebuffer:null;X.bindFramebuffer(A.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(b,N,V,k,O,ue,Me,Pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=K.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(we=we[Me]),we)if(N>=0&&N<=b.width-k&&V>=0&&V<=b.height-O){X.bindFramebuffer(A.FRAMEBUFFER,we);let Fe=b.textures[Pe],Be=Fe.format,Ue=Fe.type;if(!se.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,$e),A.bufferData(A.PIXEL_PACK_BUFFER,ue.byteLength,A.STREAM_READ),b.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Pe),A.readPixels(N,V,k,O,Ae.convert(Be),Ae.convert(Ue),0);let ot=D!==null?K.get(D).__webglFramebuffer:null;X.bindFramebuffer(A.FRAMEBUFFER,ot);let mt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Uh(A,mt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,$e),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ue),A.deleteBuffer($e),A.deleteSync(mt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,V=0){let k=Math.pow(2,-V),O=Math.floor(b.image.width*k),ue=Math.floor(b.image.height*k),Me=N!==null?N.x:0,Pe=N!==null?N.y:0;re.setTexture2D(b,0),A.copyTexSubImage2D(A.TEXTURE_2D,V,0,0,Me,Pe,O,ue),X.unbindTexture()};let Hf=A.createFramebuffer(),Gf=A.createFramebuffer();this.copyTextureToTexture=function(b,N,V=null,k=null,O=0,ue=null){ue===null&&(O!==0?(rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=O,O=0):ue=0);let Me,Pe,we,Fe,Be,Ue,$e,ot,mt,ht=b.isCompressedTexture?b.mipmaps[ue]:b.image;if(V!==null)Me=V.max.x-V.min.x,Pe=V.max.y-V.min.y,we=V.isBox3?V.max.z-V.min.z:1,Fe=V.min.x,Be=V.min.y,Ue=V.isBox3?V.min.z:0;else{let jt=Math.pow(2,-O);Me=Math.floor(ht.width*jt),Pe=Math.floor(ht.height*jt),b.isDataArrayTexture?we=ht.depth:b.isData3DTexture?we=Math.floor(ht.depth*jt):we=1,Fe=0,Be=0,Ue=0}k!==null?($e=k.x,ot=k.y,mt=k.z):($e=0,ot=0,mt=0);let at=Ae.convert(N.format),Oe=Ae.convert(N.type),dt;N.isData3DTexture?(re.setTexture3D(N,0),dt=A.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(re.setTexture2DArray(N,0),dt=A.TEXTURE_2D_ARRAY):(re.setTexture2D(N,0),dt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,N.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,N.unpackAlignment);let Qe=A.getParameter(A.UNPACK_ROW_LENGTH),Gt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Vi=A.getParameter(A.UNPACK_SKIP_PIXELS),Wt=A.getParameter(A.UNPACK_SKIP_ROWS),Us=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,ht.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ht.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Fe),A.pixelStorei(A.UNPACK_SKIP_ROWS,Be),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ue);let pt=b.isDataArrayTexture||b.isData3DTexture,Jt=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let jt=K.get(b),Ut=K.get(N),Bt=K.get(jt.__renderTarget),Oa=K.get(Ut.__renderTarget);X.bindFramebuffer(A.READ_FRAMEBUFFER,Bt.__webglFramebuffer),X.bindFramebuffer(A.DRAW_FRAMEBUFFER,Oa.__webglFramebuffer);for(let li=0;li<we;li++)pt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,K.get(b).__webglTexture,O,Ue+li),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,K.get(N).__webglTexture,ue,mt+li)),A.blitFramebuffer(Fe,Be,Me,Pe,$e,ot,Me,Pe,A.DEPTH_BUFFER_BIT,A.NEAREST);X.bindFramebuffer(A.READ_FRAMEBUFFER,null),X.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||K.has(b)){let jt=K.get(b),Ut=K.get(N);X.bindFramebuffer(A.READ_FRAMEBUFFER,Hf),X.bindFramebuffer(A.DRAW_FRAMEBUFFER,Gf);for(let Bt=0;Bt<we;Bt++)pt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,jt.__webglTexture,O,Ue+Bt):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,jt.__webglTexture,O),Jt?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ut.__webglTexture,ue,mt+Bt):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ut.__webglTexture,ue),O!==0?A.blitFramebuffer(Fe,Be,Me,Pe,$e,ot,Me,Pe,A.COLOR_BUFFER_BIT,A.NEAREST):Jt?A.copyTexSubImage3D(dt,ue,$e,ot,mt+Bt,Fe,Be,Me,Pe):A.copyTexSubImage2D(dt,ue,$e,ot,Fe,Be,Me,Pe);X.bindFramebuffer(A.READ_FRAMEBUFFER,null),X.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Jt?b.isDataTexture||b.isData3DTexture?A.texSubImage3D(dt,ue,$e,ot,mt,Me,Pe,we,at,Oe,ht.data):N.isCompressedArrayTexture?A.compressedTexSubImage3D(dt,ue,$e,ot,mt,Me,Pe,we,at,ht.data):A.texSubImage3D(dt,ue,$e,ot,mt,Me,Pe,we,at,Oe,ht):b.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ue,$e,ot,Me,Pe,at,Oe,ht.data):b.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ue,$e,ot,ht.width,ht.height,at,ht.data):A.texSubImage2D(A.TEXTURE_2D,ue,$e,ot,Me,Pe,at,Oe,ht);A.pixelStorei(A.UNPACK_ROW_LENGTH,Qe),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Gt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Vi),A.pixelStorei(A.UNPACK_SKIP_ROWS,Wt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Us),ue===0&&N.generateMipmaps&&A.generateMipmap(dt),X.unbindTexture()},this.initRenderTarget=function(b){K.get(b).__webglFramebuffer===void 0&&re.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?re.setTextureCube(b,0):b.isData3DTexture?re.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?re.setTexture2DArray(b,0):re.setTexture2D(b,0),X.unbindTexture()},this.resetState=function(){R=0,C=0,D=null,X.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};function cl(s,e){if(e===Oc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ts||e===br){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ts)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ta=class extends An{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ml(t)}),this.register(function(t){return new gl(t)}),this.register(function(t){return new Al(t)}),this.register(function(t){return new El(t)}),this.register(function(t){return new wl(t)}),this.register(function(t){return new xl(t)}),this.register(function(t){return new yl(t)}),this.register(function(t){return new vl(t)}),this.register(function(t){return new bl(t)}),this.register(function(t){return new pl(t)}),this.register(function(t){return new Ml(t)}),this.register(function(t){return new _l(t)}),this.register(function(t){return new Tl(t)}),this.register(function(t){return new Sl(t)}),this.register(function(t){return new fl(t)}),this.register(function(t){return new Rl(t)}),this.register(function(t){return new Cl(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Xn.extractUrlBase(e);o=Xn.resolveURL(c,this.path)}else o=Xn.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new _s(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===yf){try{o[Ye.KHR_BINARY_GLTF]=new Il(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Fl(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Ye.KHR_MATERIALS_UNLIT:o[h]=new dl;break;case Ye.KHR_DRACO_MESH_COMPRESSION:o[h]=new Pl(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:o[h]=new Ll;break;case Ye.KHR_MESH_QUANTIZATION:o[h]=new Dl;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function M_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fl=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ze(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],It);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new fr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new hr(u),c.distance=h;break;case"spot":c=new ur(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Cn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},dl=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return $t}extendParams(e,t,n){let i=[];e.color=new ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],It),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(i)}},pl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ml=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new We(a,a)}return Promise.all(r)}},gl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},_l=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},xl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],It)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},yl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},vl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(a[0],a[1],a[2],It),Promise.all(r)}},bl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ml=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(a[0],a[1],a[2],It),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Mt)),Promise.all(r)}},Sl=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Tl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Al=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},El=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},wl=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Rl=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},Cl=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==nn.TRIANGLES&&c.mode!==nn.TRIANGLE_STRIP&&c.mode!==nn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let x=new Ve,m=new I,p=new en,T=new I(1,1,1),S=new Mi(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&T.fromBufferAttribute(l.SCALE,v),S.setMatrixAt(v,x.compose(m,p,T));for(let v in l)if(v==="_COLOR_0"){let w=l[v];S.instanceColor=new mn(w.array,w.itemSize,w.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);ft.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},yf="glTF",Sr=12,mf={JSON:1313821514,BIN:5130562},Il=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Sr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Sr,r=new DataView(e,Sr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===mf.JSON){let c=new Uint8Array(e,Sr+o,a);this.content=n.decode(c)}else if(l===mf.BIN){let c=Sr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Pl=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Nl[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Nl[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Cs[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(d)},a,c,It,f)})})}},Ll=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Dl=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},Aa=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,x=g-c,m=-2*d+3*f,p=d-f,T=1-m,S=p-f+h;for(let v=0;v!==a;v++){let w=o[x+v+a],R=o[x+v+l]*u,C=o[g+v+a],D=o[g+v]*u;r[v]=T*w+S*R+m*C+p*D}return r}},S_=new en,Ul=class extends Aa{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return S_.fromArray(r).normalize().toArray(r),r}},nn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Cs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gf={9728:Ct,9729:Ot,9984:Oo,9985:ys,9986:Ci,9987:gn},_f={33071:vn,33648:ns,10497:dn},ll={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ai={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},T_={CUBICSPLINE:void 0,LINEAR:xi,STEP:_i},ul={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function A_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ai({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fn})),s.DefaultMaterial}function Ni(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Cn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function E_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function w_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function R_(s){let e,t=s.extensions&&s.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hl(t.attributes):e=s.indices+":"+hl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+hl(s.targets[n]);return e}function hl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Ol(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function C_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var I_=new Ve,Fl=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new M_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new cr(this.options.manager):this.textureLoader=new dr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _s(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ni(r,a,i),Cn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Xn.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=ll[i.type],a=Cs[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new lt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=ll[i.type],c=Cs[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(d&&d!==h){let p=Math.floor(f/d),T="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,S=t.cache.get(T);S||(x=new c(a,p*d,i.count*d/u),S=new us(x,d/u),t.cache.add(T,S)),m=new hs(S,l,f%d/u,g)}else a===null?x=new c(i.count*l):x=new c(a,f,i.count*l),m=new lt(x,l,g);if(i.sparse!==void 0){let p=ll.SCALAR,T=Cs[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,w=new T(o[1],S,i.sparse.count*p),R=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,D=w.length;C<D;C++){let M=w[C];if(m.setX(M,R[C*l]),l>=2&&m.setY(M,R[C*l+1]),l>=3&&m.setZ(M,R[C*l+2]),l>=4&&m.setW(M,R[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=gf[f.magFilter]||Ot,u.minFilter=gf[f.minFilter]||gn,u.wrapS=_f[f.wrapS]||dn,u.wrapT=_f[f.wrapT]||dn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ct&&u.minFilter!==Ot,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Et(x);m.needsUpdate=!0,f(m)}),t.load(Xn.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Cn(h,o),h.userData.mimeType=o.mimeType||C_(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ms,Vt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ps,Vt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ai}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ye.KHR_MATERIALS_UNLIT]){let h=i[Ye.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ze(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],It),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Mt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Rt);let u=r.alphaMode||ul.OPAQUE;if(u===ul.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ul.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==$t&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new We(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==$t&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==$t){let h=r.emissiveFactor;a.emissive=new ze().setRGB(h[0],h[1],h[2],It)}return r.emissiveTexture!==void 0&&o!==$t&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Cn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ni(i,h,r),h})}createUniqueName(e){let t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return xf(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=R_(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=xf(new _t,c,t),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?A_(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let x=u[d],m=o[d],p,T=c[d];if(m.mode===nn.TRIANGLES||m.mode===nn.TRIANGLE_STRIP||m.mode===nn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new js(x,T):new xt(x,T),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===nn.TRIANGLE_STRIP?p.geometry=cl(p.geometry,br):m.mode===nn.TRIANGLE_FAN&&(p.geometry=cl(p.geometry,Ts));else if(m.mode===nn.LINES)p=new tr(x,T);else if(m.mode===nn.LINE_STRIP)p=new Si(x,T);else if(m.mode===nn.LINE_LOOP)p=new nr(x,T);else if(m.mode===nn.POINTS)p=new kn(x,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&w_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Cn(p,r),m.extensions&&Ni(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Ni(i,h[0],r),h[0];let f=new un;r.extensions&&Ni(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new vt(wn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ei(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Cn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Ve;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new er(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],g=i.samplers[d.sampler],x=d.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,T=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",T)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let S=0,v=f.length;S<v;S++){let w=f[S],R=d[S],C=g[S],D=x[S],M=m[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let y=n._createAnimationTracks(w,R,C,D,M);if(y)for(let P=0;P<y.length;P++)p.push(y[P])}let T=new ar(r,void 0,p);return Cn(T,i),T})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,I_)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new fs:c.length>1?u=new un:c.length===1?u=c[0]:u=new ft,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Cn(u,r),r.extensions&&Ni(n,u,r),r.matrix!==void 0){let h=new Ve;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new un;n.name&&(r.name=i.createUniqueName(n.name)),Cn(r,n),n.extensions&&Ni(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof Vt||f instanceof Et)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];ai[r.path]===ai.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ai[r.path]){case ai.weights:c=Mn;break;case ai.rotation:c=Sn;break;case ai.translation:case ai.scale:c=Tn;break;default:n.itemSize===1?c=Mn:c=Tn;break}let u=i.interpolation!==void 0?T_[i.interpolation]:xi,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+ai[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ol(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Sn?Ul:Aa;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function P_(s,e,t){let n=e.attributes,i=new Zt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){let u=Ol(Cs[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,l=new I;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Ol(Cs[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new zt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function xf(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Nl[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ke.workingColorSpace!==It&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),Cn(s,e),P_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?E_(s,e.targets,t):s})}var vf=ou("Z2xURgIAAAB4rAEAmGgAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6Iktocm9ub3MgZ2xURiBCbGVuZGVyIEkvTyB2NC4zLjQ3IiwidmVyc2lvbiI6IjIuMCJ9LCJleHRlbnNpb25zVXNlZCI6WyJLSFJfbWF0ZXJpYWxzX3NwZWN1bGFyIl0sInNjZW5lIjowLCJzY2VuZXMiOlt7Im5hbWUiOiJTY2VuZSIsIm5vZGVzIjpbMTddfV0sIm5vZGVzIjpbeyJtZXNoIjowLCJuYW1lIjoiQW5hbCIsInRyYW5zbGF0aW9uIjpbLTAuNTI2MDg2OTI2NDYwMjY2MSwtMC4yNDc4MjYwODQ0OTQ1OTA3NiwwXX0seyJtZXNoIjoxLCJuYW1lIjoiQ2F1ZGFsIiwidHJhbnNsYXRpb24iOlstMC44OTU2NTIxNzQ5NDk2NDYsLTAuMDMwNDM0NzgxNjg1NDcxNTM1LDBdfSx7Im1lc2giOjIsIm5hbWUiOiJEb3JzYWwgXHUyMDIyIGFudGVyaW9yIiwidHJhbnNsYXRpb24iOlswLjEzNDc4MjYxMjMyMzc2MSwwLjM1MjE3MzkyNDQ0NjEwNTk2LDBdfSx7Im1lc2giOjMsIm5hbWUiOiJEb3JzYWwgXHUyMDIyIHBvc3RlcmlvciIsInRyYW5zbGF0aW9uIjpbLTAuNTE3MzkxMzI0MDQzMjczOSwwLjE2MDg2OTU2ODU4NjM0OTUsMF19LHsibWVzaCI6NCwibmFtZSI6IkV5ZSBMIiwicm90YXRpb24iOlswLjEzNzk2ODgyMzMxMzcxMzA3LDAuNzM2NzIxOTkyNDkyNjc1OCwtMC42NDI4MDc1NDMyNzc3NDA1LDAuMTU4MTI2MDU2MTk0MzA1NDJdLCJzY2FsZSI6WzAuMDUwNDM0NzgzMTAxMDgxODUsMC4wMjE3MzkxMjg5NzcwNjAzMTgsMC4wNTA0MzQ3ODMxMDEwODE4NV0sInRyYW5zbGF0aW9uIjpbMC43ODg4NjcyOTQ3ODgzNjA2LDAuMDM4MzE4MDcxNTE0MzY4MDYsLTAuMTg3NDU5MjYwMjI1Mjk2MDJdfSx7Im1lc2giOjUsIm5hbWUiOiJFeWUgUiIsInJvdGF0aW9uIjpbMC42NDI4MDc2MDI4ODIzODUzLDAuMTU4MTI2MTAwODk3Nzg5LC0wLjEzNzk2ODg1MzExNjAzNTQ2LDAuNzM2NzIxOTMyODg4MDMxXSwic2NhbGUiOlswLjA1MDQzNDc4NjgyNjM3MjE1LDAuMDIxNzM5MTI3MTE0NDE1MTcsMC4wNTA0MzQ3ODMxMDEwODE4NV0sInRyYW5zbGF0aW9uIjpbMC43ODg4NjcyOTQ3ODgzNjA2LDAuMDM4MzE4MDcxNTE0MzY4MDYsMC4xODc0NTkyNjAyMjUyOTYwMl19LHsibWVzaCI6NiwibmFtZSI6IkdsaW50IEwiLCJyb3RhdGlvbiI6WzAuMTM3OTY4ODA4NDEyNTUxODgsMC43MzY3MjE5OTI0OTI2NzU4LC0wLjY0MjgwNzYwMjg4MjM4NTMsMC4xNTgxMjYwNTYxOTQzMDU0Ml0sInNjYWxlIjpbMC4wMTE1MjE3Mzk4ODUyMTA5OTEsMC4wMDYwODY5NTYyNDM5NjIwNDk1LDAuMDExNTIxNzM4OTUzODg4NDE2XSwidHJhbnNsYXRpb24iOlswLjgwNTk5ODc0MjU4MDQxMzgsMC4wNjAwMjg1OTc3MTI1MTY3ODUsLTAuMjA1NTI5NDA2NjY2NzU1NjhdfSx7Im1lc2giOjcsIm5hbWUiOiJHbGludCBSIiwicm90YXRpb24iOlswLjY0MjgwNzYwMjg4MjM4NTMsMC4xNTgxMjYxMTU3OTg5NTAyLC0wLjEzNzk2ODgyMzMxMzcxMzA3LDAuNzM2NzIxOTMyODg4MDMxXSwic2NhbGUiOlswLjAxMTUyMTczODk1Mzg4ODQxNiwwLjAwNjA4Njk1NjI0Mzk2MjA0OTUsMC4wMTE1MjE3Mzg5NTM4ODg0MTZdLCJ0cmFuc2xhdGlvbiI6WzAuODA1OTk4NzQyNTgwNDEzOCwwLjA2MDAyODU5NzcxMjUxNjc4NSwwLjIwNTUyOTQwNjY2Njc1NTY4XX0seyJtZXNoIjo4LCJuYW1lIjoiSXJpcyBMIiwicm90YXRpb24iOlswLjEzNzk2ODgyMzMxMzcxMzA3LDAuNzM2NzIxOTkyNDkyNjc1OCwtMC42NDI4MDc2MDI4ODIzODUzLDAuMTU4MTI2MDU2MTk0MzA1NDJdLCJzY2FsZSI6WzAuMDYwODY5NTY3MDk2MjMzMzcsMC4wMjE3MzkxMjg5NzcwNjAzMTgsMC4wNjA4Njk1NjMzNzA5NDMwN10sInRyYW5zbGF0aW9uIjpbMC43ODM1NjQwMzExMjQxMTUsMC4wMzY1NTAzMzkzMTEzNjEzMSwtMC4xNzU2NzQzNjM5NzA3NTY1M119LHsibWVzaCI6OSwibmFtZSI6IklyaXMgUiIsInJvdGF0aW9uIjpbMC42NDI4MDc2MDI4ODIzODUzLDAuMTU4MTI2MDg1OTk2NjI3OCwtMC4xMzc5Njg4MzgyMTQ4NzQyNywwLjczNjcyMTg3MzI4MzM4NjJdLCJzY2FsZSI6WzAuMDYwODY5NTYzMzcwOTQzMDcsMC4wMjE3MzkxMjcxMTQ0MTUxNywwLjA2MDg2OTU2MzM3MDk0MzA3XSwidHJhbnNsYXRpb24iOlswLjc4MzU2NDAzMTEyNDExNSwwLjAzNjU1MDMzOTMxMTM2MTMxLDAuMTc1Njc0MzYzOTcwNzU2NTNdfSx7Im1lc2giOjEwLCJuYW1lIjoiUGVjdG9yYWwgTCIsInRyYW5zbGF0aW9uIjpbMC4zNzM5MTMwNDk2OTc4NzYsLTAuMTA0MzQ3ODI1MDUwMzU0LC0wLjI2NTIxNzM5MzYzNjcwMzVdfSx7Im1lc2giOjExLCJuYW1lIjoiUGVjdG9yYWwgUiIsInRyYW5zbGF0aW9uIjpbMC4zNzM5MTMwNDk2OTc4NzYsLTAuMTA0MzQ3ODI1MDUwMzU0LDAuMjY1MjE3MzkzNjM2NzAzNV19LHsibWVzaCI6MTIsIm5hbWUiOiJQZWx2aWMgTCIsInRyYW5zbGF0aW9uIjpbMC4xOTU2NTIxODY4NzA1NzQ5NSwtMC4zNDM0NzgyNjI0MjQ0NjksLTAuMTMwNDM0NzgxMzEyOTQyNV19LHsibWVzaCI6MTMsIm5hbWUiOiJQZWx2aWMgUiIsInRyYW5zbGF0aW9uIjpbMC4xOTU2NTIxODY4NzA1NzQ5NSwtMC4zNDM0NzgyNjI0MjQ0NjksMC4xMzA0MzQ3ODEzMTI5NDI1XX0seyJtZXNoIjoxNCwibmFtZSI6IlNtaWxlIiwidHJhbnNsYXRpb24iOlstMC4yNjA4Njk1NjI2MjU4ODUsMCwwXX0seyJtZXNoIjoxNSwibmFtZSI6IlNvY2tldCBMIiwicm90YXRpb24iOlswLjEzNzk2ODgwODQxMjU1MTg4LDAuNzM2NzIxOTkyNDkyNjc1OCwtMC42NDI4MDc1NDMyNzc3NDA1LDAuMTU4MTI2MDU2MTk0MzA1NDJdLCJzY2FsZSI6WzAuMDc4MjYwODY4Nzg3NzY1NSwwLjAyNjA4Njk1NjI2MjU4ODUsMC4wNzgyNjA4Njg3ODc3NjU1XSwidHJhbnNsYXRpb24iOlswLjc3ODI2MDg4NjY2OTE1ODksMC4wMzQ3ODI2MDcxMDgzNTQ1NywtMC4xNjM4ODk0ODI2MTczNzgyM119LHsibWVzaCI6MTYsIm5hbWUiOiJTb2NrZXQgUiIsInJvdGF0aW9uIjpbMC42NDI4MDc2MDI4ODIzODUzLDAuMTU4MTI2MTAwODk3Nzg5LC0wLjEzNzk2ODgzODIxNDg3NDI3LDAuNzM2NzIxOTMyODg4MDMxXSwic2NhbGUiOlswLjA3ODI2MDg2ODc4Nzc2NTUsMC4wMjYwODY5NTQzOTk5NDMzNTIsMC4wNzgyNjA4Njg3ODc3NjU1XSwidHJhbnNsYXRpb24iOlswLjc3ODI2MDg4NjY2OTE1ODksMC4wMzQ3ODI2MDcxMDgzNTQ1NywwLjE2Mzg4OTQ4MjYxNzM3ODIzXX0seyJjaGlsZHJlbiI6WzAsMSwyLDMsNCw1LDYsNyw4LDksMTAsMTEsMTIsMTMsMTQsMTUsMTZdLCJtZXNoIjoxNywibmFtZSI6Ik9jZWxsYXJpcyBcdTIwMjIgQm9keSIsInRyYW5zbGF0aW9uIjpbMC4yNjA4Njk1NjI2MjU4ODUsMCwwXX1dLCJtYXRlcmlhbHMiOlt7ImRvdWJsZVNpZGVkIjp0cnVlLCJleHRlbnNpb25zIjp7IktIUl9tYXRlcmlhbHNfc3BlY3VsYXIiOnsic3BlY3VsYXJGYWN0b3IiOjAuNDM5OTk5OTk3NjE1ODE0Mn19LCJuYW1lIjoiSW5rIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC4wMTExMjYwODIzOTA1NDY3OTksMC4wMDgzNzMxMTgwMDU2OTI5NTksMC4wMTg5MTI5ODQwNTgyNjA5MTgsMV0sIm1ldGFsbGljRmFjdG9yIjowLCJyb3VnaG5lc3NGYWN0b3IiOjAuNDc5OTk5OTg5MjcxMTYzOTR9fSx7ImRvdWJsZVNpZGVkIjp0cnVlLCJleHRlbnNpb25zIjp7IktIUl9tYXRlcmlhbHNfc3BlY3VsYXIiOnsic3BlY3VsYXJGYWN0b3IiOjAuNDM5OTk5OTk3NjE1ODE0Mn19LCJuYW1lIjoiQW1iZXIgZmluIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMSwwLjI0Mjc5NjM0NjU0NTIxOTQyLDAuMDAyMjYyOTUzMjAzMTcxNDkxNiwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC40Nzk5OTk5ODkyNzExNjM5NH19LHsiZG91YmxlU2lkZWQiOnRydWUsImV4dGVuc2lvbnMiOnsiS0hSX21hdGVyaWFsc19zcGVjdWxhciI6eyJzcGVjdWxhckZhY3RvciI6MC40Mzk5OTk5OTc2MTU4MTQyfX0sIm5hbWUiOiJGaW4gcmF5IiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC44NDMzNjk3MjIzNjYzMzMsMC4xNTQxNTIyNTkyMzA2MTM3LDAuMDAwNjM4MTgyODU3MDczODQzNSwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC40Nzk5OTk5ODkyNzExNjM5NH19LHsiZG91YmxlU2lkZWQiOnRydWUsImV4dGVuc2lvbnMiOnsiS0hSX21hdGVyaWFsc19zcGVjdWxhciI6eyJzcGVjdWxhckZhY3RvciI6MC40Mzk5OTk5OTc2MTU4MTQyfX0sIm5hbWUiOiJQdXBpbCIsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuMDAwNjM4MTgyODU3MDczODQzNSwwLjAwMDgwNDY1ODUxMzUxNjE4NzcsMC4wMDUwMjgyMDM1OTU0Mjk2NTksMV0sIm1ldGFsbGljRmFjdG9yIjowLCJyb3VnaG5lc3NGYWN0b3IiOjAuMjMwMDAwMDA0MTcyMzI1MTN9fSx7ImRvdWJsZVNpZGVkIjp0cnVlLCJlbWlzc2l2ZUZhY3RvciI6WzEsMSwxXSwiZXh0ZW5zaW9ucyI6eyJLSFJfbWF0ZXJpYWxzX3NwZWN1bGFyIjp7InNwZWN1bGFyRmFjdG9yIjowLjQzOTk5OTk5NzYxNTgxNDJ9fSwibmFtZSI6IkdsaW50IiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC40Nzk5OTk5ODkyNzExNjM5NH19LHsiZG91YmxlU2lkZWQiOnRydWUsImV4dGVuc2lvbnMiOnsiS0hSX21hdGVyaWFsc19zcGVjdWxhciI6eyJzcGVjdWxhckZhY3RvciI6MC40Mzk5OTk5OTc2MTU4MTQyfX0sIm5hbWUiOiJJcmlzIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMSwwLjMyOTcyOTAyMDU5NTU1MDU0LDAuMDA0MTE2MTc3MDkzMjM3NjM4NSwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC40Nzk5OTk5ODkyNzExNjM5NH19LHsiZG91YmxlU2lkZWQiOnRydWUsImV4dGVuc2lvbnMiOnsiS0hSX21hdGVyaWFsc19zcGVjdWxhciI6eyJzcGVjdWxhckZhY3RvciI6MC40Mzk5OTk5OTc2MTU4MTQyfX0sIm5hbWUiOiJNb3V0aCIsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuMTMzMjA4NTEzMjU5ODg3NywwLjAxNDMxMDUxOTIxMDk5NDI0NCwwLjAwMjU4NTgyNTUxMDMyMzA0NzYsMV0sIm1ldGFsbGljRmFjdG9yIjowLCJyb3VnaG5lc3NGYWN0b3IiOjAuNDc5OTk5OTg5MjcxMTYzOTR9fSx7ImRvdWJsZVNpZGVkIjp0cnVlLCJleHRlbnNpb25zIjp7IktIUl9tYXRlcmlhbHNfc3BlY3VsYXIiOnsic3BlY3VsYXJGYWN0b3IiOjAuNDM5OTk5OTk3NjE1ODE0Mn19LCJuYW1lIjoiQ29wcGVyIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC40MzY4MTI3NTg0NDU3Mzk3NSwwLjA1ODE4NzE3OTI2NzQwNjQ2NCwwLjAwMDQ5MjUwMzgwODM0NTY0NTcsMV0sIm1ldGFsbGljRmFjdG9yIjowLCJyb3VnaG5lc3NGYWN0b3IiOjAuNDc5OTk5OTg5MjcxMTYzOTR9fSx7ImRvdWJsZVNpZGVkIjp0cnVlLCJleHRlbnNpb25zIjp7IktIUl9tYXRlcmlhbHNfc3BlY3VsYXIiOnsic3BlY3VsYXJGYWN0b3IiOjAuNDM5OTk5OTk3NjE1ODE0Mn19LCJuYW1lIjoiVGFuZ2VyaW5lIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMSwwLjE5Mzk3MjE3MDM1MjkzNTgsMC4wMDA2MzgxODI4NTcwNzM4NDM1LDFdLCJtZXRhbGxpY0ZhY3RvciI6MCwicm91Z2huZXNzRmFjdG9yIjowLjQ3OTk5OTk4OTI3MTE2Mzk0fX0seyJkb3VibGVTaWRlZCI6dHJ1ZSwiZXh0ZW5zaW9ucyI6eyJLSFJfbWF0ZXJpYWxzX3NwZWN1bGFyIjp7InNwZWN1bGFyRmFjdG9yIjowLjQzOTk5OTk5NzYxNTgxNDJ9fSwibmFtZSI6IlBlYXJsIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMSwwLjk0MDYwMDY5MzIyNTg2MDYsMC44OTkzODQ0OTg1OTYxOTE0LDFdLCJtZXRhbGxpY0ZhY3RvciI6MCwicm91Z2huZXNzRmFjdG9yIjowLjQ3OTk5OTk4OTI3MTE2Mzk0fX1dLCJtZXNoZXMiOlt7Im5hbWUiOiJBbmFsIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MCwiTk9STUFMIjoxfSwiaW5kaWNlcyI6MiwibWF0ZXJpYWwiOjB9LHsiYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MywiTk9STUFMIjo0fSwiaW5kaWNlcyI6NSwibWF0ZXJpYWwiOjF9LHsiYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6NiwiTk9STUFMIjo3fSwiaW5kaWNlcyI6NSwibWF0ZXJpYWwiOjJ9XX0seyJuYW1lIjoiQ2F1ZGFsIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6OCwiTk9STUFMIjo5fSwiaW5kaWNlcyI6MTAsIm1hdGVyaWFsIjowfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjExLCJOT1JNQUwiOjEyfSwiaW5kaWNlcyI6MTMsIm1hdGVyaWFsIjoxfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjE0LCJOT1JNQUwiOjE1fSwiaW5kaWNlcyI6MTMsIm1hdGVyaWFsIjoyfV19LHsibmFtZSI6IkRvcnNhbCBcdTIwMjIgYW50ZXJpb3IiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoxNiwiTk9STUFMIjoxN30sImluZGljZXMiOjE4LCJtYXRlcmlhbCI6MH0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoxOSwiTk9STUFMIjoyMH0sImluZGljZXMiOjIxLCJtYXRlcmlhbCI6MX0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoyMiwiTk9STUFMIjoyM30sImluZGljZXMiOjIxLCJtYXRlcmlhbCI6Mn1dfSx7Im5hbWUiOiJEb3JzYWwgXHUyMDIyIHBvc3RlcmlvciIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjI0LCJOT1JNQUwiOjI1fSwiaW5kaWNlcyI6MTgsIm1hdGVyaWFsIjowfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjI2LCJOT1JNQUwiOjI3fSwiaW5kaWNlcyI6MjEsIm1hdGVyaWFsIjoxfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjI4LCJOT1JNQUwiOjI5fSwiaW5kaWNlcyI6MjEsIm1hdGVyaWFsIjoyfV19LHsibmFtZSI6IlNwaGVyZS4wMDYiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjozMCwiTk9STUFMIjozMSwiVEVYQ09PUkRfMCI6MzJ9LCJpbmRpY2VzIjozMywibWF0ZXJpYWwiOjN9XX0seyJuYW1lIjoiU3BoZXJlLjAwMiIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjM0LCJOT1JNQUwiOjM1LCJURVhDT09SRF8wIjozNn0sImluZGljZXMiOjM3LCJtYXRlcmlhbCI6M31dfSx7Im5hbWUiOiJTcGhlcmUuMDA3IiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MzgsIk5PUk1BTCI6MzksIlRFWENPT1JEXzAiOjQwfSwiaW5kaWNlcyI6NDEsIm1hdGVyaWFsIjo0fV19LHsibmFtZSI6IlNwaGVyZS4wMDMiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo0MiwiTk9STUFMIjo0MywiVEVYQ09PUkRfMCI6NDR9LCJpbmRpY2VzIjo0MSwibWF0ZXJpYWwiOjR9XX0seyJuYW1lIjoiU3BoZXJlLjAwNSIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjQ1LCJOT1JNQUwiOjQ2LCJURVhDT09SRF8wIjo0N30sImluZGljZXMiOjQ4LCJtYXRlcmlhbCI6NX1dfSx7Im5hbWUiOiJTcGhlcmUuMDAxIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6NDksIk5PUk1BTCI6NTAsIlRFWENPT1JEXzAiOjUxfSwiaW5kaWNlcyI6NTIsIm1hdGVyaWFsIjo1fV19LHsibmFtZSI6IlBlY3RvcmFsIEwiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo1MywiTk9STUFMIjo1NH0sImluZGljZXMiOjU1LCJtYXRlcmlhbCI6MH0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo1NiwiTk9STUFMIjo1N30sImluZGljZXMiOjU4LCJtYXRlcmlhbCI6MX0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo1OSwiTk9STUFMIjo2MH0sImluZGljZXMiOjU4LCJtYXRlcmlhbCI6Mn1dfSx7Im5hbWUiOiJQZWN0b3JhbCBSIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6NjEsIk5PUk1BTCI6NjJ9LCJpbmRpY2VzIjo2MywibWF0ZXJpYWwiOjB9LHsiYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6NjQsIk5PUk1BTCI6NjV9LCJpbmRpY2VzIjo2NiwibWF0ZXJpYWwiOjF9LHsiYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6NjcsIk5PUk1BTCI6Njh9LCJpbmRpY2VzIjo2NiwibWF0ZXJpYWwiOjJ9XX0seyJuYW1lIjoiUGVsdmljIEwiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo2OSwiTk9STUFMIjo3MH0sImluZGljZXMiOjcxLCJtYXRlcmlhbCI6MH0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo3MiwiTk9STUFMIjo3M30sImluZGljZXMiOjc0LCJtYXRlcmlhbCI6MX0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo3NSwiTk9STUFMIjo3Nn0sImluZGljZXMiOjc0LCJtYXRlcmlhbCI6Mn1dfSx7Im5hbWUiOiJQZWx2aWMgUiIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjc3LCJOT1JNQUwiOjc4fSwiaW5kaWNlcyI6NzksIm1hdGVyaWFsIjowfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjgwLCJOT1JNQUwiOjgxfSwiaW5kaWNlcyI6ODIsIm1hdGVyaWFsIjoxfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjgzLCJOT1JNQUwiOjg0fSwiaW5kaWNlcyI6ODIsIm1hdGVyaWFsIjoyfV19LHsibmFtZSI6IlNtaWxlIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6ODUsIk5PUk1BTCI6ODYsIlRFWENPT1JEXzAiOjg3fSwiaW5kaWNlcyI6ODgsIm1hdGVyaWFsIjo2fV19LHsibmFtZSI6IlNwaGVyZS4wMDQiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo4OSwiTk9STUFMIjo5MCwiVEVYQ09PUkRfMCI6OTF9LCJpbmRpY2VzIjozMywibWF0ZXJpYWwiOjd9XX0seyJuYW1lIjoiU3BoZXJlIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6OTIsIk5PUk1BTCI6OTMsIlRFWENPT1JEXzAiOjk0fSwiaW5kaWNlcyI6NTIsIm1hdGVyaWFsIjo3fV19LHsibmFtZSI6Ik9jZWxsYXJpcyBcdTIwMjIgQm9keSIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjk1LCJOT1JNQUwiOjk2fSwiaW5kaWNlcyI6OTcsIm1hdGVyaWFsIjo4fSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjk4LCJOT1JNQUwiOjk5fSwiaW5kaWNlcyI6MTAwLCJtYXRlcmlhbCI6MH0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoxMDEsIk5PUk1BTCI6MTAyfSwiaW5kaWNlcyI6MTAzLCJtYXRlcmlhbCI6OX1dfV0sImFjY2Vzc29ycyI6W3siYnVmZmVyVmlldyI6MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjc1LCJtYXgiOlswLjI2NTIxNzM5MzYzNjcwMzUsMC4wNjA4Njk1NTk2NDU2NTI3NywwLjAxMjAwMDAwMDEwNDMwODEyOF0sIm1pbiI6Wy0wLjI5NTY1MjE4MDkxMDExMDUsLTAuMzEzMzE1MjEyNzI2NTkzLC0wLjAxMjAwMDAwMDEwNDMwODEyOF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NzUsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6Mjg4LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3IjozLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDksIm1heCI6WzAuMjEwMjc2NDY5NTg4Mjc5NzIsMC4wNDk5MTMwMzM4NDMwNDA0NjYsMC4wMDU1MjU1NjAxMTgyNTc5OTldLCJtaW4iOlstMC4yNDI0MzQ3Njk4Njg4NTA3LC0wLjI1NjkxODQ4OTkzMzAxMzksMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo0LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDksInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo1LCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MTA4LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo2LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDksIm1heCI6WzAuMjE3NDc4MjYwMzk3OTExMDcsMC4wMjQ1OTM5MDQ2MTQ0NDg1NDcsMC4wMDU1MjU1NjAxMTgyNTc5OTldLCJtaW4iOlstMC4yNDI0MzQ3Njk4Njg4NTA3LC0wLjI1NjkxODQ4OTkzMzAxMzksMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo3LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDksInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo4LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NzgsIm1heCI6WzAuMDE3MzkxMzI0MDQzMjczOTI2LDAuMzgwMzk5NjE0NTcyNTI1LDAuMDA1MzQ4Njc4Njc4Mjc0MTU1XSwibWluIjpbLTAuNjQ5MDA4OTI5NzI5NDYxNywtMC4zODAxOTk5MDkyMTAyMDUxLDBdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6OSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjc4LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MTAsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoyMjgsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjExLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NzcsIm1heCI6WzAuMDEwOTU2NTI1ODAyNjEyMzA1LDAuMzE5NTM1NjcyNjY0NjQyMzMsMC4wMDU0MTc1NjgxNDM0NTcxNzRdLCJtaW4iOlstMC41NDUxNjc1MDU3NDExMTk0LC0wLjMxOTM2Nzk0NTE5NDI0NDQsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxMiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjc3LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MTMsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxNzEsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjE0LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NzcsIm1heCI6WzAuMDE0NjA4NjgxMjAxOTM0ODE0LDAuMzE5NTM1NjcyNjY0NjQyMzMsMC4wMDU0MTc1NjgxNDM0NTcxNzRdLCJtaW4iOlstMC41NDUxNjc1MDU3NDExMTk0LC0wLjMxOTM2Nzk0NTE5NDI0NDQsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxNSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjc3LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MTYsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo4NywibWF4IjpbMC4yODY5NTY1NDg2OTA3OTU5LDAuMzY1MjE3Mzg3Njc2MjM5LDAuMDEyMDAwMDAwMTA0MzA4MTI4XSwibWluIjpbLTAuMzM5MTMwNDMxNDEzNjUwNSwwLjAxMTA4Njk0MDc2NTM4MDg2LC0wLjAxMjAwMDAwMDEwNDMwODEyOF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxNywiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjg3LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MTgsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjozMzYsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjE5LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTcsIm1heCI6WzAuMjMzNzExNjU5OTA4Mjk0NjgsMC4zMTA0MzQ3NTg2NjMxNzc1LDAuMDA1NDE3NTY4MTQzNDU3MTc0XSwibWluIjpbLTAuMjg4MjYwODc3MTMyNDE1NzcsMCwwXSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjIwLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTcsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyMSwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjEyNiwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MjIsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1NywibWF4IjpbMC4yNDM5MTMwNTQ0NjYyNDc1NiwwLjMxMDQzNDc1ODY2MzE3NzUsMC4wMDU0MTc1NjgxNDM0NTcxNzRdLCJtaW4iOlstMC4yNzUyNzc5NzIyMjEzNzQ1LDAsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyMywiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjU3LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MjQsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo4NywibWF4IjpbMC4yOTEzMDQzNDk4OTkyOTIsMC40MDg2OTU2Njc5ODIxMDE0NCwwLjAxMjAwMDAwMDEwNDMwODEyOF0sIm1pbiI6Wy0wLjI3MzkxMzA1NTY1ODM0MDQ1LC0wLjAzMDQzNDc4NzI3MzQwNjk4MiwtMC4wMTIwMDAwMDAxMDQzMDgxMjhdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MjUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo4NywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjI2LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTcsIm1heCI6WzAuMjM0NTQ3ODgzMjcyMTcxMDIsMC4zNDMzMDQzNjU4NzMzMzY4LDAuMDA1NDE3NTY4MTQzNDU3MTc0XSwibWluIjpbLTAuMjMwMDg2OTUyNDQ3ODkxMjQsLTAuMDI1NTY1MjIxOTA1NzA4MzEzLDBdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MjcsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1NywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjI4LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTcsIm1heCI6WzAuMjQ0Njk1NjQ4NTUwOTg3MjQsMC4zNDMzMDQzNjU4NzMzMzY4LDAuMDA1NDE3NTY4MTQzNDU3MTc0XSwibWluIjpbLTAuMjMwMDg2OTUyNDQ3ODkxMjQsLTAuMDA0MTI4Mjc3MzAxNzg4MzMsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyOSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjU3LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MzAsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywibWF4IjpbMC45NTEwNTY1OTk2MTcwMDQ0LDEsMS4wMDAwMDAxMTkyMDkyODk2XSwibWluIjpbLTAuOTUxMDU2NzE4ODI2Mjk0LC0xLC0xLjAwMDAwMDExOTIwOTI4OTZdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MzEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjMyLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3IjozMywiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjE4MCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MzQsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywibWF4IjpbMC45NTEwNTY1OTk2MTcwMDQ0LDEsMS4wMDAwMDAxMTkyMDkyODk2XSwibWluIjpbLTAuOTUxMDU2NzE4ODI2Mjk0LC0xLC0xLjAwMDAwMDExOTIwOTI4OTZdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MzUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjM2LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3IjozNywiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjE4MCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MzgsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyNiwibWF4IjpbMC43NSwxLDAuODY2MDI1NDQ3ODQ1NDU5XSwibWluIjpbLTAuNzUwMDAwMTE5MjA5Mjg5NiwtMSwtMC44NjYwMjU1MDc0NTAxMDM4XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjM5LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjYsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo0MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI2LCJ0eXBlIjoiVkVDMiJ9LHsiYnVmZmVyVmlldyI6NDEsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50Ijo3MiwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6NDIsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyNiwibWF4IjpbMC43NSwxLDAuODY2MDI1NDQ3ODQ1NDU5XSwibWluIjpbLTAuNzUwMDAwMTE5MjA5Mjg5NiwtMSwtMC44NjYwMjU1MDc0NTAxMDM4XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjQzLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjYsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo0NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI2LCJ0eXBlIjoiVkVDMiJ9LHsiYnVmZmVyVmlldyI6NDUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywibWF4IjpbMC45NTEwNTY1OTk2MTcwMDQ0LDEsMS4wMDAwMDAxMTkyMDkyODk2XSwibWluIjpbLTAuOTUxMDU2NzE4ODI2Mjk0LC0xLC0xLjAwMDAwMDExOTIwOTI4OTZdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NDYsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjQ3LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3Ijo0OCwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjE4MCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6NDksImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywibWF4IjpbMC45NTEwNTY1OTk2MTcwMDQ0LDEsMS4wMDAwMDAxMTkyMDkyODk2XSwibWluIjpbLTAuOTUxMDU2NzE4ODI2Mjk0LC0xLC0xLjAwMDAwMDExOTIwOTI4OTZdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NTAsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjUxLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3Ijo1MiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjE4MCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6NTMsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1NCwibWF4IjpbMCwwLjE3MzYyMDE0OTQ5MzIxNzQ3LC0wLjAzMDQzNDc4NzI3MzQwNjk4Ml0sIm1pbiI6Wy0wLjQ1OTUyMTg4OTY4NjU4NDUsLTAuMjc4NDAzMzcxNTcyNDk0NSwtMC4yODMxNzE4MDI3NTkxNzA1M10sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo1NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjU0LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NTUsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxNTYsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjU2LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsIm1heCI6WzAsMC4xMzg4OTYxMjI1NzQ4MDYyLDBdLCJtaW4iOlstMC4zNjc2MTc1MTc3MDk3MzIwNiwtMC4yMjI3MjI2NzkzNzY2MDIxNywtMC4yNDQ5ODI1MTA4MDUxM10sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo1NywiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NTgsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxMTcsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjU5LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsIm1heCI6WzAsMC4xMzg4OTYxMjI1NzQ4MDYyLDBdLCJtaW4iOlstMC4zNjc2MTc1MTc3MDk3MzIwNiwtMC4yMjI3MjI2NzkzNzY2MDIxNywtMC4yNDQ5ODI1MTA4MDUxM10sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo2MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NjEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1NCwibWF4IjpbMCwwLjE3MzYyMDE0OTQ5MzIxNzQ3LDAuMjgzMTcxODAyNzU5MTcwNTNdLCJtaW4iOlstMC40NTk1MjE4ODk2ODY1ODQ1LC0wLjI3ODQwMzM3MTU3MjQ5NDUsMC4wMzA0MzQ3ODcyNzM0MDY5ODJdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NjIsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1NCwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjYzLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MTU2LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo2NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJtYXgiOlswLDAuMTM4ODk2MTIyNTc0ODA2MiwwLjI0NDk4MjUxMDgwNTEzXSwibWluIjpbLTAuMzY3NjE3NTE3NzA5NzMyMDYsLTAuMjIyNzIyNjc5Mzc2NjAyMTcsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo2NSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NjYsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxMTcsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjY3LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsIm1heCI6WzAsMC4xMzg4OTYxMjI1NzQ4MDYyLDAuMjQ0OTgyNTEwODA1MTNdLCJtaW4iOlstMC4zNjc2MTc1MTc3MDk3MzIwNiwtMC4yMjI3MjI2NzkzNzY2MDIxNywwXSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjY4LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo2OSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQyLCJtYXgiOlswLjE2NTIxNzM5OTU5NzE2Nzk3LC0wLjAxMzkxMzAzNTM5Mjc2MTIzLC0wLjAzNjA4NzcwNjY4NTA2NjIyXSwibWluIjpbLTAuMjU4NzkxMDI5NDUzMjc3NiwtMC4zMjE3MzkxMzcxNzI2OTksLTAuMTQ0Nzc5MTQ1NzE3NjIwODVdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NzAsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MiwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjcxLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MTIwLCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo3MiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQxLCJtYXgiOlswLjEzMjE3Mzg5NTgzNTg3NjQ2LDAsMF0sIm1pbiI6Wy0wLjIwNzAzMjgyOTUyMzA4NjU1LC0wLjI1NzM5MTI3Mzk3NTM3MjMsLTAuMTIxNDkwMzg5MTA4NjU3ODRdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NzMsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjc0LCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6OTAsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjc1LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDEsIm1heCI6WzAuMTI0MjQyMDY3MzM3MDM2MTMsMCwwXSwibWluIjpbLTAuMjA3MDMyODI5NTIzMDg2NTUsLTAuMjU3MzkxMjczOTc1MzcyMywtMC4xMjE0OTAzODkxMDg2NTc4NF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo3NiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQxLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NzcsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MiwibWF4IjpbMC4xNjUyMTczOTk1OTcxNjc5NywtMC4wMTM5MTMwMzUzOTI3NjEyMywwLjE0NDc3OTE0NTcxNzYyMDg1XSwibWluIjpbLTAuMjU4NzkxMDI5NDUzMjc3NiwtMC4zMjE3MzkxMzcxNzI2OTksMC4wMzYwODc3MDY2ODUwNjYyMl0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo3OCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQyLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NzksImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxMjAsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjgwLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDEsIm1heCI6WzAuMTMyMTczODk1ODM1ODc2NDYsMCwwLjEyMTQ5MDM4OTEwODY1Nzg0XSwibWluIjpbLTAuMjA3MDMyODI5NTIzMDg2NTUsLTAuMjU3MzkxMjczOTc1MzcyMywwXSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjgxLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDEsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo4MiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjkwLCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo4MywiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQxLCJtYXgiOlswLjEyNDI0MjA2NzMzNzAzNjEzLDAsMC4xMjE0OTAzODkxMDg2NTc4NF0sIm1pbiI6Wy0wLjIwNzAzMjgyOTUyMzA4NjU1LC0wLjI1NzM5MTI3Mzk3NTM3MjMsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo4NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQxLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6ODUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo2NSwibWF4IjpbMS4yOTA4MTAzNDY2MDMzOTM2LC0wLjEzMDE4OTU1MjkwMzE3NTM1LDAuMTA5MTI0NTU2MTgzODE1XSwibWluIjpbMS4xNjM4NTIwOTU2MDM5NDI5LC0wLjE0OTEwODQ4NDM4NzM5Nzc3LC0wLjEwOTEyNDU1NjE4MzgxNV0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo4NiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjY1LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6ODcsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo2NSwidHlwZSI6IlZFQzIifSx7ImJ1ZmZlclZpZXciOjg4LCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6Mjg4LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo4OSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJtYXgiOlswLjk1MTA1NjU5OTYxNzAwNDQsMSwxLjAwMDAwMDExOTIwOTI4OTZdLCJtaW4iOlstMC45NTEwNTY3MTg4MjYyOTQsLTEsLTEuMDAwMDAwMTE5MjA5Mjg5Nl0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo5MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6OTEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywidHlwZSI6IlZFQzIifSx7ImJ1ZmZlclZpZXciOjkyLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsIm1heCI6WzAuOTUxMDU2NTk5NjE3MDA0NCwxLDEuMDAwMDAwMTE5MjA5Mjg5Nl0sIm1pbiI6Wy0wLjk1MTA1NjcxODgyNjI5NCwtMSwtMS4wMDAwMDAxMTkyMDkyODk2XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjkzLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo5NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJ0eXBlIjoiVkVDMiJ9LHsiYnVmZmVyVmlldyI6OTUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MDgsIm1heCI6WzEuMDI1MjE3Mjk0NjkyOTkzMiwwLjQ2NTMwODQyNzgxMDY2ODk1LDAuMzA1Mjk1NDA3NzcyMDY0Ml0sIm1pbiI6Wy0xLjAzOTEzMDQ0OTI5NTA0NCwtMC40NjA3MzY5MzAzNzAzMzA4LC0wLjMwNTI5NTQwNzc3MjA2NDJdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6OTYsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MDgsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo5NywiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjIwMDQsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjk4LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6Mjg4LCJtYXgiOlswLjgzNDc4MjY2MDAwNzQ3NjgsMC40NTQ5MTQ5Mjc0ODI2MDUsMC4zMDE5NzA1MTE2NzQ4ODFdLCJtaW4iOlstMC45NDc4MjYwODc0NzQ4MjMsLTAuNDU5ODc3MTAzNTY3MTIzNCwtMC4zMDE5NzA1MTE2NzQ4ODFdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6OTksImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyODgsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxMDAsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50Ijo4NjQsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjEwMSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjIxNiwibWF4IjpbMC44MDg2OTU2MTQzMzc5MjExLDAuNDUwNjIxOTYyNTQ3MzAyMjUsMC4yOTkzMDg1Mzg0MzY4ODk2NV0sIm1pbiI6Wy0wLjkyNjA4Njk2MjIyMzA1MywtMC40NTg0ODM1NDY5NzIyNzQ4LC0wLjI5OTMwODUzODQzNjg4OTY1XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjEwMiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjIxNiwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjEwMywiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjg2NCwidHlwZSI6IlNDQUxBUiJ9XSwiYnVmZmVyVmlld3MiOlt7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6OTAwLCJieXRlT2Zmc2V0IjowLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6OTAwLCJieXRlT2Zmc2V0Ijo5MDAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1NzYsImJ5dGVPZmZzZXQiOjE4MDAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1ODgsImJ5dGVPZmZzZXQiOjIzNzYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1ODgsImJ5dGVPZmZzZXQiOjI5NjQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoyMTYsImJ5dGVPZmZzZXQiOjM1NTIsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1ODgsImJ5dGVPZmZzZXQiOjM3NjgsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1ODgsImJ5dGVPZmZzZXQiOjQzNTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MzYsImJ5dGVPZmZzZXQiOjQ5NDQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MzYsImJ5dGVPZmZzZXQiOjU4ODAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo0NTYsImJ5dGVPZmZzZXQiOjY4MTYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MjQsImJ5dGVPZmZzZXQiOjcyNzIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MjQsImJ5dGVPZmZzZXQiOjgxOTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjozNDIsImJ5dGVPZmZzZXQiOjkxMjAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MjQsImJ5dGVPZmZzZXQiOjk0NjQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MjQsImJ5dGVPZmZzZXQiOjEwMzg4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MTA0NCwiYnl0ZU9mZnNldCI6MTEzMTIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoxMDQ0LCJieXRlT2Zmc2V0IjoxMjM1NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjY3MiwiYnl0ZU9mZnNldCI6MTM0MDAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2ODQsImJ5dGVPZmZzZXQiOjE0MDcyLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6Njg0LCJieXRlT2Zmc2V0IjoxNDc1NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjI1MiwiYnl0ZU9mZnNldCI6MTU0NDAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2ODQsImJ5dGVPZmZzZXQiOjE1NjkyLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6Njg0LCJieXRlT2Zmc2V0IjoxNjM3NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjEwNDQsImJ5dGVPZmZzZXQiOjE3MDYwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MTA0NCwiYnl0ZU9mZnNldCI6MTgxMDQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2ODQsImJ5dGVPZmZzZXQiOjE5MTQ4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6Njg0LCJieXRlT2Zmc2V0IjoxOTgzMiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjY4NCwiYnl0ZU9mZnNldCI6MjA1MTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2ODQsImJ5dGVPZmZzZXQiOjIxMjAwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0IjoyMTg4NCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6MjI1MjAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo0MjQsImJ5dGVPZmZzZXQiOjIzMTU2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzYwLCJieXRlT2Zmc2V0IjoyMzU4MCwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6MjM5NDAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjI0NTc2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDI0LCJieXRlT2Zmc2V0IjoyNTIxMiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjM2MCwiYnl0ZU9mZnNldCI6MjU2MzYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjozMTIsImJ5dGVPZmZzZXQiOjI1OTk2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzEyLCJieXRlT2Zmc2V0IjoyNjMwOCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjIwOCwiYnl0ZU9mZnNldCI6MjY2MjAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoxNDQsImJ5dGVPZmZzZXQiOjI2ODI4LCJ0YXJnZXQiOjM0OTYzfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzEyLCJieXRlT2Zmc2V0IjoyNjk3MiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjMxMiwiYnl0ZU9mZnNldCI6MjcyODQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoyMDgsImJ5dGVPZmZzZXQiOjI3NTk2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0IjoyNzgwNCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6Mjg0NDAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo0MjQsImJ5dGVPZmZzZXQiOjI5MDc2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzYwLCJieXRlT2Zmc2V0IjoyOTUwMCwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6Mjk4NjAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjMwNDk2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDI0LCJieXRlT2Zmc2V0IjozMTEzMiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjM2MCwiYnl0ZU9mZnNldCI6MzE1NTYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2NDgsImJ5dGVPZmZzZXQiOjMxOTE2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjQ4LCJieXRlT2Zmc2V0IjozMjU2NCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjMxMiwiYnl0ZU9mZnNldCI6MzMyMTIsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjMzNTI0LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0IjozNDE2MCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjIzNCwiYnl0ZU9mZnNldCI6MzQ3OTYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjM1MDMyLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0IjozNTY2OCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjY0OCwiYnl0ZU9mZnNldCI6MzYzMDQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2NDgsImJ5dGVPZmZzZXQiOjM2OTUyLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzEyLCJieXRlT2Zmc2V0IjozNzYwMCwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6Mzc5MTIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjM4NTQ4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MjM0LCJieXRlT2Zmc2V0IjozOTE4NCwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6Mzk0MjAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjQwMDU2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NTA0LCJieXRlT2Zmc2V0Ijo0MDY5MiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjUwNCwiYnl0ZU9mZnNldCI6NDExOTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoyNDAsImJ5dGVPZmZzZXQiOjQxNzAwLCJ0YXJnZXQiOjM0OTYzfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDkyLCJieXRlT2Zmc2V0Ijo0MTk0MCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjQ5MiwiYnl0ZU9mZnNldCI6NDI0MzIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoxODAsImJ5dGVPZmZzZXQiOjQyOTI0LCJ0YXJnZXQiOjM0OTYzfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDkyLCJieXRlT2Zmc2V0Ijo0MzEwNCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjQ5MiwiYnl0ZU9mZnNldCI6NDM1OTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1MDQsImJ5dGVPZmZzZXQiOjQ0MDg4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NTA0LCJieXRlT2Zmc2V0Ijo0NDU5MiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjI0MCwiYnl0ZU9mZnNldCI6NDUwOTYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo0OTIsImJ5dGVPZmZzZXQiOjQ1MzM2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDkyLCJieXRlT2Zmc2V0Ijo0NTgyOCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjE4MCwiYnl0ZU9mZnNldCI6NDYzMjAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo0OTIsImJ5dGVPZmZzZXQiOjQ2NTAwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDkyLCJieXRlT2Zmc2V0Ijo0Njk5MiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjc4MCwiYnl0ZU9mZnNldCI6NDc0ODQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo3ODAsImJ5dGVPZmZzZXQiOjQ4MjY0LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NTIwLCJieXRlT2Zmc2V0Ijo0OTA0NCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjU3NiwiYnl0ZU9mZnNldCI6NDk1NjQsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjUwMTQwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0Ijo1MDc3NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjQyNCwiYnl0ZU9mZnNldCI6NTE0MTIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjUxODM2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0Ijo1MjQ3MiwidGFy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IwAgACMAIgAiACMAJQAiACUAJAAkACUAJwAkACcAJgAmACcAKQAmACkAKAAoACkAKwAoACsAKgAqACsALQAqAC0ALAAsAC0ALwAsAC8ALgAuAC8AMQAuADEAMAABADIAMwABADMAAwADADMANAADADQABQAFADQANQAFADUABwAHADUANgAHADYACQAJADYANwAJADcACwALADcAOAALADgADQANADgAOQANADkADwAPADkAOgAPADoAEQARADoAOwARADsAEwATADsAPAATADwAFQAVADwAPQAVAD0AFwAXAD0APgAXAD4AGQAZAD4APwAZAD8AGwAbAD8AQAAbAEAAHQAdAEAAQQAdAEEAHwAfAEEAQgAfAEIAIQAhAEIAQwAhAEMAIwAjAEMARAAjAEQAJQAlAEQARQAlAEUAJwAnAEUARgAnAEYAKQApAEYARwApAEcAKwArAEcASAArAEgALQAtAEgASQAtAEkALwAvAEkASgAvAEoAMQAAAAAAAAAAAAAAAIAe3Ai++CMEPduFsTvSvlO+nHFMPcIPtTsiCQ2+cDiCPAAAAADGNFq+KHnJPAAAAACGbRa+YK/wu9uFsTvGvGi+sDA6vMIPtTtCPBy+dDcFvQAAAAD+uHG+1BtOvQAAAADUdCC+1IZivduFsTvSQHi+0jyvvcIPtTsKCh2+9lCWvQAAAABi93K+lpDovQAAAACcYBm+ppe7vduFsTsGTW2+XR4RvsIPtTt6cg++mpHavQAAAADo712+3RQpvgAAAAD6IwS+hh/6vduFsTuecUy+0X1BvsIPtTugzeG9H2sJvgAAAACQrS6+E5xUvgAAAAB4sbW9iwQXvtuFsTscjgy+baZpvsIPtTsczoK9cY8fvgAAAACwYMq97d12vgAAAAAY5Sm9CYknvtuFsTucbYO9UJqBvsIPtTtA+6O8l9IovgAAAAAAtf28QJmCvgAAAAAAhmI63QoqvtuFsTsAPa860oqDvsIPtTsYga48lTQlvgAAAABs/gY9zZl/vgAAAAAc5Sk903QgvtuFsTuebYM900B4vsIPtTsAbno9+SAVvgAAAACGusE9QbpmvgAAAACM1Kc93wEJvtuFsTu61AE+O/lTvsIPtTtexcs9hi/xvQAAAABYoh0+25M6vgAAAAAY9+s9Yl7UvduFsTsEijY+BUkkvsIPtTtw0P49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DgATABIADgASAA0ADwAUABgADwAYABMAEQAWABUAEQAVABAAEgAXABYAEgAWABEAEwAYABcAEwAXABIAFAAZAB0AFAAdABgAFgAbABoAFgAaABUAFwAcABsAFwAbABYAGAAdABwAGAAcABcAGQAeACIAGQAiAB0AGwAgAB8AGwAfABoAHAAhACAAHAAgABsAHQAiACEAHQAhABwAHgAjACcAHgAnACIAIAAlACQAIAAkAB8AIQAmACUAIQAlACAAIgAnACYAIgAmACEAIwAoACwAIwAsACcAJQAqACkAJQApACQAJgArACoAJgAqACUAJwAsACsAJwArACYAKAAtADEAKAAxACwAKgAvAC4AKgAuACkAKwAwAC8AKwAvACoALAAxADAALAAwACsALQAyADYALQA2ADEALwA0ADMALwAzAC4AMAA1ADQAMAA0AC8AMQA2ADUAMQA1ADAAMgA3ADsAMgA7ADYANAA5ADgANAA4ADMANQA6ADkANQA5ADQANgA7ADoANgA6ADUANwA8AEAANwBAADsAOQA+AD0AOQA9ADgAOgA/AD4AOgA+ADkAOwBAAD8AOwA/ADoAAAAAAPMENb/zBDW/Dc3UPvMENT+echK/GHkWPwAAAAC9G0+/Dc3UPvMENb+echK/3CgsP/MENT+TwF++cXhzPwAAAAB7N56+3CgsP/MENb+TwF++3CgsP/MENT+NwF8+cnhzPwAAAAB5N54+3CgsP/MENb+NwF8+Dc3UPvMENT+dchI/GnkWPwAAAAC+G08/Dc3UPvMENb+dchI/AAAAAPMENT/yBDU/AACAMwAAAAABAIA/AAAAAPMENb/yBDU/AAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACADM3UvvMENT+dchI/GHkWvwAAAADAG08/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7MVrPznewL7NlvY8uMFtPwwxvb7BpWw+6LRnP9C7tr6uRMc+QqxaPyWJsL4VrBw/5Qk4P2TBqL5CqS0/KsUpP9/vob4wakA/L20YPz1Pkb5X31M/9mIBP2n3eb4W12Y/niDDPr8AUb53bHY/3g1tPpctEL49DH8/UHeLPbtDWL0AABEAEgAAABIAAQACABMAFAACABQAAwADABQAFQADABUABAAEABUAFgAEABYABQAGABcAGAAGABgABwAHABgAGQAHABkACAAIABkAGgAIABoACQAKABsAHAAKABwACwALABwAHQALAB0ADAAMAB0AHgAMAB4ADQANAB4AHwANAB8ADgAOAB8AIAAOACAADwAPACAAIQAPACEAEAARACIAIwARACMAEgATACQAJQATACUAFAAUACUAJgAUACYAFQAVACYAJwAVACcAFgAXACgAKQAXACkAGAAYACkAKgAYACoAGQAZACoAKwAZACsAGgAbACwALQAbAC0AHAAcAC0ALgAcAC4AHQAdAC4ALwAdAC8AHgAeAC8AMAAeADAAHwAfADAAMQAfADEAIAAgADEAMgAgADIAIQAiADMANAAiADQAIwAkADUANgAkADYAJQAlADYANwAlADcAJgAmADcAOAAmADgAJwAoADkAOgAoADoAKQApADoAOwApADsAKgAqADsAPAAqADwAKwAsAD0APgAsAD4ALQAtAD4APwAtAD8ALgAuAD8AQAAuAEAALwAvAEAAQQAvAEEAMAAwAEEAQgAwAEIAMQAxAEIAQwAxAEMAMgAzAEQARQAzAEUANAA1AEYARwA1AEcANgA2AEcASAA2AEgANwA3AEgASQA3AEkAOAA5AEoASwA5AEsAOgA6AEsATAA6AEwAOwA7AEwATQA7AE0APAA9AE4ATwA9AE8APgA+AE8AUAA+AFAAPwA/AFAAUQA/AFEAQABAAFEAUgBAAFIAQQBBAFIAUwBBAFMAQgBCAFMAVABCAFQAQwBEAFUAVgBEAFYARQBGAFcAWABGAFgARwBHAFgAWQBHAFkASABIAFkAWgBIAFoASQBKAFsAXABKAFwASwBLAFwAXQBLAF0ATABMAF0AXgBMAF4ATQBOAF8AYABOAGAATwBPAGAAYQBPAGEAUABQAGEAYgBQAGIAUQBRAGIAYwBRAGMAUgBSAGMAZABSAGQAUwBTAGQAZQBTAGUAVABVAGYAZwBVAGcAVgBXAGgAaQBXAGkAWABYAGkAagBYAGoAWQBZAGoAawBZAGsAWgBbAGwAbQBbAG0AXABcAG0AbgBcAG4AXQBdAG4AbwBdAG8AXgBfAHAAcQBfAHEAYABgAHEAcgBgAHIAYQBhAHIAcwBhAHMAYgBiAHMAdABiAHQAYwBjAHQAdQBjAHUAZABkAHUAdgBkAHYAZQBmAHcAeABmAHgAZwBoAHkAegBoAHoAaQBpAHoAewBpAHsAagBqAHsAfABqAHwAawBsAH0AfgBsAH4AbQBtAH4AfwBtAH8AbgBuAH8AgABuAIAAbwBwAIEAggBwAIIAcQBxAIIAgwBxAIMAcgByAIMAhAByAIQAcwBzAIQAhQBzAIUAdAB0AIUAhgB0AIYAdQB1AIYAhwB1AIcAdgB3AIgAiQB3AIkAeAB5AIoAiwB5AIsAegB6AIsAjAB6AIwAewB7AIwAjQB7AI0AfAB9AI4AjwB9AI8AfgB+AI8AkAB+AJAAfwB/AJAAkQB/AJEAgACBAJIAkwCBAJMAggCCAJMAlACCAJQAgwCDAJQAlQCDAJUAhACEAJUAlgCEAJYAhQCFAJYAlwCFAJcAhgCGAJcAmACGAJgAhwCIAJkAmgCIAJoAiQCKAJsAnACKAJwAiwCLAJwAnQCLAJ0AjACMAJ0AngCMAJ4AjQCOAJ8AoACOAKAAjwCPAKAAoQCPAKEAkACQAKEAogCQAKIAkQCSAKMApACSAKQAkwCTAKQApQCTAKUAlACUAKUApgCUAKYAlQCVAKYApwCVAKcAlgCWAKcAqACWAKgAlwCXAKgAqQCXAKkAmACZAKoAqwCZAKsAmgCbAKwArQCbAK0AnACcAK0ArgCcAK4AnQCdAK4ArwCdAK8AngCfALAAsQCfALEAoACgALEAsgCgALIAoQChALIAswChALMAogCjALQAtQCjALUApACkALUAtgCkALYApQClALYAtwClALcApgCmALcAuACmALgApwCnALgAuQCnALkAqACoALkAugCoALoAqQCqALsAvACqALwAqwCsAL0AvgCsAL4ArQCtAL4AvwCtAL8ArgCuAL8AwACuAMAArwCwAMEAwgCwAMIAsQCxAMIAwwCxAMMAsgCyAMMAxACyAMQAswC0AMUAxgC0AMYAtQC1AMYAxwC1AMcAtgC2AMcAyAC2AMgAtwC3AMgAyQC3AMkAuAC4AMkAygC4AMoAuQC5AMoAywC5AMsAugC7AMwAzQC7AM0AvAC9AM4AzwC9AM8AvgC+AM8A0AC+ANAAvwC/ANAA0QC/ANEAwADBANIA0wDBANMAwgDCANMA1ADCANQAwwDDANQA1QDDANUAxADFANYA1wDFANcAxgDGANcA2ADGANgAxwDHANgA2QDHANkAyADIANkA2gDIANoAyQDJANoA2wDJANsAygDKANsA3ADKANwAywDMAN0A3gDMAN4AzQDOAN8A4ADOAOAAzwDPAOAA4QDPAOEA0ADQAOEA4gDQAOIA0QDSAOMA5ADSAOQA0wDTAOQA5QDTAOUA1ADUAOUA5gDUAOYA1QDWAOcA6ADWAOgA1wDXAOgA6QDXAOkA2ADYAOkA6gDYAOoA2QDZAOoA6wDZAOsA2gDaAOsA7ADaAOwA2wDbAOwA7QDbAO0A3ADdAO4A7wDdAO8A3gDfAPAA8QDfAPEA4ADgAPEA8gDgAPIA4QDhAPIA8wDhAPMA4gDjAPQA9QDjAPUA5ADkAPUA9gDkAPYA5QDlAPYA9wDlAPcA5gDnAPgA+QDnAPkA6ADoAPkA+gDoAPoA6QDpAPoA+wDpAPsA6gDqAPsA/ADqAPwA6wDrAPwA/QDrAP0A7ADsAP0A/gDsAP4A7QDuAP8AAAHuAAAB7wDwAAEBAgHwAAIB8QDxAAIBAwHxAAMB8gDyAAMBBAHyAAQB8wD0AAUBBgH0AAYB9QD1AAYBBwH1AAcB9gD2AAcBCAH2AAgB9wD4AAkBCgH4AAoB+QD5AAoBCwH5AAsB+gD6AAsBDAH6AAwB+wD7AAwBDQH7AA0B/AD8AA0BDgH8AA4B/QD9AA4BDwH9AA8B/gD/ABABEQH/ABEBAAEBARIBEwEBARMBAgECARMBFAECARQBAwEDARQBFQEDARUBBAEFARYBFwEFARcBBgEGARcBGAEGARgBBwEHARgBGQEHARkBCAEJARoBGwEJARsBCgEKARsBHAEKARwBCwELARwBHQELAR0BDAEMAR0BHgEMAR4BDQENAR4BHwENAR8BDgEOAR8BIAEOASABDwEQASEBIgEQASIBEQESASMBJAESASQBEwETASQBJQETASUBFAEUASUBJgEUASYBFQEWAScBKAEWASgBFwEXASgBKQEXASkBGAEYASkBKgEYASoBGQEaASsBLAEaASwBGwEbASwBLQEbAS0BHAEcAS0BLgEcAS4BHQEdAS4BLwEdAS8BHgEeAS8BMAEeATABHwEfATABMQEfATEBIAEhATIBMwEhATMBIgEjATQBNQEjATUBJAEkATUBNgEkATYBJQElATYBNwElATcBJgEnATgBOQEnATkBKAEoATkBOgEoAToBKQEpAToBOwEpATsBKgErATwBPQErAT0BLAEsAT0BPgEsAT4BLQEtAT4BPwEtAT8BLgEuAT8BQAEuAUABLwEvAUABQQEvAUEBMAEwAUEBQgEwAUIBMQEyAUMBRAEyAUQBMwE0AUUBRgE0AUYBNQE1AUYBRwE1AUcBNgE2AUcBSAE2AUgBNwE4AUkBSgE4AUoBOQE5AUoBSwE5AUsBOgE6AUsBTAE6AUwBOwE8AU0BTgE8AU4BPQE9AU4BTwE9AU8BPgE+AU8BUAE+AVABPwE/AVABUQE/AVEBQAFAAVEBUgFAAVIBQQFBAVIBUwFBAVMBQgFDAVQBVQFDAVUBRAFFAVYBVwFFAVcBRgFGAVcBWAFGAVgBRwFHAVgBWQFHAVkBSAFJAVoBWwFJAVsBSgFKAVsBXAFKAVwBSwFLAVwBXQFLAV0BTAFNAV4BXwFNAV8BTgFOAV8BYAFOAWABTwFPAWABYQFPAWEBUAFQAWEBYgFQAWIBUQFRAWIBYwFRAWMBUgFSAWMBZAFSAWQBUwFUAWUBZgFUAWYBVQFWAWcBaAFWAWgBVwFXAWgBaQFXAWkBWAFYAWkBagFYAWoBWQFaAWsBbAFaAWwBWwFbAWwBbQFbAW0BXAFcAW0BbgFcAW4BXQFeAW8BcAFeAXABXwFfAXABcQFfAXEBYAFgAXEBcgFgAXIBYQFhAXIBcwFhAXMBYgFiAXMBdAFiAXQBYwFjAXQBdQFjAXUBZAFlAXYBdwFlAXcBZgFnAXgBeQFnAXkBaAFoAXkBegFoAXoBaQFpAXoBewFpAXsBagFrAXwBfQFrAX0BbAFsAX0BfgFsAX4BbQFtAX4BfwFtAX8BbgFvAYABgQFvAYEBcAFwAYEBggFwAYIBcQFxAYIBgwFxAYMBcgFyAYMBhAFyAYQBcwFzAYQBhQFzAYUBdAF0AYUBhgF0AYYBdQF2AYcBiAF2AYgBdwF4AYkBigF4AYoBeQF5AYoBiwF5AYsBegF6AYsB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eQBsAHkAbQBuAHoAewBuAHsAbwBwAHwAfQBwAH0AcQByAH4AfwByAH8AcwB0AIAAgQB0AIEAdQB2AIIAgwB2AIMAdwB4AIQAhQB4AIUAeQB6AIYAhwB6AIcAewB8AIgAiQB8AIkAfQB+AIoAiwB+AIsAfwCAAIwAjQCAAI0AgQCCAI4AjwCCAI8AgwCEAJAAkQCEAJEAhQCGAJIAkwCGAJMAhwCIAJQAlQCIAJUAiQCKAJYAlwCKAJcAiwCMAJgAmQCMAJkAjQCOAJoAmwCOAJsAjwCQAJwAnQCQAJ0AkQCSAJ4AnwCSAJ8AkwCUAKAAoQCUAKEAlQCWAKIAowCWAKMAlwCYAKQApQCYAKUAmQCaAKYApwCaAKcAmwCcAKgAqQCcAKkAnQCeAKoAqwCeAKsAnwCgAKwArQCgAK0AoQCiAK4ArwCiAK8AowCkALAAsQCkALEApQCmALIAswCmALMApwCoALQAtQCoALUAqQCqALYAtwCqALcAqwCsALgAuQCsALkArQCuALoAuwCuALsArwCwALwAvQCwAL0AsQCyAL4AvwCyAL8AswC0AMAAwQC0AMEAtQC2AMIAwwC2AMMAtwC4AMQAxQC4AMUAuQC6AMYAxwC6AMcAuwC8AMgAyQC8AMkAvQC+AMoAywC+AMsAvwDAAMwAzQDAAM0AwQDCAM4AzwDCAM8AwwDEANAA0QDEANEAxQDGANIA0wDGANMAxwDIANQA1QDIANUAyQDKANYA1wDKANcAywDMANgA2QDMANkAzQDOANoA2wDOANsAzwDQANwA3QDQAN0A0QDSAN4A3wDSAN8A0wDUAOAA4QDUAOEA1QDWAOIA4wDWAOMA1wDYAOQA5QDYAOUA2QDaAOYA5wDaAOcA2wDcAOgA6QDcAOkA3QDeAOoA6wDeAOsA3wDgAOwA7QDgAO0A4QDiAO4A7wDiAO8A4wDkAPAA8QDkAPEA5QDmAPIA8wDmAPMA5wDoAPQA9QDoAPUA6QDqAPYA9wDqAPcA6wDsAPgA+QDsAPkA7QDuAPoA+wDuAPsA7wDwAPwA/QDwAP0A8QDyAP4A/wDyAP8A8wD0AAABAQH0AAEB9QD2AAIBAwH2AAMB9wD4AAQBBQH4AAUB+QD6AAYBBwH6AAcB+wD8AAgBCQH8AAkB/QD+AAoBCwH+AAsB/wAAAQwBDQEAAQ0BAQECAQ4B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DgAEAA4ABQAGAA8AEAAGABAABwAHABAAEQAHABEACAAJABIAEwAJABMACgALABQAFQALABUADAAMABUAFgAMABYADQANABYAFwANABcADgAPABgAGQAPABkAEAAQABkAGgAQABoAEQASABsAHAASABwAEwAUAB0AHgAUAB4AFQAVAB4AHwAVAB8AFgAWAB8AIAAWACAAFwAYACEAIgAYACIAGQAZACIAIwAZACMAGgAbACQAJQAbACUAHAAdACYAJwAdACcAHgAeACcAKAAeACgAHwAfACgAKQAfACkAIAAhACoAKwAhACsAIgAiACsALAAiACwAIwAkAC0ALgAkAC4AJQAmAC8AMAAmADAAJwAnADAAMQAnADEAKAAoADEAMgAoADIAKQAqADMANAAqADQAKwArADQANQArADUALAAtADYANwAtADcALgAvADgAOQAvADkAMAAwADkAOgAwADoAMQAxADoAOwAxADsAMgAzADwAPQAzAD0ANAA0AD0APgA0AD4ANQA2AD8AQAA2AEAANwA4AEEAQgA4AEIAOQA5AEIAQwA5AEMAOgA6AEMARAA6AEQAOwA8AEUARgA8AEYAPQA9AEYARwA9AEcAPgA/AEgASQA/AEkAQABBAEoASwBBAEsAQgBCAEsATABCAEwAQwBDAEwATQBDAE0ARABFAE4ATwBFAE8ARgBGAE8AUABGAFAARwBIAFEAUgBIAFIASQBKAFMAVABKAFQASwBLAFQAVQBLAFUATABMAFUAVgBMAFYATQBOAFcAWABOAFgATwBPAFgAWQBPAFkAUABRAFoAWwBRAFsAUgBTAFwAXQBTAF0AVABUAF0AXgBUAF4AVQBVAF4AXwBVAF8AVgBXAGAAYQBXAGEAWABYAGEAYgBYAGIAWQBaAGMAZABaAGQAWwBcAGUAZgBcAGYAXQBdAGYAZwBdAGcAXgBeAGcAaABeAGgAXwBgAGkAagBgAGoAYQBhAGoAawBhAGsAYgBjAGwAbQBjAG0AZABlAG4AbwBlAG8AZgBmAG8AcABmAHAAZwBnAHAAcQBnAHEAaABpAHIAcwBpAHMAagBqAHMAdABqAHQAawBsAHUAdgBsAHYAbQBuAHcAeABuAHgAbwBvAHgAeQBvAHkAcABwAHkAegBwAHoAcQByAHsAfAByAHwAcwBzAHwAfQBzAH0AdAB1AH4AfwB1AH8AdgB3AIAAgQB3AIEAeAB4AIEAggB4AIIAeQB5AIIAgwB5AIMAegB7AIQAhQB7AIUAfAB8AIUAhgB8AIYAfQB+AIcAiAB+AIgAfwCAAIkAigCAAIoAgQCBAIoAiwCBAIsAggCCAIsAjACCAIwAgwCEAI0AjgCEAI4AhQCFAI4AjwCFAI8AhgCHAJAAkQCHAJEAiACJAJIAkwCJAJMAigCKAJMAlACKAJQAiwCLAJQAlQCLAJUAjACNAJYAlwCNAJcAjgCOAJcAmACOAJgAjwCQAJkAmgCQAJoAkQCSAJsAnACSAJwAkwCTAJwAnQCTAJ0AlACUAJ0AngCUAJ4AlQCWAJ8AoACWAKAAlwCXAKAAoQCXAKEAmACZAKIAowCZAKMAmgCbAKQApQCbAKUAnACcAKUApgCcAKYAnQCdAKYApwCdAKcAngCfAKgAqQCfAKkAoACgAKkAqgCgAKoAoQCiAKsArACiAKwAowCkAK0ArgCkAK4ApQClAK4ArwClAK8ApgCmAK8AsACmALAApwCoALEAsgCoALIAqQCpALIAswCpALMAqgCrALQAtQCrALUArACtALYAtwCtALcArgCuALcAuACuALgArwCvALgAuQCvALkAsACxALoAuwCxALsAsgCyALsAvACyALwAswC0AL0AvgC0AL4AtQC2AL8AwAC2AMAAtwC3AMAAwQC3AMEAuAC4AMEAwgC4AMIAuQC6AMMAxAC6AMQAuwC7AMQAxQC7AMUAvAC9AMYAxwC9AMcAvgC/AMgAyQC/AMkAwADAAMkAygDAAMoAwQDBAMoAywDBAMsAwgDDAMwAzQDDAM0AxADEAM0AzgDEAM4AxQDGAM8A0ADGANAAxwDIANEA0gDIANIAyQDJANIA0wDJANMAygDKANMA1ADKANQAywDMANUA1gDMANYAzQDNANYA1wDNANcAzgDPAAAAAQDPAAEA0ADRAAIAAwDRAAMA0gDSAAMABADSAAQA0wDTAAQABQDTAAUA1ADVAAYABwDVAAcA1gDWAAcACADWAAgA1wA=");var{sin:Ze,cos:it,PI:zl,abs:Ea,max:Is,min:Tr,floor:Bl}=Math,Ps=2*zl;function D_(s,e){let t=831,n=[],i=null,r=()=>(t=t*16807%2147483647)/2147483647,o=Z=>Z[Bl(r()*Z.length)],a=e*1.06,l=[],c=[],u=[],h=[],f=[],d=[];function g(Z,te,ne,ce,A,Te){return{x:Z,y:te,z:ne,i:ce,j:A,k:Te}}function x(Z,te,ne,ce){for(let A of[Z,te,ne]){if(A.index===void 0||A.ink!==ce){A.index=c.length/3,A.ink=ce,c.push(A.x,A.y,-A.z);let Te=Math.hypot(A.i,A.j,A.k)||1;u.push(A.i/Te,A.j/Te,A.k/Te);let pe=i?3:ce===12246994?1:ce&67108864?4:ce>16777215?2:0;if(h.push(ce>>16&255,ce>>8&255,ce&255,pe),i){let se=Is(0,(A.y-i.y)/i.L);f.push(se*se*i.L*(i.fern?.158:.083),i.phase,i.fern?.91:.68)}else f.push(0,0,0)}d.push(A.index)}}function m(){let Z=new _t;return Z.setAttribute("position",new gt(c,3)),Z.setAttribute("normal",new gt(u,3)),Z.setAttribute("pigment",new Zs(h,4,!0)),Z.setAttribute("motion",new gt(f,3)),Z.setIndex(d),Z}function p(Z,te,ne){for(let ce=0;ce<Z.length;ce++){let A=(ce+1)%Z.length;x(Z[ce],te[ce],te[A],ne),x(Z[ce],Z[A],te[A],ne)}}let T=[1,2,4].map(Z=>new rr(1,Z).attributes.position);function S(Z,te,ne,ce,A){let Te=o([2381689,2644601,2641522,3041415,2774389]),pe=T[ne>20?0:ne>12?1:2],se=[];for(let X=0;X<pe.count;X++){let ye=pe.getX(X),K=pe.getY(X),re=pe.getZ(X),ge=.26*Ze(Z+ne),Ee=.135*it(Z*4),E=[[ye+ge*K,.83,1,ge,0],[-ye+.24*re,.79,-1,0,.24],[K+Ee*ye+.105*re,.69,Ee,1,.105],[-re-.32*K,.84,0,-.32,-1],[.67*ye+.71*K-.42*re,.82,.67,.71,-.42]],_=1+.057*Ze(6*ye+Z)*it(7*K+ne),U=ye,B=K,W=re;for(let[le,J,Se,be,ee]of E)le*_>J&&(_=J/le,U=Se,B=be,W=ee);let F=new I(Z+ce*_*(ye+.14*K),te+A*K*_,ne+ce*re*_*.63);if(se[X%3]={p:F,n:new I(U/ce,(B-.14*U)/A,W/(ce*.63)).normalize()},X%3===2){let[le,J,Se]=se.map(ee=>ee.p),be=J.clone().sub(le).cross(Se.clone().sub(le)).normalize();x(...se.map(({p:ee,n:fe})=>(fe.lerp(be,.49),g(ee.x,ee.y,ee.z,fe.x,fe.y,-fe.z))),Te)}}}function v(Z,te,ne,ce){let Te=ne>18?2:ne>12?4:6,pe=ne>18?20:ne>12?44:96;for(let se=0;se<Te;se++){let K=function(ge,Ee){let E=4*ge+X+.72*Ee,_=7*ge-X,U=ye*(.06+.94*Ee)*(1+.165*Ze(E)+.059*Ze(_)+.018*Ee*it(13*ge+X)),B=ce*(Ee*Ee*(.56+.54*se/Te+.095*it(E)+.041*Ze(_)+.012*Ze(13*ge+X))+.27*Ee*Ze(ge)+.13*Ee);return new I(Z+U*it(ge),te+B-.11*ce,ne+U*Ze(ge))},X=se*2.4+Z,ye=ce*(.91-.72*se/Te),re;for(let ge of ne>16?[0,.5,.82,.95,1]:[0,.25,.47,.64,.76,.84,.91,.96,.991,1]){let Ee=Array.from({length:pe},(E,_)=>{let U=Ps*_/pe,B=K(U,ge),W=K(U+.003,ge).sub(K(U-.003,ge)),F=K(U,ge+.002).sub(K(U,ge-.002)),le=W.cross(F).normalize();le.z*B.z+le.x*B.x+le.y*B.y>0&&le.negate();let J=Is(0,(ge-.94)/.06);return le.y+=J*2.6,g(B.x,B.y,B.z,le.x,le.y,-le.z)});re&&p(re,Ee,(ge===1?15979942:13985159)|167772160|(ge===1?67108864:0)),re=Ee}}}function w(Z,te,ne,ce){let A=s<e?16749116:Z<-s*ne/a*.32?16406145:Z>0?15615861:16224080,Te=ne>16?4:ne>10?7:12;function pe(se,X,ye,K,re,ge,Ee,E,_){let U=new I(K,re,ge).normalize(),B=new I(U.y,-U.x,0).normalize(),W=B.clone().cross(U),F=ye>16?[[-.15,1],[.38,.9],[.83,.73],[1,.49],[1.1,.01]]:[[-.17,1.13],[.27,.98],[.52,.91],[.77,.82],[.94,.69],[1,.55],[1.075,.32],[1.1,.01]],le=_;for(let[J,Se]of F){if(_&&J<0||E&&J>1)continue;let be=Array.from({length:Te},(ee,fe)=>{let Ie=Ps*fe/Te,Ae=B.clone().multiplyScalar(it(Ie)).addScaledVector(W,Ze(Ie)),me=Ae.clone().multiplyScalar(Ee*(E?.99-.21*J:Se)),Ne=Ae.addScaledVector(U,!E&&J>.94?1.6:.17);return g(se+K*J+me.x+.22*Ee*Ze(J*zl),X+re*J+me.y,ye+ge*J+me.z,Ne.x,Ne.y,-Ne.z)});le&&p(le,be,(!E&&J>=1?16770494:A)|50331648),le=be}if(E)for(let J of[-1,1])pe(se+K,X+re,ye+ge,K*.36+J*re*(.19+r()*.62),re*(.54+r()*.42),ge*.33+(r()-.5)*re,Ee*.79,E-1,le)}for(let se=-2;se<=2;se++)pe(Z,te,ne,se*ce*.151,ce*(.38+.18*r()),ce*(r()-.5)*.52,.094*ce,ne>18?1:2)}function R(Z,te,ne,ce,A){let Te=ne>16?8:ne>11?12:20;function pe(se,X,ye,K,re,ge,Ee=Te){let E;for(let _=0;_<ge.length;_++){let[U,B,W]=ge[_],F=ge[Is(0,_-1)],le=ge[Tr(ge.length-1,_+1)],J=le[1]-F[1],Se=le[0]-F[0],be=Array.from({length:Ee},(ee,fe)=>{let Ie=Ps*fe/Ee,Ae=it(Ie),me=Ze(Ie),Ne=U*(1+.052*it(5*Ie+se)+.023*Ze(9*Ie)),L=A==="table"?Tr(1,Is(0,(B+.08)*2.5)):1;return g(Z+ce*(se*L+ye*(Ne*Ae+B*K)),te+ce*ye*(B+re*Ne*me),ne+ce*(X*L+ye*Ne*me),J*Ae,-Se-K*Ae*J,-J*me-re*Se)});E&&p(E,be,W|33554432),E=be}}if(A==="table")for(let[se,X,ye]of[[-.22,.19,.79],[.39,-.28,.51],[-.48,-.32,.38]]){pe(se,X,ye,.04,.13,[[.32,-.22],[.24,.04,9781580],[.15,.32,10045778],[.62,.51,12015702],[1,.59,15302999],[.99,.66,16767894],[.65,.7,16753763],[.001,.72,16753763]],Te*3);for(let K=0;K<Te*2;K++){let re=K*2.4,ge=.91*Math.sqrt(K/(Te*2));pe(se+ye*(.03+ge*it(re)),X+ye*ge*Ze(re),ye,0,0,[[.065,.58+.13*ge*Ze(re)],[.052,.75+.13*ge*Ze(re)-.05*ge,16756597],[.01,.79+.13*ge*Ze(re)-.05*ge,16768925]],5)}}else if(A==="finger")for(let se=0;se<16;se++){let X=se*2.4,ye=Math.sqrt(se/16);pe(.58*ye*it(X),.56*ye*Ze(X),1.13-.37*ye+.16*it(se*4),.32*ye*it(X),0,[[.23,-.42],[.21,.36,7886012],[.164,.78,9920981],[.16,.92,11500269],[.115,1.02,13213180],[.003,1.06,14995199]])}else for(let se=0;se<10;se++){let X=se*2.4,ye=Math.sqrt(se/10);pe(.65*ye*it(X),.77*ye*Ze(X),1.1-.34*ye+.16*Ze(X),.29*ye*it(X),.48,[[.13,-.48],[.115,.46,2451073],[.27,.65,1678737],[.33,.82,3257753],[.29,.94,6675641],[.18,.96,10418133],[.108,.87,4052907],[.001,.84,1273714]])}}function C(Z,te,ne,ce){let Te=ce*.69,pe=ne>17?60:128,se;for(let[X,ye]of[[.001,-.19],[.68,-.19],[.94,-.02],[.993,.115],[1,.202],[.98,.295],[.92,.46],[.81,.64],[.65,.8],[.45,.91],[.26,.97],[.12,.94],[.001,.82]]){let K=Array.from({length:pe},(re,ge)=>{let Ee=Ps*ge/pe,E=X*Te*(1+.023*it(5*Ee)),_=(ge%2?.23:-.23)*X;return g(Z+E*it(Ee),te+Te*(ye+.055+.023*(ge%2)*X+.095*X*Ze(Ee)),ne+E*Ze(Ee),it(Ee)*X-Ze(Ee)*_,Is(.08,ye),.09-Ze(Ee)*X-it(Ee)*_)});se&&p(se,K,(X<.01?8399158:ye===.202?16768922:15829572)|301989888),se=K}}function D(Z,te,ne,ce){for(let A=-2;A<=2;A++){let Te=Z,pe=te,se=ne;for(let X=0;X<4;X++){let ye=A*.29+.21*Ze(X*3+A),K=ce*(.145+.06*r()),re=Ze(ye)*K,ge=it(ye)*K,Ee=o([8633657,7455553,11721029,4297272]),E=.86*Ze(A*4+X*2.4+Z),_=it(E),U=Ze(E),B;for(let[W,F,le]of[[.001,-.24,1],[.49,-.19,1],[.9,-.14,1],[1,0,0],[.91,.14,-1],[.001,.19,-1]]){let J=Array.from({length:ne>12?12:24},(Se,be)=>{let ee=Ps*be/(ne>12?12:24),fe=it(ee)*W*(.83+.22*Ze(ee))*(1+.065*it(7*ee)),Ie=Ze(ee)*W,Ae=F-.32*fe*fe+.13*fe*Ie,me=fe*_+Ae*U,Ne=.82*fe+le*(-.64*fe+.13*Ie),L=Ie*.72+.13*le*fe,oe=Ne*_-le*U;return g(Te+re+ge*me+re*Ie,pe+ge-re*me+ge*Ie,se+K*(Ae*_-fe*U),(ge*oe+re*L)/K,(ge*L-re*oe)/K,le*_+Ne*U)});B&&p(B,J,(le===0?11589970:Ee)|33554432),B=J}Te+=re*1.82,pe+=ge*1.82,se+=A*.045}}}function M(Z,te,ne,ce){for(let A=0;A<12;A++)n.push({x:Z+r()*.5,y:te,z:ne+r()*.33,L:ce*(.43+.7*r()),bend:r()*1.32-.66,phase:r()*Ps,ink:o([2141314,8437074,3057272,1738353,9553251])})}let y=s<e,P=y?[[.1,.44,31,.32,3],[.88,.49,32,.37,2.7],[.44,.51,27,.24,2],[.22,.53,22,.24,1.7],[.77,.55,23,.31,1.8],[.02,.5,18,.23,2],[.08,.54,15,.22,1.5],[.275,.575,14,.17,1.12],[.06,.602,13,.21,1.2],[.13,.648,12.4,.2,1.12],[.239,.682,12.1,.126,.78],[.025,.7,11.7,.151,.68],[.89,.6,17,.25,1.6],[.77,.634,15,.2,1.4],[.96,.649,14,.2,1],[.742,.68,13,.16,.87],[.92,.69,12.6,.215,1],[.685,.704,12,.082,.61],[.957,.742,11,.19,.71],[.04,.786,10.5,.181,.75],[.18,.804,10,.112,.61],[.11,.835,9.4,.32,.74],[.86,.818,9.6,.3,.97],[.57,.864,9,.3,.72]]:[[.1,.26,32,.22,6],[.28,.42,30,.18,3.9],[.46,.54,32,.12,2.6],[.96,.41,29,.26,4],[.72,.5,27,.16,3],[.58,.56,25,.13,2.5],[.12,.46,23,.24,3.6],[.9,.56,22,.25,2.7],[.36,.58,22,.14,2.4],[.46,.63,19,.105,1.7],[.63,.62,19,.108,1.8],[.01,.32,15,.165,4.3],[.12,.4,14,.14,3.35],[.21,.48,13.2,.109,2.8],[.054,.5,13,.17,2.2],[.144,.558,12,.154,2.05],[.318,.607,12.3,.118,1.86],[.092,.667,10.9,.165,1.53],[.215,.71,10.7,.128,1.1],[.035,.759,9.95,.13,1.05],[.8,.623,14,.146,1.5],[.93,.637,13.2,.135,1.48],[.675,.696,12.6,.124,1.22],[.858,.74,11.75,.168,1.06],[.985,.76,11,.1,.9],[.615,.77,11,.068,.82],[.95,.869,9,.102,.6],[.2,.969,7.3,.15,.7],[.02,.95,7.8,.127,.6]];for(let[Z,te,ne,ce,A]of P){let Te=(Z-.5)*s*ne/a,pe=(.41-te)*e*ne/a,se=Tr(ce*s*ne/a,ne*.27);pe>-3.6&&S(Te-.08,pe-A*.54-2.3,ne+.25,se*1.08,2.8),S(Te,pe-A*.7,ne,se,A)}M(0,-4.57,7.4,1.7);let z=m(),G=new xt(z,new $t({side:Rt})),q=new pr,Q=new I,Y=new I(0,-1,0);function de(Z,te){return q.set(Q,new I((Z-s*.5)/a,(e*.41-te)/a,-1).normalize()),q.intersectObject(G,!1)[0]}function H(Z,te){return q.set(new I(Z,10,-te),Y),q.intersectObject(G,!1)[0]?.point.y??-10}let xe=Tr(1,s/e*.92);function he(Z,te,ne,ce){let A=ce*e*xe;for(let Te=0;Te<110;Te++){let pe=Te*2.4,se=Math.sqrt(Te)*.16*A,X=te*s+it(pe)*se,ye=ne*e+Ze(pe)*se;if(X<A*.5||X>s-A*.5||l.some(U=>Math.hypot(U.x-X,U.y-ye)<(A+U.radius)*.49))continue;let K=de(X,ye);if(!K||Ea(K.face.normal.y)<.44||K.point.z<-20)continue;let{x:re,y:ge,z:Ee}=K.point,E=-Ee;if(H(re,E)>ge+.08)continue;let _={species:Z,X:re,Y:ge,D:E,size:A*E/a,x:X,y:ye,radius:A};return l.push(_),_}}let De=(...Z)=>R(...Z,"table"),Ge=(...Z)=>R(...Z,"finger"),tt=(...Z)=>R(...Z,"trumpet"),et;y?(he(w,.213,.539,.162),he(Ge,.085,.551,.117),he(v,.129,.638,.126),he(De,.322,.583,.134),et=he(D,.705,.626,.142),he(tt,.88,.642,.13),he(C,.862,.666,.137),he(C,.681,.681,.077),he(D,.617,.641,.061)):(he(w,.074,.337,.086),he(Ge,.121,.391,.079),he(w,.222,.473,.103),he(v,.126,.553,.107),he(De,.306,.605,.145),he(tt,.11,.695,.087),et=he(D,.222,.698,.093),he(Ge,.785,.628,.095),he(w,.862,.623,.105),he(De,.963,.648,.093),he(tt,.682,.696,.103),he(C,.873,.732,.12),he(C,.764,.751,.075));let je=n;n=[];for(let Z of y?[.104]:[.106]){let te=y?10.55:7.96,ne=3;for(let ce=-ne;ce<=ne;ce++){let A=(Z-.5)*s*te/a+.098*ce,Te=H(A,te);l.some(pe=>Math.hypot(pe.X-A,pe.D-te)<.71*pe.size)||n.push({fern:!0,x:A,y:Is(-4.44,Te-.11),z:te,L:(y?1.29:1.76)*(.94+.16*it(ce*3)),bend:ce*.127+.2,phase:ce*.38,ink:9422920})}}for(let{species:Z,X:te,Y:ne,D:ce,size:A}of l)ne>-9&&Z(te,ne,ce,A);let $=[];for(let Z=0;Z<1200&&$.length<(y?4:9);Z++){let te=Bl(r()*s),ne=Bl(e*(.63+(y?.176:.36)*r()));if(Ea(te/s-.49)<(y?.042:.124)||!y&&et&&Ea(te-et.x)<et.radius*1.12&&ne<et.y+e*.18||$.some(([Te,pe])=>Math.hypot(Te-te,pe-ne)<e*(y?.041:.067)))continue;let ce=4.4*a/(ne-.41*e),A=(te-s*.5)*ce/a;if(!((de(te,ne)?.distance??1/0)<Math.hypot(A,ce,4.4)||H(A,ce)>-4.4)){$.push([te,ne]);for(let Te=0;Te<9;Te++){let pe=je[(Z*14+Te)%je.length],se=A+(r()-.5)*(y?.35:.62),X=ce+(r()-.5)*.36,ye=Math.round(s*.5+a*se/X),K=Math.round(e*.41+a*4.4/X);ye<1||ye>=s-1||K>=e||n.push({...pe,x:se,y:-4.4,z:X,L:(y?.51:.72)*(.78+.55*r())})}}}z.dispose(),G.material.dispose();let ie=[[-130,5],[130,5],[130,45],[-130,45]].map(([Z,te])=>g(Z,-4.4,te,0,1,0));x(ie[0],ie[1],ie[2],12246994),x(ie[0],ie[2],ie[3],12246994);for(let{x:Z,y:te,z:ne,L:ce,bend:A,phase:Te,ink:pe,fern:se}of n){if(Ea(Z)>s*ne/(2*a)+ce||te+ce<-.59*e*ne/a)continue;if(i={y:te,L:ce,phase:Te,fern:se},se){let K=ne<8?20:ne<12?14:8,re;for(let ge=0;ge<=K;ge++){let Ee=ge/K,E=ce*Ee*A,_=Z+E,U=te+ce*Ee*(1-A*A*.35),B=[-1,1].map(W=>g(_+W*.014*ce,U,ne,W*.24,.32,1));if(re){x(re[0],re[1],B[0],pe),x(re[1],B[1],B[0],pe);let W=ce*.095*Math.pow(Ze(zl*(.03+.94*Ee)),.59);for(let F=0;F<2;F++){let le=F*2-1,J=_+le*W,Se=U+.068*ce,be=g(J,Se,ne+.04*le,le*.58,.75,1),ee=g(.5*(J+_),Se-.046*ce,ne-.048,le*.27,.16,1);x(re[F],ee,be,4428344),x(re[F],B[F],ee,pe),x(ee,B[F],be,11391816)}}re=B}continue}let X,ye=ne<8?10:ne>12?3:5;for(let K=0;K<=ye;K++){let re=K/ye,ge=Te+re*3,Ee=A*re,E=Z+ce*re*Ee,_=te+ce*re*(1-.47*Ee*Ee),U=ne+.23*ce*re*it(Te),B=.043*ce*(1-.52*re)*(K===ye?.27:1),W=[-1,0,1].map(F=>g(E+F*B*it(ge),_-Ee*F*B,U+F*B*Ze(ge)+F*F*B*.32,Ze(ge)+F*.49,.31-Ee*Ze(ge),it(ge)-F*.48));if(X)for(let F=0;F<2;F++)x(X[F],W[F],W[F+1],pe),x(X[F],W[F+1],X[F+1],pe);X=W}}let Re=m();return Re.userData.colonies=l.length,Re}function Vl(){return[.36,Math.sqrt(1-.36*.36-.31*.31),.31]}var Mf=`
uniform sampler2D cells;
float ribbons(vec2 uv,float t){
 vec4 w=sin(6.2831853*vec4(2.*uv.x+uv.y,3.*uv.y-uv.x,5.*uv.x-3.*uv.y,uv.x+5.*uv.y)+t*vec4(1.,-2.,2.,-1.));
 uv+=vec2(dot(w,vec4(11.,-6.,3.,1.6)),dot(w,vec4(4.,9.,-2.,3.)))/320.;
 return texture2D(cells,uv).r;
}`,bf="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.99999,1.);}",U_=`
varying vec2 st;
void main(){
 vec2 p=st*5.;
 float a=10.,b=10.,c=10.;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
  vec2 cell=floor(p)+vec2(float(i),float(j));
  float k=dot(mod(cell,5.),vec2(1.,5.));
  vec2 diff=p-cell-.5-vec2(.32*sin(k*13.91),.34*cos(k*8.51));
  float d=dot(diff,diff);
  c=min(c,max(b,d));b=min(b,max(a,d));a=min(a,d);
 }
 float edge=(sqrt(b)-sqrt(a))/(1.+.95*exp(-9.*(c-a)));
 gl_FragColor=vec4(vec3(.84*exp(-324.*edge*edge)+.16*exp(-46.*edge*edge)),1.);
}`,wa=`
uniform vec4 beams[3];
float sunlight(vec2 uv){
 float y=1.-uv.y, light=0.;
 for(int i=0;i<3;i++){
  vec4 b=beams[i];
  float r=abs(uv.x-b.x-y*b.y)/(b.z*(.72+.62*y));
  light+=b.w*(1.-smoothstep(.16,1.,r));
 }
 return light;
}
`,N_=Mf+wa+`
varying vec2 st;uniform float time,aspect;
void main(){
 float y=1.-st.y;
 vec3 col=mix(vec3(.45,.87,.84),vec3(.114,.60,.67),smoothstep(-.05,.22,y));
 col=mix(col,vec3(.034,.396,.53),smoothstep(.15,.49,y));
 col=mix(col,vec3(.024,.17,.28),smoothstep(.44,1.,y));
 if(aspect<1.&&y<.05)col+=.38*ribbons(vec2(st.x*(.92+4.6*y),.125+6.56*y),time*.393)*pow(1.-20.*y,2.);
 float beam=sunlight(st);
 col+=vec3(.38,.38,.26)*beam*(.84-.56*y);
 col+=vec3(.38,.23,.13)*beam*exp(-19.*y);
 gl_FragColor=vec4(col,1.);
}`,kl=`
uniform vec3 sun;
vec2 projectLight(vec3 p){return (p.xz-p.y*sun.xz/sun.y+vec2(0.,13.))/vec2(42.,28.);}
`,O_=kl+`
uniform float time,aspect;
attribute vec4 pigment;attribute vec3 motion;
varying vec3 point,dir;varying vec4 tone;
void main(){
 point=position;
 point.x+=motion.x*sin(time*motion.z+motion.y);
 dir=normal;tone=pigment;
 float d=-point.z;
 gl_Position=vec4(2.12*point.x/aspect,2.12*point.y+.18*d,.99*d-2.5,d);
}`,F_=Mf+kl+wa+`
uniform sampler2D heights;uniform float time,aspect;
varying vec3 point,dir;varying vec4 tone;
void main(){
 vec3 n=normalize(dir);
 float kind=floor(tone.a*255.+.5);
 float d=dot(n,sun);
 if(kind==3.)d=abs(d);
 vec2 shadowUV=.5+.5*projectLight(point);
 float cover=0.;
 for(int i=0;i<4;i++){
  vec2 offset=vec2(float(i%2),float(i/2))-.5;
  float roof=texture2D(heights,shadowUV+offset/1024.).r*20.-10.;
  cover+=.25*smoothstep(.06,.33,roof-point.y);
 }
 d=max(0.,d)*(1.-.63*cover);
 float band=.52+.16*d+.28*smoothstep(.22,.304,d)+.25*smoothstep(.7,.78,d);
 if(kind==1.)band=.69+.26*d;
 if(kind==3.)band*=1.13;
 if(kind==4.)band=.49+.48*band;
 vec3 rgb=tone.rgb*(vec3(band)+vec3(0.,0.,.14));
 vec2 screen=vec2(.5,.59)+1.06*point.xy/(-point.z*vec2(aspect,1.));
 float light=sunlight(screen)*d*(1.-cover);
 if(kind==1.){
  float reach=(screen.y-(aspect<1.?.32:.26))/.095;
  light*=.14+.86*exp(-reach*reach);
 }
 rgb*=.94;
 rgb+=light*(tone.rgb*vec3(.49,.32,.14)+vec3(.14,.105,.042));
 if(kind<1.5&&n.y>.27&&d>.18){
  float glow=ribbons((point.xz-point.y*sun.xz/sun.y)/(kind==1.?5.9:3.65),time*.393);
  rgb+=tone.rgb*(.72+.94*light)*max(0.,glow-.05)*d*n.y*(kind==1.?.85:1.);
 }
 gl_FragColor=vec4(mix(rgb,vec3(.02,.435,.56),clamp((-point.z-14.)*.056,.014,.97)),1.);
}`,B_=`
attribute vec4 drift;uniform float time,aspect,resolution;
varying float opacity,particle;
void main(){
 vec2 p=position.xy;
 if(drift.x<0.){
  p.y=fract(p.y+time*drift.y);p.x+=.018*sin(time+drift.z)/aspect;
 }
 gl_Position=vec4(p*2.-1.,.45,1.);
 gl_PointSize=max(1.,position.z*resolution);
 opacity=drift.w;particle=position.z;
}`,z_=`
varying float opacity,particle;
void main(){
 vec2 p=gl_PointCoord*2.-1.;
 p.y*=1.1;
 float r=length(p);
 if(r>1.)discard;
 if(particle<.003){gl_FragColor=vec4(.79,1.,1.,.36);return;}
 float rim=smoothstep(.42,.94,r);
 vec3 c=mix(vec3(.03,.25,.35),vec3(.73,.98,1.),rim);
 float gleam=1.-smoothstep(.11,.32,length((p+vec2(.3,.57))*vec2(1.,1.7)));
 gl_FragColor=vec4(mix(c,vec3(1.),gleam),opacity*(.14+.63*rim+gleam)*(1.-smoothstep(.91,1.,r)));
}`;function Sf(s,e){let t=new Yt(512,512,{depthBuffer:!1,wrapS:dn,wrapT:dn}),n=new Yt(1024,1024),i=[new Je,new Je,new Je];function r(w){let R=Math.min(1,1/o.aspect.value);function C(D,M,y,P,z){let G=D*2.39;i[D].set(M+R*.025*Ze(.28*w+G),R*(y+.012*it(.37*w+G)),P*(.65+.35*R)*(1+.095*Ze(.51*w+G)),z*(.9+.1*it(.69*w+G)))}C(0,.376,-.29,.07,.71),C(1,.645,-.19,.149,1),C(2,.831,-.034,.048,.58)}let o={beams:{value:i},time:{value:0},sun:{value:new I(...Vl())},aspect:{value:1},resolution:{value:1},cells:{value:t.texture},heights:{value:n.texture}},a=new bi,l=new vi,c=new Ti(2,2),u=new wt({vertexShader:bf,fragmentShader:U_,depthTest:!1}),h=new wt({side:Rt,uniforms:{sun:o.sun},vertexShader:kl+`
  varying float h;void main(){h=.5+position.y/20.;gl_Position=vec4(projectLight(position),-position.y/10.,1.);}`,fragmentShader:"varying float h;void main(){gl_FragColor=vec4(vec3(h),1.);}"});function f(w,R,C,D,M={},y=xt){let P=new y(w,new wt({uniforms:o,vertexShader:R,fragmentShader:C,...M}));return P.renderOrder=D,P.frustumCulled=!1,s.add(P),P}f(c,bf,N_,-4,{depthWrite:!1,depthTest:!1});let d=f(new _t,O_,F_,-3,{side:Rt}),g=new _t,x=new lt(new Float32Array(720),3),m=new lt(new Float32Array(960),4);g.setAttribute("position",x),g.setAttribute("drift",m),f(g,B_,z_,2,{transparent:!0,depthWrite:!1},kn);let p,T,S=!0;e.domElement.addEventListener("webglcontextrestored",()=>{S=!0});function v(){let w=new xt(c,u);w.frustumCulled=!1,a.add(w),e.setRenderTarget(t),e.render(a,l),w.geometry=d.geometry,w.material=h,e.setRenderTarget(n),e.render(a,l),e.setRenderTarget(null),a.remove(w),S=!1}return{beams:i,resize(w,R){if(!(p===w&&T===R)){p=w,T=R,o.aspect.value=w/R,o.resolution.value=e.domElement.height,d.geometry.dispose(),d.geometry=D_(w,R),S=!0;for(let C=0;C<100;C++)x.setXYZ(C,C*.382%1,C*.723%1,C%11?1.6/R:Tr(34/R,.023+.011*it(C*3.7))),m.setXYZW(C,-1,C%11?.012+C%5*.006:.073+C%4*.015,C,1)}},draw(w,R){S&&v(),r(w),o.time.value=w;let C=100;for(let D=R.length-1;D>=0;D--){let M=R[D],y=w-M.t;if(y>=.91){R.splice(D,1);continue}C>=x.count||(x.setXYZ(C,.5+.1*(M.x+.05*Ze(y*6+D))*T/p,.5+.1*(M.y+y*M.speed),2*M.r),m.setXYZW(C++,0,0,0,1-y/.91))}g.setDrawRange(0,C),x.needsUpdate=m.needsUpdate=!0}}}var sn=s=>document.querySelector(s),{sin:wr,cos:Cf,PI:If,random:Ls}=Math,Pa=new bi,Ds=new vt(2*Math.atan(.25)*180/If,1,16,60);Ds.position.z=20;var{scene:Tf}=await new Ta().parseAsync(vf.buffer,""),Bi=V_();function V_(){let s=document.createElement("canvas"),e=s.getContext("webgl2",{antialias:!0,alpha:!1});if(!e){let t=document.createElement("p");throw t.textContent="Reef Count needs WebGL 2. Open it in a browser with graphics acceleration enabled.",document.body.replaceChildren(t),new Error("WebGL 2 unavailable")}return new Ma({canvas:s,context:e,antialias:!0})}document.body.append(Bi.domElement);var La=Sf(Pa,Bi),Yl=[],Da=document.createElement("output");Da.style.cssText="position:fixed;bottom:3px;left:6px;background:#06263ddd;color:white;font:12px monospace;border-radius:6px;padding:3px 7px;pointer-events:none";Da.setAttribute("aria-live","off");document.body.append(Da);var Hl=0,Af=performance.now(),Pf={value:0},k_=new I(...Vl());function H_(){let s=[],e=[],t=[],n=[],i=[],r=Tf.children[0];r.updateMatrixWorld(!0);let o=r.matrixWorld.clone().invert();Tf.traverse(u=>{if(!u.isMesh)return;let h=u.geometry.clone().applyMatrix4(new Ve().multiplyMatrices(o,u.matrixWorld)),f=u.parent.position,d=u.parent.name,g=d==="Caudal"?1:d.startsWith("Pectoral")?2:d.startsWith("Pelvic")?3:0,x=s.length/3;for(let T of h.index.array)i.push(x+T);let{position:m,normal:p}=h.attributes;for(let T=0;T<m.count;T++){s.push(m.getX(T),m.getY(T),m.getZ(T)),e.push(p.getX(T),p.getY(T),p.getZ(T));let{r:S,g:v,b:w}=u.material.color;t.push(S,v,w),n.push(f.x,f.z,g)}h.dispose()});let a=new _t;for(let[u,h]of Object.entries({position:s,normal:e,pigment:t,joint:n}))a.setAttribute(u,new gt(h,3));a.setIndex(i),a.setAttribute("beat",new mn(new Float32Array(10),1)),a.setAttribute("bend",new mn(new Float32Array(10),1));let l=new wt({side:Rt,uniforms:{sun:{value:k_},time:Pf},vertexShader:`
 attribute vec3 pigment,joint;attribute float beat,bend;
 varying vec4 clip;varying vec3 n,p,albedo;varying float haze;
 void main(){
  vec3 q=position,N=normal;albedo=pigment;
  float angle=0.;
  if(joint.z==1.)angle=.63*sin(beat-.85);
  if(joint.z==2.)angle=sign(joint.y)*.24*cos(beat);
  if(joint.z==3.)angle=sign(joint.y)*.09*sin(beat-.35);
  mat2 turn=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
  q.xz=joint.xy+turn*(q.xz-joint.xy);
  N.xz=turn*N.xz;
  p=q;
  // Bend around the spine, keeping markings in the undeformed coordinates.
  float curve=bend*q.x;
  float mid=.5*curve;
  q.xz=mat2(cos(mid),-sin(mid),sin(mid),cos(mid))*q.xz;
  N.xz=mat2(cos(curve),-sin(curve),sin(curve),cos(curve))*N.xz;
  n=normalMatrix*mat3(instanceMatrix)*N;
  haze=clamp(-instanceMatrix[3].z/8.,0.,1.);
  clip=gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(q,1.);
 }`,fragmentShader:wa+`
 uniform vec3 sun;uniform float time;
 varying vec4 clip;varying vec3 n,p,albedo;varying float haze;
 void main(){
  vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.);
  vec3 c=albedo;
  float d=dot(N,sun);
  c*=vec3(.98,1.,1.1)*(.72+.51*max(d,0.))*(.92+.08*sin(p.x*4.+time*1.9+p.y*2.));
  c*=mix(vec3(.52,.41,.66),vec3(.96,.94,1.),smoothstep(-.08,-.05,d));
  c+=vec3(.14,.12,.06)*smoothstep(.76,.8,d)+vec3(.06,.16,.21)*pow(max(0.,1.-abs(N.z)),3.);
  float lit=sunlight(.5+.5*clip.xy/clip.w)*smoothstep(-.15,.8,d);
  c+=lit*(c*vec3(.46,.54,.34)+vec3(.105,.069,.021));
  gl_FragColor=vec4(mix(c,vec3(.014,.33,.48),.086*haze),1.);
  #include <colorspace_fragment>
 }`}),c=new Mi(a,l,10);return c.frustumCulled=!1,c.instanceMatrix.setUsage(zc),c}var $n=H_();Pa.add($n);$n.material.uniforms.beams={value:La.beams};var zi=new _t,Zl=new lt(new Float32Array(30),3),$l=new lt(new Float32Array(10),1);zi.setAttribute("position",Zl);zi.setAttribute("pulse",$l);var Kl=new kn(zi,new wt({transparent:!0,depthWrite:!1,depthTest:!1,blending:mr,vertexShader:`attribute float pulse;varying float a;
 void main(){a=pulse;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 gl_PointSize=1.+a*33.;}`,fragmentShader:`varying float a;
 void main(){
  vec2 p=abs(gl_PointCoord*2.-1.);
  float r=length(p);
  float star=1.-smoothstep(.76,1.,r+13.*p.x*p.y);
  gl_FragColor=vec4(1.,.96,.77,a*(star+.46*exp(-5.*r*r)));
 }`}));Kl.frustumCulled=!1;Kl.renderOrder=3;Pa.add(Kl);var Ar=new I,Gl=new I,Ef=0;function G_(s,e){Ar.set(.36,.38,0).applyMatrix4(s.root.matrix),Gl.copy(Ar).project(Ds);let t=.5+.5*Gl.x,n=.5-.5*Gl.y,i=La.beams.some(o=>Math.abs(t-o.x-n*o.y)<.53*o.z*(.72+.62*n));i&&!s.inBeam&&e>Ef&&e-Jl*.001>.45&&(s.flash=e,Ef=e+.86),s.inBeam=i;let r=(e-(s.flash??-1))/.3;i&&r>=0&&r<1&&(Zl.setXYZ(zi.drawRange.count,Ar.x,Ar.y,Ar.z),$l.setX(zi.drawRange.count++,wr(If*r)*Math.min(1,Bi.domElement.height/1e3)))}var Ca=Array.from({length:10},()=>({root:new ft})),Kn=0,Lf=0,Wl,Ia,In=[],Df,Jl=0;function W_(s,e,t,n,i){let r=e/10,o=s*.92/r,a=(n-t)/r,l=0,c=1;for(let d=1;d<=i;d++){let g=Math.min(o/Math.ceil(i/d)/4.35,a/d/1.98);g>l&&(c=d,l=g)}let u=Math.min(l*.83,.58,62/r,s*.082/r),h=a/c,f=[];for(let d=0;d<c;d++){let g=Math.ceil((i-f.length)/(c-d)),x=o/g;for(let m=0;m<g;m++){let p=-7*((f.length*.61803399+.08)%1),T=x*(m-g/2)+(m===0?1.77:1.25)*u,S=x*(m+1-g/2)-(m===g-1?1.77:1.25)*u;f.push({size:u,z:p,upper:5-t/r,lower:5-n/r,x:(T+S)/2,y:5-t/r-h*(d+.5),range:(S-T)/2})}}return f}function X_(s,e){Ds.aspect=s/e,Ds.updateProjectionMatrix(),Ds.updateMatrixWorld()}function jl(){X_(innerWidth,innerHeight),Bi.setPixelRatio(Math.min(devicePixelRatio,1.6)),Bi.setSize(innerWidth,innerHeight),La.resize(innerWidth,innerHeight);let s=Math.max(sn("header").getBoundingClientRect().bottom+8,innerHeight*.15),e=Math.min(sn("footer").getBoundingClientRect().top-8,innerHeight*.78),t=W_(innerWidth,innerHeight,s,innerWidth<innerHeight?Math.min(e,Math.max(s+100,innerHeight*.57)):e,Kn);Yl.length=0;for(let n=0;n<Kn;n++){Object.assign(Ca[n],t[n],{lower:5-10*e/innerHeight,trip:null,phase:n*4.31+.32,speed:Math.PI/(9.5+3.2*(n*.618%1)),forward:new I,bend:0,beat:n*7});let i=Ca[n],r=performance.now()*.001;i.root.position.copy(Rr(i,r)),i.forward.copy(Rr(i,r+.01)).sub(i.root.position).normalize(),i.root.rotation.set(0,Math.atan2(-i.forward.z,i.forward.x),0,"YZX")}}window.onresize=jl;function Uf(s){let e=Math.min(.65*s.size,.32*s.range),t=1.16*s.speed/Math.PI;return{r:e,straight:s.range-e,turn:t,run:(1-t)/2}}function Rr(s,e){let{r:t,straight:n,turn:i,run:r}=Uf(s),o=s.phase+e*s.speed,a=Math.floor(o/Math.PI),l=a%2===0?1:-1,c=o/Math.PI-a,u,h;if(c<r)u=n*c/r,h=t;else if(c>1-r)u=n*(1-c)/r,h=-t;else{let f=(c-r)/i,d=Math.min(1,n*i/(r*Math.PI*t)),g=Math.PI*f*(d+(1-d)*f*(3-2*f));u=n+t*wr(g),h=t*Cf(g)}return new I(s.x+l*u,s.y+s.size*(.055*l*h/t+.036*wr(o*2)),s.z+l*h)}function q_(s,e,t){let{straight:n,run:i}=Uf(s),r=wn.clamp((e.x-s.x)/n,-1,1);return(r>0?Math.PI:0)-Math.abs(r)*i*Math.PI-s.speed*t}function wf(s){return{x:s.x,y:s.y,range:s.range}}function Pn(s,e){return Math.hypot(e.x-s.x,e.y-s.y)}function Y_(s,e,t){let n=e.reduce((a,l)=>Pn(t,a)<=Pn(t,l)?a:l);if(n===s)return[s];let i=[s],r=s;for(;r!==n;){let a=n,l=Pn(r,n);for(let c of e)Pn(c,n)>=l||Pn(r,c)>=Pn(r,a)||Pn(r,c)+Pn(c,n)<=l*1.24&&(a=c);i.push(a),r=a}let o=wf(n);for(let a=i.length-1;a>0;a--)Object.assign(i[a],wf(i[a-1]));return Object.assign(s,o),i}function Z_(s){let e=s.root.position.clone(),t=5*innerWidth/innerHeight,n=s.size*20/(20-e.z),i=t-1.94*n,r=s.upper-1.85*n,o=s.lower+1.85*n;return new I(e.x>0?-i:i,e.y>(r+o)*.5?o:r,s.z)}function $_(s,e,t){let n=!!t,i=s.root.position.clone(),r=5*innerWidth/innerHeight,o=s.size*20/(20-i.z),a=t??new I(s.x,s.y,s.z),l=a.clone().sub(i).normalize(),u=new I(-l.y*.23,l.x*.23,i.z<-3?1:-1).normalize().multiplyScalar(.92*s.size),h=n?.87:0,f=n?h+Math.min(1.45,.64+.21*Pn(a,s)):Math.min(2.05,1.1+.13*Pn(i,s));n&&(s.phase=q_(s,a,e+f));let d=Rr(s,e+f),g=Rr(s,e+f+.01).sub(d).multiplyScalar((f-h)/.03),x=s.forward.clone().multiplyScalar(1.12*s.size),m=i.clone().add(x);s.forward.dot(l)<-.15&&(m.z+=Math.sign(-i.z-.4)*1.55*s.size),m.x=wn.clamp(m.x,-r+1.8*o,r-1.8*o),m.y=wn.clamp(m.y,s.lower+1.07*o,s.upper-1.07*o);let p=n?new gs(i,m,a.clone().sub(u),a):null,T=n?a.clone().addScaledVector(u,(f-h)/h):m;n||(T.z+=s.size*(s.z<-3?1:-1));let S=new gs(n?a:i,T,d.clone().sub(g),d);s.trip={t:e,split:h,duration:f,outbound:p,inbound:S,nextPuff:.1}}function Er(s,e){let t=s.trip;if(!t||e>=t.t+t.duration)return Rr(s,e);let n=Math.max(0,e-t.t);return n<t.split?t.outbound.getPoint(n/t.split):t.inbound.getPoint((n-t.split)/(t.duration-t.split))}function K_(s,e,t){let n=s.trip,i=n?e-n.t:1/0;n&&i>=n.duration&&(s.trip=null);let r=s.root.position;r.copy(Er(s,e));let o=Er(s,e+.06).sub(Er(s,e-.045)).normalize(),a=Er(s,e+.24).sub(Er(s,e+.06)).normalize(),l=Math.atan2(-o.z,o.x),c=g=>Math.atan2(wr(g),Cf(g)),u=s.root.rotation.y+c(l-s.root.rotation.y)*(1-Math.exp(-t*19)),h=Math.atan2(o.y,Math.hypot(o.x,o.z)),f=s.trip?h:.05*Math.tanh(13*h);s.root.rotation.set(.04*wr(e*2+s.phase),u,wn.lerp(s.root.rotation.z,f,1-Math.exp(-t*17)),"YZX"),s.forward.copy(o);let d=wn.clamp(c(Math.atan2(-a.z,a.x)-u)*.55,-.72,.72);if(s.bend=wn.lerp(s.bend,d,1-Math.exp(-t*14)),n&&i>=n.nextPuff&&i<n.split){n.nextPuff=i+.039;let g=1.29*s.size*20/(20-r.z);Yl.push({x:r.x-o.x*g,y:r.y-o.y*g+s.size*(Ls()-.5)*.32,t:e,r:.004+Ls()*.007,speed:.38+.55*Ls()})}s.beat+=t*(6+(n&&n.outbound?18*Math.exp(-i*2.7):n?3:0))}window.addEventListener("pointerdown",s=>{if(s.target.closest("button,header,footer"))return;let e=(s.clientX-innerWidth*.5)*10/innerHeight,t=5-s.clientY*10/innerHeight,n=Ca.slice(0,Kn),i=n.slice().sort((a,l)=>l.root.position.z-a.root.position.z).find(a=>{let l=a.root.position,c=a.size*20/(20-l.z),u=220/innerHeight;return((e-l.x)/Math.max(u,c*1.51+.09))**2+((t-l.y)/Math.max(u,c*.64+.09))**2<=1});if(!i)return;let r=performance.now()*.001,o=Z_(i);for(let a of Y_(i,n,o))$_(a,r,a===i?o:null);Q_(i.z)});var Rf=0;function J_(s){let e=Math.max(0,Math.min(.08,(s-Rf)*.001));Rf=s;let t=s*.001;Pf.value=t,La.draw(t,Yl),zi.setDrawRange(0,0),Ca.slice(0,Kn).forEach((i,r)=>{let{root:o,size:a}=i;K_(i,t,e),o.scale.setScalar(a*Math.min(1,Math.max(.1,(s-Jl)/390+.15))),o.updateMatrix();let l=(20-o.position.z)/20;o.matrix.elements[12]*=l,o.matrix.elements[13]*=l,G_(i,t),$n.setMatrixAt(r,o.matrix),$n.geometry.attributes.beat.setX(r,i.beat),$n.geometry.attributes.bend.setX(r,i.bend)}),$n.count=Kn,$n.instanceMatrix.needsUpdate=!0,$n.geometry.attributes.beat.needsUpdate=!0,$n.geometry.attributes.bend.needsUpdate=!0,zi.drawRange.count&&(Zl.needsUpdate=$l.needsUpdate=!0),Bi.render(Pa,Ds),Hl++;let n=s-Af;n>=1e3&&(Da.textContent=Math.round(Hl*1e3/n)+" FPS",Hl=0,Af=s)}var j_={reef:{score:"tide.mp3"}},Cr=new Audio(j_.reef.score);Cr.loop=!0;Cr.volume=.36;function Nf(s){try{let e=localStorage.getItem("reef."+s);return e===null?s==="sound":e==="true"}catch{return s==="sound"}}function Ua(s,e){let t=sn("#"+s);t.setAttribute("aria-pressed",String(e)),t.title=t.getAttribute("aria-label")+(e?" on":" off");try{localStorage.setItem("reef."+s,String(e))}catch{}}var bt,Fi=Nf("sound"),Oi=Nf("music");function Of(){Ua("sound",Fi),sn("#waves").setAttribute("d",Fi?"M15 8Q19 12 15 16M18 5Q25 12 18 19":"M15 9L22 16M22 9L15 16")}function Ff(){Oi&&Cr.paused&&Cr.play().catch(s=>{s.name==="NotSupportedError"&&(Oi=!1,Ua("music",!1))})}Of();Ua("music",Oi);document.addEventListener("click",s=>{s.target.closest("#music")||Ff()},!0);sn("#music").onclick=()=>{Oi=!Oi,Ua("music",Oi),Oi?Ff():Cr.pause()};var Ra;function Q_(s){if(!Fi||!window.AudioContext)return;if(bt??=new AudioContext,bt.resume(),!Ra){Ra=bt.createBuffer(1,Math.ceil(bt.sampleRate*.39),bt.sampleRate);let o=Ra.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=Ls()*2-1}let e=bt.currentTime,t=.98+.03*s,n=bt.createBufferSource(),i=bt.createBiquadFilter(),r=bt.createGain();n.buffer=Ra,i.type="bandpass",i.Q.value=.85,i.frequency.setValueAtTime(420,e),i.frequency.exponentialRampToValueAtTime(1550,e+.073),i.frequency.exponentialRampToValueAtTime(235,e+.36),r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(.28*t,e+.049),r.gain.exponentialRampToValueAtTime(1e-4,e+.365),n.connect(i).connect(r).connect(bt.destination),n.start(e);for(let[o,a,l]of[[0,340,.068],[.082,570,.044],[.185,810,.024]]){let c=e+o,u=bt.createOscillator(),h=bt.createGain(),f=a*(.93+Ls()*.14);u.frequency.setValueAtTime(f,c),u.frequency.exponentialRampToValueAtTime(f*1.84,c+.058),h.gain.setValueAtTime(0,c),h.gain.linearRampToValueAtTime(l*t,c+.006),h.gain.exponentialRampToValueAtTime(1e-4,c+.108),u.connect(h).connect(bt.destination),u.start(c),u.stop(c+.11)}}function Xl(s,e=0){if(!Fi)return;bt??=new AudioContext,bt.resume();let t=bt.currentTime+e,n=bt.createOscillator(),i=bt.createGain();n.frequency.setValueAtTime(s,t),n.frequency.exponentialRampToValueAtTime(s*1.65,t+.11),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.08,t+.012),i.gain.exponentialRampToValueAtTime(.001,t+.19),n.connect(i).connect(bt.destination),n.start(t),n.stop(t+.21)}sn("#sound").onclick=()=>{Fi=!Fi,Of(),Fi?Xl(480):bt?.suspend()};var Ir=sn("#pad"),Ql=sn("#next"),ql=sn("h1");function Pr(){if(clearTimeout(Df),Ia=Wl=!1,Jl=performance.now(),!In.length){In=Array.from({length:10},(s,e)=>e+1);for(let s=9;s;s--){let e=Math.floor(Ls()*(s+1));[In[s],In[e]]=[In[e],In[s]]}In[9]===Kn&&In.reverse()}Kn=In.pop(),Ql.hidden=!0,Ir.hidden=!1;for(let s of Ir.children)s.disabled=!1;ql.textContent="How many clownfish?",jl()}function ex(s,e){if(!(Ia||e.disabled)){if(s!==Kn){Wl=!0,e.disabled=!0,Xl(130),ql.textContent="Try again!";return}Ia=!0,Ir.hidden=!0,Ql.hidden=!1,ql.textContent="Yes! "+Kn+" clownfish!",Wl||(sn("#stars").textContent=++Lf),[430,620,880].forEach((t,n)=>Xl(t,.13*n)),Df=setTimeout(Pr,4200)}}for(let s=1;s<=10;s++){let e=document.createElement("button");e.textContent=s,e.onclick=()=>ex(s,e),Ir.append(e)}Ql.onclick=Pr;sn("#reset").onclick=()=>{sn("#stars").textContent=Lf=0,In=[],Pr()};window.onkeydown=s=>{s.repeat||(/^\d$/.test(s.key)&&Ir.children[(+s.key||10)-1].click(),Ia&&s.key==="Enter"&&(s.preventDefault(),Pr()))};document.fonts.ready.then(jl);Pr();Bi.setAnimationLoop(J_);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
