var jl=Uint8Array.fromBase64||(()=>{for(var s=new Uint8Array(128),e=0;e<64;e++)s[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var n=t.length,i=new Uint8Array((n-(t[n-1]=="=")-(t[n-2]=="="))*3/4|0),r=0,o=0;r<n;){var a=s[t.charCodeAt(r++)],l=s[t.charCodeAt(r++)],c=s[t.charCodeAt(r++)],u=s[t.charCodeAt(r++)];i[o++]=a<<2|l>>4,i[o++]=l<<4|c>>2,i[o++]=c<<6|u}return i}})();var Nu=0,bc=1,Ou=2;var Mc=1,Fu=2,En=3,fn=0,Ut=1,kt=2,Yn=0,mi=1,hr=2,Sc=3,Tc=4,Bu=5,ni=100,zu=101,Vu=102,ku=103,Hu=104,Gu=200,Wu=201,Xu=202,qu=203,ro=204,oo=205,Yu=206,Zu=207,$u=208,Ku=209,Ju=210,ju=211,Qu=212,eh=213,th=214,wo=0,Eo=1,Ro=2,gi=3,Co=4,Io=5,Po=6,Lo=7,Ac=0,nh=1,ih=2,Zn=0,sh=1,rh=2,oh=3,ah=4,ch=5,lh=6,uh=7,uc="attached",hh="detached",wc=300,Ei=301,Ri=302,Do=303,Uo=304,fr=306,ii=1e3,vn=1001,ns=1002,Tt=1003,No=1004;var Ci=1005;var Dt=1006,xs=1007;var mn=1008;var gn=1009,Ec=1010,Rc=1011,ys=1012,Oo=1013,si=1014,Qt=1015,vs=1016,Fo=1017,Bo=1018,bs=1020,Cc=35902,Ic=35899,Pc=1021,Lc=1022,Zt=1023,is=1026,Ms=1027,zo=1028,Vo=1029,Dc=1030,ko=1031;var Ho=1033,dr=33776,pr=33777,mr=33778,gr=33779,Go=35840,Wo=35841,Xo=35842,qo=35843,Yo=36196,Zo=37492,$o=37496,Ko=37808,Jo=37809,jo=37810,Qo=37811,ea=37812,ta=37813,na=37814,ia=37815,sa=37816,ra=37817,oa=37818,aa=37819,ca=37820,la=37821,ua=36492,ha=36494,fa=36495,da=36283,pa=36284,ma=36285,ga=36286;var _i=2300,xi=2301,so=2302,hc=2400,fc=2401,dc=2402,fh=2500;var Uc=0,_r=1,Ss=2,dh=3200,ph=3201;var Nc=0,mh=1,_n="",dt="srgb",At="srgb-linear",ks="linear",Ke="srgb";var pi=7680;var pc=519,gh=512,_h=513,xh=514,Oc=515,yh=516,vh=517,bh=518,Mh=519,ao=35044,Fc=35048;var xr="300 es",ln=2e3,Hs=2001;var kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ql=1234567,zs=Math.PI/180,yi=180/Math.PI;function hn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[s&255]+Rt[s>>8&255]+Rt[s>>16&255]+Rt[s>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function ze(s,e,t){return Math.max(e,Math.min(t,s))}function Bc(s,e){return(s%e+e)%e}function Vf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function kf(s,e,t){return s!==e?(t-s)/(e-s):0}function Vs(s,e,t){return(1-t)*s+t*e}function Hf(s,e,t,n){return Vs(s,e,1-Math.exp(-t*n))}function Gf(s,e=1){return e-Math.abs(Bc(s,e*2)-e)}function Wf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Xf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function qf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Yf(s,e){return s+Math.random()*(e-s)}function Zf(s){return s*(.5-Math.random())}function $f(s){s!==void 0&&(Ql=s);let e=Ql+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kf(s){return s*zs}function Jf(s){return s*yi}function jf(s){return(s&s-1)===0&&s!==0}function Qf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ed(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function td(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function $e(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Rn={DEG2RAD:zs,RAD2DEG:yi,generateUUID:hn,clamp:ze,euclideanModulo:Bc,mapLinear:Vf,inverseLerp:kf,lerp:Vs,damp:Hf,pingpong:Gf,smoothstep:Wf,smootherstep:Xf,randInt:qf,randFloat:Yf,randFloatSpread:Zf,seededRandom:$f,degToRad:Kf,radToDeg:Jf,isPowerOfTwo:jf,ceilPowerOfTwo:Qf,floorPowerOfTwo:ed,setQuaternionFromProperEuler:td,normalize:$e,denormalize:cn},Fe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*_,A=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let E=Math.sqrt(S),w=Math.atan2(E,p*A);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let y=a*A;if(l=l*m+f*y,c=c*m+d*y,u=u*m+g*y,h=h*m+_*y,m===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oa.copy(this).projectOnVector(e),this.sub(Oa)}reflect(e){return this.sub(Oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oa=new P,eu=new jt,Ue=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=i[0],m=i[3],p=i[6],A=i[1],S=i[4],y=i[7],E=i[2],w=i[5],R=i[8];return r[0]=o*_+a*A+l*E,r[3]=o*m+a*S+l*w,r[6]=o*p+a*y+l*R,r[1]=c*_+u*A+h*E,r[4]=c*m+u*S+h*w,r[7]=c*p+u*y+h*R,r[2]=f*_+d*A+g*E,r[5]=f*m+d*S+g*w,r[8]=f*p+d*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Fa.makeScale(e,t)),this}rotate(e){return this.premultiply(Fa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fa=new Ue;function zc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ss(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Sh(){let s=ss("canvas");return s.style.display="block",s}var tu={};function rs(s){s in tu||(tu[s]=!0,console.warn(s))}function Th(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var nu=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nd(){let s={enabled:!0,workingColorSpace:At,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ke&&(i.r=Vn(i.r),i.g=Vn(i.g),i.b=Vn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ke&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_n?ks:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[At]:{primaries:e,whitePoint:n,transfer:ks,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:e,whitePoint:n,transfer:Ke,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),s}var Ge=nd();function Vn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ki,co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ki===void 0&&(ki=ss("canvas")),ki.width=e.width,ki.height=e.height;let i=ki.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Vn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},id=0,os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ba(i[o].image)):r.push(Ba(i[o]))}else r=Ba(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ba(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?co.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sd=0,za=new P,St=class s extends kn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=vn,i=vn,r=Dt,o=mn,a=Zt,l=gn,c=s.DEFAULT_ANISOTROPY,u=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=hn(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(za).x}get height(){return this.source.getSize(za).y}get depth(){return this.source.getSize(za).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case vn:e.x=e.x<0?0:1;break;case ns:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case vn:e.y=e.y<0?0:1;break;case ns:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};St.DEFAULT_IMAGE=null;St.DEFAULT_MAPPING=wc;St.DEFAULT_ANISOTROPY=1;var Xe=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(d+1)/2,E=(p+1)/2,w=(u+f)/4,R=(h+_)/4,D=(g+m)/4;return S>y&&S>E?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=w/n,r=R/n):y>E?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=D/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=R/r,i=D/r),this.set(n,i,r,t),this}let A=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(h-_)/A,this.z=(f-u)/A,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xe(0,0,e,t),this.scissorTest=!1,this.viewport=new Xe(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new St(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new os(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends lo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gs=class extends St{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends St{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(e.matrixWorld),this.union(Ur)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),Nr.subVectors(this.max,Ps),Hi.subVectors(e.a,Ps),Gi.subVectors(e.b,Ps),Wi.subVectors(e.c,Ps),$n.subVectors(Gi,Hi),Kn.subVectors(Wi,Gi),ui.subVectors(Hi,Wi);let t=[0,-$n.z,$n.y,0,-Kn.z,Kn.y,0,-ui.z,ui.y,$n.z,0,-$n.x,Kn.z,0,-Kn.x,ui.z,0,-ui.x,-$n.y,$n.x,0,-Kn.y,Kn.x,0,-ui.y,ui.x,0];return!Va(t,Hi,Gi,Wi,Nr)||(t=[1,0,0,0,1,0,0,0,1],!Va(t,Hi,Gi,Wi,Nr))?!1:(Or.crossVectors($n,Kn),t=[Or.x,Or.y,Or.z],Va(t,Hi,Gi,Wi,Nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Un=[new P,new P,new P,new P,new P,new P,new P,new P],rn=new P,Ur=new qt,Hi=new P,Gi=new P,Wi=new P,$n=new P,Kn=new P,ui=new P,Ps=new P,Nr=new P,Or=new P,hi=new P;function Va(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){hi.fromArray(s,r);let a=i.x*Math.abs(hi.x)+i.y*Math.abs(hi.y)+i.z*Math.abs(hi.z),l=e.dot(hi),c=t.dot(hi),u=n.dot(hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var rd=new qt,Ls=new P,ka=new P,Ft=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);let t=Ls.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ls,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(ka)),this.expandByPoint(Ls.copy(e.center).sub(ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nn=new P,Ha=new P,Fr=new P,Jn=new P,Ga=new P,Br=new P,Wa=new P,vi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ha.copy(e).add(t).multiplyScalar(.5),Fr.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(Ha);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fr),a=Jn.dot(this.direction),l=-Jn.dot(Fr),c=Jn.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ha).addScaledVector(Fr,f),d}intersectSphere(e,t){Nn.subVectors(e.center,this.origin);let n=Nn.dot(this.direction),i=Nn.dot(Nn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,i,r){Ga.subVectors(t,e),Br.subVectors(n,e),Wa.crossVectors(Ga,Br);let o=this.direction.dot(Wa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jn.subVectors(this.origin,e);let l=a*this.direction.dot(Br.crossVectors(Jn,Br));if(l<0)return null;let c=a*this.direction.dot(Ga.cross(Jn));if(c<0||l+c>o)return null;let u=-a*Jn.dot(Wa);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,f,d,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,d,g,_,m)}set(e,t,n,i,r,o,a,l,c,u,h,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Xi.setFromMatrixColumn(e,0).length(),r=1/Xi.setFromMatrixColumn(e,1).length(),o=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(od,e,ad)}lookAt(e,t,n){let i=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),jn.crossVectors(n,Wt),jn.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),jn.crossVectors(n,Wt)),jn.normalize(),zr.crossVectors(Wt,jn),i[0]=jn.x,i[4]=zr.x,i[8]=Wt.x,i[1]=jn.y,i[5]=zr.y,i[9]=Wt.y,i[2]=jn.z,i[6]=zr.z,i[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],A=n[3],S=n[7],y=n[11],E=n[15],w=i[0],R=i[4],D=i[8],M=i[12],b=i[1],I=i[5],F=i[9],z=i[13],X=i[2],Z=i[6],W=i[10],te=i[14],k=i[3],re=i[7],le=i[11],Me=i[15];return r[0]=o*w+a*b+l*X+c*k,r[4]=o*R+a*I+l*Z+c*re,r[8]=o*D+a*F+l*W+c*le,r[12]=o*M+a*z+l*te+c*Me,r[1]=u*w+h*b+f*X+d*k,r[5]=u*R+h*I+f*Z+d*re,r[9]=u*D+h*F+f*W+d*le,r[13]=u*M+h*z+f*te+d*Me,r[2]=g*w+_*b+m*X+p*k,r[6]=g*R+_*I+m*Z+p*re,r[10]=g*D+_*F+m*W+p*le,r[14]=g*M+_*z+m*te+p*Me,r[3]=A*w+S*b+y*X+E*k,r[7]=A*R+S*I+y*Z+E*re,r[11]=A*D+S*F+y*W+E*le,r[15]=A*M+S*z+y*te+E*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*h-i*c*h-r*a*f+n*c*f+i*a*d-n*l*d)+_*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*u-r*l*u)+m*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-i*a*u-t*l*h+t*a*f+i*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],A=h*m*c-_*f*c+_*l*d-a*m*d-h*l*p+a*f*p,S=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,y=u*_*c-g*h*c+g*a*d-o*_*d-u*a*p+o*h*p,E=g*h*l-u*_*l-g*a*f+o*_*f+u*a*m-o*h*m,w=t*A+n*S+i*y+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=A*R,e[1]=(_*f*r-h*m*r-_*i*d+n*m*d+h*i*p-n*f*p)*R,e[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*p+n*l*p)*R,e[3]=(h*l*r-a*f*r-h*i*c+n*f*c+a*i*d-n*l*d)*R,e[4]=S*R,e[5]=(u*m*r-g*f*r+g*i*d-t*m*d-u*i*p+t*f*p)*R,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*R,e[7]=(o*f*r-u*l*r+u*i*c-t*f*c-o*i*d+t*l*d)*R,e[8]=y*R,e[9]=(g*h*r-u*_*r-g*n*d+t*_*d+u*n*p-t*h*p)*R,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*R,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*R,e[12]=E*R,e[13]=(u*_*i-g*h*i+g*n*f-t*_*f-u*n*m+t*h*m)*R,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*m-t*a*m)*R,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,_=o*u,m=o*h,p=a*h,A=l*c,S=l*u,y=l*h,E=n.x,w=n.y,R=n.z;return i[0]=(1-(_+p))*E,i[1]=(d+y)*E,i[2]=(g-S)*E,i[3]=0,i[4]=(d-y)*w,i[5]=(1-(f+p))*w,i[6]=(m+A)*w,i[7]=0,i[8]=(g+S)*R,i[9]=(m-A)*R,i[10]=(1-(f+_))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Xi.set(i[0],i[1],i[2]).length(),o=Xi.set(i[4],i[5],i[6]).length(),a=Xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],on.copy(this);let c=1/r,u=1/o,h=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=u,on.elements[5]*=u,on.elements[6]*=u,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,t.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ln,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===ln)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Hs)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ln,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===ln)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Hs)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xi=new P,on=new Pe,od=new P(0,0,0),ad=new P(1,1,1),jn=new P,zr=new P,Wt=new P,su=new Pe,ru=new jt,dn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ru.setFromEuler(this),this.setFromQuaternion(ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cd=0,ou=new P,qi=new jt,On=new Pe,Vr=new P,Ds=new P,ld=new P,ud=new jt,au=new P(1,0,0),cu=new P(0,1,0),lu=new P(0,0,1),uu={type:"added"},hd={type:"removed"},Yi={type:"childadded",child:null},Xa={type:"childremoved",child:null},rt=class s extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new dn,n=new jt,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Ue}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(au,e)}rotateY(e){return this.rotateOnAxis(cu,e)}rotateZ(e){return this.rotateOnAxis(lu,e)}translateOnAxis(e,t){return ou.copy(e).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(au,e)}translateY(e){return this.translateOnAxis(cu,e)}translateZ(e){return this.translateOnAxis(lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vr.copy(e):Vr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ds,Vr,this.up):On.lookAt(Vr,Ds,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),qi.setFromRotationMatrix(On),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uu),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hd),Xa.child=e,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uu),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,e,ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};rt.DEFAULT_UP=new P(0,1,0);rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new P,Fn=new P,qa=new P,Bn=new P,Zi=new P,$i=new P,hu=new P,Ya=new P,Za=new P,$a=new P,Ka=new Xe,Ja=new Xe,ja=new Xe,ti=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),an.subVectors(e,t),i.cross(an);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){an.subVectors(i,t),Fn.subVectors(n,t),qa.subVectors(e,t);let o=an.dot(an),a=an.dot(Fn),l=an.dot(qa),c=Fn.dot(Fn),u=Fn.dot(qa),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(o,Bn.y),l.addScaledVector(a,Bn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Ka.setScalar(0),Ja.setScalar(0),ja.setScalar(0),Ka.fromBufferAttribute(e,t),Ja.fromBufferAttribute(e,n),ja.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ka,r.x),o.addScaledVector(Ja,r.y),o.addScaledVector(ja,r.z),o}static isFrontFacing(e,t,n,i){return an.subVectors(n,t),Fn.subVectors(e,t),an.cross(Fn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),an.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Zi.subVectors(i,n),$i.subVectors(r,n),Ya.subVectors(e,n);let l=Zi.dot(Ya),c=$i.dot(Ya);if(l<=0&&c<=0)return t.copy(n);Za.subVectors(e,i);let u=Zi.dot(Za),h=$i.dot(Za);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Zi,o);$a.subVectors(e,r);let d=Zi.dot($a),g=$i.dot($a);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector($i,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return hu.subVectors(r,i),a=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(hu,a);let p=1/(m+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(Zi,o).addScaledVector($i,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},kr={h:0,s:0,l:0};function Qa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ge.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ge.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ge.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ge.workingColorSpace){if(e=Bc(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Qa(o,r,e+1/3),this.g=Qa(o,r,e),this.b=Qa(o,r,e-1/3)}return Ge.colorSpaceToWorking(this,i),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=Ah[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return Ge.workingToColorSpace(Ct.copy(this),e),Math.round(ze(Ct.r*255,0,255))*65536+Math.round(ze(Ct.g*255,0,255))*256+Math.round(ze(Ct.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ge.workingColorSpace){Ge.workingToColorSpace(Ct.copy(this),t);let n=Ct.r,i=Ct.g,r=Ct.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ge.workingColorSpace){return Ge.workingToColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=dt){Ge.workingToColorSpace(Ct.copy(this),e);let t=Ct.r,n=Ct.g,i=Ct.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(kr);let n=Vs(Qn.h,kr.h,t),i=Vs(Qn.s,kr.s,t),r=Vs(Qn.l,kr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ct=new Ce;Ce.NAMES=Ah;var fd=0,Bt=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=hn(),this.name="",this.type="Material",this.blending=mi,this.side=fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ro,this.blendDst=oo,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ro&&(n.blendSrc=this.blendSrc),this.blendDst!==oo&&(n.blendDst=this.blendDst),this.blendEquation!==ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pn=class extends Bt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pt=new P,Hr=new Fe,dd=0,nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ao,this.updateRanges=[],this.gpuType=Qt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ao&&(e.usage=this.usage),e}};var Xs=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qs=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},pd=0,Jt=new Pe,ec=new rt,Ki=new P,Xt=new qt,Us=new qt,bt=new P,gt=class s extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zc(e)?qs:Xs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return ec.lookAt(e),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Xt.setFromBufferAttribute(r),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ft);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Us.setFromBufferAttribute(a),this.morphTargetsRelative?(bt.addVectors(Xt.min,Us.min),Xt.expandByPoint(bt),bt.addVectors(Xt.max,Us.max),Xt.expandByPoint(bt)):(Xt.expandByPoint(Us.min),Xt.expandByPoint(Us.max))}Xt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)bt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(bt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)bt.fromBufferAttribute(a,c),l&&(Ki.fromBufferAttribute(e,c),bt.add(Ki)),i=Math.max(i,n.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new P,l[D]=new P;let c=new P,u=new P,h=new P,f=new Fe,d=new Fe,g=new Fe,_=new P,m=new P;function p(D,M,b){c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(I),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(I),a[D].add(_),a[M].add(_),a[b].add(_),l[D].add(m),l[M].add(m),l[b].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,M=A.length;D<M;++D){let b=A[D],I=b.start,F=b.count;for(let z=I,X=I+F;z<X;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let S=new P,y=new P,E=new P,w=new P;function R(D){E.fromBufferAttribute(i,D),w.copy(E);let M=a[D];S.copy(M),S.sub(E.multiplyScalar(E.dot(M))).normalize(),y.crossVectors(w,M);let I=y.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,I)}for(let D=0,M=A.length;D<M;++D){let b=A[D],I=b.start,F=b.count;for(let z=I,X=I+F;z<X;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new nt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fu=new Pe,fi=new vi,Gr=new Ft,du=new P,Wr=new P,Xr=new P,qr=new P,tc=new P,Yr=new P,pu=new P,Zr=new P,_t=class extends rt{constructor(e=new gt,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(tc.fromBufferAttribute(h,e),o?Yr.addScaledVector(tc,u):Yr.addScaledVector(tc.sub(t),u))}t.add(Yr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),fi.copy(e.ray).recast(e.near),!(Gr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Gr,du)===null||fi.origin.distanceToSquared(du)>(e.far-e.near)**2))&&(fu.copy(r).invert(),fi.copy(e.ray).applyMatrix4(fu),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],A=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=A,E=S;y<E;y+=3){let w=a.getX(y),R=a.getX(y+1),D=a.getX(y+2);i=$r(this,p,e,n,c,u,h,w,R,D),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let A=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);i=$r(this,o,e,n,c,u,h,A,S,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],A=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=A,E=S;y<E;y+=3){let w=y,R=y+1,D=y+2;i=$r(this,p,e,n,c,u,h,w,R,D),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let A=m,S=m+1,y=m+2;i=$r(this,o,e,n,c,u,h,A,S,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function md(s,e,t,n,i,r,o,a){let l;if(e.side===Ut?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===fn,a),l===null)return null;Zr.copy(a),Zr.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Zr);return c<t.near||c>t.far?null:{distance:c,point:Zr.clone(),object:s}}function $r(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Wr),s.getVertexPosition(l,Xr),s.getVertexPosition(c,qr);let u=md(s,e,t,n,Wr,Xr,qr,pu);if(u){let h=new P;ti.getBarycoord(pu,Wr,Xr,qr,h),i&&(u.uv=ti.getInterpolatedAttribute(i,a,l,c,h,new Fe)),r&&(u.uv1=ti.getInterpolatedAttribute(r,a,l,c,h,new Fe)),o&&(u.normal=ti.getInterpolatedAttribute(o,a,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};ti.getNormal(Wr,Xr,qr,f.normal),u.face=f,u.barycoord=h}return u}var as=class s extends gt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(h,2));function g(_,m,p,A,S,y,E,w,R,D,M){let b=y/R,I=E/D,F=y/2,z=E/2,X=w/2,Z=R+1,W=D+1,te=0,k=0,re=new P;for(let le=0;le<W;le++){let Me=le*I-z;for(let Ve=0;Ve<Z;Ve++){let et=Ve*b-F;re[_]=et*A,re[m]=Me*S,re[p]=X,c.push(re.x,re.y,re.z),re[_]=0,re[m]=0,re[p]=w>0?1:-1,u.push(re.x,re.y,re.z),h.push(Ve/R),h.push(1-le/D),te+=1}}for(let le=0;le<D;le++)for(let Me=0;Me<R;Me++){let Ve=f+Me+Z*le,et=f+Me+Z*(le+1),ot=f+(Me+1)+Z*(le+1),Ye=f+(Me+1)+Z*le;l.push(Ve,et,Ye),l.push(et,ot,Ye),k+=6}a.addGroup(d,k,M),d+=k,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ii(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function It(s){let e={};for(let t=0;t<s.length;t++){let n=Ii(s[t]);for(let i in n)e[i]=n[i]}return e}function gd(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Vc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ge.workingColorSpace}var wh={clone:Ii,merge:It},_d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends Bt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_d,this.fragmentShader=xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=gd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ys=class extends rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ei=new P,mu=new Fe,gu=new Fe,mt=class extends Ys{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yi*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,mu,gu),t.subVectors(gu,mu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ji=-90,ji=1,ho=class extends rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mt(Ji,ji,e,t);i.layers=this.layers,this.add(i);let r=new mt(Ji,ji,e,t);r.layers=this.layers,this.add(r);let o=new mt(Ji,ji,e,t);o.layers=this.layers,this.add(o);let a=new mt(Ji,ji,e,t);a.layers=this.layers,this.add(a);let l=new mt(Ji,ji,e,t);l.layers=this.layers,this.add(l);let c=new mt(Ji,ji,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zs=class extends St{constructor(e=[],t=Ei,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fo=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Zs(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new as(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:Yn});r.uniforms.tEquirect.value=t;let o=new _t(i,r),a=t.minFilter;return t.minFilter===mn&&(t.minFilter=Dt),new ho(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},un=class extends rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},yd={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yd)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var $s=class extends rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ls=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ao,this.updateRanges=[],this.version=0,this.uuid=hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Lt=new P,us=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=cn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var _u=new P,xu=new Xe,yu=new Xe,vd=new P,vu=new Pe,Kr=new P,nc=new Ft,bu=new Pe,ic=new vi,Ks=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uc,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kr),this.boundingBox.expandByPoint(Kr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ft),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kr),this.boundingSphere.expandByPoint(Kr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nc.copy(this.boundingSphere),nc.applyMatrix4(i),e.ray.intersectsSphere(nc)!==!1&&(bu.copy(i).invert(),ic.copy(e.ray).applyMatrix4(bu),!(this.boundingBox!==null&&ic.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ic)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;xu.fromBufferAttribute(i.attributes.skinIndex,e),yu.fromBufferAttribute(i.attributes.skinWeight,e),_u.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=yu.getComponent(r);if(o!==0){let a=xu.getComponent(r);vu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(vd.copy(_u).applyMatrix4(vu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},hs=class extends rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Js=class extends St{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Tt,u=Tt,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mu=new Pe,bd=new Pe,js=class s{constructor(e=[],t=[]){this.uuid=hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:bd;Mu.multiplyMatrices(a,t[r]),Mu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Js(t,e,e,Zt,Qt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new hs),this.bones.push(o),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Yt=class extends nt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qi=new Pe,Su=new Pe,Jr=[],Tu=new qt,Md=new Pe,Ns=new _t,Os=new Ft,bi=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Md)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),Tu.copy(e.boundingBox).applyMatrix4(Qi),this.boundingBox.union(Tu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ft),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),Os.copy(e.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(n),e.ray.intersectsSphere(Os)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Qi),Su.multiplyMatrices(n,Qi),Ns.matrixWorld=Su,Ns.raycast(e,Jr);for(let o=0,a=Jr.length;o<a;o++){let l=Jr[o];l.instanceId=r,l.object=this,t.push(l)}Jr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(i*this.count),i,this.count,zo,Qt));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sc=new P,Sd=new P,Td=new Ue,yn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=sc.subVectors(n,t).cross(Sd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Td.getNormalMatrix(e),i=this.coplanarPoint(sc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},di=new Ft,Ad=new Fe(.5,.5),jr=new P,fs=class{constructor(e=new yn,t=new yn,n=new yn,i=new yn,r=new yn,o=new yn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],A=r[12],S=r[13],y=r[14],E=r[15];if(i[0].setComponents(c-o,d-u,p-g,E-A).normalize(),i[1].setComponents(c+o,d+u,p+g,E+A).normalize(),i[2].setComponents(c+a,d+h,p+_,E+S).normalize(),i[3].setComponents(c-a,d-h,p-_,E-S).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,d-f,p-m,E-y).normalize();else if(i[4].setComponents(c-l,d-f,p-m,E-y).normalize(),t===ln)i[5].setComponents(c+l,d+f,p+m,E+y).normalize();else if(t===Hs)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){di.center.set(0,0,0);let t=Ad.distanceTo(e.center);return di.radius=.7071067811865476+t,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(jr.x=i.normal.x>0?e.max.x:e.min.x,jr.y=i.normal.y>0?e.max.y:e.min.y,jr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ds=class extends Bt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},po=new P,mo=new P,Au=new Pe,Fs=new vi,Qr=new Ft,rc=new P,wu=new P,Mi=class extends rt{constructor(e=new gt,t=new ds){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)po.fromBufferAttribute(t,i-1),mo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=po.distanceTo(mo);e.setAttribute("lineDistance",new Mt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(i),Qr.radius+=r,e.ray.intersectsSphere(Qr)===!1)return;Au.copy(i).invert(),Fs.copy(e.ray).applyMatrix4(Au);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=u.getX(_),A=u.getX(_+1),S=eo(this,e,Fs,l,p,A,_);S&&t.push(S)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(d),p=eo(this,e,Fs,l,_,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=eo(this,e,Fs,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=eo(this,e,Fs,l,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function eo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(po.fromBufferAttribute(a,i),mo.fromBufferAttribute(a,r),t.distanceSqToSegment(po,mo,rc,wu)>n)return;rc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(rc);if(!(c<e.near||c>e.far))return{distance:c,point:wu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Eu=new P,Ru=new P,Qs=class extends Mi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Eu.fromBufferAttribute(t,i),Ru.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Eu.distanceTo(Ru);e.setAttribute("lineDistance",new Mt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},er=class extends Mi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ps=class extends Bt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cu=new Pe,mc=new vi,to=new Ft,no=new P,Hn=class extends rt{constructor(e=new gt,t=new ps){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(i),to.radius+=r,e.ray.intersectsSphere(to)===!1)return;Cu.copy(i).invert(),mc.copy(e.ray).applyMatrix4(Cu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let m=c.getX(g);no.fromBufferAttribute(h,m),Iu(no,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,_=d;g<_;g++)no.fromBufferAttribute(h,g),Iu(no,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Iu(s,e,t,n,i,r,o){let a=mc.distanceSqToPoint(s);if(a<t){let l=new P;mc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var tr=class extends St{constructor(e,t,n=si,i,r,o,a=Tt,l=Tt,c,u=is,h=1){if(u!==is&&u!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},nr=class extends St{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var go=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Fe:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new Pe;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ze(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(ze(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function wd(s,e){let t=1-s;return t*t*t*e}function Ed(s,e){let t=1-s;return 3*t*t*s*e}function Rd(s,e){return 3*(1-s)*s*s*e}function Cd(s,e){return s*s*s*e}function oc(s,e,t,n,i){return wd(s,e)+Ed(s,t)+Rd(s,n)+Cd(s,i)}var ms=class extends go{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oc(e,i.x,r.x,o.x,a.x),oc(e,i.y,r.y,o.y,a.y),oc(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var Si=class s extends gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let A=p*f-o;for(let S=0;S<c;S++){let y=S*h-r;g.push(y,-A,0),_.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){let S=A+c*p,y=A+c*(p+1),E=A+1+c*(p+1),w=A+1+c*p;d.push(S,y,w),d.push(y,E,w)}this.setIndex(d),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var ir=class extends wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ti=class extends Bt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zt=class extends Ti{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _o=class extends Bt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xo=class extends Bt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function io(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Id(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Pd(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Pu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Eh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Gn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yo=class extends Gn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case fc:r=e,a=2*t-n;break;case dc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fc:o=e,l=2*n-t;break;case dc:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,A=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*_+.5*g,y=d*m-d*_;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+A*o[c+E]+S*o[l+E]+y*o[h+E];return r}},vo=class extends Gn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},bo=class extends Gn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Vt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _i:t=this.InterpolantFactoryMethodDiscrete;break;case xi:t=this.InterpolantFactoryMethodLinear;break;case so:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _i;case this.InterpolantFactoryMethodLinear:return xi;case this.InterpolantFactoryMethodSmooth:return so}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Id(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===so,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Vt.prototype.ValueTypeName="";Vt.prototype.TimeBufferType=Float32Array;Vt.prototype.ValueBufferType=Float32Array;Vt.prototype.DefaultInterpolation=xi;var Wn=class extends Vt{constructor(e,t,n){super(e,t,n)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=_i;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends Vt{constructor(e,t,n,i){super(e,t,n,i)}};sr.prototype.ValueTypeName="color";var Sn=class extends Vt{constructor(e,t,n,i){super(e,t,n,i)}};Sn.prototype.ValueTypeName="number";var Mo=class extends Gn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)jt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Tn=class extends Vt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}};Tn.prototype.ValueTypeName="quaternion";Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends Vt{constructor(e,t,n){super(e,t,n)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=_i;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var An=class extends Vt{constructor(e,t,n,i){super(e,t,n,i)}};An.prototype.ValueTypeName="vector";var rr=class{constructor(e="",t=-1,n=[],i=fh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=hn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Dd(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Vt.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Pd(l);l=Pu(l,1,u),c=Pu(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Sn(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,_){if(d.length!==0){let m=[],p=[];Eh(d,m,p,g),m.length!==0&&_.push(new h(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(let _ in d){let m=[],p=[];for(let A=0;A!==f[g].morphTargets.length;++A){let S=f[g];m.push(S.time),p.push(S.morphTarget===_?1:0)}i.push(new Sn(".morphTargetInfluence["+_+"]",m,p))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(An,d+".position",f,"pos",i),n(Tn,d+".quaternion",f,"rot",i),n(An,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ld(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Sn;case"vector":case"vector2":case"vector3":case"vector4":return An;case"color":return sr;case"quaternion":return Tn;case"bool":case"boolean":return Wn;case"string":return Xn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Dd(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ld(s.type);if(s.times===void 0){let t=[],n=[];Eh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var bn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},So=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Rh=new So,wn=class{constructor(e){this.manager=e!==void 0?e:Rh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wn.DEFAULT_MATERIAL_NAME="__DEFAULT";var zn={},gc=class extends Error{constructor(e,t){super(e),this.response=t}},gs=class extends wn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=bn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(zn[e]!==void 0){zn[e].push({onLoad:t,onProgress:n,onError:i});return}zn[e]=[],zn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=zn[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,_=0,m=new ReadableStream({start(p){A();function A(){h.read().then(({done:S,value:y})=>{if(S)p.close();else{_+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let w=0,R=u.length;w<R;w++){let D=u[w];D.onProgress&&D.onProgress(E)}p.enqueue(y),A()}},S=>{p.error(S)})}}});return new Response(m)}else throw new gc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{bn.add(`file:${e}`,c);let u=zn[e];delete zn[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=zn[e];if(u===void 0)throw this.manager.itemError(e),c;delete zn[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var es=new WeakMap,To=class extends wn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=es.get(o);h===void 0&&(h=[],es.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=ss("img");function l(){u(),t&&t(this);let h=es.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}es.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),bn.remove(`image:${e}`);let f=es.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}es.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),bn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ai=class extends wn{constructor(e){super(e)}load(e,t,n,i){let r=new St,o=new To(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},_s=class extends rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var ac=new Pe,Lu=new P,Du=new P,or=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Lu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lu),Du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Du),t.updateMatrixWorld(),ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ac,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_c=class extends or{constructor(){super(new mt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=yi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ar=class extends _s{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.target=new rt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new _c}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Uu=new Pe,Bs=new P,cc=new P,xc=class extends or{constructor(){super(new mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Bs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Bs),cc.copy(n.position),cc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(cc),n.updateMatrixWorld(),i.makeTranslation(-Bs.x,-Bs.y,-Bs.z),Uu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uu,n.coordinateSystem,n.reversedDepth)}},cr=class extends _s{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wi=class extends Ys{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yc=class extends or{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends _s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.target=new rt,this.shadow=new yc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var lc=new WeakMap,ur=class extends wn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(lc.has(o)===!0)i&&i(lc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return bn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),lc.set(l,c),bn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});bn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ao=class extends mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var kc="\\[\\]\\.:\\/",Ud=new RegExp("["+kc+"]","g"),Hc="[^"+kc+"]",Nd="[^"+kc.replace("\\.","")+"]",Od=/((?:WC+[\/:])*)/.source.replace("WC",Hc),Fd=/(WCOD+)?/.source.replace("WCOD",Nd),Bd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),zd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),Vd=new RegExp("^"+Od+Fd+Bd+zd+"$"),kd=["material","materials","bones","map"],vc=class{constructor(e,t,n){let i=n||Qe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qe=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ud,"")}static parseTrackName(e){let t=Vd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);kd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=vc;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);function Gc(s,e,t,n){let i=Hd(n);switch(t){case Pc:return s*e;case zo:return s*e/i.components*i.byteLength;case Vo:return s*e/i.components*i.byteLength;case Dc:return s*e*2/i.components*i.byteLength;case ko:return s*e*2/i.components*i.byteLength;case Lc:return s*e*3/i.components*i.byteLength;case Zt:return s*e*4/i.components*i.byteLength;case Ho:return s*e*4/i.components*i.byteLength;case dr:case pr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Wo:case qo:return Math.max(s,16)*Math.max(e,8)/4;case Go:case Xo:return Math.max(s,8)*Math.max(e,8)/2;case Yo:case Zo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ea:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ta:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case na:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ia:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case sa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ra:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case oa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case aa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ca:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case la:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ua:case ha:case fa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case da:case pa:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ma:case ga:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hd(s){switch(s){case gn:case Ec:return{byteLength:1,components:1};case ys:case Rc:case vs:return{byteLength:2,components:1};case Fo:case Bo:return{byteLength:2,components:4};case si:case Oo:case Qt:return{byteLength:4,components:1};case Cc:case Ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jh(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Wd(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let _=h[d];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
#endif`,ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gp=`vec3 transformedNormal = objectNormal;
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
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lp=`#ifdef USE_GRADIENTMAP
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
}`,Dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Op=`uniform bool receiveShadow;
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
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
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
#endif`,Gp=`struct PhysicalMaterial {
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
}`,Wp=`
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,em=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,jm=`#define DISTANCE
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
}`,Qm=`#define DISTANCE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`uniform float scale;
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#define LAMBERT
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
}`,ag=`#define LAMBERT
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
}`,cg=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,fg=`#define PHONG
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
}`,dg=`#define PHONG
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
}`,pg=`#define STANDARD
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
}`,mg=`#define STANDARD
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
}`,gg=`#define TOON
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
}`,_g=`#define TOON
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
}`,xg=`uniform float size;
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
}`,yg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,bg=`uniform vec3 color;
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
}`,Mg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Xd,alphahash_pars_fragment:qd,alphamap_fragment:Yd,alphamap_pars_fragment:Zd,alphatest_fragment:$d,alphatest_pars_fragment:Kd,aomap_fragment:Jd,aomap_pars_fragment:jd,batching_pars_vertex:Qd,batching_vertex:ep,begin_vertex:tp,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:rp,clipping_planes_fragment:op,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:cp,clipping_planes_vertex:lp,color_fragment:up,color_pars_fragment:hp,color_pars_vertex:fp,color_vertex:dp,common:pp,cube_uv_reflection_fragment:mp,defaultnormal_vertex:gp,displacementmap_pars_vertex:_p,displacementmap_vertex:xp,emissivemap_fragment:yp,emissivemap_pars_fragment:vp,colorspace_fragment:bp,colorspace_pars_fragment:Mp,envmap_fragment:Sp,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Ap,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Fp,envmap_vertex:Ep,fog_vertex:Rp,fog_pars_vertex:Cp,fog_fragment:Ip,fog_pars_fragment:Pp,gradientmap_pars_fragment:Lp,lightmap_pars_fragment:Dp,lights_lambert_fragment:Up,lights_lambert_pars_fragment:Np,lights_pars_begin:Op,lights_toon_fragment:Bp,lights_toon_pars_fragment:zp,lights_phong_fragment:Vp,lights_phong_pars_fragment:kp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Gp,lights_fragment_begin:Wp,lights_fragment_maps:Xp,lights_fragment_end:qp,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:Kp,map_fragment:Jp,map_pars_fragment:jp,map_particle_fragment:Qp,map_particle_pars_fragment:em,metalnessmap_fragment:tm,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:om,morphtarget_vertex:am,normal_fragment_begin:cm,normal_fragment_maps:lm,normal_pars_fragment:um,normal_pars_vertex:hm,normal_vertex:fm,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:_m,opaque_fragment:xm,packing:ym,premultiplied_alpha_fragment:vm,project_vertex:bm,dithering_fragment:Mm,dithering_pars_fragment:Sm,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Am,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Em,shadowmap_vertex:Rm,shadowmask_pars_fragment:Cm,skinbase_vertex:Im,skinning_pars_vertex:Pm,skinning_vertex:Lm,skinnormal_vertex:Dm,specularmap_fragment:Um,specularmap_pars_fragment:Nm,tonemapping_fragment:Om,tonemapping_pars_fragment:Fm,transmission_fragment:Bm,transmission_pars_fragment:zm,uv_pars_fragment:Vm,uv_pars_vertex:km,uv_vertex:Hm,worldpos_vertex:Gm,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:Zm,cube_frag:$m,depth_vert:Km,depth_frag:Jm,distanceRGBA_vert:jm,distanceRGBA_frag:Qm,equirect_vert:eg,equirect_frag:tg,linedashed_vert:ng,linedashed_frag:ig,meshbasic_vert:sg,meshbasic_frag:rg,meshlambert_vert:og,meshlambert_frag:ag,meshmatcap_vert:cg,meshmatcap_frag:lg,meshnormal_vert:ug,meshnormal_frag:hg,meshphong_vert:fg,meshphong_frag:dg,meshphysical_vert:pg,meshphysical_frag:mg,meshtoon_vert:gg,meshtoon_frag:_g,points_vert:xg,points_frag:yg,shadow_vert:vg,shadow_frag:bg,sprite_vert:Mg,sprite_frag:Sg},se={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Cn={basic:{uniforms:It([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:It([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:It([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:It([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:It([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:It([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:It([se.points,se.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:It([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:It([se.common,se.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:It([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:It([se.sprite,se.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:It([se.common,se.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:It([se.lights,se.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Cn.physical={uniforms:It([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var _a={r:0,b:0,g:0},Pi=new dn,Tg=new Pe;function Ag(s,e,t,n,i,r,o){let a=new Ce(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function _(S){let y=!1,E=g(S);E===null?p(a,l):E&&E.isColor&&(p(E,1),y=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,y){let E=g(y);E&&(E.isCubeTexture||E.mapping===fr)?(u===void 0&&(u=new _t(new as(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:Ii(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Pi.copy(y.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(Pi)),u.material.toneMapped=Ge.getTransfer(E.colorSpace)!==Ke,(h!==E||f!==E.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=s.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new _t(new Si(2,2),new wt({name:"BackgroundMaterial",uniforms:Ii(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ge.getTransfer(E.colorSpace)!==Ke,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,y){S.getRGB(_a,Vc(s)),n.buffers.color.setClear(_a.r,_a.g,_a.b,y,o)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:_,addToRenderList:m,dispose:A}}function wg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(b,I,F,z,X){let Z=!1,W=h(z,F,I);r!==W&&(r=W,c(r.object)),Z=d(b,z,F,X),Z&&g(b,z,F,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(b,I,F,z),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function u(b){return s.deleteVertexArray(b)}function h(b,I,F){let z=F.wireframe===!0,X=n[b.id];X===void 0&&(X={},n[b.id]=X);let Z=X[I.id];Z===void 0&&(Z={},X[I.id]=Z);let W=Z[z];return W===void 0&&(W=f(l()),Z[z]=W),W}function f(b){let I=[],F=[],z=[];for(let X=0;X<t;X++)I[X]=0,F[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:z,object:b,attributes:{},index:null}}function d(b,I,F,z){let X=r.attributes,Z=I.attributes,W=0,te=F.getAttributes();for(let k in te)if(te[k].location>=0){let le=X[k],Me=Z[k];if(Me===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(Me=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(Me=b.instanceColor)),le===void 0||le.attribute!==Me||Me&&le.data!==Me.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function g(b,I,F,z){let X={},Z=I.attributes,W=0,te=F.getAttributes();for(let k in te)if(te[k].location>=0){let le=Z[k];le===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(le=b.instanceColor));let Me={};Me.attribute=le,le&&le.data&&(Me.data=le.data),X[k]=Me,W++}r.attributes=X,r.attributesNum=W,r.index=z}function _(){let b=r.newAttributes;for(let I=0,F=b.length;I<F;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){let F=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;F[b]=1,z[b]===0&&(s.enableVertexAttribArray(b),z[b]=1),X[b]!==I&&(s.vertexAttribDivisor(b,I),X[b]=I)}function A(){let b=r.newAttributes,I=r.enabledAttributes;for(let F=0,z=I.length;F<z;F++)I[F]!==b[F]&&(s.disableVertexAttribArray(F),I[F]=0)}function S(b,I,F,z,X,Z,W){W===!0?s.vertexAttribIPointer(b,I,F,X,Z):s.vertexAttribPointer(b,I,F,z,X,Z)}function y(b,I,F,z){_();let X=z.attributes,Z=F.getAttributes(),W=I.defaultAttributeValues;for(let te in Z){let k=Z[te];if(k.location>=0){let re=X[te];if(re===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),re!==void 0){let le=re.normalized,Me=re.itemSize,Ve=e.get(re);if(Ve===void 0)continue;let et=Ve.buffer,ot=Ve.type,Ye=Ve.bytesPerElement,q=ot===s.INT||ot===s.UNSIGNED_INT||re.gpuType===Oo;if(re.isInterleavedBufferAttribute){let K=re.data,fe=K.stride,Ie=re.offset;if(K.isInstancedInterleavedBuffer){for(let be=0;be<k.locationSize;be++)p(k.location+be,K.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let be=0;be<k.locationSize;be++)m(k.location+be);s.bindBuffer(s.ARRAY_BUFFER,et);for(let be=0;be<k.locationSize;be++)S(k.location+be,Me/k.locationSize,ot,le,fe*Ye,(Ie+Me/k.locationSize*be)*Ye,q)}else{if(re.isInstancedBufferAttribute){for(let K=0;K<k.locationSize;K++)p(k.location+K,re.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let K=0;K<k.locationSize;K++)m(k.location+K);s.bindBuffer(s.ARRAY_BUFFER,et);for(let K=0;K<k.locationSize;K++)S(k.location+K,Me/k.locationSize,ot,le,Me*Ye,Me/k.locationSize*K*Ye,q)}}else if(W!==void 0){let le=W[te];if(le!==void 0)switch(le.length){case 2:s.vertexAttrib2fv(k.location,le);break;case 3:s.vertexAttrib3fv(k.location,le);break;case 4:s.vertexAttrib4fv(k.location,le);break;default:s.vertexAttrib1fv(k.location,le)}}}}A()}function E(){D();for(let b in n){let I=n[b];for(let F in I){let z=I[F];for(let X in z)u(z[X].object),delete z[X];delete I[F]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let F in I){let z=I[F];for(let X in z)u(z[X].object),delete z[X];delete I[F]}delete n[b.id]}function R(b){for(let I in n){let F=n[I];if(F[b.id]===void 0)continue;let z=F[b.id];for(let X in z)u(z[X].object),delete z[X];delete F[b.id]}}function D(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:A}}function Eg(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Rg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==Zt&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let D=R===vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==gn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Qt&&!D)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:E,maxSamples:w}}function Cg(s){let e=this,t=null,n=0,i=!1,r=!1,o=new yn,a=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let A=r?0:n,S=A*4,y=p.clippingState||null;l.value=y,y=u(g,f,S,d);for(let E=0;E!==S;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,y=d;S!==_;++S,y+=4)o.copy(h[S]).applyMatrix4(A,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Ig(s){let e=new WeakMap;function t(o,a){return a===Do?o.mapping=Ei:a===Uo&&(o.mapping=Ri),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Do||a===Uo)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new fo(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var As=4,Ch=[.125,.215,.35,.446,.526,.582],Ui=20,Wc=new wi,Ih=new Ce,Xc=null,qc=0,Yc=0,Zc=!1,Di=(1+Math.sqrt(5))/2,Ts=1/Di,Ph=[new P(-Di,Ts,0),new P(Di,Ts,0),new P(-Ts,0,Di),new P(Ts,0,Di),new P(0,Di,-Ts),new P(0,Di,Ts),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Pg=new P,va=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Pg}=r;Xc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xc,qc,Yc),this._renderer.xr.enabled=Zc,e.scissorTest=!1,xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ei||e.mapping===Ri?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dt,minFilter:Dt,generateMipmaps:!1,type:vs,format:Zt,colorSpace:At,depthBuffer:!1},i=Lh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lg(r)),this._blurMaterial=Dg(r,e,t)}return i}_compileMaterial(e){let t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,Wc)}_sceneToCubeUV(e,t,n,i,r){let l=new mt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Ih),h.toneMapping=Zn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let _=new pn({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),m=new _t(new as,_),p=!1,A=e.background;A?A.isColor&&(_.color.copy(A),e.background=null,p=!0):(_.color.copy(Ih),p=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));let E=this._cubeSize;xa(i,y*E,S>2?E:0,E,E),h.setRenderTarget(i),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ei||e.mapping===Ri;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;xa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Wc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ph[(i-r-1)%Ph.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new _t(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ui-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);let p=[],A=0;for(let R=0;R<Ui;++R){let D=R/_,M=Math.exp(-D*D/2);p.push(M),R===0?A+=M:R<m&&(A+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/A;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let y=this._sizeLods[i],E=3*y*(i>S-As?i-S+As:0),w=4*(this._cubeSize-y);xa(t,E,w,3*y,2*y),l.setRenderTarget(t),l.render(h,Wc)}};function Lg(s){let e=[],t=[],n=[],i=s,r=s-As+1+Ch.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-As?l=Ch[o-s+As-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,m=2,p=1,A=new Float32Array(_*g*d),S=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let w=0;w<d;w++){let R=w%3*2/3-1,D=w>2?0:-1,M=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];A.set(M,_*g*w),S.set(f,m*g*w);let b=[w,w,w,w,w,w];y.set(b,p*g*w)}let E=new gt;E.setAttribute("position",new nt(A,_)),E.setAttribute("uv",new nt(S,m)),E.setAttribute("faceIndex",new nt(y,p)),e.push(E),i>As&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lh(s,e,t){let n=new Mn(s,e,t);return n.texture.mapping=fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Dg(s,e,t){let n=new Float32Array(Ui),i=new P(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sl(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Dh(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Uh(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function sl(){return`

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
	`}function Ug(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Do||l===Uo,u=l===Ei||l===Ri;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new va(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new va(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ng(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&rs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Og(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,_=0;if(d!==null){let A=d.array;_=d.version;for(let S=0,y=A.length;S<y;S+=3){let E=A[S+0],w=A[S+1],R=A[S+2];f.push(E,w,w,R,R,E)}}else if(g!==void 0){let A=g.array;_=g.version;for(let S=0,y=A.length/3-1;S<y;S+=3){let E=S+0,w=S+1,R=S+2;f.push(E,w,w,R,R,E)}}else return;let m=new(zc(f)?qs:Xs)(f,1);m.version=_;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Fg(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let A=0;A<g;A++)p+=d[A]*_[A];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Bg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function zg(s,e,t){let n=new WeakMap,i=new Xe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*E*4*h),R=new Gs(w,y,E,h);R.type=Qt,R.needsUpdate=!0;let D=S*4;for(let b=0;b<h;b++){let I=m[b],F=p[b],z=A[b],X=y*E*4*b;for(let Z=0;Z<I.count;Z++){let W=Z*D;d===!0&&(i.fromBufferAttribute(I,Z),w[X+W+0]=i.x,w[X+W+1]=i.y,w[X+W+2]=i.z,w[X+W+3]=0),g===!0&&(i.fromBufferAttribute(F,Z),w[X+W+4]=i.x,w[X+W+5]=i.y,w[X+W+6]=i.z,w[X+W+7]=0),_===!0&&(i.fromBufferAttribute(z,Z),w[X+W+8]=i.x,w[X+W+9]=i.y,w[X+W+10]=i.z,w[X+W+11]=z.itemSize===4?i.w:1)}}f={count:h,texture:R,size:new Fe(y,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Vg(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Qh=new St,Nh=new tr(1,1),ef=new Gs,tf=new uo,nf=new Zs,Oh=[],Fh=[],Bh=new Float32Array(16),zh=new Float32Array(9),Vh=new Float32Array(4);function Es(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Oh[i];if(r===void 0&&(r=new Float32Array(i),Oh[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function xt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function yt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ma(s,e){let t=Fh[e];t===void 0&&(t=new Int32Array(e),Fh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function kg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Hg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2fv(this.addr,e),yt(t,e)}}function Gg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;s.uniform3fv(this.addr,e),yt(t,e)}}function Wg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4fv(this.addr,e),yt(t,e)}}function Xg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Vh.set(n),s.uniformMatrix2fv(this.addr,!1,Vh),yt(t,n)}}function qg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;zh.set(n),s.uniformMatrix3fv(this.addr,!1,zh),yt(t,n)}}function Yg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Bh.set(n),s.uniformMatrix4fv(this.addr,!1,Bh),yt(t,n)}}function Zg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function $g(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2iv(this.addr,e),yt(t,e)}}function Kg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3iv(this.addr,e),yt(t,e)}}function Jg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4iv(this.addr,e),yt(t,e)}}function jg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Qg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2uiv(this.addr,e),yt(t,e)}}function e0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3uiv(this.addr,e),yt(t,e)}}function t0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4uiv(this.addr,e),yt(t,e)}}function n0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Nh.compareFunction=Oc,r=Nh):r=Qh,t.setTexture2D(e||r,i)}function i0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||tf,i)}function s0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||nf,i)}function r0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ef,i)}function o0(s){switch(s){case 5126:return kg;case 35664:return Hg;case 35665:return Gg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return $g;case 35668:case 35672:return Kg;case 35669:case 35673:return Jg;case 5125:return jg;case 36294:return Qg;case 36295:return e0;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return r0}}function a0(s,e){s.uniform1fv(this.addr,e)}function c0(s,e){let t=Es(e,this.size,2);s.uniform2fv(this.addr,t)}function l0(s,e){let t=Es(e,this.size,3);s.uniform3fv(this.addr,t)}function u0(s,e){let t=Es(e,this.size,4);s.uniform4fv(this.addr,t)}function h0(s,e){let t=Es(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function f0(s,e){let t=Es(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function d0(s,e){let t=Es(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function p0(s,e){s.uniform1iv(this.addr,e)}function m0(s,e){s.uniform2iv(this.addr,e)}function g0(s,e){s.uniform3iv(this.addr,e)}function _0(s,e){s.uniform4iv(this.addr,e)}function x0(s,e){s.uniform1uiv(this.addr,e)}function y0(s,e){s.uniform2uiv(this.addr,e)}function v0(s,e){s.uniform3uiv(this.addr,e)}function b0(s,e){s.uniform4uiv(this.addr,e)}function M0(s,e,t){let n=this.cache,i=e.length,r=Ma(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Qh,r[o])}function S0(s,e,t){let n=this.cache,i=e.length,r=Ma(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||tf,r[o])}function T0(s,e,t){let n=this.cache,i=e.length,r=Ma(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||nf,r[o])}function A0(s,e,t){let n=this.cache,i=e.length,r=Ma(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ef,r[o])}function w0(s){switch(s){case 5126:return a0;case 35664:return c0;case 35665:return l0;case 35666:return u0;case 35674:return h0;case 35675:return f0;case 35676:return d0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return g0;case 35669:case 35673:return _0;case 5125:return x0;case 36294:return y0;case 36295:return v0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return M0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return A0}}var Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o0(t.type)}},Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w0(t.type)}},jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function kh(s,e){s.seq.push(e),s.map[e.id]=e}function E0(s,e,t){let n=s.name,i=n.length;for($c.lastIndex=0;;){let r=$c.exec(n),o=$c.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){kh(t,c===void 0?new Kc(a,s,e):new Jc(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new jc(a),kh(t,h)),t=h}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);E0(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Hh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var R0=37297,C0=0;function I0(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Gh=new Ue;function P0(s){Ge._getMatrix(Gh,Ge.workingColorSpace,s);let e=`mat3( ${Gh.elements.map(t=>t.toFixed(4))} )`;switch(Ge.getTransfer(s)){case ks:return[e,"LinearTransferOETF"];case Ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Wh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+I0(s.getShaderSource(e),a)}else return r}function L0(s,e){let t=P0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function D0(s,e){let t;switch(e){case sh:t="Linear";break;case rh:t="Reinhard";break;case oh:t="Cineon";break;case ah:t="ACESFilmic";break;case lh:t="AgX";break;case uh:t="Neutral";break;case ch:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ya=new P;function U0(){Ge.getLuminanceCoefficients(ya);let s=ya.x.toFixed(4),e=ya.y.toFixed(4),t=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function O0(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function F0(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function yr(s){return s!==""}function Xh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var B0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(s){return s.replace(B0,V0)}var z0=new Map;function V0(s,e){let t=Be[e];if(t===void 0){let n=z0.get(e);if(n!==void 0)t=Be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qc(t)}var k0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(s){return s.replace(k0,H0)}function H0(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zh(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function G0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Mc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Fu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===En&&(e="SHADOWMAP_TYPE_VSM"),e}function W0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ei:case Ri:e="ENVMAP_TYPE_CUBE";break;case fr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function X0(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ri&&(e="ENVMAP_MODE_REFRACTION"),e}function q0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ac:e="ENVMAP_BLENDING_MULTIPLY";break;case nh:e="ENVMAP_BLENDING_MIX";break;case ih:e="ENVMAP_BLENDING_ADD";break}return e}function Y0(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Z0(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=G0(t),c=W0(t),u=X0(t),h=q0(t),f=Y0(t),d=N0(t),g=O0(r),_=i.createProgram(),m,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yr).join(`
`),p.length>0&&(p+=`
`)):(m=[Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),p=[Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?Be.tonemapping_pars_fragment:"",t.toneMapping!==Zn?D0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,L0("linearToOutputTexel",t.outputColorSpace),U0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yr).join(`
`)),o=Qc(o),o=Xh(o,t),o=qh(o,t),a=Qc(a),a=Xh(a,t),a=qh(a,t),o=Yh(o),a=Yh(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===xr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=A+m+o,y=A+p+a,E=Hh(i,i.VERTEX_SHADER,S),w=Hh(i,i.FRAGMENT_SHADER,y);i.attachShader(_,E),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(I){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(_)||"",z=i.getShaderInfoLog(E)||"",X=i.getShaderInfoLog(w)||"",Z=F.trim(),W=z.trim(),te=X.trim(),k=!0,re=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,E,w);else{let le=Wh(i,E,"vertex"),Me=Wh(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Z+`
`+le+`
`+Me)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(W===""||te==="")&&(re=!1);re&&(I.diagnostics={runnable:k,programLog:Z,vertexShader:{log:W,prefix:m},fragmentShader:{log:te,prefix:p}})}i.deleteShader(E),i.deleteShader(w),D=new ws(i,_),M=F0(i,_)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(_,R0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}var $0=0,el=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tl(e),t.set(e,n)),n}},tl=class{constructor(e){this.id=$0++,this.code=e,this.usedTimes=0}};function K0(s,e,t,n,i,r,o){let a=new Ws,l=new el,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,F,z){let X=F.fog,Z=z.geometry,W=M.isMeshStandardMaterial?F.environment:null,te=(M.isMeshStandardMaterial?t:e).get(M.envMap||W),k=te&&te.mapping===fr?te.image.height:null,re=g[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let le=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Me=le!==void 0?le.length:0,Ve=0;Z.morphAttributes.position!==void 0&&(Ve=1),Z.morphAttributes.normal!==void 0&&(Ve=2),Z.morphAttributes.color!==void 0&&(Ve=3);let et,ot,Ye,q;if(re){let Ze=Cn[re];et=Ze.vertexShader,ot=Ze.fragmentShader}else et=M.vertexShader,ot=M.fragmentShader,l.update(M),Ye=l.getVertexShaderID(M),q=l.getFragmentShaderID(M);let K=s.getRenderTarget(),fe=s.state.buffers.depth.getReversed(),Ie=z.isInstancedMesh===!0,be=z.isBatchedMesh===!0,We=!!M.map,Et=!!M.matcap,C=!!te,at=!!M.aoMap,De=!!M.lightMap,Ee=!!M.bumpMap,me=!!M.normalMap,ct=!!M.displacementMap,ge=!!M.emissiveMap,Oe=!!M.metalnessMap,vt=!!M.roughnessMap,ft=M.anisotropy>0,T=M.clearcoat>0,x=M.dispersion>0,O=M.iridescence>0,G=M.sheen>0,$=M.transmission>0,H=ft&&!!M.anisotropyMap,ve=T&&!!M.clearcoatMap,ne=T&&!!M.clearcoatNormalMap,_e=T&&!!M.clearcoatRoughnessMap,xe=O&&!!M.iridescenceMap,Q=O&&!!M.iridescenceThicknessMap,ce=G&&!!M.sheenColorMap,we=G&&!!M.sheenRoughnessMap,ye=!!M.specularMap,oe=!!M.specularColorMap,Ne=!!M.specularIntensityMap,L=$&&!!M.transmissionMap,ee=$&&!!M.thicknessMap,ie=!!M.gradientMap,he=!!M.alphaMap,J=M.alphaTest>0,Y=!!M.alphaHash,pe=!!M.extensions,Le=Zn;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Le=s.toneMapping);let tt={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:et,fragmentShader:ot,defines:M.defines,customVertexShaderID:Ye,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:be,batchingColor:be&&z._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&z.instanceColor!==null,instancingMorph:Ie&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:At,alphaToCoverage:!!M.alphaToCoverage,map:We,matcap:Et,envMap:C,envMapMode:C&&te.mapping,envMapCubeUVHeight:k,aoMap:at,lightMap:De,bumpMap:Ee,normalMap:me,displacementMap:f&&ct,emissiveMap:ge,normalMapObjectSpace:me&&M.normalMapType===mh,normalMapTangentSpace:me&&M.normalMapType===Nc,metalnessMap:Oe,roughnessMap:vt,anisotropy:ft,anisotropyMap:H,clearcoat:T,clearcoatMap:ve,clearcoatNormalMap:ne,clearcoatRoughnessMap:_e,dispersion:x,iridescence:O,iridescenceMap:xe,iridescenceThicknessMap:Q,sheen:G,sheenColorMap:ce,sheenRoughnessMap:we,specularMap:ye,specularColorMap:oe,specularIntensityMap:Ne,transmission:$,transmissionMap:L,thicknessMap:ee,gradientMap:ie,opaque:M.transparent===!1&&M.blending===mi&&M.alphaToCoverage===!1,alphaMap:he,alphaTest:J,alphaHash:Y,combine:M.combine,mapUv:We&&_(M.map.channel),aoMapUv:at&&_(M.aoMap.channel),lightMapUv:De&&_(M.lightMap.channel),bumpMapUv:Ee&&_(M.bumpMap.channel),normalMapUv:me&&_(M.normalMap.channel),displacementMapUv:ct&&_(M.displacementMap.channel),emissiveMapUv:ge&&_(M.emissiveMap.channel),metalnessMapUv:Oe&&_(M.metalnessMap.channel),roughnessMapUv:vt&&_(M.roughnessMap.channel),anisotropyMapUv:H&&_(M.anisotropyMap.channel),clearcoatMapUv:ve&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ne&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:we&&_(M.sheenRoughnessMap.channel),specularMapUv:ye&&_(M.specularMap.channel),specularColorMapUv:oe&&_(M.specularColorMap.channel),specularIntensityMapUv:Ne&&_(M.specularIntensityMap.channel),transmissionMapUv:L&&_(M.transmissionMap.channel),thicknessMapUv:ee&&_(M.thicknessMap.channel),alphaMapUv:he&&_(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(me||ft),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(We||he),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Ve,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Le,decodeVideoTexture:We&&M.map.isVideoTexture===!0&&Ge.getTransfer(M.map.colorSpace)===Ke,decodeVideoTextureEmissive:ge&&M.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(M.emissiveMap.colorSpace)===Ke,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===kt,flipSided:M.side===Ut,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:pe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&M.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(A(b,M),S(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function A(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function S(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let b=g[M.type],I;if(b){let F=Cn[b];I=wh.clone(F.uniforms)}else I=M.uniforms;return I}function E(M,b){let I;for(let F=0,z=u.length;F<z;F++){let X=u[F];if(X.cacheKey===b){I=X,++I.usedTimes;break}}return I===void 0&&(I=new Z0(s,b,M,r),u.push(I)),I}function w(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function R(M){l.remove(M)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:w,releaseShaderCache:R,programs:u,dispose:D}}function J0(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function j0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function $h(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Kh(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,g,_,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function a(h,f,d,g,_,m){let p=o(h,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(h,f,d,g,_,m){let p=o(h,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||j0),n.length>1&&n.sort(f||$h),i.length>1&&i.sort(f||$h)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function Q0(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Kh,s.set(n,[o])):i>=r.length?(o=new Kh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function e_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ce};break;case"SpotLight":t={position:new P,direction:new P,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function t_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var n_=0;function i_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function s_(s){let e=new e_,t=t_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new Pe,o=new Pe;function a(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,A=0,S=0,y=0,E=0,w=0,R=0;c.sort(i_);for(let M=0,b=c.length;M<b;M++){let I=c[M],F=I.color,z=I.intensity,X=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=F.r*z,h+=F.g*z,f+=F.b*z;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],z);R++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let te=I.shadow,k=t.get(I);k.shadowIntensity=te.intensity,k.shadowBias=te.bias,k.shadowNormalBias=te.normalBias,k.shadowRadius=te.radius,k.shadowMapSize=te.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=I.shadow.matrix,A++}n.directional[d]=W,d++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(F).multiplyScalar(z),W.distance=X,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[_]=W;let te=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,te.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=te.matrix,I.castShadow){let k=t.get(I);k.shadowIntensity=te.intensity,k.shadowBias=te.bias,k.shadowNormalBias=te.normalBias,k.shadowRadius=te.radius,k.shadowMapSize=te.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=Z,y++}_++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(F).multiplyScalar(z),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=W,m++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let te=I.shadow,k=t.get(I);k.shadowIntensity=te.intensity,k.shadowBias=te.bias,k.shadowNormalBias=te.normalBias,k.shadowRadius=te.radius,k.shadowMapSize=te.mapSize,k.shadowCameraNear=te.camera.near,k.shadowCameraFar=te.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=W,g++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(z),W.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[p]=W,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==A||D.numPointShadows!==S||D.numSpotShadows!==y||D.numSpotMaps!==E||D.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,D.directionalLength=d,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=A,D.numPointShadows=S,D.numSpotShadows=y,D.numSpotMaps=E,D.numLightProbes=R,n.version=n_++)}function l(c,u){let h=0,f=0,d=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){let S=c[p];if(S.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(S.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Jh(s){let e=new s_(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function r_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Jh(s),e.set(i,[a])):r>=o.length?(a=new Jh(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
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
}`;function c_(s,e,t){let n=new fs,i=new Fe,r=new Fe,o=new Xe,a=new _o({depthPacking:ph}),l=new xo,c={},u=t.maxTextureSize,h={[fn]:Ut,[Ut]:fn,[kt]:kt},f=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:o_,fragmentShader:a_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new gt;g.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _t(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mc;let p=this.type;this.render=function(w,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=s.getRenderTarget(),b=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Yn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=p!==En&&this.type===En,X=p===En&&this.type!==En;for(let Z=0,W=w.length;Z<W;Z++){let te=w[Z],k=te.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let re=k.getFrameExtents();if(i.multiply(re),r.copy(k.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/re.x),i.x=r.x*re.x,k.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/re.y),i.y=r.y*re.y,k.mapSize.y=r.y)),k.map===null||z===!0||X===!0){let Me=this.type!==En?{minFilter:Tt,magFilter:Tt}:{};k.map!==null&&k.map.dispose(),k.map=new Mn(i.x,i.y,Me),k.map.texture.name=te.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let le=k.getViewportCount();for(let Me=0;Me<le;Me++){let Ve=k.getViewport(Me);o.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),F.viewport(o),k.updateMatrices(te,Me),n=k.getFrustum(),y(R,D,k.camera,te,this.type)}k.isPointLightShadow!==!0&&this.type===En&&A(k,D),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,b,I)};function A(w,R){let D=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Mn(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(R,null,D,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(R,null,D,d,_,null)}function S(w,R,D,M){let b=null,I=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)b=I;else if(b=D.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=b.uuid,z=R.uuid,X=c[F];X===void 0&&(X={},c[F]=X);let Z=X[z];Z===void 0&&(Z=b.clone(),X[z]=Z,R.addEventListener("dispose",E)),b=Z}if(b.visible=R.visible,b.wireframe=R.wireframe,M===En?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:h[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=s.properties.get(b);F.light=D}return b}function y(w,R,D,M,b){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===En)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let z=e.update(w),X=w.material;if(Array.isArray(X)){let Z=z.groups;for(let W=0,te=Z.length;W<te;W++){let k=Z[W],re=X[k.materialIndex];if(re&&re.visible){let le=S(w,re,M,b);w.onBeforeShadow(s,w,R,D,z,le,k),s.renderBufferDirect(D,null,z,le,w,k),w.onAfterShadow(s,w,R,D,z,le,k)}}}else if(X.visible){let Z=S(w,X,M,b);w.onBeforeShadow(s,w,R,D,z,Z,null),s.renderBufferDirect(D,null,z,Z,w,null),w.onAfterShadow(s,w,R,D,z,Z,null)}}let F=w.children;for(let z=0,X=F.length;z<X;z++)y(F[z],R,D,M,b)}function E(w){w.target.removeEventListener("dispose",E);for(let D in c){let M=c[D],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var l_={[wo]:Eo,[Ro]:Po,[Co]:Lo,[gi]:Io,[Eo]:wo,[Po]:Ro,[Lo]:Co,[Io]:gi};function u_(s,e){function t(){let L=!1,ee=new Xe,ie=null,he=new Xe(0,0,0,0);return{setMask:function(J){ie!==J&&!L&&(s.colorMask(J,J,J,J),ie=J)},setLocked:function(J){L=J},setClear:function(J,Y,pe,Le,tt){tt===!0&&(J*=Le,Y*=Le,pe*=Le),ee.set(J,Y,pe,Le),he.equals(ee)===!1&&(s.clearColor(J,Y,pe,Le),he.copy(ee))},reset:function(){L=!1,ie=null,he.set(-1,0,0,0)}}}function n(){let L=!1,ee=!1,ie=null,he=null,J=null;return{setReversed:function(Y){if(ee!==Y){let pe=e.get("EXT_clip_control");Y?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),ee=Y;let Le=J;J=null,this.setClear(Le)}},getReversed:function(){return ee},setTest:function(Y){Y?K(s.DEPTH_TEST):fe(s.DEPTH_TEST)},setMask:function(Y){ie!==Y&&!L&&(s.depthMask(Y),ie=Y)},setFunc:function(Y){if(ee&&(Y=l_[Y]),he!==Y){switch(Y){case wo:s.depthFunc(s.NEVER);break;case Eo:s.depthFunc(s.ALWAYS);break;case Ro:s.depthFunc(s.LESS);break;case gi:s.depthFunc(s.LEQUAL);break;case Co:s.depthFunc(s.EQUAL);break;case Io:s.depthFunc(s.GEQUAL);break;case Po:s.depthFunc(s.GREATER);break;case Lo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}he=Y}},setLocked:function(Y){L=Y},setClear:function(Y){J!==Y&&(ee&&(Y=1-Y),s.clearDepth(Y),J=Y)},reset:function(){L=!1,ie=null,he=null,J=null,ee=!1}}}function i(){let L=!1,ee=null,ie=null,he=null,J=null,Y=null,pe=null,Le=null,tt=null;return{setTest:function(Ze){L||(Ze?K(s.STENCIL_TEST):fe(s.STENCIL_TEST))},setMask:function(Ze){ee!==Ze&&!L&&(s.stencilMask(Ze),ee=Ze)},setFunc:function(Ze,Dn,xn){(ie!==Ze||he!==Dn||J!==xn)&&(s.stencilFunc(Ze,Dn,xn),ie=Ze,he=Dn,J=xn)},setOp:function(Ze,Dn,xn){(Y!==Ze||pe!==Dn||Le!==xn)&&(s.stencilOp(Ze,Dn,xn),Y=Ze,pe=Dn,Le=xn)},setLocked:function(Ze){L=Ze},setClear:function(Ze){tt!==Ze&&(s.clearStencil(Ze),tt=Ze)},reset:function(){L=!1,ee=null,ie=null,he=null,J=null,Y=null,pe=null,Le=null,tt=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,A=null,S=null,y=null,E=null,w=null,R=new Ce(0,0,0),D=0,M=!1,b=null,I=null,F=null,z=null,X=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,te=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=te>=1):k.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=te>=2);let re=null,le={},Me=s.getParameter(s.SCISSOR_BOX),Ve=s.getParameter(s.VIEWPORT),et=new Xe().fromArray(Me),ot=new Xe().fromArray(Ve);function Ye(L,ee,ie,he){let J=new Uint8Array(4),Y=s.createTexture();s.bindTexture(L,Y),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let pe=0;pe<ie;pe++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,he,0,s.RGBA,s.UNSIGNED_BYTE,J):s.texImage2D(ee+pe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,J);return Y}let q={};q[s.TEXTURE_2D]=Ye(s.TEXTURE_2D,s.TEXTURE_2D,1),q[s.TEXTURE_CUBE_MAP]=Ye(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[s.TEXTURE_2D_ARRAY]=Ye(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),q[s.TEXTURE_3D]=Ye(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(s.DEPTH_TEST),o.setFunc(gi),Ee(!1),me(bc),K(s.CULL_FACE),at(Yn);function K(L){u[L]!==!0&&(s.enable(L),u[L]=!0)}function fe(L){u[L]!==!1&&(s.disable(L),u[L]=!1)}function Ie(L,ee){return h[L]!==ee?(s.bindFramebuffer(L,ee),h[L]=ee,L===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ee),L===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ee),!0):!1}function be(L,ee){let ie=d,he=!1;if(L){ie=f.get(ee),ie===void 0&&(ie=[],f.set(ee,ie));let J=L.textures;if(ie.length!==J.length||ie[0]!==s.COLOR_ATTACHMENT0){for(let Y=0,pe=J.length;Y<pe;Y++)ie[Y]=s.COLOR_ATTACHMENT0+Y;ie.length=J.length,he=!0}}else ie[0]!==s.BACK&&(ie[0]=s.BACK,he=!0);he&&s.drawBuffers(ie)}function We(L){return g!==L?(s.useProgram(L),g=L,!0):!1}let Et={[ni]:s.FUNC_ADD,[zu]:s.FUNC_SUBTRACT,[Vu]:s.FUNC_REVERSE_SUBTRACT};Et[ku]=s.MIN,Et[Hu]=s.MAX;let C={[Gu]:s.ZERO,[Wu]:s.ONE,[Xu]:s.SRC_COLOR,[ro]:s.SRC_ALPHA,[Ju]:s.SRC_ALPHA_SATURATE,[$u]:s.DST_COLOR,[Yu]:s.DST_ALPHA,[qu]:s.ONE_MINUS_SRC_COLOR,[oo]:s.ONE_MINUS_SRC_ALPHA,[Ku]:s.ONE_MINUS_DST_COLOR,[Zu]:s.ONE_MINUS_DST_ALPHA,[ju]:s.CONSTANT_COLOR,[Qu]:s.ONE_MINUS_CONSTANT_COLOR,[eh]:s.CONSTANT_ALPHA,[th]:s.ONE_MINUS_CONSTANT_ALPHA};function at(L,ee,ie,he,J,Y,pe,Le,tt,Ze){if(L===Yn){_===!0&&(fe(s.BLEND),_=!1);return}if(_===!1&&(K(s.BLEND),_=!0),L!==Bu){if(L!==m||Ze!==M){if((p!==ni||y!==ni)&&(s.blendEquation(s.FUNC_ADD),p=ni,y=ni),Ze)switch(L){case mi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hr:s.blendFunc(s.ONE,s.ONE);break;case Sc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case mi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Sc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}A=null,S=null,E=null,w=null,R.set(0,0,0),D=0,m=L,M=Ze}return}J=J||ee,Y=Y||ie,pe=pe||he,(ee!==p||J!==y)&&(s.blendEquationSeparate(Et[ee],Et[J]),p=ee,y=J),(ie!==A||he!==S||Y!==E||pe!==w)&&(s.blendFuncSeparate(C[ie],C[he],C[Y],C[pe]),A=ie,S=he,E=Y,w=pe),(Le.equals(R)===!1||tt!==D)&&(s.blendColor(Le.r,Le.g,Le.b,tt),R.copy(Le),D=tt),m=L,M=!1}function De(L,ee){L.side===kt?fe(s.CULL_FACE):K(s.CULL_FACE);let ie=L.side===Ut;ee&&(ie=!ie),Ee(ie),L.blending===mi&&L.transparent===!1?at(Yn):at(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let he=L.stencilWrite;a.setTest(he),he&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ge(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(L){b!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),b=L)}function me(L){L!==Nu?(K(s.CULL_FACE),L!==I&&(L===bc?s.cullFace(s.BACK):L===Ou?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):fe(s.CULL_FACE),I=L}function ct(L){L!==F&&(W&&s.lineWidth(L),F=L)}function ge(L,ee,ie){L?(K(s.POLYGON_OFFSET_FILL),(z!==ee||X!==ie)&&(s.polygonOffset(ee,ie),z=ee,X=ie)):fe(s.POLYGON_OFFSET_FILL)}function Oe(L){L?K(s.SCISSOR_TEST):fe(s.SCISSOR_TEST)}function vt(L){L===void 0&&(L=s.TEXTURE0+Z-1),re!==L&&(s.activeTexture(L),re=L)}function ft(L,ee,ie){ie===void 0&&(re===null?ie=s.TEXTURE0+Z-1:ie=re);let he=le[ie];he===void 0&&(he={type:void 0,texture:void 0},le[ie]=he),(he.type!==L||he.texture!==ee)&&(re!==ie&&(s.activeTexture(ie),re=ie),s.bindTexture(L,ee||q[L]),he.type=L,he.texture=ee)}function T(){let L=le[re];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{s.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{s.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function G(){try{s.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{s.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function H(){try{s.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{s.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{s.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(){try{s.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xe(){try{s.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{s.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(L){et.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),et.copy(L))}function we(L){ot.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),ot.copy(L))}function ye(L,ee){let ie=c.get(ee);ie===void 0&&(ie=new WeakMap,c.set(ee,ie));let he=ie.get(L);he===void 0&&(he=s.getUniformBlockIndex(ee,L.name),ie.set(L,he))}function oe(L,ee){let he=c.get(ee).get(L);l.get(ee)!==he&&(s.uniformBlockBinding(ee,he,L.__bindingPointIndex),l.set(ee,he))}function Ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},re=null,le={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,A=null,S=null,y=null,E=null,w=null,R=new Ce(0,0,0),D=0,M=!1,b=null,I=null,F=null,z=null,X=null,et.set(0,0,s.canvas.width,s.canvas.height),ot.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:fe,bindFramebuffer:Ie,drawBuffers:be,useProgram:We,setBlending:at,setMaterial:De,setFlipSided:Ee,setCullFace:me,setLineWidth:ct,setPolygonOffset:ge,setScissorTest:Oe,activeTexture:vt,bindTexture:ft,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:O,texImage2D:xe,texImage3D:Q,updateUBOMapping:ye,uniformBlockBinding:oe,texStorage2D:ne,texStorage3D:_e,texSubImage2D:G,texSubImage3D:$,compressedTexSubImage2D:H,compressedTexSubImage3D:ve,scissor:ce,viewport:we,reset:Ne}}function h_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return d?new OffscreenCanvas(T,x):ss("canvas")}function _(T,x,O){let G=1,$=ft(T);if(($.width>O||$.height>O)&&(G=O/Math.max($.width,$.height)),G<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let H=Math.floor(G*$.width),ve=Math.floor(G*$.height);h===void 0&&(h=g(H,ve));let ne=x?g(H,ve):h;return ne.width=H,ne.height=ve,ne.getContext("2d").drawImage(T,0,0,H,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+H+"x"+ve+")."),ne}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(T,x,O,G,$=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let H=x;if(x===s.RED&&(O===s.FLOAT&&(H=s.R32F),O===s.HALF_FLOAT&&(H=s.R16F),O===s.UNSIGNED_BYTE&&(H=s.R8)),x===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(H=s.R8UI),O===s.UNSIGNED_SHORT&&(H=s.R16UI),O===s.UNSIGNED_INT&&(H=s.R32UI),O===s.BYTE&&(H=s.R8I),O===s.SHORT&&(H=s.R16I),O===s.INT&&(H=s.R32I)),x===s.RG&&(O===s.FLOAT&&(H=s.RG32F),O===s.HALF_FLOAT&&(H=s.RG16F),O===s.UNSIGNED_BYTE&&(H=s.RG8)),x===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(H=s.RG8UI),O===s.UNSIGNED_SHORT&&(H=s.RG16UI),O===s.UNSIGNED_INT&&(H=s.RG32UI),O===s.BYTE&&(H=s.RG8I),O===s.SHORT&&(H=s.RG16I),O===s.INT&&(H=s.RG32I)),x===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(H=s.RGB8UI),O===s.UNSIGNED_SHORT&&(H=s.RGB16UI),O===s.UNSIGNED_INT&&(H=s.RGB32UI),O===s.BYTE&&(H=s.RGB8I),O===s.SHORT&&(H=s.RGB16I),O===s.INT&&(H=s.RGB32I)),x===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(H=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(H=s.RGBA16UI),O===s.UNSIGNED_INT&&(H=s.RGBA32UI),O===s.BYTE&&(H=s.RGBA8I),O===s.SHORT&&(H=s.RGBA16I),O===s.INT&&(H=s.RGBA32I)),x===s.RGB&&(O===s.UNSIGNED_INT_5_9_9_9_REV&&(H=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(H=s.R11F_G11F_B10F)),x===s.RGBA){let ve=$?ks:Ge.getTransfer(G);O===s.FLOAT&&(H=s.RGBA32F),O===s.HALF_FLOAT&&(H=s.RGBA16F),O===s.UNSIGNED_BYTE&&(H=ve===Ke?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(H=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(H=s.RGB5_A1)}return(H===s.R16F||H===s.R32F||H===s.RG16F||H===s.RG32F||H===s.RGBA16F||H===s.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function y(T,x){let O;return T?x===null||x===si||x===bs?O=s.DEPTH24_STENCIL8:x===Qt?O=s.DEPTH32F_STENCIL8:x===ys&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===si||x===bs?O=s.DEPTH_COMPONENT24:x===Qt?O=s.DEPTH_COMPONENT32F:x===ys&&(O=s.DEPTH_COMPONENT16),O}function E(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Tt&&T.minFilter!==Dt?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function w(T){let x=T.target;x.removeEventListener("dispose",w),D(x),x.isVideoTexture&&u.delete(x)}function R(T){let x=T.target;x.removeEventListener("dispose",R),b(x)}function D(T){let x=n.get(T);if(x.__webglInit===void 0)return;let O=T.source,G=f.get(O);if(G){let $=G[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&M(T),Object.keys(G).length===0&&f.delete(O)}n.remove(T)}function M(T){let x=n.get(T);s.deleteTexture(x.__webglTexture);let O=T.source,G=f.get(O);delete G[x.__cacheKey],o.memory.textures--}function b(T){let x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(x.__webglFramebuffer[G]))for(let $=0;$<x.__webglFramebuffer[G].length;$++)s.deleteFramebuffer(x.__webglFramebuffer[G][$]);else s.deleteFramebuffer(x.__webglFramebuffer[G]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[G])}else{if(Array.isArray(x.__webglFramebuffer))for(let G=0;G<x.__webglFramebuffer.length;G++)s.deleteFramebuffer(x.__webglFramebuffer[G]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let G=0;G<x.__webglColorRenderbuffer.length;G++)x.__webglColorRenderbuffer[G]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[G]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let O=T.textures;for(let G=0,$=O.length;G<$;G++){let H=n.get(O[G]);H.__webglTexture&&(s.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(O[G])}n.remove(T)}let I=0;function F(){I=0}function z(){let T=I;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),I+=1,T}function X(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function Z(T,x){let O=n.get(T);if(T.isVideoTexture&&Oe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let G=T.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,T,x);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+x)}function W(T,x){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){q(O,T,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+x)}function te(T,x){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){q(O,T,x);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+x)}function k(T,x){let O=n.get(T);if(T.version>0&&O.__version!==T.version){K(O,T,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+x)}let re={[ii]:s.REPEAT,[vn]:s.CLAMP_TO_EDGE,[ns]:s.MIRRORED_REPEAT},le={[Tt]:s.NEAREST,[No]:s.NEAREST_MIPMAP_NEAREST,[Ci]:s.NEAREST_MIPMAP_LINEAR,[Dt]:s.LINEAR,[xs]:s.LINEAR_MIPMAP_NEAREST,[mn]:s.LINEAR_MIPMAP_LINEAR},Me={[gh]:s.NEVER,[Mh]:s.ALWAYS,[_h]:s.LESS,[Oc]:s.LEQUAL,[xh]:s.EQUAL,[bh]:s.GEQUAL,[yh]:s.GREATER,[vh]:s.NOTEQUAL};function Ve(T,x){if(x.type===Qt&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Dt||x.magFilter===xs||x.magFilter===Ci||x.magFilter===mn||x.minFilter===Dt||x.minFilter===xs||x.minFilter===Ci||x.minFilter===mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,re[x.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,re[x.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,re[x.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,le[x.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,le[x.minFilter]),x.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,Me[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Tt||x.minFilter!==Ci&&x.minFilter!==mn||x.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function et(T,x){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",w));let G=x.source,$=f.get(G);$===void 0&&($={},f.set(G,$));let H=X(x);if(H!==T.__cacheKey){$[H]===void 0&&($[H]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),$[H].usedTimes++;let ve=$[T.__cacheKey];ve!==void 0&&($[T.__cacheKey].usedTimes--,ve.usedTimes===0&&M(x)),T.__cacheKey=H,T.__webglTexture=$[H].texture}return O}function ot(T,x,O){return Math.floor(Math.floor(T/O)/x)}function Ye(T,x,O,G){let H=T.updateRanges;if(H.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,O,G,x.data);else{H.sort((Q,ce)=>Q.start-ce.start);let ve=0;for(let Q=1;Q<H.length;Q++){let ce=H[ve],we=H[Q],ye=ce.start+ce.count,oe=ot(we.start,x.width,4),Ne=ot(ce.start,x.width,4);we.start<=ye+1&&oe===Ne&&ot(we.start+we.count-1,x.width,4)===oe?ce.count=Math.max(ce.count,we.start+we.count-ce.start):(++ve,H[ve]=we)}H.length=ve+1;let ne=s.getParameter(s.UNPACK_ROW_LENGTH),_e=s.getParameter(s.UNPACK_SKIP_PIXELS),xe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let Q=0,ce=H.length;Q<ce;Q++){let we=H[Q],ye=Math.floor(we.start/4),oe=Math.ceil(we.count/4),Ne=ye%x.width,L=Math.floor(ye/x.width),ee=oe,ie=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ne),s.pixelStorei(s.UNPACK_SKIP_ROWS,L),t.texSubImage2D(s.TEXTURE_2D,0,Ne,L,ee,ie,O,G,x.data)}T.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ne),s.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),s.pixelStorei(s.UNPACK_SKIP_ROWS,xe)}}function q(T,x,O){let G=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(G=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(G=s.TEXTURE_3D);let $=et(T,x),H=x.source;t.bindTexture(G,T.__webglTexture,s.TEXTURE0+O);let ve=n.get(H);if(H.version!==ve.__version||$===!0){t.activeTexture(s.TEXTURE0+O);let ne=Ge.getPrimaries(Ge.workingColorSpace),_e=x.colorSpace===_n?null:Ge.getPrimaries(x.colorSpace),xe=x.colorSpace===_n||ne===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Q=_(x.image,!1,i.maxTextureSize);Q=vt(x,Q);let ce=r.convert(x.format,x.colorSpace),we=r.convert(x.type),ye=S(x.internalFormat,ce,we,x.colorSpace,x.isVideoTexture);Ve(G,x);let oe,Ne=x.mipmaps,L=x.isVideoTexture!==!0,ee=ve.__version===void 0||$===!0,ie=H.dataReady,he=E(x,Q);if(x.isDepthTexture)ye=y(x.format===Ms,x.type),ee&&(L?t.texStorage2D(s.TEXTURE_2D,1,ye,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,ye,Q.width,Q.height,0,ce,we,null));else if(x.isDataTexture)if(Ne.length>0){L&&ee&&t.texStorage2D(s.TEXTURE_2D,he,ye,Ne[0].width,Ne[0].height);for(let J=0,Y=Ne.length;J<Y;J++)oe=Ne[J],L?ie&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,oe.width,oe.height,ce,we,oe.data):t.texImage2D(s.TEXTURE_2D,J,ye,oe.width,oe.height,0,ce,we,oe.data);x.generateMipmaps=!1}else L?(ee&&t.texStorage2D(s.TEXTURE_2D,he,ye,Q.width,Q.height),ie&&Ye(x,Q,ce,we)):t.texImage2D(s.TEXTURE_2D,0,ye,Q.width,Q.height,0,ce,we,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,he,ye,Ne[0].width,Ne[0].height,Q.depth);for(let J=0,Y=Ne.length;J<Y;J++)if(oe=Ne[J],x.format!==Zt)if(ce!==null)if(L){if(ie)if(x.layerUpdates.size>0){let pe=Gc(oe.width,oe.height,x.format,x.type);for(let Le of x.layerUpdates){let tt=oe.data.subarray(Le*pe/oe.data.BYTES_PER_ELEMENT,(Le+1)*pe/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,Le,oe.width,oe.height,1,ce,tt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,oe.width,oe.height,Q.depth,ce,oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,ye,oe.width,oe.height,Q.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,oe.width,oe.height,Q.depth,ce,we,oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,ye,oe.width,oe.height,Q.depth,0,ce,we,oe.data)}else{L&&ee&&t.texStorage2D(s.TEXTURE_2D,he,ye,Ne[0].width,Ne[0].height);for(let J=0,Y=Ne.length;J<Y;J++)oe=Ne[J],x.format!==Zt?ce!==null?L?ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,oe.width,oe.height,ce,oe.data):t.compressedTexImage2D(s.TEXTURE_2D,J,ye,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ie&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,oe.width,oe.height,ce,we,oe.data):t.texImage2D(s.TEXTURE_2D,J,ye,oe.width,oe.height,0,ce,we,oe.data)}else if(x.isDataArrayTexture)if(L){if(ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,he,ye,Q.width,Q.height,Q.depth),ie)if(x.layerUpdates.size>0){let J=Gc(Q.width,Q.height,x.format,x.type);for(let Y of x.layerUpdates){let pe=Q.data.subarray(Y*J/Q.data.BYTES_PER_ELEMENT,(Y+1)*J/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Y,Q.width,Q.height,1,ce,we,pe)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ce,we,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ye,Q.width,Q.height,Q.depth,0,ce,we,Q.data);else if(x.isData3DTexture)L?(ee&&t.texStorage3D(s.TEXTURE_3D,he,ye,Q.width,Q.height,Q.depth),ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ce,we,Q.data)):t.texImage3D(s.TEXTURE_3D,0,ye,Q.width,Q.height,Q.depth,0,ce,we,Q.data);else if(x.isFramebufferTexture){if(ee)if(L)t.texStorage2D(s.TEXTURE_2D,he,ye,Q.width,Q.height);else{let J=Q.width,Y=Q.height;for(let pe=0;pe<he;pe++)t.texImage2D(s.TEXTURE_2D,pe,ye,J,Y,0,ce,we,null),J>>=1,Y>>=1}}else if(Ne.length>0){if(L&&ee){let J=ft(Ne[0]);t.texStorage2D(s.TEXTURE_2D,he,ye,J.width,J.height)}for(let J=0,Y=Ne.length;J<Y;J++)oe=Ne[J],L?ie&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,ce,we,oe):t.texImage2D(s.TEXTURE_2D,J,ye,ce,we,oe);x.generateMipmaps=!1}else if(L){if(ee){let J=ft(Q);t.texStorage2D(s.TEXTURE_2D,he,ye,J.width,J.height)}ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce,we,Q)}else t.texImage2D(s.TEXTURE_2D,0,ye,ce,we,Q);m(x)&&p(G),ve.__version=H.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function K(T,x,O){if(x.image.length!==6)return;let G=et(T,x),$=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+O);let H=n.get($);if($.version!==H.__version||G===!0){t.activeTexture(s.TEXTURE0+O);let ve=Ge.getPrimaries(Ge.workingColorSpace),ne=x.colorSpace===_n?null:Ge.getPrimaries(x.colorSpace),_e=x.colorSpace===_n||ve===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let xe=x.isCompressedTexture||x.image[0].isCompressedTexture,Q=x.image[0]&&x.image[0].isDataTexture,ce=[];for(let Y=0;Y<6;Y++)!xe&&!Q?ce[Y]=_(x.image[Y],!0,i.maxCubemapSize):ce[Y]=Q?x.image[Y].image:x.image[Y],ce[Y]=vt(x,ce[Y]);let we=ce[0],ye=r.convert(x.format,x.colorSpace),oe=r.convert(x.type),Ne=S(x.internalFormat,ye,oe,x.colorSpace),L=x.isVideoTexture!==!0,ee=H.__version===void 0||G===!0,ie=$.dataReady,he=E(x,we);Ve(s.TEXTURE_CUBE_MAP,x);let J;if(xe){L&&ee&&t.texStorage2D(s.TEXTURE_CUBE_MAP,he,Ne,we.width,we.height);for(let Y=0;Y<6;Y++){J=ce[Y].mipmaps;for(let pe=0;pe<J.length;pe++){let Le=J[pe];x.format!==Zt?ye!==null?L?ie&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,0,0,Le.width,Le.height,ye,Le.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,Ne,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,0,0,Le.width,Le.height,ye,oe,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,Ne,Le.width,Le.height,0,ye,oe,Le.data)}}}else{if(J=x.mipmaps,L&&ee){J.length>0&&he++;let Y=ft(ce[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,he,Ne,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(Q){L?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ce[Y].width,ce[Y].height,ye,oe,ce[Y].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ne,ce[Y].width,ce[Y].height,0,ye,oe,ce[Y].data);for(let pe=0;pe<J.length;pe++){let tt=J[pe].image[Y].image;L?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,0,0,tt.width,tt.height,ye,oe,tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,Ne,tt.width,tt.height,0,ye,oe,tt.data)}}else{L?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ye,oe,ce[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ne,ye,oe,ce[Y]);for(let pe=0;pe<J.length;pe++){let Le=J[pe];L?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,0,0,ye,oe,Le.image[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,Ne,ye,oe,Le.image[Y])}}}m(x)&&p(s.TEXTURE_CUBE_MAP),H.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function fe(T,x,O,G,$,H){let ve=r.convert(O.format,O.colorSpace),ne=r.convert(O.type),_e=S(O.internalFormat,ve,ne,O.colorSpace),xe=n.get(x),Q=n.get(O);if(Q.__renderTarget=x,!xe.__hasExternalTextures){let ce=Math.max(1,x.width>>H),we=Math.max(1,x.height>>H);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,H,_e,ce,we,x.depth,0,ve,ne,null):t.texImage2D($,H,_e,ce,we,0,ve,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),ge(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,G,$,Q.__webglTexture,0,ct(x)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,G,$,Q.__webglTexture,H),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(T,x,O){if(s.bindRenderbuffer(s.RENDERBUFFER,T),x.depthBuffer){let G=x.depthTexture,$=G&&G.isDepthTexture?G.type:null,H=y(x.stencilBuffer,$),ve=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=ct(x);ge(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,H,x.width,x.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,H,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,H,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,T)}else{let G=x.textures;for(let $=0;$<G.length;$++){let H=G[$],ve=r.convert(H.format,H.colorSpace),ne=r.convert(H.type),_e=S(H.internalFormat,ve,ne,H.colorSpace),xe=ct(x);O&&ge(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe,_e,x.width,x.height):ge(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe,_e,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,_e,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(x.depthTexture);G.__renderTarget=x,(!G.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z(x.depthTexture,0);let $=G.__webglTexture,H=ct(x);if(x.depthTexture.format===is)ge(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0,H):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0);else if(x.depthTexture.format===Ms)ge(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0,H):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function We(T){let x=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let G=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),G){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,G.removeEventListener("dispose",$)};G.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=G}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let G=T.texture.mipmaps;G&&G.length>0?be(x.__webglFramebuffer[0],T):be(x.__webglFramebuffer,T)}else if(O){x.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[G]),x.__webglDepthbuffer[G]===void 0)x.__webglDepthbuffer[G]=s.createRenderbuffer(),Ie(x.__webglDepthbuffer[G],T,!1);else{let $=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,H=x.__webglDepthbuffer[G];s.bindRenderbuffer(s.RENDERBUFFER,H),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,H)}}else{let G=T.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),Ie(x.__webglDepthbuffer,T,!1);else{let $=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,H=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,H),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,H)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(T,x,O){let G=n.get(T);x!==void 0&&fe(G.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&We(T)}function C(T){let x=T.texture,O=n.get(T),G=n.get(x);T.addEventListener("dispose",R);let $=T.textures,H=T.isWebGLCubeRenderTarget===!0,ve=$.length>1;if(ve||(G.__webglTexture===void 0&&(G.__webglTexture=s.createTexture()),G.__version=x.version,o.memory.textures++),H){O.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[ne]=[];for(let _e=0;_e<x.mipmaps.length;_e++)O.__webglFramebuffer[ne][_e]=s.createFramebuffer()}else O.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let ne=0;ne<x.mipmaps.length;ne++)O.__webglFramebuffer[ne]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(ve)for(let ne=0,_e=$.length;ne<_e;ne++){let xe=n.get($[ne]);xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&ge(T)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ne=0;ne<$.length;ne++){let _e=$[ne];O.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[ne]);let xe=r.convert(_e.format,_e.colorSpace),Q=r.convert(_e.type),ce=S(_e.internalFormat,xe,Q,_e.colorSpace,T.isXRRenderTarget===!0),we=ct(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,we,ce,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,O.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),Ie(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(H){t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture),Ve(s.TEXTURE_CUBE_MAP,x);for(let ne=0;ne<6;ne++)if(x.mipmaps&&x.mipmaps.length>0)for(let _e=0;_e<x.mipmaps.length;_e++)fe(O.__webglFramebuffer[ne][_e],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e);else fe(O.__webglFramebuffer[ne],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(x)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ne=0,_e=$.length;ne<_e;ne++){let xe=$[ne],Q=n.get(xe),ce=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ce=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,Q.__webglTexture),Ve(ce,xe),fe(O.__webglFramebuffer,T,xe,s.COLOR_ATTACHMENT0+ne,ce,0),m(xe)&&p(ce)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ne=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,G.__webglTexture),Ve(ne,x),x.mipmaps&&x.mipmaps.length>0)for(let _e=0;_e<x.mipmaps.length;_e++)fe(O.__webglFramebuffer[_e],T,x,s.COLOR_ATTACHMENT0,ne,_e);else fe(O.__webglFramebuffer,T,x,s.COLOR_ATTACHMENT0,ne,0);m(x)&&p(ne),t.unbindTexture()}T.depthBuffer&&We(T)}function at(T){let x=T.textures;for(let O=0,G=x.length;O<G;O++){let $=x[O];if(m($)){let H=A(T),ve=n.get($).__webglTexture;t.bindTexture(H,ve),p(H),t.unbindTexture()}}}let De=[],Ee=[];function me(T){if(T.samples>0){if(ge(T)===!1){let x=T.textures,O=T.width,G=T.height,$=s.COLOR_BUFFER_BIT,H=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(T),ne=x.length>1;if(ne)for(let xe=0;xe<x.length;xe++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let _e=T.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let xe=0;xe<x.length;xe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let Q=n.get(x[xe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Q,0)}s.blitFramebuffer(0,0,O,G,0,0,O,G,$,s.NEAREST),l===!0&&(De.length=0,Ee.length=0,De.push(s.COLOR_ATTACHMENT0+xe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(De.push(H),Ee.push(H),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ee)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let xe=0;xe<x.length;xe++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let Q=n.get(x[xe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,Q,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let x=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function ct(T){return Math.min(i.maxSamples,T.samples)}function ge(T){let x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Oe(T){let x=o.render.frame;u.get(T)!==x&&(u.set(T,x),T.update())}function vt(T,x){let O=T.colorSpace,G=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==At&&O!==_n&&(Ge.getTransfer(O)===Ke?(G!==Zt||$!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function ft(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=k,this.rebindTextures=Et,this.setupRenderTarget=C,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ge}function f_(s,e){function t(n,i=_n){let r,o=Ge.getTransfer(i);if(n===gn)return s.UNSIGNED_BYTE;if(n===Fo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Bo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Cc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ic)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ec)return s.BYTE;if(n===Rc)return s.SHORT;if(n===ys)return s.UNSIGNED_SHORT;if(n===Oo)return s.INT;if(n===si)return s.UNSIGNED_INT;if(n===Qt)return s.FLOAT;if(n===vs)return s.HALF_FLOAT;if(n===Pc)return s.ALPHA;if(n===Lc)return s.RGB;if(n===Zt)return s.RGBA;if(n===is)return s.DEPTH_COMPONENT;if(n===Ms)return s.DEPTH_STENCIL;if(n===zo)return s.RED;if(n===Vo)return s.RED_INTEGER;if(n===Dc)return s.RG;if(n===ko)return s.RG_INTEGER;if(n===Ho)return s.RGBA_INTEGER;if(n===dr||n===pr||n===mr||n===gr)if(o===Ke)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Wo||n===Xo||n===qo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yo||n===Zo||n===$o)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yo||n===Zo)return o===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ko||n===Jo||n===jo||n===Qo||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===ca||n===la)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ea)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ta)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===na)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ia)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sa)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ra)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oa)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===aa)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ca)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===la)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ua||n===ha||n===fa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ua)return o===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===da||n===pa||n===ma||n===ga)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`,nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wt({vertexShader:d_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},il=class extends kn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new nl,p={},A=t.getContextAttributes(),S=null,y=null,E=[],w=[],R=new Fe,D=null,M=new mt;M.viewport=new Xe;let b=new mt;b.viewport=new Xe;let I=[M,b],F=new Ao,z=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=E[q];return K===void 0&&(K=new cs,E[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=E[q];return K===void 0&&(K=new cs,E[q]=K),K.getGripSpace()},this.getHand=function(q){let K=E[q];return K===void 0&&(K=new cs,E[q]=K),K.getHandSpace()};function Z(q){let K=w.indexOf(q.inputSource);if(K===-1)return;let fe=E[K];fe!==void 0&&(fe.update(q.inputSource,q.frame,c||o),fe.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",te);for(let q=0;q<E.length;q++){let K=w[q];K!==null&&(w[q]=null,E[q].disconnect(K))}z=null,X=null,m.reset();for(let q in p)delete p[q];e.setRenderTarget(S),d=null,f=null,h=null,i=null,y=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",W),i.addEventListener("inputsourceschange",te),A.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Ie=null,be=null;A.depth&&(be=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=A.stencil?Ms:is,Ie=A.stencil?bs:si);let We={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(We),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Mn(f.textureWidth,f.textureHeight,{format:Zt,type:gn,depthTexture:new tr(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let fe={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,fe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Mn(d.framebufferWidth,d.framebufferHeight,{format:Zt,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ye.setContext(i),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(q){for(let K=0;K<q.removed.length;K++){let fe=q.removed[K],Ie=w.indexOf(fe);Ie>=0&&(w[Ie]=null,E[Ie].disconnect(fe))}for(let K=0;K<q.added.length;K++){let fe=q.added[K],Ie=w.indexOf(fe);if(Ie===-1){for(let We=0;We<E.length;We++)if(We>=w.length){w.push(fe),Ie=We;break}else if(w[We]===null){w[We]=fe,Ie=We;break}if(Ie===-1)break}let be=E[Ie];be&&be.connect(fe)}}let k=new P,re=new P;function le(q,K,fe){k.setFromMatrixPosition(K.matrixWorld),re.setFromMatrixPosition(fe.matrixWorld);let Ie=k.distanceTo(re),be=K.projectionMatrix.elements,We=fe.projectionMatrix.elements,Et=be[14]/(be[10]-1),C=be[14]/(be[10]+1),at=(be[9]+1)/be[5],De=(be[9]-1)/be[5],Ee=(be[8]-1)/be[0],me=(We[8]+1)/We[0],ct=Et*Ee,ge=Et*me,Oe=Ie/(-Ee+me),vt=Oe*-Ee;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(vt),q.translateZ(Oe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),be[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let ft=Et+Oe,T=C+Oe,x=ct-vt,O=ge+(Ie-vt),G=at*C/T*ft,$=De*C/T*ft;q.projectionMatrix.makePerspective(x,O,G,$,ft,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Me(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let K=q.near,fe=q.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),F.near=b.near=M.near=K,F.far=b.far=M.far=fe,(z!==F.near||X!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,X=F.far),F.layers.mask=q.layers.mask|6,M.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;let Ie=q.parent,be=F.cameras;Me(F,Ie);for(let We=0;We<be.length;We++)Me(be[We],Ie);be.length===2?le(F,M,b):F.projectionMatrix.copy(M.projectionMatrix),Ve(q,F,Ie)};function Ve(q,K,fe){fe===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(fe.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=yi*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(q){return p[q]};let et=null;function ot(q,K){if(u=K.getViewerPose(c||o),g=K,u!==null){let fe=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ie=!1;fe.length!==F.cameras.length&&(F.cameras.length=0,Ie=!0);for(let C=0;C<fe.length;C++){let at=fe[C],De=null;if(d!==null)De=d.getViewport(at);else{let me=h.getViewSubImage(f,at);De=me.viewport,C===0&&(e.setRenderTargetTextures(y,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(y))}let Ee=I[C];Ee===void 0&&(Ee=new mt,Ee.layers.enable(C),Ee.viewport=new Xe,I[C]=Ee),Ee.matrix.fromArray(at.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(at.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(De.x,De.y,De.width,De.height),C===0&&(F.matrix.copy(Ee.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ie===!0&&F.cameras.push(Ee)}let be=i.enabledFeatures;if(be&&be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let C=h.getDepthInformation(fe[0]);C&&C.isValid&&C.texture&&m.init(C,i.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let C=0;C<fe.length;C++){let at=fe[C].camera;if(at){let De=p[at];De||(De=new nr,p[at]=De);let Ee=h.getCameraImage(at);De.sourceTexture=Ee}}}}for(let fe=0;fe<E.length;fe++){let Ie=w[fe],be=E[fe];Ie!==null&&be!==void 0&&be.update(Ie,K,c||o)}et&&et(q,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let Ye=new jh;Ye.setAnimationLoop(ot),this.setAnimationLoop=function(q){et=q},this.dispose=function(){}}},Li=new dn,m_=new Pe;function g_(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Vc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,A,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,A,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ut&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ut&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let A=e.get(p),S=A.envMap,y=A.envMapRotation;S&&(m.envMap.value=S,Li.copy(y),Li.x*=-1,Li.y*=-1,Li.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),m.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(Li)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,A,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ut&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let A=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function __(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,S){let y=S.program;n.uniformBlockBinding(A,y)}function c(A,S){let y=i[A.id];y===void 0&&(g(A),y=u(A),i[A.id]=y,A.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(A,E);let w=e.render.frame;r[A.id]!==w&&(f(A),r[A.id]=w)}function u(A){let S=h();A.__bindingPointIndex=S;let y=s.createBuffer(),E=A.__size,w=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,y),y}function h(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let S=i[A.id],y=A.uniforms,E=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let w=0,R=y.length;w<R;w++){let D=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,b=D.length;M<b;M++){let I=D[M];if(d(I,w,M,E)===!0){let F=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],X=0;for(let Z=0;Z<z.length;Z++){let W=z[Z],te=_(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,F+X,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,X),X+=te.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(A,S,y,E){let w=A.value,R=S+"_"+y;if(E[R]===void 0)return typeof w=="number"||typeof w=="boolean"?E[R]=w:E[R]=w.clone(),!0;{let D=E[R];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return E[R]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(A){let S=A.uniforms,y=0,E=16;for(let R=0,D=S.length;R<D;R++){let M=Array.isArray(S[R])?S[R]:[S[R]];for(let b=0,I=M.length;b<I;b++){let F=M[b],z=Array.isArray(F.value)?F.value:[F.value];for(let X=0,Z=z.length;X<Z;X++){let W=z[X],te=_(W),k=y%E,re=k%te.boundary,le=k+re;y+=re,le!==0&&E-le<te.storage&&(y+=E-le),F.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=te.storage}}}let w=y%E;return w>0&&(y+=E-w),A.__size=y,A.__cache={},this}function _(A){let S={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(S.boundary=4,S.storage=4):A.isVector2?(S.boundary=8,S.storage=8):A.isVector3||A.isColor?(S.boundary=16,S.storage=12):A.isVector4?(S.boundary=16,S.storage=16):A.isMatrix3?(S.boundary=48,S.storage=48):A.isMatrix4?(S.boundary=64,S.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),S}function m(A){let S=A.target;S.removeEventListener("dispose",m);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(let A in i)s.deleteBuffer(i[A]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var ba=class{constructor(e={}){let{canvas:t=Sh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,A=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=dt;let w=0,R=0,D=null,M=-1,b=null,I=new Xe,F=new Xe,z=null,X=new Ce(0),Z=0,W=t.width,te=t.height,k=1,re=null,le=null,Me=new Xe(0,0,W,te),Ve=new Xe(0,0,W,te),et=!1,ot=new fs,Ye=!1,q=!1,K=new Pe,fe=new P,Ie=new Xe,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function Et(){return D===null?k:1}let C=n;function at(v,U){return t.getContext(v,U)}try{let v={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",J,!1),C===null){let U="webgl2";if(C=at(U,v),C===null)throw at(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let De,Ee,me,ct,ge,Oe,vt,ft,T,x,O,G,$,H,ve,ne,_e,xe,Q,ce,we,ye,oe,Ne;function L(){De=new Ng(C),De.init(),ye=new f_(C,De),Ee=new Rg(C,De,e,ye),me=new u_(C,De),Ee.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),ct=new Bg(C),ge=new J0,Oe=new h_(C,De,me,ge,Ee,ye,ct),vt=new Ig(y),ft=new Ug(y),T=new Wd(C),oe=new wg(C,T),x=new Og(C,T,ct,oe),O=new Vg(C,x,T,ct),Q=new zg(C,Ee,Oe),ne=new Cg(ge),G=new K0(y,vt,ft,De,Ee,oe,ne),$=new g_(y,ge),H=new Q0,ve=new r_(De),xe=new Ag(y,vt,ft,me,O,d,l),_e=new c_(y,O,Ee),Ne=new __(C,ct,Ee,me),ce=new Eg(C,De,ct),we=new Fg(C,De,ct),ct.programs=G.programs,y.capabilities=Ee,y.extensions=De,y.properties=ge,y.renderLists=H,y.shadowMap=_e,y.state=me,y.info=ct}L();let ee=new il(y,C);this.xr=ee,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let v=De.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=De.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(v){v!==void 0&&(k=v,this.setSize(W,te,!1))},this.getSize=function(v){return v.set(W,te)},this.setSize=function(v,U,B=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=v,te=U,t.width=Math.floor(v*k),t.height=Math.floor(U*k),B===!0&&(t.style.width=v+"px",t.style.height=U+"px"),this.setViewport(0,0,v,U)},this.getDrawingBufferSize=function(v){return v.set(W*k,te*k).floor()},this.setDrawingBufferSize=function(v,U,B){W=v,te=U,k=B,t.width=Math.floor(v*B),t.height=Math.floor(U*B),this.setViewport(0,0,v,U)},this.getCurrentViewport=function(v){return v.copy(I)},this.getViewport=function(v){return v.copy(Me)},this.setViewport=function(v,U,B,V){v.isVector4?Me.set(v.x,v.y,v.z,v.w):Me.set(v,U,B,V),me.viewport(I.copy(Me).multiplyScalar(k).round())},this.getScissor=function(v){return v.copy(Ve)},this.setScissor=function(v,U,B,V){v.isVector4?Ve.set(v.x,v.y,v.z,v.w):Ve.set(v,U,B,V),me.scissor(F.copy(Ve).multiplyScalar(k).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(v){me.setScissorTest(et=v)},this.setOpaqueSort=function(v){re=v},this.setTransparentSort=function(v){le=v},this.getClearColor=function(v){return v.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(v=!0,U=!0,B=!0){let V=0;if(v){let N=!1;if(D!==null){let j=D.texture.format;N=j===Ho||j===ko||j===Vo}if(N){let j=D.texture.type,ae=j===gn||j===si||j===ys||j===bs||j===Fo||j===Bo,de=xe.getClearColor(),ue=xe.getClearAlpha(),Ae=de.r,Re=de.g,Se=de.b;ae?(g[0]=Ae,g[1]=Re,g[2]=Se,g[3]=ue,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Ae,_[1]=Re,_[2]=Se,_[3]=ue,C.clearBufferiv(C.COLOR,0,_))}else V|=C.COLOR_BUFFER_BIT}U&&(V|=C.DEPTH_BUFFER_BIT),B&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",J,!1),xe.dispose(),H.dispose(),ve.dispose(),ge.dispose(),vt.dispose(),ft.dispose(),O.dispose(),oe.dispose(),Ne.dispose(),G.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",xn),ee.removeEventListener("sessionend",ql),ci.stop()};function ie(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let v=ct.autoReset,U=_e.enabled,B=_e.autoUpdate,V=_e.needsUpdate,N=_e.type;L(),ct.autoReset=v,_e.enabled=U,_e.autoUpdate=B,_e.needsUpdate=V,_e.type=N}function J(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Y(v){let U=v.target;U.removeEventListener("dispose",Y),pe(U)}function pe(v){Le(v),ge.remove(v)}function Le(v){let U=ge.get(v).programs;U!==void 0&&(U.forEach(function(B){G.releaseProgram(B)}),v.isShaderMaterial&&G.releaseShaderCache(v))}this.renderBufferDirect=function(v,U,B,V,N,j){U===null&&(U=be);let ae=N.isMesh&&N.matrixWorld.determinant()<0,de=Uf(v,U,B,V,N);me.setMaterial(V,ae);let ue=B.index,Ae=1;if(V.wireframe===!0){if(ue=x.getWireframeAttribute(B),ue===void 0)return;Ae=2}let Re=B.drawRange,Se=B.attributes.position,He=Re.start*Ae,Je=(Re.start+Re.count)*Ae;j!==null&&(He=Math.max(He,j.start*Ae),Je=Math.min(Je,(j.start+j.count)*Ae)),ue!==null?(He=Math.max(He,0),Je=Math.min(Je,ue.count)):Se!=null&&(He=Math.max(He,0),Je=Math.min(Je,Se.count));let ht=Je-He;if(ht<0||ht===1/0)return;oe.setup(N,V,de,B,ue);let st,je=ce;if(ue!==null&&(st=T.get(ue),je=we,je.setIndex(st)),N.isMesh)V.wireframe===!0?(me.setLineWidth(V.wireframeLinewidth*Et()),je.setMode(C.LINES)):je.setMode(C.TRIANGLES);else if(N.isLine){let Te=V.linewidth;Te===void 0&&(Te=1),me.setLineWidth(Te*Et()),N.isLineSegments?je.setMode(C.LINES):N.isLineLoop?je.setMode(C.LINE_LOOP):je.setMode(C.LINE_STRIP)}else N.isPoints?je.setMode(C.POINTS):N.isSprite&&je.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),je.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))je.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Te=N._multiDrawStarts,lt=N._multiDrawCounts,qe=N._multiDrawCount,Ht=ue?T.get(ue).bytesPerElement:1,Vi=ge.get(V).currentProgram.getUniforms();for(let Gt=0;Gt<qe;Gt++)Vi.setValue(C,"_gl_DrawID",Gt),je.render(Te[Gt]/Ht,lt[Gt])}else if(N.isInstancedMesh)je.renderInstances(He,ht,N.count);else if(B.isInstancedBufferGeometry){let Te=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,lt=Math.min(B.instanceCount,Te);je.renderInstances(He,ht,lt)}else je.render(He,ht)};function tt(v,U,B){v.transparent===!0&&v.side===kt&&v.forceSinglePass===!1?(v.side=Ut,v.needsUpdate=!0,Dr(v,U,B),v.side=fn,v.needsUpdate=!0,Dr(v,U,B),v.side=kt):Dr(v,U,B)}this.compile=function(v,U,B=null){B===null&&(B=v),p=ve.get(B),p.init(U),S.push(p),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),v!==B&&v.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let V=new Set;return v.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let j=N.material;if(j)if(Array.isArray(j))for(let ae=0;ae<j.length;ae++){let de=j[ae];tt(de,B,N),V.add(de)}else tt(j,B,N),V.add(j)}),p=S.pop(),V},this.compileAsync=function(v,U,B=null){let V=this.compile(v,U,B);return new Promise(N=>{function j(){if(V.forEach(function(ae){ge.get(ae).currentProgram.isReady()&&V.delete(ae)}),V.size===0){N(v);return}setTimeout(j,10)}De.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let Ze=null;function Dn(v){Ze&&Ze(v)}function xn(){ci.stop()}function ql(){ci.start()}let ci=new jh;ci.setAnimationLoop(Dn),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(v){Ze=v,ee.setAnimationLoop(v),v===null?ci.stop():ci.start()},ee.addEventListener("sessionstart",xn),ee.addEventListener("sessionend",ql),this.render=function(v,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(U),U=ee.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,U,D),p=ve.get(v,S.length),p.init(U),S.push(p),K.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ot.setFromProjectionMatrix(K,ln,U.reversedDepth),q=this.localClippingEnabled,Ye=ne.init(this.clippingPlanes,q),m=H.get(v,A.length),m.init(),A.push(m),ee.enabled===!0&&ee.isPresenting===!0){let j=y.xr.getDepthSensingMesh();j!==null&&Ua(j,U,-1/0,y.sortObjects)}Ua(v,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(re,le),We=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,We&&xe.addToRenderList(m,v),this.info.render.frame++,Ye===!0&&ne.beginShadows();let B=p.state.shadowsArray;_e.render(B,v,U),Ye===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let j=U.cameras;if(N.length>0)for(let ae=0,de=j.length;ae<de;ae++){let ue=j[ae];Zl(V,N,v,ue)}We&&xe.render(v);for(let ae=0,de=j.length;ae<de;ae++){let ue=j[ae];Yl(m,v,ue,ue.viewport)}}else N.length>0&&Zl(V,N,v,U),We&&xe.render(v),Yl(m,v,U);D!==null&&R===0&&(Oe.updateMultisampleRenderTarget(D),Oe.updateRenderTargetMipmap(D)),v.isScene===!0&&v.onAfterRender(y,v,U),oe.resetDefaultState(),M=-1,b=null,S.pop(),S.length>0?(p=S[S.length-1],Ye===!0&&ne.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function Ua(v,U,B,V){if(v.visible===!1)return;if(v.layers.test(U.layers)){if(v.isGroup)B=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(U);else if(v.isLight)p.pushLight(v),v.castShadow&&p.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||ot.intersectsSprite(v)){V&&Ie.setFromMatrixPosition(v.matrixWorld).applyMatrix4(K);let ae=O.update(v),de=v.material;de.visible&&m.push(v,ae,de,B,Ie.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||ot.intersectsObject(v))){let ae=O.update(v),de=v.material;if(V&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ie.copy(v.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Ie.copy(ae.boundingSphere.center)),Ie.applyMatrix4(v.matrixWorld).applyMatrix4(K)),Array.isArray(de)){let ue=ae.groups;for(let Ae=0,Re=ue.length;Ae<Re;Ae++){let Se=ue[Ae],He=de[Se.materialIndex];He&&He.visible&&m.push(v,ae,He,B,Ie.z,Se)}}else de.visible&&m.push(v,ae,de,B,Ie.z,null)}}let j=v.children;for(let ae=0,de=j.length;ae<de;ae++)Ua(j[ae],U,B,V)}function Yl(v,U,B,V){let N=v.opaque,j=v.transmissive,ae=v.transparent;p.setupLightsView(B),Ye===!0&&ne.setGlobalState(y.clippingPlanes,B),V&&me.viewport(I.copy(V)),N.length>0&&Lr(N,U,B),j.length>0&&Lr(j,U,B),ae.length>0&&Lr(ae,U,B),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Zl(v,U,B,V){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Mn(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?vs:gn,minFilter:mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));let j=p.state.transmissionRenderTarget[V.id],ae=V.viewport||I;j.setSize(ae.z*y.transmissionResolutionScale,ae.w*y.transmissionResolutionScale);let de=y.getRenderTarget(),ue=y.getActiveCubeFace(),Ae=y.getActiveMipmapLevel();y.setRenderTarget(j),y.getClearColor(X),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),We&&xe.render(B);let Re=y.toneMapping;y.toneMapping=Zn;let Se=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),Ye===!0&&ne.setGlobalState(y.clippingPlanes,V),Lr(v,B,V),Oe.updateMultisampleRenderTarget(j),Oe.updateRenderTargetMipmap(j),De.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Je=0,ht=U.length;Je<ht;Je++){let st=U[Je],je=st.object,Te=st.geometry,lt=st.material,qe=st.group;if(lt.side===kt&&je.layers.test(V.layers)){let Ht=lt.side;lt.side=Ut,lt.needsUpdate=!0,$l(je,B,V,Te,lt,qe),lt.side=Ht,lt.needsUpdate=!0,He=!0}}He===!0&&(Oe.updateMultisampleRenderTarget(j),Oe.updateRenderTargetMipmap(j))}y.setRenderTarget(de,ue,Ae),y.setClearColor(X,Z),Se!==void 0&&(V.viewport=Se),y.toneMapping=Re}function Lr(v,U,B){let V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,j=v.length;N<j;N++){let ae=v[N],de=ae.object,ue=ae.geometry,Ae=ae.group,Re=ae.material;Re.allowOverride===!0&&V!==null&&(Re=V),de.layers.test(B.layers)&&$l(de,U,B,ue,Re,Ae)}}function $l(v,U,B,V,N,j){v.onBeforeRender(y,U,B,V,N,j),v.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),N.onBeforeRender(y,U,B,V,v,j),N.transparent===!0&&N.side===kt&&N.forceSinglePass===!1?(N.side=Ut,N.needsUpdate=!0,y.renderBufferDirect(B,U,V,N,v,j),N.side=fn,N.needsUpdate=!0,y.renderBufferDirect(B,U,V,N,v,j),N.side=kt):y.renderBufferDirect(B,U,V,N,v,j),v.onAfterRender(y,U,B,V,N,j)}function Dr(v,U,B){U.isScene!==!0&&(U=be);let V=ge.get(v),N=p.state.lights,j=p.state.shadowsArray,ae=N.state.version,de=G.getParameters(v,N.state,j,U,B),ue=G.getProgramCacheKey(de),Ae=V.programs;V.environment=v.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(v.isMeshStandardMaterial?ft:vt).get(v.envMap||V.environment),V.envMapRotation=V.environment!==null&&v.envMap===null?U.environmentRotation:v.envMapRotation,Ae===void 0&&(v.addEventListener("dispose",Y),Ae=new Map,V.programs=Ae);let Re=Ae.get(ue);if(Re!==void 0){if(V.currentProgram===Re&&V.lightsStateVersion===ae)return Jl(v,de),Re}else de.uniforms=G.getUniforms(v),v.onBeforeCompile(de,y),Re=G.acquireProgram(de,ue),Ae.set(ue,Re),V.uniforms=de.uniforms;let Se=V.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Se.clippingPlanes=ne.uniform),Jl(v,de),V.needsLights=Of(v),V.lightsStateVersion=ae,V.needsLights&&(Se.ambientLightColor.value=N.state.ambient,Se.lightProbe.value=N.state.probe,Se.directionalLights.value=N.state.directional,Se.directionalLightShadows.value=N.state.directionalShadow,Se.spotLights.value=N.state.spot,Se.spotLightShadows.value=N.state.spotShadow,Se.rectAreaLights.value=N.state.rectArea,Se.ltc_1.value=N.state.rectAreaLTC1,Se.ltc_2.value=N.state.rectAreaLTC2,Se.pointLights.value=N.state.point,Se.pointLightShadows.value=N.state.pointShadow,Se.hemisphereLights.value=N.state.hemi,Se.directionalShadowMap.value=N.state.directionalShadowMap,Se.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Se.spotShadowMap.value=N.state.spotShadowMap,Se.spotLightMatrix.value=N.state.spotLightMatrix,Se.spotLightMap.value=N.state.spotLightMap,Se.pointShadowMap.value=N.state.pointShadowMap,Se.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Re,V.uniformsList=null,Re}function Kl(v){if(v.uniformsList===null){let U=v.currentProgram.getUniforms();v.uniformsList=ws.seqWithValue(U.seq,v.uniforms)}return v.uniformsList}function Jl(v,U){let B=ge.get(v);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function Uf(v,U,B,V,N){U.isScene!==!0&&(U=be),Oe.resetTextureUnits();let j=U.fog,ae=V.isMeshStandardMaterial?U.environment:null,de=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:At,ue=(V.isMeshStandardMaterial?ft:vt).get(V.envMap||ae),Ae=V.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Re=!!B.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Se=!!B.morphAttributes.position,He=!!B.morphAttributes.normal,Je=!!B.morphAttributes.color,ht=Zn;V.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ht=y.toneMapping);let st=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,je=st!==void 0?st.length:0,Te=ge.get(V),lt=p.state.lights;if(Ye===!0&&(q===!0||v!==b)){let Pt=v===b&&V.id===M;ne.setState(V,v,Pt)}let qe=!1;V.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==lt.state.version||Te.outputColorSpace!==de||N.isBatchedMesh&&Te.batching===!1||!N.isBatchedMesh&&Te.batching===!0||N.isBatchedMesh&&Te.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Te.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Te.instancing===!1||!N.isInstancedMesh&&Te.instancing===!0||N.isSkinnedMesh&&Te.skinning===!1||!N.isSkinnedMesh&&Te.skinning===!0||N.isInstancedMesh&&Te.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Te.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Te.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Te.instancingMorph===!1&&N.morphTexture!==null||Te.envMap!==ue||V.fog===!0&&Te.fog!==j||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ne.numPlanes||Te.numIntersection!==ne.numIntersection)||Te.vertexAlphas!==Ae||Te.vertexTangents!==Re||Te.morphTargets!==Se||Te.morphNormals!==He||Te.morphColors!==Je||Te.toneMapping!==ht||Te.morphTargetsCount!==je)&&(qe=!0):(qe=!0,Te.__version=V.version);let Ht=Te.currentProgram;qe===!0&&(Ht=Dr(V,U,N));let Vi=!1,Gt=!1,Is=!1,ut=Ht.getUniforms(),$t=Te.uniforms;if(me.useProgram(Ht.program)&&(Vi=!0,Gt=!0,Is=!0),V.id!==M&&(M=V.id,Gt=!0),Vi||b!==v){me.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ut.setValue(C,"projectionMatrix",v.projectionMatrix),ut.setValue(C,"viewMatrix",v.matrixWorldInverse);let Ot=ut.map.cameraPosition;Ot!==void 0&&Ot.setValue(C,fe.setFromMatrixPosition(v.matrixWorld)),Ee.logarithmicDepthBuffer&&ut.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ut.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),b!==v&&(b=v,Gt=!0,Is=!0)}if(N.isSkinnedMesh){ut.setOptional(C,N,"bindMatrix"),ut.setOptional(C,N,"bindMatrixInverse");let Pt=N.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ut.setValue(C,"boneTexture",Pt.boneTexture,Oe))}N.isBatchedMesh&&(ut.setOptional(C,N,"batchingTexture"),ut.setValue(C,"batchingTexture",N._matricesTexture,Oe),ut.setOptional(C,N,"batchingIdTexture"),ut.setValue(C,"batchingIdTexture",N._indirectTexture,Oe),ut.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&ut.setValue(C,"batchingColorTexture",N._colorsTexture,Oe));let Kt=B.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&Q.update(N,B,Ht),(Gt||Te.receiveShadow!==N.receiveShadow)&&(Te.receiveShadow=N.receiveShadow,ut.setValue(C,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&($t.envMap.value=ue,$t.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&($t.envMapIntensity.value=U.environmentIntensity),Gt&&(ut.setValue(C,"toneMappingExposure",y.toneMappingExposure),Te.needsLights&&Nf($t,Is),j&&V.fog===!0&&$.refreshFogUniforms($t,j),$.refreshMaterialUniforms($t,V,k,te,p.state.transmissionRenderTarget[v.id]),ws.upload(C,Kl(Te),$t,Oe)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ws.upload(C,Kl(Te),$t,Oe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ut.setValue(C,"center",N.center),ut.setValue(C,"modelViewMatrix",N.modelViewMatrix),ut.setValue(C,"normalMatrix",N.normalMatrix),ut.setValue(C,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Pt=V.uniformsGroups;for(let Ot=0,Na=Pt.length;Ot<Na;Ot++){let li=Pt[Ot];Ne.update(li,Ht),Ne.bind(li,Ht)}}return Ht}function Nf(v,U){v.ambientLightColor.needsUpdate=U,v.lightProbe.needsUpdate=U,v.directionalLights.needsUpdate=U,v.directionalLightShadows.needsUpdate=U,v.pointLights.needsUpdate=U,v.pointLightShadows.needsUpdate=U,v.spotLights.needsUpdate=U,v.spotLightShadows.needsUpdate=U,v.rectAreaLights.needsUpdate=U,v.hemisphereLights.needsUpdate=U}function Of(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(v,U,B){let V=ge.get(v);V.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ge.get(v.texture).__webglTexture=U,ge.get(v.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:B,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,U){let B=ge.get(v);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};let Ff=C.createFramebuffer();this.setRenderTarget=function(v,U=0,B=0){D=v,w=U,R=B;let V=!0,N=null,j=!1,ae=!1;if(v){let ue=ge.get(v);if(ue.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(ue.__webglFramebuffer===void 0)Oe.setupRenderTarget(v);else if(ue.__hasExternalTextures)Oe.rebindTextures(v,ge.get(v.texture).__webglTexture,ge.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Se=v.depthTexture;if(ue.__boundDepthTexture!==Se){if(Se!==null&&ge.has(Se)&&(v.width!==Se.image.width||v.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(v)}}let Ae=v.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ae=!0);let Re=ge.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Re[U])?N=Re[U][B]:N=Re[U],j=!0):v.samples>0&&Oe.useMultisampledRTT(v)===!1?N=ge.get(v).__webglMultisampledFramebuffer:Array.isArray(Re)?N=Re[B]:N=Re,I.copy(v.viewport),F.copy(v.scissor),z=v.scissorTest}else I.copy(Me).multiplyScalar(k).floor(),F.copy(Ve).multiplyScalar(k).floor(),z=et;if(B!==0&&(N=Ff),me.bindFramebuffer(C.FRAMEBUFFER,N)&&V&&me.drawBuffers(v,N),me.viewport(I),me.scissor(F),me.setScissorTest(z),j){let ue=ge.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,ue.__webglTexture,B)}else if(ae){let ue=U;for(let Ae=0;Ae<v.textures.length;Ae++){let Re=ge.get(v.textures[Ae]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ae,Re.__webglTexture,B,ue)}}else if(v!==null&&B!==0){let ue=ge.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ue.__webglTexture,B)}M=-1},this.readRenderTargetPixels=function(v,U,B,V,N,j,ae,de=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=ge.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ae!==void 0&&(ue=ue[ae]),ue){me.bindFramebuffer(C.FRAMEBUFFER,ue);try{let Ae=v.textures[de],Re=Ae.format,Se=Ae.type;if(!Ee.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=v.width-V&&B>=0&&B<=v.height-N&&(v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+de),C.readPixels(U,B,V,N,ye.convert(Re),ye.convert(Se),j))}finally{let Ae=D!==null?ge.get(D).__webglFramebuffer:null;me.bindFramebuffer(C.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(v,U,B,V,N,j,ae,de=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=ge.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ae!==void 0&&(ue=ue[ae]),ue)if(U>=0&&U<=v.width-V&&B>=0&&B<=v.height-N){me.bindFramebuffer(C.FRAMEBUFFER,ue);let Ae=v.textures[de],Re=Ae.format,Se=Ae.type;if(!Ee.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,He),C.bufferData(C.PIXEL_PACK_BUFFER,j.byteLength,C.STREAM_READ),v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+de),C.readPixels(U,B,V,N,ye.convert(Re),ye.convert(Se),0);let Je=D!==null?ge.get(D).__webglFramebuffer:null;me.bindFramebuffer(C.FRAMEBUFFER,Je);let ht=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Th(C,ht,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,He),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,j),C.deleteBuffer(He),C.deleteSync(ht),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,U=null,B=0){let V=Math.pow(2,-B),N=Math.floor(v.image.width*V),j=Math.floor(v.image.height*V),ae=U!==null?U.x:0,de=U!==null?U.y:0;Oe.setTexture2D(v,0),C.copyTexSubImage2D(C.TEXTURE_2D,B,0,0,ae,de,N,j),me.unbindTexture()};let Bf=C.createFramebuffer(),zf=C.createFramebuffer();this.copyTextureToTexture=function(v,U,B=null,V=null,N=0,j=null){j===null&&(N!==0?(rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=N,N=0):j=0);let ae,de,ue,Ae,Re,Se,He,Je,ht,st=v.isCompressedTexture?v.mipmaps[j]:v.image;if(B!==null)ae=B.max.x-B.min.x,de=B.max.y-B.min.y,ue=B.isBox3?B.max.z-B.min.z:1,Ae=B.min.x,Re=B.min.y,Se=B.isBox3?B.min.z:0;else{let Kt=Math.pow(2,-N);ae=Math.floor(st.width*Kt),de=Math.floor(st.height*Kt),v.isDataArrayTexture?ue=st.depth:v.isData3DTexture?ue=Math.floor(st.depth*Kt):ue=1,Ae=0,Re=0,Se=0}V!==null?(He=V.x,Je=V.y,ht=V.z):(He=0,Je=0,ht=0);let je=ye.convert(U.format),Te=ye.convert(U.type),lt;U.isData3DTexture?(Oe.setTexture3D(U,0),lt=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Oe.setTexture2DArray(U,0),lt=C.TEXTURE_2D_ARRAY):(Oe.setTexture2D(U,0),lt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let qe=C.getParameter(C.UNPACK_ROW_LENGTH),Ht=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Vi=C.getParameter(C.UNPACK_SKIP_PIXELS),Gt=C.getParameter(C.UNPACK_SKIP_ROWS),Is=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,st.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,st.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ae),C.pixelStorei(C.UNPACK_SKIP_ROWS,Re),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Se);let ut=v.isDataArrayTexture||v.isData3DTexture,$t=U.isDataArrayTexture||U.isData3DTexture;if(v.isDepthTexture){let Kt=ge.get(v),Pt=ge.get(U),Ot=ge.get(Kt.__renderTarget),Na=ge.get(Pt.__renderTarget);me.bindFramebuffer(C.READ_FRAMEBUFFER,Ot.__webglFramebuffer),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,Na.__webglFramebuffer);for(let li=0;li<ue;li++)ut&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ge.get(v).__webglTexture,N,Se+li),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ge.get(U).__webglTexture,j,ht+li)),C.blitFramebuffer(Ae,Re,ae,de,He,Je,ae,de,C.DEPTH_BUFFER_BIT,C.NEAREST);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||v.isRenderTargetTexture||ge.has(v)){let Kt=ge.get(v),Pt=ge.get(U);me.bindFramebuffer(C.READ_FRAMEBUFFER,Bf),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,zf);for(let Ot=0;Ot<ue;Ot++)ut?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Kt.__webglTexture,N,Se+Ot):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Kt.__webglTexture,N),$t?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pt.__webglTexture,j,ht+Ot):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Pt.__webglTexture,j),N!==0?C.blitFramebuffer(Ae,Re,ae,de,He,Je,ae,de,C.COLOR_BUFFER_BIT,C.NEAREST):$t?C.copyTexSubImage3D(lt,j,He,Je,ht+Ot,Ae,Re,ae,de):C.copyTexSubImage2D(lt,j,He,Je,Ae,Re,ae,de);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else $t?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(lt,j,He,Je,ht,ae,de,ue,je,Te,st.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(lt,j,He,Je,ht,ae,de,ue,je,st.data):C.texSubImage3D(lt,j,He,Je,ht,ae,de,ue,je,Te,st):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,j,He,Je,ae,de,je,Te,st.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,j,He,Je,st.width,st.height,je,st.data):C.texSubImage2D(C.TEXTURE_2D,j,He,Je,ae,de,je,Te,st);C.pixelStorei(C.UNPACK_ROW_LENGTH,qe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ht),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Vi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Gt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Is),j===0&&U.generateMipmaps&&C.generateMipmap(lt),me.unbindTexture()},this.initRenderTarget=function(v){ge.get(v).__webglFramebuffer===void 0&&Oe.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Oe.setTextureCube(v,0):v.isData3DTexture?Oe.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Oe.setTexture2DArray(v,0):Oe.setTexture2D(v,0),me.unbindTexture()},this.resetState=function(){w=0,R=0,D=null,me.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ge._getUnpackColorSpace()}};var vr=[{name:"blue tang",plural:"blue tangs",rate:1.16,tail:.49,body:[[37,43,54,2],[46,42,57,4],[60,31,67,8],[77,24,75,12],[97,22,78,14],[115,23,76,13],[131,28,71,10],[144,38,64,7],[152,49,58,3],[155,54,55,0]],fin:[[126,58],[116,50],[108,48],[105,51],[106,59],[111,64],[118,63]],spread:11},{name:"pufferfish",plural:"pufferfish",rate:1.55,tail:.23,body:[[49,35,50,4],[58,35,51,6],[69,28,58,11],[81,20,65,17],[96,14,70,22],[114,14,71,23],[133,18,67,18],[148,27,58,12],[156,37,48,6],[160,42,43,0]],fin:[[122,44],[114,34],[105,31],[99,35],[98,45],[101,52],[108,55],[117,51]],spread:9},{name:"lionfish",plural:"lionfish",rate:.71,tail:.3,body:[[49,48,61,4],[59,49,62,6],[74,43,67,11],[88,37,72,13],[105,34,74,16],[122,35,73,15],[139,41,73,13],[153,50,72,9],[161,61,68,4],[163,64,65,0]],fin:[[132,64],[101,51],[77,47],[80,51],[80,56],[73,60],[81,64],[76,72],[85,72],[80,82],[94,79],[88,89],[106,80],[102,90],[118,79],[113,89],[126,77],[123,88],[132,78]],spread:28},{name:"angelfish",plural:"angelfish",rate:.85,tail:.36,body:[[49,47,62,3],[54,46,64,5],[65,35,73,8],[82,25,81,11],[101,21,83,13],[123,23,81,12],[141,32,73,9],[151,45,68,6],[159,56,63,3],[161,59,60,0]],fin:[[132,63],[121,55],[112,53],[109,56],[111,65],[117,72],[126,69]],spread:10},{name:"clown triggerfish",plural:"clown triggerfish",rate:1.02,tail:.39,body:[[53,41,58,3],[61,41,58,5],[75,31,67,10],[93,23,74,15],[110,22,77,16],[129,25,73,14],[146,34,65,9],[160,46,55,4],[164,50,51,0]],fin:[[131,51],[118,45],[108,46],[104,52],[111,60],[122,57]],spread:7},{name:"parrotfish",plural:"parrotfish",rate:.92,tail:.5,body:[[48,32,50,4],[59,33,51,6],[77,25,59,10],[94,20,64,13],[108,17,65,15],[126,19,63,14],[144,25,58,10],[156,32,54,7],[164,42,49,3],[166,46,47,0]],fin:[[129,48],[116,40],[107,38],[104,40],[104,46],[107,53],[113,57],[120,56],[125,53]],spread:10},{name:"barracuda",plural:"barracudas",rate:.77,tail:.51,body:[[35,44,53,2],[43,44,53,3],[65,41,56,5],[89,39,59,7],[110,39,59,7],[134,41,57,5],[151,44,55,4],[161,47,54,3],[166,49,53,1.6],[171,50,51,0]],fin:[[129,51],[116,48],[110,49],[113,54],[119,57],[126,55]],spread:5}];function sf(s){let{body:e,fin:t,spread:n}=vr[s],i=[],r=[],o=[],a=[],l=e.at(-1)[0],c=e[0][0],u=2.56/(l-[18,21,17,26,25,15,9][s]),h=[49,42,52,53,50,42,49][s],f=y=>1.08+(y-l)*u;function d(y,E,w,R=0,D=0,M=0){return o.push(y/180,1-(s+(R===2?7:0)+E/94)/14),r.push(f(D),M*u,R),i.push(f(y),(h-E)*u,w*u),i.length/3-1}function g(y,E,w){let R=i.length/3;for(let D=0;D<=y;D++)for(let M=0;M<=E;M++){let b=w(D/y,M/E),I=b-E-1;D&&M&&a.push(I-1,I,b,I-1,b,b-1)}return R}let _=y=>{let E=y*(e.length-1),w=Math.min(e.length-2,Math.floor(E)),R=E-w;return e[w].map((D,M)=>{let b=e[w+1][M],I=(b-(e[w-1]?.[M]??D))/2,F=((e[w+2]?.[M]??b)-D)/2;return D+(b-D)*R*R*(3-2*R)+R*(1-R)*(I*(1-R)-F*R)})},m=32,p=20;g(m,p,(y,E)=>{let[w,R,D,M]=_(y),b=2*Math.PI*E,I=d(w,(D+R)/2-(D-R)*.5*Math.cos(b),M*Math.sin(b));if(s!==6){let F=Math.max(0,(y-.67)/.33);o[I*2]-=F*2.6/180,o[I*2+1]-=F*(D-R)*.09*Math.cos(b)/1316}return I});let A=d(c,(e[0][1]+e[0][2])/2,0);for(let y=0;y<p;y++)a.push(A,y+1,y);for(let y of[-1,1])g(m,4,(E,w)=>{let[R,D,M]=_(E),b=y<0?D:M,I=b+(y<0?.4:-.4)+w*((y<0?.6:93.4)-b);return d(R,I,Math.sin(w*2.6)*(s===2?5*Math.sin(E*8):1.4),s===1?3:0,R,y*.01)});g(8,10,(y,E)=>d(c+.25-(c-.5)*y,.5+93*E,1.4*y*Math.sin(E*4),1,c));for(let y of[-1,1]){let[E,w]=t[0],R=[10,22,14,10,14,12,6][s],D=d(E,w,y*R,2,E,y*R);for(let M=1;M<t.length;M++){let[b,I]=t[M],F=R+n*(E-b)/(E-Math.min(...t.map(X=>X[0]))),z=d(b,I,y*F,2,E,y*R);M>1&&a.push(D,z-1,z)}}let S=new gt;S.setIndex(a);for(let[y,E,w]of[["position",i,3],["uv",o,2],["joint",r,3]])S.setAttribute(y,new Mt(E,w));S.computeVertexNormals(),S.setAttribute("pigment",new Mt(new Float32Array(i.length),3));for(let y of["beat","bend"])S.setAttribute(y,new Yt(new Float32Array(10),1));return S}var{sin:jv,cos:Qv,PI:x_,abs:e1,max:t1,min:n1,floor:i1}=Math,s1=2*x_;function rf(){return[.36,Math.sqrt(1-.36*.36-.31*.31),.31]}var of=`
uniform sampler2D cells;
float ribbons(vec2 uv,float t){
 vec4 w=sin(6.2831853*vec4(2.*uv.x+uv.y,3.*uv.y-uv.x,5.*uv.x-3.*uv.y,uv.x+5.*uv.y)+t*vec4(1.,-2.,2.,-1.));
 uv+=vec2(dot(w,vec4(11.,-6.,3.,1.6)),dot(w,vec4(4.,9.,-2.,3.)))/320.;
 return texture2D(cells,uv).r;
}`;var Sa=`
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
`,r1=of+Sa+`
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
}`,af=`
uniform vec3 sun;
vec2 projectLight(vec3 p){return (p.xz-p.y*sun.xz/sun.y+vec2(0.,13.))/vec2(42.,28.);}
`,o1=af+`
uniform float time,aspect;
attribute vec4 pigment;attribute vec3 motion;
varying vec3 point,dir;varying vec4 tone;
void main(){
 point=position;
 point.x+=motion.x*sin(time*motion.z+motion.y);
 dir=normal;tone=pigment;
 float d=-point.z;
 gl_Position=vec4(2.12*point.x/aspect,2.12*point.y+.18*d,.99*d-2.5,d);
}`,a1=of+af+Sa+`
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
}`,cf=`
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
}`,lf=`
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
}`;function uf(s,e,t,n){n.flipY=!1,n.colorSpace=_n,n.needsUpdate=!0;let i=new Fe,r={value:0},o=new ir({glslVersion:xr,depthTest:!1,depthWrite:!1,uniforms:{t:r,resolution:{value:i},backdrop:{value:n}},vertexShader:"precision highp float; in vec3 position; void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:t}),a=new _t(new Si(2,2),o);a.frustumCulled=!1,a.renderOrder=-4,s.add(a);let l=Array.from({length:3},()=>new Xe),c=new gt,u=new nt(new Float32Array(720),3),h=new nt(new Float32Array(960),4);c.setAttribute("position",u),c.setAttribute("drift",h);let f={time:{value:0},aspect:{value:1},resolution:{value:1}},d=new Hn(c,new wt({vertexShader:cf,fragmentShader:lf,uniforms:f,transparent:!0,depthWrite:!1}));d.frustumCulled=!1,d.renderOrder=2,s.add(d);let g=[],_=[[.103,.343],[.851,.333],[.795,.268]],m=0,p=0;function A(y,E,w){g.push({x:y,y:E,t:w,phase:Math.random()*6.28,size:.008+Math.random()*.008})}function S(y,E,w,R,D){u.setXYZ(y,E,w,R),h.setXYZW(y,0,0,0,D)}return{beams:l,bubble:A,resize(y,E){e.getDrawingBufferSize(i),f.resolution.value=i.y,f.aspect.value=y/E,g.length=0;for(let w=0;w<62;w++)u.setXYZ(w,w*.382%1,w*.723%1,Math.min(.0024,1.6/E)),h.setXYZW(w,-1,.012+w%5*.006,w,1)},draw(y,E){let w=r.value=y%24*Math.PI/6,{sin:R,cos:D}=Math,M=f.aspect.value;if(f.time.value=y,l[0].set(.5675+.008*D(w+.5),-.91,.061,.58+.08*R(2*w)),l[1].set(.71815+.009*R(w)-4e-4*D(2*w),-.383+.008*D(2*w),.161*(1+.043*R(2*w)),.86+.07*D(w)),l[2].set(.85265+.006*R(w+2),-.013,.036,.47+.09*D(w+2)),y>=m){let[I,F]=_[p++%_.length],z=Math.max(1,M/.59);A(I<.5?I/z:1-(1-I)/z,F,y),m=y+1.6}let b=62;for(let I=g.length-1;I>=0;I--){let F=g[I],z=y-F.t;if(z>=4.5){g.splice(I,1);continue}b<u.count&&S(b++,F.x+.005*R(z*3+F.phase)*z/M,F.y+z*.078,F.size,Math.min(1,z*5,4.5-z))}for(let I=E.length-1;I>=0;I--){let F=E[I],z=y-F.t;if(z>=.91){E.splice(I,1);continue}b<u.count&&S(b++,.5+.1*(F.x+.05*R(z*6+I))/M,.5+.1*(F.y+z*F.speed),2*F.r,1-z/.91)}c.setDrawRange(0,b),u.needsUpdate=h.needsUpdate=!0}}}var hf=`precision highp float;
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
`;function ol(s,e){if(e===Uc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ss||e===_r){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ss)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ta=class extends wn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dl(t)}),this.register(function(t){return new pl(t)}),this.register(function(t){return new Sl(t)}),this.register(function(t){return new Tl(t)}),this.register(function(t){return new Al(t)}),this.register(function(t){return new gl(t)}),this.register(function(t){return new _l(t)}),this.register(function(t){return new xl(t)}),this.register(function(t){return new yl(t)}),this.register(function(t){return new fl(t)}),this.register(function(t){return new vl(t)}),this.register(function(t){return new ml(t)}),this.register(function(t){return new Ml(t)}),this.register(function(t){return new bl(t)}),this.register(function(t){return new ul(t)}),this.register(function(t){return new wl(t)}),this.register(function(t){return new El(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=qn.extractUrlBase(e);o=qn.resolveURL(c,this.path)}else o=qn.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new gs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===gf){try{o[ke.KHR_BINARY_GLTF]=new Rl(e)}catch(h){i&&i(h);return}r=JSON.parse(o[ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Nl(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ke.KHR_MATERIALS_UNLIT:o[h]=new hl;break;case ke.KHR_DRACO_MESH_COMPRESSION:o[h]=new Cl(r,this.dracoLoader);break;case ke.KHR_TEXTURE_TRANSFORM:o[h]=new Il;break;case ke.KHR_MESH_QUANTIZATION:o[h]=new Pl;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function v_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ul=class{constructor(e){this.parser=e,this.name=ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ce(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],At);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new lr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new cr(u),c.distance=h;break;case"spot":c=new ar(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),In(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},hl=class{constructor(){this.name=ke.KHR_MATERIALS_UNLIT}getMaterialType(){return pn}extendParams(e,t,n){let i=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],At),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(i)}},fl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},dl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Fe(a,a)}return Promise.all(r)}},pl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ml=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},gl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],At)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,dt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},_l=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},xl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(a[0],a[1],a[2],At),Promise.all(r)}},yl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},vl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(a[0],a[1],a[2],At),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,dt)),Promise.all(r)}},bl=class{constructor(e){this.parser=e,this.name=ke.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ml=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Sl=class{constructor(e){this.parser=e,this.name=ke.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Tl=class{constructor(e){this.parser=e,this.name=ke.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Al=class{constructor(e){this.parser=e,this.name=ke.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},wl=class{constructor(e){this.name=ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},El=class{constructor(e){this.name=ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==en.TRIANGLES&&c.mode!==en.TRIANGLE_STRIP&&c.mode!==en.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let _=new Pe,m=new P,p=new jt,A=new P(1,1,1),S=new bi(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&A.fromBufferAttribute(l.SCALE,y),S.setMatrixAt(y,_.compose(m,p,A));for(let y in l)if(y==="_COLOR_0"){let E=l[y];S.instanceColor=new Yt(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);rt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},gf="glTF",br=12,ff={JSON:1313821514,BIN:5130562},Rl=class{constructor(e){this.name=ke.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,br),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==gf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-br,r=new DataView(e,br),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===ff.JSON){let c=new Uint8Array(e,br+o,a);this.content=n.decode(c)}else if(l===ff.BIN){let c=br+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Cl=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Dl[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Dl[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Rs[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let g in d.attributes){let _=d.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}h(d)},a,c,At,f)})})}},Il=class{constructor(){this.name=ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Pl=class{constructor(){this.name=ke.KHR_MESH_QUANTIZATION}},Aa=class extends Gn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,_=g-c,m=-2*d+3*f,p=d-f,A=1-m,S=p-f+h;for(let y=0;y!==a;y++){let E=o[_+y+a],w=o[_+y+l]*u,R=o[g+y+a],D=o[g+y]*u;r[y]=A*E+S*w+m*R+p*D}return r}},b_=new jt,Ll=class extends Aa{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return b_.fromArray(r).normalize().toArray(r),r}},en={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Rs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},df={9728:Tt,9729:Dt,9984:No,9985:xs,9986:Ci,9987:mn},pf={33071:vn,33648:ns,10497:ii},al={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Dl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ri={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},M_={CUBICSPLINE:void 0,LINEAR:xi,STEP:_i},cl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function S_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ti({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fn})),s.DefaultMaterial}function Ni(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function In(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function T_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function A_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function w_(s){let e,t=s.extensions&&s.extensions[ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ll(t.attributes):e=s.indices+":"+ll(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ll(s.targets[n]);return e}function ll(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Ul(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function E_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var R_=new Pe,Nl=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new v_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Ai(this.options.manager):this.textureLoader=new ur(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ni(r,a,i),In(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ke.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(qn.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=al[i.type],a=Rs[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new nt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=al[i.type],c=Rs[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(d&&d!==h){let p=Math.floor(f/d),A="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,S=t.cache.get(A);S||(_=new c(a,p*d,i.count*d/u),S=new ls(_,d/u),t.cache.add(A,S)),m=new us(S,l,f%d/u,g)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),m=new nt(_,l,g);if(i.sparse!==void 0){let p=al.SCALAR,A=Rs[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,E=new A(o[1],S,i.sparse.count*p),w=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,D=E.length;R<D;R++){let M=E[R];if(m.setX(M,w[R*l]),l>=2&&m.setY(M,w[R*l+1]),l>=3&&m.setZ(M,w[R*l+2]),l>=4&&m.setW(M,w[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=df[f.magFilter]||Dt,u.minFilter=df[f.minFilter]||mn,u.wrapS=pf[f.wrapS]||ii,u.wrapT=pf[f.wrapT]||ii,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Tt&&u.minFilter!==Dt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let m=new St(_);m.needsUpdate=!0,f(m)}),t.load(qn.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),In(h,o),h.userData.mimeType=o.mimeType||E_(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ke.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ke.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ke.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ps,Bt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ds,Bt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ti}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ke.KHR_MATERIALS_UNLIT]){let h=i[ke.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],At),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,dt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=kt);let u=r.alphaMode||cl.OPAQUE;if(u===cl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===cl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==pn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Fe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==pn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==pn){let h=r.emissiveFactor;a.emissive=new Ce().setRGB(h[0],h[1],h[2],At)}return r.emissiveTexture!==void 0&&o!==pn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,dt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),In(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ni(i,h,r),h})}createUniqueName(e){let t=Qe.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return mf(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=w_(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[ke.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=mf(new gt,c,t),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?S_(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let _=u[d],m=o[d],p,A=c[d];if(m.mode===en.TRIANGLES||m.mode===en.TRIANGLE_STRIP||m.mode===en.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Ks(_,A):new _t(_,A),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===en.TRIANGLE_STRIP?p.geometry=ol(p.geometry,_r):m.mode===en.TRIANGLE_FAN&&(p.geometry=ol(p.geometry,Ss));else if(m.mode===en.LINES)p=new Qs(_,A);else if(m.mode===en.LINE_STRIP)p=new Mi(_,A);else if(m.mode===en.LINE_LOOP)p=new er(_,A);else if(m.mode===en.POINTS)p=new Hn(_,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&A_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),In(p,r),m.extensions&&Ni(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Ni(i,h[0],r),h[0];let f=new un;r.extensions&&Ni(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mt(Rn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new wi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),In(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Pe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new js(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],g=i.samplers[d.sampler],_=d.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,A=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",A)),c.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],_=h[3],m=h[4],p=[];for(let S=0,y=f.length;S<y;S++){let E=f[S],w=d[S],R=g[S],D=_[S],M=m[S];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let b=n._createAnimationTracks(E,w,R,D,M);if(b)for(let I=0;I<b.length;I++)p.push(b[I])}let A=new rr(r,void 0,p);return In(A,i),A})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,R_)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new hs:c.length>1?u=new un:c.length===1?u=c[0]:u=new rt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),In(u,r),r.extensions&&Ni(n,u,r),r.matrix!==void 0){let h=new Pe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new un;n.name&&(r.name=i.createUniqueName(n.name)),In(r,n),n.extensions&&Ni(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof Bt||f instanceof St)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];ri[r.path]===ri.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ri[r.path]){case ri.weights:c=Sn;break;case ri.rotation:c=Tn;break;case ri.translation:case ri.scale:c=An;break;default:n.itemSize===1?c=Sn:c=An;break}let u=i.interpolation!==void 0?M_[i.interpolation]:xi,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+ri[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ul(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Tn?Ll:Aa;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function C_(s,e,t){let n=e.attributes,i=new qt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let u=Ul(Rs[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,l=new P;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=Ul(Rs[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Ft;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function mf(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Dl[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ge.workingColorSpace!==At&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ge.workingColorSpace}" not supported.`),In(s,e),C_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?T_(s,e.targets,t):s})}var _f=jl("Z2xURgIAAAB4rAEAmGgAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6Iktocm9ub3MgZ2xURiBCbGVuZGVyIEkvTyB2NC4zLjQ3IiwidmVyc2lvbiI6IjIuMCJ9LCJleHRlbnNpb25zVXNlZCI6WyJLSFJfbWF0ZXJpYWxzX3NwZWN1bGFyIl0sInNjZW5lIjowLCJzY2VuZXMiOlt7Im5hbWUiOiJTY2VuZSIsIm5vZGVzIjpbMTddfV0sIm5vZGVzIjpbeyJtZXNoIjowLCJuYW1lIjoiQW5hbCIsInRyYW5zbGF0aW9uIjpbLTAuNTI2MDg2OTI2NDYwMjY2MSwtMC4yNDc4MjYwODQ0OTQ1OTA3NiwwXX0seyJtZXNoIjoxLCJuYW1lIjoiQ2F1ZGFsIiwidHJhbnNsYXRpb24iOlstMC44OTU2NTIxNzQ5NDk2NDYsLTAuMDMwNDM0NzgxNjg1NDcxNTM1LDBdfSx7Im1lc2giOjIsIm5hbWUiOiJEb3JzYWwgXHUyMDIyIGFudGVyaW9yIiwidHJhbnNsYXRpb24iOlswLjEzNDc4MjYxMjMyMzc2MSwwLjM1MjE3MzkyNDQ0NjEwNTk2LDBdfSx7Im1lc2giOjMsIm5hbWUiOiJEb3JzYWwgXHUyMDIyIHBvc3RlcmlvciIsInRyYW5zbGF0aW9uIjpbLTAuNTE3MzkxMzI0MDQzMjczOSwwLjE2MDg2OTU2ODU4NjM0OTUsMF19LHsibWVzaCI6NCwibmFtZSI6IkV5ZSBMIiwicm90YXRpb24iOlswLjEzNzk2ODgyMzMxMzcxMzA3LDAuNzM2NzIxOTkyNDkyNjc1OCwtMC42NDI4MDc1NDMyNzc3NDA1LDAuMTU4MTI2MDU2MTk0MzA1NDJdLCJzY2FsZSI6WzAuMDUwNDM0NzgzMTAxMDgxODUsMC4wMjE3MzkxMjg5NzcwNjAzMTgsMC4wNTA0MzQ3ODMxMDEwODE4NV0sInRyYW5zbGF0aW9uIjpbMC43ODg4NjcyOTQ3ODgzNjA2LDAuMDM4MzE4MDcxNTE0MzY4MDYsLTAuMTg3NDU5MjYwMjI1Mjk2MDJdfSx7Im1lc2giOjUsIm5hbWUiOiJFeWUgUiIsInJvdGF0aW9uIjpbMC42NDI4MDc2MDI4ODIzODUzLDAuMTU4MTI2MTAwODk3Nzg5LC0wLjEzNzk2ODg1MzExNjAzNTQ2LDAuNzM2NzIxOTMyODg4MDMxXSwic2NhbGUiOlswLjA1MDQzNDc4NjgyNjM3MjE1LDAuMDIxNzM5MTI3MTE0NDE1MTcsMC4wNTA0MzQ3ODMxMDEwODE4NV0sInRyYW5zbGF0aW9uIjpbMC43ODg4NjcyOTQ3ODgzNjA2LDAuMDM4MzE4MDcxNTE0MzY4MDYsMC4xODc0NTkyNjAyMjUyOTYwMl19LHsibWVzaCI6NiwibmFtZSI6IkdsaW50IEwiLCJyb3RhdGlvbiI6WzAuMTM3OTY4ODA4NDEyNTUxODgsMC43MzY3MjE5OTI0OTI2NzU4LC0wLjY0MjgwNzYwMjg4MjM4NTMsMC4xNTgxMjYwNTYxOTQzMDU0Ml0sInNjYWxlIjpbMC4wMTE1MjE3Mzk4ODUyMTA5OTEsMC4wMDYwODY5NTYyNDM5NjIwNDk1LDAuMDExNTIxNzM4OTUzODg4NDE2XSwidHJhbnNsYXRpb24iOlswLjgwNTk5ODc0MjU4MDQxMzgsMC4wNjAwMjg1OTc3MTI1MTY3ODUsLTAuMjA1NTI5NDA2NjY2NzU1NjhdfSx7Im1lc2giOjcsIm5hbWUiOiJHbGludCBSIiwicm90YXRpb24iOlswLjY0MjgwNzYwMjg4MjM4NTMsMC4xNTgxMjYxMTU3OTg5NTAyLC0wLjEzNzk2ODgyMzMxMzcxMzA3LDAuNzM2NzIxOTMyODg4MDMxXSwic2NhbGUiOlswLjAxMTUyMTczODk1Mzg4ODQxNiwwLjAwNjA4Njk1NjI0Mzk2MjA0OTUsMC4wMTE1MjE3Mzg5NTM4ODg0MTZdLCJ0cmFuc2xhdGlvbiI6WzAuODA1OTk4NzQyNTgwNDEzOCwwLjA2MDAyODU5NzcxMjUxNjc4NSwwLjIwNTUyOTQwNjY2Njc1NTY4XX0seyJtZXNoIjo4LCJuYW1lIjoiSXJpcyBMIiwicm90YXRpb24iOlswLjEzNzk2ODgyMzMxMzcxMzA3LDAuNzM2NzIxOTkyNDkyNjc1OCwtMC42NDI4MDc2MDI4ODIzODUzLDAuMTU4MTI2MDU2MTk0MzA1NDJdLCJzY2FsZSI6WzAuMDYwODY5NTY3MDk2MjMzMzcsMC4wMjE3MzkxMjg5NzcwNjAzMTgsMC4wNjA4Njk1NjMzNzA5NDMwN10sInRyYW5zbGF0aW9uIjpbMC43ODM1NjQwMzExMjQxMTUsMC4wMzY1NTAzMzkzMTEzNjEzMSwtMC4xNzU2NzQzNjM5NzA3NTY1M119LHsibWVzaCI6OSwibmFtZSI6IklyaXMgUiIsInJvdGF0aW9uIjpbMC42NDI4MDc2MDI4ODIzODUzLDAuMTU4MTI2MDg1OTk2NjI3OCwtMC4xMzc5Njg4MzgyMTQ4NzQyNywwLjczNjcyMTg3MzI4MzM4NjJdLCJzY2FsZSI6WzAuMDYwODY5NTYzMzcwOTQzMDcsMC4wMjE3MzkxMjcxMTQ0MTUxNywwLjA2MDg2OTU2MzM3MDk0MzA3XSwidHJhbnNsYXRpb24iOlswLjc4MzU2NDAzMTEyNDExNSwwLjAzNjU1MDMzOTMxMTM2MTMxLDAuMTc1Njc0MzYzOTcwNzU2NTNdfSx7Im1lc2giOjEwLCJuYW1lIjoiUGVjdG9yYWwgTCIsInRyYW5zbGF0aW9uIjpbMC4zNzM5MTMwNDk2OTc4NzYsLTAuMTA0MzQ3ODI1MDUwMzU0LC0wLjI2NTIxNzM5MzYzNjcwMzVdfSx7Im1lc2giOjExLCJuYW1lIjoiUGVjdG9yYWwgUiIsInRyYW5zbGF0aW9uIjpbMC4zNzM5MTMwNDk2OTc4NzYsLTAuMTA0MzQ3ODI1MDUwMzU0LDAuMjY1MjE3MzkzNjM2NzAzNV19LHsibWVzaCI6MTIsIm5hbWUiOiJQZWx2aWMgTCIsInRyYW5zbGF0aW9uIjpbMC4xOTU2NTIxODY4NzA1NzQ5NSwtMC4zNDM0NzgyNjI0MjQ0NjksLTAuMTMwNDM0NzgxMzEyOTQyNV19LHsibWVzaCI6MTMsIm5hbWUiOiJQZWx2aWMgUiIsInRyYW5zbGF0aW9uIjpbMC4xOTU2NTIxODY4NzA1NzQ5NSwtMC4zNDM0NzgyNjI0MjQ0NjksMC4xMzA0MzQ3ODEzMTI5NDI1XX0seyJtZXNoIjoxNCwibmFtZSI6IlNtaWxlIiwidHJhbnNsYXRpb24iOlstMC4yNjA4Njk1NjI2MjU4ODUsMCwwXX0seyJtZXNoIjoxNSwibmFtZSI6IlNvY2tldCBMIiwicm90YXRpb24iOlswLjEzNzk2ODgwODQxMjU1MTg4LDAuNzM2NzIxOTkyNDkyNjc1OCwtMC42NDI4MDc1NDMyNzc3NDA1LDAuMTU4MTI2MDU2MTk0MzA1NDJdLCJzY2FsZSI6WzAuMDc4MjYwODY4Nzg3NzY1NSwwLjAyNjA4Njk1NjI2MjU4ODUsMC4wNzgyNjA4Njg3ODc3NjU1XSwidHJhbnNsYXRpb24iOlswLjc3ODI2MDg4NjY2OTE1ODksMC4wMzQ3ODI2MDcxMDgzNTQ1NywtMC4xNjM4ODk0ODI2MTczNzgyM119LHsibWVzaCI6MTYsIm5hbWUiOiJTb2NrZXQgUiIsInJvdGF0aW9uIjpbMC42NDI4MDc2MDI4ODIzODUzLDAuMTU4MTI2MTAwODk3Nzg5LC0wLjEzNzk2ODgzODIxNDg3NDI3LDAuNzM2NzIxOTMyODg4MDMxXSwic2NhbGUiOlswLjA3ODI2MDg2ODc4Nzc2NTUsMC4wMjYwODY5NTQzOTk5NDMzNTIsMC4wNzgyNjA4Njg3ODc3NjU1XSwidHJhbnNsYXRpb24iOlswLjc3ODI2MDg4NjY2OTE1ODksMC4wMzQ3ODI2MDcxMDgzNTQ1NywwLjE2Mzg4OTQ4MjYxNzM3ODIzXX0seyJjaGlsZHJlbiI6WzAsMSwyLDMsNCw1LDYsNyw4LDksMTAsMTEsMTIsMTMsMTQsMTUsMTZdLCJtZXNoIjoxNywibmFtZSI6Ik9jZWxsYXJpcyBcdTIwMjIgQm9keSIsInRyYW5zbGF0aW9uIjpbMC4yNjA4Njk1NjI2MjU4ODUsMCwwXX1dLCJtYXRlcmlhbHMiOlt7ImRvdWJsZVNpZGVkIjp0cnVlLCJleHRlbnNpb25zIjp7IktIUl9tYXRlcmlhbHNfc3BlY3VsYXIiOnsic3BlY3VsYXJGYWN0b3IiOjAuNDM5OTk5OTk3NjE1ODE0Mn19LCJuYW1lIjoiSW5rIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC4wMTExMjYwODIzOTA1NDY3OTksMC4wMDgzNzMxMTgwMDU2OTI5NTksMC4wMTg5MTI5ODQwNTgyNjA5MTgsMV0sIm1ldGFsbGljRmFjdG9yIjowLCJyb3VnaG5lc3NGYWN0b3IiOjAuNDc5OTk5OTg5MjcxMTYzOTR9fSx7ImRvdWJsZVNpZGVkIjp0cnVlLCJleHRlbnNpb25zIjp7IktIUl9tYXRlcmlhbHNfc3BlY3VsYXIiOnsic3BlY3VsYXJGYWN0b3IiOjAuNDM5OTk5OTk3NjE1ODE0Mn19LCJuYW1lIjoiQW1iZXIgZmluIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMSwwLjI0Mjc5NjM0NjU0NTIxOTQyLDAuMDAyMjYyOTUzMjAzMTcxNDkxNiwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC40Nzk5OTk5ODkyNzExNjM5NH19LHsiZG91YmxlU2lkZWQiOnRydWUsImV4dGVuc2lvbnMiOnsiS0hSX21hdGVyaWFsc19zcGVjdWxhciI6eyJzcGVjdWxhckZhY3RvciI6MC40Mzk5OTk5OTc2MTU4MTQyfX0sIm5hbWUiOiJGaW4gcmF5IiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC44NDMzNjk3MjIzNjYzMzMsMC4xNTQxNTIyNTkyMzA2MTM3LDAuMDAwNjM4MTgyODU3MDczODQzNSwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC40Nzk5OTk5ODkyNzExNjM5NH19LHsiZG91YmxlU2lkZWQiOnRydWUsImV4dGVuc2lvbnMiOnsiS0hSX21hdGVyaWFsc19zcGVjdWxhciI6eyJzcGVjdWxhckZhY3RvciI6MC40Mzk5OTk5OTc2MTU4MTQyfX0sIm5hbWUiOiJQdXBpbCIsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuMDAwNjM4MTgyODU3MDczODQzNSwwLjAwMDgwNDY1ODUxMzUxNjE4NzcsMC4wMDUwMjgyMDM1OTU0Mjk2NTksMV0sIm1ldGFsbGljRmFjdG9yIjowLCJyb3VnaG5lc3NGYWN0b3IiOjAuMjMwMDAwMDA0MTcyMzI1MTN9fSx7ImRvdWJsZVNpZGVkIjp0cnVlLCJlbWlzc2l2ZUZhY3RvciI6WzEsMSwxXSwiZXh0ZW5zaW9ucyI6eyJLSFJfbWF0ZXJpYWxzX3NwZWN1bGFyIjp7InNwZWN1bGFyRmFjdG9yIjowLjQzOTk5OTk5NzYxNTgxNDJ9fSwibmFtZSI6IkdsaW50IiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC40Nzk5OTk5ODkyNzExNjM5NH19LHsiZG91YmxlU2lkZWQiOnRydWUsImV4dGVuc2lvbnMiOnsiS0hSX21hdGVyaWFsc19zcGVjdWxhciI6eyJzcGVjdWxhckZhY3RvciI6MC40Mzk5OTk5OTc2MTU4MTQyfX0sIm5hbWUiOiJJcmlzIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMSwwLjMyOTcyOTAyMDU5NTU1MDU0LDAuMDA0MTE2MTc3MDkzMjM3NjM4NSwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC40Nzk5OTk5ODkyNzExNjM5NH19LHsiZG91YmxlU2lkZWQiOnRydWUsImV4dGVuc2lvbnMiOnsiS0hSX21hdGVyaWFsc19zcGVjdWxhciI6eyJzcGVjdWxhckZhY3RvciI6MC40Mzk5OTk5OTc2MTU4MTQyfX0sIm5hbWUiOiJNb3V0aCIsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuMTMzMjA4NTEzMjU5ODg3NywwLjAxNDMxMDUxOTIxMDk5NDI0NCwwLjAwMjU4NTgyNTUxMDMyMzA0NzYsMV0sIm1ldGFsbGljRmFjdG9yIjowLCJyb3VnaG5lc3NGYWN0b3IiOjAuNDc5OTk5OTg5MjcxMTYzOTR9fSx7ImRvdWJsZVNpZGVkIjp0cnVlLCJleHRlbnNpb25zIjp7IktIUl9tYXRlcmlhbHNfc3BlY3VsYXIiOnsic3BlY3VsYXJGYWN0b3IiOjAuNDM5OTk5OTk3NjE1ODE0Mn19LCJuYW1lIjoiQ29wcGVyIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC40MzY4MTI3NTg0NDU3Mzk3NSwwLjA1ODE4NzE3OTI2NzQwNjQ2NCwwLjAwMDQ5MjUwMzgwODM0NTY0NTcsMV0sIm1ldGFsbGljRmFjdG9yIjowLCJyb3VnaG5lc3NGYWN0b3IiOjAuNDc5OTk5OTg5MjcxMTYzOTR9fSx7ImRvdWJsZVNpZGVkIjp0cnVlLCJleHRlbnNpb25zIjp7IktIUl9tYXRlcmlhbHNfc3BlY3VsYXIiOnsic3BlY3VsYXJGYWN0b3IiOjAuNDM5OTk5OTk3NjE1ODE0Mn19LCJuYW1lIjoiVGFuZ2VyaW5lIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMSwwLjE5Mzk3MjE3MDM1MjkzNTgsMC4wMDA2MzgxODI4NTcwNzM4NDM1LDFdLCJtZXRhbGxpY0ZhY3RvciI6MCwicm91Z2huZXNzRmFjdG9yIjowLjQ3OTk5OTk4OTI3MTE2Mzk0fX0seyJkb3VibGVTaWRlZCI6dHJ1ZSwiZXh0ZW5zaW9ucyI6eyJLSFJfbWF0ZXJpYWxzX3NwZWN1bGFyIjp7InNwZWN1bGFyRmFjdG9yIjowLjQzOTk5OTk5NzYxNTgxNDJ9fSwibmFtZSI6IlBlYXJsIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMSwwLjk0MDYwMDY5MzIyNTg2MDYsMC44OTkzODQ0OTg1OTYxOTE0LDFdLCJtZXRhbGxpY0ZhY3RvciI6MCwicm91Z2huZXNzRmFjdG9yIjowLjQ3OTk5OTk4OTI3MTE2Mzk0fX1dLCJtZXNoZXMiOlt7Im5hbWUiOiJBbmFsIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MCwiTk9STUFMIjoxfSwiaW5kaWNlcyI6MiwibWF0ZXJpYWwiOjB9LHsiYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MywiTk9STUFMIjo0fSwiaW5kaWNlcyI6NSwibWF0ZXJpYWwiOjF9LHsiYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6NiwiTk9STUFMIjo3fSwiaW5kaWNlcyI6NSwibWF0ZXJpYWwiOjJ9XX0seyJuYW1lIjoiQ2F1ZGFsIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6OCwiTk9STUFMIjo5fSwiaW5kaWNlcyI6MTAsIm1hdGVyaWFsIjowfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjExLCJOT1JNQUwiOjEyfSwiaW5kaWNlcyI6MTMsIm1hdGVyaWFsIjoxfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjE0LCJOT1JNQUwiOjE1fSwiaW5kaWNlcyI6MTMsIm1hdGVyaWFsIjoyfV19LHsibmFtZSI6IkRvcnNhbCBcdTIwMjIgYW50ZXJpb3IiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoxNiwiTk9STUFMIjoxN30sImluZGljZXMiOjE4LCJtYXRlcmlhbCI6MH0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoxOSwiTk9STUFMIjoyMH0sImluZGljZXMiOjIxLCJtYXRlcmlhbCI6MX0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoyMiwiTk9STUFMIjoyM30sImluZGljZXMiOjIxLCJtYXRlcmlhbCI6Mn1dfSx7Im5hbWUiOiJEb3JzYWwgXHUyMDIyIHBvc3RlcmlvciIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjI0LCJOT1JNQUwiOjI1fSwiaW5kaWNlcyI6MTgsIm1hdGVyaWFsIjowfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjI2LCJOT1JNQUwiOjI3fSwiaW5kaWNlcyI6MjEsIm1hdGVyaWFsIjoxfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjI4LCJOT1JNQUwiOjI5fSwiaW5kaWNlcyI6MjEsIm1hdGVyaWFsIjoyfV19LHsibmFtZSI6IlNwaGVyZS4wMDYiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjozMCwiTk9STUFMIjozMSwiVEVYQ09PUkRfMCI6MzJ9LCJpbmRpY2VzIjozMywibWF0ZXJpYWwiOjN9XX0seyJuYW1lIjoiU3BoZXJlLjAwMiIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjM0LCJOT1JNQUwiOjM1LCJURVhDT09SRF8wIjozNn0sImluZGljZXMiOjM3LCJtYXRlcmlhbCI6M31dfSx7Im5hbWUiOiJTcGhlcmUuMDA3IiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MzgsIk5PUk1BTCI6MzksIlRFWENPT1JEXzAiOjQwfSwiaW5kaWNlcyI6NDEsIm1hdGVyaWFsIjo0fV19LHsibmFtZSI6IlNwaGVyZS4wMDMiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo0MiwiTk9STUFMIjo0MywiVEVYQ09PUkRfMCI6NDR9LCJpbmRpY2VzIjo0MSwibWF0ZXJpYWwiOjR9XX0seyJuYW1lIjoiU3BoZXJlLjAwNSIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjQ1LCJOT1JNQUwiOjQ2LCJURVhDT09SRF8wIjo0N30sImluZGljZXMiOjQ4LCJtYXRlcmlhbCI6NX1dfSx7Im5hbWUiOiJTcGhlcmUuMDAxIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6NDksIk5PUk1BTCI6NTAsIlRFWENPT1JEXzAiOjUxfSwiaW5kaWNlcyI6NTIsIm1hdGVyaWFsIjo1fV19LHsibmFtZSI6IlBlY3RvcmFsIEwiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo1MywiTk9STUFMIjo1NH0sImluZGljZXMiOjU1LCJtYXRlcmlhbCI6MH0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo1NiwiTk9STUFMIjo1N30sImluZGljZXMiOjU4LCJtYXRlcmlhbCI6MX0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo1OSwiTk9STUFMIjo2MH0sImluZGljZXMiOjU4LCJtYXRlcmlhbCI6Mn1dfSx7Im5hbWUiOiJQZWN0b3JhbCBSIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6NjEsIk5PUk1BTCI6NjJ9LCJpbmRpY2VzIjo2MywibWF0ZXJpYWwiOjB9LHsiYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6NjQsIk5PUk1BTCI6NjV9LCJpbmRpY2VzIjo2NiwibWF0ZXJpYWwiOjF9LHsiYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6NjcsIk5PUk1BTCI6Njh9LCJpbmRpY2VzIjo2NiwibWF0ZXJpYWwiOjJ9XX0seyJuYW1lIjoiUGVsdmljIEwiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo2OSwiTk9STUFMIjo3MH0sImluZGljZXMiOjcxLCJtYXRlcmlhbCI6MH0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo3MiwiTk9STUFMIjo3M30sImluZGljZXMiOjc0LCJtYXRlcmlhbCI6MX0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo3NSwiTk9STUFMIjo3Nn0sImluZGljZXMiOjc0LCJtYXRlcmlhbCI6Mn1dfSx7Im5hbWUiOiJQZWx2aWMgUiIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjc3LCJOT1JNQUwiOjc4fSwiaW5kaWNlcyI6NzksIm1hdGVyaWFsIjowfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjgwLCJOT1JNQUwiOjgxfSwiaW5kaWNlcyI6ODIsIm1hdGVyaWFsIjoxfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjgzLCJOT1JNQUwiOjg0fSwiaW5kaWNlcyI6ODIsIm1hdGVyaWFsIjoyfV19LHsibmFtZSI6IlNtaWxlIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6ODUsIk5PUk1BTCI6ODYsIlRFWENPT1JEXzAiOjg3fSwiaW5kaWNlcyI6ODgsIm1hdGVyaWFsIjo2fV19LHsibmFtZSI6IlNwaGVyZS4wMDQiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo4OSwiTk9STUFMIjo5MCwiVEVYQ09PUkRfMCI6OTF9LCJpbmRpY2VzIjozMywibWF0ZXJpYWwiOjd9XX0seyJuYW1lIjoiU3BoZXJlIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6OTIsIk5PUk1BTCI6OTMsIlRFWENPT1JEXzAiOjk0fSwiaW5kaWNlcyI6NTIsIm1hdGVyaWFsIjo3fV19LHsibmFtZSI6Ik9jZWxsYXJpcyBcdTIwMjIgQm9keSIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjk1LCJOT1JNQUwiOjk2fSwiaW5kaWNlcyI6OTcsIm1hdGVyaWFsIjo4fSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjk4LCJOT1JNQUwiOjk5fSwiaW5kaWNlcyI6MTAwLCJtYXRlcmlhbCI6MH0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoxMDEsIk5PUk1BTCI6MTAyfSwiaW5kaWNlcyI6MTAzLCJtYXRlcmlhbCI6OX1dfV0sImFjY2Vzc29ycyI6W3siYnVmZmVyVmlldyI6MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjc1LCJtYXgiOlswLjI2NTIxNzM5MzYzNjcwMzUsMC4wNjA4Njk1NTk2NDU2NTI3NywwLjAxMjAwMDAwMDEwNDMwODEyOF0sIm1pbiI6Wy0wLjI5NTY1MjE4MDkxMDExMDUsLTAuMzEzMzE1MjEyNzI2NTkzLC0wLjAxMjAwMDAwMDEwNDMwODEyOF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NzUsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6Mjg4LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3IjozLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDksIm1heCI6WzAuMjEwMjc2NDY5NTg4Mjc5NzIsMC4wNDk5MTMwMzM4NDMwNDA0NjYsMC4wMDU1MjU1NjAxMTgyNTc5OTldLCJtaW4iOlstMC4yNDI0MzQ3Njk4Njg4NTA3LC0wLjI1NjkxODQ4OTkzMzAxMzksMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo0LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDksInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo1LCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MTA4LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo2LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDksIm1heCI6WzAuMjE3NDc4MjYwMzk3OTExMDcsMC4wMjQ1OTM5MDQ2MTQ0NDg1NDcsMC4wMDU1MjU1NjAxMTgyNTc5OTldLCJtaW4iOlstMC4yNDI0MzQ3Njk4Njg4NTA3LC0wLjI1NjkxODQ4OTkzMzAxMzksMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo3LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDksInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo4LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NzgsIm1heCI6WzAuMDE3MzkxMzI0MDQzMjczOTI2LDAuMzgwMzk5NjE0NTcyNTI1LDAuMDA1MzQ4Njc4Njc4Mjc0MTU1XSwibWluIjpbLTAuNjQ5MDA4OTI5NzI5NDYxNywtMC4zODAxOTk5MDkyMTAyMDUxLDBdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6OSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjc4LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MTAsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoyMjgsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjExLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NzcsIm1heCI6WzAuMDEwOTU2NTI1ODAyNjEyMzA1LDAuMzE5NTM1NjcyNjY0NjQyMzMsMC4wMDU0MTc1NjgxNDM0NTcxNzRdLCJtaW4iOlstMC41NDUxNjc1MDU3NDExMTk0LC0wLjMxOTM2Nzk0NTE5NDI0NDQsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxMiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjc3LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MTMsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxNzEsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjE0LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NzcsIm1heCI6WzAuMDE0NjA4NjgxMjAxOTM0ODE0LDAuMzE5NTM1NjcyNjY0NjQyMzMsMC4wMDU0MTc1NjgxNDM0NTcxNzRdLCJtaW4iOlstMC41NDUxNjc1MDU3NDExMTk0LC0wLjMxOTM2Nzk0NTE5NDI0NDQsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxNSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjc3LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MTYsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo4NywibWF4IjpbMC4yODY5NTY1NDg2OTA3OTU5LDAuMzY1MjE3Mzg3Njc2MjM5LDAuMDEyMDAwMDAwMTA0MzA4MTI4XSwibWluIjpbLTAuMzM5MTMwNDMxNDEzNjUwNSwwLjAxMTA4Njk0MDc2NTM4MDg2LC0wLjAxMjAwMDAwMDEwNDMwODEyOF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxNywiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjg3LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MTgsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjozMzYsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjE5LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTcsIm1heCI6WzAuMjMzNzExNjU5OTA4Mjk0NjgsMC4zMTA0MzQ3NTg2NjMxNzc1LDAuMDA1NDE3NTY4MTQzNDU3MTc0XSwibWluIjpbLTAuMjg4MjYwODc3MTMyNDE1NzcsMCwwXSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjIwLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTcsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyMSwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjEyNiwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MjIsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1NywibWF4IjpbMC4yNDM5MTMwNTQ0NjYyNDc1NiwwLjMxMDQzNDc1ODY2MzE3NzUsMC4wMDU0MTc1NjgxNDM0NTcxNzRdLCJtaW4iOlstMC4yNzUyNzc5NzIyMjEzNzQ1LDAsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyMywiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjU3LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MjQsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo4NywibWF4IjpbMC4yOTEzMDQzNDk4OTkyOTIsMC40MDg2OTU2Njc5ODIxMDE0NCwwLjAxMjAwMDAwMDEwNDMwODEyOF0sIm1pbiI6Wy0wLjI3MzkxMzA1NTY1ODM0MDQ1LC0wLjAzMDQzNDc4NzI3MzQwNjk4MiwtMC4wMTIwMDAwMDAxMDQzMDgxMjhdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MjUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo4NywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjI2LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTcsIm1heCI6WzAuMjM0NTQ3ODgzMjcyMTcxMDIsMC4zNDMzMDQzNjU4NzMzMzY4LDAuMDA1NDE3NTY4MTQzNDU3MTc0XSwibWluIjpbLTAuMjMwMDg2OTUyNDQ3ODkxMjQsLTAuMDI1NTY1MjIxOTA1NzA4MzEzLDBdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MjcsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1NywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjI4LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTcsIm1heCI6WzAuMjQ0Njk1NjQ4NTUwOTg3MjQsMC4zNDMzMDQzNjU4NzMzMzY4LDAuMDA1NDE3NTY4MTQzNDU3MTc0XSwibWluIjpbLTAuMjMwMDg2OTUyNDQ3ODkxMjQsLTAuMDA0MTI4Mjc3MzAxNzg4MzMsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyOSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjU3LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MzAsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywibWF4IjpbMC45NTEwNTY1OTk2MTcwMDQ0LDEsMS4wMDAwMDAxMTkyMDkyODk2XSwibWluIjpbLTAuOTUxMDU2NzE4ODI2Mjk0LC0xLC0xLjAwMDAwMDExOTIwOTI4OTZdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MzEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjMyLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3IjozMywiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjE4MCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MzQsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywibWF4IjpbMC45NTEwNTY1OTk2MTcwMDQ0LDEsMS4wMDAwMDAxMTkyMDkyODk2XSwibWluIjpbLTAuOTUxMDU2NzE4ODI2Mjk0LC0xLC0xLjAwMDAwMDExOTIwOTI4OTZdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MzUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjM2LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3IjozNywiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjE4MCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MzgsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyNiwibWF4IjpbMC43NSwxLDAuODY2MDI1NDQ3ODQ1NDU5XSwibWluIjpbLTAuNzUwMDAwMTE5MjA5Mjg5NiwtMSwtMC44NjYwMjU1MDc0NTAxMDM4XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjM5LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjYsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo0MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI2LCJ0eXBlIjoiVkVDMiJ9LHsiYnVmZmVyVmlldyI6NDEsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50Ijo3MiwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6NDIsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyNiwibWF4IjpbMC43NSwxLDAuODY2MDI1NDQ3ODQ1NDU5XSwibWluIjpbLTAuNzUwMDAwMTE5MjA5Mjg5NiwtMSwtMC44NjYwMjU1MDc0NTAxMDM4XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjQzLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjYsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo0NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI2LCJ0eXBlIjoiVkVDMiJ9LHsiYnVmZmVyVmlldyI6NDUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywibWF4IjpbMC45NTEwNTY1OTk2MTcwMDQ0LDEsMS4wMDAwMDAxMTkyMDkyODk2XSwibWluIjpbLTAuOTUxMDU2NzE4ODI2Mjk0LC0xLC0xLjAwMDAwMDExOTIwOTI4OTZdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NDYsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjQ3LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3Ijo0OCwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjE4MCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6NDksImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywibWF4IjpbMC45NTEwNTY1OTk2MTcwMDQ0LDEsMS4wMDAwMDAxMTkyMDkyODk2XSwibWluIjpbLTAuOTUxMDU2NzE4ODI2Mjk0LC0xLC0xLjAwMDAwMDExOTIwOTI4OTZdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NTAsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjUxLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3Ijo1MiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjE4MCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6NTMsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1NCwibWF4IjpbMCwwLjE3MzYyMDE0OTQ5MzIxNzQ3LC0wLjAzMDQzNDc4NzI3MzQwNjk4Ml0sIm1pbiI6Wy0wLjQ1OTUyMTg4OTY4NjU4NDUsLTAuMjc4NDAzMzcxNTcyNDk0NSwtMC4yODMxNzE4MDI3NTkxNzA1M10sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo1NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjU0LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NTUsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxNTYsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjU2LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsIm1heCI6WzAsMC4xMzg4OTYxMjI1NzQ4MDYyLDBdLCJtaW4iOlstMC4zNjc2MTc1MTc3MDk3MzIwNiwtMC4yMjI3MjI2NzkzNzY2MDIxNywtMC4yNDQ5ODI1MTA4MDUxM10sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo1NywiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NTgsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxMTcsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjU5LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsIm1heCI6WzAsMC4xMzg4OTYxMjI1NzQ4MDYyLDBdLCJtaW4iOlstMC4zNjc2MTc1MTc3MDk3MzIwNiwtMC4yMjI3MjI2NzkzNzY2MDIxNywtMC4yNDQ5ODI1MTA4MDUxM10sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo2MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NjEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1NCwibWF4IjpbMCwwLjE3MzYyMDE0OTQ5MzIxNzQ3LDAuMjgzMTcxODAyNzU5MTcwNTNdLCJtaW4iOlstMC40NTk1MjE4ODk2ODY1ODQ1LC0wLjI3ODQwMzM3MTU3MjQ5NDUsMC4wMzA0MzQ3ODcyNzM0MDY5ODJdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NjIsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1NCwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjYzLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MTU2LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo2NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJtYXgiOlswLDAuMTM4ODk2MTIyNTc0ODA2MiwwLjI0NDk4MjUxMDgwNTEzXSwibWluIjpbLTAuMzY3NjE3NTE3NzA5NzMyMDYsLTAuMjIyNzIyNjc5Mzc2NjAyMTcsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo2NSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NjYsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxMTcsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjY3LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsIm1heCI6WzAsMC4xMzg4OTYxMjI1NzQ4MDYyLDAuMjQ0OTgyNTEwODA1MTNdLCJtaW4iOlstMC4zNjc2MTc1MTc3MDk3MzIwNiwtMC4yMjI3MjI2NzkzNzY2MDIxNywwXSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjY4LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo2OSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQyLCJtYXgiOlswLjE2NTIxNzM5OTU5NzE2Nzk3LC0wLjAxMzkxMzAzNTM5Mjc2MTIzLC0wLjAzNjA4NzcwNjY4NTA2NjIyXSwibWluIjpbLTAuMjU4NzkxMDI5NDUzMjc3NiwtMC4zMjE3MzkxMzcxNzI2OTksLTAuMTQ0Nzc5MTQ1NzE3NjIwODVdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NzAsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MiwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjcxLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MTIwLCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo3MiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQxLCJtYXgiOlswLjEzMjE3Mzg5NTgzNTg3NjQ2LDAsMF0sIm1pbiI6Wy0wLjIwNzAzMjgyOTUyMzA4NjU1LC0wLjI1NzM5MTI3Mzk3NTM3MjMsLTAuMTIxNDkwMzg5MTA4NjU3ODRdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NzMsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjc0LCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6OTAsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjc1LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDEsIm1heCI6WzAuMTI0MjQyMDY3MzM3MDM2MTMsMCwwXSwibWluIjpbLTAuMjA3MDMyODI5NTIzMDg2NTUsLTAuMjU3MzkxMjczOTc1MzcyMywtMC4xMjE0OTAzODkxMDg2NTc4NF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo3NiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQxLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NzcsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MiwibWF4IjpbMC4xNjUyMTczOTk1OTcxNjc5NywtMC4wMTM5MTMwMzUzOTI3NjEyMywwLjE0NDc3OTE0NTcxNzYyMDg1XSwibWluIjpbLTAuMjU4NzkxMDI5NDUzMjc3NiwtMC4zMjE3MzkxMzcxNzI2OTksMC4wMzYwODc3MDY2ODUwNjYyMl0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo3OCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQyLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NzksImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxMjAsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjgwLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDEsIm1heCI6WzAuMTMyMTczODk1ODM1ODc2NDYsMCwwLjEyMTQ5MDM4OTEwODY1Nzg0XSwibWluIjpbLTAuMjA3MDMyODI5NTIzMDg2NTUsLTAuMjU3MzkxMjczOTc1MzcyMywwXSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjgxLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDEsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo4MiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjkwLCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo4MywiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQxLCJtYXgiOlswLjEyNDI0MjA2NzMzNzAzNjEzLDAsMC4xMjE0OTAzODkxMDg2NTc4NF0sIm1pbiI6Wy0wLjIwNzAzMjgyOTUyMzA4NjU1LC0wLjI1NzM5MTI3Mzk3NTM3MjMsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo4NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQxLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6ODUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo2NSwibWF4IjpbMS4yOTA4MTAzNDY2MDMzOTM2LC0wLjEzMDE4OTU1MjkwMzE3NTM1LDAuMTA5MTI0NTU2MTgzODE1XSwibWluIjpbMS4xNjM4NTIwOTU2MDM5NDI5LC0wLjE0OTEwODQ4NDM4NzM5Nzc3LC0wLjEwOTEyNDU1NjE4MzgxNV0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo4NiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjY1LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6ODcsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo2NSwidHlwZSI6IlZFQzIifSx7ImJ1ZmZlclZpZXciOjg4LCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6Mjg4LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo4OSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJtYXgiOlswLjk1MTA1NjU5OTYxNzAwNDQsMSwxLjAwMDAwMDExOTIwOTI4OTZdLCJtaW4iOlstMC45NTEwNTY3MTg4MjYyOTQsLTEsLTEuMDAwMDAwMTE5MjA5Mjg5Nl0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo5MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6OTEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywidHlwZSI6IlZFQzIifSx7ImJ1ZmZlclZpZXciOjkyLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsIm1heCI6WzAuOTUxMDU2NTk5NjE3MDA0NCwxLDEuMDAwMDAwMTE5MjA5Mjg5Nl0sIm1pbiI6Wy0wLjk1MTA1NjcxODgyNjI5NCwtMSwtMS4wMDAwMDAxMTkyMDkyODk2XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjkzLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo5NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJ0eXBlIjoiVkVDMiJ9LHsiYnVmZmVyVmlldyI6OTUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MDgsIm1heCI6WzEuMDI1MjE3Mjk0NjkyOTkzMiwwLjQ2NTMwODQyNzgxMDY2ODk1LDAuMzA1Mjk1NDA3NzcyMDY0Ml0sIm1pbiI6Wy0xLjAzOTEzMDQ0OTI5NTA0NCwtMC40NjA3MzY5MzAzNzAzMzA4LC0wLjMwNTI5NTQwNzc3MjA2NDJdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6OTYsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MDgsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo5NywiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjIwMDQsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjk4LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6Mjg4LCJtYXgiOlswLjgzNDc4MjY2MDAwNzQ3NjgsMC40NTQ5MTQ5Mjc0ODI2MDUsMC4zMDE5NzA1MTE2NzQ4ODFdLCJtaW4iOlstMC45NDc4MjYwODc0NzQ4MjMsLTAuNDU5ODc3MTAzNTY3MTIzNCwtMC4zMDE5NzA1MTE2NzQ4ODFdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6OTksImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyODgsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxMDAsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50Ijo4NjQsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjEwMSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjIxNiwibWF4IjpbMC44MDg2OTU2MTQzMzc5MjExLDAuNDUwNjIxOTYyNTQ3MzAyMjUsMC4yOTkzMDg1Mzg0MzY4ODk2NV0sIm1pbiI6Wy0wLjkyNjA4Njk2MjIyMzA1MywtMC40NTg0ODM1NDY5NzIyNzQ4LC0wLjI5OTMwODUzODQzNjg4OTY1XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjEwMiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjIxNiwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjEwMywiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjg2NCwidHlwZSI6IlNDQUxBUiJ9XSwiYnVmZmVyVmlld3MiOlt7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6OTAwLCJieXRlT2Zmc2V0IjowLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6OTAwLCJieXRlT2Zmc2V0Ijo5MDAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1NzYsImJ5dGVPZmZzZXQiOjE4MDAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1ODgsImJ5dGVPZmZzZXQiOjIzNzYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1ODgsImJ5dGVPZmZzZXQiOjI5NjQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoyMTYsImJ5dGVPZmZzZXQiOjM1NTIsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1ODgsImJ5dGVPZmZzZXQiOjM3NjgsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1ODgsImJ5dGVPZmZzZXQiOjQzNTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MzYsImJ5dGVPZmZzZXQiOjQ5NDQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MzYsImJ5dGVPZmZzZXQiOjU4ODAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo0NTYsImJ5dGVPZmZzZXQiOjY4MTYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MjQsImJ5dGVPZmZzZXQiOjcyNzIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MjQsImJ5dGVPZmZzZXQiOjgxOTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjozNDIsImJ5dGVPZmZzZXQiOjkxMjAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MjQsImJ5dGVPZmZzZXQiOjk0NjQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MjQsImJ5dGVPZmZzZXQiOjEwMzg4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MTA0NCwiYnl0ZU9mZnNldCI6MTEzMTIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoxMDQ0LCJieXRlT2Zmc2V0IjoxMjM1NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjY3MiwiYnl0ZU9mZnNldCI6MTM0MDAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2ODQsImJ5dGVPZmZzZXQiOjE0MDcyLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6Njg0LCJieXRlT2Zmc2V0IjoxNDc1NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjI1MiwiYnl0ZU9mZnNldCI6MTU0NDAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2ODQsImJ5dGVPZmZzZXQiOjE1NjkyLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6Njg0LCJieXRlT2Zmc2V0IjoxNjM3NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjEwNDQsImJ5dGVPZmZzZXQiOjE3MDYwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MTA0NCwiYnl0ZU9mZnNldCI6MTgxMDQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2ODQsImJ5dGVPZmZzZXQiOjE5MTQ4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6Njg0LCJieXRlT2Zmc2V0IjoxOTgzMiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjY4NCwiYnl0ZU9mZnNldCI6MjA1MTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2ODQsImJ5dGVPZmZzZXQiOjIxMjAwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0IjoyMTg4NCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6MjI1MjAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo0MjQsImJ5dGVPZmZzZXQiOjIzMTU2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzYwLCJieXRlT2Zmc2V0IjoyMzU4MCwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6MjM5NDAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjI0NTc2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDI0LCJieXRlT2Zmc2V0IjoyNTIxMiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjM2MCwiYnl0ZU9mZnNldCI6MjU2MzYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjozMTIsImJ5dGVPZmZzZXQiOjI1OTk2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzEyLCJieXRlT2Zmc2V0IjoyNjMwOCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjIwOCwiYnl0ZU9mZnNldCI6MjY2MjAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoxNDQsImJ5dGVPZmZzZXQiOjI2ODI4LCJ0YXJnZXQiOjM0OTYzfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzEyLCJieXRlT2Zmc2V0IjoyNjk3MiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjMxMiwiYnl0ZU9mZnNldCI6MjcyODQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoyMDgsImJ5dGVPZmZzZXQiOjI3NTk2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0IjoyNzgwNCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6Mjg0NDAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo0MjQsImJ5dGVPZmZzZXQiOjI5MDc2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzYwLCJieXRlT2Zmc2V0IjoyOTUwMCwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6Mjk4NjAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjMwNDk2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDI0LCJieXRlT2Zmc2V0IjozMTEzMiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjM2MCwiYnl0ZU9mZnNldCI6MzE1NTYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2NDgsImJ5dGVPZmZzZXQiOjMxOTE2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjQ4LCJieXRlT2Zmc2V0IjozMjU2NCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjMxMiwiYnl0ZU9mZnNldCI6MzMyMTIsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjMzNTI0LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0IjozNDE2MCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjIzNCwiYnl0ZU9mZnNldCI6MzQ3OTYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjM1MDMyLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0IjozNTY2OCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjY0OCwiYnl0ZU9mZnNldCI6MzYzMDQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2NDgsImJ5dGVPZmZzZXQiOjM2OTUyLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzEyLCJieXRlT2Zmc2V0IjozNzYwMCwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6Mzc5MTIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjM4NTQ4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MjM0LCJieXRlT2Zmc2V0IjozOTE4NCwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6Mzk0MjAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjQwMDU2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NTA0LCJieXRlT2Zmc2V0Ijo0MDY5MiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjUwNCwiYnl0ZU9mZnNldCI6NDExOTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoyNDAsImJ5dGVPZmZzZXQiOjQxNzAwLCJ0YXJnZXQiOjM0OTYzfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDkyLCJieXRlT2Zmc2V0Ijo0MTk0MCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjQ5MiwiYnl0ZU9mZnNldCI6NDI0MzIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoxODAsImJ5dGVPZmZzZXQiOjQyOTI0LCJ0YXJnZXQiOjM0OTYzfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDkyLCJieXRlT2Zmc2V0Ijo0MzEwNCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjQ5MiwiYnl0ZU9mZnNldCI6NDM1OTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1MDQsImJ5dGVPZmZzZXQiOjQ0MDg4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NTA0LCJieXRlT2Zmc2V0Ijo0NDU5MiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjI0MCwiYnl0ZU9mZnNldCI6NDUwOTYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo0OTIsImJ5dGVPZmZzZXQiOjQ1MzM2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDkyLCJieXRlT2Zmc2V0Ijo0NTgyOCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjE4MCwiYnl0ZU9mZnNldCI6NDYzMjAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo0OTIsImJ5dGVPZmZzZXQiOjQ2NTAwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDkyLCJieXRlT2Zmc2V0Ijo0Njk5MiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjc4MCwiYnl0ZU9mZnNldCI6NDc0ODQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo3ODAsImJ5dGVPZmZzZXQiOjQ4MjY0LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NTIwLCJieXRlT2Zmc2V0Ijo0OTA0NCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjU3NiwiYnl0ZU9mZnNldCI6NDk1NjQsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjUwMTQwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0Ijo1MDc3NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjQyNCwiYnl0ZU9mZnNldCI6NTE0MTIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjUxODM2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0Ijo1MjQ3MiwidGFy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IwAgACMAIgAiACMAJQAiACUAJAAkACUAJwAkACcAJgAmACcAKQAmACkAKAAoACkAKwAoACsAKgAqACsALQAqAC0ALAAsAC0ALwAsAC8ALgAuAC8AMQAuADEAMAABADIAMwABADMAAwADADMANAADADQABQAFADQANQAFADUABwAHADUANgAHADYACQAJADYANwAJADcACwALADcAOAALADgADQANADgAOQANADkADwAPADkAOgAPADoAEQARADoAOwARADsAEwATADsAPAATADwAFQAVADwAPQAVAD0AFwAXAD0APgAXAD4AGQAZAD4APwAZAD8AGwAbAD8AQAAbAEAAHQAdAEAAQQAdAEEAHwAfAEEAQgAfAEIAIQAhAEIAQwAhAEMAIwAjAEMARAAjAEQAJQAlAEQARQAlAEUAJwAnAEUARgAnAEYAKQApAEYARwApAEcAKwArAEcASAArAEgALQAtAEgASQAtAEkALwAvAEkASgAvAEoAMQAAAAAAAAAAAAAAAIAe3Ai++CMEPduFsTvSvlO+nHFMPcIPtTsiCQ2+cDiCPAAAAADGNFq+KHnJPAAAAACGbRa+YK/wu9uFsTvGvGi+sDA6vMIPtTtCPBy+dDcFvQAAAAD+uHG+1BtOvQAAAADUdCC+1IZivduFsTvSQHi+0jyvvcIPtTsKCh2+9lCWvQAAAABi93K+lpDovQAAAACcYBm+ppe7vduFsTsGTW2+XR4RvsIPtTt6cg++mpHavQAAAADo712+3RQpvgAAAAD6IwS+hh/6vduFsTuecUy+0X1BvsIPtTugzeG9H2sJvgAAAACQrS6+E5xUvgAAAAB4sbW9iwQXvtuFsTscjgy+baZpvsIPtTsczoK9cY8fvgAAAACwYMq97d12vgAAAAAY5Sm9CYknvtuFsTucbYO9UJqBvsIPtTtA+6O8l9IovgAAAAAAtf28QJmCvgAAAAAAhmI63QoqvtuFsTsAPa860oqDvsIPtTsYga48lTQlvgAAAABs/gY9zZl/vgAAAAAc5Sk903QgvtuFsTuebYM900B4vsIPtTsAbno9+SAVvgAAAACGusE9QbpmvgAAAACM1Kc93wEJvtuFsTu61AE+O/lTvsIPtTtexcs9hi/xvQAAAABYoh0+25M6vgAAAAAY9+s9Yl7UvduFsTsEijY+BUkkvsIPtTtw0P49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DgATABIADgASAA0ADwAUABgADwAYABMAEQAWABUAEQAVABAAEgAXABYAEgAWABEAEwAYABcAEwAXABIAFAAZAB0AFAAdABgAFgAbABoAFgAaABUAFwAcABsAFwAbABYAGAAdABwAGAAcABcAGQAeACIAGQAiAB0AGwAgAB8AGwAfABoAHAAhACAAHAAgABsAHQAiACEAHQAhABwAHgAjACcAHgAnACIAIAAlACQAIAAkAB8AIQAmACUAIQAlACAAIgAnACYAIgAmACEAIwAoACwAIwAsACcAJQAqACkAJQApACQAJgArACoAJgAqACUAJwAsACsAJwArACYAKAAtADEAKAAxACwAKgAvAC4AKgAuACkAKwAwAC8AKwAvACoALAAxADAALAAwACsALQAyADYALQA2ADEALwA0ADMALwAzAC4AMAA1ADQAMAA0AC8AMQA2ADUAMQA1ADAAMgA3ADsAMgA7ADYANAA5ADgANAA4ADMANQA6ADkANQA5ADQANgA7ADoANgA6ADUANwA8AEAANwBAADsAOQA+AD0AOQA9ADgAOgA/AD4AOgA+ADkAOwBAAD8AOwA/ADoAAAAAAPMENb/zBDW/Dc3UPvMENT+echK/GHkWPwAAAAC9G0+/Dc3UPvMENb+echK/3CgsP/MENT+TwF++cXhzPwAAAAB7N56+3CgsP/MENb+TwF++3CgsP/MENT+NwF8+cnhzPwAAAAB5N54+3CgsP/MENb+NwF8+Dc3UPvMENT+dchI/GnkWPwAAAAC+G08/Dc3UPvMENb+dchI/AAAAAPMENT/yBDU/AACAMwAAAAABAIA/AAAAAPMENb/yBDU/AAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACADM3UvvMENT+dchI/GHkWvwAAAADAG08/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7MVrPznewL7NlvY8uMFtPwwxvb7BpWw+6LRnP9C7tr6uRMc+QqxaPyWJsL4VrBw/5Qk4P2TBqL5CqS0/KsUpP9/vob4wakA/L20YPz1Pkb5X31M/9mIBP2n3eb4W12Y/niDDPr8AUb53bHY/3g1tPpctEL49DH8/UHeLPbtDWL0AABEAEgAAABIAAQACABMAFAACABQAAwADABQAFQADABUABAAEABUAFgAEABYABQAGABcAGAAGABgABwAHABgAGQAHABkACAAIABkAGgAIABoACQAKABsAHAAKABwACwALABwAHQALAB0ADAAMAB0AHgAMAB4ADQANAB4AHwANAB8ADgAOAB8AIAAOACAADwAPACAAIQAPACEAEAARACIAIwARACMAEgATACQAJQATACUAFAAUACUAJgAUACYAFQAVACYAJwAVACcAFgAXACgAKQAXACkAGAAYACkAKgAYACoAGQAZACoAKwAZACsAGgAbACwALQAbAC0AHAAcAC0ALgAcAC4AHQAdAC4ALwAdAC8AHgAeAC8AMAAeADAAHwAfADAAMQAfADEAIAAgADEAMgAgADIAIQAiADMANAAiADQAIwAkADUANgAkADYAJQAlADYANwAlADcAJgAmADcAOAAmADgAJwAoADkAOgAoADoAKQApADoAOwApADsAKgAqADsAPAAqADwAKwAsAD0APgAsAD4ALQAtAD4APwAtAD8ALgAuAD8AQAAuAEAALwAvAEAAQQAvAEEAMAAwAEEAQgAwAEIAMQAxAEIAQwAxAEMAMgAzAEQARQAzAEUANAA1AEYARwA1AEcANgA2AEcASAA2AEgANwA3AEgASQA3AEkAOAA5AEoASwA5AEsAOgA6AEsATAA6AEwAOwA7AEwATQA7AE0APAA9AE4ATwA9AE8APgA+AE8AUAA+AFAAPwA/AFAAUQA/AFEAQABAAFEAUgBAAFIAQQBBAFIAUwBBAFMAQgBCAFMAVABCAFQAQwBEAFUAVgBEAFYARQBGAFcAWABGAFgARwBHAFgAWQBHAFkASABIAFkAWgBIAFoASQBKAFsAXABKAFwASwBLAFwAXQBLAF0ATABMAF0AXgBMAF4ATQBOAF8AYABOAGAATwBPAGAAYQBPAGEAUABQAGEAYgBQAGIAUQBRAGIAYwBRAGMAUgBSAGMAZABSAGQAUwBTAGQAZQBTAGUAVABVAGYAZwBVAGcAVgBXAGgAaQBXAGkAWABYAGkAagBYAGoAWQBZAGoAawBZAGsAWgBbAGwAbQBbAG0AXABcAG0AbgBcAG4AXQBdAG4AbwBdAG8AXgBfAHAAcQBfAHEAYABgAHEAcgBgAHIAYQBhAHIAcwBhAHMAYgBiAHMAdABiAHQAYwBjAHQAdQBjAHUAZABkAHUAdgBkAHYAZQBmAHcAeABmAHgAZwBoAHkAegBoAHoAaQBpAHoAewBpAHsAagBqAHsAfABqAHwAawBsAH0AfgBsAH4AbQBtAH4AfwBtAH8AbgBuAH8AgABuAIAAbwBwAIEAggBwAIIAcQBxAIIAgwBxAIMAcgByAIMAhAByAIQAcwBzAIQAhQBzAIUAdAB0AIUAhgB0AIYAdQB1AIYAhwB1AIcAdgB3AIgAiQB3AIkAeAB5AIoAiwB5AIsAegB6AIsAjAB6AIwAewB7AIwAjQB7AI0AfAB9AI4AjwB9AI8AfgB+AI8AkAB+AJAAfwB/AJAAkQB/AJEAgACBAJIAkwCBAJMAggCCAJMAlACCAJQAgwCDAJQAlQCDAJUAhACEAJUAlgCEAJYAhQCFAJYAlwCFAJcAhgCGAJcAmACGAJgAhwCIAJkAmgCIAJoAiQCKAJsAnACKAJwAiwCLAJwAnQCLAJ0AjACMAJ0AngCMAJ4AjQCOAJ8AoACOAKAAjwCPAKAAoQCPAKEAkACQAKEAogCQAKIAkQCSAKMApACSAKQAkwCTAKQApQCTAKUAlACUAKUApgCUAKYAlQCVAKYApwCVAKcAlgCWAKcAqACWAKgAlwCXAKgAqQCXAKkAmACZAKoAqwCZAKsAmgCbAKwArQCbAK0AnACcAK0ArgCcAK4AnQCdAK4ArwCdAK8AngCfALAAsQCfALEAoACgALEAsgCgALIAoQChALIAswChALMAogCjALQAtQCjALUApACkALUAtgCkALYApQClALYAtwClALcApgCmALcAuACmALgApwCnALgAuQCnALkAqACoALkAugCoALoAqQCqALsAvACqALwAqwCsAL0AvgCsAL4ArQCtAL4AvwCtAL8ArgCuAL8AwACuAMAArwCwAMEAwgCwAMIAsQCxAMIAwwCxAMMAsgCyAMMAxACyAMQAswC0AMUAxgC0AMYAtQC1AMYAxwC1AMcAtgC2AMcAyAC2AMgAtwC3AMgAyQC3AMkAuAC4AMkAygC4AMoAuQC5AMoAywC5AMsAugC7AMwAzQC7AM0AvAC9AM4AzwC9AM8AvgC+AM8A0AC+ANAAvwC/ANAA0QC/ANEAwADBANIA0wDBANMAwgDCANMA1ADCANQAwwDDANQA1QDDANUAxADFANYA1wDFANcAxgDGANcA2ADGANgAxwDHANgA2QDHANkAyADIANkA2gDIANoAyQDJANoA2wDJANsAygDKANsA3ADKANwAywDMAN0A3gDMAN4AzQDOAN8A4ADOAOAAzwDPAOAA4QDPAOEA0ADQAOEA4gDQAOIA0QDSAOMA5ADSAOQA0wDTAOQA5QDTAOUA1ADUAOUA5gDUAOYA1QDWAOcA6ADWAOgA1wDXAOgA6QDXAOkA2ADYAOkA6gDYAOoA2QDZAOoA6wDZAOsA2gDaAOsA7ADaAOwA2wDbAOwA7QDbAO0A3ADdAO4A7wDdAO8A3gDfAPAA8QDfAPEA4ADgAPEA8gDgAPIA4QDhAPIA8wDhAPMA4gDjAPQA9QDjAPUA5ADkAPUA9gDkAPYA5QDlAPYA9wDlAPcA5gDnAPgA+QDnAPkA6ADoAPkA+gDoAPoA6QDpAPoA+wDpAPsA6gDqAPsA/ADqAPwA6wDrAPwA/QDrAP0A7ADsAP0A/gDsAP4A7QDuAP8AAAHuAAAB7wDwAAEBAgHwAAIB8QDxAAIBAwHxAAMB8gDyAAMBBAHyAAQB8wD0AAUBBgH0AAYB9QD1AAYBBwH1AAcB9gD2AAcBCAH2AAgB9wD4AAkBCgH4AAoB+QD5AAoBCwH5AAsB+gD6AAsBDAH6AAwB+wD7AAwBDQH7AA0B/AD8AA0BDgH8AA4B/QD9AA4BDwH9AA8B/gD/ABABEQH/ABEBAAEBARIBEwEBARMBAgECARMBFAECARQBAwEDARQBFQEDARUBBAEFARYBFwEFARcBBgEGARcBGAEGARgBBwEHARgBGQEHARkBCAEJARoBGwEJARsBCgEKARsBHAEKARwBCwELARwBHQELAR0BDAEMAR0BHgEMAR4BDQENAR4BHwENAR8BDgEOAR8BIAEOASABDwEQASEBIgEQASIBEQESASMBJAESASQBEwETASQBJQETASUBFAEUASUBJgEUASYBFQEWAScBKAEWASgBFwEXASgBKQEXASkBGAEYASkBKgEYASoBGQEaASsBLAEaASwBGwEbASwBLQEbAS0BHAEcAS0BLgEcAS4BHQEdAS4BLwEdAS8BHgEeAS8BMAEeATABHwEfATABMQEfATEBIAEhATIBMwEhATMBIgEjATQBNQEjATUBJAEkATUBNgEkATYBJQElATYBNwElATcBJgEnATgBOQEnATkBKAEoATkBOgEoAToBKQEpAToBOwEpATsBKgErATwBPQErAT0BLAEsAT0BPgEsAT4BLQEtAT4BPwEtAT8BLgEuAT8BQAEuAUABLwEvAUABQQEvAUEBMAEwAUEBQgEwAUIBMQEyAUMBRAEyAUQBMwE0AUUBRgE0AUYBNQE1AUYBRwE1AUcBNgE2AUcBSAE2AUgBNwE4AUkBSgE4AUoBOQE5AUoBSwE5AUsBOgE6AUsBTAE6AUwBOwE8AU0BTgE8AU4BPQE9AU4BTwE9AU8BPgE+AU8BUAE+AVABPwE/AVABUQE/AVEBQAFAAVEBUgFAAVIBQQFBAVIBUwFBAVMBQgFDAVQBVQFDAVUBRAFFAVYBVwFFAVcBRgFGAVcBWAFGAVgBRwFHAVgBWQFHAVkBSAFJAVoBWwFJAVsBSgFKAVsBXAFKAVwBSwFLAVwBXQFLAV0BTAFNAV4BXwFNAV8BTgFOAV8BYAFOAWABTwFPAWABYQFPAWEBUAFQAWEBYgFQAWIBUQFRAWIBYwFRAWMBUgFSAWMBZAFSAWQBUwFUAWUBZgFUAWYBVQFWAWcBaAFWAWgBVwFXAWgBaQFXAWkBWAFYAWkBagFYAWoBWQFaAWsBbAFaAWwBWwFbAWwBbQFbAW0BXAFcAW0BbgFcAW4BXQFeAW8BcAFeAXABXwFfAXABcQFfAXEBYAFgAXEBcgFgAXIBYQFhAXIBcwFhAXMBYgFiAXMBdAFiAXQBYwFjAXQBdQFjAXUBZAFlAXYBdwFlAXcBZgFnAXgBeQFnAXkBaAFoAXkBegFoAXoBaQFpAXoBewFpAXsBagFrAXwBfQFrAX0BbAFsAX0BfgFsAX4BbQFtAX4BfwFtAX8BbgFvAYABgQFvAYEBcAFwAYEBggFwAYIBcQFxAYIBgwFxAYMBcgFyAYMBhAFyAYQBcwFzAYQBhQFzAYUBdAF0AYUBhgF0AYYBdQF2AYcBiAF2AYgBdwF4AYkBigF4AYoBeQF5AYoBiwF5AYsBegF6AYsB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eQBsAHkAbQBuAHoAewBuAHsAbwBwAHwAfQBwAH0AcQByAH4AfwByAH8AcwB0AIAAgQB0AIEAdQB2AIIAgwB2AIMAdwB4AIQAhQB4AIUAeQB6AIYAhwB6AIcAewB8AIgAiQB8AIkAfQB+AIoAiwB+AIsAfwCAAIwAjQCAAI0AgQCCAI4AjwCCAI8AgwCEAJAAkQCEAJEAhQCGAJIAkwCGAJMAhwCIAJQAlQCIAJUAiQCKAJYAlwCKAJcAiwCMAJgAmQCMAJkAjQCOAJoAmwCOAJsAjwCQAJwAnQCQAJ0AkQCSAJ4AnwCSAJ8AkwCUAKAAoQCUAKEAlQCWAKIAowCWAKMAlwCYAKQApQCYAKUAmQCaAKYApwCaAKcAmwCcAKgAqQCcAKkAnQCeAKoAqwCeAKsAnwCgAKwArQCgAK0AoQCiAK4ArwCiAK8AowCkALAAsQCkALEApQCmALIAswCmALMApwCoALQAtQCoALUAqQCqALYAtwCqALcAqwCsALgAuQCsALkArQCuALoAuwCuALsArwCwALwAvQCwAL0AsQCyAL4AvwCyAL8AswC0AMAAwQC0AMEAtQC2AMIAwwC2AMMAtwC4AMQAxQC4AMUAuQC6AMYAxwC6AMcAuwC8AMgAyQC8AMkAvQC+AMoAywC+AMsAvwDAAMwAzQDAAM0AwQDCAM4AzwDCAM8AwwDEANAA0QDEANEAxQDGANIA0wDGANMAxwDIANQA1QDIANUAyQDKANYA1wDKANcAywDMANgA2QDMANkAzQDOANoA2wDOANsAzwDQANwA3QDQAN0A0QDSAN4A3wDSAN8A0wDUAOAA4QDUAOEA1QDWAOIA4wDWAOMA1wDYAOQA5QDYAOUA2QDaAOYA5wDaAOcA2wDcAOgA6QDcAOkA3QDeAOoA6wDeAOsA3wDgAOwA7QDgAO0A4QDiAO4A7wDiAO8A4wDkAPAA8QDkAPEA5QDmAPIA8wDmAPMA5wDoAPQA9QDoAPUA6QDqAPYA9wDqAPcA6wDsAPgA+QDsAPkA7QDuAPoA+wDuAPsA7wDwAPwA/QDwAP0A8QDyAP4A/wDyAP8A8wD0AAABAQH0AAEB9QD2AAIBAwH2AAMB9wD4AAQBBQH4AAUB+QD6AAYBBwH6AAcB+wD8AAgBCQH8AAkB/QD+AAoBCwH+AAsB/wAAAQwBDQEAAQ0BAQECAQ4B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DgAEAA4ABQAGAA8AEAAGABAABwAHABAAEQAHABEACAAJABIAEwAJABMACgALABQAFQALABUADAAMABUAFgAMABYADQANABYAFwANABcADgAPABgAGQAPABkAEAAQABkAGgAQABoAEQASABsAHAASABwAEwAUAB0AHgAUAB4AFQAVAB4AHwAVAB8AFgAWAB8AIAAWACAAFwAYACEAIgAYACIAGQAZACIAIwAZACMAGgAbACQAJQAbACUAHAAdACYAJwAdACcAHgAeACcAKAAeACgAHwAfACgAKQAfACkAIAAhACoAKwAhACsAIgAiACsALAAiACwAIwAkAC0ALgAkAC4AJQAmAC8AMAAmADAAJwAnADAAMQAnADEAKAAoADEAMgAoADIAKQAqADMANAAqADQAKwArADQANQArADUALAAtADYANwAtADcALgAvADgAOQAvADkAMAAwADkAOgAwADoAMQAxADoAOwAxADsAMgAzADwAPQAzAD0ANAA0AD0APgA0AD4ANQA2AD8AQAA2AEAANwA4AEEAQgA4AEIAOQA5AEIAQwA5AEMAOgA6AEMARAA6AEQAOwA8AEUARgA8AEYAPQA9AEYARwA9AEcAPgA/AEgASQA/AEkAQABBAEoASwBBAEsAQgBCAEsATABCAEwAQwBDAEwATQBDAE0ARABFAE4ATwBFAE8ARgBGAE8AUABGAFAARwBIAFEAUgBIAFIASQBKAFMAVABKAFQASwBLAFQAVQBLAFUATABMAFUAVgBMAFYATQBOAFcAWABOAFgATwBPAFgAWQBPAFkAUABRAFoAWwBRAFsAUgBTAFwAXQBTAF0AVABUAF0AXgBUAF4AVQBVAF4AXwBVAF8AVgBXAGAAYQBXAGEAWABYAGEAYgBYAGIAWQBaAGMAZABaAGQAWwBcAGUAZgBcAGYAXQBdAGYAZwBdAGcAXgBeAGcAaABeAGgAXwBgAGkAagBgAGoAYQBhAGoAawBhAGsAYgBjAGwAbQBjAG0AZABlAG4AbwBlAG8AZgBmAG8AcABmAHAAZwBnAHAAcQBnAHEAaABpAHIAcwBpAHMAagBqAHMAdABqAHQAawBsAHUAdgBsAHYAbQBuAHcAeABuAHgAbwBvAHgAeQBvAHkAcABwAHkAegBwAHoAcQByAHsAfAByAHwAcwBzAHwAfQBzAH0AdAB1AH4AfwB1AH8AdgB3AIAAgQB3AIEAeAB4AIEAggB4AIIAeQB5AIIAgwB5AIMAegB7AIQAhQB7AIUAfAB8AIUAhgB8AIYAfQB+AIcAiAB+AIgAfwCAAIkAigCAAIoAgQCBAIoAiwCBAIsAggCCAIsAjACCAIwAgwCEAI0AjgCEAI4AhQCFAI4AjwCFAI8AhgCHAJAAkQCHAJEAiACJAJIAkwCJAJMAigCKAJMAlACKAJQAiwCLAJQAlQCLAJUAjACNAJYAlwCNAJcAjgCOAJcAmACOAJgAjwCQAJkAmgCQAJoAkQCSAJsAnACSAJwAkwCTAJwAnQCTAJ0AlACUAJ0AngCUAJ4AlQCWAJ8AoACWAKAAlwCXAKAAoQCXAKEAmACZAKIAowCZAKMAmgCbAKQApQCbAKUAnACcAKUApgCcAKYAnQCdAKYApwCdAKcAngCfAKgAqQCfAKkAoACgAKkAqgCgAKoAoQCiAKsArACiAKwAowCkAK0ArgCkAK4ApQClAK4ArwClAK8ApgCmAK8AsACmALAApwCoALEAsgCoALIAqQCpALIAswCpALMAqgCrALQAtQCrALUArACtALYAtwCtALcArgCuALcAuACuALgArwCvALgAuQCvALkAsACxALoAuwCxALsAsgCyALsAvACyALwAswC0AL0AvgC0AL4AtQC2AL8AwAC2AMAAtwC3AMAAwQC3AMEAuAC4AMEAwgC4AMIAuQC6AMMAxAC6AMQAuwC7AMQAxQC7AMUAvAC9AMYAxwC9AMcAvgC/AMgAyQC/AMkAwADAAMkAygDAAMoAwQDBAMoAywDBAMsAwgDDAMwAzQDDAM0AxADEAM0AzgDEAM4AxQDGAM8A0ADGANAAxwDIANEA0gDIANIAyQDJANIA0wDJANMAygDKANMA1ADKANQAywDMANUA1gDMANYAzQDNANYA1wDNANcAzgDPAAAAAQDPAAEA0ADRAAIAAwDRAAMA0gDSAAMABADSAAQA0wDTAAQABQDTAAUA1ADVAAYABwDVAAcA1gDWAAcACADWAAgA1wA=");var Nt=s=>document.querySelector(s),{sin:Ar,cos:Sf,PI:Tf,random:oi}=Math,Pa=new $s,Fi=new mt(2*Math.atan(.25)*180/Tf,1,16,60);Fi.position.z=20;var{scene:xf}=await new Ta().parseAsync(_f.buffer,""),Bi=P_();function P_(){let s=document.createElement("canvas"),e=s.getContext("webgl2",{antialias:!0,alpha:!1});if(!e){let t=document.createElement("p");throw t.textContent="Reef Count needs WebGL 2. Open it in a browser with graphics acceleration enabled.",document.body.replaceChildren(t),new Error("WebGL 2 unavailable")}return new ba({canvas:s,context:e,antialias:!0})}document.body.append(Bi.domElement);var[L_,Af]=await Promise.all(["reef.png","school.png"].map(s=>new Ai().loadAsync(s)));Af.colorSpace=dt;var wr=uf(Pa,Bi,hf,L_),zl=[],La=document.createElement("output");La.style.cssText="position:fixed;bottom:3px;left:6px;background:#06263ddd;color:white;font:12px monospace;border-radius:6px;padding:3px 7px;pointer-events:none";La.setAttribute("aria-live","off");document.body.append(La);var Ol=0,yf=performance.now(),wf={value:0},D_=new P(...rf());function U_(){let s=[],e=[],t=[],n=[],i=[],r=xf.children[0];r.updateMatrixWorld(!0);let o=r.matrixWorld.clone().invert();xf.traverse(u=>{if(!u.isMesh)return;let h=u.geometry.clone().applyMatrix4(new Pe().multiplyMatrices(o,u.matrixWorld)),f=u.parent.position,d=u.parent.name,g=d==="Caudal"?1:d.startsWith("Pectoral")?2:d.startsWith("Pelvic")?3:0,_=s.length/3;for(let A of h.index.array)i.push(_+A);let{position:m,normal:p}=h.attributes;for(let A=0;A<m.count;A++){s.push(m.getX(A),m.getY(A),m.getZ(A)),e.push(p.getX(A),p.getY(A),p.getZ(A));let{r:S,g:y,b:E}=u.material.color;t.push(S,y,E),n.push(f.x,f.z,g)}h.dispose()});let a=new gt;for(let[u,h]of Object.entries({position:s,normal:e,pigment:t,joint:n}))a.setAttribute(u,new Mt(h,3));a.setIndex(i),a.setAttribute("beat",new Yt(new Float32Array(10),1)),a.setAttribute("bend",new Yt(new Float32Array(10),1));let l=new wt({side:kt,uniforms:{tailSwing:{value:.63},sun:{value:D_},time:wf},vertexShader:`
 varying vec2 mapped;
 uniform float tailSwing;
 attribute vec3 pigment,joint;attribute float beat,bend;
 varying vec4 clip;varying vec3 n,p,albedo;varying float haze;
 void main(){
  mapped=uv;vec3 q=position,N=normal;albedo=pigment;
  float angle=0.;
  if(joint.z==1.)angle=tailSwing*sin(beat-.85);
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
 }`,fragmentShader:Sa+`
 varying vec2 mapped;
 uniform sampler2D markings;
 uniform bool textured,slender;
 uniform vec3 sun;uniform float time;
 varying vec4 clip;varying vec3 n,p,albedo;varying float haze;
 void main(){
  vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.);
  vec3 base=albedo;
  if(textured){
   vec4 texel=texture2D(markings,mapped);
   if(texel.a<.46) discard;
   base=texel.rgb;
  }
  vec3 c=base;
  float d=dot(N,sun);
  // A soft shadow wraps around the belly, with a little water bounce.
  float sky=smoothstep(-.22,.81,d);
  float back=smoothstep(-.36,.45,p.y);
  float ray=clamp(sunlight(.5+.5*clip.xy/clip.w),0.,1.);
  float light=sky*(.46+.54*back);
  c*=mix(vec3(.125,.158,.215),vec3(.88,.91,.95),light);
  c+=vec3(.006,.028,.043)*pow(1.-min(abs(N.z),1.),3.);
  // Restrict the brightest light to the curved shoulder, away from the fins.
  vec2 offset=(p.xy-vec2(.25,.39))*vec2(2.15,3.6);
  float shoulder=exp(-dot(offset,offset))*smoothstep(.28,.97,d);
  float key=light*(.16+ray);
  c+=key*(base*vec3(.83,.57,.24)+vec3(.13,.059,.009));
  c+=shoulder*(.24+ray*1.38)*vec3(1.,.68,.24)*smoothstep(.06,.52,base.r);
  vec2 underFin=(p.xy-vec2(.1,-.17))*vec2(3.9,7.);
  c*=1.-.38*exp(-dot(underFin,underFin))*(1.-smoothstep(.33,.43,abs(p.z)));
  if(textured){
   // Keep the pattern legible in shadow. Focus overhead light on the
   // round shoulder independently of the hue of the painted markings.
   float heightScale=slender?2.45:1.;
   float facing=smoothstep(.05,.88,d);
   vec2 delta=(vec2(p.x,p.y*heightScale)-vec2(.26,.38))*vec2(1.9,3.55);
   float focus=exp(-dot(delta,delta))*facing;
   float pigmentLight=smoothstep(.015,.28,max(max(base.r,base.g),base.b));
   c=mix(c,base,.085);
   c*=mix(.82,1.24,smoothstep(-.1,.91,d));
   c+=pigmentLight*focus*(.36+.68*ray)*vec3(1.,.84,.56);
  }
  c*=1.-.23*haze;
  gl_FragColor=vec4(mix(c,vec3(.008,.21,.29),.14*haze),1.);
  #include <colorspace_fragment>
 }`}),c=new bi(a,l,10);return c.frustumCulled=!1,c.instanceMatrix.setUsage(Fc),c}var tn=U_(),N_=tn.geometry,nn=null;Pa.add(tn);tn.material.uniforms.beams={value:wr.beams};var zi=new gt,Vl=new nt(new Float32Array(30),3),kl=new nt(new Float32Array(10),1);zi.setAttribute("position",Vl);zi.setAttribute("pulse",kl);var Hl=new Hn(zi,new wt({transparent:!0,depthWrite:!1,depthTest:!1,blending:hr,vertexShader:`attribute float pulse;varying float a;
 void main(){a=pulse;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 gl_PointSize=1.+a*33.;}`,fragmentShader:`varying float a;
 void main(){
  vec2 p=abs(gl_PointCoord*2.-1.);
  float r=length(p);
  float star=1.-smoothstep(.76,1.,r+13.*p.x*p.y);
  gl_FragColor=vec4(1.,.96,.77,a*(star+.46*exp(-5.*r*r)));
 }`}));Hl.frustumCulled=!1;Hl.renderOrder=3;Pa.add(Hl);var Fl=new P,Mr=new P,Bl=new P,vf=0;function O_(s,e){Mr.set(.36,nn?.name==="barracuda"?.14:.38,0).applyMatrix4(s.root.matrix),Bl.copy(Mr).project(Fi);let t=.5+.5*Bl.x,n=.5-.5*Bl.y,i=wr.beams.some(o=>Math.abs(t-o.x-n*o.y)<.53*o.z*(.72+.62*n));i&&!s.inBeam&&e>vf&&e-Gl*.001>.45&&(s.flash=e,vf=e+.86),s.inBeam=i;let r=(e-(s.flash??-1))/.3;i&&r>=0&&r<1&&(Vl.setXYZ(zi.drawRange.count,Mr.x,Mr.y,Mr.z),kl.setX(zi.drawRange.count++,Ar(Tf*r)*Math.min(1,Bi.domElement.height/1e3)))}var Ia=Array.from({length:10},()=>({root:new rt})),sn=0,Ra=0,Ca=0,Tr,Pn=[],Ef,Gl=0;function F_(s,e,t,n,i,r=!1){let o=e/10,a=s*.92/o,l=(n-t)/o,c=0,u=1;for(let g=1;g<=i;g++){let _=Math.min(a/Math.ceil(i/g)/4.35,l/g/(r?1.91:1.98));_>c&&(u=g,c=_)}let h=r?Math.min(c*.97,.78,84/o,s*.115/o):Math.min(c*.83,.58,62/o,s*.082/o),f=l/u,d=[];for(let g=0;g<u;g++){let _=Math.ceil((i-d.length)/(u-g)),m=a/_;for(let p=0;p<_;p++){let A=-7*((d.length*.61803399+.08)%1),S=m*(p-_/2)+(p===0?1.77:.97)*h,y=m*(p+1-_/2)-(p===_-1?1.77:.97)*h;d.push({size:h,z:A,upper:5-t/o,lower:5-n/o,x:(S+y)/2,y:5-t/o-f*(g+.5),range:(y-S)/2})}}return d}function B_(s,e){Fi.aspect=s/e,Fi.updateProjectionMatrix(),Fi.updateMatrixWorld()}function Wl(){B_(innerWidth,innerHeight),Bi.setPixelRatio(Math.min(devicePixelRatio,1.6)),Bi.setSize(innerWidth,innerHeight),wr.resize(innerWidth,innerHeight);let s=Math.max(Nt("header").getBoundingClientRect().bottom+8,innerHeight*.15),e=Math.min(Nt("footer").getBoundingClientRect().top-8,innerHeight*.78),t=F_(innerWidth,innerHeight,s,innerWidth<innerHeight?Math.min(e,Math.max(s+100,innerHeight*.57)):e,sn,nn?.name==="barracuda");zl.length=0;for(let n=0;n<sn;n++){Object.assign(Ia[n],t[n],{lower:5-10*e/innerHeight,trip:null,phase:n*4.31+.32,speed:Math.PI/(9.5+3.2*(n*.618%1)),forward:new P,bend:0,beat:n*7});let i=Ia[n],r=performance.now()*.001;i.root.position.copy(Er(i,r)),i.forward.copy(Er(i,r+.01)).sub(i.root.position).normalize(),i.root.rotation.set(0,Math.atan2(-i.forward.z,i.forward.x),0,"YZX")}}window.onresize=Wl;function Rf(s){let e=Math.min(.65*s.size,.32*s.range),t=1.16*s.speed/Math.PI;return{r:e,straight:s.range-e,turn:t,run:(1-t)/2}}function Er(s,e){let{r:t,straight:n,turn:i,run:r}=Rf(s),o=s.phase+e*s.speed,a=Math.floor(o/Math.PI),l=a%2===0?1:-1,c=o/Math.PI-a,u,h;if(c<r)u=n*c/r,h=t;else if(c>1-r)u=n*(1-c)/r,h=-t;else{let f=(c-r)/i,d=Math.min(1,n*i/(r*Math.PI*t)),g=Math.PI*f*(d+(1-d)*f*(3-2*f));u=n+t*Ar(g),h=t*Sf(g)}return new P(s.x+l*u,s.y+s.size*(.055*l*h/t+.036*Ar(o*2)),s.z+l*h)}function z_(s,e,t){let{straight:n,run:i}=Rf(s),r=Rn.clamp((e.x-s.x)/n,-1,1);return(r>0?Math.PI:0)-Math.abs(r)*i*Math.PI-s.speed*t}function bf(s){return{x:s.x,y:s.y,range:s.range}}function Ln(s,e){return Math.hypot(e.x-s.x,e.y-s.y)}function V_(s,e,t){let n=e.reduce((a,l)=>Ln(t,a)<=Ln(t,l)?a:l);if(n===s)return[s];let i=[s],r=s;for(;r!==n;){let a=n,l=Ln(r,n);for(let c of e)Ln(c,n)>=l||Ln(r,c)>=Ln(r,a)||Ln(r,c)+Ln(c,n)<=l*1.24&&(a=c);i.push(a),r=a}let o=bf(n);for(let a=i.length-1;a>0;a--)Object.assign(i[a],bf(i[a-1]));return Object.assign(s,o),i}function k_(s){let e=s.root.position.clone(),t=5*innerWidth/innerHeight,n=s.size*20/(20-e.z),i=t-1.94*n,r=s.upper-1.85*n,o=s.lower+1.85*n;return new P(e.x>0?-i:i,e.y>(r+o)*.5?o:r,s.z)}function H_(s,e,t){let n=!!t,i=s.root.position.clone(),r=5*innerWidth/innerHeight,o=s.size*20/(20-i.z),a=t??new P(s.x,s.y,s.z),l=a.clone().sub(i).normalize(),u=new P(-l.y*.23,l.x*.23,i.z<-3?1:-1).normalize().multiplyScalar(.92*s.size),h=n?.87:0,f=n?h+Math.min(1.45,.64+.21*Ln(a,s)):Math.min(2.05,1.1+.13*Ln(i,s));n&&(s.phase=z_(s,a,e+f));let d=Er(s,e+f),g=Er(s,e+f+.01).sub(d).multiplyScalar((f-h)/.03),_=s.forward.clone().multiplyScalar(1.12*s.size),m=i.clone().add(_);s.forward.dot(l)<-.15&&(m.z+=Math.sign(-i.z-.4)*1.55*s.size),m.x=Rn.clamp(m.x,-r+1.8*o,r-1.8*o),m.y=Rn.clamp(m.y,s.lower+1.07*o,s.upper-1.07*o);let p=n?new ms(i,m,a.clone().sub(u),a):null,A=n?a.clone().addScaledVector(u,(f-h)/h):m;n||(A.z+=s.size*(s.z<-3?1:-1));let S=new ms(n?a:i,A,d.clone().sub(g),d);s.trip={t:e,split:h,duration:f,outbound:p,inbound:S,nextPuff:.1}}function Sr(s,e){let t=s.trip;if(!t||e>=t.t+t.duration)return Er(s,e);let n=Math.max(0,e-t.t);return n<t.split?t.outbound.getPoint(n/t.split):t.inbound.getPoint((n-t.split)/(t.duration-t.split))}function G_(s,e,t){let n=s.trip,i=n?e-n.t:1/0;n&&i>=n.duration&&(s.trip=null);let r=s.root.position;r.copy(Sr(s,e));let o=Sr(s,e+.06).sub(Sr(s,e-.045)).normalize(),a=Sr(s,e+.24).sub(Sr(s,e+.06)).normalize(),l=Math.atan2(-o.z,o.x),c=g=>Math.atan2(Ar(g),Sf(g)),u=s.root.rotation.y+c(l-s.root.rotation.y)*(1-Math.exp(-t*19)),h=Math.atan2(o.y,Math.hypot(o.x,o.z)),f=s.trip?h:.05*Math.tanh(13*h);s.root.rotation.set(.04*Ar(e*2+s.phase),u,Rn.lerp(s.root.rotation.z,f,1-Math.exp(-t*17)),"YZX"),s.forward.copy(o);let d=Rn.clamp(c(Math.atan2(-a.z,a.x)-u)*.55,-.72,.72);if(s.bend=Rn.lerp(s.bend,d,1-Math.exp(-t*14)),n&&i>=n.nextPuff&&i<n.split){n.nextPuff=i+.039;let g=1.29*s.size*20/(20-r.z);zl.push({x:r.x-o.x*g,y:r.y-o.y*g+s.size*(oi()-.5)*.32,t:e,r:.004+oi()*.007,speed:.38+.55*oi()})}s.beat+=t*(nn?.rate??1)*(6+(n&&n.outbound?18*Math.exp(-i*2.7):n?3:0))}window.addEventListener("pointerdown",s=>{if(s.target.closest("button,header,footer"))return;let e=(s.clientX-innerWidth*.5)*10/innerHeight,t=5-s.clientY*10/innerHeight,n=Ia.slice(0,sn),i=n.slice().sort((a,l)=>l.root.position.z-a.root.position.z).find(a=>{let l=a.root.position,c=a.size*20/(20-l.z),u=220/innerHeight;return((e-l.x)/Math.max(u,c*1.51+.09))**2+((t-l.y)/Math.max(u,c*.64+.09))**2<=1});if(!i)return;let r=performance.now()*.001,o=k_(i);for(let a of V_(i,n,o))H_(a,r,a===i?o:null);q_(i.z)});var Mf=0;function W_(s){let e=Math.max(0,Math.min(.08,(s-Mf)*.001));Mf=s;let t=s*.001;wf.value=t,wr.draw(t,zl),zi.setDrawRange(0,0),Ia.slice(0,sn).forEach((i,r)=>{let{root:o,size:a}=i;G_(i,t,e),o.scale.setScalar(a*Math.min(1,Math.max(.1,(s-Gl)/390+.15))),o.updateMatrix();let l=(20-o.position.z)/20;o.matrix.elements[12]*=l,o.matrix.elements[13]*=l,O_(i,t),t>=(i.nextBreath??0)&&(i.nextBreath&&!i.trip&&(Fl.set(nn?1.1:1.43,-.08,0).applyMatrix4(o.matrix).project(Fi),wr.bubble(.5+.5*Fl.x,.5+.5*Fl.y,t)),i.nextBreath=t+2+oi()*(4+sn)),tn.setMatrixAt(r,o.matrix),tn.geometry.attributes.beat.setX(r,i.beat),tn.geometry.attributes.bend.setX(r,i.bend)}),tn.count=sn,tn.instanceMatrix.needsUpdate=!0,tn.geometry.attributes.beat.needsUpdate=!0,tn.geometry.attributes.bend.needsUpdate=!0,zi.drawRange.count&&(Vl.needsUpdate=kl.needsUpdate=!0),Bi.render(Pa,Fi),Ol++;let n=s-yf;n>=1e3&&(La.textContent=Math.round(Ol*1e3/n)+" FPS",Ol=0,yf=s)}var X_={reef:{score:"tide.mp3"}},Rr=new Audio(X_.reef.score);Rr.loop=!0;Rr.volume=.36;function Cf(s){try{let e=localStorage.getItem("reef."+s);return e===null?s==="sound":e==="true"}catch{return s==="sound"}}function Da(s,e){let t=Nt("#"+s);t.setAttribute("aria-pressed",String(e)),t.title=t.getAttribute("aria-label")+(e?" on":" off");try{localStorage.setItem("reef."+s,String(e))}catch{}}var it,ai=Cf("sound"),Oi=Cf("music");function If(){Da("sound",ai),Nt("#waves").setAttribute("d",ai?"M15 8Q19 12 15 16M18 5Q25 12 18 19":"M15 9L22 16M22 9L15 16")}function Pf(){Oi&&Rr.paused&&Rr.play().catch(s=>{s.name==="NotSupportedError"&&(Oi=!1,Da("music",!1))})}If();Da("music",Oi);document.addEventListener("click",s=>{s.target.closest("#music")||Pf()},!0);Nt("#music").onclick=()=>{Oi=!Oi,Da("music",Oi),Oi?Pf():Rr.pause()};var wa;function q_(s){if(!ai||!window.AudioContext)return;if(it??=new AudioContext,it.resume(),!wa){wa=it.createBuffer(1,Math.ceil(it.sampleRate*.39),it.sampleRate);let o=wa.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=oi()*2-1}let e=it.currentTime,t=.98+.03*s,n=it.createBufferSource(),i=it.createBiquadFilter(),r=it.createGain();n.buffer=wa,i.type="bandpass",i.Q.value=.85,i.frequency.setValueAtTime(420,e),i.frequency.exponentialRampToValueAtTime(1550,e+.073),i.frequency.exponentialRampToValueAtTime(235,e+.36),r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(.28*t,e+.049),r.gain.exponentialRampToValueAtTime(1e-4,e+.365),n.connect(i).connect(r).connect(it.destination),n.start(e);for(let[o,a,l]of[[0,340,.068],[.082,570,.044],[.185,810,.024]]){let c=e+o,u=it.createOscillator(),h=it.createGain(),f=a*(.93+oi()*.14);u.frequency.setValueAtTime(f,c),u.frequency.exponentialRampToValueAtTime(f*1.84,c+.058),h.gain.setValueAtTime(0,c),h.gain.linearRampToValueAtTime(l*t,c+.006),h.gain.exponentialRampToValueAtTime(1e-4,c+.108),u.connect(h).connect(it.destination),u.start(c),u.stop(c+.11)}}function Y_(){if(!(!ai||!window.AudioContext)){it??=new AudioContext,it.resume();for(let[s,e,t]of[[0,305,213],[.145,217,115]]){let n=it.currentTime+s,i=it.createOscillator(),r=it.createGain();i.type="triangle",i.frequency.setValueAtTime(e,n),i.frequency.exponentialRampToValueAtTime(t,n+.16),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.13,n+.009),r.gain.exponentialRampToValueAtTime(.001,n+.205),i.connect(r).connect(it.destination),i.start(n),i.stop(n+.21)}}}function Lf(s,e=0){if(!ai)return;it??=new AudioContext,it.resume();let t=it.currentTime+e,n=it.createOscillator(),i=it.createGain();n.frequency.setValueAtTime(s,t),n.frequency.exponentialRampToValueAtTime(s*1.65,t+.11),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.08,t+.012),i.gain.exponentialRampToValueAtTime(.001,t+.19),n.connect(i).connect(it.destination),n.start(t),n.stop(t+.21)}Nt("#sound").onclick=()=>{ai=!ai,If(),ai?Lf(480):it?.suspend()};var Cr=Nt("#pad"),Xl=Nt("#next"),Df=Nt("h1"),Ir=Nt("#over"),Z_=vr.map((s,e)=>sf(e)),Cs=tn.material.uniforms;Cs.markings={value:Af};Cs.textured={value:!1};Cs.slender={value:!1};var Ea=-1;function $_(){let s=Math.floor(oi()*(vr.length+(Ea<0?1:0)));Ea>=0&&s>=Ea&&s++,Ea=s,nn=vr[s]??null,tn.geometry=Z_[s]??N_,Cs.textured.value=!!nn,Cs.slender.value=nn?.name==="barracuda",Cs.tailSwing.value=nn?.tail??.63}function Pr(){if(Ca=0,clearTimeout(Ef),Tr=!1,Gl=performance.now(),!Pn.length){Pn=Array.from({length:10},(s,e)=>e+1);for(let s=9;s;s--){let e=Math.floor(oi()*(s+1));[Pn[s],Pn[e]]=[Pn[e],Pn[s]]}Pn[9]===sn&&Pn.reverse()}sn=Pn.pop(),Xl.hidden=!0,Cr.hidden=!1;for(let s of Cr.children)s.disabled=!1;$_(),Df.textContent="How many "+(nn?.plural??"clownfish")+"?",Wl()}function K_(s,e){if(!(Tr||e.disabled)){if(s!==sn){if(e.disabled=!0,Ca++,Y_(),Ca<3)return;Tr=!0,Nt("#result").textContent="Answer: "+sn+" \xB7 "+Ra+(Ra===1?" star":" stars"),Ir.showModal();return}Tr=!0,Cr.hidden=!0,Xl.hidden=!1,Df.textContent="Yes! "+sn+" "+(nn?sn===1?nn.name:nn.plural:"clownfish")+"!",Ca||(Nt("#stars").textContent=++Ra),[430,620,880].forEach((t,n)=>Lf(t,.13*n)),Ef=setTimeout(Pr,4200)}}for(let s=1;s<=10;s++){let e=document.createElement("button");e.textContent=s,e.onclick=()=>K_(s,e),Cr.append(e)}Xl.onclick=Pr;function J_(){Ir.open&&Ir.close(),Nt("#stars").textContent=Ra=0,Pn=[],Pr()}Ir.oncancel=s=>s.preventDefault();Nt("#again").onclick=Nt("#reset").onclick=J_;window.onkeydown=s=>{s.repeat||Ir.open||(/^\d$/.test(s.key)&&Cr.children[(+s.key||10)-1].click(),Tr&&s.key==="Enter"&&(s.preventDefault(),Pr()))};document.fonts.ready.then(Wl);Pr();Bi.setAnimationLoop(W_);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
