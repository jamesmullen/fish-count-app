var Qh=Uint8Array.fromBase64||(()=>{for(var i=new Uint8Array(128),e=0;e<64;e++)i[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var n=t.length,s=new Uint8Array((n-(t[n-1]=="=")-(t[n-2]=="="))*3/4|0),r=0,o=0;r<n;){var a=i[t.charCodeAt(r++)],l=i[t.charCodeAt(r++)],c=i[t.charCodeAt(r++)],u=i[t.charCodeAt(r++)];s[o++]=a<<2|l>>4,s[o++]=l<<4|c>>2,s[o++]=c<<6|u}return s}})();var kf=0,fu=1,Hf=2;var du=1,Gf=2,Gn=3,wn=0,Xt=1,wt=2,ui=0,qi=1,cs=2,pu=3,mu=4,Xa=5,Si=100,Wf=101,Xf=102,qf=103,Yf=104,Zf=200,qa=201,$f=202,Kf=203,Gs=204,Yi=205,Jf=206,jf=207,Qf=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,Ya=0,Za=1,$a=2,Zi=3,rr=4,Ka=5,Ja=6,ja=7,Qa=0,od=1,ad=2,hi=0,cd=1,ld=2,ud=3,hd=4,fd=5,dd=6,pd=7,Jl="attached",md="detached",gu=300,ls=301,us=302,ec=303,tc=304,wo=306,Ti=1e3,Un=1001,Ws=1002,Dt=1003,nc=1004;var hs=1005;var Gt=1006,or=1007;var En=1008;var Rn=1009,xu=1010,_u=1011,ar=1012,ic=1013,Ri=1014,gn=1015,cr=1016,sc=1017,rc=1018,lr=1020,yu=35902,vu=35899,bu=1021,Mu=1022,cn=1023,Xs=1026,ur=1027,oc=1028,ac=1029,Su=1030,cc=1031;var lc=1033,Ao=33776,Eo=33777,Ro=33778,Co=33779,uc=35840,hc=35841,fc=35842,dc=35843,pc=36196,mc=37492,gc=37496,xc=37808,_c=37809,yc=37810,vc=37811,bc=37812,Mc=37813,Sc=37814,Tc=37815,wc=37816,Ac=37817,Ec=37818,Rc=37819,Cc=37820,Ic=37821,Pc=36492,Lc=36494,Dc=36495,Uc=36283,Nc=36284,Oc=36285,Fc=36286;var $i=2300,Ki=2301,Ma=2302,jl=2400,Ql=2401,eu=2402,gd=2500;var Tu=0,Io=1,hr=2,xd=3200,_d=3201;var Bc=0,yd=1,Cn="",bt="srgb",Ut="srgb-linear",Vr="linear",at="srgb";var Xi=7680;var tu=519,vd=512,bd=513,Md=514,wu=515,Sd=516,Td=517,wd=518,Ad=519,Sa=35044,zc=35048;var Po="300 es",Tn=2e3,kr=2001;var ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ef=1234567,Or=Math.PI/180,Ji=180/Math.PI;function dn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Au(i,e){return(i%e+e)%e}function dm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pm(i,e,t){return i!==e?(t-i)/(e-i):0}function Fr(i,e,t){return(1-t)*i+t*e}function mm(i,e,t,n){return Fr(i,e,1-Math.exp(-t*n))}function gm(i,e=1){return e-Math.abs(Au(i,e*2)-e)}function xm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ym(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vm(i,e){return i+Math.random()*(e-i)}function bm(i){return i*(.5-Math.random())}function Mm(i){i!==void 0&&(ef=i);let e=ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sm(i){return i*Or}function Tm(i){return i*Ji}function wm(i){return(i&i-1)===0&&i!==0}function Am(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Em(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Tt={DEG2RAD:Or,RAD2DEG:Ji,generateUUID:dn,clamp:$e,euclideanModulo:Au,mapLinear:dm,inverseLerp:pm,lerp:Fr,damp:mm,pingpong:gm,smoothstep:xm,smootherstep:_m,randInt:ym,randFloat:vm,randFloatSpread:bm,seededRandom:Mm,degToRad:Sm,radToDeg:Tm,isPowerOfTwo:wm,ceilPowerOfTwo:Am,floorPowerOfTwo:Em,setQuaternionFromProperEuler:Rm,normalize:ot,denormalize:Sn},ie=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*x,v=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let A=Math.sqrt(b),w=Math.atan2(A,p*v);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}let _=a*v;if(l=l*m+f*_,c=c*m+d*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bl.copy(this).projectOnVector(e),this.sub(bl)}reflect(e){return this.sub(bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new L,tf=new pn,Xe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],b=s[4],_=s[7],A=s[2],w=s[5],E=s[8];return r[0]=o*x+a*v+l*A,r[3]=o*m+a*b+l*w,r[6]=o*p+a*_+l*E,r[1]=c*x+u*v+h*A,r[4]=c*m+u*b+h*w,r[7]=c*p+u*_+h*E,r[2]=f*x+d*v+g*A,r[5]=f*m+d*b+g*w,r[8]=f*p+d*_+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ml.makeScale(e,t)),this}rotate(e){return this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new Xe;function Eu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=qs("canvas");return i.style.display="block",i}var nf={};function Ys(i){i in nf||(nf[i]=!0,console.warn(i))}function Rd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var sf=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cm(){let i={enabled:!0,workingColorSpace:Ut,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===at&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ut]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:at,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var tt=Cm();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,Ta=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=qs("canvas")),Rs.width=e.width,Rs.height=e.height;let s=Rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Im=0,Zs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sl(s[o].image)):r.push(Sl(s[o]))}else r=Sl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pm=0,Tl=new L,Pt=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=Gt,o=En,a=cn,l=Rn,c=i.DEFAULT_ANISOTROPY,u=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=dn(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ti:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case Ws:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ti:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case Ws:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=gu;Pt.DEFAULT_ANISOTROPY=1;var nt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(d+1)/2,A=(p+1)/2,w=(u+f)/4,E=(h+x)/4,I=(g+m)/4;return b>_&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=E/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=I/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=E/r,s=I/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wa=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Pt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends wa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),Ko.subVectors(this.max,Er),Cs.subVectors(e.a,Er),Is.subVectors(e.b,Er),Ps.subVectors(e.c,Er),gi.subVectors(Is,Cs),xi.subVectors(Ps,Is),ki.subVectors(Cs,Ps);let t=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-ki.z,ki.y,gi.z,0,-gi.x,xi.z,0,-xi.x,ki.z,0,-ki.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-ki.y,ki.x,0];return!wl(t,Cs,Is,Ps,Ko)||(t=[1,0,0,0,1,0,0,0,1],!wl(t,Cs,Is,Ps,Ko))?!1:(Jo.crossVectors(gi,xi),t=[Jo.x,Jo.y,Jo.z],wl(t,Cs,Is,Ps,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new L,new L,new L,new L,new L,new L,new L,new L],vn=new L,$o=new sn,Cs=new L,Is=new L,Ps=new L,gi=new L,xi=new L,ki=new L,Er=new L,Ko=new L,Jo=new L,Hi=new L;function wl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hi.fromArray(i,r);let a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=e.dot(Hi),c=t.dot(Hi),u=n.dot(Hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Lm=new sn,Rr=new L,Al=new L,Zt=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(Al)),this.expandByPoint(Rr.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qn=new L,El=new L,jo=new L,_i=new L,Rl=new L,Qo=new L,Cl=new L,ji=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){El.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(El);let r=e.distanceTo(t)*.5,o=-this.direction.dot(jo),a=_i.dot(this.direction),l=-_i.dot(jo),c=_i.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(El).addScaledVector(jo,f),d}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,s,r){Rl.subVectors(t,e),Qo.subVectors(n,e),Cl.crossVectors(Rl,Qo);let o=this.direction.dot(Cl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,e);let l=a*this.direction.dot(Qo.crossVectors(_i,Qo));if(l<0)return null;let c=a*this.direction.dot(Rl.cross(_i));if(c<0||l+c>o)return null;let u=-a*_i.dot(Cl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,g,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dm,e,Um)}lookAt(e,t,n){let s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),yi.crossVectors(n,tn),yi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),yi.crossVectors(n,tn)),yi.normalize(),ea.crossVectors(tn,yi),s[0]=yi.x,s[4]=ea.x,s[8]=tn.x,s[1]=yi.y,s[5]=ea.y,s[9]=tn.y,s[2]=yi.z,s[6]=ea.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],b=n[7],_=n[11],A=n[15],w=s[0],E=s[4],I=s[8],S=s[12],M=s[1],P=s[5],U=s[9],B=s[13],H=s[2],X=s[6],G=s[10],ne=s[14],W=s[3],he=s[7],me=s[11],_e=s[15];return r[0]=o*w+a*M+l*H+c*W,r[4]=o*E+a*P+l*X+c*he,r[8]=o*I+a*U+l*G+c*me,r[12]=o*S+a*B+l*ne+c*_e,r[1]=u*w+h*M+f*H+d*W,r[5]=u*E+h*P+f*X+d*he,r[9]=u*I+h*U+f*G+d*me,r[13]=u*S+h*B+f*ne+d*_e,r[2]=g*w+x*M+m*H+p*W,r[6]=g*E+x*P+m*X+p*he,r[10]=g*I+x*U+m*G+p*me,r[14]=g*S+x*B+m*ne+p*_e,r[3]=v*w+b*M+_*H+A*W,r[7]=v*E+b*P+_*X+A*he,r[11]=v*I+b*U+_*G+A*me,r[15]=v*S+b*B+_*ne+A*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+m*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*f+s*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=h*m*c-x*f*c+x*l*d-a*m*d-h*l*p+a*f*p,b=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,_=u*x*c-g*h*c+g*a*d-o*x*d-u*a*p+o*h*p,A=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,w=t*v+n*b+s*_+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=v*E,e[1]=(x*f*r-h*m*r-x*s*d+n*m*d+h*s*p-n*f*p)*E,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*E,e[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*d-n*l*d)*E,e[4]=b*E,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*E,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*E,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*d+t*l*d)*E,e[8]=_*E,e[9]=(g*h*r-u*x*r-g*n*d+t*x*d+u*n*p-t*h*p)*E,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*E,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*E,e[12]=A*E,e[13]=(u*x*s-g*h*s+g*n*f-t*x*f-u*n*m+t*h*m)*E,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*E,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,v=l*c,b=l*u,_=l*h,A=n.x,w=n.y,E=n.z;return s[0]=(1-(x+p))*A,s[1]=(d+_)*A,s[2]=(g-b)*A,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+b)*E,s[9]=(m-v)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),a=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bn.copy(this);let c=1/r,u=1/o,h=1/a;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,t.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Tn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Tn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===kr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Tn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Tn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===kr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new L,bn=new Ge,Dm=new L(0,0,0),Um=new L(1,1,1),yi=new L,ea=new L,tn=new L,of=new Ge,af=new pn,mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return of.makeRotationFromQuaternion(e),this.setFromRotationMatrix(of,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return af.setFromEuler(this),this.setFromQuaternion(af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nm=0,cf=new L,Ds=new pn,ei=new Ge,ta=new L,Cr=new L,Om=new L,Fm=new pn,lf=new L(1,0,0),uf=new L(0,1,0),hf=new L(0,0,1),ff={type:"added"},Bm={type:"removed"},Us={type:"childadded",child:null},Il={type:"childremoved",child:null},dt=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new mn,n=new pn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Xe}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(lf,e)}rotateY(e){return this.rotateOnAxis(uf,e)}rotateZ(e){return this.rotateOnAxis(hf,e)}translateOnAxis(e,t){return cf.copy(e).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lf,e)}translateY(e){return this.translateOnAxis(uf,e)}translateZ(e){return this.translateOnAxis(hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ta.copy(e):ta.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Cr,ta,this.up):ei.lookAt(ta,Cr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(ei),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ff),Us.child=e,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bm),Il.child=e,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ff),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,Om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};dt.DEFAULT_UP=new L(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new L,ti=new L,Pl=new L,ni=new L,Ns=new L,Os=new L,df=new L,Ll=new L,Dl=new L,Ul=new L,Nl=new nt,Ol=new nt,Fl=new nt,Mi=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),ti.subVectors(n,t),Pl.subVectors(e,t);let o=Mn.dot(Mn),a=Mn.dot(ti),l=Mn.dot(Pl),c=ti.dot(ti),u=ti.dot(Pl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Nl.setScalar(0),Ol.setScalar(0),Fl.setScalar(0),Nl.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,n),Fl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Nl,r.x),o.addScaledVector(Ol,r.y),o.addScaledVector(Fl,r.z),o}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),ti.subVectors(e,t),Mn.cross(ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Mn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ns.subVectors(s,n),Os.subVectors(r,n),Ll.subVectors(e,n);let l=Ns.dot(Ll),c=Os.dot(Ll);if(l<=0&&c<=0)return t.copy(n);Dl.subVectors(e,s);let u=Ns.dot(Dl),h=Os.dot(Dl);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ns,o);Ul.subVectors(e,r);let d=Ns.dot(Ul),g=Os.dot(Ul);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Os,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return df.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(df,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Ns,o).addScaledVector(Os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},na={h:0,s:0,l:0};function Bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=Au(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Bl(o,r,e+1/3),this.g=Bl(o,r,e),this.b=Bl(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Cd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return tt.workingToColorSpace(Bt.copy(this),e),Math.round($e(Bt.r*255,0,255))*65536+Math.round($e(Bt.g*255,0,255))*256+Math.round($e(Bt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Bt.copy(this),t);let n=Bt.r,s=Bt.g,r=Bt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=bt){tt.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,s=Bt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(na);let n=Fr(vi.h,na.h,t),s=Fr(vi.s,na.s,t),r=Fr(vi.l,na.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new Ne;Ne.NAMES=Cd;var zm=0,Wt=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=dn(),this.name="",this.type="Material",this.blending=qi,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gs,this.blendDst=Yi,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gs&&(n.blendSrc=this.blendSrc),this.blendDst!==Yi&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rn=class extends Wt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mt=new L,ia=new ie,Vm=0,lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sa,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix3(e),this.setXY(t,ia.x,ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sa&&(e.usage=this.usage),e}};var Wr=class extends lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xr=class extends lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},km=0,fn=new Ge,zl=new dt,Fs=new L,nn=new sn,Ir=new sn,It=new L,st=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eu(e)?Xr:Wr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(nn.min,Ir.min),nn.expandByPoint(It),It.addVectors(nn.max,Ir.max),nn.expandByPoint(It)):(nn.expandByPoint(Ir.min),nn.expandByPoint(Ir.max))}nn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)It.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(It));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)It.fromBufferAttribute(a,c),l&&(Fs.fromBufferAttribute(e,c),It.add(Fs)),s=Math.max(s,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new lt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new L,l[I]=new L;let c=new L,u=new L,h=new L,f=new ie,d=new ie,g=new ie,x=new L,m=new L;function p(I,S,M){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),a[I].add(x),a[S].add(x),a[M].add(x),l[I].add(m),l[S].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,S=v.length;I<S;++I){let M=v[I],P=M.start,U=M.count;for(let B=P,H=P+U;B<H;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let b=new L,_=new L,A=new L,w=new L;function E(I){A.fromBufferAttribute(s,I),w.copy(A);let S=a[I];b.copy(S),b.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(w,S);let P=_.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,P)}for(let I=0,S=v.length;I<S;++I){let M=v[I],P=M.start,U=M.count;for(let B=P,H=P+U;B<H;B+=3)E(e.getX(B+0)),E(e.getX(B+1)),E(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new lt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pf=new Ge,Gi=new ji,sa=new Zt,mf=new L,ra=new L,oa=new L,aa=new L,Vl=new L,ca=new L,gf=new L,la=new L,mt=class extends dt{constructor(e=new st,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Vl.fromBufferAttribute(h,e),o?ca.addScaledVector(Vl,u):ca.addScaledVector(Vl.sub(t),u))}t.add(ca)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(sa.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(sa,mf)===null||Gi.origin.distanceToSquared(mf)>(e.far-e.near)**2))&&(pf.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(pf),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,A=b;_<A;_+=3){let w=a.getX(_),E=a.getX(_+1),I=a.getX(_+2);s=ua(this,p,e,n,c,u,h,w,E,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=ua(this,o,e,n,c,u,h,v,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,A=b;_<A;_+=3){let w=_,E=_+1,I=_+2;s=ua(this,p,e,n,c,u,h,w,E,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,b=m+1,_=m+2;s=ua(this,o,e,n,c,u,h,v,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Hm(i,e,t,n,s,r,o,a){let l;if(e.side===Xt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===wn,a),l===null)return null;la.copy(a),la.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(la);return c<t.near||c>t.far?null:{distance:c,point:la.clone(),object:i}}function ua(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ra),i.getVertexPosition(l,oa),i.getVertexPosition(c,aa);let u=Hm(i,e,t,n,ra,oa,aa,gf);if(u){let h=new L;Mi.getBarycoord(gf,ra,oa,aa,h),s&&(u.uv=Mi.getInterpolatedAttribute(s,a,l,c,h,new ie)),r&&(u.uv1=Mi.getInterpolatedAttribute(r,a,l,c,h,new ie)),o&&(u.normal=Mi.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};Mi.getNormal(ra,oa,aa,f.normal),u.face=f,u.barycoord=h}return u}var wi=class i extends st{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(h,2));function g(x,m,p,v,b,_,A,w,E,I,S){let M=_/E,P=A/I,U=_/2,B=A/2,H=w/2,X=E+1,G=I+1,ne=0,W=0,he=new L;for(let me=0;me<G;me++){let _e=me*P-B;for(let Be=0;Be<X;Be++){let Ze=Be*M-U;he[x]=Ze*v,he[m]=_e*b,he[p]=H,c.push(he.x,he.y,he.z),he[x]=0,he[m]=0,he[p]=w>0?1:-1,u.push(he.x,he.y,he.z),h.push(Be/E),h.push(1-me/I),ne+=1}}for(let me=0;me<I;me++)for(let _e=0;_e<E;_e++){let Be=f+_e+X*me,Ze=f+_e+X*(me+1),qe=f+(_e+1)+X*(me+1),je=f+(_e+1)+X*me;l.push(Be,Ze,je),l.push(Ze,qe,je),W+=6}a.addGroup(d,W,S),d+=W,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=fs(i[t]);for(let s in n)e[s]=n[s]}return e}function Gm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ru(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Id={clone:fs,merge:zt},Wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends Wt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wm,this.fragmentShader=Xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=Gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qr=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new L,xf=new ie,_f=new ie,St=class extends qr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ji*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ji*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,xf,_f),t.subVectors(_f,xf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Or*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bs=-90,zs=1,Ea=class extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new St(Bs,zs,e,t);s.layers=this.layers,this.add(s);let r=new St(Bs,zs,e,t);r.layers=this.layers,this.add(r);let o=new St(Bs,zs,e,t);o.layers=this.layers,this.add(o);let a=new St(Bs,zs,e,t);a.layers=this.layers,this.add(a);let l=new St(Bs,zs,e,t);l.layers=this.layers,this.add(l);let c=new St(Bs,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yr=class extends Pt{constructor(e=[],t=ls,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ra=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Yr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wi(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:ui});r.uniforms.tEquirect.value=t;let o=new mt(s,r),a=t.minFilter;return t.minFilter===En&&(t.minFilter=Gt),new Ea(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Lt=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},qm={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Zr=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ks=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sa,this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ht=new L,Js=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Sn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Sn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Sn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Sn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var yf=new L,vf=new nt,bf=new nt,Ym=new L,Mf=new Ge,ha=new L,kl=new Zt,Sf=new Ge,Hl=new ji,$r=class extends mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jl,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ha),this.boundingBox.expandByPoint(ha)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ha),this.boundingSphere.expandByPoint(ha)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(s),e.ray.intersectsSphere(kl)!==!1&&(Sf.copy(s).invert(),Hl.copy(e.ray).applyMatrix4(Sf),!(this.boundingBox!==null&&Hl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===md?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;vf.fromBufferAttribute(s.attributes.skinIndex,e),bf.fromBufferAttribute(s.attributes.skinWeight,e),yf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=bf.getComponent(r);if(o!==0){let a=vf.getComponent(r);Mf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Ym.copy(yf).applyMatrix4(Mf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},js=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Kr=class extends Pt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Dt,u=Dt,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tf=new Ge,Zm=new Ge,Jr=class i{constructor(e=[],t=[]){this.uuid=dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Zm;Tf.multiplyMatrices(a,t[r]),Tf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Kr(t,e,e,cn,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new js),this.bones.push(o),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},on=class extends lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vs=new Ge,wf=new Ge,fa=[],Af=new sn,$m=new Ge,Pr=new mt,Lr=new Zt,Ai=class extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new on(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$m)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),Af.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),Lr.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),e.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),wf.multiplyMatrices(n,Vs),Pr.matrixWorld=wf,Pr.raycast(e,fa);for(let o=0,a=fa.length;o<a;o++){let l=fa[o];l.instanceId=r,l.object=this,t.push(l)}fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new on(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(s*this.count),s,this.count,oc,gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gl=new L,Km=new L,Jm=new Xe,Dn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gl.subVectors(n,t).cross(Km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Gl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jm.getNormalMatrix(e),s=this.coplanarPoint(Gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new Zt,jm=new ie(.5,.5),da=new L,Qs=class{constructor(e=new Dn,t=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],b=r[13],_=r[14],A=r[15];if(s[0].setComponents(c-o,d-u,p-g,A-v).normalize(),s[1].setComponents(c+o,d+u,p+g,A+v).normalize(),s[2].setComponents(c+a,d+h,p+x,A+b).normalize(),s[3].setComponents(c-a,d-h,p-x,A-b).normalize(),n)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,d-f,p-m,A-_).normalize();else if(s[4].setComponents(c-l,d-f,p-m,A-_).normalize(),t===Tn)s[5].setComponents(c+l,d+f,p+m,A+_).normalize();else if(t===kr)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);let t=jm.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(da.x=s.normal.x>0?e.max.x:e.min.x,da.y=s.normal.y>0?e.max.y:e.min.y,da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var er=class extends Wt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ca=new L,Ia=new L,Ef=new Ge,Dr=new ji,pa=new Zt,Wl=new L,Rf=new L,Qi=class extends dt{constructor(e=new st,t=new er){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ca.fromBufferAttribute(t,s-1),Ia.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ca.distanceTo(Ia);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;Ef.copy(s).invert(),Dr.copy(e.ray).applyMatrix4(Ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=u.getX(x),v=u.getX(x+1),b=ma(this,e,Dr,l,p,v,x);b&&t.push(b)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(d),p=ma(this,e,Dr,l,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=ma(this,e,Dr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ma(this,e,Dr,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ma(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ca.fromBufferAttribute(a,s),Ia.fromBufferAttribute(a,r),t.distanceSqToSegment(Ca,Ia,Wl,Rf)>n)return;Wl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Wl);if(!(c<e.near||c>e.far))return{distance:c,point:Rf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Cf=new L,If=new L,jr=class extends Qi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Cf.fromBufferAttribute(t,s),If.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cf.distanceTo(If);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qr=class extends Qi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},tr=class extends Wt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pf=new Ge,nu=new ji,ga=new Zt,xa=new L,An=class extends dt{constructor(e=new st,t=new tr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;Pf.copy(s).invert(),nu.copy(e.ray).applyMatrix4(Pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);xa.fromBufferAttribute(h,m),Lf(xa,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)xa.fromBufferAttribute(h,g),Lf(xa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lf(i,e,t,n,s,r,o){let a=nu.distanceSqToPoint(i);if(a<t){let l=new L;nu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var eo=class extends Pt{constructor(e,t,n=Ri,s,r,o,a=Dt,l=Dt,c,u=Xs,h=1){if(u!==Xs&&u!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},to=class extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var no=class i extends st{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(d,2));function v(){let _=new L,A=new L,w=0,E=(t-e)/n;for(let I=0;I<=r;I++){let S=[],M=I/r,P=M*(t-e)+e;for(let U=0;U<=s;U++){let B=U/s,H=B*l+a,X=Math.sin(H),G=Math.cos(H);A.x=P*X,A.y=-M*n+m,A.z=P*G,h.push(A.x,A.y,A.z),_.set(X,E,G).normalize(),f.push(_.x,_.y,_.z),d.push(B,1-M),S.push(g++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let M=x[S][I],P=x[S+1][I],U=x[S+1][I+1],B=x[S][I+1];(e>0||S!==0)&&(u.push(M,P,B),w+=3),(t>0||S!==r-1)&&(u.push(P,U,B),w+=3)}c.addGroup(p,w,0),p+=w}function b(_){let A=g,w=new ie,E=new L,I=0,S=_===!0?e:t,M=_===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let H=U/s*l+a,X=Math.cos(H),G=Math.sin(H);E.x=S*G,E.y=m*M,E.z=S*X,h.push(E.x,E.y,E.z),f.push(0,M,0),w.x=X*.5+.5,w.y=G*.5*M+.5,d.push(w.x,w.y),g++}for(let U=0;U<s;U++){let B=A+U,H=P+U;_===!0?u.push(H,H+1,B):u.push(H+1,H,B),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ie:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new Ge;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($e(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos($e(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},nr=class extends an{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pa=class extends nr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var _a=new L,Xl=new Cu,ql=new Cu,Yl=new Cu,La=class extends an{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(_a.subVectors(s[0],s[1]).add(s[0]),c=_a);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(_a.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=_a),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Xl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,m),ql.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,m),Yl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),ql.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Yl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Xl.calc(l),ql.calc(l),Yl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Df(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Qm(i,e){let t=1-i;return t*t*e}function e0(i,e){return 2*(1-i)*i*e}function t0(i,e){return i*i*e}function Br(i,e,t,n){return Qm(i,e)+e0(i,t)+t0(i,n)}function n0(i,e){let t=1-i;return t*t*t*e}function i0(i,e){let t=1-i;return 3*t*t*i*e}function s0(i,e){return 3*(1-i)*i*i*e}function r0(i,e){return i*i*i*e}function zr(i,e,t,n,s){return n0(i,e)+i0(i,t)+s0(i,n)+r0(i,s)}var io=class extends an{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(e,s.x,r.x,o.x,a.x),zr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},es=class extends an{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(e,s.x,r.x,o.x,a.x),zr(e,s.y,r.y,o.y,a.y),zr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},so=class extends an{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends an{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends an{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(e,s.x,r.x,o.x),Br(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends an{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(e,s.x,r.x,o.x),Br(e,s.y,r.y,o.y),Br(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends an{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Df(a,l.x,c.x,u.x,h.x),Df(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},iu=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:La,CubicBezierCurve:io,CubicBezierCurve3:es,EllipseCurve:nr,LineCurve:so,LineCurve3:Da,QuadraticBezierCurve:ro,QuadraticBezierCurve3:Ua,SplineCurve:oo}),Na=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new iu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new iu[s.type]().fromJSON(s))}return this}},ao=class extends Na{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new so(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ro(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new io(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new oo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new nr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ei=class extends ao{constructor(e){super(e),this.uuid=dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ao().fromJSON(s))}return this}};function o0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Pd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=h0(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return co(r,o,t,a,l,c,0),o}function Pd(i,e,t,n,s){let r;if(s===M0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Uf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Uf(o/n|0,i[o],i[o+1],r);return r&&ir(r,r.next)&&(uo(r),r=r.next),r}function ts(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ir(t,t.next)||yt(t.prev,t,t.next)===0)){if(uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function co(i,e,t,n,s,r,o){if(!i)return;!o&&r&&g0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?c0(i,n,s,r):a0(i)){e.push(l.i,i.i,c.i),uo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=l0(ts(i),e),co(i,e,t,n,s,r,2)):o===2&&u0(i,e,t,n,s,r):co(ts(i),e,t,n,s,r,1);break}}}function a0(i){let e=i.prev,t=i,n=i.next;if(yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Nr(s,a,r,l,o,c,g.x,g.y)&&yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function c0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(yt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(u,h,f),x=Math.max(a,l,c),m=Math.max(u,h,f),p=su(d,g,e,t,n),v=su(x,m,e,t,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=p&&_&&_.z<=v;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Nr(a,u,l,h,c,f,b.x,b.y)&&yt(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Nr(a,u,l,h,c,f,_.x,_.y)&&yt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Nr(a,u,l,h,c,f,b.x,b.y)&&yt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Nr(a,u,l,h,c,f,_.x,_.y)&&yt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function l0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ir(n,s)&&Dd(n,t,t.next,s)&&lo(n,s)&&lo(s,n)&&(e.push(n.i,t.i,s.i),uo(t),uo(t.next),t=i=s),t=t.next}while(t!==i);return ts(t)}function u0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&y0(o,a)){let l=Ud(o,a);o=ts(o,o.next),l=ts(l,l.next),co(o,e,t,n,s,r,0),co(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function h0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Pd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_0(c))}s.sort(f0);for(let r=0;r<s.length;r++)t=d0(s[r],t);return t}function f0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function d0(i,e){let t=p0(i,e);if(!t)return e;let n=Ud(t,i);return ts(n,n.next),ts(t,t.next)}function p0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ir(i,t))return t;do{if(ir(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ld(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);lo(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&m0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function m0(i,e){return yt(i.prev,i,e.prev)<0&&yt(e.next,i,i.next)<0}function g0(i,e,t,n){let s=i;do s.z===0&&(s.z=su(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,x0(s)}function x0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function su(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function _0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ld(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Nr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Ld(i,e,t,n,s,r,o,a)}function y0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!v0(i,e)&&(lo(i,e)&&lo(e,i)&&b0(i,e)&&(yt(i.prev,i,e.prev)||yt(i,e.prev,e))||ir(i,e)&&yt(i.prev,i,i.next)>0&&yt(e.prev,e,e.next)>0)}function yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ir(i,e){return i.x===e.x&&i.y===e.y}function Dd(i,e,t,n){let s=va(yt(i,e,t)),r=va(yt(i,e,n)),o=va(yt(t,n,i)),a=va(yt(t,n,e));return!!(s!==r&&o!==a||s===0&&ya(i,t,e)||r===0&&ya(i,n,e)||o===0&&ya(t,i,n)||a===0&&ya(t,e,n))}function ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function va(i){return i>0?1:i<0?-1:0}function v0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Dd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function lo(i,e){return yt(i.prev,i,i.next)<0?yt(i,e,i.next)>=0&&yt(i,i.prev,e)>=0:yt(i,e,i.prev)<0||yt(i,i.next,e)<0}function b0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ud(i,e){let t=ru(i.i,i.x,i.y),n=ru(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Uf(i,e,t,n){let s=ru(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ru(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function M0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ou=class{static triangulate(e,t,n=2){return o0(e,t,n)}},Nn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Nf(e),Of(n,e);let o=e.length;t.forEach(Nf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Of(n,t[l]);let a=ou.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Nf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Of(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ho=class i extends st{constructor(e=new Ei([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:S0,b,_=!1,A,w,E,I;p&&(b=p.getSpacedPoints(u),_=!0,f=!1,A=p.computeFrenetFrames(u,!1),w=new L,E=new L,I=new L),f||(m=0,d=0,g=0,x=0);let S=a.extractPoints(c),M=S.shape,P=S.holes;if(!Nn.isClockWise(M)){M=M.reverse();for(let j=0,Z=P.length;j<Z;j++){let $=P[j];Nn.isClockWise($)&&(P[j]=$.reverse())}}function B(j){let $=10000000000000001e-36,J=j[0];for(let fe=1;fe<=j.length;fe++){let re=fe%j.length,pe=j[re],ke=pe.x-J.x,He=pe.y-J.y,R=ke*ke+He*He,y=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(J.x),Math.abs(J.y)),F=$*y*y;if(R<=F){j.splice(re,1),fe--;continue}J=pe}}B(M),P.forEach(B);let H=P.length,X=M;for(let j=0;j<H;j++){let Z=P[j];M=M.concat(Z)}function G(j,Z,$){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(Z,$)}let ne=M.length;function W(j,Z,$){let J,fe,re,pe=j.x-Z.x,ke=j.y-Z.y,He=$.x-j.x,R=$.y-j.y,y=pe*pe+ke*ke,F=pe*R-ke*He;if(Math.abs(F)>Number.EPSILON){let q=Math.sqrt(y),te=Math.sqrt(He*He+R*R),Y=Z.x-ke/q,Ie=Z.y+pe/q,de=$.x-R/te,Ee=$.y+He/te,Re=((de-Y)*R-(Ee-Ie)*He)/(pe*R-ke*He);J=Y+pe*Re-j.x,fe=Ie+ke*Re-j.y;let ae=J*J+fe*fe;if(ae<=2)return new ie(J,fe);re=Math.sqrt(ae/2)}else{let q=!1;pe>Number.EPSILON?He>Number.EPSILON&&(q=!0):pe<-Number.EPSILON?He<-Number.EPSILON&&(q=!0):Math.sign(ke)===Math.sign(R)&&(q=!0),q?(J=-ke,fe=pe,re=Math.sqrt(y)):(J=pe,fe=ke,re=Math.sqrt(y/2))}return new ie(J/re,fe/re)}let he=[];for(let j=0,Z=X.length,$=Z-1,J=j+1;j<Z;j++,$++,J++)$===Z&&($=0),J===Z&&(J=0),he[j]=W(X[j],X[$],X[J]);let me=[],_e,Be=he.concat();for(let j=0,Z=H;j<Z;j++){let $=P[j];_e=[];for(let J=0,fe=$.length,re=fe-1,pe=J+1;J<fe;J++,re++,pe++)re===fe&&(re=0),pe===fe&&(pe=0),_e[J]=W($[J],$[re],$[pe]);me.push(_e),Be=Be.concat(_e)}let Ze;if(m===0)Ze=Nn.triangulateShape(X,P);else{let j=[],Z=[];for(let $=0;$<m;$++){let J=$/m,fe=d*Math.cos(J*Math.PI/2),re=g*Math.sin(J*Math.PI/2)+x;for(let pe=0,ke=X.length;pe<ke;pe++){let He=G(X[pe],he[pe],re);oe(He.x,He.y,-fe),J===0&&j.push(He)}for(let pe=0,ke=H;pe<ke;pe++){let He=P[pe];_e=me[pe];let R=[];for(let y=0,F=He.length;y<F;y++){let q=G(He[y],_e[y],re);oe(q.x,q.y,-fe),J===0&&R.push(q)}J===0&&Z.push(R)}}Ze=Nn.triangulateShape(j,Z)}let qe=Ze.length,je=g+x;for(let j=0;j<ne;j++){let Z=f?G(M[j],Be[j],je):M[j];_?(E.copy(A.normals[0]).multiplyScalar(Z.x),w.copy(A.binormals[0]).multiplyScalar(Z.y),I.copy(b[0]).add(E).add(w),oe(I.x,I.y,I.z)):oe(Z.x,Z.y,0)}for(let j=1;j<=u;j++)for(let Z=0;Z<ne;Z++){let $=f?G(M[Z],Be[Z],je):M[Z];_?(E.copy(A.normals[j]).multiplyScalar($.x),w.copy(A.binormals[j]).multiplyScalar($.y),I.copy(b[j]).add(E).add(w),oe(I.x,I.y,I.z)):oe($.x,$.y,h/u*j)}for(let j=m-1;j>=0;j--){let Z=j/m,$=d*Math.cos(Z*Math.PI/2),J=g*Math.sin(Z*Math.PI/2)+x;for(let fe=0,re=X.length;fe<re;fe++){let pe=G(X[fe],he[fe],J);oe(pe.x,pe.y,h+$)}for(let fe=0,re=P.length;fe<re;fe++){let pe=P[fe];_e=me[fe];for(let ke=0,He=pe.length;ke<He;ke++){let R=G(pe[ke],_e[ke],J);_?oe(R.x,R.y+b[u-1].y,b[u-1].x+$):oe(R.x,R.y,h+$)}}}K(),z();function K(){let j=s.length/3;if(f){let Z=0,$=ne*Z;for(let J=0;J<qe;J++){let fe=Ze[J];se(fe[2]+$,fe[1]+$,fe[0]+$)}Z=u+m*2,$=ne*Z;for(let J=0;J<qe;J++){let fe=Ze[J];se(fe[0]+$,fe[1]+$,fe[2]+$)}}else{for(let Z=0;Z<qe;Z++){let $=Ze[Z];se($[2],$[1],$[0])}for(let Z=0;Z<qe;Z++){let $=Ze[Z];se($[0]+ne*u,$[1]+ne*u,$[2]+ne*u)}}n.addGroup(j,s.length/3-j,0)}function z(){let j=s.length/3,Z=0;ee(X,Z),Z+=X.length;for(let $=0,J=P.length;$<J;$++){let fe=P[$];ee(fe,Z),Z+=fe.length}n.addGroup(j,s.length/3-j,1)}function ee(j,Z){let $=j.length;for(;--$>=0;){let J=$,fe=$-1;fe<0&&(fe=j.length-1);for(let re=0,pe=u+m*2;re<pe;re++){let ke=ne*re,He=ne*(re+1),R=Z+J+ke,y=Z+fe+ke,F=Z+fe+He,q=Z+J+He;Me(R,y,F,q)}}}function oe(j,Z,$){l.push(j),l.push(Z),l.push($)}function se(j,Z,$){Oe(j),Oe(Z),Oe($);let J=s.length/3,fe=v.generateTopUV(n,s,J-3,J-2,J-1);C(fe[0]),C(fe[1]),C(fe[2])}function Me(j,Z,$,J){Oe(j),Oe(Z),Oe(J),Oe(Z),Oe($),Oe(J);let fe=s.length/3,re=v.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);C(re[0]),C(re[1]),C(re[3]),C(re[1]),C(re[2]),C(re[3])}function Oe(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function C(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return T0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new iu[s.type]().fromJSON(s)),new i(n,e.options)}},S0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ie(r,o),new ie(a,l),new ie(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ie(o,1-l),new ie(c,1-h),new ie(f,1-g),new ie(x,1-p)]:[new ie(a,1-l),new ie(u,1-h),new ie(d,1-g),new ie(m,1-p)]}};function T0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fo=class i extends st{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$e(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new L,f=new ie,d=new L,g=new L,x=new L,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=t;v++){let b=n+v*u*s,_=Math.sin(b),A=Math.cos(b);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*_,h.y=e[w].y,h.z=e[w].x*A,o.push(h.x,h.y,h.z),f.x=v/t,f.y=w/(e.length-1),a.push(f.x,f.y);let E=l[3*w+0]*_,I=l[3*w+1],S=l[3*w+0]*A;c.push(E,I,S)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let _=b+v*e.length,A=_,w=_+e.length,E=_+e.length+1,I=_+1;r.push(A,w,I),r.push(E,I,w)}this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("uv",new Je(a,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Bn=class i extends st{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let b=0;b<c;b++){let _=b*h-r;g.push(_,-v,0),x.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let b=v+c*p,_=v+c*(p+1),A=v+1+c*(p+1),w=v+1+c*p;d.push(b,_,w),d.push(_,A,w)}this.setIndex(d),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var po=class i extends st{constructor(e=new Ei([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(r,3)),this.setAttribute("uv",new Je(o,2));function c(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,g=f.holes;Nn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];Nn.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=Nn.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){let v=x[m],b=v[0]+h,_=v[1]+h,A=v[2]+h;n.push(b,_,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return w0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function w0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var mo=class i extends st{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],b=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let w=A/t;h.x=-e*Math.cos(s+w*r)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(s+w*r)*Math.sin(o+b*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(w+_,1-b),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let b=u[p][v+1],_=u[p][v],A=u[p+1][v],w=u[p+1][v+1];(p!==0||o>0)&&d.push(b,_,w),(p!==n-1||l<Math.PI)&&d.push(_,A,w)}this.setIndex(d),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var go=class i extends st{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new L,h=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var xo=class extends gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ns=class extends Wt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$t=class extends ns{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},_o=class extends Wt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ne(16777215),this.specular=new Ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Oa=class extends Wt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fa=class extends Wt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ba(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function A0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function E0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ff(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Nd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ba=class extends oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ql:r=e,a=2*t-n;break;case eu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ql:o=e,l=2*n-t;break;case eu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+v*o[c+A]+b*o[l+A]+_*o[h+A];return r}},za=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Va=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ba(t,this.TimeBufferType),this.values=ba(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ba(e.times,Array),values:ba(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ba(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $i:t=this.InterpolantFactoryMethodDiscrete;break;case Ki:t=this.InterpolantFactoryMethodLinear;break;case Ma:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $i;case this.InterpolantFactoryMethodLinear:return Ki;case this.InterpolantFactoryMethodSmooth:return Ma}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&A0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Kt.prototype.ValueTypeName="";Kt.prototype.TimeBufferType=Float32Array;Kt.prototype.ValueBufferType=Float32Array;Kt.prototype.DefaultInterpolation=Ki;var ai=class extends Kt{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=$i;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Kt{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="color";var zn=class extends Kt{constructor(e,t,n,s){super(e,t,n,s)}};zn.prototype.ValueTypeName="number";var ka=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vn=class extends Kt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};Vn.prototype.ValueTypeName="quaternion";Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends Kt{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=$i;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends Kt{constructor(e,t,n,s){super(e,t,n,s)}};kn.prototype.ValueTypeName="vector";var vo=class{constructor(e="",t=-1,n=[],s=gd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=dn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(C0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Kt.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=E0(l);l=Ff(l,1,u),c=Ff(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new zn(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,x){if(d.length!==0){let m=[],p=[];Nd(d,m,p,g),m.length!==0&&x.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let b=f[g];m.push(b.time),p.push(b.morphTarget===x?1:0)}s.push(new zn(".morphTargetInfluence["+x+"]",m,p))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(kn,d+".position",f,"pos",s),n(Vn,d+".quaternion",f,"rot",s),n(kn,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function R0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zn;case"vector":case"vector2":case"vector3":case"vector4":return kn;case"color":return yo;case"quaternion":return Vn;case"bool":case"boolean":return ai;case"string":return ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function C0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=R0(i.type);if(i.times===void 0){let t=[],n=[];Nd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var On={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ha=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Od=new Ha,Hn=class{constructor(e){this.manager=e!==void 0?e:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ii={},au=class extends Error{constructor(e,t){super(e),this.response=t}},sr=class extends Hn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=On.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ii[e]!==void 0){ii[e].push({onLoad:t,onProgress:n,onError:s});return}ii[e]=[],ii[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ii[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){v();function v(){h.read().then(({done:b,value:_})=>{if(b)p.close();else{x+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,E=u.length;w<E;w++){let I=u[w];I.onProgress&&I.onProgress(A)}p.enqueue(_),v()}},b=>{p.error(b)})}}});return new Response(m)}else throw new au(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{On.add(`file:${e}`,c);let u=ii[e];delete ii[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=ii[e];if(u===void 0)throw this.manager.itemError(e),c;delete ii[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ks=new WeakMap,Ga=class extends Hn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=On.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=ks.get(o);h===void 0&&(h=[],ks.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=qs("img");function l(){u(),t&&t(this);let h=ks.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}ks.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),On.remove(`image:${e}`);let f=ks.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}ks.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),On.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var is=class extends Hn{constructor(e){super(e)}load(e,t,n,s){let r=new Pt,o=new Ga(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ss=class extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},bo=class extends ss{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zl=new Ge,Bf=new L,zf=new L,Mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bf),zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zf),t.updateMatrixWorld(),Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cu=class extends Mo{constructor(){super(new St(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ji*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},So=class extends ss{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new cu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vf=new Ge,Ur=new L,$l=new L,lu=class extends Mo{constructor(){super(new St(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ur.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ur),$l.copy(n.position),$l.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($l),n.updateMatrixWorld(),s.makeTranslation(-Ur.x,-Ur.y,-Ur.z),Vf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vf,n.coordinateSystem,n.reversedDepth)}},rs=class extends ss{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},os=class extends qr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uu=class extends Mo{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new uu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var li=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Kl=new WeakMap,To=class extends Hn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=On.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Kl.has(o)===!0)s&&s(Kl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return On.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Kl.set(l,c),On.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});On.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Wa=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Iu="\\[\\]\\.:\\/",I0=new RegExp("["+Iu+"]","g"),Pu="[^"+Iu+"]",P0="[^"+Iu.replace("\\.","")+"]",L0=/((?:WC+[\/:])*)/.source.replace("WC",Pu),D0=/(WCOD+)?/.source.replace("WCOD",P0),U0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),N0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),O0=new RegExp("^"+L0+D0+U0+N0+"$"),F0=["material","materials","bones","map"],hu=class{constructor(e,t,n){let s=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(I0,"")}static parseTrackName(e){let t=O0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);F0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=hu;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);function Lu(i,e,t,n){let s=B0(n);switch(t){case bu:return i*e;case oc:return i*e/s.components*s.byteLength;case ac:return i*e/s.components*s.byteLength;case Su:return i*e*2/s.components*s.byteLength;case cc:return i*e*2/s.components*s.byteLength;case Mu:return i*e*3/s.components*s.byteLength;case cn:return i*e*4/s.components*s.byteLength;case lc:return i*e*4/s.components*s.byteLength;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:case dc:return Math.max(i,16)*Math.max(e,8)/4;case uc:case fc:return Math.max(i,8)*Math.max(e,8)/2;case pc:case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pc:case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Uc:case Nc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Oc:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function B0(i){switch(i){case Rn:case xu:return{byteLength:1,components:1};case ar:case _u:case cr:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case Ri:case ic:case gn:return{byteLength:4,components:1};case yu:case vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function op(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function V0(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var k0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H0=`#ifdef USE_ALPHAHASH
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
#endif`,G0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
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
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$0=`#ifdef USE_BATCHING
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
#endif`,K0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eg=`#ifdef USE_IRIDESCENCE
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
#endif`,tg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ug=`#define PI 3.141592653589793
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
} // validated`,hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bg=`PhysicalMaterial material;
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
#endif`,zg=`struct PhysicalMaterial {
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
}`,Vg=`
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lx=`#ifdef USE_NORMALMAP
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
#endif`,ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wx=`float getShadowMask() {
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
}`,Ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kx=`uniform sampler2D t2D;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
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
}`,Yx=`#if DEPTH_PACKING == 3200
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
}`,Zx=`#define DISTANCE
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
}`,$x=`#define DISTANCE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`uniform float scale;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,t1=`uniform vec3 diffuse;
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define LAMBERT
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
}`,s1=`#define MATCAP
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
}`,r1=`#define MATCAP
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
}`,o1=`#define NORMAL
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
}`,a1=`#define NORMAL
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
}`,c1=`#define PHONG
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
}`,l1=`#define PHONG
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
}`,u1=`#define STANDARD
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
}`,h1=`#define STANDARD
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
}`,f1=`#define TOON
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
}`,d1=`#define TOON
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
}`,p1=`uniform float size;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,x1=`uniform vec3 color;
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
}`,_1=`uniform float rotation;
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
}`,y1=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:k0,alphahash_pars_fragment:H0,alphamap_fragment:G0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:Y0,aomap_pars_fragment:Z0,batching_pars_vertex:$0,batching_vertex:K0,begin_vertex:J0,beginnormal_vertex:j0,bsdfs:Q0,iridescence_fragment:eg,bumpmap_pars_fragment:tg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:sg,clipping_planes_vertex:rg,color_fragment:og,color_pars_fragment:ag,color_pars_vertex:cg,color_vertex:lg,common:ug,cube_uv_reflection_fragment:hg,defaultnormal_vertex:fg,displacementmap_pars_vertex:dg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:xg,colorspace_pars_fragment:_g,envmap_fragment:yg,envmap_common_pars_fragment:vg,envmap_pars_fragment:bg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Dg,envmap_vertex:Sg,fog_vertex:Tg,fog_pars_vertex:wg,fog_fragment:Ag,fog_pars_fragment:Eg,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Ig,lights_lambert_pars_fragment:Pg,lights_pars_begin:Lg,lights_toon_fragment:Ug,lights_toon_pars_fragment:Ng,lights_phong_fragment:Og,lights_phong_pars_fragment:Fg,lights_physical_fragment:Bg,lights_physical_pars_fragment:zg,lights_fragment_begin:Vg,lights_fragment_maps:kg,lights_fragment_end:Hg,logdepthbuf_fragment:Gg,logdepthbuf_pars_fragment:Wg,logdepthbuf_pars_vertex:Xg,logdepthbuf_vertex:qg,map_fragment:Yg,map_pars_fragment:Zg,map_particle_fragment:$g,map_particle_pars_fragment:Kg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:jg,morphinstance_vertex:Qg,morphcolor_vertex:ex,morphnormal_vertex:tx,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:sx,normal_fragment_maps:rx,normal_pars_fragment:ox,normal_pars_vertex:ax,normal_vertex:cx,normalmap_pars_fragment:lx,clearcoat_normal_fragment_begin:ux,clearcoat_normal_fragment_maps:hx,clearcoat_pars_fragment:fx,iridescence_pars_fragment:dx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:xx,dithering_fragment:_x,dithering_pars_fragment:yx,roughnessmap_fragment:vx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:Mx,shadowmap_pars_vertex:Sx,shadowmap_vertex:Tx,shadowmask_pars_fragment:wx,skinbase_vertex:Ax,skinning_pars_vertex:Ex,skinning_vertex:Rx,skinnormal_vertex:Cx,specularmap_fragment:Ix,specularmap_pars_fragment:Px,tonemapping_fragment:Lx,tonemapping_pars_fragment:Dx,transmission_fragment:Ux,transmission_pars_fragment:Nx,uv_pars_fragment:Ox,uv_pars_vertex:Fx,uv_vertex:Bx,worldpos_vertex:zx,background_vert:Vx,background_frag:kx,backgroundCube_vert:Hx,backgroundCube_frag:Gx,cube_vert:Wx,cube_frag:Xx,depth_vert:qx,depth_frag:Yx,distanceRGBA_vert:Zx,distanceRGBA_frag:$x,equirect_vert:Kx,equirect_frag:Jx,linedashed_vert:jx,linedashed_frag:Qx,meshbasic_vert:e1,meshbasic_frag:t1,meshlambert_vert:n1,meshlambert_frag:i1,meshmatcap_vert:s1,meshmatcap_frag:r1,meshnormal_vert:o1,meshnormal_frag:a1,meshphong_vert:c1,meshphong_frag:l1,meshphysical_vert:u1,meshphysical_frag:h1,meshtoon_vert:f1,meshtoon_frag:d1,points_vert:p1,points_frag:m1,shadow_vert:g1,shadow_frag:x1,sprite_vert:_1,sprite_frag:y1},xe={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Wn={basic:{uniforms:zt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:zt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:zt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:zt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:zt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:zt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:zt([xe.points,xe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:zt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:zt([xe.common,xe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:zt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:zt([xe.sprite,xe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:zt([xe.common,xe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:zt([xe.lights,xe.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Wn.physical={uniforms:zt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Vc={r:0,b:0,g:0},ds=new mn,v1=new Ge;function b1(i,e,t,n,s,r,o){let a=new Ne(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function x(b){let _=!1,A=g(b);A===null?p(a,l):A&&A.isColor&&(p(A,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===wo)?(u===void 0&&(u=new mt(new wi(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:fs(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ds.copy(_.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(v1.makeRotationFromEuler(ds)),u.material.toneMapped=tt.getTransfer(A.colorSpace)!==at,(h!==A||f!==A.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,f=A.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new mt(new Bn(2,2),new gt({name:"BackgroundMaterial",uniforms:fs(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=tt.getTransfer(A.colorSpace)!==at,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,_){b.getRGB(Vc,Ru(i)),n.buffers.color.setClear(Vc.r,Vc.g,Vc.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:m,dispose:v}}function M1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,P,U,B,H){let X=!1,G=h(B,U,P);r!==G&&(r=G,c(r.object)),X=d(M,B,U,H),X&&g(M,B,U,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(M,P,U,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,P,U){let B=U.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let X=H[P.id];X===void 0&&(X={},H[P.id]=X);let G=X[B];return G===void 0&&(G=f(l()),X[B]=G),G}function f(M){let P=[],U=[],B=[];for(let H=0;H<t;H++)P[H]=0,U[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:B,object:M,attributes:{},index:null}}function d(M,P,U,B){let H=r.attributes,X=P.attributes,G=0,ne=U.getAttributes();for(let W in ne)if(ne[W].location>=0){let me=H[W],_e=X[W];if(_e===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor)),me===void 0||me.attribute!==_e||_e&&me.data!==_e.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function g(M,P,U,B){let H={},X=P.attributes,G=0,ne=U.getAttributes();for(let W in ne)if(ne[W].location>=0){let me=X[W];me===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(me=M.instanceColor));let _e={};_e.attribute=me,me&&me.data&&(_e.data=me.data),H[W]=_e,G++}r.attributes=H,r.attributesNum=G,r.index=B}function x(){let M=r.newAttributes;for(let P=0,U=M.length;P<U;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let U=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;U[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),H[M]!==P&&(i.vertexAttribDivisor(M,P),H[M]=P)}function v(){let M=r.newAttributes,P=r.enabledAttributes;for(let U=0,B=P.length;U<B;U++)P[U]!==M[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function b(M,P,U,B,H,X,G){G===!0?i.vertexAttribIPointer(M,P,U,H,X):i.vertexAttribPointer(M,P,U,B,H,X)}function _(M,P,U,B){x();let H=B.attributes,X=U.getAttributes(),G=P.defaultAttributeValues;for(let ne in X){let W=X[ne];if(W.location>=0){let he=H[ne];if(he===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(he=M.instanceColor)),he!==void 0){let me=he.normalized,_e=he.itemSize,Be=e.get(he);if(Be===void 0)continue;let Ze=Be.buffer,qe=Be.type,je=Be.bytesPerElement,K=qe===i.INT||qe===i.UNSIGNED_INT||he.gpuType===ic;if(he.isInterleavedBufferAttribute){let z=he.data,ee=z.stride,oe=he.offset;if(z.isInstancedInterleavedBuffer){for(let se=0;se<W.locationSize;se++)p(W.location+se,z.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let se=0;se<W.locationSize;se++)m(W.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let se=0;se<W.locationSize;se++)b(W.location+se,_e/W.locationSize,qe,me,ee*je,(oe+_e/W.locationSize*se)*je,K)}else{if(he.isInstancedBufferAttribute){for(let z=0;z<W.locationSize;z++)p(W.location+z,he.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let z=0;z<W.locationSize;z++)m(W.location+z);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let z=0;z<W.locationSize;z++)b(W.location+z,_e/W.locationSize,qe,me,_e*je,_e/W.locationSize*z*je,K)}}else if(G!==void 0){let me=G[ne];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(W.location,me);break;case 3:i.vertexAttrib3fv(W.location,me);break;case 4:i.vertexAttrib4fv(W.location,me);break;default:i.vertexAttrib1fv(W.location,me)}}}}v()}function A(){I();for(let M in n){let P=n[M];for(let U in P){let B=P[U];for(let H in B)u(B[H].object),delete B[H];delete P[U]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let U in P){let B=P[U];for(let H in B)u(B[H].object),delete B[H];delete P[U]}delete n[M.id]}function E(M){for(let P in n){let U=n[P];if(U[M.id]===void 0)continue;let B=U[M.id];for(let H in B)u(B[H].object),delete B[H];delete U[M.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function S1(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function T1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==cn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let I=E===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Rn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==gn&&!I)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:A,maxSamples:w}}function w1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Dn,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,b=v*4,_=p.clippingState||null;l.value=_,_=u(g,f,b,d);for(let A=0;A!==b;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=d;b!==x;++b,_+=4)o.copy(h[b]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function A1(i){let e=new WeakMap;function t(o,a){return a===ec?o.mapping=ls:a===tc&&(o.mapping=us),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ec||a===tc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ra(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var dr=4,Fd=[.125,.215,.35,.446,.526,.582],gs=20,Du=new os,Bd=new Ne,Uu=null,Nu=0,Ou=0,Fu=!1,ms=(1+Math.sqrt(5))/2,fr=1/ms,zd=[new L(-ms,fr,0),new L(ms,fr,0),new L(-fr,0,ms),new L(fr,0,ms),new L(0,ms,-fr),new L(0,ms,fr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],E1=new L,Gc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=E1}=r;Uu=this._renderer.getRenderTarget(),Nu=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel(),Fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uu,Nu,Ou),this._renderer.xr.enabled=Fu,e.scissorTest=!1,kc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uu=this._renderer.getRenderTarget(),Nu=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel(),Fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:cr,format:cn,colorSpace:Ut,depthBuffer:!1},s=Vd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R1(r)),this._blurMaterial=C1(r,e,t)}return s}_compileMaterial(e){let t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Du)}_sceneToCubeUV(e,t,n,s,r){let l=new St(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Bd),h.toneMapping=hi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new rn({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),m=new mt(new wi,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(Bd),p=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let A=this._cubeSize;kc(s,_*A,b>2?A:0,A,A),h.setRenderTarget(s),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ls||e.mapping===us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;kc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Du)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zd[(s-r-1)%zd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new mt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*gs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):gs;m>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gs}`);let p=[],v=0;for(let E=0;E<gs;++E){let I=E/x,S=Math.exp(-I*I/2);p.push(S),E===0?v+=S:E<m&&(v+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let _=this._sizeLods[s],A=3*_*(s>b-dr?s-b+dr:0),w=4*(this._cubeSize-_);kc(t,A,w,3*_,2*_),l.setRenderTarget(t),l.render(h,Du)}};function R1(i){let e=[],t=[],n=[],s=i,r=i-dr+1+Fd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-dr?l=Fd[o-i+dr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),b=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,I=w>2?0:-1,S=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];v.set(S,x*g*w),b.set(f,m*g*w);let M=[w,w,w,w,w,w];_.set(M,p*g*w)}let A=new st;A.setAttribute("position",new lt(v,x)),A.setAttribute("uv",new lt(b,m)),A.setAttribute("faceIndex",new lt(_,p)),e.push(A),s>dr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vd(i,e,t){let n=new Fn(i,e,t);return n.texture.mapping=wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function C1(i,e,t){let n=new Float32Array(gs),s=new L(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function kd(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Hd(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Yu(){return`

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
	`}function I1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ec||l===tc,u=l===ls||l===us;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Gc(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Gc(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function P1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function L1(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let b=0,_=v.length;b<_;b+=3){let A=v[b+0],w=v[b+1],E=v[b+2];f.push(A,w,w,E,E,A)}}else if(g!==void 0){let v=g.array;x=g.version;for(let b=0,_=v.length/3-1;b<_;b+=3){let A=b+0,w=b+1,E=b+2;f.push(A,w,w,E,E,A)}}else return;let m=new(Eu(f)?Xr:Wr)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function D1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function U1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function N1(i,e,t){let n=new WeakMap,s=new nt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*A*4*h),E=new Hr(w,_,A,h);E.type=gn,E.needsUpdate=!0;let I=b*4;for(let M=0;M<h;M++){let P=m[M],U=p[M],B=v[M],H=_*A*4*M;for(let X=0;X<P.count;X++){let G=X*I;d===!0&&(s.fromBufferAttribute(P,X),w[H+G+0]=s.x,w[H+G+1]=s.y,w[H+G+2]=s.z,w[H+G+3]=0),g===!0&&(s.fromBufferAttribute(U,X),w[H+G+4]=s.x,w[H+G+5]=s.y,w[H+G+6]=s.z,w[H+G+7]=0),x===!0&&(s.fromBufferAttribute(B,X),w[H+G+8]=s.x,w[H+G+9]=s.y,w[H+G+10]=s.z,w[H+G+11]=B.itemSize===4?s.w:1)}}f={count:h,texture:E,size:new ie(_,A)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function O1(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var ap=new Pt,Gd=new eo(1,1),cp=new Hr,lp=new Aa,up=new Yr,Wd=[],Xd=[],qd=new Float32Array(16),Yd=new Float32Array(9),Zd=new Float32Array(4);function mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wd[s];if(r===void 0&&(r=new Float32Array(s),Wd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xc(i,e){let t=Xd[e];t===void 0&&(t=new Int32Array(e),Xd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function F1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function k1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(At(t,n))return;Zd.set(n),i.uniformMatrix2fv(this.addr,!1,Zd),Et(t,n)}}function H1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(At(t,n))return;Yd.set(n),i.uniformMatrix3fv(this.addr,!1,Yd),Et(t,n)}}function G1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(At(t,n))return;qd.set(n),i.uniformMatrix4fv(this.addr,!1,qd),Et(t,n)}}function W1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function X1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function Z1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function J1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function j1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gd.compareFunction=wu,r=Gd):r=ap,t.setTexture2D(e||r,s)}function Q1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lp,s)}function e_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||up,s)}function t_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cp,s)}function n_(i){switch(i){case 5126:return F1;case 35664:return B1;case 35665:return z1;case 35666:return V1;case 35674:return k1;case 35675:return H1;case 35676:return G1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return Z1;case 36294:return $1;case 36295:return K1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}function i_(i,e){i.uniform1fv(this.addr,e)}function s_(i,e){let t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function r_(i,e){let t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function o_(i,e){let t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function a_(i,e){let t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function c_(i,e){let t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function l_(i,e){let t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function u_(i,e){i.uniform1iv(this.addr,e)}function h_(i,e){i.uniform2iv(this.addr,e)}function f_(i,e){i.uniform3iv(this.addr,e)}function d_(i,e){i.uniform4iv(this.addr,e)}function p_(i,e){i.uniform1uiv(this.addr,e)}function m_(i,e){i.uniform2uiv(this.addr,e)}function g_(i,e){i.uniform3uiv(this.addr,e)}function x_(i,e){i.uniform4uiv(this.addr,e)}function __(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ap,r[o])}function y_(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||lp,r[o])}function v_(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||up,r[o])}function b_(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||cp,r[o])}function M_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return o_;case 35674:return a_;case 35675:return c_;case 35676:return l_;case 5124:case 35670:return u_;case 35667:case 35671:return h_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return b_}}var zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n_(t.type)}},Vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M_(t.type)}},ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function $d(i,e){i.seq.push(e),i.map[e.id]=e}function S_(i,e,t){let n=i.name,s=n.length;for(Bu.lastIndex=0;;){let r=Bu.exec(n),o=Bu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$d(t,c===void 0?new zu(a,i,e):new Vu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new ku(a),$d(t,h)),t=h}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);S_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Kd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var T_=37297,w_=0;function A_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Jd=new Xe;function E_(i){tt._getMatrix(Jd,tt.workingColorSpace,i);let e=`mat3( ${Jd.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Vr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+A_(i.getShaderSource(e),a)}else return r}function R_(i,e){let t=E_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function C_(i,e){let t;switch(e){case cd:t="Linear";break;case ld:t="Reinhard";break;case ud:t="Cineon";break;case hd:t="ACESFilmic";break;case dd:t="AgX";break;case pd:t="Neutral";break;case fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hc=new L;function I_(){tt.getLuminanceCoefficients(Hc);let i=Hc.x.toFixed(4),e=Hc.y.toFixed(4),t=Hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function L_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function D_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Lo(i){return i!==""}function Qd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ep(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(i){return i.replace(U_,O_)}var N_=new Map;function O_(i,e){let t=Ke[e];if(t===void 0){let n=N_.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hu(t)}var F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tp(i){return i.replace(F_,B_)}function B_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function np(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function z_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===du?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(e="SHADOWMAP_TYPE_VSM"),e}function V_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case us:e="ENVMAP_TYPE_CUBE";break;case wo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function k_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===us&&(e="ENVMAP_MODE_REFRACTION"),e}function H_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qa:e="ENVMAP_BLENDING_MULTIPLY";break;case od:e="ENVMAP_BLENDING_MIX";break;case ad:e="ENVMAP_BLENDING_ADD";break}return e}function G_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function W_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=z_(t),c=V_(t),u=k_(t),h=H_(t),f=G_(t),d=P_(t),g=L_(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lo).join(`
`),p.length>0&&(p+=`
`)):(m=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),p=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==hi?C_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,R_("linearToOutputTexel",t.outputColorSpace),I_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),o=Hu(o),o=Qd(o,t),o=ep(o,t),a=Hu(a),a=Qd(a,t),a=ep(a,t),o=tp(o),a=tp(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Po?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Po?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=v+m+o,_=v+p+a,A=Kd(s,s.VERTEX_SHADER,b),w=Kd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(A)||"",H=s.getShaderInfoLog(w)||"",X=U.trim(),G=B.trim(),ne=H.trim(),W=!0,he=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,w);else{let me=jd(s,A,"vertex"),_e=jd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+me+`
`+_e)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(G===""||ne==="")&&(he=!1);he&&(P.diagnostics={runnable:W,programLog:X,vertexShader:{log:G,prefix:m},fragmentShader:{log:ne,prefix:p}})}s.deleteShader(A),s.deleteShader(w),I=new pr(s,x),S=D_(s,x)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,T_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var X_=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wu(e),t.set(e,n)),n}},Wu=class{constructor(e){this.id=X_++,this.code=e,this.usedTimes=0}};function q_(i,e,t,n,s,r,o){let a=new Gr,l=new Gu,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,U,B){let H=U.fog,X=B.geometry,G=S.isMeshStandardMaterial?U.environment:null,ne=(S.isMeshStandardMaterial?t:e).get(S.envMap||G),W=ne&&ne.mapping===wo?ne.image.height:null,he=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_e=me!==void 0?me.length:0,Be=0;X.morphAttributes.position!==void 0&&(Be=1),X.morphAttributes.normal!==void 0&&(Be=2),X.morphAttributes.color!==void 0&&(Be=3);let Ze,qe,je,K;if(he){let rt=Wn[he];Ze=rt.vertexShader,qe=rt.fragmentShader}else Ze=S.vertexShader,qe=S.fragmentShader,l.update(S),je=l.getVertexShaderID(S),K=l.getFragmentShaderID(S);let z=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),oe=B.isInstancedMesh===!0,se=B.isBatchedMesh===!0,Me=!!S.map,Oe=!!S.matcap,C=!!ne,j=!!S.aoMap,Z=!!S.lightMap,$=!!S.bumpMap,J=!!S.normalMap,fe=!!S.displacementMap,re=!!S.emissiveMap,pe=!!S.metalnessMap,ke=!!S.roughnessMap,He=S.anisotropy>0,R=S.clearcoat>0,y=S.dispersion>0,F=S.iridescence>0,q=S.sheen>0,te=S.transmission>0,Y=He&&!!S.anisotropyMap,Ie=R&&!!S.clearcoatMap,de=R&&!!S.clearcoatNormalMap,Ee=R&&!!S.clearcoatRoughnessMap,Re=F&&!!S.iridescenceMap,ae=F&&!!S.iridescenceThicknessMap,be=q&&!!S.sheenColorMap,ze=q&&!!S.sheenRoughnessMap,Pe=!!S.specularMap,ye=!!S.specularColorMap,Ye=!!S.specularIntensityMap,D=te&&!!S.transmissionMap,ue=te&&!!S.thicknessMap,ge=!!S.gradientMap,we=!!S.alphaMap,ce=S.alphaTest>0,Q=!!S.alphaHash,Ce=!!S.extensions,We=hi;S.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(We=i.toneMapping);let ft={shaderID:he,shaderType:S.type,shaderName:S.name,vertexShader:Ze,fragmentShader:qe,defines:S.defines,customVertexShaderID:je,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:se,batchingColor:se&&B._colorsTexture!==null,instancing:oe,instancingColor:oe&&B.instanceColor!==null,instancingMorph:oe&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Ut,alphaToCoverage:!!S.alphaToCoverage,map:Me,matcap:Oe,envMap:C,envMapMode:C&&ne.mapping,envMapCubeUVHeight:W,aoMap:j,lightMap:Z,bumpMap:$,normalMap:J,displacementMap:f&&fe,emissiveMap:re,normalMapObjectSpace:J&&S.normalMapType===yd,normalMapTangentSpace:J&&S.normalMapType===Bc,metalnessMap:pe,roughnessMap:ke,anisotropy:He,anisotropyMap:Y,clearcoat:R,clearcoatMap:Ie,clearcoatNormalMap:de,clearcoatRoughnessMap:Ee,dispersion:y,iridescence:F,iridescenceMap:Re,iridescenceThicknessMap:ae,sheen:q,sheenColorMap:be,sheenRoughnessMap:ze,specularMap:Pe,specularColorMap:ye,specularIntensityMap:Ye,transmission:te,transmissionMap:D,thicknessMap:ue,gradientMap:ge,opaque:S.transparent===!1&&S.blending===qi&&S.alphaToCoverage===!1,alphaMap:we,alphaTest:ce,alphaHash:Q,combine:S.combine,mapUv:Me&&x(S.map.channel),aoMapUv:j&&x(S.aoMap.channel),lightMapUv:Z&&x(S.lightMap.channel),bumpMapUv:$&&x(S.bumpMap.channel),normalMapUv:J&&x(S.normalMap.channel),displacementMapUv:fe&&x(S.displacementMap.channel),emissiveMapUv:re&&x(S.emissiveMap.channel),metalnessMapUv:pe&&x(S.metalnessMap.channel),roughnessMapUv:ke&&x(S.roughnessMap.channel),anisotropyMapUv:Y&&x(S.anisotropyMap.channel),clearcoatMapUv:Ie&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:be&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(S.sheenRoughnessMap.channel),specularMapUv:Pe&&x(S.specularMap.channel),specularColorMapUv:ye&&x(S.specularColorMap.channel),specularIntensityMapUv:Ye&&x(S.specularIntensityMap.channel),transmissionMapUv:D&&x(S.transmissionMap.channel),thicknessMapUv:ue&&x(S.thicknessMap.channel),alphaMapUv:we&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(J||He),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(Me||we),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ee,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Me&&S.map.isVideoTexture===!0&&tt.getTransfer(S.map.colorSpace)===at,decodeVideoTextureEmissive:re&&S.emissiveMap.isVideoTexture===!0&&tt.getTransfer(S.emissiveMap.colorSpace)===at,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===wt,flipSided:S.side===Xt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ce&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&S.extensions.multiDraw===!0||se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(v(M,S),b(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function b(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=g[S.type],P;if(M){let U=Wn[M];P=Id.clone(U.uniforms)}else P=S.uniforms;return P}function A(S,M){let P;for(let U=0,B=u.length;U<B;U++){let H=u[U];if(H.cacheKey===M){P=H,++P.usedTimes;break}}return P===void 0&&(P=new W_(i,M,S,r),u.push(P)),P}function w(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function E(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:I}}function Y_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Z_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ip(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||Z_),n.length>1&&n.sort(f||ip),s.length>1&&s.sort(f||ip)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function $_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new sp,i.set(n,[o])):s>=r.length?(o=new sp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function K_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ne};break;case"SpotLight":t={position:new L,direction:new L,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function J_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var j_=0;function Q_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ey(i){let e=new K_,t=J_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ge,o=new Ge;function a(c){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,b=0,_=0,A=0,w=0,E=0;c.sort(Q_);for(let S=0,M=c.length;S<M;S++){let P=c[S],U=P.color,B=P.intensity,H=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=U.r*B,h+=U.g*B,f+=U.b*B;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],B);E++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,W=t.get(P);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=P.shadow.matrix,v++}n.directional[d]=G,d++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(U).multiplyScalar(B),G.distance=H,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[x]=G;let ne=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,ne.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[x]=ne.matrix,P.castShadow){let W=t.get(P);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=X,_++}x++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(U).multiplyScalar(B),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=G,m++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let ne=P.shadow,W=t.get(P);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,W.shadowCameraNear=ne.camera.near,W.shadowCameraFar=ne.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=G,g++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(B),G.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==v||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==A||I.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=v,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=A,I.numLightProbes=E,n.version=j_++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let b=c[p];if(b.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(b.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function rp(i){let e=new ey(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ty(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new rp(i),e.set(s,[a])):r>=o.length?(a=new rp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iy=`uniform sampler2D shadow_pass;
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
}`;function sy(i,e,t){let n=new Qs,s=new ie,r=new ie,o=new nt,a=new Oa({depthPacking:_d}),l=new Fa,c={},u=t.maxTextureSize,h={[wn]:Xt,[Xt]:wn,[wt]:wt},f=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:ny,fragmentShader:iy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new st;g.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new mt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let p=this.type;this.render=function(w,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ui),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=p!==Gn&&this.type===Gn,H=p===Gn&&this.type!==Gn;for(let X=0,G=w.length;X<G;X++){let ne=w[X],W=ne.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let he=W.getFrameExtents();if(s.multiply(he),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/he.x),s.x=r.x*he.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/he.y),s.y=r.y*he.y,W.mapSize.y=r.y)),W.map===null||B===!0||H===!0){let _e=this.type!==Gn?{minFilter:Dt,magFilter:Dt}:{};W.map!==null&&W.map.dispose(),W.map=new Fn(s.x,s.y,_e),W.map.texture.name=ne.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let me=W.getViewportCount();for(let _e=0;_e<me;_e++){let Be=W.getViewport(_e);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),U.viewport(o),W.updateMatrices(ne,_e),n=W.getFrustum(),_(E,I,W.camera,ne,this.type)}W.isPointLightShadow!==!0&&this.type===Gn&&v(W,I),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,P)};function v(w,E){let I=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Fn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,I,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,I,d,x,null)}function b(w,E,I,S){let M=null,P=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=I.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=M.uuid,B=E.uuid,H=c[U];H===void 0&&(H={},c[U]=H);let X=H[B];X===void 0&&(X=M.clone(),H[B]=X,E.addEventListener("dispose",A)),M=X}if(M.visible=E.visible,M.wireframe=E.wireframe,S===Gn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:h[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=i.properties.get(M);U.light=I}return M}function _(w,E,I,S,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Gn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let B=e.update(w),H=w.material;if(Array.isArray(H)){let X=B.groups;for(let G=0,ne=X.length;G<ne;G++){let W=X[G],he=H[W.materialIndex];if(he&&he.visible){let me=b(w,he,S,M);w.onBeforeShadow(i,w,E,I,B,me,W),i.renderBufferDirect(I,null,B,me,w,W),w.onAfterShadow(i,w,E,I,B,me,W)}}}else if(H.visible){let X=b(w,H,S,M);w.onBeforeShadow(i,w,E,I,B,X,null),i.renderBufferDirect(I,null,B,X,w,null),w.onAfterShadow(i,w,E,I,B,X,null)}}let U=w.children;for(let B=0,H=U.length;B<H;B++)_(U[B],E,I,S,M)}function A(w){w.target.removeEventListener("dispose",A);for(let I in c){let S=c[I],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var ry={[Ya]:Za,[$a]:Ja,[rr]:ja,[Zi]:Ka,[Za]:Ya,[Ja]:$a,[ja]:rr,[Ka]:Zi};function oy(i,e){function t(){let D=!1,ue=new nt,ge=null,we=new nt(0,0,0,0);return{setMask:function(ce){ge!==ce&&!D&&(i.colorMask(ce,ce,ce,ce),ge=ce)},setLocked:function(ce){D=ce},setClear:function(ce,Q,Ce,We,ft){ft===!0&&(ce*=We,Q*=We,Ce*=We),ue.set(ce,Q,Ce,We),we.equals(ue)===!1&&(i.clearColor(ce,Q,Ce,We),we.copy(ue))},reset:function(){D=!1,ge=null,we.set(-1,0,0,0)}}}function n(){let D=!1,ue=!1,ge=null,we=null,ce=null;return{setReversed:function(Q){if(ue!==Q){let Ce=e.get("EXT_clip_control");Q?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),ue=Q;let We=ce;ce=null,this.setClear(We)}},getReversed:function(){return ue},setTest:function(Q){Q?z(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(Q){ge!==Q&&!D&&(i.depthMask(Q),ge=Q)},setFunc:function(Q){if(ue&&(Q=ry[Q]),we!==Q){switch(Q){case Ya:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case rr:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Q}},setLocked:function(Q){D=Q},setClear:function(Q){ce!==Q&&(ue&&(Q=1-Q),i.clearDepth(Q),ce=Q)},reset:function(){D=!1,ge=null,we=null,ce=null,ue=!1}}}function s(){let D=!1,ue=null,ge=null,we=null,ce=null,Q=null,Ce=null,We=null,ft=null;return{setTest:function(rt){D||(rt?z(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(rt){ue!==rt&&!D&&(i.stencilMask(rt),ue=rt)},setFunc:function(rt,Jn,Ln){(ge!==rt||we!==Jn||ce!==Ln)&&(i.stencilFunc(rt,Jn,Ln),ge=rt,we=Jn,ce=Ln)},setOp:function(rt,Jn,Ln){(Q!==rt||Ce!==Jn||We!==Ln)&&(i.stencilOp(rt,Jn,Ln),Q=rt,Ce=Jn,We=Ln)},setLocked:function(rt){D=rt},setClear:function(rt){ft!==rt&&(i.clearStencil(rt),ft=rt)},reset:function(){D=!1,ue=null,ge=null,we=null,ce=null,Q=null,Ce=null,We=null,ft=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,b=null,_=null,A=null,w=null,E=new Ne(0,0,0),I=0,S=!1,M=null,P=null,U=null,B=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ne=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=ne>=1):W.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=ne>=2);let he=null,me={},_e=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),Ze=new nt().fromArray(_e),qe=new nt().fromArray(Be);function je(D,ue,ge,we){let ce=new Uint8Array(4),Q=i.createTexture();i.bindTexture(D,Q),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<ge;Ce++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(ue+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return Q}let K={};K[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(Zi),$(!1),J(fu),z(i.CULL_FACE),j(ui);function z(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function ee(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function oe(D,ue){return h[D]!==ue?(i.bindFramebuffer(D,ue),h[D]=ue,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ue),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function se(D,ue){let ge=d,we=!1;if(D){ge=f.get(ue),ge===void 0&&(ge=[],f.set(ue,ge));let ce=D.textures;if(ge.length!==ce.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Ce=ce.length;Q<Ce;Q++)ge[Q]=i.COLOR_ATTACHMENT0+Q;ge.length=ce.length,we=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,we=!0);we&&i.drawBuffers(ge)}function Me(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let Oe={[Si]:i.FUNC_ADD,[Wf]:i.FUNC_SUBTRACT,[Xf]:i.FUNC_REVERSE_SUBTRACT};Oe[qf]=i.MIN,Oe[Yf]=i.MAX;let C={[Zf]:i.ZERO,[qa]:i.ONE,[$f]:i.SRC_COLOR,[Gs]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Qf]:i.DST_COLOR,[Jf]:i.DST_ALPHA,[Kf]:i.ONE_MINUS_SRC_COLOR,[Yi]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[jf]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function j(D,ue,ge,we,ce,Q,Ce,We,ft,rt){if(D===ui){x===!0&&(ee(i.BLEND),x=!1);return}if(x===!1&&(z(i.BLEND),x=!0),D!==Xa){if(D!==m||rt!==S){if((p!==Si||_!==Si)&&(i.blendEquation(i.FUNC_ADD),p=Si,_=Si),rt)switch(D){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cs:i.blendFunc(i.ONE,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,b=null,A=null,w=null,E.set(0,0,0),I=0,m=D,S=rt}return}ce=ce||ue,Q=Q||ge,Ce=Ce||we,(ue!==p||ce!==_)&&(i.blendEquationSeparate(Oe[ue],Oe[ce]),p=ue,_=ce),(ge!==v||we!==b||Q!==A||Ce!==w)&&(i.blendFuncSeparate(C[ge],C[we],C[Q],C[Ce]),v=ge,b=we,A=Q,w=Ce),(We.equals(E)===!1||ft!==I)&&(i.blendColor(We.r,We.g,We.b,ft),E.copy(We),I=ft),m=D,S=!1}function Z(D,ue){D.side===wt?ee(i.CULL_FACE):z(i.CULL_FACE);let ge=D.side===Xt;ue&&(ge=!ge),$(ge),D.blending===qi&&D.transparent===!1?j(ui):j(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let we=D.stencilWrite;a.setTest(we),we&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),re(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function J(D){D!==kf?(z(i.CULL_FACE),D!==P&&(D===fu?i.cullFace(i.BACK):D===Hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),P=D}function fe(D){D!==U&&(G&&i.lineWidth(D),U=D)}function re(D,ue,ge){D?(z(i.POLYGON_OFFSET_FILL),(B!==ue||H!==ge)&&(i.polygonOffset(ue,ge),B=ue,H=ge)):ee(i.POLYGON_OFFSET_FILL)}function pe(D){D?z(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function ke(D){D===void 0&&(D=i.TEXTURE0+X-1),he!==D&&(i.activeTexture(D),he=D)}function He(D,ue,ge){ge===void 0&&(he===null?ge=i.TEXTURE0+X-1:ge=he);let we=me[ge];we===void 0&&(we={type:void 0,texture:void 0},me[ge]=we),(we.type!==D||we.texture!==ue)&&(he!==ge&&(i.activeTexture(ge),he=ge),i.bindTexture(D,ue||K[D]),we.type=D,we.texture=ue)}function R(){let D=me[he];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(D){Ze.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ze.copy(D))}function ze(D){qe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),qe.copy(D))}function Pe(D,ue){let ge=c.get(ue);ge===void 0&&(ge=new WeakMap,c.set(ue,ge));let we=ge.get(D);we===void 0&&(we=i.getUniformBlockIndex(ue,D.name),ge.set(D,we))}function ye(D,ue){let we=c.get(ue).get(D);l.get(ue)!==we&&(i.uniformBlockBinding(ue,we,D.__bindingPointIndex),l.set(ue,we))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},he=null,me={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,b=null,_=null,A=null,w=null,E=new Ne(0,0,0),I=0,S=!1,M=null,P=null,U=null,B=null,H=null,Ze.set(0,0,i.canvas.width,i.canvas.height),qe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:ee,bindFramebuffer:oe,drawBuffers:se,useProgram:Me,setBlending:j,setMaterial:Z,setFlipSided:$,setCullFace:J,setLineWidth:fe,setPolygonOffset:re,setScissorTest:pe,activeTexture:ke,bindTexture:He,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:F,texImage2D:Re,texImage3D:ae,updateUBOMapping:Pe,uniformBlockBinding:ye,texStorage2D:de,texStorage3D:Ee,texSubImage2D:q,texSubImage3D:te,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ie,scissor:be,viewport:ze,reset:Ye}}function ay(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return d?new OffscreenCanvas(R,y):qs("canvas")}function x(R,y,F){let q=1,te=He(R);if((te.width>F||te.height>F)&&(q=F/Math.max(te.width,te.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Y=Math.floor(q*te.width),Ie=Math.floor(q*te.height);h===void 0&&(h=g(Y,Ie));let de=y?g(Y,Ie):h;return de.width=Y,de.height=Ie,de.getContext("2d").drawImage(R,0,0,Y,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Y+"x"+Ie+")."),de}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,y,F,q,te=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=y;if(y===i.RED&&(F===i.FLOAT&&(Y=i.R32F),F===i.HALF_FLOAT&&(Y=i.R16F),F===i.UNSIGNED_BYTE&&(Y=i.R8)),y===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.R8UI),F===i.UNSIGNED_SHORT&&(Y=i.R16UI),F===i.UNSIGNED_INT&&(Y=i.R32UI),F===i.BYTE&&(Y=i.R8I),F===i.SHORT&&(Y=i.R16I),F===i.INT&&(Y=i.R32I)),y===i.RG&&(F===i.FLOAT&&(Y=i.RG32F),F===i.HALF_FLOAT&&(Y=i.RG16F),F===i.UNSIGNED_BYTE&&(Y=i.RG8)),y===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RG8UI),F===i.UNSIGNED_SHORT&&(Y=i.RG16UI),F===i.UNSIGNED_INT&&(Y=i.RG32UI),F===i.BYTE&&(Y=i.RG8I),F===i.SHORT&&(Y=i.RG16I),F===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),F===i.UNSIGNED_INT&&(Y=i.RGB32UI),F===i.BYTE&&(Y=i.RGB8I),F===i.SHORT&&(Y=i.RGB16I),F===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),F===i.UNSIGNED_INT&&(Y=i.RGBA32UI),F===i.BYTE&&(Y=i.RGBA8I),F===i.SHORT&&(Y=i.RGBA16I),F===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),y===i.RGBA){let Ie=te?Vr:tt.getTransfer(q);F===i.FLOAT&&(Y=i.RGBA32F),F===i.HALF_FLOAT&&(Y=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Y=Ie===at?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(R,y){let F;return R?y===null||y===Ri||y===lr?F=i.DEPTH24_STENCIL8:y===gn?F=i.DEPTH32F_STENCIL8:y===ar&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ri||y===lr?F=i.DEPTH_COMPONENT24:y===gn?F=i.DEPTH_COMPONENT32F:y===ar&&(F=i.DEPTH_COMPONENT16),F}function A(R,y){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Dt&&R.minFilter!==Gt?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function w(R){let y=R.target;y.removeEventListener("dispose",w),I(y),y.isVideoTexture&&u.delete(y)}function E(R){let y=R.target;y.removeEventListener("dispose",E),M(y)}function I(R){let y=n.get(R);if(y.__webglInit===void 0)return;let F=R.source,q=f.get(F);if(q){let te=q[y.__cacheKey];te.usedTimes--,te.usedTimes===0&&S(R),Object.keys(q).length===0&&f.delete(F)}n.remove(R)}function S(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let F=R.source,q=f.get(F);delete q[y.__cacheKey],o.memory.textures--}function M(R){let y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let te=0;te<y.__webglFramebuffer[q].length;te++)i.deleteFramebuffer(y.__webglFramebuffer[q][te]);else i.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)i.deleteFramebuffer(y.__webglFramebuffer[q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let F=R.textures;for(let q=0,te=F.length;q<te;q++){let Y=n.get(F[q]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(F[q])}n.remove(R)}let P=0;function U(){P=0}function B(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function H(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function X(R,y){let F=n.get(R);if(R.isVideoTexture&&pe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){let q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(F,R,y);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+y)}function G(R,y){let F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){K(F,R,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+y)}function ne(R,y){let F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){K(F,R,y);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+y)}function W(R,y){let F=n.get(R);if(R.version>0&&F.__version!==R.version){z(F,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+y)}let he={[Ti]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[Ws]:i.MIRRORED_REPEAT},me={[Dt]:i.NEAREST,[nc]:i.NEAREST_MIPMAP_NEAREST,[hs]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[or]:i.LINEAR_MIPMAP_NEAREST,[En]:i.LINEAR_MIPMAP_LINEAR},_e={[vd]:i.NEVER,[Ad]:i.ALWAYS,[bd]:i.LESS,[wu]:i.LEQUAL,[Md]:i.EQUAL,[wd]:i.GEQUAL,[Sd]:i.GREATER,[Td]:i.NOTEQUAL};function Be(R,y){if(y.type===gn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Gt||y.magFilter===or||y.magFilter===hs||y.magFilter===En||y.minFilter===Gt||y.minFilter===or||y.minFilter===hs||y.minFilter===En)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,he[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,he[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,he[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,me[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,me[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,_e[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Dt||y.minFilter!==hs&&y.minFilter!==En||y.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ze(R,y){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",w));let q=y.source,te=f.get(q);te===void 0&&(te={},f.set(q,te));let Y=H(y);if(Y!==R.__cacheKey){te[Y]===void 0&&(te[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),te[Y].usedTimes++;let Ie=te[R.__cacheKey];Ie!==void 0&&(te[R.__cacheKey].usedTimes--,Ie.usedTimes===0&&S(y)),R.__cacheKey=Y,R.__webglTexture=te[Y].texture}return F}function qe(R,y,F){return Math.floor(Math.floor(R/F)/y)}function je(R,y,F,q){let Y=R.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,F,q,y.data);else{Y.sort((ae,be)=>ae.start-be.start);let Ie=0;for(let ae=1;ae<Y.length;ae++){let be=Y[Ie],ze=Y[ae],Pe=be.start+be.count,ye=qe(ze.start,y.width,4),Ye=qe(be.start,y.width,4);ze.start<=Pe+1&&ye===Ye&&qe(ze.start+ze.count-1,y.width,4)===ye?be.count=Math.max(be.count,ze.start+ze.count-be.start):(++Ie,Y[Ie]=ze)}Y.length=Ie+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ae=0,be=Y.length;ae<be;ae++){let ze=Y[ae],Pe=Math.floor(ze.start/4),ye=Math.ceil(ze.count/4),Ye=Pe%y.width,D=Math.floor(Pe/y.width),ue=ye,ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,Ye,D,ue,ge,F,q,y.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function K(R,y,F){let q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=i.TEXTURE_3D);let te=Ze(R,y),Y=y.source;t.bindTexture(q,R.__webglTexture,i.TEXTURE0+F);let Ie=n.get(Y);if(Y.version!==Ie.__version||te===!0){t.activeTexture(i.TEXTURE0+F);let de=tt.getPrimaries(tt.workingColorSpace),Ee=y.colorSpace===Cn?null:tt.getPrimaries(y.colorSpace),Re=y.colorSpace===Cn||de===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ae=x(y.image,!1,s.maxTextureSize);ae=ke(y,ae);let be=r.convert(y.format,y.colorSpace),ze=r.convert(y.type),Pe=b(y.internalFormat,be,ze,y.colorSpace,y.isVideoTexture);Be(q,y);let ye,Ye=y.mipmaps,D=y.isVideoTexture!==!0,ue=Ie.__version===void 0||te===!0,ge=Y.dataReady,we=A(y,ae);if(y.isDepthTexture)Pe=_(y.format===ur,y.type),ue&&(D?t.texStorage2D(i.TEXTURE_2D,1,Pe,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Pe,ae.width,ae.height,0,be,ze,null));else if(y.isDataTexture)if(Ye.length>0){D&&ue&&t.texStorage2D(i.TEXTURE_2D,we,Pe,Ye[0].width,Ye[0].height);for(let ce=0,Q=Ye.length;ce<Q;ce++)ye=Ye[ce],D?ge&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ye.width,ye.height,be,ze,ye.data):t.texImage2D(i.TEXTURE_2D,ce,Pe,ye.width,ye.height,0,be,ze,ye.data);y.generateMipmaps=!1}else D?(ue&&t.texStorage2D(i.TEXTURE_2D,we,Pe,ae.width,ae.height),ge&&je(y,ae,be,ze)):t.texImage2D(i.TEXTURE_2D,0,Pe,ae.width,ae.height,0,be,ze,ae.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Pe,Ye[0].width,Ye[0].height,ae.depth);for(let ce=0,Q=Ye.length;ce<Q;ce++)if(ye=Ye[ce],y.format!==cn)if(be!==null)if(D){if(ge)if(y.layerUpdates.size>0){let Ce=Lu(ye.width,ye.height,y.format,y.type);for(let We of y.layerUpdates){let ft=ye.data.subarray(We*Ce/ye.data.BYTES_PER_ELEMENT,(We+1)*Ce/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,We,ye.width,ye.height,1,be,ft)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ye.width,ye.height,ae.depth,be,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Pe,ye.width,ye.height,ae.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ye.width,ye.height,ae.depth,be,ze,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Pe,ye.width,ye.height,ae.depth,0,be,ze,ye.data)}else{D&&ue&&t.texStorage2D(i.TEXTURE_2D,we,Pe,Ye[0].width,Ye[0].height);for(let ce=0,Q=Ye.length;ce<Q;ce++)ye=Ye[ce],y.format!==cn?be!==null?D?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,ye.width,ye.height,be,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Pe,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ge&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ye.width,ye.height,be,ze,ye.data):t.texImage2D(i.TEXTURE_2D,ce,Pe,ye.width,ye.height,0,be,ze,ye.data)}else if(y.isDataArrayTexture)if(D){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Pe,ae.width,ae.height,ae.depth),ge)if(y.layerUpdates.size>0){let ce=Lu(ae.width,ae.height,y.format,y.type);for(let Q of y.layerUpdates){let Ce=ae.data.subarray(Q*ce/ae.data.BYTES_PER_ELEMENT,(Q+1)*ce/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ae.width,ae.height,1,be,ze,Ce)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,be,ze,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,ae.width,ae.height,ae.depth,0,be,ze,ae.data);else if(y.isData3DTexture)D?(ue&&t.texStorage3D(i.TEXTURE_3D,we,Pe,ae.width,ae.height,ae.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,be,ze,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,ae.width,ae.height,ae.depth,0,be,ze,ae.data);else if(y.isFramebufferTexture){if(ue)if(D)t.texStorage2D(i.TEXTURE_2D,we,Pe,ae.width,ae.height);else{let ce=ae.width,Q=ae.height;for(let Ce=0;Ce<we;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Pe,ce,Q,0,be,ze,null),ce>>=1,Q>>=1}}else if(Ye.length>0){if(D&&ue){let ce=He(Ye[0]);t.texStorage2D(i.TEXTURE_2D,we,Pe,ce.width,ce.height)}for(let ce=0,Q=Ye.length;ce<Q;ce++)ye=Ye[ce],D?ge&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,be,ze,ye):t.texImage2D(i.TEXTURE_2D,ce,Pe,be,ze,ye);y.generateMipmaps=!1}else if(D){if(ue){let ce=He(ae);t.texStorage2D(i.TEXTURE_2D,we,Pe,ce.width,ce.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,ze,ae)}else t.texImage2D(i.TEXTURE_2D,0,Pe,be,ze,ae);m(y)&&p(q),Ie.__version=Y.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function z(R,y,F){if(y.image.length!==6)return;let q=Ze(R,y),te=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+F);let Y=n.get(te);if(te.version!==Y.__version||q===!0){t.activeTexture(i.TEXTURE0+F);let Ie=tt.getPrimaries(tt.workingColorSpace),de=y.colorSpace===Cn?null:tt.getPrimaries(y.colorSpace),Ee=y.colorSpace===Cn||Ie===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Re=y.isCompressedTexture||y.image[0].isCompressedTexture,ae=y.image[0]&&y.image[0].isDataTexture,be=[];for(let Q=0;Q<6;Q++)!Re&&!ae?be[Q]=x(y.image[Q],!0,s.maxCubemapSize):be[Q]=ae?y.image[Q].image:y.image[Q],be[Q]=ke(y,be[Q]);let ze=be[0],Pe=r.convert(y.format,y.colorSpace),ye=r.convert(y.type),Ye=b(y.internalFormat,Pe,ye,y.colorSpace),D=y.isVideoTexture!==!0,ue=Y.__version===void 0||q===!0,ge=te.dataReady,we=A(y,ze);Be(i.TEXTURE_CUBE_MAP,y);let ce;if(Re){D&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Ye,ze.width,ze.height);for(let Q=0;Q<6;Q++){ce=be[Q].mipmaps;for(let Ce=0;Ce<ce.length;Ce++){let We=ce[Ce];y.format!==cn?Pe!==null?D?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,0,0,We.width,We.height,Pe,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,Ye,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,0,0,We.width,We.height,Pe,ye,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,Ye,We.width,We.height,0,Pe,ye,We.data)}}}else{if(ce=y.mipmaps,D&&ue){ce.length>0&&we++;let Q=He(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Ye,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ae){D?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,be[Q].width,be[Q].height,Pe,ye,be[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ye,be[Q].width,be[Q].height,0,Pe,ye,be[Q].data);for(let Ce=0;Ce<ce.length;Ce++){let ft=ce[Ce].image[Q].image;D?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,0,0,ft.width,ft.height,Pe,ye,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,Ye,ft.width,ft.height,0,Pe,ye,ft.data)}}else{D?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Pe,ye,be[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ye,Pe,ye,be[Q]);for(let Ce=0;Ce<ce.length;Ce++){let We=ce[Ce];D?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,0,0,Pe,ye,We.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,Ye,Pe,ye,We.image[Q])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),Y.__version=te.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ee(R,y,F,q,te,Y){let Ie=r.convert(F.format,F.colorSpace),de=r.convert(F.type),Ee=b(F.internalFormat,Ie,de,F.colorSpace),Re=n.get(y),ae=n.get(F);if(ae.__renderTarget=y,!Re.__hasExternalTextures){let be=Math.max(1,y.width>>Y),ze=Math.max(1,y.height>>Y);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,Y,Ee,be,ze,y.depth,0,Ie,de,null):t.texImage2D(te,Y,Ee,be,ze,0,Ie,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),re(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,te,ae.__webglTexture,0,fe(y)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,te,ae.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(R,y,F){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let q=y.depthTexture,te=q&&q.isDepthTexture?q.type:null,Y=_(y.stencilBuffer,te),Ie=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=fe(y);re(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Y,y.width,y.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Y,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Y,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,R)}else{let q=y.textures;for(let te=0;te<q.length;te++){let Y=q[te],Ie=r.convert(Y.format,Y.colorSpace),de=r.convert(Y.type),Ee=b(Y.internalFormat,Ie,de,Y.colorSpace),Re=fe(y);F&&re(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Ee,y.width,y.height):re(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Ee,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);let te=q.__webglTexture,Y=fe(y);if(y.depthTexture.format===Xs)re(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(y.depthTexture.format===ur)re(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Me(R){let y=n.get(R),F=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){let te=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",te)};q.addEventListener("dispose",te),y.__depthDisposeCallback=te}y.__boundDepthTexture=q}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let q=R.texture.mipmaps;q&&q.length>0?se(y.__webglFramebuffer[0],R):se(y.__webglFramebuffer,R)}else if(F){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=i.createRenderbuffer(),oe(y.__webglDepthbuffer[q],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,Y)}}else{let q=R.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),oe(y.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(R,y,F){let q=n.get(R);y!==void 0&&ee(q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Me(R)}function C(R){let y=R.texture,F=n.get(R),q=n.get(y);R.addEventListener("dispose",E);let te=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Ie=te.length>1;if(Ie||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=y.version,o.memory.textures++),Y){F.__webglFramebuffer=[];for(let de=0;de<6;de++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[de]=[];for(let Ee=0;Ee<y.mipmaps.length;Ee++)F.__webglFramebuffer[de][Ee]=i.createFramebuffer()}else F.__webglFramebuffer[de]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let de=0;de<y.mipmaps.length;de++)F.__webglFramebuffer[de]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let de=0,Ee=te.length;de<Ee;de++){let Re=n.get(te[de]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&re(R)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let de=0;de<te.length;de++){let Ee=te[de];F.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[de]);let Re=r.convert(Ee.format,Ee.colorSpace),ae=r.convert(Ee.type),be=b(Ee.internalFormat,Re,ae,Ee.colorSpace,R.isXRRenderTarget===!0),ze=fe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,be,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,F.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(F.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Be(i.TEXTURE_CUBE_MAP,y);for(let de=0;de<6;de++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ee=0;Ee<y.mipmaps.length;Ee++)ee(F.__webglFramebuffer[de][Ee],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee);else ee(F.__webglFramebuffer[de],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let de=0,Ee=te.length;de<Ee;de++){let Re=te[de],ae=n.get(Re),be=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(be=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ae.__webglTexture),Be(be,Re),ee(F.__webglFramebuffer,R,Re,i.COLOR_ATTACHMENT0+de,be,0),m(Re)&&p(be)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,q.__webglTexture),Be(de,y),y.mipmaps&&y.mipmaps.length>0)for(let Ee=0;Ee<y.mipmaps.length;Ee++)ee(F.__webglFramebuffer[Ee],R,y,i.COLOR_ATTACHMENT0,de,Ee);else ee(F.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,de,0);m(y)&&p(de),t.unbindTexture()}R.depthBuffer&&Me(R)}function j(R){let y=R.textures;for(let F=0,q=y.length;F<q;F++){let te=y[F];if(m(te)){let Y=v(R),Ie=n.get(te).__webglTexture;t.bindTexture(Y,Ie),p(Y),t.unbindTexture()}}}let Z=[],$=[];function J(R){if(R.samples>0){if(re(R)===!1){let y=R.textures,F=R.width,q=R.height,te=i.COLOR_BUFFER_BIT,Y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(R),de=y.length>1;if(de)for(let Re=0;Re<y.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Ee=R.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Re=0;Re<y.length;Re++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let ae=n.get(y[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,F,q,0,0,F,q,te,i.NEAREST),l===!0&&(Z.length=0,$.length=0,Z.push(i.COLOR_ATTACHMENT0+Re),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Z.push(Y),$.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Re=0;Re<y.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let ae=n.get(y[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function fe(R){return Math.min(s.maxSamples,R.samples)}function re(R){let y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function pe(R){let y=o.render.frame;u.get(R)!==y&&(u.set(R,y),R.update())}function ke(R,y){let F=R.colorSpace,q=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==Ut&&F!==Cn&&(tt.getTransfer(F)===at?(q!==cn||te!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function He(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=G,this.setTexture3D=ne,this.setTextureCube=W,this.rebindTextures=Oe,this.setupRenderTarget=C,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=re}function cy(i,e){function t(n,s=Cn){let r,o=tt.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xu)return i.BYTE;if(n===_u)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===cr)return i.HALF_FLOAT;if(n===bu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===cn)return i.RGBA;if(n===Xs)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===oc)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===Su)return i.RG;if(n===cc)return i.RG_INTEGER;if(n===lc)return i.RGBA_INTEGER;if(n===Ao||n===Eo||n===Ro||n===Co)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===hc||n===fc||n===dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pc||n===mc||n===gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pc||n===mc)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xc||n===_c||n===yc||n===vc||n===bc||n===Mc||n===Sc||n===Tc||n===wc||n===Ac||n===Ec||n===Rc||n===Cc||n===Ic)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ec)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pc||n===Lc||n===Dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Pc)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===Nc||n===Oc||n===Fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ly=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uy=`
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

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new to(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:ly,fragmentShader:uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qu=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Xu,p={},v=t.getContextAttributes(),b=null,_=null,A=[],w=[],E=new ie,I=null,S=new St;S.viewport=new nt;let M=new St;M.viewport=new nt;let P=[S,M],U=new Wa,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let z=A[K];return z===void 0&&(z=new $s,A[K]=z),z.getTargetRaySpace()},this.getControllerGrip=function(K){let z=A[K];return z===void 0&&(z=new $s,A[K]=z),z.getGripSpace()},this.getHand=function(K){let z=A[K];return z===void 0&&(z=new $s,A[K]=z),z.getHandSpace()};function X(K){let z=w.indexOf(K.inputSource);if(z===-1)return;let ee=A[z];ee!==void 0&&(ee.update(K.inputSource,K.frame,c||o),ee.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ne);for(let K=0;K<A.length;K++){let z=w[K];z!==null&&(w[K]=null,A[K].disconnect(z))}B=null,H=null,m.reset();for(let K in p)delete p[K];e.setRenderTarget(b),d=null,f=null,h=null,s=null,_=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,oe=null,se=null;v.depth&&(se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=v.stencil?ur:Xs,oe=v.stencil?lr:Ri);let Me={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Fn(f.textureWidth,f.textureHeight,{format:cn,type:Rn,depthTexture:new eo(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Fn(d.framebufferWidth,d.framebufferHeight,{format:cn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(K){for(let z=0;z<K.removed.length;z++){let ee=K.removed[z],oe=w.indexOf(ee);oe>=0&&(w[oe]=null,A[oe].disconnect(ee))}for(let z=0;z<K.added.length;z++){let ee=K.added[z],oe=w.indexOf(ee);if(oe===-1){for(let Me=0;Me<A.length;Me++)if(Me>=w.length){w.push(ee),oe=Me;break}else if(w[Me]===null){w[Me]=ee,oe=Me;break}if(oe===-1)break}let se=A[oe];se&&se.connect(ee)}}let W=new L,he=new L;function me(K,z,ee){W.setFromMatrixPosition(z.matrixWorld),he.setFromMatrixPosition(ee.matrixWorld);let oe=W.distanceTo(he),se=z.projectionMatrix.elements,Me=ee.projectionMatrix.elements,Oe=se[14]/(se[10]-1),C=se[14]/(se[10]+1),j=(se[9]+1)/se[5],Z=(se[9]-1)/se[5],$=(se[8]-1)/se[0],J=(Me[8]+1)/Me[0],fe=Oe*$,re=Oe*J,pe=oe/(-$+J),ke=pe*-$;if(z.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ke),K.translateZ(pe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),se[10]===-1)K.projectionMatrix.copy(z.projectionMatrix),K.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let He=Oe+pe,R=C+pe,y=fe-ke,F=re+(oe-ke),q=j*C/R*He,te=Z*C/R*He;K.projectionMatrix.makePerspective(y,F,q,te,He,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function _e(K,z){z===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(z.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let z=K.near,ee=K.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(ee=m.depthFar)),U.near=M.near=S.near=z,U.far=M.far=S.far=ee,(B!==U.near||H!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,H=U.far),U.layers.mask=K.layers.mask|6,S.layers.mask=U.layers.mask&3,M.layers.mask=U.layers.mask&5;let oe=K.parent,se=U.cameras;_e(U,oe);for(let Me=0;Me<se.length;Me++)_e(se[Me],oe);se.length===2?me(U,S,M):U.projectionMatrix.copy(S.projectionMatrix),Be(K,U,oe)};function Be(K,z,ee){ee===null?K.matrix.copy(z.matrixWorld):(K.matrix.copy(ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(z.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(z.projectionMatrix),K.projectionMatrixInverse.copy(z.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ji*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(K){return p[K]};let Ze=null;function qe(K,z){if(u=z.getViewerPose(c||o),g=z,u!==null){let ee=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let oe=!1;ee.length!==U.cameras.length&&(U.cameras.length=0,oe=!0);for(let C=0;C<ee.length;C++){let j=ee[C],Z=null;if(d!==null)Z=d.getViewport(j);else{let J=h.getViewSubImage(f,j);Z=J.viewport,C===0&&(e.setRenderTargetTextures(_,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(_))}let $=P[C];$===void 0&&($=new St,$.layers.enable(C),$.viewport=new nt,P[C]=$),$.matrix.fromArray(j.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(j.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Z.x,Z.y,Z.width,Z.height),C===0&&(U.matrix.copy($.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),oe===!0&&U.cameras.push($)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let C=h.getDepthInformation(ee[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let C=0;C<ee.length;C++){let j=ee[C].camera;if(j){let Z=p[j];Z||(Z=new to,p[j]=Z);let $=h.getCameraImage(j);Z.sourceTexture=$}}}}for(let ee=0;ee<A.length;ee++){let oe=w[ee],se=A[ee];oe!==null&&se!==void 0&&se.update(oe,z,c||o)}Ze&&Ze(K,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let je=new op;je.setAnimationLoop(qe),this.setAnimationLoop=function(K){Ze=K},this.dispose=function(){}}},ps=new mn,hy=new Ge;function fy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ru(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),b=v.envMap,_=v.envMapRotation;b&&(m.envMap.value=b,ps.copy(_),ps.x*=-1,ps.y*=-1,ps.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),m.envMapRotation.value.setFromMatrix4(hy.makeRotationFromEuler(ps)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dy(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let _=b.program;n.uniformBlockBinding(v,_)}function c(v,b){let _=s[v.id];_===void 0&&(g(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(v,A);let w=e.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function u(v){let b=h();v.__bindingPointIndex=b;let _=i.createBuffer(),A=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let b=s[v.id],_=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,E=_.length;w<E;w++){let I=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,M=I.length;S<M;S++){let P=I[S];if(d(P,w,S,A)===!0){let U=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],H=0;for(let X=0;X<B.length;X++){let G=B[X],ne=x(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,U+H,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,H),H+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,b,_,A){let w=v.value,E=b+"_"+_;if(A[E]===void 0)return typeof w=="number"||typeof w=="boolean"?A[E]=w:A[E]=w.clone(),!0;{let I=A[E];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return A[E]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(v){let b=v.uniforms,_=0,A=16;for(let E=0,I=b.length;E<I;E++){let S=Array.isArray(b[E])?b[E]:[b[E]];for(let M=0,P=S.length;M<P;M++){let U=S[M],B=Array.isArray(U.value)?U.value:[U.value];for(let H=0,X=B.length;H<X;H++){let G=B[H],ne=x(G),W=_%A,he=W%ne.boundary,me=W+he;_+=he,me!==0&&A-me<ne.storage&&(_+=A-me),U.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=ne.storage}}}let w=_%A;return w>0&&(_+=A-w),v.__size=_,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){let b=v.target;b.removeEventListener("dispose",m);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Wc=class{constructor(e={}){let{canvas:t=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=bt;let w=0,E=0,I=null,S=-1,M=null,P=new nt,U=new nt,B=null,H=new Ne(0),X=0,G=t.width,ne=t.height,W=1,he=null,me=null,_e=new nt(0,0,G,ne),Be=new nt(0,0,G,ne),Ze=!1,qe=new Qs,je=!1,K=!1,z=new Ge,ee=new L,oe=new nt,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Oe(){return I===null?W:1}let C=n;function j(T,N){return t.getContext(T,N)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ce,!1),C===null){let N="webgl2";if(C=j(N,T),C===null)throw j(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Z,$,J,fe,re,pe,ke,He,R,y,F,q,te,Y,Ie,de,Ee,Re,ae,be,ze,Pe,ye,Ye;function D(){Z=new P1(C),Z.init(),Pe=new cy(C,Z),$=new T1(C,Z,e,Pe),J=new oy(C,Z),$.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),fe=new U1(C),re=new Y_,pe=new ay(C,Z,J,re,$,Pe,fe),ke=new A1(_),He=new I1(_),R=new V0(C),ye=new M1(C,R),y=new L1(C,R,fe,ye),F=new O1(C,y,R,fe),ae=new N1(C,$,pe),de=new w1(re),q=new q_(_,ke,He,Z,$,ye,de),te=new fy(_,re),Y=new $_,Ie=new ty(Z),Re=new b1(_,ke,He,J,F,d,l),Ee=new sy(_,F,$),Ye=new dy(C,fe,$,J),be=new S1(C,Z,fe),ze=new D1(C,Z,fe),fe.programs=q.programs,_.capabilities=$,_.extensions=Z,_.properties=re,_.renderLists=Y,_.shadowMap=Ee,_.state=J,_.info=fe}D();let ue=new qu(_,C);this.xr=ue,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let T=Z.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Z.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(G,ne,!1))},this.getSize=function(T){return T.set(G,ne)},this.setSize=function(T,N,V=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,ne=N,t.width=Math.floor(T*W),t.height=Math.floor(N*W),V===!0&&(t.style.width=T+"px",t.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(G*W,ne*W).floor()},this.setDrawingBufferSize=function(T,N,V){G=T,ne=N,W=V,t.width=Math.floor(T*V),t.height=Math.floor(N*V),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(_e)},this.setViewport=function(T,N,V,k){T.isVector4?_e.set(T.x,T.y,T.z,T.w):_e.set(T,N,V,k),J.viewport(P.copy(_e).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Be)},this.setScissor=function(T,N,V,k){T.isVector4?Be.set(T.x,T.y,T.z,T.w):Be.set(T,N,V,k),J.scissor(U.copy(Be).multiplyScalar(W).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(T){J.setScissorTest(Ze=T)},this.setOpaqueSort=function(T){he=T},this.setTransparentSort=function(T){me=T},this.getClearColor=function(T){return T.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,V=!0){let k=0;if(T){let O=!1;if(I!==null){let le=I.texture.format;O=le===lc||le===cc||le===ac}if(O){let le=I.texture.type,ve=le===Rn||le===Ri||le===ar||le===lr||le===sc||le===rc,Ae=Re.getClearColor(),Se=Re.getClearAlpha(),Fe=Ae.r,Ve=Ae.g,De=Ae.b;ve?(g[0]=Fe,g[1]=Ve,g[2]=De,g[3]=Se,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=Fe,x[1]=Ve,x[2]=De,x[3]=Se,C.clearBufferiv(C.COLOR,0,x))}else k|=C.COLOR_BUFFER_BIT}N&&(k|=C.DEPTH_BUFFER_BIT),V&&(k|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Re.dispose(),Y.dispose(),Ie.dispose(),re.dispose(),ke.dispose(),He.dispose(),F.dispose(),ye.dispose(),Ye.dispose(),q.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Ln),ue.removeEventListener("sessionend",Yh),zi.stop()};function ge(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=fe.autoReset,N=Ee.enabled,V=Ee.autoUpdate,k=Ee.needsUpdate,O=Ee.type;D(),fe.autoReset=T,Ee.enabled=N,Ee.autoUpdate=V,Ee.needsUpdate=k,Ee.type=O}function ce(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Q(T){let N=T.target;N.removeEventListener("dispose",Q),Ce(N)}function Ce(T){We(T),re.remove(T)}function We(T){let N=re.get(T).programs;N!==void 0&&(N.forEach(function(V){q.releaseProgram(V)}),T.isShaderMaterial&&q.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,V,k,O,le){N===null&&(N=se);let ve=O.isMesh&&O.matrixWorld.determinant()<0,Ae=am(T,N,V,k,O);J.setMaterial(k,ve);let Se=V.index,Fe=1;if(k.wireframe===!0){if(Se=y.getWireframeAttribute(V),Se===void 0)return;Fe=2}let Ve=V.drawRange,De=V.attributes.position,et=Ve.start*Fe,ct=(Ve.start+Ve.count)*Fe;le!==null&&(et=Math.max(et,le.start*Fe),ct=Math.min(ct,(le.start+le.count)*Fe)),Se!==null?(et=Math.max(et,0),ct=Math.min(ct,Se.count)):De!=null&&(et=Math.max(et,0),ct=Math.min(ct,De.count));let vt=ct-et;if(vt<0||vt===1/0)return;ye.setup(O,k,Ae,V,Se);let pt,ut=be;if(Se!==null&&(pt=R.get(Se),ut=ze,ut.setIndex(pt)),O.isMesh)k.wireframe===!0?(J.setLineWidth(k.wireframeLinewidth*Oe()),ut.setMode(C.LINES)):ut.setMode(C.TRIANGLES);else if(O.isLine){let Ue=k.linewidth;Ue===void 0&&(Ue=1),J.setLineWidth(Ue*Oe()),O.isLineSegments?ut.setMode(C.LINES):O.isLineLoop?ut.setMode(C.LINE_LOOP):ut.setMode(C.LINE_STRIP)}else O.isPoints?ut.setMode(C.POINTS):O.isSprite&&ut.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))ut.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ue=O._multiDrawStarts,xt=O._multiDrawCounts,it=O._multiDrawCount,Qt=Se?R.get(Se).bytesPerElement:1,Es=re.get(k).currentProgram.getUniforms();for(let en=0;en<it;en++)Es.setValue(C,"_gl_DrawID",en),ut.render(Ue[en]/Qt,xt[en])}else if(O.isInstancedMesh)ut.renderInstances(et,vt,O.count);else if(V.isInstancedBufferGeometry){let Ue=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,xt=Math.min(V.instanceCount,Ue);ut.renderInstances(et,vt,xt)}else ut.render(et,vt)};function ft(T,N,V){T.transparent===!0&&T.side===wt&&T.forceSinglePass===!1?(T.side=Xt,T.needsUpdate=!0,Zo(T,N,V),T.side=wn,T.needsUpdate=!0,Zo(T,N,V),T.side=wt):Zo(T,N,V)}this.compile=function(T,N,V=null){V===null&&(V=T),p=Ie.get(V),p.init(N),b.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),T!==V&&T.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let k=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let le=O.material;if(le)if(Array.isArray(le))for(let ve=0;ve<le.length;ve++){let Ae=le[ve];ft(Ae,V,O),k.add(Ae)}else ft(le,V,O),k.add(le)}),p=b.pop(),k},this.compileAsync=function(T,N,V=null){let k=this.compile(T,N,V);return new Promise(O=>{function le(){if(k.forEach(function(ve){re.get(ve).currentProgram.isReady()&&k.delete(ve)}),k.size===0){O(T);return}setTimeout(le,10)}Z.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let rt=null;function Jn(T){rt&&rt(T)}function Ln(){zi.stop()}function Yh(){zi.start()}let zi=new op;zi.setAnimationLoop(Jn),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(T){rt=T,ue.setAnimationLoop(T),T===null?zi.stop():zi.start()},ue.addEventListener("sessionstart",Ln),ue.addEventListener("sessionend",Yh),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(N),N=ue.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,N,I),p=Ie.get(T,b.length),p.init(N),b.push(p),z.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),qe.setFromProjectionMatrix(z,Tn,N.reversedDepth),K=this.localClippingEnabled,je=de.init(this.clippingPlanes,K),m=Y.get(T,v.length),m.init(),v.push(m),ue.enabled===!0&&ue.isPresenting===!0){let le=_.xr.getDepthSensingMesh();le!==null&&yl(le,N,-1/0,_.sortObjects)}yl(T,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(he,me),Me=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Me&&Re.addToRenderList(m,T),this.info.render.frame++,je===!0&&de.beginShadows();let V=p.state.shadowsArray;Ee.render(V,T,N),je===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,O=m.transmissive;if(p.setupLights(),N.isArrayCamera){let le=N.cameras;if(O.length>0)for(let ve=0,Ae=le.length;ve<Ae;ve++){let Se=le[ve];$h(k,O,T,Se)}Me&&Re.render(T);for(let ve=0,Ae=le.length;ve<Ae;ve++){let Se=le[ve];Zh(m,T,Se,Se.viewport)}}else O.length>0&&$h(k,O,T,N),Me&&Re.render(T),Zh(m,T,N);I!==null&&E===0&&(pe.updateMultisampleRenderTarget(I),pe.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(_,T,N),ye.resetDefaultState(),S=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],je===!0&&de.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function yl(T,N,V,k){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||qe.intersectsSprite(T)){k&&oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(z);let ve=F.update(T),Ae=T.material;Ae.visible&&m.push(T,ve,Ae,V,oe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||qe.intersectsObject(T))){let ve=F.update(T),Ae=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),oe.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),oe.copy(ve.boundingSphere.center)),oe.applyMatrix4(T.matrixWorld).applyMatrix4(z)),Array.isArray(Ae)){let Se=ve.groups;for(let Fe=0,Ve=Se.length;Fe<Ve;Fe++){let De=Se[Fe],et=Ae[De.materialIndex];et&&et.visible&&m.push(T,ve,et,V,oe.z,De)}}else Ae.visible&&m.push(T,ve,Ae,V,oe.z,null)}}let le=T.children;for(let ve=0,Ae=le.length;ve<Ae;ve++)yl(le[ve],N,V,k)}function Zh(T,N,V,k){let O=T.opaque,le=T.transmissive,ve=T.transparent;p.setupLightsView(V),je===!0&&de.setGlobalState(_.clippingPlanes,V),k&&J.viewport(P.copy(k)),O.length>0&&Yo(O,N,V),le.length>0&&Yo(le,N,V),ve.length>0&&Yo(ve,N,V),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function $h(T,N,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new Fn(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?cr:Rn,minFilter:En,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let le=p.state.transmissionRenderTarget[k.id],ve=k.viewport||P;le.setSize(ve.z*_.transmissionResolutionScale,ve.w*_.transmissionResolutionScale);let Ae=_.getRenderTarget(),Se=_.getActiveCubeFace(),Fe=_.getActiveMipmapLevel();_.setRenderTarget(le),_.getClearColor(H),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),Me&&Re.render(V);let Ve=_.toneMapping;_.toneMapping=hi;let De=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),je===!0&&de.setGlobalState(_.clippingPlanes,k),Yo(T,V,k),pe.updateMultisampleRenderTarget(le),pe.updateRenderTargetMipmap(le),Z.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ct=0,vt=N.length;ct<vt;ct++){let pt=N[ct],ut=pt.object,Ue=pt.geometry,xt=pt.material,it=pt.group;if(xt.side===wt&&ut.layers.test(k.layers)){let Qt=xt.side;xt.side=Xt,xt.needsUpdate=!0,Kh(ut,V,k,Ue,xt,it),xt.side=Qt,xt.needsUpdate=!0,et=!0}}et===!0&&(pe.updateMultisampleRenderTarget(le),pe.updateRenderTargetMipmap(le))}_.setRenderTarget(Ae,Se,Fe),_.setClearColor(H,X),De!==void 0&&(k.viewport=De),_.toneMapping=Ve}function Yo(T,N,V){let k=N.isScene===!0?N.overrideMaterial:null;for(let O=0,le=T.length;O<le;O++){let ve=T[O],Ae=ve.object,Se=ve.geometry,Fe=ve.group,Ve=ve.material;Ve.allowOverride===!0&&k!==null&&(Ve=k),Ae.layers.test(V.layers)&&Kh(Ae,N,V,Se,Ve,Fe)}}function Kh(T,N,V,k,O,le){T.onBeforeRender(_,N,V,k,O,le),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(_,N,V,k,T,le),O.transparent===!0&&O.side===wt&&O.forceSinglePass===!1?(O.side=Xt,O.needsUpdate=!0,_.renderBufferDirect(V,N,k,O,T,le),O.side=wn,O.needsUpdate=!0,_.renderBufferDirect(V,N,k,O,T,le),O.side=wt):_.renderBufferDirect(V,N,k,O,T,le),T.onAfterRender(_,N,V,k,O,le)}function Zo(T,N,V){N.isScene!==!0&&(N=se);let k=re.get(T),O=p.state.lights,le=p.state.shadowsArray,ve=O.state.version,Ae=q.getParameters(T,O.state,le,N,V),Se=q.getProgramCacheKey(Ae),Fe=k.programs;k.environment=T.isMeshStandardMaterial?N.environment:null,k.fog=N.fog,k.envMap=(T.isMeshStandardMaterial?He:ke).get(T.envMap||k.environment),k.envMapRotation=k.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",Q),Fe=new Map,k.programs=Fe);let Ve=Fe.get(Se);if(Ve!==void 0){if(k.currentProgram===Ve&&k.lightsStateVersion===ve)return jh(T,Ae),Ve}else Ae.uniforms=q.getUniforms(T),T.onBeforeCompile(Ae,_),Ve=q.acquireProgram(Ae,Se),Fe.set(Se,Ve),k.uniforms=Ae.uniforms;let De=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(De.clippingPlanes=de.uniform),jh(T,Ae),k.needsLights=lm(T),k.lightsStateVersion=ve,k.needsLights&&(De.ambientLightColor.value=O.state.ambient,De.lightProbe.value=O.state.probe,De.directionalLights.value=O.state.directional,De.directionalLightShadows.value=O.state.directionalShadow,De.spotLights.value=O.state.spot,De.spotLightShadows.value=O.state.spotShadow,De.rectAreaLights.value=O.state.rectArea,De.ltc_1.value=O.state.rectAreaLTC1,De.ltc_2.value=O.state.rectAreaLTC2,De.pointLights.value=O.state.point,De.pointLightShadows.value=O.state.pointShadow,De.hemisphereLights.value=O.state.hemi,De.directionalShadowMap.value=O.state.directionalShadowMap,De.directionalShadowMatrix.value=O.state.directionalShadowMatrix,De.spotShadowMap.value=O.state.spotShadowMap,De.spotLightMatrix.value=O.state.spotLightMatrix,De.spotLightMap.value=O.state.spotLightMap,De.pointShadowMap.value=O.state.pointShadowMap,De.pointShadowMatrix.value=O.state.pointShadowMatrix),k.currentProgram=Ve,k.uniformsList=null,Ve}function Jh(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=pr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function jh(T,N){let V=re.get(T);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function am(T,N,V,k,O){N.isScene!==!0&&(N=se),pe.resetTextureUnits();let le=N.fog,ve=k.isMeshStandardMaterial?N.environment:null,Ae=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ut,Se=(k.isMeshStandardMaterial?He:ke).get(k.envMap||ve),Fe=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ve=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),De=!!V.morphAttributes.position,et=!!V.morphAttributes.normal,ct=!!V.morphAttributes.color,vt=hi;k.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(vt=_.toneMapping);let pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ut=pt!==void 0?pt.length:0,Ue=re.get(k),xt=p.state.lights;if(je===!0&&(K===!0||T!==M)){let kt=T===M&&k.id===S;de.setState(k,T,kt)}let it=!1;k.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==xt.state.version||Ue.outputColorSpace!==Ae||O.isBatchedMesh&&Ue.batching===!1||!O.isBatchedMesh&&Ue.batching===!0||O.isBatchedMesh&&Ue.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ue.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ue.instancing===!1||!O.isInstancedMesh&&Ue.instancing===!0||O.isSkinnedMesh&&Ue.skinning===!1||!O.isSkinnedMesh&&Ue.skinning===!0||O.isInstancedMesh&&Ue.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ue.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ue.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ue.instancingMorph===!1&&O.morphTexture!==null||Ue.envMap!==Se||k.fog===!0&&Ue.fog!==le||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==de.numPlanes||Ue.numIntersection!==de.numIntersection)||Ue.vertexAlphas!==Fe||Ue.vertexTangents!==Ve||Ue.morphTargets!==De||Ue.morphNormals!==et||Ue.morphColors!==ct||Ue.toneMapping!==vt||Ue.morphTargetsCount!==ut)&&(it=!0):(it=!0,Ue.__version=k.version);let Qt=Ue.currentProgram;it===!0&&(Qt=Zo(k,N,O));let Es=!1,en=!1,Ar=!1,_t=Qt.getUniforms(),un=Ue.uniforms;if(J.useProgram(Qt.program)&&(Es=!0,en=!0,Ar=!0),k.id!==S&&(S=k.id,en=!0),Es||M!==T){J.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_t.setValue(C,"projectionMatrix",T.projectionMatrix),_t.setValue(C,"viewMatrix",T.matrixWorldInverse);let Yt=_t.map.cameraPosition;Yt!==void 0&&Yt.setValue(C,ee.setFromMatrixPosition(T.matrixWorld)),$.logarithmicDepthBuffer&&_t.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&_t.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,en=!0,Ar=!0)}if(O.isSkinnedMesh){_t.setOptional(C,O,"bindMatrix"),_t.setOptional(C,O,"bindMatrixInverse");let kt=O.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),_t.setValue(C,"boneTexture",kt.boneTexture,pe))}O.isBatchedMesh&&(_t.setOptional(C,O,"batchingTexture"),_t.setValue(C,"batchingTexture",O._matricesTexture,pe),_t.setOptional(C,O,"batchingIdTexture"),_t.setValue(C,"batchingIdTexture",O._indirectTexture,pe),_t.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&_t.setValue(C,"batchingColorTexture",O._colorsTexture,pe));let hn=V.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&ae.update(O,V,Qt),(en||Ue.receiveShadow!==O.receiveShadow)&&(Ue.receiveShadow=O.receiveShadow,_t.setValue(C,"receiveShadow",O.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(un.envMap.value=Se,un.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&N.environment!==null&&(un.envMapIntensity.value=N.environmentIntensity),en&&(_t.setValue(C,"toneMappingExposure",_.toneMappingExposure),Ue.needsLights&&cm(un,Ar),le&&k.fog===!0&&te.refreshFogUniforms(un,le),te.refreshMaterialUniforms(un,k,W,ne,p.state.transmissionRenderTarget[T.id]),pr.upload(C,Jh(Ue),un,pe)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(pr.upload(C,Jh(Ue),un,pe),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&_t.setValue(C,"center",O.center),_t.setValue(C,"modelViewMatrix",O.modelViewMatrix),_t.setValue(C,"normalMatrix",O.normalMatrix),_t.setValue(C,"modelMatrix",O.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let kt=k.uniformsGroups;for(let Yt=0,vl=kt.length;Yt<vl;Yt++){let Vi=kt[Yt];Ye.update(Vi,Qt),Ye.bind(Vi,Qt)}}return Qt}function cm(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function lm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,N,V){let k=re.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),re.get(T.texture).__webglTexture=N,re.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let V=re.get(T);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};let um=C.createFramebuffer();this.setRenderTarget=function(T,N=0,V=0){I=T,w=N,E=V;let k=!0,O=null,le=!1,ve=!1;if(T){let Se=re.get(T);if(Se.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(C.FRAMEBUFFER,null),k=!1;else if(Se.__webglFramebuffer===void 0)pe.setupRenderTarget(T);else if(Se.__hasExternalTextures)pe.rebindTextures(T,re.get(T.texture).__webglTexture,re.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let De=T.depthTexture;if(Se.__boundDepthTexture!==De){if(De!==null&&re.has(De)&&(T.width!==De.image.width||T.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(T)}}let Fe=T.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ve=!0);let Ve=re.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[N])?O=Ve[N][V]:O=Ve[N],le=!0):T.samples>0&&pe.useMultisampledRTT(T)===!1?O=re.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?O=Ve[V]:O=Ve,P.copy(T.viewport),U.copy(T.scissor),B=T.scissorTest}else P.copy(_e).multiplyScalar(W).floor(),U.copy(Be).multiplyScalar(W).floor(),B=Ze;if(V!==0&&(O=um),J.bindFramebuffer(C.FRAMEBUFFER,O)&&k&&J.drawBuffers(T,O),J.viewport(P),J.scissor(U),J.setScissorTest(B),le){let Se=re.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,V)}else if(ve){let Se=N;for(let Fe=0;Fe<T.textures.length;Fe++){let Ve=re.get(T.textures[Fe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Fe,Ve.__webglTexture,V,Se)}}else if(T!==null&&V!==0){let Se=re.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Se.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(T,N,V,k,O,le,ve,Ae=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=re.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){J.bindFramebuffer(C.FRAMEBUFFER,Se);try{let Fe=T.textures[Ae],Ve=Fe.format,De=Fe.type;if(!$.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-k&&V>=0&&V<=T.height-O&&(T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ae),C.readPixels(N,V,k,O,Pe.convert(Ve),Pe.convert(De),le))}finally{let Fe=I!==null?re.get(I).__webglFramebuffer:null;J.bindFramebuffer(C.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,N,V,k,O,le,ve,Ae=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=re.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se)if(N>=0&&N<=T.width-k&&V>=0&&V<=T.height-O){J.bindFramebuffer(C.FRAMEBUFFER,Se);let Fe=T.textures[Ae],Ve=Fe.format,De=Fe.type;if(!$.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,et),C.bufferData(C.PIXEL_PACK_BUFFER,le.byteLength,C.STREAM_READ),T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ae),C.readPixels(N,V,k,O,Pe.convert(Ve),Pe.convert(De),0);let ct=I!==null?re.get(I).__webglFramebuffer:null;J.bindFramebuffer(C.FRAMEBUFFER,ct);let vt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Rd(C,vt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,et),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,le),C.deleteBuffer(et),C.deleteSync(vt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,V=0){let k=Math.pow(2,-V),O=Math.floor(T.image.width*k),le=Math.floor(T.image.height*k),ve=N!==null?N.x:0,Ae=N!==null?N.y:0;pe.setTexture2D(T,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,ve,Ae,O,le),J.unbindTexture()};let hm=C.createFramebuffer(),fm=C.createFramebuffer();this.copyTextureToTexture=function(T,N,V=null,k=null,O=0,le=null){le===null&&(O!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=O,O=0):le=0);let ve,Ae,Se,Fe,Ve,De,et,ct,vt,pt=T.isCompressedTexture?T.mipmaps[le]:T.image;if(V!==null)ve=V.max.x-V.min.x,Ae=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,Fe=V.min.x,Ve=V.min.y,De=V.isBox3?V.min.z:0;else{let hn=Math.pow(2,-O);ve=Math.floor(pt.width*hn),Ae=Math.floor(pt.height*hn),T.isDataArrayTexture?Se=pt.depth:T.isData3DTexture?Se=Math.floor(pt.depth*hn):Se=1,Fe=0,Ve=0,De=0}k!==null?(et=k.x,ct=k.y,vt=k.z):(et=0,ct=0,vt=0);let ut=Pe.convert(N.format),Ue=Pe.convert(N.type),xt;N.isData3DTexture?(pe.setTexture3D(N,0),xt=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(pe.setTexture2DArray(N,0),xt=C.TEXTURE_2D_ARRAY):(pe.setTexture2D(N,0),xt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let it=C.getParameter(C.UNPACK_ROW_LENGTH),Qt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Es=C.getParameter(C.UNPACK_SKIP_PIXELS),en=C.getParameter(C.UNPACK_SKIP_ROWS),Ar=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,pt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,pt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Fe),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ve),C.pixelStorei(C.UNPACK_SKIP_IMAGES,De);let _t=T.isDataArrayTexture||T.isData3DTexture,un=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let hn=re.get(T),kt=re.get(N),Yt=re.get(hn.__renderTarget),vl=re.get(kt.__renderTarget);J.bindFramebuffer(C.READ_FRAMEBUFFER,Yt.__webglFramebuffer),J.bindFramebuffer(C.DRAW_FRAMEBUFFER,vl.__webglFramebuffer);for(let Vi=0;Vi<Se;Vi++)_t&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,re.get(T).__webglTexture,O,De+Vi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,re.get(N).__webglTexture,le,vt+Vi)),C.blitFramebuffer(Fe,Ve,ve,Ae,et,ct,ve,Ae,C.DEPTH_BUFFER_BIT,C.NEAREST);J.bindFramebuffer(C.READ_FRAMEBUFFER,null),J.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(O!==0||T.isRenderTargetTexture||re.has(T)){let hn=re.get(T),kt=re.get(N);J.bindFramebuffer(C.READ_FRAMEBUFFER,hm),J.bindFramebuffer(C.DRAW_FRAMEBUFFER,fm);for(let Yt=0;Yt<Se;Yt++)_t?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,hn.__webglTexture,O,De+Yt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,hn.__webglTexture,O),un?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,kt.__webglTexture,le,vt+Yt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,kt.__webglTexture,le),O!==0?C.blitFramebuffer(Fe,Ve,ve,Ae,et,ct,ve,Ae,C.COLOR_BUFFER_BIT,C.NEAREST):un?C.copyTexSubImage3D(xt,le,et,ct,vt+Yt,Fe,Ve,ve,Ae):C.copyTexSubImage2D(xt,le,et,ct,Fe,Ve,ve,Ae);J.bindFramebuffer(C.READ_FRAMEBUFFER,null),J.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else un?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(xt,le,et,ct,vt,ve,Ae,Se,ut,Ue,pt.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(xt,le,et,ct,vt,ve,Ae,Se,ut,pt.data):C.texSubImage3D(xt,le,et,ct,vt,ve,Ae,Se,ut,Ue,pt):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,le,et,ct,ve,Ae,ut,Ue,pt.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,le,et,ct,pt.width,pt.height,ut,pt.data):C.texSubImage2D(C.TEXTURE_2D,le,et,ct,ve,Ae,ut,Ue,pt);C.pixelStorei(C.UNPACK_ROW_LENGTH,it),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Qt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Es),C.pixelStorei(C.UNPACK_SKIP_ROWS,en),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ar),le===0&&N.generateMipmaps&&C.generateMipmap(xt),J.unbindTexture()},this.initRenderTarget=function(T){re.get(T).__webglFramebuffer===void 0&&pe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?pe.setTextureCube(T,0):T.isData3DTexture?pe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?pe.setTexture2DArray(T,0):pe.setTexture2D(T,0),J.unbindTexture()},this.resetState=function(){w=0,E=0,I=null,J.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Do=new L;function xn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Do.copy(e),Do[n]=0,Do.normalize();let c=.5*o/(o+a),u=1-Do.angleTo(i)/l;return Math.sign(Do[t])===1?u*c:a/(o+a)+c+c*(1-u)}var qc=class i extends wi{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,u=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new L,m=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[v+0]=xn(x,c,"z","y",r,n),d[v+1]=1-xn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[v+0]=1-xn(x,c,"z","y",r,n),d[v+1]=1-xn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[v+0]=1-xn(x,c,"x","z",r,e),d[v+1]=xn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-xn(x,c,"x","z",r,e),d[v+1]=1-xn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-xn(x,c,"x","y",r,e),d[v+1]=1-xn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[v+0]=xn(x,c,"x","y",r,e),d[v+1]=1-xn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function hp(i,e){let t=new Lt,n=new Lt,s=new Lt;t.visible=!1,i.add(t),t.add(n,s);let r=new bo(12382207,4556185,1.04),o=new as(16773838,3.05);o.position.set(2,7,3);let a=new rs(16764017,0,3);a.position.set(0,1.22,0),t.add(r,a),i.add(o,o.target),o.visible=o.target.visible=!1;let l={value:0},c={value:1},u=-2.58,h=e.slice(e.indexOf("float beam("),e.indexOf("void main()",e.indexOf("float beam(")));function f(z,ee=12,oe=1381653){let se=new _o({color:z,shininess:ee,specular:oe});return se.onBeforeCompile=Me=>{Object.assign(Me.uniforms,{t:l,aspectRatio:c,grain:{value:se===d||se===g?1:0}}),Me.vertexShader=`varying vec3 reefPos, timber;
`+Me.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    reefPos=(modelMatrix*vec4(position,1.)).xyz;
    timber=position;`),Me.fragmentShader=`varying vec3 reefPos,timber;
    uniform float t,aspectRatio,grain;
    ${h}
   `+Me.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    if(reefPos.y+.08017*reefPos.z < -2.581)discard;
    if(grain>.5){
     float u=timber.x+.53*timber.z,v=timber.y+.43*timber.z;
     vec2 knot=vec2((u-.68)*.34,v-.31);
     float d=length(knot);
     float f=v+.013*sin(4.*u+9.*v)+.006*sin(8.*u-17.*v)+.045*exp(-120.*d*d);
     float veins=sin(96.*f+1.7*sin(33.*f+u))+sin(174.*f);
     diffuseColor.rgb*=1.+.064*veins+.08*sin(31.*f)-.29*exp(-900.*d*d);
    }`).replace("#include <opaque_fragment>",`
    vec2 screen=.5+vec2(reefPos.x/aspectRatio,-reefPos.y)*2./(20.-reefPos.z);
    float depth=screen.y-.05;
    float mid=.699-.383*depth+.009*sin(t)+.008*depth*cos(2.*t);
    float ray=beam(screen.x-mid,(.087+.197*screen.y)*(1.+.043*sin(2.*t)),screen.y);
    float h=reefPos.y+2.58;
    float stretch=max(1.,aspectRatio/.59);
    float z=screen.y-.76;
    vec2 p=vec2((screen.x-.44)*stretch,z*5.6)+h*vec2(-.023,.47);
    float light=caustic(p*9.2/(1.+7.5*max(-.04,z+.1*h)));
    float facing=max(0.,dot(normal,normalize(vec3(.28,1.,.46))));
    outgoingLight*=mix(vec3(.54,.8,.91),vec3(1.06,1.,.95),ray);
    outgoingLight+=(diffuseColor.rgb+.16)*light*facing*(.18+ray*.94)*vec3(1.,.93,.68);
    #include <opaque_fragment>`)},se}let d=f(11750964),g=f(8795682),x=f(5251099),m=f(10927055,36,15658751),p=f(16757548,26,16768648),v=f(16763729,38,16772267),b=f(16770541,41,16777215);function _(z,ee,oe,se,Me,Oe){let C=new mt(ee,oe);return z.add(C),C.position.set(se,Me,Oe),C}let A=(z,ee,oe,se,Me,Oe,C,j,Z=.025)=>_(z,new qc(ee,oe,se,2,Z),Me,Oe,C,j);A(t,2,.42,1.21,d,0,.21,0,.045),A(t,1.98,.08,1.19,g,0,.42,0);for(let z of[-1,1])A(t,2,.42,.1,d,0,.65,z*.56),A(t,.1,.42,1.03,d,.95*z,.65,0);A(t,1.82,.08,1.02,x,0,.56,0),n.position.set(0,.86,-.61);function w(z,ee,oe,se){let Me=new Ei;Me.absarc(0,0,z,0,Math.PI,!1),Me.closePath();let Oe=new ho(Me,{depth:ee,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:17});Oe.rotateY(Math.PI/2),_(n,Oe,se,oe-ee/2,.05,.61)}w(.595,1.97,0,d);for(let z=1;z<7;z++){let ee=z*Math.PI/7;A(n,1.78,.016,.014,g,0,.05+.607*Math.sin(ee),.61+.607*Math.cos(ee),.005).rotation.x=-ee}for(let z of[-1,1])w(.621,.115,z*.94,m),w(.545,.012,z*1.017,g);A(n,2.07,.105,1.265,m,0,.043,.61),A(n,1.89,.03,1.08,x,0,-.014,.61);let E=new mo(1,24,16);for(let z=-2;z<=2;z++){let ee=z*.41,oe=.117-.009*Math.abs(z),se=_(t,E,m,oe*Math.sin(ee),.68+oe*Math.cos(ee),.638+.008*(2-Math.abs(z)));se.scale.set(.065,oe+.052,.044),se.rotation.z=-ee}let I=new no(.216,.216,.062,40),S=new go(.207,.014,8,40),M=[];for(let[z,ee,oe,se,Me]of[[-.46,.94,-.19,.23,-.32],[-.61,.855,.23,.36,.35],[.01,.86,.29,.34,-.28],[.57,.875,.19,.32,.44]]){let Oe=_(s,I,p,z,ee,oe);Oe.rotation.set(se,0,Me),_(Oe,S,v,0,.031,0).rotation.x=Math.PI/2,M.push([Oe,-.14,.05,.14])}let P=_(s,E,b,.23,.975,-.17);P.scale.setScalar(.235),M.splice(2,0,[P,-.33,.6,.75]);let U=new fo([new ie(0,-.16),new ie(.16,0),new ie(.16,.022),new ie(.086,.105),new ie(0,.105)],8);for(let[z,ee,oe,se,Me]of[[-.32,.975,.21,15667773,-.38],[.35,.99,.31,1359325,.22],[.66,.99,-.11,12324918,-.19],[-.76,.95,-.13,1424516,.34]]){let Oe=f(se,18,16777215);Oe.flatShading=!0;let C=_(s,U,Oe,z,ee,oe);C.rotation.set(.26,Me,Me),M.push([C,.06,.1,.05])}let B=new Lt;B.name="Spilled treasure",t.add(B);let H=[];for(let[z,[ee,oe]]of[[-1.35,.38],[.08,1.55],[1.4,.44],[-.59,1.14],[1.21,.98],[-1.16,.95],[.55,1.27],[.91,.84],[-.22,.91]].entries()){let se=z%3===1,Me=_(B,se?U:I,se?s.children[5+z%4].material:p,0,0,0);se||(_(Me,S,v,0,.031,0).rotation.x=Math.PI/2),Me.scale.setScalar(se?1:.74),H.push({item:Me,x:ee,z:oe,stone:se})}let X=new Lt;X.name="Golden rays",t.add(X),X.position.set(0,.78,.32);let G={value:0},ne=new gt({uniforms:{pulse:G},transparent:!0,depthWrite:!1,blending:cs,side:wt,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float pulse;
   void main(){
    float d=abs(v.x-.5)/(.08+.42*v.y);
    float falloff=(1.-smoothstep(.28,1.,d))*(1.-smoothstep(.06,1.,v.y));
    gl_FragColor=vec4(1.,.69,.19,pulse*falloff);
   }`}),W=new Bn(1,1).translate(0,.5,0);for(let[z,ee]of[-1.08,-.82,-.45,-.17,.13,.49,.7,1.03].entries()){let oe=_(X,W,ne,-ee*.29,0,0);oe.rotation.z=ee,oe.scale.set(.33+.21*Math.cos(z*4),2.32-.75*Math.abs(ee)+.35*Math.sin(z*3.5),1)}function he(z){let ee=z-.36;X.visible=B.visible=ee>0,!(ee<=0)&&(G.value=Tt.smoothstep(ee,0,.25)*(.29+.54*Math.exp(-2.6*Math.max(0,ee-.27))+.05*Math.sin(4*ee)),X.rotation.z=.046*Math.sin(ee*2),H.forEach(({item:oe,x:se,z:Me,stone:Oe},C)=>{let j=ee-.12-C*.043;if(oe.visible=j>0,j<=0)return;let Z=Math.min(1,j/(.77+.055*(C%4))),$=Math.min(1,Math.max(0,j-(.77+.055*(C%4)))/.34),J=.92*Z+.08*$,fe=Oe?.15:.035,re=.91*(1-Z)+fe*Z+(4.7+.47*(C%4))*Z*(1-Z);oe.position.set(se*(.21+.79*J),re+.19*Math.abs(Math.sin(2*Math.PI*$))*(1-$),.18+(Me-.18)*J),oe.rotation.set((1-Z)*Math.PI*4+.2*Math.sin(Math.PI*$),C+Z*3,(1-Z)*C+.04)}))}let me=M.map(()=>{let z=new rn({color:16775644,transparent:!0,depthTest:!1,depthWrite:!1}),ee=new Ei;for(let se=0;se<8;se++){let Me=se*Math.PI/4,Oe=se%2?.17:1;ee[se?"lineTo":"moveTo"](Math.cos(Me)*Oe,Math.sin(Me)*Oe)}let oe=_(i,new po(ee),z,0,0,0);return oe.renderOrder=9,oe.visible=!1,oe}),_e=_(i,new Bn(3.1,2.2),new gt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",uniforms:{fade:{value:0}},fragmentShader:"uniform float fade;varying vec2 v;void main(){gl_FragColor=vec4(.025,.10,.14,.53*fade*(1.-smoothstep(.18,.5,length(v))));}"}),0,0,0);_e.rotation.x=-Math.PI/2+.08,_e.visible=!1;let Be=new st,Ze=new lt(new Float32Array(540),3);Be.setAttribute("position",Ze);let qe=new An(Be,new gt({transparent:!0,depthWrite:!1,uniforms:{age:{value:0},radius:{value:1}},vertexShader:`uniform float age,radius;
   varying float opacity,cloud;
   void main(){
    float i=float(gl_VertexID);
    cloud=step(i,31.);
    float seed=fract(i*.618034),r=fract(i*.41317);
    float a=clamp((age-.32*r)/(.85+.85*seed),0.,1.);
    vec3 p=position;
    p.x*=1.+a*(.3+.75*r);
    p.y+=4.*a*(1.-a)*(.1+.44*r)+cloud*a*.28;
    opacity=sin(3.14159*a)*mix(.85,.24,cloud);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    gl_PointSize=radius*mix(2.+3.*seed,34.+a*78.,cloud);
   }`,fragmentShader:`varying float opacity,cloud;
   void main(){
    float d=length(gl_PointCoord-.5);
    gl_FragColor=vec4(mix(vec3(1.,.89,.62),vec3(.86,.75,.56),cloud),opacity*(1.-smoothstep(.0,.5,d)));
   }`}));for(let z=0;z<Ze.count;z++)Ze.setXYZ(z,2*((z*.754877+.31)%1)-1,0,.65+.26*Math.cos(z*13.1));qe.visible=!1,qe.renderOrder=6,i.add(qe);let je,K;return{show(z){je=z,K=null,t.visible=!0},open(z){return K=Math.max(z,je+.9),K-z},hide(){t.visible=o.visible=o.target.visible=_e.visible=qe.visible=!1;for(let z of me)z.visible=!1},draw(z,ee){if(!t.visible)return;let oe=Math.min(2.1*ee,1.24),se=z-je,Me=Tt.smoothstep(se,0,1);l.value=z%24*Math.PI/6,c.value=ee,t.scale.setScalar(oe),t.position.y=u-(1-Me)*1.57*oe,o.visible=o.target.visible=_e.visible=!0,o.target.position.set(0,u,0),o.position.set(2+.35*Math.sin(l.value),u+7,3),_e.position.y=qe.position.y=u,_e.scale.setScalar(oe),_e.material.uniforms.fade.value=Me,qe.visible=se<2.05,qe.scale.setScalar(oe),qe.material.uniforms.age.value=se,qe.material.uniforms.radius.value=oe,t.rotation.set(.08,-.39,0);let Oe=K===null?-1:z-K;he(Oe);let C=Tt.smoothstep(Oe,0,.84);n.rotation.x=-1.22*C-.055*Math.sin(Math.PI*C),s.position.y=-.51*(1-C),a.intensity=C*(.34+.06*Math.sin(3*z)),t.updateMatrixWorld(!0),me.forEach((j,Z)=>{let $=(Oe-.45-Z*.397)%3.6;if(j.visible=$>0&&$<.59,!j.visible)return;let[J,fe,re,pe]=M[Z];J.localToWorld(j.position.set(fe,re,pe));let ke=Math.sin(Math.PI*$/.59);j.material.opacity=ke,j.scale.setScalar(oe*.125*ke),j.rotation.z=$*.65})}}}function Yc(i,e,t){let n=Array.from({length:e-i+1},(s,r)=>i+r);for(let s=n.length-1;s>0;s--){let r=Math.floor(Math.random()*(s+1));[n[s],n[r]]=[n[r],n[s]]}return n.at(-1)===t&&n.reverse(),n}function fp(i,e){if(i==="add"){let t=1+Math.floor(Math.random()*(e-1));return{left:t,right:e-t,sign:"+"}}if(i==="subtract"){let t=1+Math.floor(Math.random()*(5-e));return{left:t+e,right:t,sign:"\u2212"}}return null}function dp(i,e,t,n,s,r){let o=e/10,a=n-t,l=Math.min(i*.105,e*.105,a*.14,76),c=i*.48-l*.6,u=i*.02+c/2,h=t+a*.24,f=t+a*.54;function d(b,_,A){let w={size:0};for(let E=1;E<=b;E++){let I=Math.ceil(b/E),S=Math.min(_/E/3.3,A/I/2.12,Math.min(i*.084,e*.07,64));S>w.size&&(w={size:S,cols:E,rows:I})}return w}let g=d(s.left,c,a*.45),x=d(s.right,c,a*.45),m=Math.min(g.size,x.size),p=[];function v(b,_,A,w,E,I){for(let S=0;S<b;S++){let M=Math.floor(S/_.cols),P=Math.min(b-M*_.cols,_.cols),U=w+(S%_.cols-(P-1)*.5)*A*3.3,B=E+(M-(_.rows-1)*.5)*A*2.12;p.push({x:(U-i/2)/o+I*.2*A/o,y:5-B/o,z:0,size:A/o,direction:I,hover:!0})}}if(v(s.left,g,m,u,h,1),v(s.right,x,m,i-u,h,-1),r>0){let b=d(r,i*.93,a*.34);v(r,b,Math.min(m*1.36,b.size),i/2,t+a*.805,1)}return{slots:p,signSize:l,signY:h,equalY:f,resultY:t+a*.805}}var Zu=new WeakMap;function pp(i){let t=2*Math.PI,n=i.createBuffer(1,Math.ceil(.52*24e3),24e3),s=n.getChannelData(0),r=2461,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/2147483648-1,a=0,l=0;for(let c=0;c<s.length;c++){let u=c/24e3,h=o();l+=.36*(h-l);let f=96+310*Math.exp(-u*20)+80*Math.exp(-(((u-.06)/.035)**2));a+=t*f/24e3;let d=Math.min(1,u*380)*Math.exp(-u*13),g=Math.sin(a)+.53*Math.sin(a*2)+.21*Math.sin(a*4),x=(h-l)*Math.exp(-u*108)+l*Math.exp(-Math.abs(u-.028)*125),m=Math.sin(t*865*u)*Math.exp(-u*115);s[c]=.8*Math.tanh(1.4*x+.52*m+d*(.8*g+.36*l))*Math.min(1,(s.length-c)/480)}return n}function $u(i){if(!Zu.has(i)){let e=i.decodeAudioData?fetch("chomp-1.mp3").then(t=>{if(!t.ok)throw new Error("Missing bite sample");return t.arrayBuffer()}).then(t=>i.decodeAudioData(t)).catch(()=>pp(i)):pp(i);Zu.set(i,e)}return Zu.get(i)}function mp(i,e=i.destination){let t=s=>{let r=i.createBufferSource();r.buffer=s,r.connect(e),r.start()},n=$u(i);return n.then?n.then(t):t(n)}var{cos:Vt,sin:Nt,PI:xr,sqrt:py}=Math;function gp(i){let e=i,t={position:[],normal:[],zone:[],index:[]};function n(o,a,l=0,c=32,u=3){let h=new st,f=[],d=[];for(let x=0;x<=(o.length-1)*u;x++){let m=Math.floor(x/u),p=x/u-m,[v,b,_,A]=[-1,0,1,2].map(E=>o[Math.min(o.length-1,Math.max(0,m+E))]),w=b.map((E,I)=>E+.5*p*(_[I]-v[I]+p*(2*v[I]-5*E+4*_[I]-A[I]+p*(3*(E-_[I])+A[I]-v[I]))));for(let E=0;E<c;E++){f.push(...a(w,2*xr*E/c));let I=x*c+E,S=x*c+(E+1)%c;x&&d.push(I-c,S-c,I,S-c,S,I)}}h.setAttribute("position",new Je(f,3)),h.setIndex(d),h.computeVertexNormals();let g=t.zone.length;t.index.push(...d.map(x=>g+x)),t.position.push(...f),t.normal.push(...h.attributes.normal.array),t.zone.push(...Array(f.length/3).fill(l))}n([[219,280,294,4],[268,228,321,19],[316,237,308,26],[342,246,308,28],[440,225,337,42],[528,204,366,65],[680,175,417,104],[789,161,433,124],[910,153,434,132],[996,155,429,133],[1080,165,422,129],[1160,179,412,120],[1240,198,397,107],[1294,213,380,93,1294,1270,305],[1330,225,363,80,1330,1265,311],[1370,240,351,75,1344,1262,317],[1410,256,346,71,1346,1258,322],[1436,274,345,70,1344,1254,326],[1428,289,345,70,1344,1250,330],[1402,310,345,73,1344,1247,333],[1370,327,345,75,1345,1240,336],[1356,328,345,77,1345,1233,337]].map(([o,a,l,c,u=o,h=o,f=(a+l)/2])=>[o,a,l,c,u,h,f]),([o,a,l,c,u,h,f],d)=>{let g=Nt(d),x=Vt(d),m=h+((g>0?o:u)-h)*g*g-24*(1-i)*Math.max(0,(f-308)/29)*x*x,p=f+(g>0?a-f:l-f)*Math.abs(g),v=Math.max(0,(m-1160)/276),b=120*Math.sqrt(Math.max(0,1-v**1.47)),_=he=>{let me=1;for(;me<he.length-1&&he[me][0]<m;)me++;let[_e,Be]=he[me-1],[Ze,qe]=he[me];return Be+(m-_e)*(qe-Be)/(Ze-_e)},A=_([[1160,179],[1240,198],[1294,213],[1330,225],[1370,240],[1410,256],[1429,266],[1436,274]]),w=_([[1160,412],[1240,397],[1294,380],[1330,363],[1346,347],[1370,327],[1402,310],[1428,289],[1436,274]]),E=(A+w)*.5,I=Math.min(1,v*2.3),S=I*I*(3-2*I),M=b*Math.sqrt(Math.max(0,1-((p-E)/Math.max(1,w-E))**2)),P=Math.max(0,Math.min(1,(f-305)/32)),U=Math.min(1,Math.max(0,(f-297)/40)),B=Math.abs(x)<.001?0:(1-S)*c*x+S*Math.sign(x)*M,H=P**3,X=B*(1-H)+x*(78+15*i)*H,G=p+(g>0?-84*g:20*-g)*i*U+i*(317-f)*U*(1-Math.abs(g)),ne=Math.exp(-(((m-1275)/55)**2))*(1-i),W=ne*Math.min(1,Math.max(0,(f-314)/22));return[m-26*ne*Math.exp(-(((G-332)/22)**2)),G+(g>0?1.7:-1.2)*W+i*(g<0?20:0)*Math.sin(Math.PI*P)*Math.abs(g),X]},0,44,2);function s(o,a=1){n(o,([l,c,u,h,f],d)=>[(c+u+(u-c)*Vt(d))/2,l,h+f*Nt(d)+(a===3?Math.sign(h)*(.125*(c-u)*Vt(d)+Math.max(0,-Vt(d))*Math.sin(Math.PI*(l-329)/196)**2*-16):0)],a,20)}s([[169,779,1012,0,26],[152,799,984,0,23],[129,816,957,0,19],[100,827,924,0,14],[76,829,887,0,9],[60,826,846,0,5],[56,829,835,0,1]]),s([[228,436,538,0,13],[203,457,521,0,10],[182,459,481,0,6],[177,461,466,0,1]]),s([[333,435,518,0,10],[353,448,523,0,9],[370,444,474,0,5],[376,445,453,0,1]]),s([[463,122,129,0,1],[453,126,153,0,5],[414,151,213,0,12],[355,176,270,0,19],[313,185,307,0,24],[285,186,330,0,28],[245,180,325,0,24],[221,171,300,0,21],[166,143,241,0,15],[125,114,184,0,10],[103,92,133,0,5],[96,87,96,0,1]],2);for(let o of[1,-1]){let a=function(l,c,u,h,f,d,g){n(Array.from({length:11},(x,m)=>[xr*m/10]),([x],m)=>[l+h*Nt(x)*Vt(m),c+f*Vt(x),o*(u+d*Nt(x)*Nt(m)+(g===4?-.32*h*Nt(x)*Vt(m)+(.095-.017*i)*f*Vt(x):0))],g,20,1)};s([[352,594,706,o*29,13],[376,596,697,o*38,15],[395,593,679,o*48,13],[409,587,657,o*57,10],[418,582,629,o*64,7],[424,580,604,o*69,4],[426,583,589,o*71,1]],5),n([[40,883,359,1030,332,17],[73,871,376,1049,328,18],[109,853,370,1053,341,23],[151,853,388,1048,355,26],[193,848,409,1027,388,29],[240,842,434,990,415,23],[286,833,457,951,445,18],[323,813,481,907,473,13],[350,794,505,866,501,9],[363,782,517,825,516,7],[366,783,521,807,521,4],[367,787,522,790,522,1.5]],([l,c,u,h,f,d],g)=>{let x=.5+.5*Vt(g),m=Math.min(d*.28,5),p=c+(h-c)*x;if(e){let v=(l-146)/221,b=Math.sqrt(Math.max(0,1-v*v)),_=392+33*v+56*v*v+2*v**6-7*Math.exp(-7*Math.max(-.23,v)),A=34*b*(1-.32*v)+3*Math.exp(-6*Math.max(-.23,v)),w=.99*Vt(g)+.18*Nt(g);return[p,_-A*w,o*(135+139*v)]}return[p,u+(f-u)*x+d*Nt(g)-m*Nt(xr*x),o*l]},3,20,3),a(1305,270-28*i,90,16.7,14.3-2.6*i,12.6,4)}n([[1210,337,337,1],[1245,333,337,18],[1271,331,342,11],[1288,330,342,5],[1297,331,343,1]],([o,a,l,c],u)=>[o-250*i,(a+l)*.5+(l-a)*.5*Nt(u),c*Vt(u)*(1-i)],7,24);function r(o){let a=Nt(o),l=Vt(o);return[1243+(a>0?113:102)*a*a,337-20*i+(a>0?-9-64*i:8+40*i)*Math.abs(a),(78+15*i)*l]}n([[0],[.06],[.18],[.6],[1]],([o],a)=>{let[l,c,u]=r(a);return[(l-(1-i)*Math.max(0,l-1235))*(1-o)+1030*o,(1-o)*(c-6*(1-i)*Nt(a))+o*(337-20*i),u*(1-o)]},7,44,2),n([[0],[.32],[.62],[1]],([o],a)=>{let[l,c,u]=r(xr+Math.acos(Vt(a)));return[l-32+19*o,c+1*(-11+15*o)*i,u*(.875+o*.125)]},10,40,2),n([[0],[.15],[.8],[1]],([o],a)=>{let l=xr*(1.14+.72*o),[c,u,h]=r(l);return[c-28+5*Vt(a),u+i*(-11+10*(2*o-1)**2+6*Nt(a)),h*.95]},11,12,6),n([[0],[.15],[.48],[.84],[1]],([o],a)=>{let[l,c,u]=r(a),h=(o-.5)*9*i;return[l+6*i*Nt(o*xr),c-h*Nt(a),u+h*Vt(a)]},12,48,2);for(let[o,a,l]of[[!0,6,!1],[!1,6,!1],[!1,8,!0]])for(let c=0;c<a;c++){let u=(c+.5-a/2)/(a/2)*(o?.92+.04*i:l?.865:1-.09*i);o&&(u-=Math.sign(u)*.017*(1-Math.abs(u)));let h=Math.acos(u)*(o?1:-1),[f,d,g]=r(h),x=(o?17+12*i:(c==0||c==5?0:13)*(1-i)+(l?25:22)*i)*(1-.28*Math.abs(u)),m=(o?f*i+(1-i)*(1366-84*Math.abs(u)):f-5*(1-i))+(l?-41:-16-(o?10:5)*i)-(1-i)*(o?2:6)*u*u,p=(o&&Math.abs(u)>.68?.68+.32*i:1)*(l?11.5:13.2+(o?6.15:3.7)*i)*(1-.25*Math.abs(u));n([[0],[.15],[.55],[.8],[.9],[.94],[.97],[.992],[1]],([v],b)=>{let _=p*(v<=.9?1-.88*v:py(Math.max(0,(1-v)*(.4992-.6656*(1-v)))));return[m+(o?(1-i)*(7-6*v):0)+(o?12-6*i:10)*(_/p)*Vt(b)-(o?1.42:1.52)*u*_*Nt(b),d-(o?1*(1-i):0)+(o?1:-1)*(x*v-(o?6:4)+(l?(8-13*Math.abs(u)**4)*i-13*(1-i):0)),g*(l?.945:o?.894+.1*i-(1-i)*Math.max(0,Math.abs(u)-.5)*(.51-.31*v):.994)*(1-(o?.031:.065)*v)+_*Nt(b)]},l?9:8,10,1)}for(let o=0;o<t.position.length;o+=3){let a=t.position,l=a[o],c=Math.min(1,Math.max(0,(l-1140)/155)),u=Math.min(1,Math.max(0,(l-1240)/72))*(1-i);if(a[o+1]>337&&(a[o+1]+=u*.65*Math.min(1,(a[o+1]-337)/6)*Math.max(0,1-(a[o+1]-345)/27)),a[o+2]*=1-.14*c*c*(3-2*c),t.zone[o/3]===0){let h=Math.max(0,Math.min(1,(l-710)/180,(1250-l)/150)),f=Math.max(0,1-((l-803)/424)**2),d=Math.min(1,Math.abs((a[o+1]-296)/142));a[o+2]*=1+h*(.009-(a[o+1]<296?.13:-.15)*d**1.95)+f*(.018-.088*d*d)+.14*Math.exp(-(((l-590)/210)**2))}}if(i)for(let o=0;o<t.position.length;o+=3){if(t.zone[o/3]===3)continue;let a=t.position,l=Math.min(1,Math.max(0,(a[o]-730)/400));a[o+1]+=l*((t.zone[o/3]===1?0:11)*Math.min(1,Math.max(0,(a[o+1]-317)/46))-5+.098*(a[o+1]-300)+Math.max(0,Math.min(1,(a[o]-1190)/87))*Math.min(1,Math.max(0,(a[o+1]-219)/15))*14),a[o+2]*=1+.107*l}return t}function xp(){let i=gp(0),e=gp(1),t=new st;t.setIndex(i.index);for(let[n,s]of Object.entries({position:i.position,normal:i.normal,wide:e.position,wideNormal:e.normal,zone:i.zone}))t.setAttribute(n,new Je(s,n==="zone"?1:3));return t}var{cos:bp,sin:Uo,PI:fi}=Math,_p=`
attribute vec3 wide,wideNormal;
attribute float zone;
uniform vec4 spine[23];
uniform float gape,bank,zoom,aspect,engage,pitch;
uniform vec2 anchor;

uniform float yaw;
varying vec3 localPoint,localNormal;
varying vec2 screen;
flat out float id;
void main(){
 float front=abs(cos(yaw));
 float blend=zone==3.?front:gape;
 vec3 point=mix(position,wide,blend);
 localPoint=point;
 localNormal=mix(normal,wideNormal,blend);
 id=zone;
 if(zone==0.)point.y+=front*(13.*(1.-gape)*smoothstep(0.,111.,270.-point.y)+10.*smoothstep(104.,160.,point.y-270.));
 point.y-=front*.059*(point.x-943.);
 vec3 p=vec3(-point.z,300.-point.y,point.x-1100.)/135.;
 // Skin the longitudinal stations on a chain of fixed-length links.
 // The caudal fin keeps its chord length even during the return stroke.
 float u=clamp(2.*p.z+17.,0.,21.999);
 int k=int(u);
 vec4 bone=mix(spine[k],spine[k+1],fract(u));
 vec2 tangent=normalize(bone.zw);
 vec2 side=vec2(tangent.y,-tangent.x);
 mat2 roll=mat2(cos(bank),sin(bank),-sin(bank),cos(bank));
 p.xy=roll*p.xy;
 p.xz=bone.xy+side*p.x;

 // Bank into the center and level out before the bite.
 mat2 climb=mat2(cos(pitch),-sin(pitch),sin(pitch),cos(pitch));
 p.yz=climb*p.yz;

 vec2 projected=(p.xy*zoom/(1.-(p.z+.52)*.0529*tangent.y*tangent.y)+anchor)*vec2(1./aspect,1.);
 screen=.5+.5*projected*vec2(1.,-1.);
 // During the lunge the throat stays behind the gathered school at z=-3.
 // The teeth and lips travel in front of it, closing over the fish.
 float depth=mix(.76-.02*p.z,clamp(-.17-.14*(p.z-1.29),-.48,.96),engage);
 gl_Position=vec4(projected,depth,1.);
}`,yp=`
varying vec3 localPoint,localNormal;
flat in float id;
uniform float yaw,gape;
varying vec2 screen;
uniform float fog,aspect,clock;
bool behindShelf(){
 // Match garden() and reefPoint() in reef.glsl, including the shelf's drift.
 float x=screen.x*max(1.,aspect/.59);
 float y=screen.y;
 if(x>.18||y<.4||y>.55)return false;
 float shelf=1.-smoothstep(.49,.54,y);
 float drift=.1+.34*shelf+.90*smoothstep(.48,.539,y);
 x=(x-.5)*922.+470.5+8.*sin(clock)*drift;
 y=(y-.5)*1655.+836.+3.4*sin(clock+.75)*drift;
 float top=702.+.207*x+.15*max(0.,x-83.)+.36*max(0.,x-139.);
 float bottom=min(909.-.78*x,958.-1.21*x);
 return x<157.&&y>=top&&y<=bottom;
}
void main(){
 if(fog>.6&&behindShelf())discard;

 vec3 p=localPoint,n=localNormal;
 float opening=gape,tilt=0.;
 float viewAngle=asin(clamp(abs(cos(yaw)),0.,1.));
 vec3 N=normalize(n);if(dot(N,vec3(p.x-850.,p.y-290.,p.z)*vec3(.01,1,1))<0.)N=-N;
 float x=p.x,y=p.y,l=-N.y; 
 float b=292.+29.*smoothstep(396.,505.,x)-6.*smoothstep(510.,565.,x)+10.*smoothstep(565.,610.,x)-9.*smoothstep(611.,670.,x)+28.*smoothstep(668.,746.,x)-6.*smoothstep(738.,790.,x)+6.*smoothstep(844.,895.,x)-16.*smoothstep(1050.,1110.,x)-22.*smoothstep(1145.,1205.,x)+4.*smoothstep(1201.,1230.,x)-12.*smoothstep(1220.,1285.,x)-11.*smoothstep(1300.,1410.,x);
 b+=smoothstep(310.,478.,x)*(1.-smoothstep(1210.,1325.,x))*(1.4*sin(x*.107)+.95*sin(x*.28)+.7*sin(x*.47)+.33*sin(x*.89)+.3*sin(x*1.63));
 if(id==0.)l=mix(l,clamp((294.-y)/max(36.,129.-.295*(x-1100.)),-1.,1.)*.82,smoothstep(1150.,1370.,x));
 vec3 c=mix(vec3(.13,.29,.43),vec3(.22,.404,.57),.56+.42*l);
 c=mix(c,vec3(1.,.91,.8),smoothstep(.52,1.,l));
 if(id==0.){
 c=mix(c,mix(vec3(.21,.37,.5),vec3(.90,.905,.92),smoothstep(-1.05,-.17,l-.05)),smoothstep(b-2.8,b+2.8,y)*smoothstep(287.,404.,x));
 for(int i=0;i<3;i++){
 float q=y-300.,dx=x-1065.-30.*float(i)-q*q*.004;
 float f=1.-smoothstep(28.,77.,abs(q));
 c*=1.-.76*exp(-abs(dx)*.52)*f;
 c+=.082*exp(-abs(dx-6.)*.16)*f;
 }}
 if(id==1.||id==2.)c=mix(vec3(.12,.27,.415),vec3(.73,.82,.92),pow(1.-abs(N.z),.84));
 if(id==3.)c=mix(vec3(.14,.32,.47),vec3(.79,.86,.95),smoothstep(.0,1.,(y-325.)/215.+(x-950.)*.0024+.045*l));
 if(id==4.)c=vec3(.035,.064,.10)+.09*max(l,0.)-.05*smoothstep(.7,.95,abs(N.z));
 if(id==8.||id==9.)c=vec3(1.,.93,.81)*(.91+.115*l-.08*abs(N.z))*(id==9.?.78:1.);

 if(id==6.)c=vec3(.12,.26,.36);
 if(id==7.){float r=length(vec2(p.z/(67.+20.*opening),(y-337.+9.*opening)/(9.+(y>317.?41.:64.)*opening)));c=mix(vec3(.165,.065,.108),vec3(.64,.285,.29),smoothstep(.79,1.05,r));}
 if(id==0.){c=mix(c,vec3(.135,.285,.425),1.-smoothstep(253.,385.,x));c*=1.-.39*exp(-pow(abs((x-975.)*.011),2.)-pow(abs((y-371.)*.022),2.));c*=1.-.65*exp(-length(vec2(x-1305.,y-265.))*.082);}
 if(id==2.)c+=.09*smoothstep(0.,110.,abs(y-285.));
 if(id==0.){c*=1.-.38*exp(-length(vec2(x-1247.,2.4*(y-336.)))*.055);c+=.085*exp(-abs(y-271.)*.12)*smoothstep(1380.,1436.,x);}
 if(id==1.||id==2.)c+=.16*max(l,0.);
 if(id==0.&&x>1180.)c=mix(c,vec3(.88,.89,.898),smoothstep(339.,365.,y)*(1.-smoothstep(365.,403.,y))*smoothstep(1180.,1340.,x));
 if(id==0.){
  float z=abs(p.z), by=289.-opening*61.+(.18+.22*opening)*(sqrt(144.+z*z)-12.)+.00086*z*z+14.*smoothstep(109.,130.,z)+1.7*sin(z*.32)*smoothstep(48.,103.,z);
  float q=length(vec2(z,(y-294.)*.94));
  vec3 face=mix(vec3(.205,.375,.53),vec3(.98,.87,.77),(1.-smoothstep(151.-opening*5.,293.-opening*9.,y+z*z*.0071-opening*.049*(x-1050.)))*1.03);
  vec3 jaw=mix(vec3(.79,.826,.851),vec3(.18,.34,.5),smoothstep(311.+opening*72.,463.,y+z*z*.001));
  face=mix(face,jaw,smoothstep(by-3.,by+3.,y));
  face*=1.-.036*smoothstep(88.,136.,q);
  face+=vec3(.115,.135,.155)*smoothstep(117.+opening*11.,139.+opening*11.,q);
  face*=1.-.21*exp(-length(vec2(z-74.,y-266.+29.*opening))*.083);
  face+=vec3(.061,.074,.083)*smoothstep(95.,135.,q)*(1.-smoothstep(263.,340.,y));
  float r=length(vec2(z/(67.+20.*opening),(y-337.+9.*opening)/(9.+(y>317.?41.:64.)*opening)));
  float mouthR=length(vec2(z/(67.+20.*opening),(y-337.+8.*opening)/(9.+(y>327.?55.:63.)*opening)));
  face*=1.-.34*exp(-abs(mouthR-1.)*mix(1.1,6.,opening));
  face+=vec3(.10,.085,.062)*exp(-abs(mouthR-1.3)*mix(.35,6.,opening))*(1.-smoothstep(82.,110.,z));
  face+=.085*exp(-abs(z-90.)*.04)*(1.-smoothstep(195.,285.,y));
  face*=1.-.28*exp(-abs(z-80.)*.14-abs(y-271.+30.*opening)*.072);
  c=mix(c,face,smoothstep(660.,890.,x)*abs(sin(viewAngle)));
 }
 if(id==3.){
  float span=abs(p.z);
  float edge=smoothstep(.0,1.,clamp((p.x-810.)/235.+.85*(span-120.)/245.,0.,1.));
  vec3 fin=mix(vec3(.07,.18,.325),vec3(.39,.56,.734),edge*.55+.21*span/370.);
  fin+=vec3(.54,.46,.41)*pow(1.-abs(N.y),1.6);
  fin*=.64+.36*smoothstep(92.,209.,span);
  c=mix(c,fin,.85*max(abs(sin(viewAngle)),abs(sin(tilt))));
 }
 if(id==0.&&abs(tilt)>1.)c=mix(vec3(.115,.27,.41),vec3(.91,.82,.75),exp(-p.z*p.z/2250.)*smoothstep(490.,1480.,x));
 if(id==0.&&abs(tilt)>1.)c+=.15*pow(1.-abs(N.y),1.6);
 if(id==4.)c=vec3(.03,.04,.055)+vec3(.085,.11,.15)*smoothstep(-.4,1.,l);
 if(id==1.&&abs(sin(viewAngle))>.9)c=mix(vec3(.11,.26,.415),vec3(.67,.76,.84),.2+.63*pow(1.-abs(N.z),1.6));
 if(id==10.)c=mix(vec3(.16,.06,.085),vec3(.69,.36,.335),smoothstep(1220.,1350.,x));
 if(id==4.)c+=vec3(.08,.09,.12)*smoothstep(.38,.97,l);
 if(id==4.)c+=vec3(.07,.08,.09)*smoothstep(.42,1.,abs(N.x));
 if(id==11.)c=mix(vec3(.38,.105,.115),vec3(.76,.35,.30),smoothstep(-1.,1.,l));
 if(id==4.)c*=.85+.15*smoothstep(-.6,.9,l);
 if(id==7.)c=mix(vec3(.162,.061,.102),vec3(.32,.15,.185),smoothstep(1245.,1355.,x));
 if(id==10.)c*=vec3(.94,.98,.99);
 if(id==0.&&x>1170.)c*=1.-.17*exp(-length(vec2((x-1250.)*.6,y-336.))*.062)*(1.-abs(sin(viewAngle)));
 if(id==3.&&viewAngle<.1&&tilt==0.)c=mix(vec3(.145,.33,.49),vec3(.72,.81,.905),smoothstep(.015,1.04,(p.y-329.)/188.+.0033*(x-945.)+.022*(1.-l)));
 if(id==0.&&tilt==0.&&viewAngle<.1)c=mix(c,vec3(.12,.28,.435),.84*exp(-abs(y-158.)*.056)*smoothstep(767.,820.,x)*(1.-smoothstep(947.,1000.,x)));
 if(id==0.&&tilt==0.&&viewAngle<.1)c*=1.-.18*exp(-pow(abs((x-981.)*.009),2.)-pow(abs((y-385.)*.019),2.));
 if(id==1.&&abs(tilt)>.9)c=mix(vec3(.16,.33,.51),vec3(.66,.75,.84),pow(max(l,0.),1.5));
 if(id==0.&&abs(tilt)>.9){
  float stripe=abs(fract((x-1065.-.004*pow(abs(y-300.),2.))/30.+.5)-.5);
  if(x>1050.&&x<1150.)c*=1.-.55*exp(-stripe*10.)*smoothstep(82.,118.,abs(p.z));
 }
 if(id==3.&&abs(tilt)>.9)c+=vec3(.38,.37,.35)*pow(1.-abs(N.y),1.35);
 if(id==0.&&viewAngle>1.)c+=vec3(.05,.035,.015)*exp(-abs(y-339.-opening*30.)*.06);
 // Surface-bound nares follow the widening snout without clipping into it.
 if(id==0.&&x>1350.){
  float dz=abs(p.z)-48.+1.*opening;
  float dy=y-297.+52.*opening;
  float r=length(vec2((dz+.20*dy)/3.35,dy/4.4));
  float mask=smoothstep(1346.,1366.,x);
  c+=vec3(.092,.10,.11)*mask*exp(-abs(r-1.13)*4.)*smoothstep(-3.,4.,dy);
  c=mix(c,mix(vec3(.022,.042,.066),vec3(.096,.16,.22),smoothstep(-3.,5.,dy)),mask*(1.-smoothstep(.67,1.06,r)));
 }
 if(id==4.){
  float dist=length(vec2((x-1305.)/15.5,(y-265.+22.*opening)/15.5));
  c+=vec3(.085,.118,.15)*exp(-abs(dist-.70)*8.)*(1.-abs(sin(viewAngle)));
  c*=1.-.6*smoothstep(.8,1.,dist)*(1.-abs(sin(viewAngle)));
 }
 if(id==0.&&abs(tilt)<.1&&viewAngle<.1){
  c=mix(c,vec3(.125,.284,.44),.58*exp(-abs(y-161.)*.047)*smoothstep(766.,823.,x)*(1.-smoothstep(934.,1003.,x)));
  c+=vec3(.1,.098,.08)*smoothstep(1140.,1340.,x)*exp(-abs(y-245.-(x-1340.)*.38)*.045);
  c*=1.-.32*exp(-length(vec2(.45*(x-1260.),y-337.))*.075);
 }
 if(abs(tilt)<.1&&abs(viewAngle)<.1){
  if(id==3.) {
   float d=length(vec2((x-948.)/108.,(y-353.)/55.));
   c*=1.-.18*exp(-abs(d-1.)*5.)*(1.-smoothstep(329.,370.,y));
   c+=vec3(.015,.018,.022)*smoothstep(368.,522.,y);
  }
  if(id==2.||id==0.){
   vec3 joint=mix(vec3(.087,.206,.335),vec3(.17,.33,.48),smoothstep(0.,42.,abs(y-291.)));
   c=mix(c,joint,smoothstep(160.,251.,x)*(1.-smoothstep(263.,340.,x))*(1.-smoothstep(15.,59.,abs(y-291.))));
  }
  if(id==1.&&x<600.&&y>315.)c=mix(vec3(.09,.22,.36),vec3(.65,.77,.84),smoothstep(336.,385.,y));
  if(id==1.&&y<182.)c+=vec3(.10,.095,.085)*pow(max(0.,l),1.4);
  if(id==0.)c+=vec3(.068,.080,.10)*exp(-abs(y-302.)*.023)*smoothstep(670.,920.,x)*(1.-smoothstep(992.,1080.,x));
 }
 if(id==0.&&viewAngle<.1&&tilt==0.){
  c=mix(c,vec3(.93,.92,.905),.48*exp(-pow(abs((x-1215.)*.008),2.)-pow(abs((y-349.)*.027),2.)));
  c*=1.-.26*exp(-length(vec2(.42*(x-1250.),y-337.))*.137);
  c*=1.-.32*exp(-pow(abs((x-1033.)*.019),2.)-pow(abs((y-364.)*.032),2.));
 }
 if(id==3.&&viewAngle<.1&&tilt==0.)c+=vec3(.14,.135,.123)*exp(-abs(y+(.72*(x-951.))-436.)*.092);
 if(id==0.&&viewAngle<.1&&tilt==0.){
  float soft=exp(-pow(abs((x-1268.)*.013),2.)-pow(abs((y-325.)*.062),2.));
  c=mix(c,vec3(.87,.86,.855),.6*soft);
  c*=1.-.29*exp(-length(vec2((x-1243.)*.56,y-337.))*.1);
  c+=vec3(.13,.12,.12)*exp(-abs(y-347.)*.095)*smoothstep(1240.,1340.,x);
 }
 if(id==1.&&viewAngle<.1&&tilt==0.&&x>730.&&y<185.)c+=vec3(.23,.2,.18)*smoothstep(820.,956.,x)*smoothstep(.15,.97,l);
 if(id==4.){
  vec3 V=normalize(vec3(sin(viewAngle),-sin(tilt),cos(viewAngle)*cos(tilt)));
  vec3 H=normalize(V+normalize(vec3(.85,-.83,.82*sign(p.z))));
  vec3 eye=vec3(1305.,270.-28.*opening,sign(p.z)*76.54);
  eye.z*=1.+opening*.107;
  eye.y+=opening*(-5.+.098*(eye.y-300.)+14.);
  vec3 radial=(p-eye)/vec3(14.4,13.8,8.);
  vec3 eyeN=normalize(mix(N,normalize(radial),.69));
  float gloss=pow(max(0.,dot(eyeN,H)),mix(58.,36.,abs(sin(viewAngle))));
  c=mix(c,vec3(1.,.972,.866),smoothstep(.095,.375,gloss));
 }
 
 if(id==12.) {
  float lip=length(vec2(p.z/87.,(p.y-325.)/(p.y<325.?72.:65.)));
  c=mix(vec3(.32,.105,.114),vec3(.81,.815,.825),smoothstep(.93,1.09,lip));
  if(opening<.001)discard;
 }
 if(id==3.&&viewAngle>.95){
  float t=(abs(p.z)-135.)/139.;
  float edge=(392.+33.*t+56.*t*t+2.*pow(abs(t),6.)-7.*exp(-7.*max(-.23,t))-p.y)/max(1.,34.*sqrt(max(0.,1.-t*t))*(1.-.32*t)+3.*exp(-6.*max(-.23,t)));
  c=mix(vec3(.125,.266,.407),vec3(.405,.56,.737),.5*max(t,0.)+.39*smoothstep(-.73,.95,edge));
  c+=vec3(.60,.55,.50)*pow(clamp(edge,0.,1.),4.5);
 }
 if(id==0.&&abs(viewAngle)<.1&&abs(tilt)<.1){
   float tip=exp(-pow(abs(x-1340.)*.022,2.)-pow(abs(y-351.)*.064,2.));
   c+=vec3(.03,.027,.022)*tip;
 }
 if(id==5.)c=mix(vec3(.12,.26,.4),vec3(.62,.74,.83),smoothstep(377.,433.,y)+.13*pow(1.-abs(N.z),2.));
 if(id==0.&&viewAngle>1.)c+=vec3(.07,.075,.08)*smoothstep(119.,136.,abs(p.z))*(1.-smoothstep(349.,405.,y));
 if(id==0.&&viewAngle>1.)c=mix(c,vec3(.108,.19,.27),.23*exp(-abs(y-331.)*.106)*exp(-abs(abs(p.z)-69.)*.055)*(1.-opening));

 float sun=max(l,0.);
 float belly=smoothstep(292.,343.,y);
 c=pow(max((c+.055)/1.055,vec3(0.)),vec3(2.4));
 // Distant blue silhouette with just enough side light to pick out a gill,
 // the pale underside and the shoulder as it crosses the central beam.
 float shaft=1.-smoothstep(.04,.22,abs(screen.x-.718+.383*screen.y));
 vec3 distant=mix(vec3(.0009,.048,.105),vec3(.002,.108,.171),.58*sun+.35*belly);
 distant+=shaft*vec3(.0005,.023,.028);
 if(id==4.)distant*=.58;
 gl_FragColor=vec4(mix(c,distant,fog),1.-.57*smoothstep(.65,.98,fog));
 #include <colorspace_fragment>
}`,qt=(i,e,t)=>Tt.smoothstep(i,e,t),Mp=Tt.lerp,vp=Tt.clamp;function my(i,e,t,n){let s=Math.min(e,.87),r=4.55,o=.108*s,a=.91*e/o-r,l=2*a+fi*r,c=l/7.8;function u(w){if(w<-a)return{x:w,a:fi*.5};let E=Math.floor((w+a)/l),I=w-E*l,S=E%2?-1:1,M=Math.max(0,(I-a)/r);return{x:S*(Math.min(I,a)+r*Uo(M)),a:.5*fi+fi*E+M}}let h=i*c-e/o-3.1,f=u(h),d=.22*(1-Math.exp(-t/.22)),g=u(h+c*d),x=qt(t,.12,1.64),m=g.x*o,p=.157+.038*Uo((i+d)*.86)+.048*vp(m/e,-1,1);n.anchor.value.set(m*(1-x),p*(1-x)),n.zoom.value=o*(.91+.09*bp(fi*(i+d)/7.8)),n.fog.value=.984,n.pitch.value=n.gape.value=n.engage.value=0;let v=-Math.atan(3*f.x*o/e),b=Math.round((f.a-v)/(2*fi))*2*fi;function _(w){let E=Math.max(0,t+.055*w),I=u(h+c*d+w).a,S=b+v*(1-qt(E,.87,1.64));return Mp(I,S,qt(E,0,.65)*qt(t,0,.18))}let A=qt(t,1.76,2.59);n.yaw.value=_(0),n.bank.value=vp((_(1.5)-_(-2))*.32,-.24,.24),n.pitch.value=-.12*Uo(fi*x),gy(n.spine.value,_,i*3.9+t*7.6,1-.96*A)}function gy(i,e,t,n){for(let s=0;s<23;s++){let r=(s-17)*.5,o=.075+.52*qt(-r,.6,6.3)+.36*qt(-r,6.1,7.9),a=e(r)+n*o*Uo(t+.77*r);i[s].set(0,0,Uo(a),bp(a))}for(let s of[-1,1])for(let r=17+s;r>=0&&r<23;r+=s){let o=i[r-s],a=i[r],l=.5*s/Math.hypot(o.z+a.z,o.w+a.w);a.x=o.x+(o.z+a.z)*l,a.y=o.y+(o.w+a.w)*l}}function Sp(i){let e={};for(let c of["gape","yaw","zoom","aspect","fog","clock","bank","engage","pitch"])e[c]={value:0};e.anchor={value:new ie},e.spine={value:Array.from({length:23},()=>new nt)};let t=new gt({uniforms:e,vertexShader:_p,fragmentShader:yp,side:wt,depthFunc:rr,depthWrite:!1,blending:Xa,blendSrc:Gs,blendDst:Yi,blendSrcAlpha:qa,blendDstAlpha:Yi}),n=new mt(xp(),t),s=new mt(n.geometry,new gt({uniforms:e,vertexShader:_p,fragmentShader:yp,side:wt,colorWrite:!1}));s.frustumCulled=!1,s.renderOrder=-3,n.add(s),n.frustumCulled=!1,n.renderOrder=-2,n.visible=!1,i.add(n);let r=null,o=null,a=!1,l=!1;return{mesh:n,reset(){r=o=null,n.visible=a=l=!1},warn(c){r=c},strike(c){o=c},update(c,u,h,f){if(r===null)return null;e.aspect.value=u,e.clock.value=c%24*fi/6;let d=o===null?0:Math.max(0,c-o);if(n.visible=!0,my((o??c)-r,u,d,e),o===null||d<1.64)return null;let g=Math.min(u,.87),x=qt(d,1.76,2.59),m=qt(d,2.77,3.25),p=.139*x-.045*m;return e.anchor.value.y=p,e.zoom.value=Mp(e.zoom.value,g*.9,x*x)-g*.13*m,e.gape.value=qt(d,1.72,2.41)*(1-qt(d,2.52,2.81)),e.fog.value=.984*(1-qt(d,1.68,2.41)),e.engage.value=qt(d,2.4,2.59),d>=2.78&&!a&&(a=!0,h()),d>=3.26&&!l&&(l=!0,f()),{pull:qt(d,1.77,2.75),scale:1-.51*qt(d,2.12,2.68),depth:-3,gone:a,y:5*(p-(.157-.05*e.gape.value)*e.zoom.value)}}}}var Ci=[{name:"blue tang",plural:"blue tangs",rate:1.16,tail:.49,body:[[37,43,54,2],[46,42,57,4],[60,31,67,8],[77,24,75,12],[97,22,78,14],[115,23,76,13],[131,28,71,10],[144,38,64,7],[152,49,58,3],[155,54,55,0]],fin:[[126,58],[116,50],[108,48],[105,51],[106,59],[111,64],[118,63]],spread:11},{name:"pufferfish",plural:"pufferfish",rate:1.55,tail:.23,body:[[49,35,50,4],[58,35,51,6],[69,28,58,11],[81,20,65,17],[96,14,70,22],[114,14,71,23],[133,18,67,18],[148,27,58,12],[156,37,48,6],[160,42,43,0]],fin:[[122,44],[114,34],[105,31],[99,35],[98,45],[101,52],[108,55],[117,51]],spread:9},{name:"lionfish",plural:"lionfish",rate:.71,tail:.3,body:[[49,48,61,4],[59,49,62,6],[74,43,67,11],[88,37,72,13],[105,34,74,16],[122,35,73,15],[139,41,73,13],[153,50,72,9],[161,61,68,4],[163,64,65,0]],fin:[[132,64],[101,51],[77,47],[80,51],[80,56],[73,60],[81,64],[76,72],[85,72],[80,82],[94,79],[88,89],[106,80],[102,90],[118,79],[113,89],[126,77],[123,88],[132,78]],spread:28},{name:"angelfish",plural:"angelfish",rate:.85,tail:.36,body:[[49,47,62,3],[54,46,64,5],[65,35,73,8],[82,25,81,11],[101,21,83,13],[123,23,81,12],[141,32,73,9],[151,45,68,6],[159,56,63,3],[161,59,60,0]],fin:[[132,63],[121,55],[112,53],[109,56],[111,65],[117,72],[126,69]],spread:10},{name:"clown triggerfish",plural:"clown triggerfish",rate:1.02,tail:.39,body:[[53,41,58,3],[61,41,58,5],[75,31,67,10],[93,23,74,15],[110,22,77,16],[129,25,73,14],[146,34,65,9],[160,46,55,4],[164,50,51,0]],fin:[[131,51],[118,45],[108,46],[104,52],[111,60],[122,57]],spread:7},{name:"parrotfish",plural:"parrotfish",rate:.92,tail:.5,body:[[48,32,50,4],[59,33,51,6],[77,25,59,10],[94,20,64,13],[108,17,65,15],[126,19,63,14],[144,25,58,10],[156,32,54,7],[164,42,49,3],[166,46,47,0]],fin:[[129,48],[116,40],[107,38],[104,40],[104,46],[107,53],[113,57],[120,56],[125,53]],spread:10},{name:"barracuda",plural:"barracudas",rate:.77,tail:.51,body:[[35,44,53,2],[43,44,53,3],[65,41,56,5],[89,39,59,7],[110,39,59,7],[134,41,57,5],[151,44,55,4],[161,47,54,3],[166,49,53,1.6],[171,50,51,0]],fin:[[129,51],[116,48],[110,49],[113,54],[119,57],[126,55]],spread:5}];function Tp(i){let{body:e,fin:t,spread:n}=Ci[i],s=[],r=[],o=[],a=[],l=e.at(-1)[0],c=e[0][0],u=2.56/(l-[18,21,17,26,25,15,9][i]),h=[49,42,52,53,50,42,49][i],f=_=>1.08+(_-l)*u;function d(_,A,w,E=0,I=0,S=0){return o.push(_/180,1-(i+(E===2?7:0)+A/94)/14),r.push(f(I),S*u,E),s.push(f(_),(h-A)*u,w*u),s.length/3-1}function g(_,A,w){let E=s.length/3;for(let I=0;I<=_;I++)for(let S=0;S<=A;S++){let M=w(I/_,S/A),P=M-A-1;I&&S&&a.push(P-1,P,M,P-1,M,M-1)}return E}let x=_=>{let A=_*(e.length-1),w=Math.min(e.length-2,Math.floor(A)),E=A-w;return e[w].map((I,S)=>{let M=e[w+1][S],P=(M-(e[w-1]?.[S]??I))/2,U=((e[w+2]?.[S]??M)-I)/2;return I+(M-I)*E*E*(3-2*E)+E*(1-E)*(P*(1-E)-U*E)})},m=32,p=20;g(m,p,(_,A)=>{let[w,E,I,S]=x(_),M=2*Math.PI*A,P=d(w,(I+E)/2-(I-E)*.5*Math.cos(M),S*Math.sin(M));if(i!==6){let U=Math.max(0,(_-.67)/.33);o[P*2]-=U*2.6/180,o[P*2+1]-=U*(I-E)*.09*Math.cos(M)/1316}return P});let v=d(c,(e[0][1]+e[0][2])/2,0);for(let _=0;_<p;_++)a.push(v,_+1,_);for(let _ of[-1,1])g(m,4,(A,w)=>{let[E,I,S]=x(A),M=_<0?I:S,P=M+(_<0?.4:-.4)+w*((_<0?.6:93.4)-M);return d(E,P,Math.sin(w*2.6)*(i===2?5*Math.sin(A*8):1.4),i===1?3:0,E,_*.01)});g(8,10,(_,A)=>d(c+.25-(c-.5)*_,.5+93*A,1.4*_*Math.sin(A*4),1,c));for(let _ of[-1,1]){let[A,w]=t[0],E=[10,22,14,10,14,12,6][i],I=d(A,w,_*E,2,A,_*E);for(let S=1;S<t.length;S++){let[M,P]=t[S],U=E+n*(A-M)/(A-Math.min(...t.map(H=>H[0]))),B=d(M,P,_*U,2,A,_*E);S>1&&a.push(I,B-1,B)}}let b=new st;b.setIndex(a);for(let[_,A,w]of[["position",s,3],["uv",o,2],["joint",r,3]])b.setAttribute(_,new Je(A,w));b.computeVertexNormals(),b.setAttribute("pigment",new Je(new Float32Array(s.length),3));for(let _ of["beat","bend"])b.setAttribute(_,new on(new Float32Array(20),1));return b}var{sin:GM,cos:WM,PI:xy,abs:XM,max:qM,min:YM,floor:ZM}=Math,$M=2*xy;function wp(){return[.36,Math.sqrt(1-.36*.36-.31*.31),.31]}var Ap=`
uniform sampler2D cells;
float ribbons(vec2 uv,float t){
 vec4 w=sin(6.2831853*vec4(2.*uv.x+uv.y,3.*uv.y-uv.x,5.*uv.x-3.*uv.y,uv.x+5.*uv.y)+t*vec4(1.,-2.,2.,-1.));
 uv+=vec2(dot(w,vec4(11.,-6.,3.,1.6)),dot(w,vec4(4.,9.,-2.,3.)))/320.;
 return texture2D(cells,uv).r;
}`;var Zc=`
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
`,KM=Ap+Zc+`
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
}`,Ep=`
uniform vec3 sun;
vec2 projectLight(vec3 p){return (p.xz-p.y*sun.xz/sun.y+vec2(0.,13.))/vec2(42.,28.);}
`,JM=Ep+`
uniform float time,aspect;
attribute vec4 pigment;attribute vec3 motion;
varying vec3 point,dir;varying vec4 tone;
void main(){
 point=position;
 point.x+=motion.x*sin(time*motion.z+motion.y);
 dir=normal;tone=pigment;
 float d=-point.z;
 gl_Position=vec4(2.12*point.x/aspect,2.12*point.y+.18*d,.99*d-2.5,d);
}`,jM=Ap+Ep+Zc+`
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
}`,Rp=`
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
}`,Cp=`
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
}`;function Ip(i,e,t,n){n.flipY=!1,n.colorSpace=Cn,n.needsUpdate=!0;let s=new ie,r={value:0},o=new xo({glslVersion:Po,depthTest:!1,depthWrite:!1,uniforms:{t:r,resolution:{value:s},backdrop:{value:n}},vertexShader:"precision highp float; in vec3 position; void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:t}),a=new mt(new Bn(2,2),o);a.frustumCulled=!1,a.renderOrder=-4,i.add(a);let l=Array.from({length:3},()=>new nt),c=new st,u=new lt(new Float32Array(720),3),h=new lt(new Float32Array(960),4);c.setAttribute("position",u),c.setAttribute("drift",h);let f={time:{value:0},aspect:{value:1},resolution:{value:1}},d=new An(c,new gt({vertexShader:Rp,fragmentShader:Cp,uniforms:f,transparent:!0,depthWrite:!1}));d.frustumCulled=!1,d.renderOrder=2,i.add(d);let g=[],x=[[.103,.343],[.851,.333],[.795,.268]],m=0,p=0;function v(_,A,w){g.push({x:_,y:A,t:w,phase:Math.random()*6.28,size:.008+Math.random()*.008})}function b(_,A,w,E,I){u.setXYZ(_,A,w,E),h.setXYZW(_,0,0,0,I)}return{beams:l,bubble:v,resize(_,A){e.getDrawingBufferSize(s),f.resolution.value=s.y,f.aspect.value=_/A,g.length=0;for(let w=0;w<62;w++)u.setXYZ(w,w*.382%1,w*.723%1,Math.min(.0024,1.6/A)),h.setXYZW(w,-1,.012+w%5*.006,w,1)},draw(_,A){let w=r.value=_%24*Math.PI/6,{sin:E,cos:I}=Math,S=f.aspect.value;if(f.time.value=_,l[0].set(.5675+.008*I(w+.5),-.91,.061,.58+.08*E(2*w)),l[1].set(.71815+.009*E(w)-4e-4*I(2*w),-.383+.008*I(2*w),.161*(1+.043*E(2*w)),.86+.07*I(w)),l[2].set(.85265+.006*E(w+2),-.013,.036,.47+.09*I(w+2)),_>=m){let[P,U]=x[p++%x.length],B=Math.max(1,S/.59);v(P<.5?P/B:1-(1-P)/B,U,_),m=_+1.6}let M=62;for(let P=g.length-1;P>=0;P--){let U=g[P],B=_-U.t;if(B>=4.5){g.splice(P,1);continue}M<u.count&&b(M++,U.x+.005*E(B*3+U.phase)*B/S,U.y+B*.078,U.size,Math.min(1,B*5,4.5-B))}for(let P=A.length-1;P>=0;P--){let U=A[P],B=_-U.t;if(B>=.91){A.splice(P,1);continue}M<u.count&&b(M++,.5+.1*(U.x+.05*E(B*6+P))/S,.5+.1*(U.y+B*U.speed),2*U.r,1-B/.91)}c.setDrawRange(0,M),u.needsUpdate=h.needsUpdate=!0}}}var Ku=`precision highp float;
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
  float haze=smoothstep(0.,390.,p.x);
  water*=mix(vec3(.85,.79,.91),vec3(1.),haze);
  // Fade the distant cliff diagonally into the open channel.
  water-=vec3(.001,.051,.056)*(1.-smoothstep(563.,662.,p.y-.18*p.x))*(1.-haze);
  // Match the distant cliffs with one cool top plane and a shaded face.
  // Keep this silhouette in sync with the shark's occlusion mask.
  float x=p.x;
  float top=702.+.207*x+.15*max(0.,x-83.)+.36*max(0.,x-139.);
  float rim=min(738.+.285*x,757.+.039*x);
  float bottom=min(909.-.78*x,958.-1.21*x);
  float shape=min(min(p.y-top,bottom-p.y),157.-x);
  float across=clamp(x/157.,0.,1.);
  vec3 cap=water+vec3(.004,.032,.038)*(.78+.22*across);
  vec3 side=water-vec3(.002,.054,.070)*(1.-.32*across);
  vec3 rock=mix(cap,side,smoothstep(rim-1.,rim+1.,p.y));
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
`;function Ju(i,e){if(e===Tu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===hr||e===Io){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===hr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var $c=class extends Hn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sh(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new _h(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=li.extractUrlBase(e);o=li.resolveURL(c,this.path)}else o=li.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new sr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Np){try{o[Qe.KHR_BINARY_GLTF]=new yh(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ah(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Qe.KHR_MATERIALS_UNLIT:o[h]=new nh;break;case Qe.KHR_DRACO_MESH_COMPRESSION:o[h]=new vh(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:o[h]=new bh;break;case Qe.KHR_MESH_QUANTIZATION:o[h]=new Mh;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function yy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},th=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ne(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Ut);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new as(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new rs(u),c.distance=h;break;case"spot":c=new So(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Xn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},nh=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return rn}extendParams(e,t,n){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ut),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,bt))}return Promise.all(s)}},ih=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},sh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(r)}},rh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},oh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ah=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ut)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,bt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},ch=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},lh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(a[0],a[1],a[2],Ut),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},hh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(a[0],a[1],a[2],Ut),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,bt)),Promise.all(r)}},fh=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},dh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ph=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},mh=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},gh=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},xh=class{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},_h=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==_n.TRIANGLES&&c.mode!==_n.TRIANGLE_STRIP&&c.mode!==_n.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let x=new Ge,m=new L,p=new pn,v=new L(1,1,1),b=new Ai(g.geometry,g.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),b.setMatrixAt(_,x.compose(m,p,v));for(let _ in l)if(_==="_COLOR_0"){let A=l[_];b.instanceColor=new on(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);dt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Np="glTF",No=12,Pp={JSON:1313821514,BIN:5130562},yh=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,No),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Np)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-No,r=new DataView(e,No),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Pp.JSON){let c=new Uint8Array(e,No+o,a);this.content=n.decode(c)}else if(l===Pp.BIN){let c=No+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},vh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Th[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Th[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=_r[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(d)},a,c,Ut,f)})})}},bh=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Mh=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},Kc=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,x=g-c,m=-2*d+3*f,p=d-f,v=1-m,b=p-f+h;for(let _=0;_!==a;_++){let A=o[x+_+a],w=o[x+_+l]*u,E=o[g+_+a],I=o[g+_]*u;r[_]=v*A+b*w+m*E+p*I}return r}},vy=new pn,Sh=class extends Kc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return vy.fromArray(r).normalize().toArray(r),r}},_n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lp={9728:Dt,9729:Gt,9984:nc,9985:or,9986:hs,9987:En},Dp={33071:Un,33648:Ws,10497:Ti},ju={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Th={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ii={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},by={CUBICSPLINE:void 0,LINEAR:Ki,STEP:$i},Qu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function My(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ns({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wn})),i.DefaultMaterial}function xs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Sy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Ty(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wy(i){let e,t=i.extensions&&i.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+eh(t.attributes):e=i.indices+":"+eh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+eh(i.targets[n]);return e}function eh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function wh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ay(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ey=new Ge,Ah=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new is(this.options.manager):this.textureLoader=new To(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new sr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return xs(r,a,s),Xn(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(li.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ju[s.type],a=_r[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new lt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=ju[s.type],c=_r[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==h){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(v);b||(x=new c(a,p*d,s.count*d/u),b=new Ks(x,d/u),t.cache.add(v,b)),m=new Js(b,l,f%d/u,g)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),m=new lt(x,l,g);if(s.sparse!==void 0){let p=ju.SCALAR,v=_r[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,A=new v(o[1],b,s.sparse.count*p),w=new c(o[2],_,s.sparse.count*l);a!==null&&(m=new lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,I=A.length;E<I;E++){let S=A[E];if(m.setX(S,w[E*l]),l>=2&&m.setY(S,w[E*l+1]),l>=3&&m.setZ(S,w[E*l+2]),l>=4&&m.setW(S,w[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Lp[f.magFilter]||Gt,u.minFilter=Lp[f.minFilter]||En,u.wrapS=Dp[f.wrapS]||Ti,u.wrapT=Dp[f.wrapT]||Ti,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Dt&&u.minFilter!==Gt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Pt(x);m.needsUpdate=!0,f(m)}),t.load(li.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Xn(h,o),h.userData.mimeType=o.mimeType||Ay(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new tr,Wt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new er,Wt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ns}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let h=s[Qe.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ne(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Ut),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,bt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=wt);let u=r.alphaMode||Qu.OPAQUE;if(u===Qu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Qu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==rn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==rn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==rn){let h=r.emissiveFactor;a.emissive=new Ne().setRGB(h[0],h[1],h[2],Ut)}return r.emissiveTexture!==void 0&&o!==rn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,bt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Xn(h,r),t.associations.set(h,{materials:e}),r.extensions&&xs(s,h,r),h})}createUniqueName(e){let t=ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Up(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=wy(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Up(new st,c,t),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?My(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let x=u[d],m=o[d],p,v=c[d];if(m.mode===_n.TRIANGLES||m.mode===_n.TRIANGLE_STRIP||m.mode===_n.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new $r(x,v):new mt(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===_n.TRIANGLE_STRIP?p.geometry=Ju(p.geometry,Io):m.mode===_n.TRIANGLE_FAN&&(p.geometry=Ju(p.geometry,hr));else if(m.mode===_n.LINES)p=new jr(x,v);else if(m.mode===_n.LINE_STRIP)p=new Qi(x,v);else if(m.mode===_n.LINE_LOOP)p=new Qr(x,v);else if(m.mode===_n.POINTS)p=new An(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ty(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Xn(p,r),m.extensions&&xs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&xs(s,h[0],r),h[0];let f=new Lt;r.extensions&&xs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new St(Tt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new os(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Ge;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Jr(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let b=0,_=f.length;b<_;b++){let A=f[b],w=d[b],E=g[b],I=x[b],S=m[b];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let M=n._createAnimationTracks(A,w,E,I,S);if(M)for(let P=0;P<M.length;P++)p.push(M[P])}let v=new vo(r,void 0,p);return Xn(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Ey)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new js:c.length>1?u=new Lt:c.length===1?u=c[0]:u=new dt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Xn(u,r),r.extensions&&xs(n,u,r),r.matrix!==void 0){let h=new Ge;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Lt;n.name&&(r.name=s.createUniqueName(n.name)),Xn(r,n),n.extensions&&xs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Wt||f instanceof Pt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ii[r.path]===Ii.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ii[r.path]){case Ii.weights:c=zn;break;case Ii.rotation:c=Vn;break;case Ii.translation:case Ii.scale:c=kn;break;default:n.itemSize===1?c=zn:c=kn;break}let u=s.interpolation!==void 0?by[s.interpolation]:Ki,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Ii[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=wh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Vn?Sh:Kc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ry(i,e,t){let n=e.attributes,s=new sn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=wh(_r[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=wh(_r[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Zt;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Up(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Th[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return tt.workingColorSpace!==Ut&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Xn(i,e),Ry(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Sy(i,e.targets,t):i})}var Op=Qh("Z2xURgIAAAB4rAEAmGgAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6Iktocm9ub3MgZ2xURiBCbGVuZGVyIEkvTyB2NC4zLjQ3IiwidmVyc2lvbiI6IjIuMCJ9LCJleHRlbnNpb25zVXNlZCI6WyJLSFJfbWF0ZXJpYWxzX3NwZWN1bGFyIl0sInNjZW5lIjowLCJzY2VuZXMiOlt7Im5hbWUiOiJTY2VuZSIsIm5vZGVzIjpbMTddfV0sIm5vZGVzIjpbeyJtZXNoIjowLCJuYW1lIjoiQW5hbCIsInRyYW5zbGF0aW9uIjpbLTAuNTI2MDg2OTI2NDYwMjY2MSwtMC4yNDc4MjYwODQ0OTQ1OTA3NiwwXX0seyJtZXNoIjoxLCJuYW1lIjoiQ2F1ZGFsIiwidHJhbnNsYXRpb24iOlstMC44OTU2NTIxNzQ5NDk2NDYsLTAuMDMwNDM0NzgxNjg1NDcxNTM1LDBdfSx7Im1lc2giOjIsIm5hbWUiOiJEb3JzYWwgXHUyMDIyIGFudGVyaW9yIiwidHJhbnNsYXRpb24iOlswLjEzNDc4MjYxMjMyMzc2MSwwLjM1MjE3MzkyNDQ0NjEwNTk2LDBdfSx7Im1lc2giOjMsIm5hbWUiOiJEb3JzYWwgXHUyMDIyIHBvc3RlcmlvciIsInRyYW5zbGF0aW9uIjpbLTAuNTE3MzkxMzI0MDQzMjczOSwwLjE2MDg2OTU2ODU4NjM0OTUsMF19LHsibWVzaCI6NCwibmFtZSI6IkV5ZSBMIiwicm90YXRpb24iOlswLjEzNzk2ODgyMzMxMzcxMzA3LDAuNzM2NzIxOTkyNDkyNjc1OCwtMC42NDI4MDc1NDMyNzc3NDA1LDAuMTU4MTI2MDU2MTk0MzA1NDJdLCJzY2FsZSI6WzAuMDUwNDM0NzgzMTAxMDgxODUsMC4wMjE3MzkxMjg5NzcwNjAzMTgsMC4wNTA0MzQ3ODMxMDEwODE4NV0sInRyYW5zbGF0aW9uIjpbMC43ODg4NjcyOTQ3ODgzNjA2LDAuMDM4MzE4MDcxNTE0MzY4MDYsLTAuMTg3NDU5MjYwMjI1Mjk2MDJdfSx7Im1lc2giOjUsIm5hbWUiOiJFeWUgUiIsInJvdGF0aW9uIjpbMC42NDI4MDc2MDI4ODIzODUzLDAuMTU4MTI2MTAwODk3Nzg5LC0wLjEzNzk2ODg1MzExNjAzNTQ2LDAuNzM2NzIxOTMyODg4MDMxXSwic2NhbGUiOlswLjA1MDQzNDc4NjgyNjM3MjE1LDAuMDIxNzM5MTI3MTE0NDE1MTcsMC4wNTA0MzQ3ODMxMDEwODE4NV0sInRyYW5zbGF0aW9uIjpbMC43ODg4NjcyOTQ3ODgzNjA2LDAuMDM4MzE4MDcxNTE0MzY4MDYsMC4xODc0NTkyNjAyMjUyOTYwMl19LHsibWVzaCI6NiwibmFtZSI6IkdsaW50IEwiLCJyb3RhdGlvbiI6WzAuMTM3OTY4ODA4NDEyNTUxODgsMC43MzY3MjE5OTI0OTI2NzU4LC0wLjY0MjgwNzYwMjg4MjM4NTMsMC4xNTgxMjYwNTYxOTQzMDU0Ml0sInNjYWxlIjpbMC4wMTE1MjE3Mzk4ODUyMTA5OTEsMC4wMDYwODY5NTYyNDM5NjIwNDk1LDAuMDExNTIxNzM4OTUzODg4NDE2XSwidHJhbnNsYXRpb24iOlswLjgwNTk5ODc0MjU4MDQxMzgsMC4wNjAwMjg1OTc3MTI1MTY3ODUsLTAuMjA1NTI5NDA2NjY2NzU1NjhdfSx7Im1lc2giOjcsIm5hbWUiOiJHbGludCBSIiwicm90YXRpb24iOlswLjY0MjgwNzYwMjg4MjM4NTMsMC4xNTgxMjYxMTU3OTg5NTAyLC0wLjEzNzk2ODgyMzMxMzcxMzA3LDAuNzM2NzIxOTMyODg4MDMxXSwic2NhbGUiOlswLjAxMTUyMTczODk1Mzg4ODQxNiwwLjAwNjA4Njk1NjI0Mzk2MjA0OTUsMC4wMTE1MjE3Mzg5NTM4ODg0MTZdLCJ0cmFuc2xhdGlvbiI6WzAuODA1OTk4NzQyNTgwNDEzOCwwLjA2MDAyODU5NzcxMjUxNjc4NSwwLjIwNTUyOTQwNjY2Njc1NTY4XX0seyJtZXNoIjo4LCJuYW1lIjoiSXJpcyBMIiwicm90YXRpb24iOlswLjEzNzk2ODgyMzMxMzcxMzA3LDAuNzM2NzIxOTkyNDkyNjc1OCwtMC42NDI4MDc2MDI4ODIzODUzLDAuMTU4MTI2MDU2MTk0MzA1NDJdLCJzY2FsZSI6WzAuMDYwODY5NTY3MDk2MjMzMzcsMC4wMjE3MzkxMjg5NzcwNjAzMTgsMC4wNjA4Njk1NjMzNzA5NDMwN10sInRyYW5zbGF0aW9uIjpbMC43ODM1NjQwMzExMjQxMTUsMC4wMzY1NTAzMzkzMTEzNjEzMSwtMC4xNzU2NzQzNjM5NzA3NTY1M119LHsibWVzaCI6OSwibmFtZSI6IklyaXMgUiIsInJvdGF0aW9uIjpbMC42NDI4MDc2MDI4ODIzODUzLDAuMTU4MTI2MDg1OTk2NjI3OCwtMC4xMzc5Njg4MzgyMTQ4NzQyNywwLjczNjcyMTg3MzI4MzM4NjJdLCJzY2FsZSI6WzAuMDYwODY5NTYzMzcwOTQzMDcsMC4wMjE3MzkxMjcxMTQ0MTUxNywwLjA2MDg2OTU2MzM3MDk0MzA3XSwidHJhbnNsYXRpb24iOlswLjc4MzU2NDAzMTEyNDExNSwwLjAzNjU1MDMzOTMxMTM2MTMxLDAuMTc1Njc0MzYzOTcwNzU2NTNdfSx7Im1lc2giOjEwLCJuYW1lIjoiUGVjdG9yYWwgTCIsInRyYW5zbGF0aW9uIjpbMC4zNzM5MTMwNDk2OTc4NzYsLTAuMTA0MzQ3ODI1MDUwMzU0LC0wLjI2NTIxNzM5MzYzNjcwMzVdfSx7Im1lc2giOjExLCJuYW1lIjoiUGVjdG9yYWwgUiIsInRyYW5zbGF0aW9uIjpbMC4zNzM5MTMwNDk2OTc4NzYsLTAuMTA0MzQ3ODI1MDUwMzU0LDAuMjY1MjE3MzkzNjM2NzAzNV19LHsibWVzaCI6MTIsIm5hbWUiOiJQZWx2aWMgTCIsInRyYW5zbGF0aW9uIjpbMC4xOTU2NTIxODY4NzA1NzQ5NSwtMC4zNDM0NzgyNjI0MjQ0NjksLTAuMTMwNDM0NzgxMzEyOTQyNV19LHsibWVzaCI6MTMsIm5hbWUiOiJQZWx2aWMgUiIsInRyYW5zbGF0aW9uIjpbMC4xOTU2NTIxODY4NzA1NzQ5NSwtMC4zNDM0NzgyNjI0MjQ0NjksMC4xMzA0MzQ3ODEzMTI5NDI1XX0seyJtZXNoIjoxNCwibmFtZSI6IlNtaWxlIiwidHJhbnNsYXRpb24iOlstMC4yNjA4Njk1NjI2MjU4ODUsMCwwXX0seyJtZXNoIjoxNSwibmFtZSI6IlNvY2tldCBMIiwicm90YXRpb24iOlswLjEzNzk2ODgwODQxMjU1MTg4LDAuNzM2NzIxOTkyNDkyNjc1OCwtMC42NDI4MDc1NDMyNzc3NDA1LDAuMTU4MTI2MDU2MTk0MzA1NDJdLCJzY2FsZSI6WzAuMDc4MjYwODY4Nzg3NzY1NSwwLjAyNjA4Njk1NjI2MjU4ODUsMC4wNzgyNjA4Njg3ODc3NjU1XSwidHJhbnNsYXRpb24iOlswLjc3ODI2MDg4NjY2OTE1ODksMC4wMzQ3ODI2MDcxMDgzNTQ1NywtMC4xNjM4ODk0ODI2MTczNzgyM119LHsibWVzaCI6MTYsIm5hbWUiOiJTb2NrZXQgUiIsInJvdGF0aW9uIjpbMC42NDI4MDc2MDI4ODIzODUzLDAuMTU4MTI2MTAwODk3Nzg5LC0wLjEzNzk2ODgzODIxNDg3NDI3LDAuNzM2NzIxOTMyODg4MDMxXSwic2NhbGUiOlswLjA3ODI2MDg2ODc4Nzc2NTUsMC4wMjYwODY5NTQzOTk5NDMzNTIsMC4wNzgyNjA4Njg3ODc3NjU1XSwidHJhbnNsYXRpb24iOlswLjc3ODI2MDg4NjY2OTE1ODksMC4wMzQ3ODI2MDcxMDgzNTQ1NywwLjE2Mzg4OTQ4MjYxNzM3ODIzXX0seyJjaGlsZHJlbiI6WzAsMSwyLDMsNCw1LDYsNyw4LDksMTAsMTEsMTIsMTMsMTQsMTUsMTZdLCJtZXNoIjoxNywibmFtZSI6Ik9jZWxsYXJpcyBcdTIwMjIgQm9keSIsInRyYW5zbGF0aW9uIjpbMC4yNjA4Njk1NjI2MjU4ODUsMCwwXX1dLCJtYXRlcmlhbHMiOlt7ImRvdWJsZVNpZGVkIjp0cnVlLCJleHRlbnNpb25zIjp7IktIUl9tYXRlcmlhbHNfc3BlY3VsYXIiOnsic3BlY3VsYXJGYWN0b3IiOjAuNDM5OTk5OTk3NjE1ODE0Mn19LCJuYW1lIjoiSW5rIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC4wMTExMjYwODIzOTA1NDY3OTksMC4wMDgzNzMxMTgwMDU2OTI5NTksMC4wMTg5MTI5ODQwNTgyNjA5MTgsMV0sIm1ldGFsbGljRmFjdG9yIjowLCJyb3VnaG5lc3NGYWN0b3IiOjAuNDc5OTk5OTg5MjcxMTYzOTR9fSx7ImRvdWJsZVNpZGVkIjp0cnVlLCJleHRlbnNpb25zIjp7IktIUl9tYXRlcmlhbHNfc3BlY3VsYXIiOnsic3BlY3VsYXJGYWN0b3IiOjAuNDM5OTk5OTk3NjE1ODE0Mn19LCJuYW1lIjoiQW1iZXIgZmluIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMSwwLjI0Mjc5NjM0NjU0NTIxOTQyLDAuMDAyMjYyOTUzMjAzMTcxNDkxNiwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC40Nzk5OTk5ODkyNzExNjM5NH19LHsiZG91YmxlU2lkZWQiOnRydWUsImV4dGVuc2lvbnMiOnsiS0hSX21hdGVyaWFsc19zcGVjdWxhciI6eyJzcGVjdWxhckZhY3RvciI6MC40Mzk5OTk5OTc2MTU4MTQyfX0sIm5hbWUiOiJGaW4gcmF5IiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC44NDMzNjk3MjIzNjYzMzMsMC4xNTQxNTIyNTkyMzA2MTM3LDAuMDAwNjM4MTgyODU3MDczODQzNSwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC40Nzk5OTk5ODkyNzExNjM5NH19LHsiZG91YmxlU2lkZWQiOnRydWUsImV4dGVuc2lvbnMiOnsiS0hSX21hdGVyaWFsc19zcGVjdWxhciI6eyJzcGVjdWxhckZhY3RvciI6MC40Mzk5OTk5OTc2MTU4MTQyfX0sIm5hbWUiOiJQdXBpbCIsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuMDAwNjM4MTgyODU3MDczODQzNSwwLjAwMDgwNDY1ODUxMzUxNjE4NzcsMC4wMDUwMjgyMDM1OTU0Mjk2NTksMV0sIm1ldGFsbGljRmFjdG9yIjowLCJyb3VnaG5lc3NGYWN0b3IiOjAuMjMwMDAwMDA0MTcyMzI1MTN9fSx7ImRvdWJsZVNpZGVkIjp0cnVlLCJlbWlzc2l2ZUZhY3RvciI6WzEsMSwxXSwiZXh0ZW5zaW9ucyI6eyJLSFJfbWF0ZXJpYWxzX3NwZWN1bGFyIjp7InNwZWN1bGFyRmFjdG9yIjowLjQzOTk5OTk5NzYxNTgxNDJ9fSwibmFtZSI6IkdsaW50IiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC40Nzk5OTk5ODkyNzExNjM5NH19LHsiZG91YmxlU2lkZWQiOnRydWUsImV4dGVuc2lvbnMiOnsiS0hSX21hdGVyaWFsc19zcGVjdWxhciI6eyJzcGVjdWxhckZhY3RvciI6MC40Mzk5OTk5OTc2MTU4MTQyfX0sIm5hbWUiOiJJcmlzIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMSwwLjMyOTcyOTAyMDU5NTU1MDU0LDAuMDA0MTE2MTc3MDkzMjM3NjM4NSwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC40Nzk5OTk5ODkyNzExNjM5NH19LHsiZG91YmxlU2lkZWQiOnRydWUsImV4dGVuc2lvbnMiOnsiS0hSX21hdGVyaWFsc19zcGVjdWxhciI6eyJzcGVjdWxhckZhY3RvciI6MC40Mzk5OTk5OTc2MTU4MTQyfX0sIm5hbWUiOiJNb3V0aCIsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuMTMzMjA4NTEzMjU5ODg3NywwLjAxNDMxMDUxOTIxMDk5NDI0NCwwLjAwMjU4NTgyNTUxMDMyMzA0NzYsMV0sIm1ldGFsbGljRmFjdG9yIjowLCJyb3VnaG5lc3NGYWN0b3IiOjAuNDc5OTk5OTg5MjcxMTYzOTR9fSx7ImRvdWJsZVNpZGVkIjp0cnVlLCJleHRlbnNpb25zIjp7IktIUl9tYXRlcmlhbHNfc3BlY3VsYXIiOnsic3BlY3VsYXJGYWN0b3IiOjAuNDM5OTk5OTk3NjE1ODE0Mn19LCJuYW1lIjoiQ29wcGVyIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC40MzY4MTI3NTg0NDU3Mzk3NSwwLjA1ODE4NzE3OTI2NzQwNjQ2NCwwLjAwMDQ5MjUwMzgwODM0NTY0NTcsMV0sIm1ldGFsbGljRmFjdG9yIjowLCJyb3VnaG5lc3NGYWN0b3IiOjAuNDc5OTk5OTg5MjcxMTYzOTR9fSx7ImRvdWJsZVNpZGVkIjp0cnVlLCJleHRlbnNpb25zIjp7IktIUl9tYXRlcmlhbHNfc3BlY3VsYXIiOnsic3BlY3VsYXJGYWN0b3IiOjAuNDM5OTk5OTk3NjE1ODE0Mn19LCJuYW1lIjoiVGFuZ2VyaW5lIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMSwwLjE5Mzk3MjE3MDM1MjkzNTgsMC4wMDA2MzgxODI4NTcwNzM4NDM1LDFdLCJtZXRhbGxpY0ZhY3RvciI6MCwicm91Z2huZXNzRmFjdG9yIjowLjQ3OTk5OTk4OTI3MTE2Mzk0fX0seyJkb3VibGVTaWRlZCI6dHJ1ZSwiZXh0ZW5zaW9ucyI6eyJLSFJfbWF0ZXJpYWxzX3NwZWN1bGFyIjp7InNwZWN1bGFyRmFjdG9yIjowLjQzOTk5OTk5NzYxNTgxNDJ9fSwibmFtZSI6IlBlYXJsIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMSwwLjk0MDYwMDY5MzIyNTg2MDYsMC44OTkzODQ0OTg1OTYxOTE0LDFdLCJtZXRhbGxpY0ZhY3RvciI6MCwicm91Z2huZXNzRmFjdG9yIjowLjQ3OTk5OTk4OTI3MTE2Mzk0fX1dLCJtZXNoZXMiOlt7Im5hbWUiOiJBbmFsIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MCwiTk9STUFMIjoxfSwiaW5kaWNlcyI6MiwibWF0ZXJpYWwiOjB9LHsiYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MywiTk9STUFMIjo0fSwiaW5kaWNlcyI6NSwibWF0ZXJpYWwiOjF9LHsiYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6NiwiTk9STUFMIjo3fSwiaW5kaWNlcyI6NSwibWF0ZXJpYWwiOjJ9XX0seyJuYW1lIjoiQ2F1ZGFsIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6OCwiTk9STUFMIjo5fSwiaW5kaWNlcyI6MTAsIm1hdGVyaWFsIjowfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjExLCJOT1JNQUwiOjEyfSwiaW5kaWNlcyI6MTMsIm1hdGVyaWFsIjoxfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjE0LCJOT1JNQUwiOjE1fSwiaW5kaWNlcyI6MTMsIm1hdGVyaWFsIjoyfV19LHsibmFtZSI6IkRvcnNhbCBcdTIwMjIgYW50ZXJpb3IiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoxNiwiTk9STUFMIjoxN30sImluZGljZXMiOjE4LCJtYXRlcmlhbCI6MH0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoxOSwiTk9STUFMIjoyMH0sImluZGljZXMiOjIxLCJtYXRlcmlhbCI6MX0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoyMiwiTk9STUFMIjoyM30sImluZGljZXMiOjIxLCJtYXRlcmlhbCI6Mn1dfSx7Im5hbWUiOiJEb3JzYWwgXHUyMDIyIHBvc3RlcmlvciIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjI0LCJOT1JNQUwiOjI1fSwiaW5kaWNlcyI6MTgsIm1hdGVyaWFsIjowfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjI2LCJOT1JNQUwiOjI3fSwiaW5kaWNlcyI6MjEsIm1hdGVyaWFsIjoxfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjI4LCJOT1JNQUwiOjI5fSwiaW5kaWNlcyI6MjEsIm1hdGVyaWFsIjoyfV19LHsibmFtZSI6IlNwaGVyZS4wMDYiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjozMCwiTk9STUFMIjozMSwiVEVYQ09PUkRfMCI6MzJ9LCJpbmRpY2VzIjozMywibWF0ZXJpYWwiOjN9XX0seyJuYW1lIjoiU3BoZXJlLjAwMiIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjM0LCJOT1JNQUwiOjM1LCJURVhDT09SRF8wIjozNn0sImluZGljZXMiOjM3LCJtYXRlcmlhbCI6M31dfSx7Im5hbWUiOiJTcGhlcmUuMDA3IiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MzgsIk5PUk1BTCI6MzksIlRFWENPT1JEXzAiOjQwfSwiaW5kaWNlcyI6NDEsIm1hdGVyaWFsIjo0fV19LHsibmFtZSI6IlNwaGVyZS4wMDMiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo0MiwiTk9STUFMIjo0MywiVEVYQ09PUkRfMCI6NDR9LCJpbmRpY2VzIjo0MSwibWF0ZXJpYWwiOjR9XX0seyJuYW1lIjoiU3BoZXJlLjAwNSIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjQ1LCJOT1JNQUwiOjQ2LCJURVhDT09SRF8wIjo0N30sImluZGljZXMiOjQ4LCJtYXRlcmlhbCI6NX1dfSx7Im5hbWUiOiJTcGhlcmUuMDAxIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6NDksIk5PUk1BTCI6NTAsIlRFWENPT1JEXzAiOjUxfSwiaW5kaWNlcyI6NTIsIm1hdGVyaWFsIjo1fV19LHsibmFtZSI6IlBlY3RvcmFsIEwiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo1MywiTk9STUFMIjo1NH0sImluZGljZXMiOjU1LCJtYXRlcmlhbCI6MH0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo1NiwiTk9STUFMIjo1N30sImluZGljZXMiOjU4LCJtYXRlcmlhbCI6MX0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo1OSwiTk9STUFMIjo2MH0sImluZGljZXMiOjU4LCJtYXRlcmlhbCI6Mn1dfSx7Im5hbWUiOiJQZWN0b3JhbCBSIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6NjEsIk5PUk1BTCI6NjJ9LCJpbmRpY2VzIjo2MywibWF0ZXJpYWwiOjB9LHsiYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6NjQsIk5PUk1BTCI6NjV9LCJpbmRpY2VzIjo2NiwibWF0ZXJpYWwiOjF9LHsiYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6NjcsIk5PUk1BTCI6Njh9LCJpbmRpY2VzIjo2NiwibWF0ZXJpYWwiOjJ9XX0seyJuYW1lIjoiUGVsdmljIEwiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo2OSwiTk9STUFMIjo3MH0sImluZGljZXMiOjcxLCJtYXRlcmlhbCI6MH0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo3MiwiTk9STUFMIjo3M30sImluZGljZXMiOjc0LCJtYXRlcmlhbCI6MX0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo3NSwiTk9STUFMIjo3Nn0sImluZGljZXMiOjc0LCJtYXRlcmlhbCI6Mn1dfSx7Im5hbWUiOiJQZWx2aWMgUiIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjc3LCJOT1JNQUwiOjc4fSwiaW5kaWNlcyI6NzksIm1hdGVyaWFsIjowfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjgwLCJOT1JNQUwiOjgxfSwiaW5kaWNlcyI6ODIsIm1hdGVyaWFsIjoxfSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjgzLCJOT1JNQUwiOjg0fSwiaW5kaWNlcyI6ODIsIm1hdGVyaWFsIjoyfV19LHsibmFtZSI6IlNtaWxlIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6ODUsIk5PUk1BTCI6ODYsIlRFWENPT1JEXzAiOjg3fSwiaW5kaWNlcyI6ODgsIm1hdGVyaWFsIjo2fV19LHsibmFtZSI6IlNwaGVyZS4wMDQiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo4OSwiTk9STUFMIjo5MCwiVEVYQ09PUkRfMCI6OTF9LCJpbmRpY2VzIjozMywibWF0ZXJpYWwiOjd9XX0seyJuYW1lIjoiU3BoZXJlIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6OTIsIk5PUk1BTCI6OTMsIlRFWENPT1JEXzAiOjk0fSwiaW5kaWNlcyI6NTIsIm1hdGVyaWFsIjo3fV19LHsibmFtZSI6Ik9jZWxsYXJpcyBcdTIwMjIgQm9keSIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjk1LCJOT1JNQUwiOjk2fSwiaW5kaWNlcyI6OTcsIm1hdGVyaWFsIjo4fSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjk4LCJOT1JNQUwiOjk5fSwiaW5kaWNlcyI6MTAwLCJtYXRlcmlhbCI6MH0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoxMDEsIk5PUk1BTCI6MTAyfSwiaW5kaWNlcyI6MTAzLCJtYXRlcmlhbCI6OX1dfV0sImFjY2Vzc29ycyI6W3siYnVmZmVyVmlldyI6MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjc1LCJtYXgiOlswLjI2NTIxNzM5MzYzNjcwMzUsMC4wNjA4Njk1NTk2NDU2NTI3NywwLjAxMjAwMDAwMDEwNDMwODEyOF0sIm1pbiI6Wy0wLjI5NTY1MjE4MDkxMDExMDUsLTAuMzEzMzE1MjEyNzI2NTkzLC0wLjAxMjAwMDAwMDEwNDMwODEyOF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NzUsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6Mjg4LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3IjozLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDksIm1heCI6WzAuMjEwMjc2NDY5NTg4Mjc5NzIsMC4wNDk5MTMwMzM4NDMwNDA0NjYsMC4wMDU1MjU1NjAxMTgyNTc5OTldLCJtaW4iOlstMC4yNDI0MzQ3Njk4Njg4NTA3LC0wLjI1NjkxODQ4OTkzMzAxMzksMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo0LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDksInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo1LCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MTA4LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo2LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDksIm1heCI6WzAuMjE3NDc4MjYwMzk3OTExMDcsMC4wMjQ1OTM5MDQ2MTQ0NDg1NDcsMC4wMDU1MjU1NjAxMTgyNTc5OTldLCJtaW4iOlstMC4yNDI0MzQ3Njk4Njg4NTA3LC0wLjI1NjkxODQ4OTkzMzAxMzksMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo3LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDksInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo4LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NzgsIm1heCI6WzAuMDE3MzkxMzI0MDQzMjczOTI2LDAuMzgwMzk5NjE0NTcyNTI1LDAuMDA1MzQ4Njc4Njc4Mjc0MTU1XSwibWluIjpbLTAuNjQ5MDA4OTI5NzI5NDYxNywtMC4zODAxOTk5MDkyMTAyMDUxLDBdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6OSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjc4LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MTAsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoyMjgsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjExLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NzcsIm1heCI6WzAuMDEwOTU2NTI1ODAyNjEyMzA1LDAuMzE5NTM1NjcyNjY0NjQyMzMsMC4wMDU0MTc1NjgxNDM0NTcxNzRdLCJtaW4iOlstMC41NDUxNjc1MDU3NDExMTk0LC0wLjMxOTM2Nzk0NTE5NDI0NDQsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxMiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjc3LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MTMsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxNzEsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjE0LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NzcsIm1heCI6WzAuMDE0NjA4NjgxMjAxOTM0ODE0LDAuMzE5NTM1NjcyNjY0NjQyMzMsMC4wMDU0MTc1NjgxNDM0NTcxNzRdLCJtaW4iOlstMC41NDUxNjc1MDU3NDExMTk0LC0wLjMxOTM2Nzk0NTE5NDI0NDQsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxNSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjc3LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MTYsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo4NywibWF4IjpbMC4yODY5NTY1NDg2OTA3OTU5LDAuMzY1MjE3Mzg3Njc2MjM5LDAuMDEyMDAwMDAwMTA0MzA4MTI4XSwibWluIjpbLTAuMzM5MTMwNDMxNDEzNjUwNSwwLjAxMTA4Njk0MDc2NTM4MDg2LC0wLjAxMjAwMDAwMDEwNDMwODEyOF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxNywiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjg3LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MTgsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjozMzYsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjE5LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTcsIm1heCI6WzAuMjMzNzExNjU5OTA4Mjk0NjgsMC4zMTA0MzQ3NTg2NjMxNzc1LDAuMDA1NDE3NTY4MTQzNDU3MTc0XSwibWluIjpbLTAuMjg4MjYwODc3MTMyNDE1NzcsMCwwXSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjIwLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTcsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyMSwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjEyNiwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MjIsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1NywibWF4IjpbMC4yNDM5MTMwNTQ0NjYyNDc1NiwwLjMxMDQzNDc1ODY2MzE3NzUsMC4wMDU0MTc1NjgxNDM0NTcxNzRdLCJtaW4iOlstMC4yNzUyNzc5NzIyMjEzNzQ1LDAsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyMywiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjU3LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MjQsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo4NywibWF4IjpbMC4yOTEzMDQzNDk4OTkyOTIsMC40MDg2OTU2Njc5ODIxMDE0NCwwLjAxMjAwMDAwMDEwNDMwODEyOF0sIm1pbiI6Wy0wLjI3MzkxMzA1NTY1ODM0MDQ1LC0wLjAzMDQzNDc4NzI3MzQwNjk4MiwtMC4wMTIwMDAwMDAxMDQzMDgxMjhdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MjUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo4NywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjI2LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTcsIm1heCI6WzAuMjM0NTQ3ODgzMjcyMTcxMDIsMC4zNDMzMDQzNjU4NzMzMzY4LDAuMDA1NDE3NTY4MTQzNDU3MTc0XSwibWluIjpbLTAuMjMwMDg2OTUyNDQ3ODkxMjQsLTAuMDI1NTY1MjIxOTA1NzA4MzEzLDBdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MjcsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1NywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjI4LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTcsIm1heCI6WzAuMjQ0Njk1NjQ4NTUwOTg3MjQsMC4zNDMzMDQzNjU4NzMzMzY4LDAuMDA1NDE3NTY4MTQzNDU3MTc0XSwibWluIjpbLTAuMjMwMDg2OTUyNDQ3ODkxMjQsLTAuMDA0MTI4Mjc3MzAxNzg4MzMsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyOSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjU3LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MzAsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywibWF4IjpbMC45NTEwNTY1OTk2MTcwMDQ0LDEsMS4wMDAwMDAxMTkyMDkyODk2XSwibWluIjpbLTAuOTUxMDU2NzE4ODI2Mjk0LC0xLC0xLjAwMDAwMDExOTIwOTI4OTZdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MzEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjMyLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3IjozMywiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjE4MCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MzQsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywibWF4IjpbMC45NTEwNTY1OTk2MTcwMDQ0LDEsMS4wMDAwMDAxMTkyMDkyODk2XSwibWluIjpbLTAuOTUxMDU2NzE4ODI2Mjk0LC0xLC0xLjAwMDAwMDExOTIwOTI4OTZdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MzUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjM2LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3IjozNywiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjE4MCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MzgsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyNiwibWF4IjpbMC43NSwxLDAuODY2MDI1NDQ3ODQ1NDU5XSwibWluIjpbLTAuNzUwMDAwMTE5MjA5Mjg5NiwtMSwtMC44NjYwMjU1MDc0NTAxMDM4XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjM5LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjYsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo0MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI2LCJ0eXBlIjoiVkVDMiJ9LHsiYnVmZmVyVmlldyI6NDEsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50Ijo3MiwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6NDIsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyNiwibWF4IjpbMC43NSwxLDAuODY2MDI1NDQ3ODQ1NDU5XSwibWluIjpbLTAuNzUwMDAwMTE5MjA5Mjg5NiwtMSwtMC44NjYwMjU1MDc0NTAxMDM4XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjQzLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjYsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo0NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI2LCJ0eXBlIjoiVkVDMiJ9LHsiYnVmZmVyVmlldyI6NDUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywibWF4IjpbMC45NTEwNTY1OTk2MTcwMDQ0LDEsMS4wMDAwMDAxMTkyMDkyODk2XSwibWluIjpbLTAuOTUxMDU2NzE4ODI2Mjk0LC0xLC0xLjAwMDAwMDExOTIwOTI4OTZdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NDYsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjQ3LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3Ijo0OCwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjE4MCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6NDksImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywibWF4IjpbMC45NTEwNTY1OTk2MTcwMDQ0LDEsMS4wMDAwMDAxMTkyMDkyODk2XSwibWluIjpbLTAuOTUxMDU2NzE4ODI2Mjk0LC0xLC0xLjAwMDAwMDExOTIwOTI4OTZdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NTAsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjUxLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3Ijo1MiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjE4MCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6NTMsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1NCwibWF4IjpbMCwwLjE3MzYyMDE0OTQ5MzIxNzQ3LC0wLjAzMDQzNDc4NzI3MzQwNjk4Ml0sIm1pbiI6Wy0wLjQ1OTUyMTg4OTY4NjU4NDUsLTAuMjc4NDAzMzcxNTcyNDk0NSwtMC4yODMxNzE4MDI3NTkxNzA1M10sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo1NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjU0LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NTUsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxNTYsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjU2LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsIm1heCI6WzAsMC4xMzg4OTYxMjI1NzQ4MDYyLDBdLCJtaW4iOlstMC4zNjc2MTc1MTc3MDk3MzIwNiwtMC4yMjI3MjI2NzkzNzY2MDIxNywtMC4yNDQ5ODI1MTA4MDUxM10sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo1NywiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NTgsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxMTcsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjU5LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsIm1heCI6WzAsMC4xMzg4OTYxMjI1NzQ4MDYyLDBdLCJtaW4iOlstMC4zNjc2MTc1MTc3MDk3MzIwNiwtMC4yMjI3MjI2NzkzNzY2MDIxNywtMC4yNDQ5ODI1MTA4MDUxM10sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo2MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NjEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1NCwibWF4IjpbMCwwLjE3MzYyMDE0OTQ5MzIxNzQ3LDAuMjgzMTcxODAyNzU5MTcwNTNdLCJtaW4iOlstMC40NTk1MjE4ODk2ODY1ODQ1LC0wLjI3ODQwMzM3MTU3MjQ5NDUsMC4wMzA0MzQ3ODcyNzM0MDY5ODJdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NjIsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1NCwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjYzLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MTU2LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo2NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJtYXgiOlswLDAuMTM4ODk2MTIyNTc0ODA2MiwwLjI0NDk4MjUxMDgwNTEzXSwibWluIjpbLTAuMzY3NjE3NTE3NzA5NzMyMDYsLTAuMjIyNzIyNjc5Mzc2NjAyMTcsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo2NSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NjYsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxMTcsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjY3LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsIm1heCI6WzAsMC4xMzg4OTYxMjI1NzQ4MDYyLDAuMjQ0OTgyNTEwODA1MTNdLCJtaW4iOlstMC4zNjc2MTc1MTc3MDk3MzIwNiwtMC4yMjI3MjI2NzkzNzY2MDIxNywwXSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjY4LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo2OSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQyLCJtYXgiOlswLjE2NTIxNzM5OTU5NzE2Nzk3LC0wLjAxMzkxMzAzNTM5Mjc2MTIzLC0wLjAzNjA4NzcwNjY4NTA2NjIyXSwibWluIjpbLTAuMjU4NzkxMDI5NDUzMjc3NiwtMC4zMjE3MzkxMzcxNzI2OTksLTAuMTQ0Nzc5MTQ1NzE3NjIwODVdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NzAsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MiwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjcxLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MTIwLCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo3MiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQxLCJtYXgiOlswLjEzMjE3Mzg5NTgzNTg3NjQ2LDAsMF0sIm1pbiI6Wy0wLjIwNzAzMjgyOTUyMzA4NjU1LC0wLjI1NzM5MTI3Mzk3NTM3MjMsLTAuMTIxNDkwMzg5MTA4NjU3ODRdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NzMsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjc0LCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6OTAsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjc1LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDEsIm1heCI6WzAuMTI0MjQyMDY3MzM3MDM2MTMsMCwwXSwibWluIjpbLTAuMjA3MDMyODI5NTIzMDg2NTUsLTAuMjU3MzkxMjczOTc1MzcyMywtMC4xMjE0OTAzODkxMDg2NTc4NF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo3NiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQxLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NzcsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MiwibWF4IjpbMC4xNjUyMTczOTk1OTcxNjc5NywtMC4wMTM5MTMwMzUzOTI3NjEyMywwLjE0NDc3OTE0NTcxNzYyMDg1XSwibWluIjpbLTAuMjU4NzkxMDI5NDUzMjc3NiwtMC4zMjE3MzkxMzcxNzI2OTksMC4wMzYwODc3MDY2ODUwNjYyMl0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo3OCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQyLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NzksImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxMjAsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjgwLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDEsIm1heCI6WzAuMTMyMTczODk1ODM1ODc2NDYsMCwwLjEyMTQ5MDM4OTEwODY1Nzg0XSwibWluIjpbLTAuMjA3MDMyODI5NTIzMDg2NTUsLTAuMjU3MzkxMjczOTc1MzcyMywwXSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjgxLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDEsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo4MiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjkwLCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo4MywiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQxLCJtYXgiOlswLjEyNDI0MjA2NzMzNzAzNjEzLDAsMC4xMjE0OTAzODkxMDg2NTc4NF0sIm1pbiI6Wy0wLjIwNzAzMjgyOTUyMzA4NjU1LC0wLjI1NzM5MTI3Mzk3NTM3MjMsMF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo4NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQxLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6ODUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo2NSwibWF4IjpbMS4yOTA4MTAzNDY2MDMzOTM2LC0wLjEzMDE4OTU1MjkwMzE3NTM1LDAuMTA5MTI0NTU2MTgzODE1XSwibWluIjpbMS4xNjM4NTIwOTU2MDM5NDI5LC0wLjE0OTEwODQ4NDM4NzM5Nzc3LC0wLjEwOTEyNDU1NjE4MzgxNV0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo4NiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjY1LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6ODcsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo2NSwidHlwZSI6IlZFQzIifSx7ImJ1ZmZlclZpZXciOjg4LCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6Mjg4LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo4OSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJtYXgiOlswLjk1MTA1NjU5OTYxNzAwNDQsMSwxLjAwMDAwMDExOTIwOTI4OTZdLCJtaW4iOlstMC45NTEwNTY3MTg4MjYyOTQsLTEsLTEuMDAwMDAwMTE5MjA5Mjg5Nl0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo5MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6OTEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo1MywidHlwZSI6IlZFQzIifSx7ImJ1ZmZlclZpZXciOjkyLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsIm1heCI6WzAuOTUxMDU2NTk5NjE3MDA0NCwxLDEuMDAwMDAwMTE5MjA5Mjg5Nl0sIm1pbiI6Wy0wLjk1MTA1NjcxODgyNjI5NCwtMSwtMS4wMDAwMDAxMTkyMDkyODk2XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjkzLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NTMsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo5NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUzLCJ0eXBlIjoiVkVDMiJ9LHsiYnVmZmVyVmlldyI6OTUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MDgsIm1heCI6WzEuMDI1MjE3Mjk0NjkyOTkzMiwwLjQ2NTMwODQyNzgxMDY2ODk1LDAuMzA1Mjk1NDA3NzcyMDY0Ml0sIm1pbiI6Wy0xLjAzOTEzMDQ0OTI5NTA0NCwtMC40NjA3MzY5MzAzNzAzMzA4LC0wLjMwNTI5NTQwNzc3MjA2NDJdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6OTYsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MDgsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo5NywiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjIwMDQsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjk4LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6Mjg4LCJtYXgiOlswLjgzNDc4MjY2MDAwNzQ3NjgsMC40NTQ5MTQ5Mjc0ODI2MDUsMC4zMDE5NzA1MTE2NzQ4ODFdLCJtaW4iOlstMC45NDc4MjYwODc0NzQ4MjMsLTAuNDU5ODc3MTAzNTY3MTIzNCwtMC4zMDE5NzA1MTE2NzQ4ODFdLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6OTksImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyODgsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxMDAsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50Ijo4NjQsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjEwMSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjIxNiwibWF4IjpbMC44MDg2OTU2MTQzMzc5MjExLDAuNDUwNjIxOTYyNTQ3MzAyMjUsMC4yOTkzMDg1Mzg0MzY4ODk2NV0sIm1pbiI6Wy0wLjkyNjA4Njk2MjIyMzA1MywtMC40NTg0ODM1NDY5NzIyNzQ4LC0wLjI5OTMwODUzODQzNjg4OTY1XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjEwMiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjIxNiwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjEwMywiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjg2NCwidHlwZSI6IlNDQUxBUiJ9XSwiYnVmZmVyVmlld3MiOlt7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6OTAwLCJieXRlT2Zmc2V0IjowLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6OTAwLCJieXRlT2Zmc2V0Ijo5MDAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1NzYsImJ5dGVPZmZzZXQiOjE4MDAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1ODgsImJ5dGVPZmZzZXQiOjIzNzYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1ODgsImJ5dGVPZmZzZXQiOjI5NjQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoyMTYsImJ5dGVPZmZzZXQiOjM1NTIsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1ODgsImJ5dGVPZmZzZXQiOjM3NjgsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1ODgsImJ5dGVPZmZzZXQiOjQzNTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MzYsImJ5dGVPZmZzZXQiOjQ5NDQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MzYsImJ5dGVPZmZzZXQiOjU4ODAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo0NTYsImJ5dGVPZmZzZXQiOjY4MTYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MjQsImJ5dGVPZmZzZXQiOjcyNzIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MjQsImJ5dGVPZmZzZXQiOjgxOTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjozNDIsImJ5dGVPZmZzZXQiOjkxMjAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MjQsImJ5dGVPZmZzZXQiOjk0NjQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5MjQsImJ5dGVPZmZzZXQiOjEwMzg4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MTA0NCwiYnl0ZU9mZnNldCI6MTEzMTIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoxMDQ0LCJieXRlT2Zmc2V0IjoxMjM1NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjY3MiwiYnl0ZU9mZnNldCI6MTM0MDAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2ODQsImJ5dGVPZmZzZXQiOjE0MDcyLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6Njg0LCJieXRlT2Zmc2V0IjoxNDc1NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjI1MiwiYnl0ZU9mZnNldCI6MTU0NDAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2ODQsImJ5dGVPZmZzZXQiOjE1NjkyLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6Njg0LCJieXRlT2Zmc2V0IjoxNjM3NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjEwNDQsImJ5dGVPZmZzZXQiOjE3MDYwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MTA0NCwiYnl0ZU9mZnNldCI6MTgxMDQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2ODQsImJ5dGVPZmZzZXQiOjE5MTQ4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6Njg0LCJieXRlT2Zmc2V0IjoxOTgzMiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjY4NCwiYnl0ZU9mZnNldCI6MjA1MTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2ODQsImJ5dGVPZmZzZXQiOjIxMjAwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0IjoyMTg4NCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6MjI1MjAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo0MjQsImJ5dGVPZmZzZXQiOjIzMTU2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzYwLCJieXRlT2Zmc2V0IjoyMzU4MCwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6MjM5NDAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjI0NTc2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDI0LCJieXRlT2Zmc2V0IjoyNTIxMiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjM2MCwiYnl0ZU9mZnNldCI6MjU2MzYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjozMTIsImJ5dGVPZmZzZXQiOjI1OTk2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzEyLCJieXRlT2Zmc2V0IjoyNjMwOCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjIwOCwiYnl0ZU9mZnNldCI6MjY2MjAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoxNDQsImJ5dGVPZmZzZXQiOjI2ODI4LCJ0YXJnZXQiOjM0OTYzfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzEyLCJieXRlT2Zmc2V0IjoyNjk3MiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjMxMiwiYnl0ZU9mZnNldCI6MjcyODQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoyMDgsImJ5dGVPZmZzZXQiOjI3NTk2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0IjoyNzgwNCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6Mjg0NDAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo0MjQsImJ5dGVPZmZzZXQiOjI5MDc2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzYwLCJieXRlT2Zmc2V0IjoyOTUwMCwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6Mjk4NjAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjMwNDk2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDI0LCJieXRlT2Zmc2V0IjozMTEzMiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjM2MCwiYnl0ZU9mZnNldCI6MzE1NTYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2NDgsImJ5dGVPZmZzZXQiOjMxOTE2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjQ4LCJieXRlT2Zmc2V0IjozMjU2NCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjMxMiwiYnl0ZU9mZnNldCI6MzMyMTIsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjMzNTI0LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0IjozNDE2MCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjIzNCwiYnl0ZU9mZnNldCI6MzQ3OTYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjM1MDMyLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0IjozNTY2OCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjY0OCwiYnl0ZU9mZnNldCI6MzYzMDQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2NDgsImJ5dGVPZmZzZXQiOjM2OTUyLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzEyLCJieXRlT2Zmc2V0IjozNzYwMCwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6Mzc5MTIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjM4NTQ4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MjM0LCJieXRlT2Zmc2V0IjozOTE4NCwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjYzNiwiYnl0ZU9mZnNldCI6Mzk0MjAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjQwMDU2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NTA0LCJieXRlT2Zmc2V0Ijo0MDY5MiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjUwNCwiYnl0ZU9mZnNldCI6NDExOTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoyNDAsImJ5dGVPZmZzZXQiOjQxNzAwLCJ0YXJnZXQiOjM0OTYzfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDkyLCJieXRlT2Zmc2V0Ijo0MTk0MCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjQ5MiwiYnl0ZU9mZnNldCI6NDI0MzIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoxODAsImJ5dGVPZmZzZXQiOjQyOTI0LCJ0YXJnZXQiOjM0OTYzfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDkyLCJieXRlT2Zmc2V0Ijo0MzEwNCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjQ5MiwiYnl0ZU9mZnNldCI6NDM1OTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo1MDQsImJ5dGVPZmZzZXQiOjQ0MDg4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NTA0LCJieXRlT2Zmc2V0Ijo0NDU5MiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjI0MCwiYnl0ZU9mZnNldCI6NDUwOTYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo0OTIsImJ5dGVPZmZzZXQiOjQ1MzM2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDkyLCJieXRlT2Zmc2V0Ijo0NTgyOCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjE4MCwiYnl0ZU9mZnNldCI6NDYzMjAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo0OTIsImJ5dGVPZmZzZXQiOjQ2NTAwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NDkyLCJieXRlT2Zmc2V0Ijo0Njk5MiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjc4MCwiYnl0ZU9mZnNldCI6NDc0ODQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo3ODAsImJ5dGVPZmZzZXQiOjQ4MjY0LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NTIwLCJieXRlT2Zmc2V0Ijo0OTA0NCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjU3NiwiYnl0ZU9mZnNldCI6NDk1NjQsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjUwMTQwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0Ijo1MDc3NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjQyNCwiYnl0ZU9mZnNldCI6NTE0MTIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2MzYsImJ5dGVPZmZzZXQiOjUxODM2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NjM2LCJieXRlT2Zmc2V0Ijo1MjQ3MiwidGFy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IwAgACMAIgAiACMAJQAiACUAJAAkACUAJwAkACcAJgAmACcAKQAmACkAKAAoACkAKwAoACsAKgAqACsALQAqAC0ALAAsAC0ALwAsAC8ALgAuAC8AMQAuADEAMAABADIAMwABADMAAwADADMANAADADQABQAFADQANQAFADUABwAHADUANgAHADYACQAJADYANwAJADcACwALADcAOAALADgADQANADgAOQANADkADwAPADkAOgAPADoAEQARADoAOwARADsAEwATADsAPAATADwAFQAVADwAPQAVAD0AFwAXAD0APgAXAD4AGQAZAD4APwAZAD8AGwAbAD8AQAAbAEAAHQAdAEAAQQAdAEEAHwAfAEEAQgAfAEIAIQAhAEIAQwAhAEMAIwAjAEMARAAjAEQAJQAlAEQARQAlAEUAJwAnAEUARgAnAEYAKQApAEYARwApAEcAKwArAEcASAArAEgALQAtAEgASQAtAEkALwAvAEkASgAvAEoAMQAAAAAAAAAAAAAAAIAe3Ai++CMEPduFsTvSvlO+nHFMPcIPtTsiCQ2+cDiCPAAAAADGNFq+KHnJPAAAAACGbRa+YK/wu9uFsTvGvGi+sDA6vMIPtTtCPBy+dDcFvQAAAAD+uHG+1BtOvQAAAADUdCC+1IZivduFsTvSQHi+0jyvvcIPtTsKCh2+9lCWvQAAAABi93K+lpDovQAAAACcYBm+ppe7vduFsTsGTW2+XR4RvsIPtTt6cg++mpHavQAAAADo712+3RQpvgAAAAD6IwS+hh/6vduFsTuecUy+0X1BvsIPtTugzeG9H2sJvgAAAACQrS6+E5xUvgAAAAB4sbW9iwQXvtuFsTscjgy+baZpvsIPtTsczoK9cY8fvgAAAACwYMq97d12vgAAAAAY5Sm9CYknvtuFsTucbYO9UJqBvsIPtTtA+6O8l9IovgAAAAAAtf28QJmCvgAAAAAAhmI63QoqvtuFsTsAPa860oqDvsIPtTsYga48lTQlvgAAAABs/gY9zZl/vgAAAAAc5Sk903QgvtuFsTuebYM900B4vsIPtTsAbno9+SAVvgAAAACGusE9QbpmvgAAAACM1Kc93wEJvtuFsTu61AE+O/lTvsIPtTtexcs9hi/xvQAAAABYoh0+25M6vgAAAAAY9+s9Yl7UvduFsTsEijY+BUkkvsIPtTtw0P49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DgATABIADgASAA0ADwAUABgADwAYABMAEQAWABUAEQAVABAAEgAXABYAEgAWABEAEwAYABcAEwAXABIAFAAZAB0AFAAdABgAFgAbABoAFgAaABUAFwAcABsAFwAbABYAGAAdABwAGAAcABcAGQAeACIAGQAiAB0AGwAgAB8AGwAfABoAHAAhACAAHAAgABsAHQAiACEAHQAhABwAHgAjACcAHgAnACIAIAAlACQAIAAkAB8AIQAmACUAIQAlACAAIgAnACYAIgAmACEAIwAoACwAIwAsACcAJQAqACkAJQApACQAJgArACoAJgAqACUAJwAsACsAJwArACYAKAAtADEAKAAxACwAKgAvAC4AKgAuACkAKwAwAC8AKwAvACoALAAxADAALAAwACsALQAyADYALQA2ADEALwA0ADMALwAzAC4AMAA1ADQAMAA0AC8AMQA2ADUAMQA1ADAAMgA3ADsAMgA7ADYANAA5ADgANAA4ADMANQA6ADkANQA5ADQANgA7ADoANgA6ADUANwA8AEAANwBAADsAOQA+AD0AOQA9ADgAOgA/AD4AOgA+ADkAOwBAAD8AOwA/ADoAAAAAAPMENb/zBDW/Dc3UPvMENT+echK/GHkWPwAAAAC9G0+/Dc3UPvMENb+echK/3CgsP/MENT+TwF++cXhzPwAAAAB7N56+3CgsP/MENb+TwF++3CgsP/MENT+NwF8+cnhzPwAAAAB5N54+3CgsP/MENb+NwF8+Dc3UPvMENT+dchI/GnkWPwAAAAC+G08/Dc3UPvMENb+dchI/AAAAAPMENT/yBDU/AACAMwAAAAABAIA/AAAAAPMENb/yBDU/AAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACADM3UvvMENT+dchI/GHkWvwAAAADAG08/DM3UvvMENb+dchI/3Cgsv/MENT+QwF8+3Cgsv/MENT+QwF8+cnhzvwAAAAB/N54+cnhzvwAAAAB/N54+3Cgsv/MENb+QwF8+3Cgsv/MENb+QwF8+3Cgsv/MENT+PwF++dHhzvwAAAAB4N56+3Cgsv/MENb+PwF++DM3UvvMENT+dchK/G3kWvwAAAAC+G0+/DM3UvvMENb+dchK/AAAAM/MENT/yBDW/AADAswAAAAABAIC/AAAAAP7SK7/8xD2/iBTfPh7UKz9Bhhm/QnoWPwAAAADlGk+/iBTfPh7UK79Bhhm/ZHo0P0zTKz+OmGq+CnlzPwAAAADJM56+ZHo0P0zTK7+OmGq+ZHo0P0zTKz+OmGo+CnlzPwAAAADJM54+ZHo0P0zTK7+OmGo+iBTfPh7UKz9Bhhk/QnoWPwAAAADlGk8/iBTfPh7UK79Bhhk/AAAAAP7SKz/8xD0/AAAAAAAAAAAAAIA/AAAAAP7SK7/8xD0/AAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAiBTfvh7UKz9Bhhk/QnoWvwAAAADlGk8/iBTfvh7UK79Bhhk/ZHo0v0zTKz+OmGo+ZHo0v0zTKz+OmGo+CnlzvwAAAADJM54+CnlzvwAAAADJM54+ZHo0v0zTK7+OmGo+ZHo0v0zTK7+OmGo+ZHo0v0zTKz+OmGq+CnlzvwAAAADJM56+ZHo0v0zTK7+OmGq+iBTfvh7UKz9Bhhm/QnoWvwAAAADlGk+/iBTfvh7UK79Bhhm/AAAAAP7SKz/8xD2/AAAAAAAAAAAAAIC/MzMzPwAAQD+ZmRk/AACAPpmZGT8AAAA/mZkZPwAAQD8AAAA/AACAPgAAAD8AAAA/AAAAPwAAQD/NzMw+AACAPs3MzD4AAAA/zczMPgAAQD+amZk+AACAPpqZmT4AAAA/mpmZPgAAQD/MzEw+AACAPszMTD4AAAA/zMxMPgAAQD/IzEw9AACAP5qZGT4AAIA/AACAPgAAgD8zM7M+AACAP2Zm5j4AAIA/zcwMPwAAgD9mZiY/AACAP///Pz8AAIA/mZlZPwAAgD8zM3M/AACAP8jMTD0AAAAAmpkZPgAAAAAAAIA+AAAAADMzsz4AAAAAZmbmPgAAAADNzAw/AAAAAGZmJj8AAAAA//8/PwAAAACZmVk/AAAAADMzcz8AAAAAzMzMPQAAgD7MzMw9AAAAP8zMzD0AAEA/AAAAAAAAgD7//38/AACAPgAAAAAAAAA///9/PwAAAD8AAAAAAABAP///fz8AAEA/ZmZmPwAAgD5nZmY/AAAAP2ZmZj8AAEA/zcxMPwAAgD7NzEw/AAAAP83MTD8AAEA/MzMzPwAAgD4zMzM/AAAAPwAAAADzBDW/8wQ1vw3N1D7zBDU/nnISvxh5Fj8AAAAAvRtPvw3N1D7zBDW/nnISv9woLD/zBDU/k8BfvnF4cz8AAAAAezeevtwoLD/zBDW/k8BfvtwoLD/zBDU/jcBfPnJ4cz8AAAAAeTeePtwoLD/zBDW/jcBfPg3N1D7zBDU/nXISPxp5Fj8AAAAAvhtPPw3N1D7zBDW/nXISPwAAAADzBDU/8gQ1PwAAgDMAAAAAAQCAPwAAAADzBDW/8gQ1PwAAAAAAAIC/AAAAgAAAAAAAAIC/AAAAgAAAAAAAAIC/AAAAgAAAAAAAAIC/AAAAgAAAAAAAAIC/AAAAgAAAAAAAAIC/AAAAgAAAAAAAAIC/AAAAgAAAAAAAAIC/AAAAgAAAAAAAAIC/AAAAgAAAAAAAAIC/AAAAgAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAzN1L7zBDU/nXISPxh5Fr8AAAAAwBtPPwzN1L7zBDW/nXISP9woLL/zBDU/kMBfPtwoLL/zBDU/kMBfPnJ4c78AAAAAfzeePnJ4c78AAAAAfzeePtwoLL/zBDW/kMBfPtwoLL/zBDW/kMBfPtwoLL/zBDU/j8BfvnR4c78AAAAAeDeevtwoLL/zBDW/j8BfvgzN1L7zBDU/nXISvxt5Fr8AAAAAvhtPvwzN1L7zBDW/nXISvwAAADPzBDU/8gQ1vwAAwLMAAAAAAQCAvwAAAAD+0iu//MQ9v4gU3z4e1Cs/QYYZv0J6Fj8AAAAA5RpPv4gU3z4e1Cu/QYYZv2R6ND9M0ys/jphqvgp5cz8AAAAAyTOevmR6ND9M0yu/jphqvmR6ND9M0ys/jphqPgp5cz8AAAAAyTOePmR6ND9M0yu/jphqPogU3z4e1Cs/QYYZP0J6Fj8AAAAA5RpPP4gU3z4e1Cu/QYYZPwAAAAD+0is//MQ9PwAAAAAAAAAAAACAPwAAAAD+0iu//MQ9PwAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAIgU374e1Cs/QYYZP0J6Fr8AAAAA5RpPP4gU374e1Cu/QYYZP2R6NL9M0ys/jphqPmR6NL9M0ys/jphqPgp5c78AAAAAyTOePgp5c78AAAAAyTOePmR6NL9M0yu/jphqPmR6NL9M0yu/jphqPmR6NL9M0ys/jphqvgp5c78AAAAAyTOevmR6NL9M0yu/jphqvogU374e1Cs/QYYZv0J6Fr8AAAAA5RpPv4gU374e1Cu/QYYZvwAAAAD+0is//MQ9vwAAAAAAAAAAAACAvzMzMz8AAEA/mZkZPwAAgD6ZmRk/AAAAP5mZGT8AAEA/AAAAPwAAgD4AAAA/AAAAPwAAAD8AAEA/zczMPgAAgD7NzMw+AAAAP83MzD4AAEA/mpmZPgAAgD6amZk+AAAAP5qZmT4AAEA/zMxMPgAAgD7MzEw+AAAAP8zMTD4AAEA/yMxMPQAAgD+amRk+AACAPwAAgD4AAIA/MzOzPgAAgD9mZuY+AACAP83MDD8AAIA/ZmYmPwAAgD///z8/AACAP5mZWT8AAIA/MzNzPwAAgD/IzEw9AAAAAJqZGT4AAAAAAACAPgAAAAAzM7M+AAAAAGZm5j4AAAAAzcwMPwAAAABmZiY/AAAAAP//Pz8AAAAAmZlZPwAAAAAzM3M/AAAAAMzMzD0AAIA+zMzMPQAAAD/MzMw9AABAPwAAAAAAAIA+//9/PwAAgD4AAAAAAAAAP///fz8AAAA/AAAAAAAAQD///38/AABAP2ZmZj8AAIA+Z2ZmPwAAAD9mZmY/AABAP83MTD8AAIA+zcxMPwAAAD/NzEw/AABAPzMzMz8AAIA+MzMzPwAAAD86AoW/ULTVPAAAAAC7pHK/x1U7PgAAAAB4jkC/dklFPgAAAACA+hW/MDiGPgAAAAAQzda+18qwPgAAAAAhpYG+EyLSPgAAAAA4gNK8nOroPgAAAABwUjU+6DzuPgAAAAB0esI+CYPhPgAAAADYJRU/68u5PgAAAABRtFU/aGxMPgAAAAB3UmI/qDsiPgAAAAB7FG4/96bVPQAAAAA9LXg/unBWPQAAAACZ7H8/6YPnuwAAAACyZYI/CBN1vQAAAABSOoM/05vevQAAAAA6AoW/CCTHPDc+3Tt4a3K/nPozPleOpzw1VUC/fXo9Prrl0DxaQxa/mM+APgslGz3+Yti+Bp6pPhgwVz1IP4S+5AjKPjCYgz1AdNi8RuHgPmzumD2kazQ+1zHmPtbQoT3o8sE+YvTZPqEOmj3/1xQ/5XOzPmg7gj13ZlU/gH1EPmFVGz3DGGI/3zobPs/IBD2P7W0/t5fKPc1o0TxxFng/T+FFPeaTnjwr4n8/qaMhvKUjUzxeZII/B3N7vW0q4DtSOoM/qsLevRj+6zk6AoW/RHGcPFC0VTwHz3G/dFwePo+OIj3EuD+/0XAmPjvaSj0mhxe/9FxhPsUVlD0Oq96+oCaUPmfUyz3SR46+VtqxPvPI+T14gua8ulrJPqOaEz6ELiw+PLzOPrc+HD6qlro+w8jEPkrMFT4Kiw8/VcekPrchAT6DGVA/dbM5PvZGnz0DK14/wl8QPhsDhz0TR2s/XqK9PcobVz3/iHY/HtsyPeaqIj1fLH8/qEdtvM1U1DxATYI/t7aDva8uYTxSOoM/hjTfvYnzYzo6AoW/2gkxPJ4clzxS+XC/9r/3Pa04Zz0Q4z6/5WEBPvd+kD0EGhq/YS8uPp1lzD3uoeq+cvNkPh66Cj7WD6G+vmmLPo98Kj4Yz+a8kRykPnm9UD76gho+iVepPi+iXD7s76g+GwmjPhDfVj4tTwI/jqeNPqehPz6l3UI/6d4sPs7KAD7/W1Q/aEsDPty71j0lqWQ/SbaxPVKsrj23qHI/wJYMPap2fj19Zn0/nIqgvMSiJT2IE4I/k0SLvQuXrjxSOoM/p+nfvZgvoTo6AoW/AAAAAMoSuTyeI3C/Bb2dPZthjj1bDT6/k+KgPXxLsj1E/Ru/hnLePWvo9T1Z2vO+lbEVPhLgJD4quq++TX45PijLST6YHIO87FdoPq6HgD4oiw0+I45wPr/ghj7yvJU+0tJpPuk5hT5QtOQ+rs1VPk5Ydz6g6DI/I3EJPgaeNT5BiEg/oqLGPbVoFT6jrlw/F8lvPaJA7j09/G0/BNZvPGfvrj0zQ3s/iXIBvcEhYz3wzYE/umeZvStk7TxSOoM/tNXgvWBpxTo6AoW/aipOvCxszjwth2+/eOPTPB9unz3qcD2/cSa2PIf2xz0QjRq/AMYnPZMDCz5vUu++gJ+EPbOjOj68iqm+ASGxPdJ7ZD6Q7/s8ttb0PYsQkj7MlBw+is/7PcC6lj7S1Yw+Mi71PS5IlT4+Ycs+E+XnPTZwjj4XPyY/ZRiJPRPwXD6xJT8/qZMhPfUwNj7fWVY/NZYfPGpYDz7RRmo/wVOtvOd61D3pkHk/ZgRhvRjliT22loE/J62xvVCODz1SOoM/mOjhvR4v3Do6AoW/ULTVvFC01TzqTW+/CRTtvHZJpT2nNz2/rUwevTZwzz2fOhm/yfsGvSC6ET4te+q+CIfJvCdJRD4dgaK+NXiOvNpqcD6w5NQ9G2M1O+Gbmj7ql0Y+T8soO65PnD6+XpE+2CYJOx0zmj6Icb8+3EebOqImlT48RyA/BFa1vPvRbD5FuTo/frAWvVVcRD7xXVM/c61cvZCPGT5Rh2g/L6qOvVF35D03xHg/kOGyvRxdlD2ufIE//tHSvUtmGj1SOoM/lQ/jvYnz4zo6AoW/tikivSxszjwth2+/wkurvR9unz3qcD2/UevLvYf2xz2NRxy/S0XbvRDDCD5gPPa+39XpvT92Nj6n6bO+0Wz5vU60Xj6YsfU9iLXvvcHslT5mG1Q+JkHvvSnklj4Cr5Y+o3PrveODlD5OUMM+iNXmveONjz6gNiI/Evjtvd1AYj5yKDw/GU/zvaE/Oz6jVVQ/DK74vRy1Ej5rGGk/+Gv5vXEG2j2XBnk/tln6vauLjT0ehYE/2fT2vZBNEz1SOoM/kzbkvR4v3Do6AoW/ULRVvcoSuTyeI3C/Ib0Jvpthjj1bDT6/870fvnxLsj0VVB+/jtQxvgBL7j3PmgC/KLFFvqUPHT4Sw8O+6dxZvpZTPz6gvmE9ilhrvhMFhD6MtDM+Dfppvr5bhz64fJc+LFRlvgEYhT4qH9U+5fNdvgakfD4NHis/R5dMvpUeQD7pwUI//L5EvmTmHT5ZyVg/gGY5vhfM+T0LtGs/OaErvpt/uD35N3o/vO0bvv9wbz30q4E/gH4LvkOJ+TxSOoM/dknlvWBpxTo6AoW/Y/uAvZ4clzxS+XC/olk2vq04Zz0Q4z6/UNJQvvd+kD3o0h6/jHdtvkt9wz2Chf2+dgeHvuIcAj40Zb2+/jSXvgv/Hj5gr1u8ZDanvsMgUj6Y5hU+70SmvheDXD4SxJw+BCWivienWD7YlO4+wySavsXrRj7l2Dc/SEGGvq9gDj5NMUw/LfF7vsEa6z3FJl8/JDpmvm6NvD2Jbm8/rGtNvuDuiT2T7Hs/tQYxvpYzMz1644E/t14Xvs6+uzxSOoM/gzXmvZgvoTo6AoW/efaRvVC0VTwHz3G/wnJYvo+OIj3EuD+/VQJ2vjvaSj28Tx2/RWyOvtY2jD1ozfW+9MWkvugqvT1X+7C+yXq6vglI6D0QVku9j3LMvqwZEj4aggs+rgzMvrOxGz7c7KQ+eenFvm1fGD5WDAI/Fs64vi2hBz7PmkI/I4mavnuXtj1zKlQ/equOvsUsmD25h2Q/umOBvmCkdz0jlXI/NX9ivudIND2HXX0/LJE9vpKw6jxkEoI/AR4fvlRXdzxSOoM/pOrmvYnzYzo6AoW/KqOcvTc+3Tt4a3K/VcltvleOpzw1VUC/P5GGvrrl0Dy8thy/N0advjL7ET2EMPK+9YG3vqMsRj2Q86q+IbPQvqMQdD3oCoO9aJbjvt0rlj1mtQY+I8vjvrQOoT0geKc+I4jcvtR2nT3HygU/PBjMvo2Kij0/WUY/BkenvllkNj3V8FY/UWGZvkeWGD3zZmY/ggCKvgAm9zzbrXM/uCRwvqB1tTzv3X0/o/VFvtpnbDy4IoI/xwUkvs+n+TtSOoM/gVznvRj+6zk6AoW/PEegvcK6ayK7pHK/jwp1vkQ8MiN4jkC/qXyKvr8lXiMiqBy/aEGivp2fmyOag/G+vMS9vhKe0yPwtqm+8RrYvmpoAiRAmIq9A3XrvsOzHySC4wM+tuXrvkCEKySSiaY+BHnkvuXiJySykAU/vy7Tvtu7EyQrH0Y/SoisvhDCwiPHxVY/9O+dvqDloiPpSWY/6M6NvjL3gyPZnHM/bNx1vlesQSMn1n0/S61JvjtO/CK8IYI/a/glvhk1hSJSOoM/V4PnveBxeyA6AoW/KqOcvTc+3bt4a3K/VcltvleOp7w1VUC/P5GGvrrl0Ly8thy/N0advjL7Eb2EMPK+9YG3vqMsRr2Q86q+IbPQvqMQdL3oCoO9aJbjvt0rlr1mtQY+I8vjvrQOob0geKc+I4jcvtR2nb3HygU/PBjMvo2Kir0/WUY/BkenvllkNr3V8FY/UWGZvkeWGL3zZmY/ggCKvgAm97zbrXM/uCRwvqB1tbzv3X0/o/VFvtpnbLy4IoI/xwUkvs+n+btSOoM/gVznvRj+67k6AoW/efaRvVC0VbwHz3G/wnJYvo+OIr3EuD+/VQJ2vjvaSr28Tx2/RWyOvtY2jL1ozfW+9MWkvugqvb1X+7C+yXq6vglI6L0QVku9j3LMvqwZEr4aggs+rgzMvrOxG77c7KQ+eenFvm1fGL5WDAI/Fs64vi2hB77PmkI/I4mavnuXtr1zKlQ/equOvsUsmL25h2Q/umOBvmCkd70jlXI/NX9ivudINL2HXX0/LJE9vpKw6rxkEoI/AR4fvlRXd7xSOoM/pOrmvYnzY7o6AoW/Y/uAvZ4cl7xS+XC/olk2vq04Z70Q4z6/UNJQvvd+kL3o0h6/jHdtvkt9w72Chf2+dgeHvuIcAr40Zb2+/jSXvgv/Hr5gr1u8ZDanvsMgUr6Y5hU+70SmvheDXL4SxJw+BCWivienWL7YlO4+wySavsXrRr7l2Dc/SEGGvq9gDr5NMUw/LfF7vsEa673FJl8/JDpmvm6NvL2Jbm8/rGtNvuDuib2T7Hs/tQYxvpYzM71644E/t14Xvs6+u7xSOoM/gzXmvZgvobo6AoW/ULRVvcoSubyeI3C/Ib0Jvpthjr1bDT6/870fvnxLsr0VVB+/jtQxvgBL7r3PmgC/KLFFvqUPHb4Sw8O+6dxZvpZTP76gvmE9ilhrvhMFhL6MtDM+Dfppvr5bh764fJc+LFRlvgEYhb4qH9U+5fNdvgakfL4NHis/R5dMvpUeQL7pwUI//L5EvmTmHb5ZyVg/gGY5vhfM+b0LtGs/OaErvpt/uL35N3o/vO0bvv9wb730q4E/gH4LvkOJ+bxSOoM/dknlvWBpxbo6AoW/tikivSxszrwth2+/wkurvR9un73qcD2/UevLvYf2x72NRxy/S0XbvRDDCL5gPPa+39XpvT92Nr6n6bO+0Wz5vU60Xr6YsfU9iLXvvcHslb5mG1Q+JkHvvSnklr4Cr5Y+o3PrveODlL5OUMM+iNXmveONj76gNiI/Evjtvd1AYr5yKDw/GU/zvaE/O76jVVQ/DK74vRy1Er5rGGk/+Gv5vXEG2r2XBnk/tln6vauLjb0ehYE/2fT2vZBNE71SOoM/kzbkvR4v3Lo6AoW/ULTVvFC01bzqTW+/CRTtvHZJpb2nNz2/rUwevTZwz72fOhm/yfsGvSC6Eb4te+q+CIfJvCdJRL4dgaK+NXiOvNpqcL6w5NQ9G2M1O+Gbmr7ql0Y+T8soO65PnL6+XpE+2CYJOx0zmr6Icb8+3EebOqImlb48RyA/BFa1vPvRbL5FuTo/frAWvVVcRL7xXVM/c61cvZCPGb5Rh2g/L6qOvVF35L03xHg/kOGyvRxdlL2ufIE//tHSvUtmGr1SOoM/lQ/jvYnz47o6AoW/aipOvCxszrwth2+/eOPTPB9un73qcD2/cSa2PIf2x70QjRq/AMYnPZMDC75vUu++gJ+EPbOjOr68iqm+ASGxPdJ7ZL6Q7/s8ttb0PYsQkr7MlBw+is/7PcC6lr7S1Yw+Mi71PS5Ilb4+Ycs+E+XnPTZwjr4XPyY/ZRiJPRPwXL6xJT8/qZMhPfUwNr7fWVY/NZYfPGpYD77RRmo/wVOtvOd61L3pkHk/ZgRhvRjlib22loE/J62xvVCOD71SOoM/mOjhvR4v3Lo6AoW/AAAAAMoSubyeI3C/Bb2dPZthjr1bDT6/k+KgPXxLsr1E/Ru/hnLePWvo9b1Z2vO+lbEVPhLgJL4quq++TX45PijLSb6YHIO87FdoPq6HgL4oiw0+I45wPr/ghr7yvJU+0tJpPuk5hb5QtOQ+rs1VPk5Yd76g6DI/I3EJPgaeNb5BiEg/oqLGPbVoFb6jrlw/F8lvPaJA7r09/G0/BNZvPGfvrr0zQ3s/iXIBvcEhY73wzYE/umeZvStk7bxSOoM/tNXgvWBpxbo6AoW/2gkxPJ4cl7xS+XC/9r/3Pa04Z70Q4z6/5WEBPvd+kL0EGhq/YS8uPp1lzL3uoeq+cvNkPh66Cr7WD6G+vmmLPo98Kr4Yz+a8kRykPnm9UL76gho+iVepPi+iXL7s76g+GwmjPhDfVr4tTwI/jqeNPqehP76l3UI/6d4sPs7KAL7/W1Q/aEsDPty71r0lqWQ/SbaxPVKsrr23qHI/wJYMPap2fr19Zn0/nIqgvMSiJb2IE4I/k0SLvQuXrrxSOoM/p+nfvZgvobo6AoW/RHGcPFC0VbwHz3G/dFwePo+OIr3EuD+/0XAmPjvaSr0mhxe/9FxhPsUVlL0Oq96+oCaUPmfUy73SR46+VtqxPvPI+b14gua8ulrJPqOaE76ELiw+PLzOPrc+HL6qlro+w8jEPkrMFb4Kiw8/VcekPrchAb6DGVA/dbM5PvZGn70DK14/wl8QPhsDh70TR2s/XqK9PcobV73/iHY/HtsyPeaqIr1fLH8/qEdtvM1U1LxATYI/t7aDva8uYbxSOoM/hjTfvYnzY7o6AoW/CCTHPDc+3bt4a3K/nPozPleOp7w1VUC/fXo9Prrl0LxaQxa/mM+APgslG73+Yti+Bp6pPhgwV71IP4S+5AjKPjCYg71AdNi8RuHgPmzumL2kazQ+1zHmPtbQob3o8sE+YvTZPqEOmr3/1xQ/5XOzPmg7gr13ZlU/gH1EPmFVG73DGGI/3zobPs/IBL2P7W0/t5fKPc1o0bxxFng/T+FFPeaTnrwr4n8/qaMhvKUjU7xeZII/B3N7vW0q4LtSOoM/qsLevRj+67mNQXS//kuZPgAAAABLUuW+4+JkPwAAAABjl6q+V19xPwAAAACFOti+2gxoPwAAAACBks++nQRqPwAAAADHhZy+fL5zPwAAAAAmp8a9+Mp+PwAAAABP5ww9N9l/PwAAAABfbXQ+mZl4PwAAAACHzcw+lKBqPwAAAABtySI/kZNFPwAAAAB4HTM/W+c2PwAAAAB9GEc/2uwgPwAAAADCh1c/3iMKPwAAAABBImo/qAzPPgAAAAB3zHc/8o6APgAAAAAXUn8/8RmVPQAAAADgrG+/aySKPpuCZj4PqN2+a8ZCP4uD9z5rO5++T0dSP5HJ9D4JXs2+oAdQP1t62D7SAMm+2X5VP7OLxj6dwZm+vChfP/g/xj6Ykcu97MVrPznewD7NlvY8uMFtPwwxvT7BpWw+6LRnP9C7tj6uRMc+QqxaPyWJsD4VrBw/5Qk4P2TBqD5CqS0/KsUpP9/voT4wakA/L20YPz1PkT5X31M/9mIBP2n3eT4W12Y/niDDPr8AUT53bHY/3g1tPpctED49DH8/UHeLPbtDWD2GRGe/KtVWPlp8vz6NeMe+x6YHPzTXQD+dUI2+qpQXP1PSQT8uTLm+BV4dP9BoMz/EFb2+xGYnPzQKKT/AVJa+dg8wP6D3KT+nTNm96sY+P6mHKD+IvGM8PGFCP4KNJj/UbEk+5vo+P+XeIj/nq68+GsQ0P/6RHj8odg0/oMAXP3H8FT/79Rg/bIkRP9HEED8+ii0/80wDP1bVBj+b6UI/WRLfPsXN9T7Bllk/kuypPux/0T79BHA/HKtLPuMRkj7b5X0/medZPf4t7j2IYWC/f80ZPoYv6j4r36++ELCyPsI0Xz8N0oK+Q8nJPi4BYj9aIaq+aEnXPqkhWD9qT7O+z5vqPrEiUT9ueJi+c7n4PlxgUj+SEOm9o+EKPykSVT8pTy+8Y/MOPz1aVD+IJRM+q6oOP4taUT9sHIs+goYIPyEVTT8oifk+xCjlPlTwPz9axQE/xeffPtQpPj9PvBI/tlTOPsmmNj+Zkyo//eesPkoxKj9Rs0Q//TKPPitfEz//lGU/FDUvPqnl0D6AnXw/dYwXPWmVIT6M11u/JwjGPRfQAD/9Vp++uCRbPtcJbT9x2X2+lLR3PkUncD/n1qG+S8+EPsWeaT9J0au+JEyRPq3zZT+xcpe+OZKaPqcCaD+FP+i9SEGzPqoIbj+wpOi8Mtm5Pr5tbj9Nd8c9LFu8Pue8bD/GZlE++5G4PnP6aD9C9tk+yEqbPlk+Wj9VnuU+U1GUPvt1WD/+n/o+E4aJPuBgVD/wSxQ/u85zPm6SRz8YGTI/cm9fPow0Lz+k5ls/4UoIPhgh/T4O7Xs/eW/OPHgeND5kXlm/KI9CPVmuBj8rlpa+mCLSPV9Dcz8Dz3u+G5PtPQ5bdj/y7Z6+WMf+PfFCcT9NS6S+yyEKPoP9bz8xLo6+bf0UPiAYcz+rLsO9BlcwPhn+ej92xbq8woQ4Pu+9ez8Cmpk9SJk7Pg7vej+WXRw+lIY4PqXBeD8nU7w+sdwbPsDXaj9SINA+R24SPjADZz9rvuE+7BsNPqgMYz+BrwM/78EGPtvuWD/wfCI/fID7PedOQz/BR1Q/XUeUPezgDT+Tf3s/v4ZJPDHGPj5Pp1i/R7fROSZfCD9rMpW+QIA3Os3jdD+/cHm+oRGDuthJeD8l/Jy+y0qdOXGrcz8Z4Z6+44G3OsFccz8/eIe+TX43Olvgdj/UuoW970cdOh90fz9juxY7GUkdO6T/fz/hEp09IZlEO6w+fz/HMwQ+LqEJO2TbfT/g2ao+AAAAAJdTcT/ABsE+v7fRuS8cbT8yxdE+FrhROQyHaT8hSvI+ky8QO1OFYT/3hhc/dIA3O0xWTj94fU8/d9eju9PwFT9APHs/pgh5uwmbRD6sllm/x64/vXxXBj+FCJu+jqTOvViccj/Rh3S+9UDxvfvBdj8dI5m+xxkAvjoscj9W4J6+0rQIvorzcD+MY46+9loTvkIgcz/riVK9yBMyvm/Bez+W1F48T0c2vjDjez+gyak9ui02vjoFez/QhgU+Y0wzvibTeT/LmaQ+cBEhvtMKbz+k77g+GjEZvuOfaz+LQ8k+rj8Tvs5+aD8P5+o+6igLvmvKYD+9oRM/4bwBvuOcTj8aeE4/55CxvWi2FT8nNHs/pkqmvPowRD7wSly/TGjEvV0UAD86Zai+7g9YvmSlaz/HTm++2dp5vjTycD8SWJW+zV6FvsOcaz/Ib5++coOPvqFyaD/OEJS+WCmYvtjzaD8s5HK9tIe0vrETbz/zQ1g7Zdq5vn6Jbj9pVLA9Fi+7vrVBbT8Q0BU+ema3vl8PbD/em6Y+oaOjvujRYz9g+LU+xO6cvgQOYj/yoMk+k4iUvmFJXz8/2/E+1MSLvuqKVj9/kxc/VL2BvpDWQz9TQlE/EjknvuVqDT/8bns/T5UQvSIgPT4ACWG/9mAYvnTl5z4l2b2+Q5CvvrbzXD/3Gm++oJ/LvmsmYz9wApa+2HbYvj2JWz9pQKC+xtPnvoK6VT9JWpW+nfLyvnucVD9IkW29Fg8Lv9hsVj8Q7Ws6d1UOv7PIVD+LjcI9CXUPvw2hUj9MkSk+IrEMv0ShUT8PUqs+svz8vrprTT+9/Lg++rz0vpj0TD/pmdU+OprkvgmlSj/13gM/nWrRvrXTQD8GvyI/Vje+vo83LT8Yu1c/BkFxvtrb9z6vDHw/G6lPvbiDKz7NBWi/VRRUvt6TvD6Z8tq+G1YEv5nWPT9Rknq+/ikZv7hTQz/mWpy+lM8fvwEUOD+UlKW+GYAnv0wALz8H/pS+7MUtv3WYLD+yRz+9TZ0+v7R3Kj/5TGo8j3dBvyicJz8DReE9CJRBv1EjJT8NZzc+NJ8+v5mcJD+f3LE+tU0uv/MPJT8tGcY+K0wpv5yCJD+tee0+oAgfvzqyIT9PChU/uokOv1CtFz/1yTI/vXH5vjw4Bj/7GWE/RCievr+ZuT6IWH0/OjWRvbPN/z3pT3C/y66HvrqxYT7yBve+wIg8vxvH8j4MJIq+GC1Vv8iO9z5ooqe+CBNWv4A84T7BUK++3fdYv7Wfzz6IK5a+C79ev8bNyj4EKwe92VZsv3oLxD5LkeQ82F9tv5cwvz6WHvQ9GDxsv12Yuz5uvj0+5IRpv/ohuz6UB7s+RAFavwWCwD7weNY+svZTv6Tevj4YOgE/tpJIv82LuT4JDSM/rN8xv0IDqz4bQUA/UXkXv94Qlj7idmc/AVHCvrnRSD6GjH4/aeS2vcRYbD2lvXS/LCyWvgAAAACA3QC/YjNdvwAAAAAj45K+Hj11vwAAAADMpa6+Z6VwvwAAAACl77S+WHtvvwAAAACk95e+snZ0vwAAAACLX9y8Seh/vwAAAAC7wAY9h9x/vwAAAADgMPc94SB+vwAAAADNFT8+2IB7vwAAAAAScr0+vtRtvwAAAADL09w+CfdmvwAAAAAxZgQ/kBpbvwAAAAAR3CY/KSZCvwAAAAAjAkU/U3kjvwAAAAClsWg/jnHVvgAAAABg1n4/JPbCvQAAAADpT3C/y66HvrqxYb7yBve+wIg8vxvH8r4MJIq+GC1Vv8iO975ooqe+CBNWv4A84b7BUK++3fdYv7Wfz76IK5a+C79ev8bNyr4EKwe92VZsv3oLxL5LkeQ82F9tv5cwv76WHvQ9GDxsv12Yu75uvj0+5IRpv/ohu76UB7s+RAFavwWCwL7weNY+svZTv6Tevr4YOgE/tpJIv82Lub4JDSM/rN8xv0IDq74bQUA/UXkXv94Qlr4WeGc/gkzCvhTNSL6GjH4/aeS2vcRYbL3NBWi/VRRUvt6TvL6Z8tq+G1YEv5nWPb9Rknq+/ikZv7hTQ7/mWpy+lM8fvwEUOL+UlKW+GYAnv0wAL78H/pS+7MUtv3WYLL+yRz+9TZ0+v7R3Kr/5TGo8j3dBvyicJ78DReE9CJRBv1EjJb8NZzc+NJ8+v5mcJL+f3LE+tU0uv/MPJb8tGcY+K0wpv5yCJL+tee0+oAgfvzqyIb9PChU/uokOv1CtF7/1yTI/vXH5vjw4Br/7GWE/RCievr+Zub6IWH0/OjWRvbPN/70ACWG/9mAYvnTl574l2b2+Q5CvvrbzXL/3Gm++oJ/LvmsmY79wApa+2HbYvj2JW79pQKC+xtPnvoK6Vb9JWpW+nfLyvnucVL9IkW29Fg8Lv9hsVr8Q7Ws6d1UOv7PIVL+LjcI9CXUPvw2hUr9MkSk+IrEMv0ShUb8PUqs+svz8vrprTb+9/Lg++rz0vpj0TL/pmdU+OprkvgmlSr/13gM/nWrRvrXTQL8GvyI/Vje+vo83Lb8Yu1c/BkFxvtrb976vDHw/G6lPvbiDK77wSly/TGjEvV0UAL86Zai+7g9YvmSla7/HTm++2dp5vjTycL8SWJW+zV6FvsOca7/Ib5++coOPvqFyaL/OEJS+WCmYvtjzaL8s5HK9tIe0vrETb7/zQ1g7Zdq5vn6Jbr9pVLA9Fi+7vrVBbb8Q0BU+ema3vl8PbL/em6Y+oaOjvujRY79g+LU+xO6cvgQOYr/yoMk+k4iUvmFJX78/2/E+1MSLvuqKVr9/kxc/VL2BvpDWQ79TQlE/EjknvuVqDb/8bns/T5UQvSIgPb6sllm/x64/vXxXBr+FCJu+jqTOvViccr/Rh3S+9UDxvfvBdr8dI5m+xxkAvjoscr9W4J6+0rQIvorzcL+MY46+9loTvkIgc7/riVK9yBMyvm/Be7+W1F48T0c2vjDje7+gyak9ui02vjoFe7/QhgU+Y0wzvibTeb/LmaQ+cBEhvtMKb7+k77g+GjEZvuOfa7+LQ8k+rj8Tvs5+aL8P5+o+6igLvmvKYL+9oRM/4bwBvuOcTr8aeE4/55CxvWi2Fb8nNHs/pkqmvPowRL5Pp1i/R7fROSZfCL9rMpW+QIA3Os3jdL+/cHm+oRGDuthJeL8l/Jy+y0qdOXGrc78Z4Z6+44G3OsFcc78/eIe+TX43Olvgdr/UuoW970cdOh90f79juxY7GUkdO6T/f7/hEp09IZlEO6w+f7/HMwQ+LqEJO2Tbfb/g2ao+AAAAAJdTcb/ABsE+v7fRuS8cbb8yxdE+FrhROQyHab8hSvI+ky8QO1OFYb/3hhc/dIA3O0xWTr94fU8/d9eju9PwFb9APHs/pgh5uwmbRL5kXlm/KI9CPVmuBr8rlpa+mCLSPV9Dc78Dz3u+G5PtPQ5bdr/y7Z6+WMf+PfFCcb9NS6S+yyEKPoP9b78xLo6+bf0UPiAYc7+rLsO9BlcwPhn+er92xbq8woQ4Pu+9e78Cmpk9SJk7Pg7ver+WXRw+lIY4PqXBeL8nU7w+sdwbPsDXar9SINA+R24SPjADZ79rvuE+7BsNPqgMY7+BrwM/78EGPtvuWL/wfCI/fID7PedOQ7/BR1Q/XUeUPezgDb+Tf3s/v4ZJPDHGPr6M11u/JwjGPRfQAL/9Vp++uCRbPtcJbb9x2X2+lLR3PkUncL/n1qG+S8+EPsWeab9J0au+JEyRPq3zZb+xcpe+OZKaPqcCaL+FP+i9SEGzPqoIbr+wpOi8Mtm5Pr5tbr9Nd8c9LFu8Pue8bL/GZlE++5G4PnP6aL9C9tk+yEqbPlk+Wr9VnuU+U1GUPvt1WL/+n/o+E4aJPuBgVL/wSxQ/u85zPm6SR78YGTI/cm9fPow0L7+k5ls/4UoIPhgh/b4O7Xs/eW/OPHgeNL6IYWC/f80ZPoYv6r4r36++ELCyPsI0X78N0oK+Q8nJPi4BYr9aIaq+aEnXPqkhWL9qT7O+z5vqPrEiUb9ueJi+c7n4PlxgUr+SEOm9o+EKPykSVb8pTy+8Y/MOPz1aVL+IJRM+q6oOP4taUb9sHIs+goYIPyEVTb8oifk+xCjlPlTwP79axQE/xeffPtQpPr9PvBI/tlTOPsmmNr+Zkyo//eesPkoxKr9Rs0Q//TKPPitfE7//lGU/FDUvPqnl0L6AnXw/dYwXPWmVIb6GRGe/KtVWPlp8v76NeMe+x6YHPzTXQL+dUI2+qpQXP1PSQb8uTLm+BV4dP9BoM7/EFb2+xGYnPzQKKb/AVJa+dg8wP6D3Kb+nTNm96sY+P6mHKL+IvGM8PGFCP4KNJr/UbEk+5vo+P+XeIr/nq68+GsQ0P/6RHr8odg0/oMAXP3H8Fb/79Rg/bIkRP9HEEL8+ii0/80wDP1bVBr+b6UI/WRLfPsXN9b7Bllk/kuypPux/0b79BHA/HKtLPuMRkr7b5X0/medZPf4t7r3grG+/aySKPpuCZr4PqN2+a8ZCP4uD975rO5++T0dSP5HJ9L4JXs2+oAdQP1t62L7SAMm+2X5VP7OLxr6dwZm+vChfP/g/xr6Ykcu97MVrPznewL7NlvY8uMFtPwwxvb7BpWw+6LRnP9C7tr6uRMc+QqxaPyWJsL4VrBw/5Qk4P2TBqL5CqS0/KsUpP9/vob4wakA/L20YPz1Pkb5X31M/9mIBP2n3eb4W12Y/niDDPr8AUb53bHY/3g1tPpctEL49DH8/UHeLPbtDWL0AABEAEgAAABIAAQACABMAFAACABQAAwADABQAFQADABUABAAEABUAFgAEABYABQAGABcAGAAGABgABwAHABgAGQAHABkACAAIABkAGgAIABoACQAKABsAHAAKABwACwALABwAHQALAB0ADAAMAB0AHgAMAB4ADQANAB4AHwANAB8ADgAOAB8AIAAOACAADwAPACAAIQAPACEAEAARACIAIwARACMAEgATACQAJQATACUAFAAUACUAJgAUACYAFQAVACYAJwAVACcAFgAXACgAKQAXACkAGAAYACkAKgAYACoAGQAZACoAKwAZACsAGgAbACwALQAbAC0AHAAcAC0ALgAcAC4AHQAdAC4ALwAdAC8AHgAeAC8AMAAeADAAHwAfADAAMQAfADEAIAAgADEAMgAgADIAIQAiADMANAAiADQAIwAkADUANgAkADYAJQAlADYANwAlADcAJgAmADcAOAAmADgAJwAoADkAOgAoADoAKQApADoAOwApADsAKgAqADsAPAAqADwAKwAsAD0APgAsAD4ALQAtAD4APwAtAD8ALgAuAD8AQAAuAEAALwAvAEAAQQAvAEEAMAAwAEEAQgAwAEIAMQAxAEIAQwAxAEMAMgAzAEQARQAzAEUANAA1AEYARwA1AEcANgA2AEcASAA2AEgANwA3AEgASQA3AEkAOAA5AEoASwA5AEsAOgA6AEsATAA6AEwAOwA7AEwATQA7AE0APAA9AE4ATwA9AE8APgA+AE8AUAA+AFAAPwA/AFAAUQA/AFEAQABAAFEAUgBAAFIAQQBBAFIAUwBBAFMAQgBCAFMAVABCAFQAQwBEAFUAVgBEAFYARQBGAFcAWABGAFgARwBHAFgAWQBHAFkASABIAFkAWgBIAFoASQBKAFsAXABKAFwASwBLAFwAXQBLAF0ATABMAF0AXgBMAF4ATQBOAF8AYABOAGAATwBPAGAAYQBPAGEAUABQAGEAYgBQAGIAUQBRAGIAYwBRAGMAUgBSAGMAZABSAGQAUwBTAGQAZQBTAGUAVABVAGYAZwBVAGcAVgBXAGgAaQBXAGkAWABYAGkAagBYAGoAWQBZAGoAawBZAGsAWgBbAGwAbQBbAG0AXABcAG0AbgBcAG4AXQBdAG4AbwBdAG8AXgBfAHAAcQBfAHEAYABgAHEAcgBgAHIAYQBhAHIAcwBhAHMAYgBiAHMAdABiAHQAYwBjAHQAdQBjAHUAZABkAHUAdgBkAHYAZQBmAHcAeABmAHgAZwBoAHkAegBoAHoAaQBpAHoAewBpAHsAagBqAHsAfABqAHwAawBsAH0AfgBsAH4AbQBtAH4AfwBtAH8AbgBuAH8AgABuAIAAbwBwAIEAggBwAIIAcQBxAIIAgwBxAIMAcgByAIMAhAByAIQAcwBzAIQAhQBzAIUAdAB0AIUAhgB0AIYAdQB1AIYAhwB1AIcAdgB3AIgAiQB3AIkAeAB5AIoAiwB5AIsAegB6AIsAjAB6AIwAewB7AIwAjQB7AI0AfAB9AI4AjwB9AI8AfgB+AI8AkAB+AJAAfwB/AJAAkQB/AJEAgACBAJIAkwCBAJMAggCCAJMAlACCAJQAgwCDAJQAlQCDAJUAhACEAJUAlgCEAJYAhQCFAJYAlwCFAJcAhgCGAJcAmACGAJgAhwCIAJkAmgCIAJoAiQCKAJsAnACKAJwAiwCLAJwAnQCLAJ0AjACMAJ0AngCMAJ4AjQCOAJ8AoACOAKAAjwCPAKAAoQCPAKEAkACQAKEAogCQAKIAkQCSAKMApACSAKQAkwCTAKQApQCTAKUAlACUAKUApgCUAKYAlQCVAKYApwCVAKcAlgCWAKcAqACWAKgAlwCXAKgAqQCXAKkAmACZAKoAqwCZAKsAmgCbAKwArQCbAK0AnACcAK0ArgCcAK4AnQCdAK4ArwCdAK8AngCfALAAsQCfALEAoACgALEAsgCgALIAoQChALIAswChALMAogCjALQAtQCjALUApACkALUAtgCkALYApQClALYAtwClALcApgCmALcAuACmALgApwCnALgAuQCnALkAqACoALkAugCoALoAqQCqALsAvACqALwAqwCsAL0AvgCsAL4ArQCtAL4AvwCtAL8ArgCuAL8AwACuAMAArwCwAMEAwgCwAMIAsQCxAMIAwwCxAMMAsgCyAMMAxACyAMQAswC0AMUAxgC0AMYAtQC1AMYAxwC1AMcAtgC2AMcAyAC2AMgAtwC3AMgAyQC3AMkAuAC4AMkAygC4AMoAuQC5AMoAywC5AMsAugC7AMwAzQC7AM0AvAC9AM4AzwC9AM8AvgC+AM8A0AC+ANAAvwC/ANAA0QC/ANEAwADBANIA0wDBANMAwgDCANMA1ADCANQAwwDDANQA1QDDANUAxADFANYA1wDFANcAxgDGANcA2ADGANgAxwDHANgA2QDHANkAyADIANkA2gDIANoAyQDJANoA2wDJANsAygDKANsA3ADKANwAywDMAN0A3gDMAN4AzQDOAN8A4ADOAOAAzwDPAOAA4QDPAOEA0ADQAOEA4gDQAOIA0QDSAOMA5ADSAOQA0wDTAOQA5QDTAOUA1ADUAOUA5gDUAOYA1QDWAOcA6ADWAOgA1wDXAOgA6QDXAOkA2ADYAOkA6gDYAOoA2QDZAOoA6wDZAOsA2gDaAOsA7ADaAOwA2wDbAOwA7QDbAO0A3ADdAO4A7wDdAO8A3gDfAPAA8QDfAPEA4ADgAPEA8gDgAPIA4QDhAPIA8wDhAPMA4gDjAPQA9QDjAPUA5ADkAPUA9gDkAPYA5QDlAPYA9wDlAPcA5gDnAPgA+QDnAPkA6ADoAPkA+gDoAPoA6QDpAPoA+wDpAPsA6gDqAPsA/ADqAPwA6wDrAPwA/QDrAP0A7ADsAP0A/gDsAP4A7QDuAP8AAAHuAAAB7wDwAAEBAgHwAAIB8QDxAAIBAwHxAAMB8gDyAAMBBAHyAAQB8wD0AAUBBgH0AAYB9QD1AAYBBwH1AAcB9gD2AAcBCAH2AAgB9wD4AAkBCgH4AAoB+QD5AAoBCwH5AAsB+gD6AAsBDAH6AAwB+wD7AAwBDQH7AA0B/AD8AA0BDgH8AA4B/QD9AA4BDwH9AA8B/gD/ABABEQH/ABEBAAEBARIBEwEBARMBAgECARMBFAECARQBAwEDARQBFQEDARUBBAEFARYBFwEFARcBBgEGARcBGAEGARgBBwEHARgBGQEHARkBCAEJARoBGwEJARsBCgEKARsBHAEKARwBCwELARwBHQELAR0BDAEMAR0BHgEMAR4BDQENAR4BHwENAR8BDgEOAR8BIAEOASABDwEQASEBIgEQASIBEQESASMBJAESASQBEwETASQBJQETASUBFAEUASUBJgEUASYBFQEWAScBKAEWASgBFwEXASgBKQEXASkBGAEYASkBKgEYASoBGQEaASsBLAEaASwBGwEbASwBLQEbAS0BHAEcAS0BLgEcAS4BHQEdAS4BLwEdAS8BHgEeAS8BMAEeATABHwEfATABMQEfATEBIAEhATIBMwEhATMBIgEjATQBNQEjATUBJAEkATUBNgEkATYBJQElATYBNwElATcBJgEnATgBOQEnATkBKAEoATkBOgEoAToBKQEpAToBOwEpATsBKgErATwBPQErAT0BLAEsAT0BPgEsAT4BLQEtAT4BPwEtAT8BLgEuAT8BQAEuAUABLwEvAUABQQEvAUEBMAEwAUEBQgEwAUIBMQEyAUMBRAEyAUQBMwE0AUUBRgE0AUYBNQE1AUYBRwE1AUcBNgE2AUcBSAE2AUgBNwE4AUkBSgE4AUoBOQE5AUoBSwE5AUsBOgE6AUsBTAE6AUwBOwE8AU0BTgE8AU4BPQE9AU4BTwE9AU8BPgE+AU8BUAE+AVABPwE/AVABUQE/AVEBQAFAAVEBUgFAAVIBQQFBAVIBUwFBAVMBQgFDAVQBVQFDAVUBRAFFAVYBVwFFAVcBRgFGAVcBWAFGAVgBRwFHAVgBWQFHAVkBSAFJAVoBWwFJAVsBSgFKAVsBXAFKAVwBSwFLAVwBXQFLAV0BTAFNAV4BXwFNAV8BTgFOAV8BYAFOAWABTwFPAWABYQFPAWEBUAFQAWEBYgFQAWIBUQFRAWIBYwFRAWMBUgFSAWMBZAFSAWQBUwFUAWUBZgFUAWYBVQFWAWcBaAFWAWgBVwFXAWgBaQFXAWkBWAFYAWkBagFYAWoBWQFaAWsBbAFaAWwBWwFbAWwBbQFbAW0BXAFcAW0BbgFcAW4BXQFeAW8BcAFeAXABXwFfAXABcQFfAXEBYAFgAXEBcgFgAXIBYQFhAXIBcwFhAXMBYgFiAXMBdAFiAXQBYwFjAXQBdQFjAXUBZAFlAXYBdwFlAXcBZgFnAXgBeQFnAXkBaAFoAXkBegFoAXoBaQFpAXoBewFpAXsBagFrAXwBfQFrAX0BbAFsAX0BfgFsAX4BbQFtAX4BfwFtAX8BbgFvAYABgQFvAYEBcAFwAYEBggFwAYIBcQFxAYIBgwFxAYMBcgFyAYMBhAFyAYQBcwFzAYQBhQFzAYUBdAF0AYUBhgF0AYYBdQF2AYcBiAF2AYgBdwF4AYkBigF4AYoBeQF5AYoBiwF5AYsBegF6AYsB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eQBsAHkAbQBuAHoAewBuAHsAbwBwAHwAfQBwAH0AcQByAH4AfwByAH8AcwB0AIAAgQB0AIEAdQB2AIIAgwB2AIMAdwB4AIQAhQB4AIUAeQB6AIYAhwB6AIcAewB8AIgAiQB8AIkAfQB+AIoAiwB+AIsAfwCAAIwAjQCAAI0AgQCCAI4AjwCCAI8AgwCEAJAAkQCEAJEAhQCGAJIAkwCGAJMAhwCIAJQAlQCIAJUAiQCKAJYAlwCKAJcAiwCMAJgAmQCMAJkAjQCOAJoAmwCOAJsAjwCQAJwAnQCQAJ0AkQCSAJ4AnwCSAJ8AkwCUAKAAoQCUAKEAlQCWAKIAowCWAKMAlwCYAKQApQCYAKUAmQCaAKYApwCaAKcAmwCcAKgAqQCcAKkAnQCeAKoAqwCeAKsAnwCgAKwArQCgAK0AoQCiAK4ArwCiAK8AowCkALAAsQCkALEApQCmALIAswCmALMApwCoALQAtQCoALUAqQCqALYAtwCqALcAqwCsALgAuQCsALkArQCuALoAuwCuALsArwCwALwAvQCwAL0AsQCyAL4AvwCyAL8AswC0AMAAwQC0AMEAtQC2AMIAwwC2AMMAtwC4AMQAxQC4AMUAuQC6AMYAxwC6AMcAuwC8AMgAyQC8AMkAvQC+AMoAywC+AMsAvwDAAMwAzQDAAM0AwQDCAM4AzwDCAM8AwwDEANAA0QDEANEAxQDGANIA0wDGANMAxwDIANQA1QDIANUAyQDKANYA1wDKANcAywDMANgA2QDMANkAzQDOANoA2wDOANsAzwDQANwA3QDQAN0A0QDSAN4A3wDSAN8A0wDUAOAA4QDUAOEA1QDWAOIA4wDWAOMA1wDYAOQA5QDYAOUA2QDaAOYA5wDaAOcA2wDcAOgA6QDcAOkA3QDeAOoA6wDeAOsA3wDgAOwA7QDgAO0A4QDiAO4A7wDiAO8A4wDkAPAA8QDkAPEA5QDmAPIA8wDmAPMA5wDoAPQA9QDoAPUA6QDqAPYA9wDqAPcA6wDsAPgA+QDsAPkA7QDuAPoA+wDuAPsA7wDwAPwA/QDwAP0A8QDyAP4A/wDyAP8A8wD0AAABAQH0AAEB9QD2AAIBAwH2AAMB9wD4AAQBBQH4AAUB+QD6AAYBBwH6AAcB+wD8AAgBCQH8AAkB/QD+AAoBCwH+AAsB/wAAAQwBDQEAAQ0BAQECAQ4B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DgAEAA4ABQAGAA8AEAAGABAABwAHABAAEQAHABEACAAJABIAEwAJABMACgALABQAFQALABUADAAMABUAFgAMABYADQANABYAFwANABcADgAPABgAGQAPABkAEAAQABkAGgAQABoAEQASABsAHAASABwAEwAUAB0AHgAUAB4AFQAVAB4AHwAVAB8AFgAWAB8AIAAWACAAFwAYACEAIgAYACIAGQAZACIAIwAZACMAGgAbACQAJQAbACUAHAAdACYAJwAdACcAHgAeACcAKAAeACgAHwAfACgAKQAfACkAIAAhACoAKwAhACsAIgAiACsALAAiACwAIwAkAC0ALgAkAC4AJQAmAC8AMAAmADAAJwAnADAAMQAnADEAKAAoADEAMgAoADIAKQAqADMANAAqADQAKwArADQANQArADUALAAtADYANwAtADcALgAvADgAOQAvADkAMAAwADkAOgAwADoAMQAxADoAOwAxADsAMgAzADwAPQAzAD0ANAA0AD0APgA0AD4ANQA2AD8AQAA2AEAANwA4AEEAQgA4AEIAOQA5AEIAQwA5AEMAOgA6AEMARAA6AEQAOwA8AEUARgA8AEYAPQA9AEYARwA9AEcAPgA/AEgASQA/AEkAQABBAEoASwBBAEsAQgBCAEsATABCAEwAQwBDAEwATQBDAE0ARABFAE4ATwBFAE8ARgBGAE8AUABGAFAARwBIAFEAUgBIAFIASQBKAFMAVABKAFQASwBLAFQAVQBLAFUATABMAFUAVgBMAFYATQBOAFcAWABOAFgATwBPAFgAWQBPAFkAUABRAFoAWwBRAFsAUgBTAFwAXQBTAF0AVABUAF0AXgBUAF4AVQBVAF4AXwBVAF8AVgBXAGAAYQBXAGEAWABYAGEAYgBYAGIAWQBaAGMAZABaAGQAWwBcAGUAZgBcAGYAXQBdAGYAZwBdAGcAXgBeAGcAaABeAGgAXwBgAGkAagBgAGoAYQBhAGoAawBhAGsAYgBjAGwAbQBjAG0AZABlAG4AbwBlAG8AZgBmAG8AcABmAHAAZwBnAHAAcQBnAHEAaABpAHIAcwBpAHMAagBqAHMAdABqAHQAawBsAHUAdgBsAHYAbQBuAHcAeABuAHgAbwBvAHgAeQBvAHkAcABwAHkAegBwAHoAcQByAHsAfAByAHwAcwBzAHwAfQBzAH0AdAB1AH4AfwB1AH8AdgB3AIAAgQB3AIEAeAB4AIEAggB4AIIAeQB5AIIAgwB5AIMAegB7AIQAhQB7AIUAfAB8AIUAhgB8AIYAfQB+AIcAiAB+AIgAfwCAAIkAigCAAIoAgQCBAIoAiwCBAIsAggCCAIsAjACCAIwAgwCEAI0AjgCEAI4AhQCFAI4AjwCFAI8AhgCHAJAAkQCHAJEAiACJAJIAkwCJAJMAigCKAJMAlACKAJQAiwCLAJQAlQCLAJUAjACNAJYAlwCNAJcAjgCOAJcAmACOAJgAjwCQAJkAmgCQAJoAkQCSAJsAnACSAJwAkwCTAJwAnQCTAJ0AlACUAJ0AngCUAJ4AlQCWAJ8AoACWAKAAlwCXAKAAoQCXAKEAmACZAKIAowCZAKMAmgCbAKQApQCbAKUAnACcAKUApgCcAKYAnQCdAKYApwCdAKcAngCfAKgAqQCfAKkAoACgAKkAqgCgAKoAoQCiAKsArACiAKwAowCkAK0ArgCkAK4ApQClAK4ArwClAK8ApgCmAK8AsACmALAApwCoALEAsgCoALIAqQCpALIAswCpALMAqgCrALQAtQCrALUArACtALYAtwCtALcArgCuALcAuACuALgArwCvALgAuQCvALkAsACxALoAuwCxALsAsgCyALsAvACyALwAswC0AL0AvgC0AL4AtQC2AL8AwAC2AMAAtwC3AMAAwQC3AMEAuAC4AMEAwgC4AMIAuQC6AMMAxAC6AMQAuwC7AMQAxQC7AMUAvAC9AMYAxwC9AMcAvgC/AMgAyQC/AMkAwADAAMkAygDAAMoAwQDBAMoAywDBAMsAwgDDAMwAzQDDAM0AxADEAM0AzgDEAM4AxQDGAM8A0ADGANAAxwDIANEA0gDIANIAyQDJANIA0wDJANMAygDKANMA1ADKANQAywDMANUA1gDMANYAzQDNANYA1wDNANcAzgDPAAAAAQDPAAEA0ADRAAIAAwDRAAMA0gDSAAMABADSAAQA0wDTAAQABQDTAAUA1ADVAAYABwDVAAcA1gDWAAcACADWAAgA1wA=");var Le=i=>document.querySelector(i),{sin:Zn,cos:Bo,PI:nl,random:$n}=Math,As=new Zr,Yn=new St(2*Math.atan(.25)*180/nl,1,16,60);Yn.position.z=20;var{scene:Fp}=await new $c().parseAsync(Op.buffer,""),vs=Iy();function Iy(){let i=document.createElement("canvas"),e=i.getContext("webgl2",{antialias:!0,alpha:!1});if(!e){let t=document.createElement("p");throw t.textContent="Reef Count needs WebGL 2. Open it in a browser with graphics acceleration enabled.",document.body.replaceChildren(t),new Error("WebGL 2 unavailable")}return new Wc({canvas:i,context:e,antialias:!0})}document.body.append(vs.domElement);var[Py,Xp]=await Promise.all(["reef.png","school.png"].map(i=>new is().loadAsync(i)));Xp.colorSpace=bt;var Vo=Ip(As,vs,Ku,Py),ul=[],Mr=Sp(As),hl=hp(As,Ku),Ni=!1,Ly=["localhost","127.0.0.1","[::1]"].includes(window.location?.hostname),yr=Ly?document.createElement("output"):null;yr&&(yr.style.cssText="position:fixed;bottom:3px;left:6px;background:#06263ddd;color:white;font:12px monospace;border-radius:6px;padding:3px 7px;pointer-events:none",yr.setAttribute("aria-live","off"),document.body.append(yr));var Eh=0,Jc=0,qp={value:0},Dy=new L(...wp());function Uy(){let i=[],e=[],t=[],n=[],s=[],r=Fp.children[0];r.updateMatrixWorld(!0);let o=r.matrixWorld.clone().invert();Fp.traverse(u=>{if(!u.isMesh)return;let h=u.geometry.clone().applyMatrix4(new Ge().multiplyMatrices(o,u.matrixWorld)),f=u.parent.position,d=u.parent.name,g=d==="Caudal"?1:d.startsWith("Pectoral")?2:d.startsWith("Pelvic")?3:0,x=i.length/3;for(let v of h.index.array)s.push(x+v);let{position:m,normal:p}=h.attributes;for(let v=0;v<m.count;v++){i.push(m.getX(v),m.getY(v),m.getZ(v)),e.push(p.getX(v),p.getY(v),p.getZ(v));let{r:b,g:_,b:A}=u.material.color;t.push(b,_,A),n.push(f.x,f.z,g)}h.dispose()});let a=new st;for(let[u,h]of Object.entries({position:i,normal:e,pigment:t,joint:n}))a.setAttribute(u,new Je(h,3));a.setIndex(s),a.setAttribute("beat",new on(new Float32Array(20),1)),a.setAttribute("bend",new on(new Float32Array(20),1));let l=new gt({side:wt,uniforms:{tailSwing:{value:.63},sun:{value:Dy},time:qp},vertexShader:`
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
 }`,fragmentShader:Zc+`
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
 }`}),c=new Ai(a,l,20);return c.frustumCulled=!1,c.instanceMatrix.setUsage(zc),c}var pi=Uy(),Yp=pi.geometry,Ui=null;As.add(pi);pi.material.uniforms.beams={value:Vo.beams};var bs=new st,Fh=new lt(new Float32Array(60),3),Bh=new lt(new Float32Array(20),1);bs.setAttribute("position",Fh);bs.setAttribute("pulse",Bh);var zh=new An(bs,new gt({transparent:!0,depthWrite:!1,depthTest:!1,blending:cs,vertexShader:`attribute float pulse;varying float a;
 void main(){a=pulse;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 gl_PointSize=1.+a*33.;}`,fragmentShader:`varying float a;
 void main(){
  vec2 p=abs(gl_PointCoord*2.-1.);
  float r=length(p);
  float star=1.-smoothstep(.76,1.,r+13.*p.x*p.y);
  gl_FragColor=vec4(1.,.96,.77,a*(star+.46*exp(-5.*r*r)));
 }`}));zh.frustumCulled=!1;zh.renderOrder=3;As.add(zh);var Rh=new L,Oo=new L,Ch=new L,Bp=0;function Ny(i,e){Oo.set(.36,i.kind?.name==="barracuda"?.14:.38,0).applyMatrix4(i.root.matrix),Ch.copy(Oo).project(Yn);let t=.5+.5*Ch.x,n=.5-.5*Ch.y,s=Vo.beams.some(o=>Math.abs(t-o.x-n*o.y)<.53*o.z*(.72+.62*n));s&&!i.inBeam&&e>Bp&&e-ko*.001>.45&&(i.flash=e,Bp=e+.86),i.inBeam=s;let r=(e-(i.flash??-1))/.3;s&&r>=0&&r<1&&(Fh.setXYZ(bs.drawRange.count,Oo.x,Oo.y,Oo.z),Bh.setX(bs.drawRange.count++,Zn(nl*r)*Math.min(1,vs.domElement.height/1e3)))}var il=Array.from({length:20},()=>({root:new dt})),Rt=null,Jt=null,ln=0,sl=[],Zp=0,jt=0,Pi=0,Li=0,Kn,Qc=[],wr,ko=0;function zp(i,e,t,n,s,r=!1){let o=e/10,a=i*.92/o,l=(n-t)/o,c=r&&l/(1.42*s+.63)>=Math.min(a/6.36,1.08,130/o,i*.19/o),u=c?1:Math.min(2,s),h=i<e||c?u:s,f=0,d=u;for(let b=u;b<=h;b++){let _=Math.ceil(s/b),A=r?Math.min(a/(b===1?4.65:3.18*b),l/(1.42*_+.63)):Math.min(a/b/4.35,l/_/1.98);A>=f&&(d=b,f=A)}let g=Math.ceil(s/d),x=r?Math.min(f,1.08,130/o,i*.19/o):Math.min(f*.83,.58,62/o,i*.082/o),m=r?.315*x:0,p=Math.min((l-2*m)/g,x*(r?1.42:2.2)),v=[];for(let b=0;b<g;b++){let _=Math.min(d,s-v.length),A=a/_;for(let w=0;w<_;w++){let E=(r?-3.2:-7)*((v.length*.61803399+.08)%1),I=A*(w-_/2)+(w===0?1.77:.97)*x,S=A*(w+1-_/2)-(w===_-1?1.77:.97)*x;v.push({size:x,z:E,upper:5-t/o,lower:5-n/o,x:(I+S)/2,y:5-(t+n)/(2*o)+p*((g-1)/2-b),range:(S-I)/2})}}return v}function Oy(i,e){Yn.aspect=i/e,Yn.updateProjectionMatrix(),Yn.updateMatrixWorld()}function Wo(){if(Oy(innerWidth,innerHeight),vs.setPixelRatio(Math.min(devicePixelRatio,1.6)),vs.setSize(innerWidth,innerHeight),Vo.resize(innerWidth,innerHeight),Ni)return;let i=Le("header").getBoundingClientRect().bottom+8,e=Le("footer").getBoundingClientRect().top-8,t=Rt==="mixed"&&[Ui,Gh,Go].some(r=>r?.name==="barracuda"),n=t||!Jt&&Ui?.name==="barracuda",s;for(let r of["#equals","#operator","#zeroResult"])Le(r).hidden=!0;if(Jt){let r=Kn&&Li<3?ln:null,o=dp(innerWidth,innerHeight,i,e,Jt,r);s=o.slots,jt=s.length;let a=(l,c,u)=>{let h=Le(l);h.hidden=!1,h.textContent=c,h.setAttribute("data-symbol",c),h.style.setProperty("--sign-size",o.signSize+"px"),h.style.top=u/innerHeight*100+"%",h.style.left="50%"};Li<3&&(a("#operator",Jt.sign,o.signY),a("#equals","=",o.equalY)),r===0&&a("#zeroResult","0",o.resultY)}else if(s=zp(innerWidth,innerHeight,i,e,jt,n),t){let r=zp(innerWidth,innerHeight,i,e,jt);s.forEach((o,a)=>{Wp(a)?.name!=="barracuda"&&(o.size=Math.min(o.size,r[a].size),o.z=r[a].z)})}ul.length=0;for(let r=0;r<jt;r++){Object.assign(il[r],{hover:!1},s[r],{trip:null,phase:r*4.31+.32,speed:Math.PI/(9.5+3.2*(r*.618%1)),forward:new L,bend:0,beat:r*7});let o=il[r],a=performance.now()*.001;if(o.poke=null,o.inBeam=!1,o.flash=-1,o.other=Rt==="mixed"&&sl[r]>=ln,o.kind=Wp(r),o.hover){o.root.position.set(o.x,o.y,o.z);continue}o.root.position.copy(Ho(o,a)),o.forward.copy(Ho(o,a+.01)).sub(o.root.position).normalize(),o.root.rotation.set(0,Math.atan2(-o.forward.z,o.forward.x),0,"YZX")}}window.onresize=Wo;function $p(i){let e=Math.min(.65*i.size,.32*i.range),t=1.16*i.speed/Math.PI;return{r:e,straight:i.range-e,turn:t,run:(1-t)/2}}function Ho(i,e){let{r:t,straight:n,turn:s,run:r}=$p(i),o=i.phase+e*i.speed,a=Math.floor(o/Math.PI),l=a%2===0?1:-1,c=o/Math.PI-a,u,h;if(c<r)u=n*c/r,h=t;else if(c>1-r)u=n*(1-c)/r,h=-t;else{let f=(c-r)/s,d=Math.min(1,n*s/(r*Math.PI*t)),g=Math.PI*f*(d+(1-d)*f*(3-2*f));u=n+t*Zn(g),h=t*Bo(g)}return new L(i.x+l*u,i.y+i.size*(.055*l*h/t+.036*Zn(o*2)),i.z+l*h)}function Fy(i,e,t){let{straight:n,run:s}=$p(i),r=Tt.clamp((e.x-i.x)/n,-1,1);return(r>0?Math.PI:0)-Math.abs(r)*s*Math.PI-i.speed*t}function Vp(i){return{x:i.x,y:i.y,range:i.range}}function qn(i,e){return Math.hypot(e.x-i.x,e.y-i.y)}function By(i,e,t){let n=e.reduce((a,l)=>qn(t,a)<=qn(t,l)?a:l);if(n===i)return[i];let s=[i],r=i;for(;r!==n;){let a=n,l=qn(r,n);for(let c of e)qn(c,n)>=l||qn(r,c)>=qn(r,a)||qn(r,c)+qn(c,n)<=l*1.24&&(a=c);s.push(a),r=a}let o=Vp(n);for(let a=s.length-1;a>0;a--)Object.assign(s[a],Vp(s[a-1]));return Object.assign(i,o),s}function zy(i){let e=i.root.position.clone(),t=5*innerWidth/innerHeight,n=i.size*20/(20-e.z),s=t-1.94*n,r=i.upper-1.85*n,o=i.lower+1.85*n;return new L(e.x>0?-s:s,e.y>(r+o)*.5?o:r,i.z)}function Vy(i,e,t){let n=!!t,s=i.root.position.clone(),r=5*innerWidth/innerHeight,o=i.size*20/(20-s.z),a=t??new L(i.x,i.y,i.z),l=a.clone().sub(s).normalize(),u=new L(-l.y*.23,l.x*.23,s.z<-3?1:-1).normalize().multiplyScalar(.92*i.size),h=n?.87:0,f=n?h+Math.min(1.45,.64+.21*qn(a,i)):Math.min(2.05,1.1+.13*qn(s,i));n&&(i.phase=Fy(i,a,e+f));let d=Ho(i,e+f),g=Ho(i,e+f+.01).sub(d).multiplyScalar((f-h)/.03),x=i.forward.clone().multiplyScalar(1.12*i.size),m=s.clone().add(x);i.forward.dot(l)<-.15&&(m.z+=Math.sign(-s.z-.4)*1.55*i.size),m.x=Tt.clamp(m.x,-r+1.8*o,r-1.8*o),m.y=Tt.clamp(m.y,i.lower+1.07*o,i.upper-1.07*o);let p=n?new es(s,m,a.clone().sub(u),a):null,v=n?a.clone().addScaledVector(u,(f-h)/h):m;n||(v.z+=i.size*(i.z<-3?1:-1));let b=new es(n?a:s,v,d.clone().sub(g),d);i.trip={t:e,split:h,duration:f,outbound:p,inbound:b,nextPuff:.1}}function Fo(i,e){let t=i.trip;if(!t||e>=t.t+t.duration)return Ho(i,e);let n=Math.max(0,e-t.t);return n<t.split?t.outbound.getPoint(n/t.split):t.inbound.getPoint((n-t.split)/(t.duration-t.split))}function ky(i,e,t){let n=i.trip,s=n?e-n.t:1/0;n&&s>=n.duration&&(i.trip=null);let r=i.root.position;r.copy(Fo(i,e));let o=Fo(i,e+.06).sub(Fo(i,e-.045)).normalize(),a=Fo(i,e+.24).sub(Fo(i,e+.06)).normalize(),l=Math.atan2(-o.z,o.x),c=g=>Math.atan2(Zn(g),Bo(g)),u=i.root.rotation.y+c(l-i.root.rotation.y)*(1-Math.exp(-t*19)),h=Math.atan2(o.y,Math.hypot(o.x,o.z)),f=i.trip?h:.05*Math.tanh(13*h);i.root.rotation.set(.04*Zn(e*2+i.phase),u,Tt.lerp(i.root.rotation.z,f,1-Math.exp(-t*17)),"YZX"),i.forward.copy(o);let d=Tt.clamp(c(Math.atan2(-a.z,a.x)-u)*.55,-.72,.72);if(i.bend=Tt.lerp(i.bend,d,1-Math.exp(-t*14)),n&&s>=n.nextPuff&&s<n.split){n.nextPuff=s+.039;let g=1.29*i.size*20/(20-r.z);ul.push({x:r.x-o.x*g,y:r.y-o.y*g+i.size*($n()-.5)*.32,t:e,r:.004+$n()*.007,speed:.38+.55*$n()})}i.beat+=t*(i.kind?.rate??1)*(6+(n&&n.outbound?18*Math.exp(-s*2.7):n?3:0))}window.addEventListener("pointerdown",i=>{if(!jt||Kn&&Li===3||i.target.closest("button,header,footer,dialog"))return;let e=(i.clientX-innerWidth*.5)*10/innerHeight,t=5-i.clientY*10/innerHeight,n=il.slice(0,jt),s=n.slice().sort((a,l)=>l.root.position.z-a.root.position.z).find(a=>{let l=a.root.position,c=a.size*20/(20-l.z),u=220/innerHeight;return((e-l.x)/Math.max(u,c*1.51+.09))**2+((t-l.y)/Math.max(u,c*.64+.09))**2<=1});if(!s)return;let r=performance.now()*.001;if(s.hover){s.poke=r,Gp(s.z);return}let o=zy(s);for(let a of By(s,n,o))Vy(a,r,a===s?o:null);Gp(s.z)});var kp=0;function Hy(i){let e=Math.max(0,Math.min(.08,(i-kp)*.001));kp=i;let t=i*.001;qp.value=t,Vo.draw(t,ul),hl.draw(t,Yn.aspect);let n=Mr.update(t,Yn.aspect,Xy,Wy);bs.setDrawRange(0,0),pi.count=el.count=tl.count=0,il.slice(0,jt).forEach((r,o)=>{let{root:a,size:l}=r;if(r.hover){let d=t*1.6+r.phase,g=Math.max(0,1-(t-(r.poke??-10))/.4);a.position.set(r.x+.055*l*Zn(d),r.y+l*(.075*Bo(d)+.18*Zn(nl*g)),0),a.rotation.set(0,(r.direction===1?0:nl)+.08*Zn(d),.032*Bo(d),"YZX"),r.beat+=e*(4+10*g)}else ky(r,t,e);let c=Jt&&o>=Jt.left+Jt.right?Zp:ko;if(a.scale.setScalar(l*Math.min(1,Math.max(.1,(i-c)/390+.15))),n){a.position.z=Tt.lerp(a.position.z,n.depth,n.pull);let g=.43*Math.min(Yn.aspect,.88)*Math.sqrt((o+.5)/jt)*n.pull;a.position.x=a.position.x*(1-n.pull)+g*Bo(2.4*o),a.position.y=Tt.lerp(a.position.y,n.y,n.pull)+.58*g*Zn(2.4*o),a.scale.multiplyScalar(Math.max(.001,n.scale))}a.updateMatrix();let u=(20-a.position.z)/20;a.matrix.elements[12]*=u,a.matrix.elements[13]*=u,n||Ny(r,t),!n&&t>=(r.nextBreath??0)&&(r.nextBreath&&!r.trip&&(Rh.set(r.kind?1.1:1.43,-.08,0).applyMatrix4(a.matrix).project(Yn),Vo.bubble(.5+.5*Rh.x,.5+.5*Rh.y,t)),r.nextBreath=t+2+$n()*(4+jt));let h=r.other?al&&r.kind===Go?tl:el:pi,f=h.count++;h.setMatrixAt(f,a.matrix),h.geometry.attributes.beat.setX(f,r.beat),h.geometry.attributes.bend.setX(f,r.bend)});for(let r of[pi,el,tl])n?.gone&&(r.count=0),r.visible=r.count>0,r.visible&&(r.instanceMatrix.needsUpdate=!0,r.geometry.attributes.beat.needsUpdate=!0,r.geometry.attributes.bend.needsUpdate=!0);if(bs.drawRange.count&&(Fh.needsUpdate=Bh.needsUpdate=!0),vs.render(As,Yn),!yr)return;Jc||(Jc=i),Eh++;let s=i-Jc;s>=1e3&&(yr.textContent=Math.round(Eh*1e3/s)+" FPS",Eh=0,Jc=i)}var Gy={reef:{score:"tide.mp3"}},mi=new Audio(Gy.reef.score);mi.loop=!0;mi.volume=.36;function Kp(i){try{let e=localStorage.getItem("reef."+i);return e===null?i==="sound":e==="true"}catch{return i==="sound"}}function fl(i,e){let t=Le("#"+i);t.setAttribute("aria-pressed",String(e)),t.title=t.getAttribute("aria-label")+(e?" on":" off");try{localStorage.setItem("reef."+i,String(e))}catch{}}var Te,Ot=Kp("sound"),Ct=Kp("music");function Jp(){fl("sound",Ot),Le("#waves").setAttribute("d",Ot?"M15 8Q19 12 15 16M18 5Q25 12 18 19":"M15 9L22 16M22 9L15 16")}var Oi=new Audio("patrol.mp3"),rl=!1;Oi.volume=.48;Oi.loop=!0;function Xo(i=!0){rl&&(rl=!1,Oi.pause?.(),Oi.currentTime=0,i&&qo())}function jp(){rl=!0,Ct&&(mi.pause(),Oi.play().catch(i=>{i.name!=="AbortError"&&i.name!=="NotAllowedError"&&Xo()}))}var Ms=!1,ol,vr;function Hp(){!Ct||!window.AudioContext||(Te??=new AudioContext,Te.resume(),ol??=fetch("game-over.mp3").then(i=>i.arrayBuffer()).then(i=>Te.decodeAudioData(i)).catch(()=>{ol=null}))}function Wy(){Xo(!1),In.showModal(),!(!Ct||!ol)&&(Ms=!0,mi.pause(),ol.then(i=>{if(!Ms||!Ct||!i)return;vr=Te.createBufferSource(),vr.buffer=i;let e=Te.createGain();e.gain.value=.55,vr.connect(e).connect(Te.destination),vr.start()}))}function Qp(){Ms&&(Ms=!1,vr?.stop(),vr=null,qo())}function qo(){if(!(Ms||globalThis.document?.hidden)){if(rl){Ct&&Oi.paused&&jp();return}Ct&&mi.paused&&mi.play().catch(i=>{i.name==="NotSupportedError"&&(Ct=!1,fl("music",!1))})}}Jp();fl("music",Ct);document.addEventListener("click",i=>{i.target.closest("#music")||qo()},!0);Le("#music").onclick=()=>{Ct=!Ct,fl("music",Ct),Ct?(Wh(),qo()):(yn=null,Oi.pause(),mi.pause(),Xh(),Bi.pause())};var Di;function Ss(){return Di||(Di=Te.createGain(),Di.connect(Te.destination)),Di}function dl(){!window.AudioContext||!Ct&&!Ot||document.hidden||(Te?.state==="closed"&&(Di=null,Te=null),Te??=new AudioContext,(Te.state==="suspended"||Te.state==="interrupted")&&Te.resume().catch(()=>{}))}var Lh,yn,Dh=!1;function em(){clearTimeout(Lh),Dh=!0;for(let i of[mi,Oi,Bi,ws])!i.paused&&!i.ended&&(yn=i,i.pause());Te?.state==="running"&&Te.suspend().catch(()=>{})}function Uh(){if(document.hidden)return;if(Te&&dl(),!Ct){yn=null;return}if(!Ms){(Rt||yn)&&qo(),yn=null;return}let i=yn;if(!Ni||i!==(di.hidden?Bi:ws)||i.ended){yn=null;return}i.play().then(()=>{yn===i&&(yn=null)}).catch(()=>{})}function Vh(){if(document.hidden)return;Uh(),clearTimeout(Lh);let i=Te,e=i?.currentTime;Lh=setTimeout(()=>{document.hidden||(i&&Te===i&&i.state==="running"&&i.currentTime===e&&(Ot||Ct)&&i.suspend().then(()=>{Te===i&&!document.hidden&&dl()}).catch(()=>{}),Uh())},500)}function kh(){document.hidden||(dl(),(Dh||yn)&&(Dh=!1,Uh()))}document.addEventListener("pointerdown",kh,!0);document.addEventListener("pointerup",kh,!0);document.addEventListener("keydown",kh,!0);document.addEventListener("visibilitychange",()=>document.hidden?em():Vh());window.addEventListener("pagehide",em);window.addEventListener("pageshow",Vh);window.addEventListener("focus",Vh);var jc;function Gp(i){if(!Ot||!window.AudioContext)return;if(Te??=new AudioContext,Te.resume(),!jc){jc=Te.createBuffer(1,Math.ceil(Te.sampleRate*.39),Te.sampleRate);let o=jc.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=$n()*2-1}let e=Te.currentTime,t=.98+.03*i,n=Te.createBufferSource(),s=Te.createBiquadFilter(),r=Te.createGain();n.buffer=jc,s.type="bandpass",s.Q.value=.85,s.frequency.setValueAtTime(420,e),s.frequency.exponentialRampToValueAtTime(1550,e+.073),s.frequency.exponentialRampToValueAtTime(235,e+.36),r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(.28*t,e+.049),r.gain.exponentialRampToValueAtTime(1e-4,e+.365),n.connect(s).connect(r).connect(Ss()),n.start(e);for(let[o,a,l]of[[0,340,.068],[.082,570,.044],[.185,810,.024]]){let c=e+o,u=Te.createOscillator(),h=Te.createGain(),f=a*(.93+$n()*.14);u.frequency.setValueAtTime(f,c),u.frequency.exponentialRampToValueAtTime(f*1.84,c+.058),h.gain.setValueAtTime(0,c),h.gain.linearRampToValueAtTime(l*t,c+.006),h.gain.exponentialRampToValueAtTime(1e-4,c+.108),u.connect(h).connect(Ss()),u.start(c),u.stop(c+.11)}}function Xy(){!Ot||!window.AudioContext||(Te??=new AudioContext,Te.resume(),mp(Te,Ss()))}var Nh;function Hh(){!Ot||!window.AudioContext||(Te??=new AudioContext,Te.resume(),Nh??=fetch("miss.mp3").then(i=>i.arrayBuffer()).then(i=>Te.decodeAudioData(i)).catch(()=>{Nh=null}))}function qy(){if(!Ot||!window.AudioContext)return;Te??=new AudioContext,Te.resume(),Hh();let i=ko;Nh.then(e=>{if(!e||!Ot||i!==ko||!Rt)return;let t=Te.createBufferSource(),n=Te.createGain();t.buffer=e,n.gain.value=.7,t.connect(n).connect(Ss()),t.start()})}function tm(i,e=0){if(!Ot||!window.AudioContext)return;Te??=new AudioContext,Te.resume();let t=Te.currentTime+e,n=Te.createOscillator(),s=Te.createGain();n.frequency.setValueAtTime(i,t),n.frequency.exponentialRampToValueAtTime(i*1.65,t+.11),s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.08,t+.012),s.gain.exponentialRampToValueAtTime(.001,t+.19),n.connect(s).connect(Ss()),n.start(t),n.stop(t+.21)}Le("#sound").onclick=()=>{Ot=!Ot,Ot||Tr?.disconnect(),Jp(),Ot?(Hh(),tm(480)):Di&&(Di.disconnect(),Di=null)};var Sr=Le("#pad"),Ts=Le("#next"),ys=Le("h1"),In=Le("#over"),Yy=Ci.map((i,e)=>Tp(e)),pl=pi.material.uniforms;pl.markings={value:Xp};pl.textured={value:!1};pl.slender={value:!1};function nm(){let i=pi.material.clone();i.uniforms={...pl,textured:{value:!1},slender:{value:!1},tailSwing:{value:.63}};let e=new Ai(Yp,i,20);return e.frustumCulled=!1,e.instanceMatrix.setUsage(zc),As.add(e),e}var el=nm(),tl=nm(),Go=null,al=!1;function Wp(i){return Rt!=="mixed"||sl[i]<ln?Ui:al&&(sl[i]-ln)%2?Go:Gh}var _s=-1,Ih=[],Gh=null;function Ph(i,e){let t=Ci[e]??null,n=i.material.uniforms;return i.geometry=Yy[e]??Yp,n.textured.value=!!t,n.slender.value=t?.name==="barracuda",n.tailSwing.value=t?.tail??.63,t}function Zy(){if(Ih.length||(Ih=Yc(0,Ci.length,_s)),_s=Ih.pop(),Ui=Ph(pi,_s),Rt==="mixed"){let i=(_s+1+Math.floor($n()*Ci.length))%(Ci.length+1);if(Gh=Ph(el,i),Go=null,al=$n()<.4,al){let e=Array.from({length:Ci.length+1},(t,n)=>n).filter(t=>t!==i&&t!==_s);Go=Ph(tl,e[Math.floor($n()*e.length)])}}}var $y={count:[1,10],small:[1,5],large:[5,10],add:[2,5],subtract:[0,4]},cl,Fi,Pn,ml=Le("#scoreGuide");Le("#scoreHelp").onclick=()=>{clearTimeout(wr),Le("#guideProgress").textContent=Fi+"/"+Pn+" means you\u2019ve solved "+Fi+" out of "+Pn+" questions.",ml.showModal()};Le("#closeGuide").onclick=()=>ml.close();ml.onclose=()=>{Kn&&!Ts.hidden&&Rt&&!In.open&&(wr=setTimeout(gl,4200))};function im(){Le("#completed").textContent=Fi+"/"+Pn,Le("#progress").setAttribute("aria-label",Fi+" of "+Pn+" questions completed")}var ws=new Audio("discovery.mp3");ws.volume=.5;var ll,br,Oh=0;function Wh(){!Ct||!window.AudioContext||(dl(),Te&&(ll??=fetch("discovery.mp3").then(i=>i.arrayBuffer()).then(i=>Te.decodeAudioData(i)).catch(()=>{ll=null})))}function Ky(){if(!Ct)return;Wh();let i=++Oh;if(!ll){ws.play().catch(()=>{});return}ll.then(e=>{if(i!==Oh||!Ni||!Ct||di.hidden)return;if(!e){ws.play().catch(()=>{});return}br=Te.createBufferSource(),br.buffer=e;let t=Te.createGain();t.gain.value=.5,br.connect(t).connect(Te.destination),br.start()})}function Xh(){Oh++,br?.stop(),br=null,ws.pause?.(),ws.currentTime=0}var Bi=new Audio("victory.mp3?v=3");Bi.volume=.56;var zo;function Jy(){let i=Le("#winStars");i.setAttribute("aria-label",Pi+" of "+Pn+" stars earned");let e="M12 1 15.3 8 23 9 17.4 14.5 18.7 22 12 18.4 5.3 22 6.6 14.5 1 9 8.7 8Z",t=s=>.25+s*.23;if(i.innerHTML=Array.from({length:Pn},(s,r)=>`<svg aria-hidden="true" viewBox="0 0 24 24" style="--wait:${t(r)}s">
   <path d="${e}" fill="#073e69" fill-opacity=".56" stroke="#c9fff6" stroke-opacity=".66"/>
   ${r<Pi?`<g class="earned"><path d="${e}" fill="url(#winGold)" stroke="#fff1a4"/>
   <path d="M12 2.3 12 12 8.9 8.5ZM12 12 21.6 9.5 17 14.2ZM12 12 6 21 7.1 14.2Z" fill="#fff9bc" opacity=".48"/></g>`:""}
  </svg>`).join(""),!Pi||!Ot||!window.AudioContext)return;Te??=new AudioContext,Te.resume(),zo=Te.createGain(),zo.connect(Ss());let n=Te.currentTime;for(let s=0;s<Pi;s++){let r=n+t(s)+.13;for(let o of[1,2.01]){let a=Te.createOscillator(),l=Te.createGain();a.frequency.value=880*2**(s/6)*o,l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(o===1?.075:.015,r+.006),l.gain.exponentialRampToValueAtTime(1e-4,r+.36),a.connect(l).connect(zo),a.start(r),a.stop(r+.37)}}}function jy(){zo?.disconnect(),zo=null,Le("#winStars").innerHTML=""}var Tr;function Qy(i){if(!Ot||!window.AudioContext)return;Te??=new AudioContext,Te.resume(),Tr=Te.createGain(),Tr.connect(Ss());let e=Te.currentTime+i;for(let[t,n]of[1480,2210,1830,3180,2560,3910,2930,4360].entries()){let s=Te.createOscillator(),r=Te.createGain(),o=e+t*.093+.024*Zn(t*4);s.frequency.value=n,r.gain.setValueAtTime(0,o),r.gain.linearRampToValueAtTime(.047-t*.003,o+.004),r.gain.exponentialRampToValueAtTime(1e-4,o+.49),s.connect(r).connect(Tr),s.start(o),s.stop(o+.5)}}var di=Le("#unlock");di.onclick=()=>{!Ni||di.hidden||(di.hidden=!0,Xh(),Qy(hl.open(performance.now()*.001)+.37),Le("#result").textContent=Pn+" of "+Pn+" complete",Le("#again").hidden=Le("#menuReturn").hidden=!1,Le("#again").focus(),Ct&&Bi.play().catch(()=>{Ni&&di.hidden&&(yn=Bi)}))};function sm(){Ni&&(Ni=!1,yn=null,jy(),Tr?.disconnect(),Tr=null,Bi.pause?.(),Bi.currentTime=0,hl.hide(),In.removeAttribute("data-win"),di.hidden=!0,Xh(),Le("#again").hidden=Le("#menuReturn").hidden=!1)}function gl(){if(!(!Kn||Ts.hidden||In.open)){if(Fi<Pn)return rm();clearTimeout(wr),Ni=!0,jt=0,ul.length=0;for(let i of["#equals","#operator","#zeroResult"])Le(i).hidden=!0;hl.show(performance.now()*.001),Ms=!0,mi.pause?.(),Ky(),In.setAttribute("data-win",""),Le("#again").hidden=Le("#menuReturn").hidden=!0,di.hidden=!1,Le(".crosses").hidden=!0,Le("#ending").textContent="You win!",Le("#result").textContent="Tap the chest to open it",In.showModal(),Jy(),di.focus()}}function rm(){Xo(),Mr.reset(),Li=0,clearTimeout(wr),Kn=!1,ko=performance.now();let[i,e]=cl;Qc.length||(Qc=Yc(i,e,ln)),ln=Qc.pop(),Jt=fp(Rt,ln),jt=ln,Rt==="mixed"&&(jt+=2+Math.floor($n()*3),sl=Yc(0,jt-1,-1)),Ts.hidden=!0,Sr.hidden=!1;let t=Rt==="add"?1:i;Sr.setAttribute("data-keys",e-t+1);for(let n of Sr.children)n.disabled=!1,n.hidden=+n.textContent<t||+n.textContent>e;Zy(),Rt==="mixed"?(ys.setAttribute("data-target",String(_s)),ys.style.setProperty("--species",_s)):ys.removeAttribute("data-target"),ys.textContent=Jt?Rt==="add"?"How many altogether?":"How many are left?":"How many "+(Ui?.plural??"clownfish")+"?",Wo()}function ev(i,e){if(!(!Rt||Kn||e.disabled||e.hidden)){if(i!==ln){if(e.disabled=!0,Li++,qy(),Li===2&&(Hp(),jp(),Mr.warn(performance.now()*.001),Ot&&Te&&$u(Te)),Li<3)return;Kn=!0,Le(".crosses").hidden=!1,Le("#ending").textContent="Game over",Le("#result").textContent="Answer: "+ln+" \xB7 "+Pi+(Pi===1?" star":" stars"),Le("#operator").hidden=Le("#equals").hidden=!0,Hp(),Mr.strike(performance.now()*.001);return}Xo(),Mr.reset(),Kn=!0,Sr.hidden=!0,Ts.hidden=!1,Fi++,im(),Ts.textContent=Fi===Pn?"Finish":"Next \u2192",ys.removeAttribute("data-target"),Jt?(ys.textContent=Jt.left+" "+Jt.sign+" "+Jt.right+" = "+ln,Zp=performance.now(),Wo()):ys.textContent="Yes! "+ln+" "+(Ui?ln===1?Ui.name:Ui.plural:"clownfish")+"!",Li||(Le("#stars").textContent=++Pi),[430,620,880].forEach((t,n)=>tm(t,.13*n)),wr=setTimeout(gl,4200)}}for(let i of[1,2,3,4,5,6,7,8,9,10,0]){let e=document.createElement("button");e.textContent=i,e.onclick=()=>ev(i,e),Sr.append(e)}Ts.onclick=gl;var qh=!1;function xl(i,e=!1){qh=e,Le("#games").hidden=i,Le("#ranges").hidden=!i,Le("#fullRange").hidden=e,Le("#menuPrompt").textContent=i?e?"Mixed fish \xB7 Count one kind":"Choose a counting range":"Choose a game",i&&Le("#ranges button").focus()}Le("#chooseCount").onclick=()=>xl(!0);Le("#chooseMixed").onclick=()=>xl(!0,!0);Le("#back").onclick=()=>{let i=qh?"#chooseMixed":"#chooseCount";xl(!1),Le(i).focus()};function _l(i){sm(),clearTimeout(wr),cl=$y[i],Rt=qh&&i?"mixed":i,Xo(),Mr.reset(),Le("#modes").hidden=!!Rt,Le("header").hidden=Le("footer").hidden=!Rt,Rt?om():(xl(!1),Jt=null,jt=0,Kn=!1,Wo())}for(let i of document.querySelectorAll("[data-mode]"))i.onclick=()=>_l(i.dataset.mode);Le("#home").onclick=()=>_l(null);function om(){Wh(),sm(),Hh(),Qp(),In.open&&In.close(),Fi=0,Pn=Math.min(5,cl[1]-cl[0]+1),im(),Le("#stars").textContent=Pi=0,Qc=[],rm()}Le("#menuReturn").onclick=()=>{In.close(),Qp(),_l(null)};In.oncancel=i=>i.preventDefault();Le("#again").onclick=Le("#reset").onclick=om;window.onkeydown=i=>{!Rt||i.repeat||In.open||ml.open||i.key==="Enter"&&i.target===Le("#scoreHelp")||(/^\d$/.test(i.key)&&Sr.children[(+i.key||(Rt==="subtract"?11:10))-1].click(),Kn&&!Ts.hidden&&i.key==="Enter"&&(i.preventDefault(),gl()))};document.fonts.ready.then(Wo);_l(null);vs.setAnimationLoop(Hy);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
