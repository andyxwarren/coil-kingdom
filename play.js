(()=>{var Bu=0,Bc=1,zu=2;var hs=1,ku=2,or=3,We=0,$e=1,ze=2,us=0,lr=1,ri=2,zc=3,kc=4,Hu=5;var ds=100,Gu=101,Vu=102,Wu=103,Xu=104,qu=200,Yu=201,Zu=202,Ju=203,Hc=204,Gc=205,$u=206,Ku=207,Qu=208,ju=209,td=210,ed=211,nd=212,id=213,sd=214,go=0,xo=1,_o=2,Zs=3,vo=4,yo=5,Mo=6,So=7,jo=0,rd=1,ad=2,ai=0,Vc=1,Wc=2,Xc=3,oa=4,qc=5,Yc=6,Zc=7;var Jc=300,Si=301,Vi=302,la=303,ca=304,$n=1e3,Jn=1001,bo=1002,Ue=1003,tl=1004;var $c=1005;var on=1006,od=1007;var fs=1008;var gn=1009,Kc=1010,Qc=1011,cr=1012,el=1013,kn=1014,cn=1015,Hn=1016,nl=1017,il=1018,ps=1020,jc=35902,th=35899,eh=1021,nh=1022,Gn=1023,Kn=1026,oi=1027,sl=1028,rl=1029,Wi=1030,al=1031;var ol=1033,ha=33776,ua=33777,da=33778,fa=33779,ll=35840,cl=35841,hl=35842,ul=35843,dl=36196,fl=37492,pl=37496,ml=37488,gl=37489,pa=37490,xl=37491,_l=37808,vl=37809,yl=37810,Ml=37811,Sl=37812,bl=37813,wl=37814,El=37815,Tl=37816,Al=37817,Rl=37818,Cl=37819,Il=37820,Pl=37821,Ll=36492,Dl=36494,Nl=36495,Ul=36283,Fl=36284,ma=36285,Ol=36286;var Lr=2300,wo=2301,fo=2302,Ac=2303,Rc=2400,Cc=2401,Ic=2402;var ld=3200;var ga=0,cd=1,bi="",Fe="srgb",Dr="srgb-linear",Nr="linear",be="srgb";var po=7680;var hd=519,ud=512,dd=513,fd=514,ih=515,pd=516,md=517,sh=518,rh=519,ah=35044;var oh="300 es",En=2e3,Js=2001;function Jf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var $f={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($f.Float16Array=Float16Array);function Kf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gd(){let i=$s("canvas");return i.style.display="block",i}var Kh={},Ks=null;function Ur(...i){let t="THREE."+i.shift();Ks?Ks("log",t,...i):console.log(t,...i)}function xd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function le(...i){i=xd(i);let t="THREE."+i.shift();if(Ks)Ks("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=xd(i);let t="THREE."+i.shift();if(Ks)Ks("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Tn(...i){let t=i.join(" ");t in Kh||(Kh[t]=!0,le(...i))}function _d(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vd={[go]:go,[_o]:Mo,[vo]:vo,[Zs]:yo,[xo]:xo,[Mo]:_o,[So]:So,[yo]:Zs},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jl=Math.PI/180,Eo=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function Qf(i,t){return(i%t+t)%t}function tc(i,t,e){return(1-e)*i+e*t}function Bl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Md(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var fh=class fh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fh.prototype.isVector2=!0;var Rt=fh,jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],p=r[a+0],u=r[a+1],m=r[a+2],v=r[a+3];if(f!==v||l!==p||c!==u||h!==m){let g=l*p+c*u+h*m+f*v;g<0&&(p=-p,u=-u,m=-m,v=-v,g=-g);let x=1-o;if(g<.9995){let y=Math.acos(g),A=Math.sin(y);x=Math.sin(x*y)/A,o=Math.sin(o*y)/A,l=l*x+p*o,c=c*x+u*o,h=h*x+m*o,f=f*x+v*o}else{l=l*x+p*o,c=c*x+u*o,h=h*x+m*o,f=f*x+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],p=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*u-c*p,t[e+1]=l*m+h*p+c*f-o*u,t[e+2]=c*m+h*u+o*p-l*f,t[e+3]=h*m-o*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),p=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*u*m,this._y=c*u*f-p*h*m,this._z=c*h*m+p*u*f,this._w=c*h*f-p*u*m;break;case"YXZ":this._x=p*h*f+c*u*m,this._y=c*u*f-p*h*m,this._z=c*h*m-p*u*f,this._w=c*h*f+p*u*m;break;case"ZXY":this._x=p*h*f-c*u*m,this._y=c*u*f+p*h*m,this._z=c*h*m+p*u*f,this._w=c*h*f-p*u*m;break;case"ZYX":this._x=p*h*f-c*u*m,this._y=c*u*f+p*h*m,this._z=c*h*m-p*u*f,this._w=c*h*f+p*u*m;break;case"YZX":this._x=p*h*f+c*u*m,this._y=c*u*f+p*h*m,this._z=c*h*m-p*u*f,this._w=c*h*f-p*u*m;break;case"XZY":this._x=p*h*f-c*u*m,this._y=c*u*f-p*h*m,this._z=c*h*m+p*u*f,this._w=c*h*f+p*u*m;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ph=class ph{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ph.prototype.isVector3=!0;var B=ph,ec=new B,Qh=new jn,mh=class mh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],u=n[5],m=n[8],v=s[0],g=s[3],x=s[6],y=s[1],A=s[4],M=s[7],T=s[2],w=s[5],d=s[8];return r[0]=a*v+o*y+l*T,r[3]=a*g+o*A+l*w,r[6]=a*x+o*M+l*d,r[1]=c*v+h*y+f*T,r[4]=c*g+h*A+f*w,r[7]=c*x+h*M+f*d,r[2]=p*v+u*y+m*T,r[5]=p*g+u*A+m*w,r[8]=p*x+u*M+m*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,p=o*l-h*r,u=c*r-a*l,m=e*f+n*p+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=p*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nc.makeScale(t,e)),this}rotate(t){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mh.prototype.isMatrix3=!0;var ue=mh,nc=new ue,jh=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jf(){let i={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dr]:{primaries:t,whitePoint:n,transfer:Nr,toXYZ:jh,fromXYZ:tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:be,toXYZ:jh,fromXYZ:tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var ve=jf();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,To=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{As===void 0&&(As=$s("canvas")),As.width=t.width,As.height=t.height;let s=As.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=As}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$s("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tp=0,Qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ic(s[a].image)):r.push(ic(s[a]))}else r=ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?To.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var ep=0,sc=new B,He=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=on,a=fs,o=Gn,l=gn,c=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Xi(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $n:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $n:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Jc;He.DEFAULT_ANISOTROPY=1;var gh=class gh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],m=l[9],v=l[2],g=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(u+1)/2,T=(x+1)/2,w=(h+p)/4,d=(f+v)/4,b=(m+g)/4;return A>M&&A>T?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=d/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=d/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-v)/y,this.z=(p-h)/y,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gh.prototype.isVector4=!0;var Te=gh,Ao=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new He({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Ao{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fr=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qo=class Qo{constructor(t,e,n,s,r,a,o,l,c,h,f,p,u,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,p,u,m,v,g)}set(t,e,n,s,r,a,o,l,c,h,f,p,u,m,v,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=p,x[3]=u,x[7]=m,x[11]=v,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),a=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,m=c*h,v=c*f;e[0]=p+v*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,m=c*h,v=c*f;e[0]=p-v*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,u=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=p*c+v,e[1]=l*f,e[5]=v*c+p,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-p*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=p-v*f}else if(t.order==="XZY"){let p=a*l,u=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+v,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(np,t,ip)}lookAt(t,e,n){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Li.crossVectors(n,xn),Li.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Li.crossVectors(n,xn)),Li.normalize(),Da.crossVectors(xn,Li),s[0]=Li.x,s[4]=Da.x,s[8]=xn.x,s[1]=Li.y,s[5]=Da.y,s[9]=xn.y,s[2]=Li.z,s[6]=Da.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],u=n[13],m=n[2],v=n[6],g=n[10],x=n[14],y=n[3],A=n[7],M=n[11],T=n[15],w=s[0],d=s[4],b=s[8],P=s[12],I=s[1],N=s[5],k=s[9],F=s[13],z=s[2],Z=s[6],et=s[10],W=s[14],ct=s[3],it=s[7],ot=s[11],Nt=s[15];return r[0]=a*w+o*I+l*z+c*ct,r[4]=a*d+o*N+l*Z+c*it,r[8]=a*b+o*k+l*et+c*ot,r[12]=a*P+o*F+l*W+c*Nt,r[1]=h*w+f*I+p*z+u*ct,r[5]=h*d+f*N+p*Z+u*it,r[9]=h*b+f*k+p*et+u*ot,r[13]=h*P+f*F+p*W+u*Nt,r[2]=m*w+v*I+g*z+x*ct,r[6]=m*d+v*N+g*Z+x*it,r[10]=m*b+v*k+g*et+x*ot,r[14]=m*P+v*F+g*W+x*Nt,r[3]=y*w+A*I+M*z+T*ct,r[7]=y*d+A*N+M*Z+T*it,r[11]=y*b+A*k+M*et+T*ot,r[15]=y*P+A*F+M*W+T*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],m=t[3],v=t[7],g=t[11],x=t[15],y=l*u-c*p,A=o*u-c*f,M=o*p-l*f,T=a*u-c*h,w=a*p-l*h,d=a*f-o*h;return e*(v*y-g*A+x*M)-n*(m*y-g*T+x*w)+s*(m*A-v*T+x*d)-r*(m*M-v*w+g*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],m=t[12],v=t[13],g=t[14],x=t[15],y=e*o-n*a,A=e*l-s*a,M=e*c-r*a,T=n*l-s*o,w=n*c-r*o,d=s*c-r*l,b=h*v-f*m,P=h*g-p*m,I=h*x-u*m,N=f*g-p*v,k=f*x-u*v,F=p*x-u*g,z=y*F-A*k+M*N+T*I-w*P+d*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/z;return t[0]=(o*F-l*k+c*N)*Z,t[1]=(s*k-n*F-r*N)*Z,t[2]=(v*d-g*w+x*T)*Z,t[3]=(p*w-f*d-u*T)*Z,t[4]=(l*I-a*F-c*P)*Z,t[5]=(e*F-s*I+r*P)*Z,t[6]=(g*M-m*d-x*A)*Z,t[7]=(h*d-p*M+u*A)*Z,t[8]=(a*k-o*I+c*b)*Z,t[9]=(n*I-e*k-r*b)*Z,t[10]=(m*w-v*M+x*y)*Z,t[11]=(f*M-h*w-u*y)*Z,t[12]=(o*P-a*N-l*b)*Z,t[13]=(e*N-n*P+s*b)*Z,t[14]=(v*A-m*T-g*y)*Z,t[15]=(h*T-f*A+p*y)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,p=r*c,u=r*h,m=r*f,v=a*h,g=a*f,x=o*f,y=l*c,A=l*h,M=l*f,T=n.x,w=n.y,d=n.z;return s[0]=(1-(v+x))*T,s[1]=(u+M)*T,s[2]=(m-A)*T,s[3]=0,s[4]=(u-M)*w,s[5]=(1-(p+x))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(m+A)*d,s[9]=(g-y)*d,s[10]=(1-(p+v))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),l=Rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,h=1/o,f=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=f,Ln.elements[9]*=f,Ln.elements[10]*=f,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=En,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),u=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===En)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Js)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=En,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),u=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===En)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Js)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Qo.prototype.isMatrix4=!0;var we=Qo,Rs=new B,Ln=new we,np=new B(0,0,0),ip=new B(1,1,1),Li=new B,Da=new B,xn=new B,eu=new we,nu=new jn,ti=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nu.setFromEuler(this),this.setFromQuaternion(nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sp=0,iu=new B,Cs=new jn,fi=new we,Na=new B,yr=new B,rp=new B,ap=new jn,su=new B(1,0,0),ru=new B(0,1,0),au=new B(0,0,1),ou={type:"added"},op={type:"removed"},Is={type:"childadded",child:null},rc={type:"childremoved",child:null},ac=!0,oc=!0,De=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new ti,n=new jn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new ue}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=ac,this.matrixWorldAutoUpdate=oc,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(su,t)}rotateY(t){return this.rotateOnAxis(ru,t)}rotateZ(t){return this.rotateOnAxis(au,t)}translateOnAxis(t,e){return iu.copy(t).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(su,t)}translateY(t){return this.translateOnAxis(ru,t)}translateZ(t){return this.translateOnAxis(au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Na.copy(t):Na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(yr,Na,this.up):fi.lookAt(Na,yr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(fi),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),Is.child=t,this.dispatchEvent(Is),Is.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(op),rc.child=t,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc=t}};De.DEFAULT_UP=new B(0,1,0);var Le=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},lp={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),x=this._getHandJoint(c,v);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&p>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Qf(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=lc(a,r,t+1/3),this.g=lc(a,r,t),this.b=lc(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return ve.workingToColorSpace(en.copy(this),t),Math.round(_e(en.r*255,0,255))*65536+Math.round(_e(en.g*255,0,255))*256+Math.round(_e(en.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Fe){ve.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(Ki),Dn.s===0&&(Dn.h=Ki.h),Ki.s===0&&(Ki.h=Dn.h);let n=tc(Dn.h,Ki.h,e),s=tc(Dn.s,Ki.s,e),r=tc(Dn.l,Ki.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new jt;jt.NAMES=Sd;var Br=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ns=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new B,pi=new B,cc=new B,mi=new B,Ps=new B,Ls=new B,lu=new B,hc=new B,uc=new B,dc=new B,fc=new Te,pc=new Te,mc=new Te,tr=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),pi.subVectors(n,e),cc.subVectors(t,e);let a=Nn.dot(Nn),o=Nn.dot(pi),l=Nn.dot(cc),c=pi.dot(pi),h=pi.dot(cc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-o*h)*p,m=(a*h-o*l)*p;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return fc.setScalar(0),pc.setScalar(0),mc.setScalar(0),fc.fromBufferAttribute(t,e),pc.fromBufferAttribute(t,n),mc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fc,r.x),a.addScaledVector(pc,r.y),a.addScaledVector(mc,r.z),a}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),pi.subVectors(t,e),Nn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Nn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ps.subVectors(s,n),Ls.subVectors(r,n),hc.subVectors(t,n);let l=Ps.dot(hc),c=Ls.dot(hc);if(l<=0&&c<=0)return e.copy(n);uc.subVectors(t,s);let h=Ps.dot(uc),f=Ls.dot(uc);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ps,a);dc.subVectors(t,r);let u=Ps.dot(dc),m=Ls.dot(dc);if(m>=0&&u<=m)return e.copy(r);let v=u*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ls,o);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return lu.subVectors(r,s),o=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(lu,o);let x=1/(g+v+p);return a=v*x,o=p*x,e.copy(n).addScaledVector(Ps,a).addScaledVector(Ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ei=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(t.matrixWorld),this.union(Ua)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Mr),Fa.subVectors(this.max,Mr),Ds.subVectors(t.a,Mr),Ns.subVectors(t.b,Mr),Us.subVectors(t.c,Mr),!gc(cp,Ds,Ns,Us,Fa)))return!1;Di.subVectors(Ns,Ds),Ni.subVectors(Us,Ns),Qi.subVectors(Ds,Us);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-Qi.z,Qi.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,Qi.z,0,-Qi.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-Qi.y,Qi.x,0];return gc(e,Ds,Ns,Us,Fa)?(Oa.crossVectors(Di,Ni),e=[Oa.x,Oa.y,Oa.z],gc(e,Ds,Ns,Us,Fa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new B,new B,new B,new B,new B,new B,new B,new B],Un=new B,Ua=new ei,Ds=new B,Ns=new B,Us=new B,Di=new B,Ni=new B,Qi=new B,Mr=new B,Fa=new B,Oa=new B,ji=new B,cp=[1,0,0,0,1,0,0,0,1];function gc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ji.fromArray(i,r);let o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ke=new B,Ba=new Rt,hp=0,Re=class extends Qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=t!==void 0?zl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Md(t,this.array)}};var is=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ss=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},up=new ei,Sr=new B,xc=new B,vi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):up.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(xc)),this.expandByPoint(Sr.copy(t.center).sub(xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dp=0,wn=new we,_c=new De,Fs=new B,_n=new ei,br=new ei,Yn=new B,za=new B,ka=new B,Se=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jf(t)?ss:is)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return _c.lookAt(t),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(za.addVectors(this.boundingBox.min,_n.min),ka.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(za),this.boundingBox.expandByPoint(ka)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];br.setFromBufferAttribute(o),this.morphTargetsRelative?(za.addVectors(_n.min,br.min),ka.addVectors(_n.max,br.max),_n.expandByPoint(za),_n.expandByPoint(ka)):(_n.expandByPoint(br.min),_n.expandByPoint(br.max))}_n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yn.fromBufferAttribute(o,c),l&&(Fs.fromBufferAttribute(t,c),Yn.add(Fs)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Re(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new B,l[P]=new B;let h=new B,f=new B,p=new B,u=new Rt,m=new Rt,v=new Rt,g=new B,x=new B;function y(P,I,N){c[P]=c[I]=c[N]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,I),p.fromBufferAttribute(n,N),u.fromBufferAttribute(r,P),m.fromBufferAttribute(r,I),v.fromBufferAttribute(r,N),f.sub(h),p.sub(h),m.sub(u),v.sub(u);let k=1/(m.x*v.y-v.x*m.y);isFinite(k)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(p,-m.y).multiplyScalar(k),x.copy(p).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(k),o[P].add(g),o[I].add(g),o[N].add(g),l[P].add(x),l[I].add(x),l[N].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let P=0,I=A.length;P<I;++P){let N=A[P],k=N.start,F=N.count;for(let z=k,Z=Math.min(t.count,k+F);z<Z;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new B,T=new B,w=new B,d=new B;function b(P){w.fromBufferAttribute(s,P),d.copy(w);let I=o[P];M.copy(I),M.sub(w.multiplyScalar(w.dot(I))).normalize(),M.lengthSq()===0&&(Math.abs(d.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(d,M).normalize()),T.crossVectors(d,I);let k=T.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,k)}for(let P=0,I=n.count;P<I;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let p=0,u=t.count;p<u;p+=3){let m=t.getX(p+0),v=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),u=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let x=0;x<h;x++)p[m++]=c[u++]}return new Re(p,h,f)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ah,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var rn=new B,er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?zl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Md(t,this.data.array)}},vc=new B,fp=new B,pp=new ue,Fn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vc.subVectors(n,e).cross(fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pp.getNormalMatrix(t),s=this.coplanarPoint(vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mp=0,On=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=lr,this.side=We,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Gc,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bn=class extends On{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Os,wr=new B,Bs=new B,zs=new B,ks=new Rt,Er=new Rt,bd=new we,Ha=new B,Tr=new B,Ga=new B,hu=new Rt,yc=new Rt,uu=new Rt,ni=class extends De{constructor(t=new Bn){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zr(e,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new er(n,3,0,!1)),Os.setAttribute("uv",new er(n,2,3,!1))}this.geometry=Os,this.material=t,this.center=new Rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ae('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),bd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-zs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Va(Ha.set(-.5,-.5,0),zs,a,Bs,s,r),Va(Tr.set(.5,-.5,0),zs,a,Bs,s,r),Va(Ga.set(.5,.5,0),zs,a,Bs,s,r),hu.set(0,0),yc.set(1,0),uu.set(1,1);let o=t.ray.intersectTriangle(Ha,Tr,Ga,!1,wr);if(o===null&&(Va(Tr.set(-.5,.5,0),zs,a,Bs,s,r),yc.set(0,1),o=t.ray.intersectTriangle(Ha,Ga,Tr,!1,wr),o===null))return;let l=t.ray.origin.distanceTo(wr);l<t.near||l>t.far||e.push({distance:l,point:wr.clone(),uv:tr.getInterpolation(wr,Ha,Tr,Ga,hu,yc,uu,new Rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Va(i,t,e,n,s,r){ks.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Er.x=r*ks.x-s*ks.y,Er.y=s*ks.x+r*ks.y):Er.copy(ks),i.copy(t),i.x+=Er.x,i.y+=Er.y,i.applyMatrix4(bd)}var xi=new B,Mc=new B,Wa=new B,Xa=new B,kr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mc.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Xa.copy(this.origin).sub(Mc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wa),o=Xa.dot(this.direction),l=-Xa.dot(Wa),c=Xa.lengthSq(),h=Math.abs(1-a*a),f,p,u,m;if(h>0)if(f=a*l-o,p=a*o-l,m=r*h,f>=0)if(p>=-m)if(p<=m){let v=1/h;f*=v,p*=v,u=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p<=-m?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=m?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Mc).addScaledVector(Wa,p),u}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,p=t.y-a.y,u=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,x=n.x-a.x,y=n.y-a.y,A=n.z-a.z,M=Math.abs(l),T=Math.abs(c),w=Math.abs(h),d,b,P,I,N,k,F,z,Z,et,W,ct;if(M>=T&&M>=w?(P=l,k=f,Z=m,ct=x,l>=0?(d=c,b=h,I=p,N=u,F=v,z=g,et=y,W=A):(d=h,b=c,I=u,N=p,F=g,z=v,et=A,W=y)):T>=w?(P=c,k=p,Z=v,ct=y,c>=0?(d=h,b=l,I=u,N=f,F=g,z=m,et=A,W=x):(d=l,b=h,I=f,N=u,F=m,z=g,et=x,W=A)):(P=h,k=u,Z=g,ct=A,h>=0?(d=l,b=c,I=f,N=p,F=m,z=v,et=x,W=y):(d=c,b=l,I=p,N=f,F=v,z=m,et=y,W=x)),P===0)return null;let it=d/P,ot=b/P,Nt=1/P,Ut=I-it*k,ce=N-ot*k,J=F-it*Z,yt=z-ot*Z,zt=et-it*ct,Gt=W-ot*ct,$=zt*yt-Gt*J,ne=Ut*Gt-ce*zt,Ee=J*ce-yt*Ut;if(s){if($<0||ne<0||Ee<0)return null}else if(($<0||ne<0||Ee<0)&&($>0||ne>0||Ee>0))return null;let H=$+ne+Ee;if(H===0)return null;let G=Nt*($*k+ne*Z+Ee*ct);return(H>0?G<0:G>0)?null:this.at(G/H,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class extends On{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},du=new we,ts=new kr,qa=new vi,fu=new B,Ya=new B,Za=new B,Ja=new B,pu=new B,mu=new B,gu=new B,$a=new Rt,Ka=new Rt,Qa=new Rt,Sc=new Te,ja=new Te,xu=new B,to=new B,ee=class extends De{constructor(t=new Se,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ja.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Sc.fromBufferAttribute(a[c],e),o?ja.addScaledVector(Sc,f):ja.addScaledVector(Sc.sub(n),f))}n.add(ja)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(qa.containsPoint(ts.origin)===!1&&(ts.intersectSphere(qa,fu)===null||ts.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(du.copy(r).invert(),ts.copy(t.ray).applyMatrix4(du),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=p.length;m<v;m++){let g=p[m],x=a[g.materialIndex],y=Math.max(g.start,u.start),A=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let M=y,T=A;M<T;M+=3){let w=o.getX(M),d=o.getX(M+1),b=o.getX(M+2);s=eo(this,x,t,n,c,h,f,w,d,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let g=m,x=v;g<x;g+=3){let y=o.getX(g),A=o.getX(g+1),M=o.getX(g+2);s=eo(this,a,t,n,c,h,f,y,A,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=p.length;m<v;m++){let g=p[m],x=a[g.materialIndex],y=Math.max(g.start,u.start),A=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let M=y,T=A;M<T;M+=3){let w=M,d=M+1,b=M+2;s=eo(this,x,t,n,c,h,f,w,d,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let g=m,x=v;g<x;g+=3){let y=g,A=g+1,M=g+2;s=eo(this,a,t,n,c,h,f,y,A,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function gp(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===We,o),l===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(to);return c<e.near||c>e.far?null:{distance:c,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ya),i.getVertexAttribute("position",l,Za),i.getVertexAttribute("position",c,Ja);let h=gp(i,t,e,n,Ya,Za,Ja,xu);if(h){let f=new B;tr.getBarycoord(xu,Ya,Za,Ja,f),s&&(i.getVertexAttribute("uv",o,$a),i.getVertexAttribute("uv",l,Ka),i.getVertexAttribute("uv",c,Qa),h.uv=new Rt().addScaledVector($a,f.x).addScaledVector(Ka,f.y).addScaledVector(Qa,f.z)),r&&(i.getVertexAttribute("uv1",o,$a),i.getVertexAttribute("uv1",l,Ka),i.getVertexAttribute("uv1",c,Qa),h.uv1=new Rt().addScaledVector($a,f.x).addScaledVector(Ka,f.y).addScaledVector(Qa,f.z)),a&&(i.getVertexAttribute("normal",o,pu),i.getVertexAttribute("normal",l,mu),i.getVertexAttribute("normal",c,gu),h.normal=new B().addScaledVector(pu,f.x).addScaledVector(mu,f.y).addScaledVector(gu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new B,materialIndex:0};tr.getNormal(Ya,Za,Ja,p.normal),h.face=p,h.barycoord=f}return h}var Hr=class extends He{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ue,h=Ue,f,p){super(null,a,o,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nr=class extends Re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hs=new we,_u=new we,no=[],vu=new ei,xp=new we,Ar=new ee,Rr=new vi,yn=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),vu.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),Rr.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),t.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),_u.multiplyMatrices(n,Hs),Ar.matrixWorld=_u,Ar.raycast(t,no);for(let a=0,o=no.length;a<o;a++){let l=no[a];l.instanceId=r,l.object=this,e.push(l)}no.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(s*this.count),s,this.count,sl,cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},es=new vi,_p=new Rt(.5,.5),io=new B,Fi=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],m=r[8],v=r[9],g=r[10],x=r[11],y=r[12],A=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,x-m,T-y).normalize(),s[1].setComponents(c+a,u+h,x+m,T+y).normalize(),s[2].setComponents(c+o,u+f,x+v,T+A).normalize(),s[3].setComponents(c-o,u-f,x-v,T-A).normalize(),n)s[4].setComponents(l,p,g,M).normalize(),s[5].setComponents(c-l,u-p,x-g,T-M).normalize();else if(s[4].setComponents(c-l,u-p,x-g,T-M).normalize(),e===En)s[5].setComponents(c+l,u+p,x+g,T+M).normalize();else if(e===Js)s[5].setComponents(l,p,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);let e=_p.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(io.x=s.normal.x>0?t.max.x:t.min.x,io.y=s.normal.y>0?t.max.y:t.min.y,io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yu=new we,Co=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fi),n[s].setFromProjectionMatrix(yu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Oi=class extends On{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mu=new we,Pc=new kr,so=new vi,ro=new B,rs=class extends De{constructor(t=new Se,e=new Oi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,t.ray.intersectsSphere(so)===!1)return;Mu.copy(s).invert(),Pc.copy(t.ray).applyMatrix4(Mu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=p,v=u;m<v;m++){let g=c.getX(m);ro.fromBufferAttribute(f,g),Su(ro,g,l,s,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let m=p,v=u;m<v;m++)ro.fromBufferAttribute(f,m),Su(ro,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Su(i,t,e,n,s,r,a){let o=Pc.distanceSqToPoint(i);if(o<e){let l=new B;Pc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Gr=class extends He{constructor(t=[],e=Si,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},as=class extends He{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends He{constructor(t,e,n=kn,s,r,a,o=Ue,l=Ue,c,h=Kn,f=1){if(h!==Kn&&h!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vr=class extends yi{constructor(t,e=kn,n=Si,s,r,a=Ue,o=Ue,l,c=Kn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wr=class extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bi=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],p=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(f,2));function m(v,g,x,y,A,M,T,w,d,b,P){let I=M/d,N=T/b,k=M/2,F=T/2,z=w/2,Z=d+1,et=b+1,W=0,ct=0,it=new B;for(let ot=0;ot<et;ot++){let Nt=ot*N-F;for(let Ut=0;Ut<Z;Ut++){let ce=Ut*I-k;it[v]=ce*y,it[g]=Nt*A,it[x]=z,c.push(it.x,it.y,it.z),it[v]=0,it[g]=0,it[x]=w>0?1:-1,h.push(it.x,it.y,it.z),f.push(Ut/d),f.push(1-ot/b),W+=1}}for(let ot=0;ot<b;ot++)for(let Nt=0;Nt<d;Nt++){let Ut=p+Nt+Z*ot,ce=p+Nt+Z*(ot+1),J=p+(Nt+1)+Z*(ot+1),yt=p+(Nt+1)+Z*ot;l.push(Ut,ce,yt),l.push(ce,J,yt),ct+=6}o.addGroup(u,ct,P),u+=ct,p+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mi=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new Rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},An=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],m=0,v=[],g=n/2,x=0;y(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(p,3)),this.setAttribute("uv",new ie(u,2));function y(){let M=new B,T=new B,w=0,d=(e-t)/n;for(let b=0;b<=r;b++){let P=[],I=b/r,N=I*(e-t)+t;for(let k=0;k<=s;k++){let F=k/s,z=F*l+o,Z=Math.sin(z),et=Math.cos(z);T.x=N*Z,T.y=-I*n+g,T.z=N*et,f.push(T.x,T.y,T.z),M.set(Z,d,et).normalize(),p.push(M.x,M.y,M.z),u.push(F,1-I),P.push(m++)}v.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let I=v[P][b],N=v[P+1][b],k=v[P+1][b+1],F=v[P][b+1];(t>0||P!==0)&&(h.push(I,N,F),w+=3),(e>0||P!==r-1)&&(h.push(N,k,F),w+=3)}c.addGroup(x,w,0),x+=w}function A(M){let T=m,w=new Rt,d=new B,b=0,P=M===!0?t:e,I=M===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,g*I,0),p.push(0,I,0),u.push(.5,.5),m++;let N=m;for(let k=0;k<=s;k++){let z=k/s*l+o,Z=Math.cos(z),et=Math.sin(z);d.x=P*et,d.y=g*I,d.z=P*Z,f.push(d.x,d.y,d.z),p.push(0,I,0),w.x=Z*.5+.5,w.y=et*.5*I+.5,u.push(w.x,w.y),m++}for(let k=0;k<s;k++){let F=T+k,z=N+k;M===!0?h.push(z,z+1,F):h.push(z+1,z,F),b+=3}c.addGroup(x,b,M===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zn=class i extends An{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Io=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let A=new B,M=new B,T=new B;for(let w=0;w<e.length;w+=3)u(e[w+0],A),u(e[w+1],M),u(e[w+2],T),l(A,M,T,y)}function l(y,A,M,T){let w=T+1,d=[];for(let b=0;b<=w;b++){d[b]=[];let P=y.clone().lerp(M,b/w),I=A.clone().lerp(M,b/w),N=w-b;for(let k=0;k<=N;k++)k===0&&b===w?d[b][k]=P:d[b][k]=P.clone().lerp(I,k/N)}for(let b=0;b<w;b++)for(let P=0;P<2*(w-b)-1;P++){let I=Math.floor(P/2);P%2===0?(p(d[b][I+1]),p(d[b+1][I]),p(d[b][I])):(p(d[b][I+1]),p(d[b+1][I+1]),p(d[b+1][I]))}}function c(y){let A=new B;for(let M=0;M<r.length;M+=3)A.x=r[M+0],A.y=r[M+1],A.z=r[M+2],A.normalize().multiplyScalar(y),r[M+0]=A.x,r[M+1]=A.y,r[M+2]=A.z}function h(){let y=new B;for(let A=0;A<r.length;A+=3){y.x=r[A+0],y.y=r[A+1],y.z=r[A+2];let M=g(y)/2/Math.PI+.5,T=x(y)/Math.PI+.5;a.push(M,1-T)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){let A=a[y+0],M=a[y+2],T=a[y+4],w=Math.max(A,M,T),d=Math.min(A,M,T);w>.9&&d<.1&&(A<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function u(y,A){let M=y*3;A.x=t[M+0],A.y=t[M+1],A.z=t[M+2]}function m(){let y=new B,A=new B,M=new B,T=new B,w=new Rt,d=new Rt,b=new Rt;for(let P=0,I=0;P<r.length;P+=9,I+=6){y.set(r[P+0],r[P+1],r[P+2]),A.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),w.set(a[I+0],a[I+1]),d.set(a[I+2],a[I+3]),b.set(a[I+4],a[I+5]),T.copy(y).add(A).add(M).divideScalar(3);let N=g(T);v(w,I+0,y,N),v(d,I+2,A,N),v(b,I+4,M,N)}}function v(y,A,M,T){T<0&&y.x===1&&(a[A]=y.x-1),M.x===0&&M.z===0&&(a[A]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,u=(a-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Rt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new we;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(_e(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(_e(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*f+this.aX,c=p*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Po=class extends ir{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,u*=h,s(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var bu=new B,wu=new B,bc=new lh,wc=new lh,Ec=new lh,Lo=class extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),c=wu);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),bc.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,m,v,g),wc.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,m,v,g),Ec.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),wc.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Ec.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(bc.calc(l),wc.calc(l),Ec.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Eu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function vp(i,t){let e=1-i;return e*e*t}function yp(i,t){return 2*(1-i)*i*t}function Mp(i,t){return i*i*t}function Ir(i,t,e,n){return vp(i,t)+yp(i,e)+Mp(i,n)}function Sp(i,t){let e=1-i;return e*e*e*t}function bp(i,t){let e=1-i;return 3*e*e*i*t}function wp(i,t){return 3*(1-i)*i*i*t}function Ep(i,t){return i*i*i*t}function Pr(i,t,e,n,s){return Sp(i,t)+bp(i,e)+wp(i,n)+Ep(i,s)}var Xr=class extends Mn{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(t,s.x,r.x,a.x,o.x),Pr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Do=class extends Mn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(t,s.x,r.x,a.x,o.x),Pr(t,s.y,r.y,a.y,o.y),Pr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qr=class extends Mn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends Mn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends Mn{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ir(t,s.x,r.x,a.x),Ir(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Mn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ir(t,s.x,r.x,a.x),Ir(t,s.y,r.y,a.y),Ir(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Eu(o,l.x,c.x,h.x,f.x),Eu(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},Tu=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:Lo,CubicBezierCurve:Xr,CubicBezierCurve3:Do,EllipseCurve:ir,LineCurve:qr,LineCurve3:No,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:Uo,SplineCurve:Zr}),Fo=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Tu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Jr=class extends Fo{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qr(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Yr(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Xr(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s),new Rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Zr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ir(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zi=class extends Jr{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Jr().fromJSON(s))}return this}};function Tp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Pp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let p=e;p<s;p+=e){let u=i[p],m=i[p+1];u<o&&(o=u),m<l&&(l=m),u>h&&(h=u),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return $r(r,a,e,o,l,c,0),a}function wd(i,t,e,n,s){let r;if(s===Gp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Au(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Au(a/n|0,i[a],i[a+1],r);return r&&sr(r,r.next)&&(Qr(r),r=r.next),r}function os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $r(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Fp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Rp(i,n,s,r):Ap(i)){t.push(l.i,i.i,c.i),Qr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Cp(os(i),t),$r(i,t,e,n,s,r,2)):a===2&&Ip(i,t,e,n,s,r):$r(os(i),t,e,n,s,r,1);break}}}function Ap(i){let t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),p=Math.max(s,r,a),u=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=p&&m.y>=f&&m.y<=u&&Cr(s,o,r,l,a,c,m.x,m.y)&&Ne(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Rp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ne(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,p=a.y,u=Math.min(o,l,c),m=Math.min(h,f,p),v=Math.max(o,l,c),g=Math.max(h,f,p),x=Lc(u,m,t,e,n),y=Lc(v,g,t,e,n),A=i.prevZ,M=i.nextZ;for(;A&&A.z>=x&&M&&M.z<=y;){if(A.x>=u&&A.x<=v&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&Cr(o,h,l,f,c,p,A.x,A.y)&&Ne(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=u&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Cr(o,h,l,f,c,p,M.x,M.y)&&Ne(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=x;){if(A.x>=u&&A.x<=v&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&Cr(o,h,l,f,c,p,A.x,A.y)&&Ne(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=y;){if(M.x>=u&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Cr(o,h,l,f,c,p,M.x,M.y)&&Ne(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Cp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!sr(n,s)&&Td(n,e,e.next,s)&&Kr(n,s)&&Kr(s,n)&&(t.push(n.i,e.i,s.i),Qr(e),Qr(e.next),e=i=s),e=e.next}while(e!==i);return os(e)}function Ip(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zp(a,o)){let l=Ad(a,o);a=os(a,a.next),l=os(l,l.next),$r(a,t,e,n,s,r,0),$r(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Pp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=wd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bp(c))}s.sort(Lp);for(let r=0;r<s.length;r++)e=Dp(s[r],e);return e}function Lp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Dp(i,t){let e=Np(i,t);if(!e)return t;let n=Ad(e,i);return os(n,n.next),os(e,e.next)}function Np(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(sr(i,e))return e;do{if(sr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ed(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Kr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Up(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Up(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function Fp(i,t,e,n){let s=i;do s.z===0&&(s.z=Lc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Op(s)}function Op(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Lc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ed(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Cr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ed(i,t,e,n,s,r,a,o)}function zp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!kp(i,t)&&(Kr(i,t)&&Kr(t,i)&&Hp(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||sr(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function sr(i,t){return i.x===t.x&&i.y===t.y}function Td(i,t,e,n){let s=oo(Ne(i,t,e)),r=oo(Ne(i,t,n)),a=oo(Ne(e,n,i)),o=oo(Ne(e,n,t));return!!(s!==r&&a!==o||s===0&&ao(i,e,t)||r===0&&ao(i,n,t)||a===0&&ao(e,i,n)||o===0&&ao(e,t,n))}function ao(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function oo(i){return i>0?1:i<0?-1:0}function kp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Td(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Kr(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function Hp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ad(i,t){let e=Dc(i.i,i.x,i.y),n=Dc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Au(i,t,e,n){let s=Dc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Nc=class{static triangulate(t,e,n=2){return Tp(t,e,n)}},Ys=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ru(t),Cu(n,t);let a=t.length;e.forEach(Ru);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Cu(n,e[l]);let o=Nc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ru(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Cu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var jr=class i extends Io{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ln=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,p=e/l,u=[],m=[],v=[],g=[];for(let x=0;x<h;x++){let y=x*p-a;for(let A=0;A<c;A++){let M=A*f-r;m.push(M,-y,0),v.push(0,0,1),g.push(A/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let A=y+c*x,M=y+c*(x+1),T=y+1+c*(x+1),w=y+1+c*x;u.push(A,M,w),u.push(M,T,w)}this.setIndex(u),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ls=class i extends Se{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,p=(e-t)/s,u=new B,m=new Rt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let x=r+g/n*a;u.x=f*Math.cos(x),u.y=f*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=p}for(let v=0;v<s;v++){let g=v*(n+1);for(let x=0;x<n;x++){let y=x+g,A=y,M=y+n+1,T=y+n+2,w=y+1;o.push(A,M,w),o.push(M,T,w)}}this.setIndex(o),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},cs=class i extends Se{constructor(t=new zi([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(r,3)),this.setAttribute("uv",new ie(a,2));function c(h){let f=s.length/3,p=h.extractPoints(e),u=p.shape,m=p.holes;Ys.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,x=m.length;g<x;g++){let y=m[g];Ys.isClockWise(y)===!0&&(m[g]=y.reverse())}let v=Ys.triangulateShape(u,m);for(let g=0,x=m.length;g<x;g++){let y=m[g];u=u.concat(y)}for(let g=0,x=u.length;g<x;g++){let y=u[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,x=v.length;g<x;g++){let y=v[g],A=y[0]+f,M=y[1]+f,T=y[2]+f;n.push(A,M,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Vp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Vp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Je=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new B,p=new B,u=[],m=[],v=[],g=[];for(let x=0;x<=n;x++){let y=[],A=x/n,M=a+A*o,T=t*Math.cos(M),w=Math.sqrt(t*t-T*T),d=0;x===0&&a===0?d=.5/e:x===n&&l===Math.PI&&(d=-.5/e);for(let b=0;b<=e;b++){let P=b/e,I=s+P*r;f.x=-w*Math.cos(I),f.y=T,f.z=w*Math.sin(I),m.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),g.push(P+d,1-A),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let A=h[x][y+1],M=h[x][y],T=h[x+1][y],w=h[x+1][y+1];(x!==0||a>0)&&u.push(A,M,w),(x!==n-1||l<Math.PI)&&u.push(M,T,w)}this.setIndex(u),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Iu(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Iu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=ms(i[e]);for(let s in n)t[s]=n[s]}return t}function Iu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ch(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Rd={clone:ms,merge:nn},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends On{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oo=class extends ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ce=class extends On{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mn=class extends Ce{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var si=class extends On{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bo=class extends On{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zo=class extends On{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cc:r=t,o=2*e-n;break;case Ic:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cc:a=t,l=2*n-e;break;case Ic:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,x=-p*g+2*p*v-p*m,y=(1+p)*g+(-1.5-2*p)*v+(-.5+p)*m+1,A=(-1-u)*g+(1.5+u)*v+.5*m,M=u*g-u*v;for(let T=0;T!==o;++T)r[T]=x*a[h+T]+y*a[c+T]+A*a[l+T]+M*a[f+T];return r}},Ho=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*h;return r}},Go=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vo=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}let p=o*2,u=t-1;for(let m=0;m!==o;++m){let v=a[c+m],g=a[l+m],x=u*p+m*2,y=f[x],A=f[x+1],M=t*p+m*2,T=h[M],w=h[M+1],d=Zp(n,e,y,T,s);r[m]=Cd(d,v,A,w,g)}return r}};function Cd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Yp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Zp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Cd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Yp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gs(e,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gs(t.times,Array),values:Gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),lo(t.settings)&&(n.settings={inTangents:Gs(t.settings.inTangents,Array),outTangents:Gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Lr:e=this.InterpolantFactoryMethodDiscrete;break;case wo:e=this.InterpolantFactoryMethodLinear;break;case fo:e=this.InterpolantFactoryMethodSmooth;break;case Ac:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return le("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return Ac}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;lo(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;lo(this.settings)&&(Lu(this.settings.inTangents,t),Lu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ae("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ae("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Kf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ae("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,p=f-n,u=f+n;for(let m=0;m!==n;++m){let v=e[f+m];if(v!==e[p+m]||v!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Lu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=wo;var Hi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Lr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Wo.prototype.ValueTypeName="color";var Xo=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="number";var qo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)jn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ta=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Lr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="vector";var mo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Du(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Du(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Du(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Zo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Id=new Zo,rr=class{constructor(t){this.manager=t!==void 0?t:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=new WeakMap,Jo=class extends rr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=mo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Vs.get(a);f===void 0&&(f=[],Vs.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=$s("img");function l(){h(),e&&e(this);let f=Vs.get(this)||[];for(let p=0;p<f.length;p++){let u=f[p];u.onLoad&&u.onLoad(this)}Vs.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),mo.remove(`image:${t}`);let p=Vs.get(this)||[];for(let u=0;u<p.length;u++){let m=p[u];m.onError&&m.onError(f)}Vs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),mo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ea=class extends rr{constructor(t){super(t)}load(t,e,n,s){let r=new He,a=new Jo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},na=class extends De{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ia=class extends na{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tc=new we,Nu=new B,Uu=new B,$o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nu),Uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Js||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},co=new B,ho=new jn,Zn=new B,sa=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(co,ho,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(co,ho,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,Zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ui=new B,Fu=new Rt,Ou=new Rt,an=class extends sa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Fu,Ou),e.subVectors(Ou,Fu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ra=class extends sa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uc=class extends $o{constructor(){super(new ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},aa=class extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Uc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ws=-90,Xs=1,ar=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new an(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let a=new an(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let o=new an(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let l=new an(Ws,Xs,t,e);l.layers=this.layers,this.add(l);let c=new an(Ws,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ko=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hh="\\[\\]\\.:\\/",Jp=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",$p="[^"+hh.replace("\\.","")+"]",Kp=/((?:WC+[\/:])*)/.source.replace("WC",uh),Qp=/(WCOD+)?/.source.replace("WCOD",$p),jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),em=new RegExp("^"+Kp+Qp+jp+tm+"$"),nm=["material","materials","bones","map"],uo=["__proto__","constructor","prototype"],Fc=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jp,"")}static parseTrackName(t){let e=em.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(uo.includes(n)||uo.includes(e.objectIndex)||uo.includes(s)||uo.includes(r)){ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Fc;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mv=new Float32Array(1);var xh=class xh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};xh.prototype.isMatrix2=!0;var Oc=xh;function dh(i,t,e,n){let s=im(n);switch(e){case eh:return i*t;case sl:return i*t/s.components*s.byteLength;case rl:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case al:return i*t*2/s.components*s.byteLength;case nh:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case ol:return i*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:case ul:return Math.max(i,16)*Math.max(t,8)/4;case ll:case hl:return Math.max(i,8)*Math.max(t,8)/2;case dl:case fl:case ml:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pl:case pa:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ll:case Dl:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ul:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ma:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function im(i){switch(i){case gn:case Kc:return{byteLength:1,components:1};case cr:case Qc:case Hn:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case kn:case el:case cn:return{byteLength:4,components:1};case jc:case th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cm(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,p=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let f=c.array,p=c.updateRanges;if(i.bindBuffer(h,l),p.length===0)i.bufferSubData(h,0,f);else{p.sort(s);let u=0;for(let m=1;m<p.length;m++){let v=p[u],g=p[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++u,p[u]=g)}p.length=u+1;for(let m=0,v=p.length;m<v;m++){let g=p[m];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_m=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,wm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,e0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,o0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,l0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,T0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Z0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,j0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ig=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,xg=`#define DISTANCE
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
}`,_g=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,wg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,Tg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define NORMAL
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
}`,Ig=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pg=`#define PHONG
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
}`,Lg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Dg=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Ug=`#define TOON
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
}`,Fg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Og=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,kg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Hg=`uniform float rotation;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:dm,alphamap_pars_fragment:fm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:xm,batching_pars_vertex:_m,batching_vertex:vm,begin_vertex:ym,beginnormal_vertex:Mm,bsdfs:Sm,iridescence_fragment:bm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Rm,color_fragment:Cm,color_pars_fragment:Im,color_pars_vertex:Pm,color_vertex:Lm,common:Dm,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Um,displacementmap_vertex:Fm,emissivemap_fragment:Om,emissivemap_pars_fragment:Bm,colorspace_fragment:zm,colorspace_pars_fragment:km,envmap_fragment:Hm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Vm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:e0,envmap_vertex:Xm,fog_vertex:qm,fog_pars_vertex:Ym,fog_fragment:Zm,fog_pars_fragment:Jm,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Km,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:jm,lights_pars_begin:t0,lights_toon_fragment:n0,lights_toon_pars_fragment:i0,lights_phong_fragment:s0,lights_phong_pars_fragment:r0,lights_physical_fragment:a0,lights_physical_pars_fragment:o0,lights_fragment_begin:l0,lights_fragment_maps:c0,lights_fragment_end:h0,lightprobes_pars_fragment:u0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:x0,map_particle_fragment:_0,map_particle_pars_fragment:v0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:M0,morphinstance_vertex:S0,morphcolor_vertex:b0,morphnormal_vertex:w0,morphtarget_pars_vertex:E0,morphtarget_vertex:T0,normal_fragment_begin:A0,normal_fragment_maps:R0,normal_pars_fragment:C0,normal_pars_vertex:I0,normal_vertex:P0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:z0,project_vertex:k0,dithering_fragment:H0,dithering_pars_fragment:G0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:Z0,skinbase_vertex:J0,skinning_pars_vertex:$0,skinning_vertex:K0,skinnormal_vertex:Q0,specularmap_fragment:j0,specularmap_pars_fragment:tg,tonemapping_fragment:eg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:sg,uv_pars_fragment:rg,uv_pars_vertex:ag,uv_vertex:og,worldpos_vertex:lg,background_vert:cg,background_frag:hg,backgroundCube_vert:ug,backgroundCube_frag:dg,cube_vert:fg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distance_vert:xg,distance_frag:_g,equirect_vert:vg,equirect_frag:yg,linedashed_vert:Mg,linedashed_frag:Sg,meshbasic_vert:bg,meshbasic_frag:wg,meshlambert_vert:Eg,meshlambert_frag:Tg,meshmatcap_vert:Ag,meshmatcap_frag:Rg,meshnormal_vert:Cg,meshnormal_frag:Ig,meshphong_vert:Pg,meshphong_frag:Lg,meshphysical_vert:Dg,meshphysical_frag:Ng,meshtoon_vert:Ug,meshtoon_frag:Fg,points_vert:Og,points_frag:Bg,shadow_vert:zg,shadow_frag:kg,sprite_vert:Hg,sprite_frag:Gg},va=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bi(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:us});r.uniforms.tEquirect.value=e;let a=new ee(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=on),new ar(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Gl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ar(1,10,null),this._boxMesh=new ee(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Si||t.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vl(i,t,e){return new va(i,{minFilter:fs,generateMipmaps:t,type:Hn,colorSpace:Dr,depthBuffer:e})}function dr(i,t,e){return new ii({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:$e,blending:us,depthTest:!1,depthWrite:!1})}function Pd(i){return dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ld(i){return dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vg=256,Dd=256,Wg=512,yh=class{constructor(t){this._cubeMapGenerator=new Gl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bl(6/r),16),Vg),o=Math.min(2*a,Dd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vl(a,!1,!1),n.texture.minFilter=on);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Xg());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(f.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Si||t.mapping===Vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bl(s),Dd),Wg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Xg(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Bt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ci={basic:{uniforms:nn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:nn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:nn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:nn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:nn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:nn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:nn([Bt.points,Bt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:nn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:nn([Bt.common,Bt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:nn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:nn([Bt.sprite,Bt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:nn([Bt.common,Bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:nn([Bt.lights,Bt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ci.physical={uniforms:nn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var kl={r:0,b:0,g:0},qg=new we,jd=new ue;jd.set(-1,0,0,0,1,0,0,0,1);function Yg(i,t,e,n,s,r){let a=new jt(0),o=s===!0?0:1,l,c,h=null,f=0,p=null,u=new WeakMap,m=null;function v(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let d=w.mapping;(d===Si||d===Vi||d===la||d===ca)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(T):w=t.get(w)}return w}function g(T){let w=T.background,d=u.get(T);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},u.set(T,d));let b=T.backgroundBlurriness;if(d.texture!==w||d.version!==w.pmremVersion||d.blurriness!==b){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new yh(i)),d.renderTarget=m.fromTexture(w,b,d.renderTarget),d.texture!==w&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),w.addEventListener("dispose",d.onTextureDispose),d.texture=w),d.version=w.pmremVersion,d.blurriness=b}return d.renderTarget.texture}function x(T){let w=!1,d=v(T);d===null?A(a,o):d&&d.isColor&&(A(d,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,w){let d=v(w);d&&d.isCubeTexture?(c===void 0&&(c=new ee(new Bi(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:ms(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qg.makeRotationFromEuler(w.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jd),c.material.toneMapped=ve.getTransfer(d.colorSpace)!==be,(h!==d||f!==d.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,f=d.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new ee(new ln(2,2),new ii({name:"BackgroundMaterial",uniforms:ms(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ve.getTransfer(d.colorSpace)!==be,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||f!==d.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,f=d.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,w){T.getRGB(kl,ch(i)),e.buffers.color.setClear(kl.r,kl.g,kl.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,A(a,o)},render:x,addToRenderList:y,dispose:M}}function Zg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(N,k,F,z,Z){let et=!1,W=f(N,z,F,k);r!==W&&(r=W,c(r.object)),et=u(N,z,F,Z),et&&m(N,z,F,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,M(N,k,F,z),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,k,F,z){let Z=z.wireframe===!0,et=n[k.id];et===void 0&&(et={},n[k.id]=et);let W=N.isInstancedMesh===!0?N.id:0,ct=et[W];ct===void 0&&(ct={},et[W]=ct);let it=ct[F.id];it===void 0&&(it={},ct[F.id]=it);let ot=it[Z];return ot===void 0&&(ot=p(l()),it[Z]=ot),ot}function p(N){let k=[],F=[],z=[];for(let Z=0;Z<e;Z++)k[Z]=0,F[Z]=0,z[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:z,object:N,attributes:{},index:null}}function u(N,k,F,z){let Z=r.attributes,et=k.attributes,W=0,ct=F.getAttributes();for(let it in ct)if(ct[it].location>=0){let Nt=Z[it],Ut=et[it];if(Ut===void 0&&(it==="instanceMatrix"&&N.instanceMatrix&&(Ut=N.instanceMatrix),it==="instanceColor"&&N.instanceColor&&(Ut=N.instanceColor)),Nt===void 0||Nt.attribute!==Ut||Ut&&Nt.data!==Ut.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function m(N,k,F,z){let Z={},et=k.attributes,W=0,ct=F.getAttributes();for(let it in ct)if(ct[it].location>=0){let Nt=et[it];Nt===void 0&&(it==="instanceMatrix"&&N.instanceMatrix&&(Nt=N.instanceMatrix),it==="instanceColor"&&N.instanceColor&&(Nt=N.instanceColor));let Ut={};Ut.attribute=Nt,Nt&&Nt.data&&(Ut.data=Nt.data),Z[it]=Ut,W++}r.attributes=Z,r.attributesNum=W,r.index=z}function v(){let N=r.newAttributes;for(let k=0,F=N.length;k<F;k++)N[k]=0}function g(N){x(N,0)}function x(N,k){let F=r.newAttributes,z=r.enabledAttributes,Z=r.attributeDivisors;F[N]=1,z[N]===0&&(i.enableVertexAttribArray(N),z[N]=1),Z[N]!==k&&(i.vertexAttribDivisor(N,k),Z[N]=k)}function y(){let N=r.newAttributes,k=r.enabledAttributes;for(let F=0,z=k.length;F<z;F++)k[F]!==N[F]&&(i.disableVertexAttribArray(F),k[F]=0)}function A(N,k,F,z,Z,et,W){W===!0?i.vertexAttribIPointer(N,k,F,Z,et):i.vertexAttribPointer(N,k,F,z,Z,et)}function M(N,k,F,z){v();let Z=z.attributes,et=F.getAttributes(),W=k.defaultAttributeValues;for(let ct in et){let it=et[ct];if(it.location>=0){let ot=Z[ct];if(ot===void 0&&(ct==="instanceMatrix"&&N.instanceMatrix&&(ot=N.instanceMatrix),ct==="instanceColor"&&N.instanceColor&&(ot=N.instanceColor)),ot!==void 0){let Nt=ot.normalized,Ut=ot.itemSize,ce=t.get(ot);if(ce===void 0)continue;let J=ce.buffer,yt=ce.type,zt=ce.bytesPerElement,Gt=yt===i.INT||yt===i.UNSIGNED_INT||ot.gpuType===el;if(ot.isInterleavedBufferAttribute){let $=ot.data,ne=$.isInterleavedBuffer===!0?$.stride:$.itemSize,Ee=ot.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let H=0;H<it.locationSize;H++)x(it.location+H,$.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let H=0;H<it.locationSize;H++)g(it.location+H);i.bindBuffer(i.ARRAY_BUFFER,J);for(let H=0;H<it.locationSize;H++)A(it.location+H,Ut/it.locationSize,yt,Nt,ne*zt,(Ee+Ut/it.locationSize*H)*zt,Gt)}else{if(ot.isInstancedBufferAttribute){for(let $=0;$<it.locationSize;$++)x(it.location+$,ot.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let $=0;$<it.locationSize;$++)g(it.location+$);i.bindBuffer(i.ARRAY_BUFFER,J);for(let $=0;$<it.locationSize;$++)A(it.location+$,Ut/it.locationSize,yt,Nt,Ut*zt,Ut/it.locationSize*$*zt,Gt)}}else if(W!==void 0){let Nt=W[ct];if(Nt!==void 0)switch(Nt.length){case 2:i.vertexAttrib2fv(it.location,Nt);break;case 3:i.vertexAttrib3fv(it.location,Nt);break;case 4:i.vertexAttrib4fv(it.location,Nt);break;default:i.vertexAttrib1fv(it.location,Nt)}}}}y()}function T(){P();for(let N in n){let k=n[N];for(let F in k){let z=k[F];for(let Z in z){let et=z[Z];for(let W in et)h(et[W].object),delete et[W];delete z[Z]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let F in k){let z=k[F];for(let Z in z){let et=z[Z];for(let W in et)h(et[W].object),delete et[W];delete z[Z]}}delete n[N.id]}function d(N){for(let k in n){let F=n[k];for(let z in F){let Z=F[z];if(Z[N.id]===void 0)continue;let et=Z[N.id];for(let W in et)h(et[W].object),delete et[W];delete Z[N.id]}}}function b(N){for(let k in n){let F=n[k],z=N.isInstancedMesh===!0?N.id:0,Z=F[z];if(Z!==void 0){for(let et in Z){let W=Z[et];for(let ct in W)h(W[ct].object),delete W[ct];delete Z[et]}delete F[z],Object.keys(F).length===0&&delete n[k]}}}function P(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:d,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Jg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $g(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Gn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let b=d===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==gn&&d!==cn&&!b&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:M,maxSamples:T,samples:w}}function Kg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Fn,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||n!==0||s;return s=p,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,A=y*4,M=x.clippingState||null;l.value=M,M=h(m,p,A,u);for(let T=0;T!==A;++T)M[T]=e[T];x.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,u,m){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let x=u+v*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<x)&&(g=new Float32Array(x));for(let A=0,M=u;A!==v;++A,M+=4)a.copy(f[A]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Nd=256,Qg=3,jg=20,tf=256,ef=16,tx=3,ex=new B,nx=new jt,ur=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ex}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(nx));let g=new ar(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nd,Bl(t))}_fromTexture(t,e){t.mapping===Si||t.mapping===Vi?this._setSize(t.image.length===0?Nd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vl(t,!1,!1),n=Math.log2(t)-Qg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ix(),this._integrationMaterial=sx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ef);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-tx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(tf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ix(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sx(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ef}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rx(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ax(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,u=!1){return p==null?null:u?a(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===la||u===ca)if(t.has(p)){let m=t.get(p).texture;return o(m,p.mapping)}else{let m=p.image;if(m&&m.height>0){let v=new va(m.height);return v.fromEquirectangularTexture(i,p),t.set(p,v),p.addEventListener("dispose",c),o(v.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,m=u===la||u===ca,v=u===Si||u===Vi;if(m||v){let g=e.get(p),x=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return n===null&&(n=new ur(i)),g=m?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let y=p.image;return m&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new ur(i)),g=m?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function o(p,u){return u===la?p.mapping=Si:u===ca&&(p.mapping=Vi),p}function l(p){let u=0,m=6;for(let v=0;v<m;v++)p[v]!==void 0&&u++;return u===m}function c(p){let u=p.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ox(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Tn("WebGLRenderer: "+n+" extension not supported."),s}}}function lx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function f(m){let v=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let y=v!==null?v.count:g.count-1,A=g.count>=65535?ss:is,M=new A(Math.ceil(y/3)*6,1),T=M.array;if(v!==null){let d=v.array;x=v.version;for(let b=0,P=0;b<y;b+=3){let I=d[b+0],N=d[b+1],k=d[b+2];T[P++]=I,T[P++]=N,T[P++]=N,T[P++]=k,T[P++]=k,T[P++]=I}}else{x=g.version;for(let d=0,b=0;d<y;d+=3){let P=d+0,I=d+1,N=d+2;T[b++]=P,T[b++]=I,T[b++]=I,T[b++]=N,T[b++]=N,T[b++]=P}}M.version=x;let w=r.get(m);w&&t.remove(w),r.set(m,M)}function p(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function cx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,u){u!==0&&(i.drawElementsInstanced(n,p,r,f*a,u),e.update(p,n,u))}function h(f,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,u);let v=0;for(let g=0;g<u;g++)v+=p[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ae("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ux(i,t,e){let n=new WeakMap,s=new Te;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==f){let P=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",P)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],A=0;u===!0&&(A=1),m===!0&&(A=2),v===!0&&(A=3);let M=o.attributes.position.count*A,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*T*4*f),d=new Fr(w,M,T,f);d.type=cn,d.needsUpdate=!0;let b=A*4;for(let I=0;I<f;I++){let N=g[I],k=x[I],F=y[I],z=M*T*4*I;for(let Z=0;Z<N.count;Z++){let et=Z*b;u===!0&&(s.fromBufferAttribute(N,Z),w[z+et+0]=s.x,w[z+et+1]=s.y,w[z+et+2]=s.z,w[z+et+3]=0),m===!0&&(s.fromBufferAttribute(k,Z),w[z+et+4]=s.x,w[z+et+5]=s.y,w[z+et+6]=s.z,w[z+et+7]=0),v===!0&&(s.fromBufferAttribute(F,Z),w[z+et+8]=s.x,w[z+et+9]=s.y,w[z+et+10]=s.z,w[z+et+11]=F.itemSize===4?s.w:1)}}p={count:f,texture:d,size:new Rt(M,T)},n.set(o,p),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function dx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var fx={[Vc]:"LINEAR_TONE_MAPPING",[Wc]:"REINHARD_TONE_MAPPING",[Xc]:"CINEON_TONE_MAPPING",[oa]:"ACES_FILMIC_TONE_MAPPING",[Yc]:"AGX_TONE_MAPPING",[Zc]:"NEUTRAL_TONE_MAPPING",[qc]:"CUSTOM_TONE_MAPPING"};function px(i,t,e,n,s,r){let a=new vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Se;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));let f=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new ee(h,f),u=new ra(-1,1,1,-1,0,1),m=null,v=null,g=!1,x,y=null,A=[],M=!1,T=performance.now();this.setSize=function(w,d){a.setSize(w,d),o!==null&&o.setSize(w,d),l!==null&&l.setSize(w,d);for(let b=0;b<A.length;b++){let P=A[b];P.setSize&&P.setSize(w,d)}},this.setEffects=function(w){A=w,M=A.length>0&&A[0].isRenderPass===!0;let d=a.width,b=a.height;A.length>0&&o===null&&(o=new vn(d,b,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(d,b,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&A.some(I=>I.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new yi(d,b),r===!0&&(c.format=oi,c.type=ps)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let I=0;I<A.length;I++){let N=A[I];N.setSize&&N.setSize(d,b),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,d){if(g||w.toneMapping===ai&&A.length===0)return!1;if(y=d,d!==null){let b=d.width,P=d.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return M===!1&&w.setRenderTarget(a),x=w.toneMapping,w.toneMapping=ai,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=x,g=!0;let d=performance.now(),b=(d-T)/1e3;T=d;let P=a,I=o;for(let N=0;N<A.length;N++){let k=A[N];k.enabled!==!1&&(k.render(w,I,P,b),k.needsSwap!==!1&&(P=I,I=I===o?l:o))}if(m!==w.outputColorSpace||v!==w.toneMapping){m=w.outputColorSpace,v=w.toneMapping,f.defines={},ve.getTransfer(m)===be&&(f.defines.SRGB_TRANSFER="");let N=fx[v];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(y),w.render(p,u),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var nf=new He,sf=new yi(1,1),rf=new Vr(1),af=new Fr,of=new Ro,lf=new Gr,Ud=[],Fd=[],Od=new Float32Array(16),Bd=new Float32Array(9),zd=new Float32Array(4);function fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xl(i,t){let e=Fd[t];e===void 0&&(e=new Int32Array(t),Fd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;zd.set(n),i.uniformMatrix2fv(this.addr,!1,zd),qe(e,n)}}function yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Bd.set(n),i.uniformMatrix3fv(this.addr,!1,Bd),qe(e,n)}}function Mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),qe(e,n)}}function Sx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function Tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function ql(i){return i.version===0&&(i.compareFunction=rh,i.needsUpdate=!0),i}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ql(sf):r=nf,e.setTexture2D(t||r,s)}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||of,s)}function Lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ql(rf):r=lf,e.setTextureCube(t||r,s)}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||af,s)}function Nx(i){switch(i){case 5126:return mx;case 35664:return gx;case 35665:return xx;case 35666:return _x;case 35674:return vx;case 35675:return yx;case 35676:return Mx;case 5124:case 35670:return Sx;case 35667:case 35671:return bx;case 35668:case 35672:return wx;case 35669:case 35673:return Ex;case 5125:return Tx;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}function Ux(i,t){i.uniform1fv(this.addr,t)}function Fx(i,t){let e=fr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ox(i,t){let e=fr(t,this.size,3);i.uniform3fv(this.addr,e)}function Bx(i,t){let e=fr(t,this.size,4);i.uniform4fv(this.addr,e)}function zx(i,t){let e=fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function kx(i,t){let e=fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hx(i,t){let e=fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gx(i,t){i.uniform1iv(this.addr,t)}function Vx(i,t){i.uniform2iv(this.addr,t)}function Wx(i,t){i.uniform3iv(this.addr,t)}function Xx(i,t){i.uniform4iv(this.addr,t)}function qx(i,t){i.uniform1uiv(this.addr,t)}function Yx(i,t){i.uniform2uiv(this.addr,t)}function Zx(i,t){i.uniform3uiv(this.addr,t)}function Jx(i,t){i.uniform4uiv(this.addr,t)}function $x(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ql(sf):a=nf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Kx(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||of,r[a])}function Qx(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ql(rf):a=lf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function jx(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||af,r[a])}function t_(i){switch(i){case 5126:return Ux;case 35664:return Fx;case 35665:return Ox;case 35666:return Bx;case 35674:return zx;case 35675:return kx;case 35676:return Hx;case 5124:case 35670:return Gx;case 35667:case 35671:return Vx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return jx}}var Mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nx(e.type)}},Sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t_(e.type)}},bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},_h=/(\w+)(\])?(\[|\.)?/g;function kd(i,t){i.seq.push(t),i.map[t.id]=t}function e_(i,t,e){let n=i.name,s=n.length;for(_h.lastIndex=0;;){let r=_h.exec(n),a=_h.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kd(e,c===void 0?new Mh(o,i,t):new Sh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new bh(o),kd(e,f)),e=f}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);e_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Hd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var n_=37297,i_=0;function s_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Gd=new ue;function r_(i){ve._getMatrix(Gd,ve.workingColorSpace,i);let t=`mat3( ${Gd.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case Nr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+s_(i.getShaderSource(t),o)}else return r}function a_(i,t){let e=r_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o_={[Vc]:"Linear",[Wc]:"Reinhard",[Xc]:"Cineon",[oa]:"ACESFilmic",[Yc]:"AgX",[Zc]:"Neutral",[qc]:"Custom"};function l_(i,t){let e=o_[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hl=new B;function c_(){ve.getLuminanceCoefficients(Hl);let i=Hl.x.toFixed(4),t=Hl.y.toFixed(4),e=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function u_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _a(i){return i!==""}function Wd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(i){return i.replace(f_,p_)}function p_(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wh(e)}var m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(i){return i.replace(m_,g_)}function g_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var x_={[hs]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function __(i){return x_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v_={[Vi]:"ENVMAP_MODE_REFRACTION"};function y_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":v_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M_={[jo]:"ENVMAP_BLENDING_MULTIPLY",[rd]:"ENVMAP_BLENDING_MIX",[ad]:"ENVMAP_BLENDING_ADD"};function S_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":M_[i.combine]||"ENVMAP_BLENDING_NONE"}function b_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=__(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=y_(e),f=S_(e),p=h_(e),u=u_(r),m=s.createProgram(),v,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(_a).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(_a).join(`
`),g.length>0&&(g+=`
`)):(v=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),g=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?xe.tonemapping_pars_fragment:"",e.toneMapping!==ai?l_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,a_("linearToOutputTexel",e.outputColorSpace),c_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),a=wh(a),a=Wd(a,e),a=Xd(a,e),o=wh(o),o=Wd(o,e),o=Xd(o,e),a=qd(a),o=qd(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+v+a,A=x+g+o,M=Hd(s,s.VERTEX_SHADER,y),T=Hd(s,s.FRAGMENT_SHADER,A);s.attachShader(m,M),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(T)||"",z=N.trim(),Z=k.trim(),et=F.trim(),W=!0,ct=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let it=Vd(s,M,"vertex"),ot=Vd(s,T,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+it+`
`+ot)}else z!==""?le("WebGLProgram: Program Info Log:",z):(Z===""||et==="")&&(ct=!1);ct&&(I.diagnostics={runnable:W,programLog:z,vertexShader:{log:Z,prefix:v},fragmentShader:{log:et,prefix:g}})}s.deleteShader(M),s.deleteShader(T),d=new hr(s,m),b=d_(s,m)}let d;this.getUniforms=function(){return d===void 0&&w(this),d};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,n_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var w_=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Th(t),e.set(t,n)),n}},Th=class{constructor(t){this.id=w_++,this.code=t,this.usedTimes=0}};function E_(i){return i===Wi||i===pa||i===ma}function T_(i,t,e,n,s,r){let a=new Or,o=new Eh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(d){return l.add(d),d===0?"uv":`uv${d}`}function m(d,b,P,I,N,k){let F=I.fog,z=N.geometry,Z=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?I.environment:null,et=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,W=t.get(d.envMap||Z,et),ct=p[d.type],it=n.precision;d.precision!==null&&(it=n.getMaxPrecision(d.precision),it!==d.precision&&le("WebGLProgram.getParameters:",d.precision,"not supported, using",it,"instead."));let ot=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Nt=ot!==void 0?ot.length:0,Ut=0;z.morphAttributes.position!==void 0&&(Ut=1),z.morphAttributes.normal!==void 0&&(Ut=2),z.morphAttributes.color!==void 0&&(Ut=3);let ce,J,yt,zt;if(ct){let Lt=ci[ct];ce=Lt.vertexShader,J=Lt.fragmentShader}else{ce=d.vertexShader,J=d.fragmentShader;let Lt=o.getVertexShaderStage(d),me=o.getFragmentShaderStage(d);o.update(d,Lt,me),yt=Lt.id,zt=me.id}let Gt=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),ne=N.isInstancedMesh===!0,Ee=N.isBatchedMesh===!0,H=!!d.map,G=!!d.matcap,tt=!!W,j=tt&&W.isPMREMTexture===!0,ut=!!d.aoMap,st=!!d.lightMap,Tt=!!d.bumpMap&&d.wireframe===!1,vt=!!d.normalMap,Vt=!!d.displacementMap,Ft=!!d.emissiveMap,fe=!!d.metalnessMap,te=!!d.roughnessMap,re=d.anisotropy>0,L=d.clearcoat>0,xt=d.diffuseRoughness>0,Zt=d.dispersion>0,Yt=d.retroreflectivity>0,mt=d.iridescence>0,Me=d.sheen>0,kt=d.transmission>0,Kt=re&&!!d.anisotropyMap,C=L&&!!d.clearcoatMap,S=L&&!!d.clearcoatNormalMap,Y=L&&!!d.clearcoatRoughnessMap,dt=xt&&!!d.diffuseRoughnessMap,lt=mt&&!!d.iridescenceMap,gt=mt&&!!d.iridescenceThicknessMap,wt=Me&&!!d.sheenColorMap,nt=Me&&!!d.sheenRoughnessMap,rt=!!d.specularMap,St=!!d.specularColorMap,It=!!d.specularIntensityMap,D=kt&&!!d.transmissionMap,at=kt&&!!d.thicknessMap,pt=!!d.gradientMap,Mt=!!d.alphaMap,Pt=d.alphaTest>0,Dt=!!d.alphaHash,Xt=!!d.extensions,ft=ai;d.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(ft=i.toneMapping);let pe=j?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,qt={shaderID:ct,shaderType:d.type,shaderName:d.name,vertexShader:ce,fragmentShader:J,defines:d.defines,customVertexShaderID:yt,customFragmentShaderID:zt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:it,batching:Ee,batchingColor:Ee&&N._colorsTexture!==null,instancing:ne,instancingColor:ne&&N.instanceColor!==null,instancingMorph:ne&&N.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:H,matcap:G,envMap:tt,envMapMode:tt&&W.mapping,envMapPMREM:j,envMapMaxLod:j?pe.length-1:null,envMapSize:j?pe[0].width:null,aoMap:ut,lightMap:st,bumpMap:Tt,normalMap:vt,displacementMap:Vt,emissiveMap:Ft,normalMapObjectSpace:vt&&d.normalMapType===cd,normalMapTangentSpace:vt&&d.normalMapType===ga,packedNormalMap:vt&&d.normalMapType===ga&&E_(d.normalMap.format),metalnessMap:fe,roughnessMap:te,anisotropy:re,anisotropyMap:Kt,clearcoat:L,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:xt,diffuseRoughnessMap:dt,dispersion:Zt,retroreflection:Yt,iridescence:mt,iridescenceMap:lt,iridescenceThicknessMap:gt,sheen:Me,sheenColorMap:wt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:St,specularIntensityMap:It,transmission:kt,transmissionMap:D,thicknessMap:at,gradientMap:pt,opaque:d.transparent===!1&&d.blending===lr&&d.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Pt,alphaHash:Dt,combine:d.combine,mapUv:H&&u(d.map.channel),aoMapUv:ut&&u(d.aoMap.channel),lightMapUv:st&&u(d.lightMap.channel),bumpMapUv:Tt&&u(d.bumpMap.channel),normalMapUv:vt&&u(d.normalMap.channel),displacementMapUv:Vt&&u(d.displacementMap.channel),emissiveMapUv:Ft&&u(d.emissiveMap.channel),metalnessMapUv:fe&&u(d.metalnessMap.channel),roughnessMapUv:te&&u(d.roughnessMap.channel),anisotropyMapUv:Kt&&u(d.anisotropyMap.channel),clearcoatMapUv:C&&u(d.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&u(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&u(d.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&u(d.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&u(d.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&u(d.sheenColorMap.channel),sheenRoughnessMapUv:nt&&u(d.sheenRoughnessMap.channel),specularMapUv:rt&&u(d.specularMap.channel),specularColorMapUv:St&&u(d.specularColorMap.channel),specularIntensityMapUv:It&&u(d.specularIntensityMap.channel),transmissionMapUv:D&&u(d.transmissionMap.channel),thicknessMapUv:at&&u(d.thicknessMap.channel),alphaMapUv:Mt&&u(d.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(vt||re),vertexNormals:!!z.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(H||Mt),fog:!!F,useFog:d.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||z.attributes.normal===void 0&&vt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:Ut,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:H&&d.map.isVideoTexture===!0&&ve.getTransfer(d.map.colorSpace)===be,decodeVideoTextureEmissive:Ft&&d.emissiveMap.isVideoTexture===!0&&ve.getTransfer(d.emissiveMap.colorSpace)===be,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===ze,flipSided:d.side===$e,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Xt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&d.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function v(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let P in d.defines)b.push(P),b.push(d.defines[P]);return d.isRawShaderMaterial===!1&&(g(b,d),x(b,d)),b.push(d.customProgramCacheKey),b.join()}function g(d,b){d.push(b.precision),d.push(b.outputColorSpace),d.push(b.envMapMode),d.push(b.envMapPMREM),d.push(b.envMapMaxLod),d.push(b.envMapSize),d.push(b.mapUv),d.push(b.alphaMapUv),d.push(b.lightMapUv),d.push(b.aoMapUv),d.push(b.bumpMapUv),d.push(b.normalMapUv),d.push(b.displacementMapUv),d.push(b.emissiveMapUv),d.push(b.metalnessMapUv),d.push(b.roughnessMapUv),d.push(b.anisotropyMapUv),d.push(b.clearcoatMapUv),d.push(b.clearcoatNormalMapUv),d.push(b.clearcoatRoughnessMapUv),d.push(b.diffuseRoughnessMapUv),d.push(b.iridescenceMapUv),d.push(b.iridescenceThicknessMapUv),d.push(b.sheenColorMapUv),d.push(b.sheenRoughnessMapUv),d.push(b.specularMapUv),d.push(b.specularColorMapUv),d.push(b.specularIntensityMapUv),d.push(b.transmissionMapUv),d.push(b.thicknessMapUv),d.push(b.combine),d.push(b.fogExp2),d.push(b.sizeAttenuation),d.push(b.morphTargetsCount),d.push(b.numSunLights),d.push(b.numDirLights),d.push(b.numPointLights),d.push(b.numSpotLights),d.push(b.numSpotLightMaps),d.push(b.numHemiLights),d.push(b.numRectAreaLights),d.push(b.numSunLightShadows),d.push(b.numDirLightShadows),d.push(b.numPointLightShadows),d.push(b.numSpotLightShadows),d.push(b.numSpotLightShadowsWithMaps),d.push(b.numLightProbeGrids),d.push(b.shadowMapType),d.push(b.toneMapping),d.push(b.numClippingPlanes),d.push(b.numClipIntersection),d.push(b.depthPacking)}function x(d,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function y(d){let b=p[d.type],P;if(b){let I=ci[b];P=Rd.clone(I.uniforms)}else P=d.uniforms;return P}function A(d,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new b_(i,b,d,s),c.push(P),h.set(b,P)),P}function M(d){if(--d.usedTimes===0){let b=c.indexOf(d);c[b]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function T(d){o.remove(d)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:A,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:w}}function A_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function R_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Zd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,m,v,g,x){let y=i[t];return y===void 0?(y={id:p.id,object:p,geometry:u,material:m,materialVariant:a(p),groupOrder:v,renderOrder:p.renderOrder,z:g,group:x},i[t]=y):(y.id=p.id,y.object=p,y.geometry=u,y.material=m,y.materialVariant=a(p),y.groupOrder=v,y.renderOrder=p.renderOrder,y.z=g,y.group=x),t++,y}function l(p,u,m,v,g,x,y){y.reversedDepth===!0&&(g=-g);let A=o(p,u,m,v,g,x);m.transmission>0?n.push(A):m.transparent===!0?s.push(A):e.push(A)}function c(p,u,m,v,g,x){let y=o(p,u,m,v,g,x);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(p,u){e.length>1&&e.sort(p||R_),n.length>1&&n.sort(u||Zd),s.length>1&&s.sort(u||Zd)}function f(){for(let p=t,u=i.length;p<u;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function C_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Jd,i.set(n,[a])):s>=r.length?(a=new Jd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function I_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new jt};break;case"SpotLight":e={position:new B,direction:new B,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function P_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var L_=0;function D_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function N_(i){let t=new I_,e=P_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new we,a=new we;function o(c){let h=0,f=0,p=0,u=0,m=0,v=0,g=0,x=0,y=0,A=0,M=0,T=0,w=0,d=0,b=0,P=0;c.sort(D_);for(let N=0,k=c.length;N<k;N++){let F=c[N],z=F.color,Z=F.intensity,et=F.distance,W=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Wi?W=F.shadow.map.texture:W=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=z.r*Z,f+=z.g*Z,p+=z.b*Z;else if(F.isSunLight){let ct=t.get(F);if(ct.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let it=F.shadow,ot=e.get(F);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[m]=ot,n.sunShadowMap[m]=W;let Nt=it.getViewportCount();for(let Ut=0;Ut<Nt;Ut++)n.sunShadowMatrix[v+Ut]=it.getMatrix(Ut),n.sunShadowCascade[v+Ut]=it._cascadeData[Ut];v+=Nt,m++}n.sun[u]=ct,u++}else if(F.isDirectionalLight){let ct=t.get(F);if(ct.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let it=F.shadow,ot=e.get(F);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,n.directionalShadow[g]=ot,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=F.shadow.matrix,T++}n.directional[g]=ct,g++}else if(F.isSpotLight){let ct=t.get(F);ct.position.setFromMatrixPosition(F.matrixWorld),ct.color.copy(z).multiplyScalar(Z),ct.distance=et,ct.coneCos=Math.cos(F.angle),ct.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ct.decay=F.decay,n.spot[y]=ct;let it=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,it.updateMatrices(F),F.castShadow&&P++),n.spotLightMatrix[y]=it.matrix,F.castShadow){let ot=e.get(F);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,n.spotShadow[y]=ot,n.spotShadowMap[y]=W,d++}y++}else if(F.isRectAreaLight){let ct=t.get(F);ct.color.copy(z).multiplyScalar(Z),ct.halfWidth.set(F.width*.5,0,0),ct.halfHeight.set(0,F.height*.5,0),n.rectArea[A]=ct,A++}else if(F.isPointLight){let ct=t.get(F);if(ct.color.copy(F.color).multiplyScalar(F.intensity),ct.distance=F.distance,ct.decay=F.decay,F.castShadow){let it=F.shadow,ot=e.get(F);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,ot.shadowCameraNear=it.camera.near,ot.shadowCameraFar=it.camera.far,n.pointShadow[x]=ot,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=F.shadow.matrix,w++}n.point[x]=ct,x++}else if(F.isHemisphereLight){let ct=t.get(F);ct.skyColor.copy(F.color).multiplyScalar(Z),ct.groundColor.copy(F.groundColor).multiplyScalar(Z),n.hemi[M]=ct,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let I=n.hash;(I.sunLength!==u||I.directionalLength!==g||I.pointLength!==x||I.spotLength!==y||I.rectAreaLength!==A||I.hemiLength!==M||I.numSunShadows!==m||I.numDirectionalShadows!==T||I.numPointShadows!==w||I.numSpotShadows!==d||I.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=g,n.spot.length=y,n.rectArea.length=A,n.point.length=x,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,I.sunLength=u,I.directionalLength=g,I.pointLength=x,I.spotLength=y,I.rectAreaLength=A,I.hemiLength=M,I.numSunShadows=m,I.numDirectionalShadows=T,I.numPointShadows=w,I.numSpotShadows=d,I.numSpotMaps=b,n.version=L_++)}function l(c,h){let f=0,p=0,u=0,m=0,v=0,g=0,x=h.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let M=c[y];if(M.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),f++}else if(M.isDirectionalLight){let T=n.directional[p];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),p++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),m++}else if(M.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),u++}else if(M.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function $d(i){let t=new N_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function U_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new $d(i),t.set(s,[o])):r>=a.length?(o=new $d(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var F_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,B_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],z_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Kd=new we,xa=new B,vh=new B;function k_(i,t,e){let n=new Fi,s=new Rt,r=new Rt,a=new Te,o=new Bo,l=new zo,c={},h=e.maxTextureSize,f={[We]:$e,[$e]:We,[ze]:ze},p=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:F_,fragmentShader:O_}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let m=new Se;m.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ee(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hs;let x=this.type;this.render=function(w,d,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===ku&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hs);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(us),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=x!==this.type;F&&d.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(Z=>Z.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,Z=w.length;z<Z;z++){let et=w[z],W=et.shadow;if(W===void 0){le("WebGLShadowMap:",et,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ct=W.getFrameExtents();s.multiply(ct),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,W.mapSize.y=r.y));let it=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=it,W.map===null||F===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===or){if(et.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new vn(s.x,s.y,{format:Wi,type:Hn,minFilter:on,magFilter:on,generateMipmaps:!1}),W.map.texture.name=et.name+".shadowMap",W.map.depthTexture=new yi(s.x,s.y,cn),W.map.depthTexture.name=et.name+".shadowMapDepth",W.map.depthTexture.format=Kn,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ue,W.map.depthTexture.magFilter=Ue}else et.isPointLight?(W.map=new va(s.x),W.map.depthTexture=new Vr(s.x,kn)):(W.map=new vn(s.x,s.y),W.map.depthTexture=new yi(s.x,s.y,kn)),W.map.depthTexture.name=et.name+".shadowMap",W.map.depthTexture.format=Kn,this.type===hs?(W.map.depthTexture.compareFunction=it?sh:ih,W.map.depthTexture.minFilter=on,W.map.depthTexture.magFilter=on):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ue,W.map.depthTexture.magFilter=Ue);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let ot=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();et.isPointLight!==!0&&W.updateMatrices(et,b);let Nt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let Ut=0;Ut<ot;Ut++){let ce=W.getCamera(Ut);if(et.isPointLight){let J=W.camera,yt=W.matrix,zt=et.distance||J.far;zt!==J.far&&(J.far=zt,J.updateProjectionMatrix()),xa.setFromMatrixPosition(et.matrixWorld),J.position.copy(xa),vh.copy(J.position),vh.add(B_[Ut]),J.up.copy(z_[Ut]),J.lookAt(vh),J.updateMatrixWorld(),yt.makeTranslation(-xa.x,-xa.y,-xa.z),Kd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Kd,J.coordinateSystem,J.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Ut),i.clear();else{Ut===0&&(i.setRenderTarget(W.map),i.clear());let J=W.getViewport(Ut);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),k.viewport(a)}n=W.getFrustum(Ut),M(d,b,ce,et,Nt,this.type)}W.isPointLightShadow!==!0&&this.type===or&&y(W,b),W.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(P,I,N)};function y(w,d){let b=t.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new vn(s.x,s.y,{format:Wi,type:Hn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(d,null,b,p,v,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(d,null,b,u,v,null)}function A(w,d,b,P){let I=null,N=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)I=N;else if(I=b.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let k=I.uuid,F=d.uuid,z=c[k];z===void 0&&(z={},c[k]=z);let Z=z[F];Z===void 0&&(Z=I.clone(),z[F]=Z,d.addEventListener("dispose",T)),I=Z}if(I.visible=d.visible,I.wireframe=d.wireframe,P===or?I.side=d.shadowSide!==null?d.shadowSide:d.side:I.side=d.shadowSide!==null?d.shadowSide:f[d.side],I.alphaMap=d.alphaMap,I.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,I.map=d.map,I.clipShadows=d.clipShadows,I.clippingPlanes=d.clippingPlanes,I.clipIntersection=d.clipIntersection,I.displacementMap=d.displacementMap,I.displacementScale=d.displacementScale,I.displacementBias=d.displacementBias,I.wireframeLinewidth=d.wireframeLinewidth,I.linewidth=d.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let k=i.properties.get(I);k.light=b}return I}function M(w,d,b,P,I,N){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===or)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let z=t.update(w),Z=w.material;if(Array.isArray(Z)){let et=z.groups;for(let W=0,ct=et.length;W<ct;W++){let it=et[W],ot=Z[it.materialIndex];if(ot&&ot.visible){let Nt=A(w,ot,P,N);w.onBeforeShadow(i,w,d,b,z,Nt,it),i.renderBufferDirect(b,null,z,Nt,w,it),w.onAfterShadow(i,w,d,b,z,Nt,it)}}}else if(Z.visible){let et=A(w,Z,P,N);w.onBeforeShadow(i,w,d,b,z,et,null),i.renderBufferDirect(b,null,z,et,w,null),w.onAfterShadow(i,w,d,b,z,et,null)}}let F=w.children;for(let z=0,Z=F.length;z<Z;z++)M(F[z],d,b,P,I,N)}function T(w){w.target.removeEventListener("dispose",T);for(let b in c){let P=c[b],I=w.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function H_(i,t){function e(){let D=!1,at=new Te,pt=null,Mt=new Te(0,0,0,0);return{setMask:function(Pt){pt!==Pt&&!D&&(i.colorMask(Pt,Pt,Pt,Pt),pt=Pt)},setLocked:function(Pt){D=Pt},setClear:function(Pt,Dt,Xt,ft,pe){pe===!0&&(Pt*=ft,Dt*=ft,Xt*=ft),at.set(Pt,Dt,Xt,ft),Mt.equals(at)===!1&&(i.clearColor(Pt,Dt,Xt,ft),Mt.copy(at))},reset:function(){D=!1,pt=null,Mt.set(-1,0,0,0)}}}function n(){let D=!1,at=!1,pt=null,Mt=null,Pt=null;return{setReversed:function(Dt){if(at!==Dt){let Xt=t.get("EXT_clip_control");Dt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),at=Dt;let ft=Pt;Pt=null,this.setClear(ft)}},getReversed:function(){return at},setTest:function(Dt){Dt?$(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(Dt){pt!==Dt&&!D&&(i.depthMask(Dt),pt=Dt)},setFunc:function(Dt){if(at&&(Dt=vd[Dt]),Mt!==Dt){switch(Dt){case go:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case _o:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case yo:i.depthFunc(i.GEQUAL);break;case Mo:i.depthFunc(i.GREATER);break;case So:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Dt}},setLocked:function(Dt){D=Dt},setClear:function(Dt){Pt!==Dt&&(Pt=Dt,at&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){D=!1,pt=null,Mt=null,Pt=null,at=!1}}}function s(){let D=!1,at=null,pt=null,Mt=null,Pt=null,Dt=null,Xt=null,ft=null,pe=null;return{setTest:function(qt){D||(qt?$(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(qt){at!==qt&&!D&&(i.stencilMask(qt),at=qt)},setFunc:function(qt,Lt,me){(pt!==qt||Mt!==Lt||Pt!==me)&&(i.stencilFunc(qt,Lt,me),pt=qt,Mt=Lt,Pt=me)},setOp:function(qt,Lt,me){(Dt!==qt||Xt!==Lt||ft!==me)&&(i.stencilOp(qt,Lt,me),Dt=qt,Xt=Lt,ft=me)},setLocked:function(qt){D=qt},setClear:function(qt){pe!==qt&&(i.clearStencil(qt),pe=qt)},reset:function(){D=!1,at=null,pt=null,Mt=null,Pt=null,Dt=null,Xt=null,ft=null,pe=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},p={},u=new WeakMap,m=[],v=null,g=!1,x=null,y=null,A=null,M=null,T=null,w=null,d=null,b=new jt(0,0,0),P=0,I=!1,N=null,k=null,F=null,z=null,Z=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ct=0,it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(it)[1]),W=ct>=1):it.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),W=ct>=2);let ot=null,Nt={},Ut=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),J=new Te().fromArray(Ut),yt=new Te().fromArray(ce);function zt(D,at,pt,Mt){let Pt=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(D,Dt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<pt;Xt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(at+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Dt}let Gt={};Gt[i.TEXTURE_2D]=zt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(Zs),vt(!1),Vt(Bc),$(i.CULL_FACE),st(us);function $(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function ne(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ee(D,at){return D===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===at&&p[i.READ_FRAMEBUFFER]===at?!1:(i.bindFramebuffer(i.FRAMEBUFFER,at),p[i.DRAW_FRAMEBUFFER]=at,p[i.READ_FRAMEBUFFER]=at,!0):p[D]===at?!1:(i.bindFramebuffer(D,at),p[D]=at,!0)}function H(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),p[D]||null}function G(D,at){let pt=m,Mt=!1;if(D){pt=u.get(at),pt===void 0&&(pt=[],u.set(at,pt));let Pt=D.textures;if(pt.length!==Pt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,Xt=Pt.length;Dt<Xt;Dt++)pt[Dt]=i.COLOR_ATTACHMENT0+Dt;pt.length=Pt.length,Mt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(pt)}function tt(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let j={[ds]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};j[Wu]=i.MIN,j[Xu]=i.MAX;let ut={[qu]:i.ZERO,[Yu]:i.ONE,[Zu]:i.SRC_COLOR,[Hc]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[Gc]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function st(D,at,pt,Mt,Pt,Dt,Xt,ft,pe,qt){if(D===us){g===!0&&(ne(i.BLEND),g=!1);return}if(g===!1&&($(i.BLEND),g=!0),D!==Hu){if(D!==x||qt!==I){if((y!==ds||T!==ds)&&(i.blendEquation(i.FUNC_ADD),y=ds,T=ds),qt)switch(D){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFunc(i.ONE,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",D);break}else switch(D){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zc:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kc:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",D);break}A=null,M=null,w=null,d=null,b.set(0,0,0),P=0,x=D,I=qt}return}Pt=Pt||at,Dt=Dt||pt,Xt=Xt||Mt,(at!==y||Pt!==T)&&(i.blendEquationSeparate(j[at],j[Pt]),y=at,T=Pt),(pt!==A||Mt!==M||Dt!==w||Xt!==d)&&(i.blendFuncSeparate(ut[pt],ut[Mt],ut[Dt],ut[Xt]),A=pt,M=Mt,w=Dt,d=Xt),(ft.equals(b)===!1||pe!==P)&&(i.blendColor(ft.r,ft.g,ft.b,pe),b.copy(ft),P=pe),x=D,I=!1}function Tt(D,at){D.side===ze?ne(i.CULL_FACE):$(i.CULL_FACE);let pt=D.side===$e;at&&(pt=!pt),vt(pt),D.blending===lr&&D.transparent===!1?st(us):st(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Mt=D.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),fe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(D){N!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),N=D)}function Vt(D){D!==Bu?($(i.CULL_FACE),D!==k&&(D===Bc?i.cullFace(i.BACK):D===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),k=D}function Ft(D){D!==F&&(W&&i.lineWidth(D),F=D)}function fe(D,at,pt){D?($(i.POLYGON_OFFSET_FILL),(z!==at||Z!==pt)&&(z=at,Z=pt,a.getReversed()&&(at=-at,pt=-pt),i.polygonOffset(at,pt))):ne(i.POLYGON_OFFSET_FILL)}function te(D){D?$(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function re(D){D===void 0&&(D=i.TEXTURE0+et-1),ot!==D&&(i.activeTexture(D),ot=D)}function L(D,at,pt){pt===void 0&&(ot===null?pt=i.TEXTURE0+et-1:pt=ot);let Mt=Nt[pt];Mt===void 0&&(Mt={type:void 0,texture:void 0},Nt[pt]=Mt),(Mt.type!==D||Mt.texture!==at)&&(ot!==pt&&(i.activeTexture(pt),ot=pt),i.bindTexture(D,at||Gt[D]),Mt.type=D,Mt.texture=at)}function xt(){let D=Nt[ot];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Zt(){try{i.compressedTexImage2D(...arguments)}catch(D){ae("WebGLState:",D)}}function Yt(){try{i.compressedTexImage3D(...arguments)}catch(D){ae("WebGLState:",D)}}function mt(){try{i.texSubImage2D(...arguments)}catch(D){ae("WebGLState:",D)}}function Me(){try{i.texSubImage3D(...arguments)}catch(D){ae("WebGLState:",D)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ae("WebGLState:",D)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ae("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){ae("WebGLState:",D)}}function S(){try{i.texStorage3D(...arguments)}catch(D){ae("WebGLState:",D)}}function Y(){try{i.texImage2D(...arguments)}catch(D){ae("WebGLState:",D)}}function dt(){try{i.texImage3D(...arguments)}catch(D){ae("WebGLState:",D)}}function lt(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function gt(D,at){f[D]!==at&&(i.pixelStorei(D,at),f[D]=at)}function wt(D){J.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function nt(D){yt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),yt.copy(D))}function rt(D,at){let pt=c.get(at);pt===void 0&&(pt=new WeakMap,c.set(at,pt));let Mt=pt.get(D);Mt===void 0&&(Mt=i.getUniformBlockIndex(at,D.name),i.uniformBlockBinding(at,Mt,Mt),pt.set(D,Mt))}function St(D,at,pt){let Pt=c.get(at).get(D);l[Pt]!==pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pt,pt),l[Pt]=pt)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ot=null,Nt={},p={},l={},u=new WeakMap,m=[],v=null,g=!1,x=null,y=null,A=null,M=null,T=null,w=null,d=null,b=new jt(0,0,0),P=0,I=!1,N=null,k=null,F=null,z=null,Z=null,J.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:ne,bindFramebuffer:Ee,getBoundFramebuffer:H,drawBuffers:G,useProgram:tt,setBlending:st,setMaterial:Tt,setFlipSided:vt,setCullFace:Vt,setLineWidth:Ft,setPolygonOffset:fe,setScissorTest:te,activeTexture:re,bindTexture:L,unbindTexture:xt,compressedTexImage2D:Zt,compressedTexImage3D:Yt,texImage2D:Y,texImage3D:dt,pixelStorei:gt,getParameter:lt,updateUBOMapping:rt,uniformBlockBinding:St,texStorage2D:C,texStorage3D:S,texSubImage2D:mt,texSubImage3D:Me,compressedTexSubImage2D:kt,compressedTexSubImage3D:Kt,scissor:wt,viewport:nt,reset:It}}function G_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,f=new Set,p,u=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,S){return g?new OffscreenCanvas(C,S):$s("canvas")}function y(C,S,Y){let dt=1,lt=Kt(C);if((lt.width>Y||lt.height>Y)&&(dt=Y/Math.max(lt.width,lt.height)),dt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let gt=Math.floor(dt*lt.width),wt=Math.floor(dt*lt.height);p===void 0&&(p=x(gt,wt));let nt=S?x(gt,wt):p;return nt.width=gt,nt.height=wt,nt.getContext("2d").drawImage(C,0,0,gt,wt),le("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+gt+"x"+wt+")."),nt}else return"data"in C&&le("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),C;return C}function A(C){return C.type===cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,S,Y,dt,lt,gt=!1){if(C!==null){if(i[C]!==void 0)return i[C];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let wt;dt&&(wt=t.get("EXT_texture_norm16"),wt||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=S;if(S===i.RED&&(Y===i.FLOAT&&(nt=i.R32F),Y===i.HALF_FLOAT&&(nt=i.R16F),Y===i.UNSIGNED_BYTE&&(nt=i.R8),Y===i.UNSIGNED_SHORT&&wt&&(nt=wt.R16_EXT),Y===i.SHORT&&wt&&(nt=wt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.R8UI),Y===i.UNSIGNED_SHORT&&(nt=i.R16UI),Y===i.UNSIGNED_INT&&(nt=i.R32UI),Y===i.BYTE&&(nt=i.R8I),Y===i.SHORT&&(nt=i.R16I),Y===i.INT&&(nt=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(nt=i.RG32F),Y===i.HALF_FLOAT&&(nt=i.RG16F),Y===i.UNSIGNED_BYTE&&(nt=i.RG8),Y===i.UNSIGNED_SHORT&&wt&&(nt=wt.RG16_EXT),Y===i.SHORT&&wt&&(nt=wt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RG16UI),Y===i.UNSIGNED_INT&&(nt=i.RG32UI),Y===i.BYTE&&(nt=i.RG8I),Y===i.SHORT&&(nt=i.RG16I),Y===i.INT&&(nt=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),Y===i.UNSIGNED_INT&&(nt=i.RGB32UI),Y===i.BYTE&&(nt=i.RGB8I),Y===i.SHORT&&(nt=i.RGB16I),Y===i.INT&&(nt=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(nt=i.RGBA32UI),Y===i.BYTE&&(nt=i.RGBA8I),Y===i.SHORT&&(nt=i.RGBA16I),Y===i.INT&&(nt=i.RGBA32I)),S===i.RGB&&(Y===i.UNSIGNED_SHORT&&wt&&(nt=wt.RGB16_EXT),Y===i.SHORT&&wt&&(nt=wt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),S===i.RGBA){let rt=gt?Nr:ve.getTransfer(lt);Y===i.FLOAT&&(nt=i.RGBA32F),Y===i.HALF_FLOAT&&(nt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(nt=rt===be?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&wt&&(nt=wt.RGBA16_EXT),Y===i.SHORT&&wt&&(nt=wt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function d(C,S){let Y;return C?S===null||S===kn||S===ps?Y=i.DEPTH24_STENCIL8:S===cn?Y=i.DEPTH32F_STENCIL8:S===cr&&(Y=i.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===kn||S===ps?Y=i.DEPTH_COMPONENT24:S===cn?Y=i.DEPTH_COMPONENT32F:S===cr&&(Y=i.DEPTH_COMPONENT16),Y}function b(C,S){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ue&&C.minFilter!==on?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function P(C){let S=new WeakRef(C);n.get(C).__ref=S,m.add(S),v.register(C,S,S)}function I(C){let S=n.get(C).__ref;S!==void 0&&(m.delete(S),v.unregister(S))}function N(C){F(C.target)}function k(C){z(C.target)}function F(C){C.removeEventListener("dispose",N),I(C),et(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function z(C){C.removeEventListener("dispose",k),I(C),ct(C)}function Z(){for(let C of m){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?z(S):F(S))}m.clear(),f.clear()}function et(C){let S=n.get(C);if(S.__webglInit===void 0)return;let Y=C.source,dt=u.get(Y);if(dt){let lt=dt[S.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&W(C),Object.keys(dt).length===0&&u.delete(Y)}n.remove(C)}function W(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let Y=C.source,dt=u.get(Y);delete dt[S.__cacheKey],a.memory.textures--}function ct(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&F(Y),C.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(S.__webglFramebuffer[lt]))for(let gt=0;gt<S.__webglFramebuffer[lt].length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[lt][gt]);else i.deleteFramebuffer(S.__webglFramebuffer[lt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[lt])}else{if(Array.isArray(S.__webglFramebuffer))for(let lt=0;lt<S.__webglFramebuffer.length;lt++)i.deleteFramebuffer(S.__webglFramebuffer[lt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let lt=0;lt<S.__webglColorRenderbuffer.length;lt++)S.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[lt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let dt=C.textures;for(let lt=0,gt=dt.length;lt<gt;lt++){let wt=n.get(dt[lt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(dt[lt])}n.remove(C)}let it=0;function ot(){it=0}function Nt(){return it}function Ut(C){it=C}function ce(){let C=it;return C>=s.maxTextures&&le("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),it+=1,C}function J(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function yt(C,S){let Y=n.get(C);if(C.isVideoTexture&&Me(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let dt=C.image;if(dt===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{st(Y,C,S);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function zt(C,S){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){st(Y,C,S);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function Gt(C,S){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){st(Y,C,S);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function $(C,S){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){Tt(Y,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}let ne={[$n]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},Ee={[Ue]:i.NEAREST,[tl]:i.NEAREST_MIPMAP_NEAREST,[$c]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[od]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},H={[ud]:i.NEVER,[rh]:i.ALWAYS,[dd]:i.LESS,[ih]:i.LEQUAL,[fd]:i.EQUAL,[sh]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function G(C,S){let Y=S.magFilter,dt=S.minFilter;if(S.type===cn&&S.format!==Kn&&S.format!==oi&&t.has("OES_texture_float_linear")===!1&&((Y!==Ue||dt!==Ue&&dt!==tl)&&Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Ue,dt=dt!==Ue&&dt!==on&&S.mipmaps.length>0?tl:Ue),i.texParameteri(C,i.TEXTURE_WRAP_S,ne[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ne[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ne[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ee[Y]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ee[dt]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,H[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ue||S.minFilter!==$c&&S.minFilter!==fs||S.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function tt(C,S){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",N),P(S));let dt=S.source,lt=u.get(dt);lt===void 0&&(lt={},u.set(dt,lt));let gt=J(S);if(gt!==C.__cacheKey){lt[gt]===void 0&&(lt[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),lt[gt].usedTimes++;let wt=lt[C.__cacheKey];wt!==void 0&&(lt[C.__cacheKey].usedTimes--,wt.usedTimes===0&&W(S)),C.__cacheKey=gt,C.__webglTexture=lt[gt].texture}return Y}function j(C,S,Y){return Math.floor(Math.floor(C/Y)/S)}function ut(C,S,Y,dt){let gt=C.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Y,dt,S.data);else{gt.sort((It,D)=>It.start-D.start);let wt=0;for(let It=1;It<gt.length;It++){let D=gt[wt],at=gt[It],pt=D.start+D.count,Mt=j(at.start,S.width,4),Pt=j(D.start,S.width,4);at.start<=pt+1&&Mt===Pt&&j(at.start+at.count-1,S.width,4)===Mt?D.count=Math.max(D.count,at.start+at.count-D.start):(++wt,gt[wt]=at)}gt.length=wt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let It=0,D=gt.length;It<D;It++){let at=gt[It],pt=Math.floor(at.start/4),Mt=Math.ceil(at.count/4),Pt=pt%S.width,Dt=Math.floor(pt/S.width),Xt=Mt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Dt,Xt,ft,Y,dt,S.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function st(C,S,Y){let dt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(dt=i.TEXTURE_3D);let lt=tt(C,S),gt=S.source;e.bindTexture(dt,C.__webglTexture,i.TEXTURE0+Y);let wt=n.get(gt);if(gt.version!==wt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ft=ve.getPrimaries(ve.workingColorSpace),pe=S.colorSpace===bi?null:ve.getPrimaries(S.colorSpace),qt=S.colorSpace===bi||ft===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let rt=y(S.image,!1,s.maxTextureSize);rt=kt(S,rt);let St=r.convert(S.format,S.colorSpace),It=r.convert(S.type),D=w(S.internalFormat,St,It,S.normalized,S.colorSpace,S.isVideoTexture);G(dt,S);let at,pt=S.mipmaps,Mt=S.isVideoTexture!==!0,Pt=wt.__version===void 0||lt===!0,Dt=gt.dataReady,Xt=b(S,rt);if(S.isDepthTexture)D=d(S.format===oi,S.type),Pt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,D,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,D,rt.width,rt.height,0,St,It,null));else if(S.isDataTexture)if(pt.length>0){Mt&&Pt&&e.texStorage2D(i.TEXTURE_2D,Xt,D,pt[0].width,pt[0].height);for(let ft=0,pe=pt.length;ft<pe;ft++)at=pt[ft],Mt?Dt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,at.width,at.height,St,It,at.data):e.texImage2D(i.TEXTURE_2D,ft,D,at.width,at.height,0,St,It,at.data);S.generateMipmaps=!1}else Mt?(Pt&&e.texStorage2D(i.TEXTURE_2D,Xt,D,rt.width,rt.height),Dt&&ut(S,rt,St,It)):e.texImage2D(i.TEXTURE_2D,0,D,rt.width,rt.height,0,St,It,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Mt&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,D,pt[0].width,pt[0].height,rt.depth);for(let ft=0,pe=pt.length;ft<pe;ft++)if(at=pt[ft],S.format!==Gn)if(St!==null)if(Mt){if(Dt)if(S.layerUpdates.size>0){let qt=dh(at.width,at.height,S.format,S.type);for(let Lt of S.layerUpdates){let me=at.data.subarray(Lt*qt/at.data.BYTES_PER_ELEMENT,(Lt+1)*qt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Lt,at.width,at.height,1,St,me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,at.width,at.height,rt.depth,St,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,D,at.width,at.height,rt.depth,0,at.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,at.width,at.height,rt.depth,St,It,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,D,at.width,at.height,rt.depth,0,St,It,at.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Mt&&Pt&&e.texStorage2D(i.TEXTURE_2D,Xt,D,pt[0].width,pt[0].height);for(let ft=0,pe=pt.length;ft<pe;ft++)at=pt[ft],S.format!==Gn?St!==null?Mt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,at.width,at.height,St,at.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,D,at.width,at.height,0,at.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Dt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,at.width,at.height,St,It,at.data):e.texImage2D(i.TEXTURE_2D,ft,D,at.width,at.height,0,St,It,at.data)}else if(S.isDataArrayTexture)if(Mt){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,D,rt.width,rt.height,rt.depth),Dt)if(S.layerUpdates.size>0){let ft=dh(rt.width,rt.height,S.format,S.type);for(let pe of S.layerUpdates){let qt=rt.data.subarray(pe*ft/rt.data.BYTES_PER_ELEMENT,(pe+1)*ft/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,rt.width,rt.height,1,St,It,qt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,St,It,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,rt.width,rt.height,rt.depth,0,St,It,rt.data);else if(S.isData3DTexture)Mt?(Pt&&e.texStorage3D(i.TEXTURE_3D,Xt,D,rt.width,rt.height,rt.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,St,It,rt.data)):e.texImage3D(i.TEXTURE_3D,0,D,rt.width,rt.height,rt.depth,0,St,It,rt.data);else if(S.isFramebufferTexture){if(Pt)if(Mt)e.texStorage2D(i.TEXTURE_2D,Xt,D,rt.width,rt.height);else{let ft=rt.width,pe=rt.height;for(let qt=0;qt<Xt;qt++)e.texImage2D(i.TEXTURE_2D,qt,D,ft,pe,0,St,It,null),ft>>=1,pe>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==ft){ft.appendChild(rt),f.add(S),ft.onpaint=me=>{let Ae=me.changedElements;for(let Qe of f)Ae.includes(Qe.image)&&(Qe.needsUpdate=!0)},ft.requestPaint();return}let pe;try{pe=ft.getElementImageDefaultSize(rt)}catch(me){if(me.name!=="InvalidStateError")throw me;ft.requestPaint();return}let qt=Math.ceil(pe.width),Lt=Math.ceil(pe.height);if(qt===0||Lt===0)return;(Pt||C.__width!==qt||C.__height!==Lt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qt,Lt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=qt,C.__height=Lt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:qt,height:Lt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(Mt&&Pt){let ft=Kt(pt[0]);e.texStorage2D(i.TEXTURE_2D,Xt,D,ft.width,ft.height)}for(let ft=0,pe=pt.length;ft<pe;ft++)at=pt[ft],Mt?Dt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,St,It,at):e.texImage2D(i.TEXTURE_2D,ft,D,St,It,at);S.generateMipmaps=!1}else if(Mt){if(Pt){let ft=Kt(rt);e.texStorage2D(i.TEXTURE_2D,Xt,D,ft.width,ft.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,It,rt)}else e.texImage2D(i.TEXTURE_2D,0,D,St,It,rt);A(S)&&S.mipmapsAutoUpdate===!0&&M(dt),wt.__version=gt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Tt(C,S,Y){if(S.image.length!==6)return;let dt=tt(C,S),lt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Y);let gt=n.get(lt);if(lt.version!==gt.__version||dt===!0){e.activeTexture(i.TEXTURE0+Y);let wt=ve.getPrimaries(ve.workingColorSpace),nt=S.colorSpace===bi?null:ve.getPrimaries(S.colorSpace),rt=S.colorSpace===bi||wt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let St=S.isCompressedTexture||S.image[0].isCompressedTexture,It=S.image[0]&&S.image[0].isDataTexture,D=[];for(let Lt=0;Lt<6;Lt++)!St&&!It?D[Lt]=y(S.image[Lt],!0,s.maxCubemapSize):D[Lt]=It?S.image[Lt].image:S.image[Lt],D[Lt]=kt(S,D[Lt]);let at=D[0],pt=r.convert(S.format,S.colorSpace),Mt=r.convert(S.type),Pt=w(S.internalFormat,pt,Mt,S.normalized,S.colorSpace),Dt=S.isVideoTexture!==!0,Xt=gt.__version===void 0||dt===!0,ft=lt.dataReady,pe=b(S,at);G(i.TEXTURE_CUBE_MAP,S);let qt;if(S.isDepthTexture){if(Pt=d(S.format===oi,S.type),Xt)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,at.width,at.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Pt,at.width,at.height,0,pt,Mt,null)}else if(St){Dt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Pt,at.width,at.height);for(let Lt=0;Lt<6;Lt++){qt=D[Lt].mipmaps;for(let me=0;me<qt.length;me++){let Ae=qt[me];S.format!==Gn?pt!==null?Dt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me,0,0,Ae.width,Ae.height,pt,Ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me,Pt,Ae.width,Ae.height,0,Ae.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me,0,0,Ae.width,Ae.height,pt,Mt,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me,Pt,Ae.width,Ae.height,0,pt,Mt,Ae.data)}}}else{if(qt=S.mipmaps,Dt&&Xt){qt.length>0&&pe++;let Lt=Kt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Pt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(It){Dt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,D[Lt].width,D[Lt].height,pt,Mt,D[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Pt,D[Lt].width,D[Lt].height,0,pt,Mt,D[Lt].data);for(let me=0;me<qt.length;me++){let Qe=qt[me].image[Lt].image;Dt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me+1,0,0,Qe.width,Qe.height,pt,Mt,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me+1,Pt,Qe.width,Qe.height,0,pt,Mt,Qe.data)}}else{Dt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,pt,Mt,D[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Pt,pt,Mt,D[Lt]);for(let me=0;me<qt.length;me++){let Ae=qt[me];Dt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me+1,0,0,pt,Mt,Ae.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me+1,Pt,pt,Mt,Ae.image[Lt])}}}A(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),gt.__version=lt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function vt(C,S,Y,dt,lt,gt){let wt=r.convert(Y.format,Y.colorSpace),nt=r.convert(Y.type),rt=w(Y.internalFormat,wt,nt,Y.normalized,Y.colorSpace),St=n.get(S),It=n.get(Y);if(It.__renderTarget=S,!St.__hasExternalTextures){let D=Math.max(1,S.width>>gt),at=Math.max(1,S.height>>gt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,gt,rt,D,at,S.depth,0,wt,nt,null):e.texImage2D(lt,gt,rt,D,at,0,wt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,lt,It.__webglTexture,0,Yt(S)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,lt,It.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(C,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let dt=S.depthTexture,lt=dt&&dt.isDepthTexture?dt.type:null,gt=d(S.stencilBuffer,lt),wt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(S),gt,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(S),gt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,gt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,C)}else{let dt=S.textures;for(let lt=0;lt<dt.length;lt++){let gt=dt[lt],wt=r.convert(gt.format,gt.colorSpace),nt=r.convert(gt.type),rt=w(gt.internalFormat,wt,nt,gt.normalized,gt.colorSpace);mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(S),rt,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(S),rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,rt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(C,S,Y){let dt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(S.depthTexture);lt.__renderTarget=S;let gt=dt?S.depthTexture.image[0]:S.depthTexture.image;(!lt.__webglTexture||gt.width!==S.width||gt.height!==S.height)&&(gt.width=S.width,gt.height=S.height,S.depthTexture.needsUpdate=!0),dt?$(S.depthTexture,0):yt(S.depthTexture,0);let wt=lt.__webglTexture,nt=Yt(S),rt=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,St=S.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Kn)mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,rt,wt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,St,rt,wt,0);else if(S.depthTexture.format===oi)mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,rt,wt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,St,rt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(C){let S=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let dt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),dt){let lt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,dt.removeEventListener("dispose",lt)};dt.addEventListener("dispose",lt),S.__depthDisposeCallback=lt}S.__boundDepthTexture=dt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let dt=0;dt<6;dt++)Ft(S.__webglFramebuffer[dt],C,dt);else C.texture.mipmaps.length>0?Ft(S.__webglFramebuffer[0],C,0):Ft(S.__webglFramebuffer,C,0);else if(Y){S.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[dt]),S.__webglDepthbuffer[dt]===void 0)S.__webglDepthbuffer[dt]=i.createRenderbuffer(),Vt(S.__webglDepthbuffer[dt],C,!1);else{let lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,gt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Vt(S.__webglDepthbuffer,C,!1);else{let lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(C,S,Y){let dt=n.get(C);S!==void 0&&vt(dt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&fe(C)}function re(C){let S=C.texture,Y=n.get(C),dt=n.get(S);C.addEventListener("dispose",k),P(C);let lt=C.textures,gt=C.isWebGLCubeRenderTarget===!0,wt=lt.length>1;if(wt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=S.version,a.memory.textures++),gt){Y.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0){Y.__webglFramebuffer[nt]=[];for(let rt=0;rt<S.mipmaps.length;rt++)Y.__webglFramebuffer[nt][rt]=i.createFramebuffer()}else Y.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let nt=0;nt<S.mipmaps.length;nt++)Y.__webglFramebuffer[nt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(wt)for(let nt=0,rt=lt.length;nt<rt;nt++){let St=n.get(lt[nt]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&mt(C)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let nt=0;nt<lt.length;nt++){let rt=lt[nt];Y.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[nt]);let St=r.convert(rt.format,rt.colorSpace),It=r.convert(rt.type),D=w(rt.internalFormat,St,It,rt.normalized,rt.colorSpace,C.isXRRenderTarget===!0),at=Yt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),G(i.TEXTURE_CUBE_MAP,S);for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)vt(Y.__webglFramebuffer[nt][rt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,rt);else vt(Y.__webglFramebuffer[nt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);A(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let nt=0,rt=lt.length;nt<rt;nt++){let St=lt[nt],It=n.get(St),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,It.__webglTexture),G(D,St),vt(Y.__webglFramebuffer,C,St,i.COLOR_ATTACHMENT0+nt,D,0),A(St)&&M(D)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,dt.__webglTexture),G(nt,S),S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)vt(Y.__webglFramebuffer[rt],C,S,i.COLOR_ATTACHMENT0,nt,rt);else vt(Y.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,nt,0);A(S)?M(nt):S.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&fe(C)}function L(C){let S=C.textures;for(let Y=0,dt=S.length;Y<dt;Y++){let lt=S[Y];if(A(lt)&&lt.mipmapsAutoUpdate===!0){let gt=T(C),wt=n.get(lt).__webglTexture;e.bindTexture(gt,wt),M(gt),e.unbindTexture()}}}let xt=[];function Zt(C){if(C.samples>0){if(mt(C)===!1){let S=C.textures,Y=C.width,dt=C.height,lt=i.COLOR_BUFFER_BIT,gt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(C),nt=S.length>1;if(nt)for(let St=0;St<S.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let St=0;St<S.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let It=n.get(S[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,Y,dt,0,0,Y,dt,lt,i.NEAREST),l===!0&&(xt.length=0,xt.push(i.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&xt.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let St=0;St<S.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let It=n.get(S[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Yt(C){return Math.min(s.maxSamples,C.samples)}function mt(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Me(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function kt(C,S){let Y=C.colorSpace,dt=C.format,lt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==Dr&&Y!==bi&&(ve.getTransfer(Y)===be?(dt!==Gn||lt!==gn)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",Y)),S}function Kt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=ot,this.getTextureUnits=Nt,this.setTextureUnits=Ut,this.setTexture2D=yt,this.setTexture2DArray=zt,this.setTexture3D=Gt,this.setTextureCube=$,this.rebindTextures=te,this.setupRenderTarget=re,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=mt,this.dispose=Z}function V_(i,t){function e(n,s=bi){let r,a=ve.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kc)return i.BYTE;if(n===Qc)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===eh)return i.ALPHA;if(n===nh)return i.RGB;if(n===Gn)return i.RGBA;if(n===Kn)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ol)return i.RGBA_INTEGER;if(n===ha||n===ua||n===da||n===fa)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ll||n===cl||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===fl||n===pl||n===ml||n===gl||n===pa||n===xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===fl)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ml)return r.COMPRESSED_R11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pa)return r.COMPRESSED_RG11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===Dl||n===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ul||n===Fl||n===ma||n===Ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var W_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X_=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ii({vertexShader:W_,fragmentShader:X_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,m=null,v=typeof XRWebGLBinding<"u",g=new Ah,x={},y=e.getContextAttributes(),A=null,M=null,T=[],w=[],d=new Rt,b=null,P=null,I=new an;I.viewport=new Te;let N=new an;N.viewport=new Te;let k=[I,N],F=new Ko,z=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let yt=T[J];return yt===void 0&&(yt=new js,T[J]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(J){let yt=T[J];return yt===void 0&&(yt=new js,T[J]=yt),yt.getGripSpace()},this.getHand=function(J){let yt=T[J];return yt===void 0&&(yt=new js,T[J]=yt),yt.getHandSpace()};function et(J){let yt=w.indexOf(J.inputSource);if(yt===-1)return;let zt=T[yt];zt!==void 0&&(zt.update(J.inputSource,J.frame,c||a),zt.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ct);for(let J=0;J<T.length;J++){let yt=w[J];yt!==null&&(w[J]=null,T[J].disconnect(yt))}z=null,Z=null,g.reset();for(let J in x)delete x[J];if(t.setRenderTarget(A),u=null,p=null,f=null,s=null,M=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(d.width,d.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ct),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(d),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,Gt=null,$=null;y.depth&&($=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=y.stencil?oi:Kn,Gt=y.stencil?ps:kn);let ne={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(ne),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new vn(p.textureWidth,p.textureHeight,{format:Gn,type:gn,depthTexture:new yi(p.textureWidth,p.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let zt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,zt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new vn(u.framebufferWidth,u.framebufferHeight,{format:Gn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ct(J){for(let yt=0;yt<J.removed.length;yt++){let zt=J.removed[yt],Gt=w.indexOf(zt);Gt>=0&&(w[Gt]=null,T[Gt].disconnect(zt))}for(let yt=0;yt<J.added.length;yt++){let zt=J.added[yt],Gt=w.indexOf(zt);if(Gt===-1){for(let ne=0;ne<T.length;ne++)if(ne>=w.length){w.push(zt),Gt=ne;break}else if(w[ne]===null){w[ne]=zt,Gt=ne;break}if(Gt===-1)break}let $=T[Gt];$&&$.connect(zt)}}function it(J,yt){yt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(yt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let yt=J.near,zt=J.far;g.texture!==null&&(g.depthNear>0&&(yt=g.depthNear),g.depthFar>0&&(zt=g.depthFar)),F.near=N.near=I.near=yt,F.far=N.far=I.far=zt,(z!==F.near||Z!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,Z=F.far),F.layers.mask=J.layers.mask|6,I.layers.mask=F.layers.mask&-5,N.layers.mask=F.layers.mask&-3;let Gt=J.parent,$=F.cameras;it(F,Gt);for(let ne=0;ne<$.length;ne++)it($[ne],Gt);F.projectionMatrix.copy(I.projectionMatrix),F.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),ot(J,F,Gt)};function ot(J,yt,zt){zt===null?J.matrix.copy(yt.matrixWorld):(J.matrix.copy(zt.matrixWorld),J.matrix.invert(),J.matrix.multiply(yt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(yt.projectionMatrix),J.projectionMatrixInverse.copy(yt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Eo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(J){return x[J]};let Nt=null;function Ut(J,yt){if(h=yt.getViewerPose(c||a),m=yt,h!==null){let zt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Gt=!1;zt.length!==F.cameras.length&&(F.cameras.length=0,Gt=!0);for(let H=0;H<zt.length;H++){let G=zt[H],tt=null;if(u!==null)tt=u.getViewport(G);else{let ut=f.getViewSubImage(p,G);tt=ut.viewport,H===0&&(t.setRenderTargetTextures(M,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(M))}let j=k[H];j===void 0&&(j=new an,j.layers.enable(H),j.viewport=new Te,k[H]=j),j.matrix.fromArray(G.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(G.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(tt.x,tt.y,tt.width,tt.height),H===0&&(F.matrix.copy(j.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Gt===!0&&F.cameras.push(j)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let H=f.getDepthInformation(zt[0]);H&&H.isValid&&H.texture&&g.init(H,s.renderState)}if($&&$.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let H=0;H<zt.length;H++){let G=zt[H].camera;if(G){let tt=x[G];tt||(tt=new Wr,x[G]=tt);let j=f.getCameraImage(G);tt.sourceTexture=j}}}}for(let zt=0;zt<T.length;zt++){let Gt=w[zt],$=T[zt];Gt!==null&&$!==void 0&&$.update(Gt,yt,c||a)}Nt&&Nt(J,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),m=null}let ce=new Qd;ce.setAnimationLoop(Ut),this.setAnimationLoop=function(J){Nt=J},this.dispose=function(){}}},q_=new we,cf=new ue;cf.set(-1,0,0,0,1,0,0,0,1);function Y_(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,ch(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,y,A,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),p(g,x),x.isMeshPhysicalMaterial&&u(g,x,M)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),v(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,y,A):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===$e&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===$e&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let y=t.get(x),A=y.envMap,M=y.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(q_.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(cf),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,y,A){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*y,g.scale.value=A*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function p(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,y){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===$e&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function v(g,x){let y=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z_(i,t,e,n){let s={},r={};function a(y,A){let M=A.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,A){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",g));let T=A.program;n.updateUBOMapping(y,T);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let A=i.createBuffer(),M=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],M=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,d=M.length;w<d;w++){let b=M[w];if(Array.isArray(b))for(let P=0,I=b.length;P<I;P++)h(b[P],w,P,T);else h(b,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,A,M,T){if(p(y,A,M,T)===!0){let w=y.__offset,d=y.value;if(Array.isArray(d)){let b=0;for(let P=0;P<d.length;P++){let I=d[P],N=v(I,!0);f(I,y.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function f(y,A,M){typeof y=="number"||typeof y=="boolean"?A[M]=y:y.isMatrix3?(A[M]=y.elements[0],A[M+1]=y.elements[1],A[M+2]=y.elements[2],A[M+3]=0,A[M+4]=y.elements[3],A[M+5]=y.elements[4],A[M+6]=y.elements[5],A[M+7]=0,A[M+8]=y.elements[6],A[M+9]=y.elements[7],A[M+10]=y.elements[8],A[M+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-M),M):y.toArray(A,M)}function p(y,A,M,T){let w=y.value,d=A+"_"+M;if(Array.isArray(w)){T[d]===void 0&&(T[d]=[]);let b=T[d],P=!1;for(let I=0;I<w.length;I++)u(w[I],b,I)===!0&&(P=!0);return P}return u(w,T,d)}function u(y,A,M){if(A[M]===void 0)return typeof y=="number"||typeof y=="boolean"?A[M]=y:ArrayBuffer.isView(y)?A[M]=y.slice():A[M]=y.clone(),!0;{let T=A[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return A[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){let A=y.uniforms,M=0,T=16;for(let d=0,b=A.length;d<b;d++){let P=Array.isArray(A[d])?A[d]:[A[d]];for(let I=0,N=P.length;I<N;I++){let k=P[I],F=Array.isArray(k.value)?k.value:[k.value],z=Array.isArray(A[d])||Array.isArray(k.value),Z=M;for(let W=0,ct=F.length;W<ct;W++){let it=F[W],ot=v(it,z),Nt=M%T,Ut=Nt%ot.boundary,ce=Nt+Ut;M+=Ut,ce!==0&&T-ce<ot.storage&&(M+=T-ce),W===0&&(Z=M),M+=ot.storage}let et=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new et((M-Z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=Z}}let w=M%T;return w>0&&(M+=T-w),y.__size=M,y.__cache={},this}function v(y,A){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):le("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let A=y.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:x}}var J_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function $_(){return li===null&&(li=new Hr(J_,16,16,Wi,Hn),li.name="DFG_LUT",li.minFilter=on,li.magFilter=on,li.wrapS=Jn,li.wrapT=Jn,li.generateMipmaps=!1,li.needsUpdate=!0),li}var Wl=class{constructor(t={}){let{canvas:e=gd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=gn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=u,g=new Set([ol,al,rl]),x=new Set([gn,kn,cr,ps,nl,il]),y=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,d=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,k=null,F=null,z=null,Z=null;this._outputColorSpace=Fe;let et=0,W=0,ct=null,it=-1,ot=null,Nt=new Te,Ut=new Te,ce=null,J=new jt(0),yt=0,zt=e.width,Gt=e.height,$=1,ne=null,Ee=null,H=new Te(0,0,zt,Gt),G=new Te(0,0,zt,Gt),tt=!1,j=new Fi,ut=new Co,st=!1,Tt=!1,vt=new we,Vt=new B,Ft=new Te,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function re(){return ct===null?$:1}let L=n;function xt(E,O){return e.getContext(E,O)}let Zt,Yt,mt,Me,kt,Kt,C,S,Y,dt,lt,gt,wt,nt,rt,St,It,D,at,pt,Mt,Pt,Dt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),L===null){let O="webgl2";if(L=xt(O,E),L===null)throw xt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(E){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),ae("WebGLRenderer: "+E.message),E}function Xt(){Zt=new ox(L),Zt.init(),Mt=new V_(L,Zt),Yt=new $g(L,Zt,t,Mt),mt=new H_(L,Zt),Yt.reversedDepthBuffer&&p&&mt.buffers.depth.setReversed(!0),F=L.createFramebuffer(),z=L.createFramebuffer(),Z=L.createFramebuffer(),Me=new hx(L),kt=new A_,Kt=new G_(L,Zt,mt,kt,Yt,Mt,Me),C=new ax(I),S=new cm(L),Pt=new Zg(L,S),Y=new lx(L,S,Me,Pt),dt=new dx(L,Y,S,Pt,Me),D=new ux(L,Yt,Kt),rt=new Kg(kt),lt=new T_(I,C,Zt,Yt,Pt,rt),gt=new Y_(I,kt),wt=new C_,nt=new U_(Zt),It=new Yg(I,C,mt,dt,m,l),St=new k_(I,dt,Yt),Dt=new Z_(L,Me,Yt,mt),at=new Jg(L,Zt,Me),pt=new cx(L,Zt,Me),Me.programs=lt.programs,I.capabilities=Yt,I.extensions=Zt,I.properties=kt,I.renderLists=wt,I.shadowMap=St,I.state=mt,I.info=Me}v!==gn&&(P=new px(v,e.width,e.height,o,s,r));let ft=new Rh(I,L);this.xr=ft,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=Zt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Zt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(E){E===void 0||E===$||($=E,this.setSize(zt,Gt,!1))},this.getSize=function(E){return E.set(zt,Gt)},this.setSize=function(E,O,Q=!0){if(ft.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}zt=E,Gt=O,e.width=Math.floor(E*$),e.height=Math.floor(O*$),Q===!0&&(e.style.width=E+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(zt*$,Gt*$).floor()},this.setDrawingBufferSize=function(E,O,Q){zt=E,Gt=O,$=Q,e.width=Math.floor(E*Q),e.height=Math.floor(O*Q),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(v===gn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Nt)},this.getViewport=function(E){return E.copy(H)},this.setViewport=function(E,O,Q,q){E.isVector4?H.set(E.x,E.y,E.z,E.w):H.set(E,O,Q,q),mt.viewport(Nt.copy(H).multiplyScalar(re()).round())},this.getScissor=function(E){return E.copy(G)},this.setScissor=function(E,O,Q,q){E.isVector4?G.set(E.x,E.y,E.z,E.w):G.set(E,O,Q,q),mt.scissor(Ut.copy(G).multiplyScalar(re()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(E){mt.setScissorTest(tt=E)},this.setOpaqueSort=function(E){ne=E},this.setTransparentSort=function(E){Ee=E},this.getClearColor=function(E){return E.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Q=!0){let q=0;if(E){let K=!1;if(ct!==null){let Ct=ct.texture.format;K=g.has(Ct)}if(K){let Ct=ct.texture.type,Wt=x.has(Ct),At=It.getClearColor(),Ot=It.getClearAlpha(),Jt=At.r,se=At.g,_=At.b;Wt?(y[0]=Jt,y[1]=se,y[2]=_,y[3]=Ot,L.clearBufferuiv(L.COLOR,0,y)):(A[0]=Jt,A[1]=se,A[2]=_,A[3]=Ot,L.clearBufferiv(L.COLOR,0,A))}else q|=L.COLOR_BUFFER_BIT}O&&(q|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),k=E},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),P!==null&&P.dispose(),It.dispose(),wt.dispose(),nt.dispose(),Kt.dispose(),kt.dispose(),C.dispose(),dt.dispose(),Y.dispose(),Pt.dispose(),Dt.dispose(),lt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",je),ft.removeEventListener("sessionend",Es),In.stop()};function pe(E){E.preventDefault(),Ur("WebGLRenderer: Context Lost."),N=!0}function qt(){Ur("WebGLRenderer: Context Restored."),N=!1;let E=Me.autoReset,O=St.enabled,Q=St.autoUpdate,q=St.needsUpdate,K=St.type;Xt(),Me.autoReset=E,St.enabled=O,St.autoUpdate=Q,St.needsUpdate=q,St.type=K}function Lt(E){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function me(E){let O=E.target;O.removeEventListener("dispose",me),Ae(O)}function Ae(E){Qe(E),kt.remove(E)}function Qe(E){let O=kt.get(E).programs;O!==void 0&&(O.forEach(function(Q){lt.releaseProgram(Q)}),(E.isShaderMaterial||E.isNodeMaterial)&&lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Q,q,K,Ct){O===null&&(O=fe);let Wt=K.isMesh&&K.matrixWorld.determinantAffine()<0,At=_r(E,O,Q,q,K);mt.setMaterial(q,Wt);let Ot=Q.index,Jt=1;if(q.wireframe===!0){if(Ot=Y.getWireframeAttribute(Q),Ot===void 0)return;Jt=2}let se=Q.drawRange,_=Q.attributes.position,R=se.start*Jt,U=(se.start+se.count)*Jt;Ct!==null&&(R=Math.max(R,Ct.start*Jt),U=Math.min(U,(Ct.start+Ct.count)*Jt)),Ot!==null?(R=Math.max(R,0),U=Math.min(U,Ot.count)):_!=null&&(R=Math.max(R,0),U=Math.min(U,_.count));let X=U-R;if(X<0||X===1/0)return;Pt.setup(K,q,At,Q,Ot);let ht,Et=at;if(Ot!==null&&(ht=S.get(Ot),Et=pt,Et.setIndex(ht)),K.isMesh)q.wireframe===!0?(mt.setLineWidth(q.wireframeLinewidth*re()),Et.setMode(L.LINES)):Et.setMode(L.TRIANGLES);else if(K.isLine){let $t=q.linewidth;$t===void 0&&($t=1),mt.setLineWidth($t*re()),K.isLineSegments?Et.setMode(L.LINES):K.isLineLoop?Et.setMode(L.LINE_LOOP):Et.setMode(L.LINE_STRIP)}else K.isPoints?Et.setMode(L.POINTS):K.isSprite&&Et.setMode(L.TRIANGLES);if(K.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))Et.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let $t=K._multiDrawStarts,V=K._multiDrawCounts,Qt=K._multiDrawCount,_t=Ot?S.get(Ot).bytesPerElement:1,he=kt.get(q).currentProgram.getUniforms();for(let ge=0;ge<Qt;ge++)he.setValue(L,"_gl_DrawID",ge),Et.render($t[ge]/_t,V[ge])}else if(K.isInstancedMesh)Et.renderInstances(R,X,K.count);else if(Q.isInstancedBufferGeometry){let $t=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,V=Math.min(Q.instanceCount,$t);Et.renderInstances(R,X,V)}else Et.render(R,X)};function ui(E,O,Q,q){k!==null&&E.isNodeMaterial&&k.setObject(q,E),st===!0&&rt.setState(E,Q,!1),E.transparent===!0&&E.side===ze&&E.forceSinglePass===!1?(E.side=$e,E.needsUpdate=!0,Ts(E,O,q),E.side=We,E.needsUpdate=!0,Ts(E,O,q),E.side=ze):Ts(E,O,q)}this.compile=function(E,O,Q=null){Q===null&&(Q=E),k!==null&&k.renderStart(E,O,Q),w=nt.get(Q),w.init(O),b.push(w),Q.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),E!==Q&&E.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),Tt=this.localClippingEnabled,st=rt.init(this.clippingPlanes,Tt),st===!0&&rt.setGlobalState(this.clippingPlanes,O),k!==null&&St.render(w.state.shadowsArray,Q,O);let q=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ct=K.material;if(Ct)if(Array.isArray(Ct))for(let Wt=0;Wt<Ct.length;Wt++){let At=Ct[Wt];ui(At,Q,O,K),q.add(At)}else ui(Ct,Q,O,K),q.add(Ct)}),w=b.pop(),k!==null&&k.renderEnd(),q},this.compileAsync=function(E,O,Q=null){let q=this.compile(E,O,Q);return new Promise(K=>{function Ct(){if(q.forEach(function(Wt){let Ot=kt.get(Wt).currentProgram;(Ot===void 0||Ot.isReady())&&q.delete(Wt)}),q.size===0){K(E);return}setTimeout(Ct,10)}Zt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let bs=null;function ws(E){bs&&bs(E)}function je(){In.stop()}function Es(){In.start()}let In=new Qd;In.setAnimationLoop(ws),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(E){bs=E,ft.setAnimationLoop(E),E===null?In.stop():In.start()},ft.addEventListener("sessionstart",je),ft.addEventListener("sessionend",Es),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(E,O);let Q=ft.enabled===!0&&ft.isPresenting===!0,q=P!==null&&(ct===null||Q)&&P.begin(I,ct);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(O),O=ft.getCamera()),E.isScene===!0&&E.onBeforeRender(I,E,O,ct),w=nt.get(E,b.length),w.init(O),w.state.textureUnits=Kt.getTextureUnits(),b.push(w),vt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ut.setFromArrayCamera(O):j.setFromProjectionMatrix(vt,En,O.reversedDepth),Tt=this.localClippingEnabled,st=rt.init(this.clippingPlanes,Tt),T=wt.get(E,d.length),T.init(),d.push(T),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Wt=I.xr.getDepthSensingMesh();Wt!==null&&di(Wt,O,-1/0,I.sortObjects)}di(E,O,0,I.sortObjects),T.finish(),k!==null&&k.updateLights(w.state.lightsArray),I.sortObjects===!0&&T.sort(ne,Ee),te=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,te&&It.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),st===!0&&rt.beginShadows();let K=w.state.shadowsArray;if(St.render(K,E,O),st===!0&&rt.endShadows(),(q&&P.hasRenderPass())===!1){let Wt=T.opaque,At=T.transmissive;if(w.setupLights(),O.isArrayCamera){let Ot=O.cameras;if(At.length>0)for(let Jt=0,se=Ot.length;Jt<se;Jt++){let _=Ot[Jt];Pi(Wt,At,E,_)}te&&It.render(E);for(let Jt=0,se=Ot.length;Jt<se;Jt++){let _=Ot[Jt];Ia(T,E,_,_.viewport)}}else At.length>0&&Pi(Wt,At,E,O),te&&It.render(E),Ia(T,E,O)}ct!==null&&W===0&&(Kt.updateMultisampleRenderTarget(ct),Kt.updateRenderTargetMipmap(ct)),q&&P.end(I),E.isScene===!0&&E.onAfterRender(I,E,O),Pt.resetDefaultState(),it=-1,ot=null,b.pop(),b.length>0?(w=b[b.length-1],Kt.setTextureUnits(w.state.textureUnits),st===!0&&rt.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,d.pop(),d.length>0?T=d[d.length-1]:T=null,k!==null&&k.renderEnd()};function di(E,O,Q,q){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Wt=O.isArrayCamera?ut:j;if(!E.frustumCulled||E.intersectsFrustum(Wt)){q&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(vt);let At=dt.update(E),Ot=E.material;Ot.visible&&T.push(E,At,Ot,Q,Ft.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Wt=O.isArrayCamera?ut:j;if(!E.frustumCulled||E.intersectsFrustum(Wt)){let At=dt.update(E),Ot=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ft.copy(At.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(vt)),Array.isArray(Ot)){let Jt=At.groups;for(let se=0,_=Jt.length;se<_;se++){let R=Jt[se],U=Ot[R.materialIndex];U&&U.visible&&T.push(E,At,U,Q,Ft.z,R,O)}}else Ot.visible&&T.push(E,At,Ot,Q,Ft.z,null,O)}}}let Ct=E.children;for(let Wt=0,At=Ct.length;Wt<At;Wt++)di(Ct[Wt],O,Q,q)}function Ia(E,O,Q,q){let{opaque:K,transmissive:Ct,transparent:Wt}=E;w.setupLightsView(Q),st===!0&&rt.setGlobalState(I.clippingPlanes,Q),q&&mt.viewport(Nt.copy(q)),K.length>0&&bn(K,O,Q),Ct.length>0&&bn(Ct,O,Q),Wt.length>0&&bn(Wt,O,Q),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Pi(E,O,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let R=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new vn(1,1,{generateMipmaps:!0,type:R?Hn:gn,minFilter:fs,samples:Math.max(4,Yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Ct=w.state.transmissionRenderTarget[q.id],Wt=q.viewport||Nt;Ct.setSize(Wt.z*I.transmissionResolutionScale,Wt.w*I.transmissionResolutionScale);let At=I.getRenderTarget(),Ot=I.getActiveCubeFace(),Jt=I.getActiveMipmapLevel();I.setRenderTarget(Ct),I.getClearColor(J),yt=I.getClearAlpha(),yt<1&&I.setClearColor(16777215,.5),I.clear(),te&&It.render(Q);let se=I.toneMapping;I.toneMapping=ai;let _=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),st===!0&&rt.setGlobalState(I.clippingPlanes,q),bn(E,Q,q),Kt.updateMultisampleRenderTarget(Ct),Kt.updateRenderTargetMipmap(Ct),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let R=!1;for(let U=0,X=O.length;U<X;U++){let ht=O[U],{object:Et,geometry:$t,material:V,group:Qt}=ht;if(V.side===ze&&Et.layers.test(q.layers)){let _t=V.side;V.side=$e,V.needsUpdate=!0,xr(Et,Q,q,$t,V,Qt),V.side=_t,V.needsUpdate=!0,R=!0}}R===!0&&(Kt.updateMultisampleRenderTarget(Ct),Kt.updateRenderTargetMipmap(Ct))}I.setRenderTarget(At,Ot,Jt),I.setClearColor(J,yt),_!==void 0&&(q.viewport=_),I.toneMapping=se}function bn(E,O,Q){let q=O.isScene===!0?O.overrideMaterial:null;for(let K=0,Ct=E.length;K<Ct;K++){let Wt=E[K],{object:At,geometry:Ot,group:Jt}=Wt,se=Wt.material;se.allowOverride===!0&&q!==null&&(se=q),At.layers.test(Q.layers)&&xr(At,O,Q,Ot,se,Jt)}}function xr(E,O,Q,q,K,Ct){k!==null&&K.isNodeMaterial&&k.setObject(E,K),E.onBeforeRender(I,O,Q,q,K,Ct),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(I,O,Q,q,E,Ct),K.transparent===!0&&K.side===ze&&K.forceSinglePass===!1?(K.side=$e,K.needsUpdate=!0,I.renderBufferDirect(Q,O,q,K,E,Ct),K.side=We,K.needsUpdate=!0,I.renderBufferDirect(Q,O,q,K,E,Ct),K.side=ze):I.renderBufferDirect(Q,O,q,K,E,Ct),E.onAfterRender(I,O,Q,q,K,Ct)}function $i(E){let O=0;for(let Q of E)Q.texture!==null&&O++;return O}function Ts(E,O,Q){O.isScene!==!0&&(O=fe);let q=kt.get(E),K=w.state.lights,Ct=w.state.shadowsArray,Wt=K.state.version,At=lt.getParameters(E,K.state,Ct,O,Q,w.state.lightProbeGridArray),Ot=lt.getProgramCacheKey(At),Jt=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let se=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=C.get(E.envMap||q.environment,se),q.envMapRotation=q.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Jt===void 0&&(E.addEventListener("dispose",me),Jt=new Map,q.programs=Jt,q.programVariants=new Map);let _=Jt.get(Ot);if(_!==void 0){if(q.currentProgram===_&&q.lightsStateVersion===Wt)return Pa(E,At),_}else At.uniforms=lt.getUniforms(E),k!==null&&E.isNodeMaterial&&k.build(E,Q,At),E.onBeforeCompile(At,I),_=lt.acquireProgram(At,Ot),Jt.set(Ot,_),q.uniforms=At.uniforms;let R=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(R.clippingPlanes=rt.uniform),Pa(E,At),q.needsLights=La(E),q.lightsStateVersion=Wt,q.needsLights&&(R.ambientLightColor.value=K.state.ambient,R.sunLights.value=K.state.sun,R.sunLightShadows.value=K.state.sunShadow,R.directionalLights.value=K.state.directional,R.directionalLightShadows.value=K.state.directionalShadow,R.spotLights.value=K.state.spot,R.spotLightShadows.value=K.state.spotShadow,R.rectAreaLights.value=K.state.rectArea,R.ltc_1.value=K.state.rectAreaLTC1,R.ltc_2.value=K.state.rectAreaLTC2,R.pointLights.value=K.state.point,R.pointLightShadows.value=K.state.pointShadow,R.hemisphereLights.value=K.state.hemi,R.sunShadowMatrix.value=K.state.sunShadowMatrix,R.sunShadowCascade.value=K.state.sunShadowCascade,R.directionalShadowMatrix.value=K.state.directionalShadowMatrix,R.spotLightMatrix.value=K.state.spotLightMatrix,R.spotLightMap.value=K.state.spotLightMap,R.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=$i(w.state.lightProbeGridArray),q.currentProgram=_,q.uniformsList=null,_}function fn(E,O,Q,q,K){let Ct=kt.get(E),Wt=Ct.currentProgram.id+","+q+","+K,At=Ct.programVariants.get(Wt);return At===void 0?(At=Ts(E,O,Q),Ct.programVariants.set(Wt,At)):(Ct.currentProgram=At,Ct.uniformsList=null,Ct.outputColorSpace=q,Ct.toneMapping=K),At}function Ze(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=hr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Pa(E,O){let Q=kt.get(E);Q.outputColorSpace=O.outputColorSpace,Q.batching=O.batching,Q.batchingColor=O.batchingColor,Q.instancing=O.instancing,Q.instancingColor=O.instancingColor,Q.instancingMorph=O.instancingMorph,Q.skinning=O.skinning,Q.morphTargets=O.morphTargets,Q.morphNormals=O.morphNormals,Q.morphColors=O.morphColors,Q.morphTargetsCount=O.morphTargetsCount,Q.numClippingPlanes=O.numClippingPlanes,Q.numIntersection=O.numClipIntersection,Q.vertexAlphas=O.vertexAlphas,Q.vertexTangents=O.vertexTangents,Q.toneMapping=O.toneMapping}function _r(E,O,Q,q,K){O.isScene!==!0&&(O=fe),Kt.resetTextureUnits();let Ct=O.fog,Wt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,At=ct===null?I.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ve.workingColorSpace,Ot=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Jt=C.get(q.envMap||Wt,Ot),se=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,_=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),R=!!Q.morphAttributes.position,U=!!Q.morphAttributes.normal,X=!!Q.morphAttributes.color,ht=ai;q.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ht=I.toneMapping);let Et=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,$t=Et!==void 0?Et.length:0,V=kt.get(q),Qt=w.state.lights;if(st===!0&&(Tt===!0||E!==ot)){let Ie=E===ot&&q.id===it;rt.setState(q,E,Ie)}let _t=!1,he=!1;q.version===V.__version?V.needsLights&&V.lightsStateVersion!==Qt.state.version||K.isBatchedMesh&&V.batching===!1||!K.isBatchedMesh&&V.batching===!0||K.isBatchedMesh&&V.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&V.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&V.instancing===!1||!K.isInstancedMesh&&V.instancing===!0||K.isSkinnedMesh&&V.skinning===!1||!K.isSkinnedMesh&&V.skinning===!0||K.isInstancedMesh&&V.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&V.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&V.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&V.instancingMorph===!1&&K.morphTexture!==null||V.envMap!==Jt||q.fog===!0&&V.fog!==Ct||V.numClippingPlanes!==void 0&&(V.numClippingPlanes!==rt.numPlanes||V.numIntersection!==rt.numIntersection)||V.vertexAlphas!==se||V.vertexTangents!==_||V.morphTargets!==R||V.morphNormals!==U||V.morphColors!==X||V.morphTargetsCount!==$t||V.numLightProbeGrids!==$i(w.state.lightProbeGridArray)?_t=!0:(V.outputColorSpace!==At||V.toneMapping!==ht)&&(he=!0):(_t=!0,V.__version=q.version);let ge=V.currentProgram;(_t===!0||he===!0)&&(ge=he===!0?fn(q,O,K,At,ht):Ts(q,O,K),k&&q.isNodeMaterial&&k.onUpdateProgram(q,ge,V));let sn=!1,bt=!1,ye=!1,oe=ge.getUniforms(),Be=V.uniforms;if(mt.useProgram(ge.program)&&(sn=!0,bt=!0,ye=!0),q.id!==it&&(it=q.id,bt=!0),sn||ot!==E){mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),oe.setValue(L,"projectionMatrix",E.projectionMatrix),oe.setValue(L,"viewMatrix",E.matrixWorldInverse);let Ge=oe.map.cameraPosition;Ge!==void 0&&Ge.setValue(L,Vt.setFromMatrixPosition(E.matrixWorld)),Yt.logarithmicDepthBuffer&&oe.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&oe.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),ot!==E&&(ot=E,bt=!0,ye=!0)}if(V.needsLights&&(Qt.state.sunShadowMap.length>0&&oe.setValue(L,"sunShadowMap",Qt.state.sunShadowMap,Kt),Qt.state.directionalShadowMap.length>0&&oe.setValue(L,"directionalShadowMap",Qt.state.directionalShadowMap,Kt),Qt.state.spotShadowMap.length>0&&oe.setValue(L,"spotShadowMap",Qt.state.spotShadowMap,Kt),Qt.state.pointShadowMap.length>0&&oe.setValue(L,"pointShadowMap",Qt.state.pointShadowMap,Kt)),K.isSkinnedMesh){oe.setOptional(L,K,"bindMatrix"),oe.setOptional(L,K,"bindMatrixInverse");let Ie=K.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),oe.setValue(L,"boneTexture",Ie.boneTexture,Kt))}K.isBatchedMesh&&(oe.setOptional(L,K,"batchingTexture"),oe.setValue(L,"batchingTexture",K._matricesTexture,Kt),oe.setOptional(L,K,"batchingIdTexture"),oe.setValue(L,"batchingIdTexture",K._indirectTexture,Kt),oe.setOptional(L,K,"batchingColorTexture"),K._colorsTexture!==null&&oe.setValue(L,"batchingColorTexture",K._colorsTexture,Kt));let Pn=Q.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&D.update(K,Q,ge),(bt||V.receiveShadow!==K.receiveShadow)&&(V.receiveShadow=K.receiveShadow,oe.setValue(L,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(Be.envMapIntensity.value=O.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=$_()),bt){if(oe.setValue(L,"toneMappingExposure",I.toneMappingExposure),V.needsLights&&pn(Be,ye),Ct&&q.fog===!0&&gt.refreshFogUniforms(Be,Ct),gt.refreshMaterialUniforms(Be,q,$,Gt,w.state.transmissionRenderTarget[E.id]),V.needsLights&&V.numLightProbeGrids>0){let Ie=M,Ge=0;for(let qn of w.state.lightProbeGridArray)qn.texture!==null&&(Ie.textures[Ge]=qn.texture,Ie.min[Ge]=qn.boundingBox.min,Ie.max[Ge]=qn.boundingBox.max,Ie.resolution[Ge]=qn.resolution,Ie.intensity[Ge]=qn.intensity,Ge++);for(let qn in Ie)Ie[qn].length=Ge;Be.probesSH.value=Ie.textures,Be.probesMin.value=Ie.min,Be.probesMax.value=Ie.max,Be.probesResolution.value=Ie.resolution,Be.probesIntensity.value=Ie.intensity}hr.upload(L,Ze(V),Be,Kt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(hr.upload(L,Ze(V),Be,Kt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&oe.setValue(L,"center",K.center),oe.setValue(L,"modelViewMatrix",K.modelViewMatrix),oe.setValue(L,"normalMatrix",K.normalMatrix),oe.setValue(L,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){let Ie=q.uniformsGroups;for(let Ge=0,qn=Ie.length;Ge<qn;Ge++){let $h=Ie[Ge];Dt.update($h,ge),Dt.bind($h,ge)}}return ge}function pn(E,O){E.ambientLightColor.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function La(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(E,O,Q){let q=kt.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),kt.get(E.texture).__webglTexture=O,kt.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let Q=kt.get(E);Q.__webglFramebuffer=O,Q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Q=0){ct=E,et=O,W=Q;let q=null,K=!1,Ct=!1;if(E){let At=kt.get(E);if(At.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(L.FRAMEBUFFER,At.__webglFramebuffer),Nt.copy(E.viewport),Ut.copy(E.scissor),ce=E.scissorTest,mt.viewport(Nt),mt.scissor(Ut),mt.setScissorTest(ce),it=-1;return}else if(At.__webglFramebuffer===void 0)Kt.setupRenderTarget(E);else if(At.__hasExternalTextures)Kt.rebindTextures(E,kt.get(E.texture).__webglTexture,kt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let se=E.depthTexture;if(At.__boundDepthTexture!==se){if(se!==null&&kt.has(se)&&(E.width!==se.image.width||E.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(E)}}let Ot=E.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Ct=!0);let Jt=kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Jt[O])?q=Jt[O][Q]:q=Jt[O],K=!0):E.samples>0&&Kt.useMultisampledRTT(E)===!1?q=kt.get(E).__webglMultisampledFramebuffer:Array.isArray(Jt)?q=Jt[Q]:q=Jt,Nt.copy(E.viewport),Ut.copy(E.scissor),ce=E.scissorTest}else Nt.copy(H).multiplyScalar($).round(),Ut.copy(G).multiplyScalar($).round(),ce=tt;if(Q!==0&&(q=F),mt.bindFramebuffer(L.FRAMEBUFFER,q)&&mt.drawBuffers(E,q),mt.viewport(Nt),mt.scissor(Ut),mt.setScissorTest(ce),K){let At=kt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,At.__webglTexture,Q)}else if(Ct){let At=O;for(let Ot=0;Ot<E.textures.length;Ot++){let Jt=kt.get(E.textures[Ot]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ot,Jt.__webglTexture,Q,At)}}else if(E!==null&&Q!==0){let At=kt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,At.__webglTexture,Q)}it=-1};function vr(E){let O=kt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=Yt.textureFormatReadable(E.format),O.__typeReadable=Yt.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,Q,q,K,Ct,Wt,At=0){if(!(E&&E.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ot=Ot[Wt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let Jt=mt.getBoundFramebuffer(L.READ_FRAMEBUFFER);mt.bindFramebuffer(L.READ_FRAMEBUFFER,Ot);try{let se=E.textures[At],_=se.format,R=se.type;E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+At);let U=vr(se);if(U.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(U.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-q&&Q>=0&&Q<=E.height-K&&L.readPixels(O,Q,q,K,Mt.convert(_),Mt.convert(R),Ct)}finally{mt.bindFramebuffer(L.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(E,O,Q,q,K,Ct,Wt,At=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ot=Ot[Wt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(O>=0&&O<=E.width-q&&Q>=0&&Q<=E.height-K){let Jt=mt.getBoundFramebuffer(L.READ_FRAMEBUFFER);mt.bindFramebuffer(L.READ_FRAMEBUFFER,Ot);let se=E.textures[At],_=se.format,R=se.type;E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+At);let U=vr(se);if(U.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(U.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let X=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,X),L.bufferData(L.PIXEL_PACK_BUFFER,Ct.byteLength,L.STREAM_READ),L.readPixels(O,Q,q,K,Mt.convert(_),Mt.convert(R),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(L.READ_FRAMEBUFFER,Jt);let ht=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _d(L,ht,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,X),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ct),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(X),L.deleteSync(ht),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Q=0){let q=Math.pow(2,-Q),K=Math.floor(E.image.width*q),Ct=Math.floor(E.image.height*q),Wt=O!==null?O.x:0,At=O!==null?O.y:0;Kt.setTexture2D(E,0),mt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,Q,0,0,Wt,At,K,Ct),mt.unbindTexture()},this.copyTextureToTexture=function(E,O,Q=null,q=null,K=0,Ct=0){let Wt,At,Ot,Jt,se,_,R,U,X,ht=E.isCompressedTexture?E.mipmaps[Ct]:E.image;if(Q!==null)Wt=Q.max.x-Q.min.x,At=Q.max.y-Q.min.y,Ot=Q.isBox3?Q.max.z-Q.min.z:1,Jt=Q.min.x,se=Q.min.y,_=Q.isBox3?Q.min.z:0;else{let oe=Math.pow(2,-K);Wt=Math.floor(E.width*oe),At=Math.floor(E.height*oe),E.isDataArrayTexture?Ot=ht.depth:E.isData3DTexture?Ot=Math.floor(ht.depth*oe):Ot=1,Jt=0,se=0,_=0}q!==null?(R=q.x,U=q.y,X=q.z):(R=0,U=0,X=0);let Et=Mt.convert(O.format),$t=Mt.convert(O.type),V;O.isData3DTexture?(Kt.setTexture3D(O,0),V=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Kt.setTexture2DArray(O,0),V=L.TEXTURE_2D_ARRAY):(Kt.setTexture2D(O,0),V=L.TEXTURE_2D),mt.activeTexture(L.TEXTURE0),mt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),mt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),mt.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let Qt=mt.getParameter(L.UNPACK_ROW_LENGTH),_t=mt.getParameter(L.UNPACK_IMAGE_HEIGHT),he=mt.getParameter(L.UNPACK_SKIP_PIXELS),ge=mt.getParameter(L.UNPACK_SKIP_ROWS),sn=mt.getParameter(L.UNPACK_SKIP_IMAGES);mt.pixelStorei(L.UNPACK_ROW_LENGTH,ht.width),mt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ht.height),mt.pixelStorei(L.UNPACK_SKIP_PIXELS,Jt),mt.pixelStorei(L.UNPACK_SKIP_ROWS,se),mt.pixelStorei(L.UNPACK_SKIP_IMAGES,_);let bt=E.isDataArrayTexture||E.isData3DTexture,ye=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let oe=kt.get(E),Be=kt.get(O),Pn=kt.get(oe.__renderTarget),Ie=kt.get(Be.__renderTarget);mt.bindFramebuffer(L.READ_FRAMEBUFFER,Pn.__webglFramebuffer),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ge=0;Ge<Ot;Ge++)bt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.get(E).__webglTexture,K,_+Ge),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.get(O).__webglTexture,Ct,X+Ge)),L.blitFramebuffer(Jt,se,Jt+Wt,se+At,R,U,R+Wt,U+At,L.DEPTH_BUFFER_BIT,L.NEAREST);mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||kt.has(E)){let oe=kt.get(E),Be=kt.get(O);mt.bindFramebuffer(L.READ_FRAMEBUFFER,z),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Z);for(let Pn=0;Pn<Ot;Pn++)bt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,oe.__webglTexture,K,_+Pn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,oe.__webglTexture,K),ye?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.__webglTexture,Ct,X+Pn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Be.__webglTexture,Ct),K!==0?L.blitFramebuffer(Jt,se,Jt+Wt,se+At,R,U,R+Wt,U+At,L.COLOR_BUFFER_BIT,L.NEAREST):ye?L.copyTexSubImage3D(V,Ct,R,U,X+Pn,Jt,se,Wt,At):L.copyTexSubImage2D(V,Ct,R,U,Jt,se,Wt,At);mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ye?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(V,Ct,R,U,X,Wt,At,Ot,Et,$t,ht.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(V,Ct,R,U,X,ht.width,ht.height,Ot,Et,ht.data):L.texSubImage3D(V,Ct,R,U,X,Wt,At,Ot,Et,$t,ht):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ct,R,U,Wt,At,Et,$t,ht.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ct,R,U,ht.width,ht.height,Et,ht.data):L.texSubImage2D(L.TEXTURE_2D,Ct,R,U,Wt,At,Et,$t,ht);mt.pixelStorei(L.UNPACK_ROW_LENGTH,Qt),mt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_t),mt.pixelStorei(L.UNPACK_SKIP_PIXELS,he),mt.pixelStorei(L.UNPACK_SKIP_ROWS,ge),mt.pixelStorei(L.UNPACK_SKIP_IMAGES,sn),Ct===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&L.generateMipmap(V),mt.unbindTexture()},this.initRenderTarget=function(E){kt.get(E).__webglFramebuffer===void 0&&Kt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Kt.setTextureCube(E,0):E.isData3DTexture?Kt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Kt.setTexture2DArray(E,0):Kt.setTexture2D(E,0),mt.unbindTexture()},this.resetState=function(){et=0,W=0,ct=null,mt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};function Rn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function qi(i,t,e){let n=i*374761393+t*668265263+e*144665|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Oe(i,t,e,n,s=1){let r=Math.floor(i),a=Math.floor(t),o=i-r,l=t-a,c=o*o*(3-2*o),h=l*l*(3-2*l),f=(g,x)=>(g%x+x)%x,p=qi(f(r,e),f(a,n),s),u=qi(f(r+1,e),f(a,n),s),m=qi(f(r,e),f(a+1,n),s),v=qi(f(r+1,e),f(a+1,n),s);return p+(u-p)*c+(m-p)*h+(p-u-m+v)*c*h}function Ke(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function hn(i,t=!0,e=!0){let n=new as(i);return t&&(n.colorSpace=Fe),e&&(n.wrapS=n.wrapT=$n),n.anisotropy=4,n}var K_=i=>Math.abs((i%1+1)%1-.5)*2,Q_={grass(i,t,e,n){return e<.14?[66,84,38]:e>.2&&e<.3?[158,168,78]:n<.16&&e>.32?[28,34,20]:[92,112,48]},viper(i,t,e,n){let s=.5+.11*(K_(t*8)-.5)*2,r=Math.abs(i-s);return r<.075?[52,32,20]:r<.1?[24,16,12]:e>.42&&e<.66&&Math.sin(t*16*Math.PI+1.3)>.45?[92,62,40]:n<.2?[150,122,84]:[176,146,100]},cobra(i,t,e,n){let s=(t*6%1+1)%1;return s<.1?[196,176,112]:s<.13||s>.97?[22,18,14]:n<.3?[50,44,34]:[64,54,40]},coral(i,t,e,n){let s=(t*4%1+1)%1;return s<.4?[198,36,28]:s<.5||s>=.9?[236,204,64]:[24,22,22]},emerald(i,t,e,n){return(t*8%1+1)%1<.11&&e<.34+.1*n?[236,240,220]:e>.62?[168,190,70]:n<.25?[30,128,52]:[42,152,62]},python(i,t,e,n){let s=Oe(i*5,t*7,5,7,9)*.7+Oe(i*10,t*14,10,14,4)*.3;return s>.56?[58,40,24]:s>.52?[20,14,10]:n<.2?[140,110,64]:[158,126,74]}},j_={grass:[214,208,150],viper:[206,190,150],cobra:[170,150,100],coral:null,emerald:[206,214,120],python:[222,206,160]};function hf(i,t=256,e=512){let r=Q_[i],a=j_[i],o=Ke(t,e),l=o.getContext("2d"),c=l.createImageData(t,e),h=c.data,f=new Float32Array(t*e);for(let p=0;p<e;p++)for(let u=0;u<t;u++){let m=(u+.5)/t,v=(p+.5)/e,g=Math.abs(m-.5)*2,x,y;if(g>.74){let T=(v*40*.75%1+1)%1;y=Math.min(1,Math.min(T,1-T)/.12)*(.7+.3*T);let w=(Math.floor(v*40*.75)+.5)/(40*.75);if(x=a||r(m,w,g,.5),a){let d=.92+.08*qi(Math.floor(v*40*.75),7,3);x=[x[0]*d,x[1]*d,x[2]*d]}}else{let T=m*20+v*40,w=m*20-v*40,d=Math.floor(T),b=Math.floor(w),P=T-d,I=w-b,N=Math.min(P,1-P,I,1-I),k=1-Math.min(1,Math.abs(P-I)*3.2);y=Math.pow(Math.min(1,N/.22),.7)*(.6+.28*(P+(1-I))*.5)+.12*k*Math.min(1,N/.2);let F=(d+.5+(b+.5))/40,z=(d+.5-(b+.5))/80,Z=qi(d,b,11),et=(F%1+1)%1;x=r(et,z,Math.abs(et-.5)*2,Z);let W=.9+.2*qi(d,b,5);x=[x[0]*W,x[1]*W,x[2]*W]}f[p*t+u]=y;let A=.66+.4*y,M=(p*t+u)*4;h[M]=Math.min(255,x[0]*A),h[M+1]=Math.min(255,x[1]*A),h[M+2]=Math.min(255,x[2]*A),h[M+3]=255}return l.putImageData(c,0,0),{map:hn(o),normalMap:Ch(f,t,e,2.2),canvas:o}}function Ch(i,t,e,n){let s=Ke(t,e),r=s.getContext("2d"),a=r.createImageData(t,e),o=a.data;for(let l=0;l<e;l++)for(let c=0;c<t;c++){let h=i[l*t+(c+t-1)%t],f=i[l*t+(c+1)%t],p=i[(l+e-1)%e*t+c],u=i[(l+1)%e*t+c],m=(h-f)*n,v=(u-p)*n,g=1,x=Math.hypot(m,v,g),y=(l*t+c)*4;o[y]=(m/x*.5+.5)*255,o[y+1]=(v/x*.5+.5)*255,o[y+2]=(g/x*.5+.5)*255,o[y+3]=255}return r.putImageData(a,0,0),hn(s,!1)}function uf(i,t=256,e=512,n=3){let s=Ke(t,e),r=s.getContext("2d");r.drawImage(i,0,0,t,e);let a=r.getImageData(0,0,t,e).data,o=new Float32Array(t*e);for(let l=0;l<t*e;l++)o[l]=(a[l*4]*.3+a[l*4+1]*.59+a[l*4+2]*.11)/255;return Ch(o,t,e,n)}function df(i=512,t=1024){let e=Ke(i,t),n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data,a=22,o=44;for(let l=0;l<t;l++)for(let c=0;c<i;c++){let h=c/i,f=l/t,p=Math.abs(h-.5)*2,u=Math.floor(f*o),m=p>.5?u%2*.5:0,v=h*a+m,g=Math.floor(v),x=v-g,y=f*o-u,A=Math.min(x,1-x,y,1-y),M=Oe(h*16,f*32,16,32,3)*.12,T=Math.min(1,Math.max(0,(A-M*.5)/.16)),w=p<.5?Math.max(0,1-Math.abs(x-.5)*4):0,d=Oe(h*4,f*8,4,8,5)*.7+.5*Math.pow(.5+.5*Math.sin(f*Math.PI*12+1.3*Math.sin(h*9)),2),b=Math.min(1,Math.max(0,(d-.42)*2.4)),P=.82+.36*Oe(h*64,f*128,64,128,7),I=.85+.3*qi(g,u,4),N=118-72*b,k=110-66*b,F=64-40*b,z=Math.min(1,Math.max(0,(p-.7)/.12));N+=(214-N)*z,k+=(202-k)*z,F+=(150-F)*z;let Z=(.42+.58*T+w*.35*T)*P*I,et=(l*i+c)*4;r[et]=Math.min(255,N*Z),r[et+1]=Math.min(255,k*Z),r[et+2]=Math.min(255,F*Z),r[et+3]=255}return n.putImageData(s,0,0),e}function ff(i="#d9a21c",t=!0){let e=Ke(64,64),n=e.getContext("2d"),s=n.createRadialGradient(32,32,4,32,32,32);return s.addColorStop(0,"#fff2a8"),s.addColorStop(.45,i),s.addColorStop(.9,"#5a3406"),s.addColorStop(1,"#120a02"),n.fillStyle=s,n.fillRect(0,0,64,64),n.fillStyle="#050505",n.beginPath(),n.ellipse(32,32,t?5:12,t?22:14,0,0,7),n.fill(),hn(e,!0,!1)}function pf(){let e=Ke(128,512),n=e.getContext("2d");n.lineCap="round";for(let r=0;r<46;r++){let a=r/45,o=492-a*472,l=128*.46*Math.sin(Math.PI*Math.min(1,a*1.15+.08))**.7*(1-a*.55);for(let c of[-1,1]){let h=n.createLinearGradient(64,o,64+c*l,o-14);h.addColorStop(0,"#2f6b22"),h.addColorStop(1,a>.6?"#8fc04a":"#4f9a2e"),n.fillStyle=h,n.beginPath(),n.moveTo(128/2,o+5),n.quadraticCurveTo(128/2+c*l*.6,o-2,128/2+c*l,o-16),n.quadraticCurveTo(128/2+c*l*.5,o-14,128/2,o-5),n.fill()}}return n.strokeStyle="#3a5a1c",n.lineWidth=4,n.beginPath(),n.moveTo(128/2,512),n.lineTo(128/2,14),n.stroke(),hn(e,!0,!1)}function mf(){let e=Ke(256,128),n=e.getContext("2d"),s=Rn(5);for(let r=0;r<70;r++){let a=10+s()*236,o=40+s()*84,l=(s()-.5)*46,c=3+s()*4,h=n.createLinearGradient(0,128,0,128-o);h.addColorStop(0,"#254d18"),h.addColorStop(1,s()<.3?"#a9c85a":"#5c9c30"),n.fillStyle=h,n.beginPath(),n.moveTo(a-c,128),n.quadraticCurveTo(a+l*.3,128-o*.6,a+l,128-o),n.quadraticCurveTo(a+l*.3+c,128-o*.5,a+c,128),n.fill()}return hn(e,!0,!1)}function gf(i){let n=Ke(512,192),s=n.getContext("2d");s.beginPath(),s.moveTo(4,192/2),s.bezierCurveTo(90,-30,380,-6,508,192/2),s.bezierCurveTo(380,198,90,222,4,192/2),s.closePath(),s.save(),s.clip(),i?s.drawImage(i,0,0,512,192):(s.fillStyle="#4c9a2a",s.fillRect(0,0,512,192));let r=s.createLinearGradient(0,0,512,0);r.addColorStop(0,"rgba(10,40,0,.45)"),r.addColorStop(.4,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,512,192),s.restore(),s.globalCompositeOperation="destination-out";let a=Rn(3);for(let o=0;o<7;o++){let l=90+a()*360,c=a()<.5;s.beginPath(),s.moveTo(l,c?0:192),s.lineTo(l+5,c?0:192),s.lineTo(l-14,192/2+(c?-22:22)),s.fill()}return hn(n,!0,!1)}function xf(i=4){let e=Ke(512,512),n=e.getContext("2d"),s=Rn(i);n.fillStyle="#000";for(let r=0;r<64;r++){let a=s()*512,o=s()*512,l=14+s()*34,c=7+(s()*8|0);for(let h=0;h<c;h++){let f=s()*7,p=Math.sqrt(s())*l,u=l*(.16+s()*.26),m=s()*3;for(let v of[-512,0,512])for(let g of[-512,0,512])n.beginPath(),n.ellipse(a+Math.cos(f)*p+v,o+Math.sin(f)*p+g,u,u*.38,m,0,7),n.fill()}}return hn(e,!1)}function _f(){let t=Ke(256,256),e=t.getContext("2d"),n=e.createImageData(256,256),s=n.data;for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=Oe(a/20,r/20,13,13,3)*.6+Oe(a/8,r/8,32,32,7)*.4,l=120+135*Math.min(1,Math.max(0,(o-.4)*5)),c=(r*256+a)*4;s[c]=s[c+1]=s[c+2]=l,s[c+3]=255}return e.putImageData(n,0,0),hn(t,!1)}function vf(){let e=Ke(64,256),n=e.getContext("2d"),s=n.createImageData(64,256),r=s.data;for(let a=0;a<256;a++)for(let o=0;o<64;o++){let l=Math.sin(Math.PI*o/63)**2,c=Math.sin(Math.PI*Math.min(1,a/256*1.1))**.8*(.35+.65*(1-a/256)),h=(a*64+o)*4;r[h]=255,r[h+1]=244,r[h+2]=200,r[h+3]=255*l*c}return n.putImageData(s,0,0),hn(e,!0,!1)}function yf(){let e=Ke(256,512),n=e.getContext("2d"),s=Rn(8);n.clearRect(0,0,256,512),n.fillStyle="rgba(190,220,214,0.55)",n.fillRect(14,0,228,512),n.lineCap="round";for(let r=0;r<420;r++){let a=12+s()*232,o=s()*512,l=40+s()*150;n.strokeStyle=s()<.7?`rgba(255,255,255,${.1+s()*.4})`:`rgba(70,120,110,${.1+s()*.25})`,n.lineWidth=1+s()*4;for(let c of[0,-512])n.beginPath(),n.moveTo(a,o+c),n.lineTo(a+(s()-.5)*6,o+c+l),n.stroke()}return hn(e,!0,!0)}function Mf(){let t=new Float32Array(65536);for(let e=0;e<256;e++)for(let n=0;n<256;n++)t[e*256+n]=Oe(n/16,e/16,16,16,2)*.6+Oe(n/6,e/6,43,43,5)*.4;return Ch(t,256,256,5)}function Sf(){let i=Ke(32,4),t=i.getContext("2d"),e=t.createLinearGradient(0,0,32,0);return e.addColorStop(0,"rgba(0,0,0,0)"),e.addColorStop(.5,"rgba(0,0,0,.5)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,32,4),hn(i,!0,!1)}function gs(i="rgba(255,255,255,1)",t="rgba(255,255,255,0)"){let e=Ke(64,64),n=e.getContext("2d"),s=n.createRadialGradient(32,32,0,32,32,32);return s.addColorStop(0,i),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,64,64),hn(e,!0,!1)}function bf(i,t,e){let n=Ke(i,i),s=n.getContext("2d"),r=s.createImageData(i,i),a=r.data;for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=(c/(i-1)*2-1)*t,f=(l/(i-1)*2-1)*t,p=e(h,f),u=(l*i+c)*4;a[u]=p[0]*255,a[u+1]=p[1]*255,a[u+2]=p[2]*255,a[u+3]=255}s.putImageData(r,0,0);let o=hn(n,!1,!1);return o.flipY=!1,o}function wf(){let i=Ke(128,64),t=hn(i,!0,!1);return t.userData.c=i,t}function Ef(i,t,e){let n=i.userData.c,s=n.getContext("2d");s.clearRect(0,0,128,64),s.font="900 44px system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.lineWidth=9,s.strokeStyle="rgba(10,20,10,.85)",s.lineJoin="round",s.strokeText(t,64,34),s.fillStyle=e,s.fillText(t,64,34),i.needsUpdate=!0}function Tf(i){let t=Ke(128,128),e=t.getContext("2d");return e.translate(64,64),e.lineCap="round",e.lineJoin="round",i==="magnet"?(e.lineWidth=26,e.strokeStyle="#e23b2e",e.beginPath(),e.arc(0,-6,30,Math.PI,0),e.lineTo(30,30),e.moveTo(-30,-6),e.lineTo(-30,30),e.stroke(),e.strokeStyle="#f2f2f2",e.beginPath(),e.moveTo(-30,26),e.lineTo(-30,34),e.moveTo(30,26),e.lineTo(30,34),e.stroke()):i!=="speed"?(e.font='88px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText({shield:"\u{1F6E1}\uFE0F",giant:"\u{1F344}",freeze:"\u2744\uFE0F",ghost:"\u{1F47B}",double:"\u{1F347}",hawk:"\u{1F985}"}[i]||"\u2B50",0,6)):(e.fillStyle="#ffd92e",e.strokeStyle="#a05a00",e.lineWidth=6,e.beginPath(),e.moveTo(10,-50),e.lineTo(-28,6),e.lineTo(-4,6),e.lineTo(-14,50),e.lineTo(28,-10),e.lineTo(4,-10),e.closePath(),e.stroke(),e.fill()),hn(t,!0,!1)}var Ms={grass:{name:"Grass snake",wMax:.98,sMax:.45,hMax:.72,snout:.55,hood:0,lift:.35,stout:1,eye:"#d9a21c"},viper:{name:"Viper",wMax:1.6,sMax:.36,hMax:.82,snout:.42,hood:0,lift:.3,stout:1.22,eye:"#c9772a"},cobra:{name:"Cobra",wMax:1.12,sMax:.45,hMax:.76,snout:.6,hood:1,lift:1.7,stout:1.05,eye:"#1c1408"},coral:{name:"Coral snake",wMax:.9,sMax:.45,hMax:.7,snout:.6,hood:0,lift:.3,stout:.95,eye:"#111"},emerald:{name:"Tree boa",wMax:1.4,sMax:.4,hMax:.8,snout:.5,hood:0,lift:.35,stout:1.12,eye:"#e7d36a"},python:{name:"Python",wMax:1.28,sMax:.5,hMax:.78,snout:.55,hood:0,lift:.3,stout:1.2,eye:"#c58a2a"},anaconda:{name:"Anaconda",wMax:1.18,sMax:.46,hMax:.74,snout:.58,hood:0,lift:.25,stout:1.38,eye:"#b8902a"},golden:{name:"Golden tree snake",wMax:1.05,sMax:.45,hMax:.72,snout:.5,hood:0,lift:.4,stout:.9,eye:"#2a1a08"},night:{name:"Night viper",wMax:1.55,sMax:.36,hMax:.82,snout:.42,hood:0,lift:.3,stout:1.15,eye:"#d8e04a"},croc:{name:"Crocodile",wMax:1.12,sMax:.22,hMax:.62,snout:.42,hood:0,lift:.1,stout:1,eye:"#d8b02a",long:1.75,croc:!0}},ba={natural:{name:"Natural",cost:0},honey:{name:"Honey",cost:40,mix:.8,ramp:["#3a1c04","#d98a1c","#ffe9a8"]},leaf:{name:"Leaf",cost:60,mix:.8,ramp:["#06240e","#2f9a3a","#d8ff9a"]},sky:{name:"Blue",cost:90,mix:.85,ramp:["#04122e","#2a78c8","#d6f2ff"]},coralred:{name:"Fire",cost:130,mix:.85,ramp:["#2a0404","#d8341c","#ffd9a0"]},midnight:{name:"Midnight",cost:180,mix:.85,ramp:["#030308","#2a2f52","#a8b4e8"]},snow:{name:"Snow",cost:240,mix:.88,ramp:["#a88a78","#f2e2cc","#ffffff"]},orchid:{name:"Orchid",cost:320,mix:.88,ramp:["#1e0430","#a03ac0","#ffd2f6"]},gold:{name:"Gold",cost:450,mix:.92,ramp:["#4a2a00","#e8ae1c","#fff6c0"],shine:!0},rainbow:{name:"Rainbow",cost:650,mix:.75,rainbow:!0,shine:!0}},ev=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16));function Lf(i,t,e=512,n=1024){let s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d");r.drawImage(i,0,0,e,n);let a=r.getImageData(0,0,e,n),o=a.data,l=0;for(let u=0;u<o.length;u+=64)l+=o[u]*.3+o[u+1]*.59+o[u+2]*.11;let c=Math.max(30,l/(o.length/64)),h=[],f=(t.ramp||["#101010","#808080","#ffffff"]).map(ev);for(let u=0;u<256;u++){let m=Math.min(1,u/(c*2)),v=m<.5?f[0]:f[1],g=m<.5?f[1]:f[2],x=(m<.5?m:m-.5)*2;h.push([v[0]+(g[0]-v[0])*x,v[1]+(g[1]-v[1])*x,v[2]+(g[2]-v[2])*x])}let p=t.mix;for(let u=0;u<n;u++){let m=null;if(t.rainbow){let v=u/n*6.2832;m=[140+115*Math.cos(v),140+115*Math.cos(v-2.09),140+115*Math.cos(v+2.09)]}for(let v=0;v<e;v++){let g=(u*e+v)*4,x=Math.min(255,o[g]*.3+o[g+1]*.59+o[g+2]*.11)|0,y=h[x];if(m){let A=Math.min(1.5,x/c);y=[m[0]*A,m[1]*A,m[2]*A]}o[g]=o[g]*(1-p)+y[0]*p,o[g+1]=o[g+1]*(1-p)+y[1]*p,o[g+2]=o[g+2]*(1-p)+y[2]*p}}return r.putImageData(a,0,0),s}var vs={anaconda:["python",{mix:.8,ramp:["#0c0e06","#5a5a22","#c8b870"]}],golden:["emerald",{mix:.9,ramp:["#2a1200","#e0a020","#fff0b0"]}],night:["viper",{mix:.88,ramp:["#05060c","#3a3f58","#b8c4d8"]}]},un=72,xs=14,_s=.15,wi=1400,Dh=3.4,Af=12.6,Yl=.72,Ei={},Zi={},Ti="full",ys=!1,Yi={};function Df(i,t,e){Yi[i]={image:t,tile:e},delete Ei[i+"|natural"];for(let n in Zi)n.startsWith(i+":")&&delete Zi[n]}function Nf(i){if(Yi[i])return Yi[i];if(i==="croc")return Yi.croc={image:df(),tile:9};if(vs[i]&&Yi[vs[i][0]]){let t=Yi[vs[i][0]];return Yi[i]={image:Lf(t.image,vs[i][1]),tile:t.tile,bumps:vs[i][0]}}return null}function Fh(i,t="natural"){let e=i+"|"+t;if(!Ei[e]){let n=Nf(i);if(n){let s=t==="natural"?n.image:Lf(n.image,ba[t]),r=new He(s);r.colorSpace=Fe,r.wrapS=r.wrapT=$n,r.anisotropy=8,r.needsUpdate=!0,Ei[e]={map:r,tile:n.tile||Af}}else Ei[e]=hf(vs[i]?vs[i][0]:i),Ei[e].tile=Af}return Ei[e]}var Rf={};function nv(i){let t=Nf(i);if(!t)return Fh(i).normalMap;let e=t.bumps||i;return Rf[e]||(Rf[e]=uf(Yi[e].image,512,1024,2.4))}function Oh(i){for(let t in Ei){let e=t.split("|")[1];if(e!=="natural"&&e!==i){Ei[t].map.dispose(),delete Ei[t];for(let n in Zi)n.includes(":"+e)&&(Zi[n].dispose(),delete Zi[n])}}}function Ih(i,t,e="natural"){let n=i+":"+Ti+":"+e+(t?":glow":"");if(Zi[n])return Zi[n];let s=Fh(i,e),r=ba[e].shine,a;return Ti==="full"?a=new mn({map:s.map,normalMap:nv(i),normalScale:new Rt(.9,.9),roughness:r?.34:.55,metalness:r?.35:0,clearcoat:r?.7:.3,clearcoatRoughness:.45,envMapIntensity:r?2:1}):Ti==="medium"?a=new Ce({map:s.map,roughness:r?.35:.5,metalness:r?.3:0}):a=new si({map:s.map}),a.shadowSide=We,t&&(a.emissiveMap=s.map,a.emissive=new jt(4868682)),Zi[n]=a}function Bh(i){Ti=i}function zh(i){ys=i}var Cf=new si({color:12079196,side:ze}),iv=new si({color:3803666,side:ze}),Ph={};function If(i){let t=i+Ti+ys;if(!Ph[t]){let e=ff(i,!ys);Ph[t]=Ti==="light"?new si({map:e}):new mn({map:e,roughness:.12,clearcoat:1,clearcoatRoughness:.05})}return Ph[t]}var Lh,Sa=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Nh(i,t){let e=Yl*1.08,n=Yl*.92,s,r,a;if(t<i.sMax){let o=Sa(0,i.sMax,t);s=e+(i.wMax-e)*o,r=n+(i.hMax-n)*o,a=n+(.5-n)*o}else{let o=Sa(i.sMax,1,t);s=i.wMax+(i.wMax*i.snout-i.wMax)*o,r=i.hMax+(.42-i.hMax)*o,a=.5+(.3-.5)*o}if(t>.84){let o=Math.sqrt(Math.max(0,1-((t-.84)/.16)**2));s*=.25+.75*o,r*=o,a*=o}return[s,r,a]}function Pf(i,t,e){let n=Dh*(i.long||1),s=.1*n,r=16,a=8,o=[],l=[],c=[],h=[];for(let v=0;v<=r;v++)h.push(v<r?Math.pow(v/r,.85):1);for(let v=0;v<=r;v++){let g=h[v],[x,y,A]=Nh(i,g);for(let M=0;M<=a;M++){let T=(t?0:Math.PI)+Math.PI*M/a;o.push(x*Math.cos(T),(t?y:A)*Math.sin(T),g*n-s),l.push((T+Math.PI/2)/(2*Math.PI),-g*n/e)}}let f=a+1;for(let v=0;v<r;v++)for(let g=0;g<a;g++){let x=v*f+g,y=x+1,A=x+f,M=A+1;c.push(x,y,A,y,M,A)}let p=c.length,u=o.length/3;for(let v=0;v<=r;v++){let[g]=Nh(i,h[v]),x=h[v]*n-s;o.push(-g*.96,0,x,g*.96,0,x),l.push(0,0,0,0)}for(let v=3;v<r;v++){let g=u+v*2;c.push(g,g+1,g+2,g+1,g+3,g+2)}let m=new Se;return m.setAttribute("position",new ie(o,3)),m.setAttribute("uv",new ie(l,2)),m.setIndex(c),m.addGroup(0,p,0),m.addGroup(p,c.length-p,1),m.computeVertexNormals(),m}var Ma,Uh;function sv(){if(Ma)return;Ma=new Je(1,14,8,0,Math.PI*2,0,Math.PI/2);let i=Ma.attributes.position,t=Ma.attributes.uv;for(let n=0;n<i.count;n++)t.setXY(n,i.getX(n)*.5+.5,i.getZ(n)*.5+.5);let e=new zi;e.moveTo(-.07,0),e.lineTo(-.06,1.3),e.lineTo(-.22,2.1),e.lineTo(-.02,1.55),e.lineTo(0,1.5),e.lineTo(.02,1.55),e.lineTo(.22,2.1),e.lineTo(.06,1.3),e.lineTo(.07,0),Uh=new cs(e),Uh.rotateX(Math.PI/2)}var Ss=class{constructor(t,e){sv(),this.scene=t,this.kind=e.kind,this.K=Ms[e.kind],this.isPlayer=!!e.isPlayer,this.pattern=e.pattern||"natural",this.name=e.name||"",this.x=e.x,this.z=e.z,this.heading=e.heading||0,this.want=this.heading,this.level=e.level||1,this.R=e.R||.5,this.L=e.L||6,this.tR=this.R,this.tL=this.L,this.speed=0,this.travel=0,this.acc=0,this.turn=3.4,this.tx=new Float32Array(wi),this.tz=new Float32Array(wi),this.th=0;let n=Math.cos(this.heading),s=Math.sin(this.heading);for(let p=0;p<wi;p++)this.tx[p]=this.x-n*_s*(p+1),this.tz[p]=this.z-s*_s*(p+1);this.cx=new Float32Array(un+1),this.cz=new Float32Array(un+1),this.cr=new Float32Array(un+1),this.open=0,this.openWant=0,this.bulges=[],this.flick=0,this.nextFlick=1+Math.random()*2,this.hood=0,this.hoodWant=.75,this.sink=0,this.alive=!0,this.ghost=0,this.wet=0,this.yaw=this.heading;let r=(un+1)*(xs+1);this.pos=new Float32Array(r*3),this.nor=new Float32Array(r*3),this.uv=new Float32Array(r*2);let a=[];for(let p=0;p<un;p++)for(let u=0;u<xs;u++){let m=p*(xs+1)+u,v=m+1,g=m+xs+1,x=g+1;a.push(m,g,v,v,g,x)}let o=this.geo=new Se;o.setAttribute("position",new Re(this.pos,3)),o.setAttribute("normal",new Re(this.nor,3)),o.setAttribute("uv",new Re(this.uv,2)),o.setIndex(a),this.body=new ee(o,Ih(this.kind,this.isPlayer,this.pattern)),this.body.frustumCulled=!1,this.body.castShadow=!0,this.body.receiveShadow=!0,t.add(this.body),this.head=new Le,t.add(this.head),this.buildHead();let l=(un+1)*2;this.bpos=new Float32Array(l*3);let c=new Float32Array(l*2),h=[];for(let p=0;p<=un;p++)if(c[p*4]=0,c[p*4+2]=1,c[p*4+1]=c[p*4+3]=.5,p<un){let u=p*2;h.push(u,u+2,u+1,u+1,u+2,u+3)}let f=new Se;f.setAttribute("position",new Re(this.bpos,3)),f.setAttribute("uv",new Re(c,2)),f.setIndex(h),Lh=Lh||new Ve({map:Sf(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),this.blob=new ee(f,Lh),this.blob.frustumCulled=!1,this.blob.renderOrder=1,t.add(this.blob),this.labelTex=wf(),this.label=new ni(new Bn({map:this.labelTex,depthTest:!1,transparent:!0})),this.label.renderOrder=10,t.add(this.label),this.applyQuality(),this.update(0)}buildHead(){let t=this.K,e=Dh*(t.long||1),n=.1*e;for(;this.head.children.length;)this.head.remove(this.head.children[0]);let s=[Ih(this.kind,this.isPlayer,this.pattern),Cf];this.tile=Fh(this.kind).tile,this.upper=new ee(Pf(t,!0,this.tile),s),this.lower=new ee(Pf(t,!1,this.tile),s),this.jawU=new Le,this.jawL=new Le,this.jawU.position.z=this.jawL.position.z=n,this.jawU.add(this.upper),this.jawL.add(this.lower),this.head.add(this.jawU,this.jawL);let r=t.croc?.27:.6,[a,o]=Nh(t,r),l=If(t.eye);this.eyes=[];for(let c of[-1,1]){let h=new ee(Ma,l),f=(.21+.05*(t.wMax-1))*(ys?1.35:1),p=new B(c*.82,.55,.12).normalize();h.position.set(c*a*.74,o*.6,r*e-n).addScaledVector(p,-f*.35),h.quaternion.setFromUnitVectors(new B(0,1,0),p),h.rotateY(c*.25),h.scale.setScalar(f),this.jawU.add(h),this.eyes.push(h)}this.tongue=new ee(Uh,iv),this.tongue.position.set(0,-.04,e*.9-n),this.tongue.scale.set(1,1,.01),this.jawL.add(this.tongue);for(let c of[this.upper,this.lower,...this.eyes])c.castShadow=!0}applyQuality(){let t=Ih(this.kind,this.isPlayer,this.pattern);this.body.material=t,this.upper.material=this.lower.material=[t,Cf];let e=If(this.K.eye);for(let n of this.eyes)n.material=e;this.blob.visible=Ti==="light"}setPattern(t){this.pattern=t,this.buildHead(),this.applyQuality()}setKind(t){this.kind=t,this.K=Ms[t],this.buildHead(),this.applyQuality()}setLabel(t,e){this._lt!==t+e&&(this._lt=t+e,Ef(this.labelTex,t,e))}swallow(t=.35){this.bulges.push({d:0,a:Math.min(.9,t)}),this.open=1,this.openWant=0}sample(t,e){if(t<this.acc){let l=this.acc>1e-5?t/this.acc:0;e[0]=this.x+(this.tx[this.th]-this.x)*l,e[1]=this.z+(this.tz[this.th]-this.z)*l;return}let n=(t-this.acc)/_s,s=Math.min(wi-2,Math.floor(n)),r=n-s,a=(this.th+s)%wi,o=(this.th+s+1)%wi;e[0]=this.tx[a]+(this.tx[o]-this.tx[a])*r,e[1]=this.tz[a]+(this.tz[o]-this.tz[a])*r}update(t,e=0){if(t>0){let T=this.want-this.heading;T=Math.atan2(Math.sin(T),Math.cos(T));let w=this.turn*t;this.heading+=Math.max(-w,Math.min(w,T));let d=this.speed*t;for(;d>0;){let P=Math.min(d,_s-this.acc);this.x+=Math.cos(this.heading)*P,this.z+=Math.sin(this.heading)*P,this.acc+=P,d-=P,this.travel+=P,this.acc>=_s-1e-6&&(this.th=(this.th+wi-1)%wi,this.tx[this.th]=this.x,this.tz[this.th]=this.z,this.acc=0)}let b=this.heading-this.yaw;b=Math.atan2(Math.sin(b),Math.cos(b)),this.yaw+=b*(1-Math.exp(-t*16)),this.R+=(this.tR-this.R)*Math.min(1,t*3),this.L+=(this.tL-this.L)*Math.min(1,t*2.5),this.open+=(this.openWant-this.open)*Math.min(1,t*14),this.hood+=((ys?0:this.hoodWant)-this.hood)*Math.min(1,t*4);for(let P of this.bulges)P.d+=t*(this.speed*.6+5);this.bulges=this.bulges.filter(P=>P.d<this.L),this.nextFlick-=t,this.nextFlick<0&&(this.flick=.55,this.nextFlick=1.5+Math.random()*3),this.flick>0&&(this.flick-=t),this.ghost>0&&(this.ghost-=t)}let n=this.K,s=this.R*n.stout,r=this.L,a=this.pos,o=this.nor,l=this.uv,c=[0,0],h=[0,0],f=s*(n.croc?.35:.55),p=.9/Math.max(.6,s*.9),u=n.lift*s,m=2.2*s+n.hood*1.5*s,v=0,g=0;for(let T=0;T<=un;T++){let w=T/un,d=w*r;this.sample(d,c),this.sample(d+.25,h);let b=c[0]-h[0],P=c[1]-h[1],I=Math.hypot(b,P)||1;b/=I,P/=I;let N=f*Sa(0,3*s+1,d)*Math.sin(p*(this.travel-d))*Math.min(1,this.speed/3+.25),k=c[0]+P*N,F=c[1]-b*N;this.cx[T]=k,this.cz[T]=F}for(let T=0;T<3;T++){let w=this.cx[0],d=this.cz[0];for(let b=1;b<un;b++){let P=this.cx[b],I=this.cz[b];this.cx[b]=(w+2*P+this.cx[b+1])*.25,this.cz[b]=(d+2*I+this.cz[b+1])*.25,w=P,d=I}}if(this.skip||!this.alive){this.body.visible=this.head.visible=this.label.visible=this.blob.visible=!1;return}Ti==="light"&&(this.blob.visible=!0);for(let T=0;T<=un;T++){let w=T/un,d=w*r,b=Math.max(0,T-1),P=Math.min(un,T+1),I=this.cx[b]-this.cx[P],N=this.cz[b]-this.cz[P],k=Math.hypot(I,N)||1;if(I/=k,N/=k,T<4){let J=[1,.7,.4,.15][T];I=I*(1-J)+Math.cos(this.yaw)*J,N=N*(1-J)+Math.sin(this.yaw)*J;let yt=Math.hypot(I,N)||1;I/=yt,N/=yt}let F=N,z=-I,Z=Math.min(1,Yl+w*2.6)*(w<.55?1:Math.pow(Math.max(0,1-(w-.55)/.45),.75));n.croc&&(Z=w<.12?.78+.5*Sa(0,.12,w):w<.42?1.28:1.28*Math.pow(Math.max(0,1-(w-.42)/.58),1.05));for(let J of this.bulges){let yt=(d-J.d)/(s*1.6);Z*=1+J.a*Math.exp(-yt*yt)}let et=n.hood?this.hood*Math.exp(-(((d-2.6*s)/(1.7*s))**2))*Sa(0,1.4*s,d):0,W=Math.max(.004,s*Z*1.08*(1+1.5*et)),ct=Math.max(.004,s*Z*.92*(1-.45*et)),it=u*Math.exp(-d/m)*(n.hood?.4+.6*this.hood:1),ot=ct+it-this.sink*s*.9*(1-Math.exp(-d/(2*s))*.6);this.cr[T]=W;let Nt=d/(this.tile*s);for(let J=0;J<=xs;J++){let yt=Math.PI*2*J/xs-Math.PI/2,zt=Math.cos(yt),Gt=Math.sin(yt);a[v]=this.cx[T]+F*W*zt,a[v+1]=ot+ct*Gt,a[v+2]=this.cz[T]+z*W*zt;let $=F*zt/W,ne=Gt/ct,Ee=z*zt/W,H=Math.hypot($,ne,Ee)||1;o[v]=$/H,o[v+1]=ne/H,o[v+2]=Ee/H,v+=3,l[g++]=J/xs,l[g++]=Nt}let Ut=T*6,ce=W*1.7;this.bpos[Ut]=this.cx[T]+F*ce,this.bpos[Ut+1]=.03,this.bpos[Ut+2]=this.cz[T]+z*ce,this.bpos[Ut+3]=this.cx[T]-F*ce,this.bpos[Ut+4]=.03,this.bpos[Ut+5]=this.cz[T]-z*ce}this.geo.attributes.position.needsUpdate=this.geo.attributes.normal.needsUpdate=this.geo.attributes.uv.needsUpdate=!0,this.blob.visible&&(this.blob.geometry.attributes.position.needsUpdate=!0);let x=s*Yl*.92,y=u*(n.hood?.4+.6*this.hood:1);this.head.position.set(this.cx[0],x+y-this.sink*s*.36,this.cz[0]),this.head.rotation.set(0,0,0),this.head.rotation.order="YXZ",this.head.rotation.y=Math.atan2(Math.cos(this.yaw),Math.sin(this.yaw)),this.head.rotation.x=n.hood?.12*this.hood:-.06,this.head.scale.setScalar(s),this.jawU.rotation.x=-this.open*(ys?.2:n.croc?.42:.5),this.jawL.rotation.x=this.open*(ys?.22:n.croc?.2:.55);let A=this.flick>0?Math.sin(Math.PI*(1-this.flick/.55)):0;this.tongue.scale.z=Math.max(.01,A),this.tongue.rotation.x=A*Math.sin(e*38)*.35,this.tongue.visible=A>.02,this.label.position.set(this.cx[0],x+y+s*2.2+1.2,this.cz[0]);let M=this.ghost>0&&Math.sin(e*22)>0;this.body.visible=this.head.visible=this.alive&&!M,this.label.visible=this.alive,Ti==="light"&&(this.blob.visible=this.alive)}headTip(t){let e=this.R*this.K.stout*Dh*(this.K.long||1)*.75;t[0]=this.x+Math.cos(this.heading)*e,t[1]=this.z+Math.sin(this.heading)*e}teleport(t,e,n){this.x=t,this.z=e,this.heading=this.want=this.yaw=n,this.acc=0,this.th=0;let s=Math.cos(n),r=Math.sin(n);for(let a=0;a<wi;a++)this.tx[a]=t-s*_s*(a+1),this.tz[a]=e-r*_s*(a+1)}dispose(){this.scene.remove(this.body,this.head,this.blob,this.label),this.geo.dispose(),this.labelTex.dispose()}},hi=un;function wa(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Se;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],p=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,f=[];for(let p=0;p<i.length;++p){let u=i[p].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=i[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Uf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let v=0;v<a[h].length;++v)u.push(a[h][v][p]);let m=Uf(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Uf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?cn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Re(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let m=0;m<e;m++){let v=h.getComponent(p,m);o.setComponent(p+f,m,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Bf=new Float64Array(1),Ff=new Int32Array(Bf.buffer);function zf(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let w of n)s+=w.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),f=0;for(let w of n){let d=w.itemSize;for(let b=0;b<r;b++)for(let P=0;P<d;P++){let I=Math.trunc(w.getComponent(b,P)*l+c)+0;h[b*s+f+P]=I===I?I:.5}f+=d}let p=1;for(;p<r*2;)p<<=1;let u=p-1,m=new Uint32Array(p).fill(4294967295),v=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),x=new Uint32Array(a),y=0;for(let w=0;w<a;w++){let d=e?e.getX(w):w,b=v[d];if(b===4294967295){let P=d*s,I=-2128831035;for(let k=0;k<s;k++)Bf[0]=h[P+k],I^=Ff[0]^Ff[1],I=Math.imul(I,2654435761),I^=I>>>16;I=Math.imul(I,2246822507),I^=I>>>13,I=Math.imul(I,3266489909),I^=I>>>16;let N=I&u;for(;;){let k=m[N];if(k===4294967295){g[y]=d,b=y++,m[N]=d;break}let F=k*s,z=!0;for(let Z=0;Z<s;Z++)if(h[F+Z]!==h[P+Z]){z=!1;break}if(z){b=v[k];break}N=N+1&u}v[d]=b}x[w]=b}let A=g.subarray(0,y),M=new Map,T=i.clone();for(let w in i.attributes)T.setAttribute(w,Of(i.attributes[w],A,M));for(let w in i.morphAttributes)T.morphAttributes[w]=i.morphAttributes[w].map(d=>Of(d,A,M));return T.setIndex(y>65535?new ss(x.buffer,1):new is(x,1)),T}function Of(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var Ye=72,Ri={x:26,z:-20,r:12},Ai={x:42,z:26,r:15},Ji=-80,kf=100,rv=190,Vn=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},kh=i=>Ri.r*(1+.18*Math.sin(3*i+1)+.1*Math.sin(5*i)),av=(i,t)=>{let e=i-Ri.x,n=t-Ri.z;return kh(Math.atan2(n,e))-Math.hypot(e,n)},Ci=i=>{let t=Math.min(i,95);return-26+12*Math.sin(t*.05+.6)+4*Math.sin(t*.11)},Hh=i=>4.6+.9*Math.sin(i*.13)+7*Math.exp(-(((i+66)/11)**2)),ov=(i,t)=>t<Ji?-9:(Hh(t)-Math.abs(i-Ci(t)))*.85;function Wn(i,t){return Math.max(av(i,t),ov(i,t))}var Cn=[],lv=new ea;function Ea(i,t=!0){let e=lv.load("tex/"+i+".webp");return e.wrapS=e.wrapT=$n,t&&(e.colorSpace=Fe),e.anisotropy=4,e}function cv(i){return new Promise(t=>{let e=new Image;e.onload=()=>t(e),e.onerror=()=>t(null),e.src=i})}async function Hf(i,t){let e={time:{value:0},quality:"full",anim:[]},n=Rn(77);i.background=new jt(5204552),i.fog=new Br(6257238,.004);let s=new ia(13625042,3025436,.55);i.add(s);let r=new aa(16773327,3.6);r.position.set(48,70,30),i.add(r,r.target),r.shadow.mapSize.set(2048,2048),r.shadow.camera.near=10,r.shadow.camera.far=160,r.shadow.bias=-4e-4,r.shadow.normalBias=.06,r.shadow.radius=1.2,e.sun=r,e.sunDir=new B(48,70,30).normalize();{let H=new ns,G=new Je(10,24,16),tt=[],j=G.attributes.position,ut=new jt(16774872),st=new jt(6265416),Tt=new jt(2761750),vt=new jt;for(let Ft=0;Ft<j.count;Ft++){let fe=j.getY(Ft)/10;fe>0?vt.copy(st).lerp(ut,Math.pow(fe,1.5)):vt.copy(st).lerp(Tt,Math.min(1,-fe*2));let te=fe>.25?1.6+2.2*Oe(j.getX(Ft)*.5+9,j.getZ(Ft)*.5+9,64,64,3):1;tt.push(vt.r*te,vt.g*te,vt.b*te)}G.setAttribute("color",new ie(tt,3)),H.add(new ee(G,new Ve({vertexColors:!0,side:$e})));let Vt=new ur(t);i.environment=Vt.fromScene(H,.03).texture,Vt.dispose(),i.environmentIntensity=.55}let a=bf(256,kf,(H,G)=>{let tt=Wn(H,G),j=Math.hypot(H,G),ut=Oe(H/13+40,G/13+40,64,64,5)*.65+Oe(H/5+40,G/5+40,64,64,8)*.35;return[Math.max(Vn(56,78,j+ut*14),Vn(.5,.68,ut)),Vn(-5-ut*3,-.3,tt)*.95+Vn(.62,.8,Oe(H/9+7,G/9+3,64,64,2))*.6+Vn(15,9,Math.hypot(H-Ai.x,G-Ai.z))*.8,Vn(.3,6,tt)]}),o=_f(),l={tMask:{value:a},tMoss:{value:Ea("moss")},tForest:{value:Ea("forest")},tMud:{value:Ea("mud")},tDap:{value:o},uDapple:{value:0},uTime:e.time},c=new Ce({roughness:.95,metalness:0});c.onBeforeCompile=H=>{Object.assign(H.uniforms,l),H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.0)).xz;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform sampler2D tMask, tMoss, tForest, tMud, tDap; uniform float uDapple, uTime;`).replace("#include <map_fragment>",`
        vec3 mk = texture2D(tMask, vW / ${(kf*2).toFixed(1)} + 0.5).rgb;
        float big = texture2D(tDap, vW * 0.011).r;
        vec3 moss = mix(texture2D(tMoss, vW * 0.09).rgb, texture2D(tMoss, vW.yx * 0.033 + 0.37).rgb, 0.4);
        vec3 lit = mix(texture2D(tForest, vW * 0.08).rgb, texture2D(tForest, vW.yx * 0.029 + 0.21).rgb, 0.4);
        vec3 mud = mix(texture2D(tMud, vW * 0.07).rgb, texture2D(tMud, vW.yx * 0.027 + 0.6).rgb, 0.4);
        vec3 gc = mix(moss, lit, mk.r); gc = mix(gc, mud, mk.g);
        gc *= mix(0.7, 1.15, big); gc *= 1.0 - mk.b * 0.8;
        float dp = texture2D(tDap, vW * 0.021 + vec2(sin(uTime * 0.3) * 0.004, 0.0)).r;
        gc *= mix(1.0, 0.45 + 0.85 * dp, uDapple);
        diffuseColor.rgb *= gc;`)};let h=new ee(new Mi(rv,48).rotateX(-Math.PI/2),c);h.receiveShadow=!0,i.add(h),e.groundU=l;let f=new zi;for(let H=0;H<=72;H++){let G=H/72*Math.PI*2,tt=kh(G);H?f.lineTo(Math.cos(G)*tt,-Math.sin(G)*tt):f.moveTo(tt,0)}let p=Mf();p.repeat.set(.14,.14);let u=new mn({color:1458223,transparent:!0,opacity:.74,roughness:.04,normalMap:p,normalScale:new Rt(.7,.7),envMapIntensity:2.6}),m=new si({color:4161386,transparent:!0,opacity:.7}),v=new ee(new cs(f,24).rotateX(-Math.PI/2),u);v.position.set(Ri.x,.06,Ri.z),v.receiveShadow=!0,i.add(v);{let H=[],G=[],tt=[];for(let st=0;st<=110;st++){let Tt=Ji-1+st*2.2,vt=Ci(Tt),Vt=Hh(Tt);if(H.push(vt-Vt,0,Tt,vt+Vt,0,Tt),G.push(vt-Vt,Tt,vt+Vt,Tt),st<110){let Ft=st*2;tt.push(Ft,Ft+2,Ft+1,Ft+1,Ft+2,Ft+3)}}let ut=new Se;ut.setAttribute("position",new ie(H,3)),ut.setAttribute("uv",new ie(G,2)),ut.setIndex(tt),ut.computeVertexNormals(),e.river=new ee(ut,u),e.river.position.y=.06,e.river.receiveShadow=!0,i.add(e.river)}e.anim.push(H=>{p.offset.set(H*.012,-H*.09)});{let H=new Mi(1,14,.3,Math.PI*2-.5).rotateX(-Math.PI/2),G=new Ce({color:5216826,roughness:.6}),tt=new yn(H,G,16),j=new De;for(let ut=0;ut<16;ut++){let st,Tt;do st=Ri.x+(n()-.5)*24,Tt=Ri.z+(n()-.5)*24;while(Wn(st,Tt)<1.5);j.position.set(st,.09,Tt),j.rotation.y=n()*7,j.scale.setScalar(.5+n()*.6),j.updateMatrix(),tt.setMatrixAt(ut,j.matrix)}tt.receiveShadow=!0,i.add(tt)}let g=Ea("rock");function x(H){let G=new jr(1,3);G.deleteAttribute("uv"),G.deleteAttribute("normal"),G=zf(G);let tt=G.attributes.position,j=[],ut=[],st=new B;for(let vt=0;vt<tt.count;vt++){st.fromBufferAttribute(tt,vt);let Vt=Oe(st.x*1.3+H,st.y*1.3+st.z*.7+H,64,64,H)*.6+Oe(st.x*3+st.z,st.y*3-st.z+H,64,64,H+1)*.25;st.multiplyScalar(.72+Vt*.55),st.y=Math.max(-.25,st.y*.72),tt.setXYZ(vt,st.x,st.y,st.z),ut.push(st.x*.22+st.y*.1,st.z*.22+st.y*.15)}G.computeVertexNormals();let Tt=G.attributes.normal;for(let vt=0;vt<tt.count;vt++){let Vt=Vn(.45,.85,Tt.getY(vt)+(Oe(tt.getX(vt)*2,tt.getZ(vt)*2,64,64,4)-.5)*.7);j.push(1-.55*Vt,1-.2*Vt,1-.75*Vt)}return G.setAttribute("color",new ie(j,3)),G.setAttribute("uv",new ie(ut,2)),G}let y=new Ce({map:g,color:11578528,vertexColors:!0,roughness:.92,shadowSide:We}),A=[x(3),x(11),x(23)],M=[],T=(H,G,tt)=>Wn(H,G)<-tt-.5&&Math.hypot(H,G-6)>9+tt&&Math.hypot(H-Ai.x,G-Ai.z)>Ai.r+tt&&!M.some(j=>Math.hypot(j[0]-H,j[1]-G)<j[2]+tt+5)&&!Cn.some(j=>Math.hypot(j.x-H,j.z-G)<j.r+tt+4);for(let H=0;M.length<19&&H<900;H++){let G=n()*7,tt=Math.sqrt(n())*64,j=1.7+n()*1.9,ut=Math.cos(G)*tt,st=Math.sin(G)*tt;T(ut,st,j)&&M.push([ut,st,j])}for(let[H,G,tt]of M){let j=new ee(A[n()*3|0],y);j.position.set(H,0,G),j.scale.set(tt,tt*(.8+n()*.5),tt),j.rotation.y=n()*7,j.castShadow=j.receiveShadow=!0,i.add(j),Cn.push({x:H,z:G,r:tt*.92})}{let H=new yn(A[0],y,130),G=new De;for(let tt=0;tt<130;tt++){let j=n()*7,ut=Math.sqrt(n())*80;G.position.set(Math.cos(j)*ut,0,Math.sin(j)*ut);let st=.12+n()*.3;G.scale.set(st,st*.7,st),G.rotation.y=n()*7,G.updateMatrix(),H.setMatrixAt(tt,G.matrix)}H.castShadow=H.receiveShadow=!0,i.add(H)}let w=Ea("bark"),d=new Ce({map:w,vertexColors:!0,roughness:.95,shadowSide:We});function b(H,G){let tt=new An(G,G*.86,H,14,10,!1),j=tt.attributes.position,ut=[];for(let st=0;st<j.count;st++){let Tt=j.getX(st),vt=j.getY(st),Vt=j.getZ(st),Ft=1+.12*Math.sin(vt*1.7+Math.atan2(Vt,Tt)*3);j.setXYZ(st,Tt*Ft,vt,Vt*Ft);let fe=Vn(.2,.9,Vt/G)*(.5+.5*Oe(vt*.8,Tt*2,64,64,6));ut.push(1-.5*fe,1-.1*fe,1-.7*fe)}return tt.setAttribute("color",new ie(ut,3)),tt.rotateZ(Math.PI/2),tt.rotateX(-Math.PI/2),tt.computeVertexNormals(),tt}let P=[];for(let H=0;P.length<6&&H<900;H++){let G=n()*7,tt=14+n()*46,j=9+n()*5,ut=Math.cos(G)*tt,st=Math.sin(G)*tt;T(ut,st,j*.5)&&!P.some(Tt=>Math.hypot(Tt[0]-ut,Tt[1]-st)<26)&&P.push([ut,st,j,1+n()*.35,n()*3])}for(let[H,G,tt,j,ut]of P){let st=new ee(b(tt,j),d);st.position.set(H,j*.8,G),st.rotation.y=-ut,st.castShadow=st.receiveShadow=!0,i.add(st);let Tt=Math.ceil(tt/(j*1.3));for(let vt=0;vt<Tt;vt++){let Vt=(vt/(Tt-1)-.5)*(tt-j);Cn.push({x:H+Math.cos(ut)*Vt,z:G+Math.sin(ut)*Vt,r:j*.95})}}{let H=new An(1,1.15,46,12,14,!1),G=H.attributes.position,tt=[];for(let st=0;st<G.count;st++){let Tt=G.getX(st),vt=G.getY(st)+23,Vt=G.getZ(st),Ft=Math.atan2(Vt,Tt),fe=1+1.9*Math.exp(-vt/2.6)*(.65+.35*Math.sin(Ft*5))+.06*Math.sin(vt*.9+Ft*2);G.setXYZ(st,Tt*fe,vt,Vt*fe),tt.push(1,1,1)}H.setAttribute("color",new ie(tt,3)),H.computeVertexNormals(),H.attributes.uv.array.forEach((st,Tt,vt)=>{vt[Tt]=Tt%2?st*5:st*2});let j=new yn(H,d,60),ut=new De;for(let st=0;st<60;st++){let Tt=Math.PI*1.08+st/59*Math.PI*.84+n()*.05,vt=82+n()*26,Vt=Math.cos(Tt)*vt,Ft=Math.sin(Tt)*vt;Math.abs(Vt-Ci(Ji))<21&&(Ft-=34),ut.position.set(Vt,0,Ft);let fe=1.1+n()*1.3;ut.scale.set(fe,.8+n()*.5,fe),ut.rotation.y=n()*7,ut.updateMatrix(),j.setMatrixAt(st,ut.matrix)}j.castShadow=!0,j.receiveShadow=!0,i.add(j)}{let H=[],G=Rn(5),tt=(L,xt,Zt,Yt,mt=0,Me=0,kt=0)=>{L.rotateX(Me),L.rotateZ(kt),L.rotateY(mt),L.translate(xt,Zt,Yt),H.push(L.index?L.toNonIndexed():L)},j=(L,xt,Zt)=>{let Yt=new Bi(L,xt,Zt,2,2,2),mt=Yt.attributes.position;for(let S=0;S<mt.count;S++)mt.setXYZ(S,mt.getX(S)+(G()-.5)*.02,mt.getY(S),mt.getZ(S));let Me=Yt.attributes.uv,kt=G(),Kt=G(),C=Math.max(L,Zt)*.16;for(let S=0;S<Me.count;S++)Me.setXY(S,Me.getX(S)*C+kt,Me.getY(S)*C*Math.min(1,xt)+Kt);return Yt},ut=(L,xt)=>{let Zt=new An(L*.94,L,xt,12,2),Yt=Zt.attributes.position,mt=Zt.attributes.uv,Me=G();for(let kt=0;kt<Yt.count;kt++){let Kt=Math.atan2(Yt.getZ(kt),Yt.getX(kt)),C=1+.05*Math.cos(Kt*12);Yt.setX(kt,Yt.getX(kt)*C),Yt.setZ(kt,Yt.getZ(kt)*C)}for(let kt=0;kt<mt.count;kt++)mt.setXY(kt,mt.getX(kt)*.9+Me,mt.getY(kt)*xt*.16+Me);return Zt},st=Ai.x,Tt=Ai.z;for(let L=-3;L<=3;L++)for(let xt=-3;xt<=3;xt++)G()<.24||tt(j(2.9,.24,2.9),st+L*3.05+(G()-.5)*.2,-.05+G()*.05,Tt+xt*3.05+(G()-.5)*.2,(G()-.5)*.08,(G()-.5)*.02);let vt=(L,xt,Zt)=>{for(let Yt=0;Yt<Zt;Yt++)tt(ut(1.05,1.25),L+(G()-.5)*.12,.7+Yt*1.24,xt+(G()-.5)*.12,G()*6);tt(j(2.7,.5,2.7),L,.2,xt),Zt>2&&tt(j(2.5,.45,2.5),L,.3+Zt*1.24,xt,G()*.2),Cn.push({x:L,z:xt,r:1.45})};vt(st-9,Tt-9,3),vt(st,Tt-10,4),vt(st+9,Tt-9,2),vt(st-10,Tt,1),vt(st+10,Tt+1,3),vt(st-9,Tt+9,2),vt(st+9,Tt+9,1);for(let L=0;L<4;L++)tt(ut(.95,1.3),st-1.5+L*1.5,.9,Tt+9.6+(G()-.5)*.3,0,0,Math.PI/2);for(let L=0;L<4;L++)Cn.push({x:st-1.5+L*1.5,z:Tt+9.6,r:1});for(let L=0;L<3;L++)tt(j(6.4-L*1.7,.75,6.4-L*1.7),st,.35+L*.72,Tt-1,.04*L);for(let[L,xt]of[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7],[0,0]])Cn.push({x:st+L,z:Tt-1+xt,r:1.9});for(let L=0;L<7;L++)tt(j(30-L*4,3,30-L*4),62,1.4+L*2.9,-76,.3);tt(j(4.5,4,4.5),62,22,-76,.3);for(let L=0;L<26;L++){let xt=G()*7,Zt=8+G()*9,Yt=.35+G()*.5;tt(j(Yt*1.6,Yt,Yt*1.2),st+Math.cos(xt)*Zt,Yt*.3,Tt+Math.sin(xt)*Zt,G()*6,(G()-.5)*.5)}let Vt=wa(H);Vt.computeVertexNormals();let Ft=Vt.attributes.position,fe=Vt.attributes.normal,te=[];for(let L=0;L<Ft.count;L++){let xt=Vn(.3,.9,fe.getY(L))*Vn(.35,.65,Oe(Ft.getX(L)*.5+9,Ft.getZ(L)*.5+9+Ft.getY(L),64,64,9));te.push(1.15-.7*xt,1.12-.25*xt,1-.75*xt)}Vt.setAttribute("color",new ie(te,3));let re=new ee(Vt,new Ce({map:g,color:13616816,vertexColors:!0,roughness:.95,shadowSide:We}));re.castShadow=re.receiveShadow=!0,i.add(re)}{let H=Ci(Ji),G=new ln(96,34,64,22),tt=G.attributes.position,j=G.attributes.uv,ut=[];for(let te=0;te<tt.count;te++){let re=tt.getX(te),L=tt.getY(te)+17,xt=Math.exp(-((re/6)**2)),Zt=Oe(re*.16+20,L*.22+20,64,64,3)*6+Oe(re*.5+20,L*.6+20,64,64,6)*2;tt.setXYZ(te,re,Math.min(L,22+5*Math.sin(re*.12)+Zt*.6-xt*4)-1,Zt*(1-xt*.7)+L*-.35),j.setXY(te,re*.06,L*.07);let Yt=Vn(.4,.75,Oe(re*.25+5,L*.3+5,64,64,8));ut.push(.8-.45*Yt,.82-.2*Yt,.75-.55*Yt)}G.setAttribute("color",new ie(ut,3)),G.computeVertexNormals();let st=new ee(G,new Ce({map:g,vertexColors:!0,roughness:.95}));st.position.set(H,0,Ji-6),st.receiveShadow=!0,i.add(st);for(let[te,re,L]of[[-11,1,4.5],[11.5,0,5],[-17,4,3.4],[18,4,3.8],[-24,2,5],[26,1,5.5]]){let xt=new ee(A[1],y);xt.position.set(H+te,0,Ji+re),xt.scale.setScalar(L),xt.rotation.y=te,xt.castShadow=xt.receiveShadow=!0,i.add(xt)}let Tt=yf(),vt=new ln(11,26,10,16),Vt=vt.attributes.position;for(let te=0;te<Vt.count;te++){let re=Vt.getY(te)+13;Vt.setXYZ(te,Vt.getX(te)*(1.12-re*.012),re-.5,3.4-re*.3+Math.sin(Vt.getX(te)*1.7)*.25-Math.max(0,re-21)*1.2)}vt.computeVertexNormals();let Ft=new ee(vt,new Ve({map:Tt,transparent:!0,side:ze,color:14676718,depthWrite:!1}));Ft.position.set(H,0,Ji-1),i.add(Ft),e.fallTex=Ft.material;let fe=[];for(let te=0;te<9;te++){let re=new ni(new Bn({map:gs(),transparent:!0,opacity:.3,depthWrite:!1}));i.add(re),fe.push(re)}e.anim.push(te=>{Tt.offset.y=te*.55,fe.forEach((re,L)=>{let xt=(te*.28+L/9)%1;re.position.set(H+Math.sin(L*2.4)*5.5,.6+xt*4,Ji+3+xt*5),re.scale.setScalar(4+xt*8),re.material.opacity=.34*Math.sin(xt*Math.PI)})})}function I(H,G,tt,j,ut,st,Tt){let vt=Rn(Tt),Vt=[],Ft=[],fe=[],te=6;for(let xt=0;xt<H;xt++){let Zt=xt/H*Math.PI*2+vt()*.5,Yt=G*(.7+vt()*.5),mt=j*(.75+vt()*.4),Me=ut*(.7+vt()*.6),kt=(vt()-.5)*.5,Kt=Vt.length/3;for(let C=0;C<=te;C++){let S=C/te,Y=Yt*S*Math.cos(mt)+.15,dt=Yt*(Math.sin(mt)*S-Me*S*S),lt=tt*.5,gt=Math.cos(Zt),wt=Math.sin(Zt),nt=-wt,rt=gt,St=kt*S;for(let It of[-1,1])Vt.push(gt*Y+nt*lt*It,Math.max(.02,dt+It*lt*St),wt*Y+rt*lt*It),st?Ft.push(S,It<0?0:1):Ft.push(It<0?0:1,S);if(C<te){let It=Kt+C*2;fe.push(It,It+1,It+2,It+1,It+3,It+2)}}}let re=new Se;re.setAttribute("position",new ie(Vt,3)),re.setAttribute("uv",new ie(Ft,2)),re.setIndex(fe),re.computeVertexNormals();let L=re.attributes.normal;for(let xt=0;xt<L.count;xt++){let Zt=Math.abs(L.getY(xt))*.5+.6,Yt=new B(L.getX(xt)*.5,Zt,L.getZ(xt)*.5).normalize();L.setXYZ(xt,Yt.x,Yt.y,Yt.z)}return re}function N(){let H=[];for(let j=0;j<3;j++){let ut=new ln(2,.9);ut.translate(0,.45,0),ut.rotateY(j*Math.PI/3),H.push(ut)}let G=wa(H),tt=G.attributes.normal;for(let j=0;j<tt.count;j++)tt.setXYZ(j,0,1,0);return G}let k=async(H,G)=>{let tt=await cv("tex/"+H+".webp");if(!tt)return G();let j=new He(tt);return j.colorSpace=Fe,j.anisotropy=4,j.needsUpdate=!0,j},F=H=>{H.uniforms.uTime=e.time,H.fragmentShader=H.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
#ifdef DOUBLE_SIDED
normal *= faceDirection;
#endif`),H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      float ph = instanceMatrix[3].x * 0.35 + instanceMatrix[3].z * 0.27;
      #else
      float ph = 0.0;
      #endif
      float sw = position.y * 0.07; transformed.x += sin(uTime * 1.4 + ph) * sw; transformed.z += cos(uTime * 1.1 + ph * 1.3) * sw;`)};e.plants=[];function z(H,G,tt,j,ut,st=1){let Tt=new Ce({map:G,alphaTest:.5,side:ze,roughness:.75});Tt.onBeforeCompile=F;let vt=new Ve({map:G,alphaTest:.5,side:ze});vt.color.setRGB(1.35,1.45,1.15),vt.onBeforeCompile=F;let Vt=new yn(H,Tt,tt),Ft=new De,fe=new jt;for(let te=0;te<tt;te++){let[re,L,xt]=j(te);Ft.position.set(re,0,L),Ft.rotation.y=n()*7,Ft.scale.setScalar(xt),Ft.updateMatrix(),Vt.setMatrixAt(te,Ft.matrix);let Zt=(.6+n()*.35)*st;Vt.setColorAt(te,fe.setRGB(Zt*.82,Zt*(1+n()*.12),Zt*.7))}return Vt.castShadow=ut,Vt.receiveShadow=!0,Vt.userData={full:Tt,light:vt,count:tt,shadow:ut},i.add(Vt),e.plants.push(Vt),Vt}let Z=(H,G,tt)=>Wn(H,G)<-tt&&!Cn.some(j=>Math.hypot(j.x-H,j.z-G)<j.r+tt),et=(H,G,tt,j)=>()=>{let ut,st,Tt,vt;do ut=n()*Math.PI*2,st=H+n()*(G-H),Tt=Math.cos(ut)*st,vt=Math.sin(ut)*st;while(Wn(Tt,vt)>-1.5);return[Math.cos(ut)*st,Math.sin(ut)*st,tt+n()*(j-tt)]},W=(H,G,tt,j=68)=>()=>{let ut,st;do{let Tt=n()*7,vt=Math.sqrt(n())*j;ut=Math.cos(Tt)*vt,st=Math.sin(Tt)*vt}while(!Z(ut,st,tt)||Math.hypot(ut,st-6)<6||Math.hypot(ut-Ai.x,st-Ai.z)<12);return[ut,st,H+n()*(G-H)]},ct=await k("fern",pf),it=await k("banana",()=>gf(null)),ot=await k("grass",mf),Nt=I(9,3.2,1.65,.75,.75,!1,1),Ut=I(7,2.6,1.35,.95,.8,!1,2),ce=I(6,6.5,2.9,1.15,.7,!0,3),J=et(73,86,1.1,2.4),yt=W(.55,1,1.2);z(Nt,ct,160,H=>H<134?J():yt(),!0,1.5),z(Ut,ct,92,H=>H<76?et(76,94,1.5,2.8)():yt(),!0,1.5),z(ce,it,92,H=>H<86?et(77,96,1,2)():W(.7,.9,3,64)(),!0,1),z(N(),ot,640,H=>{if(H<90){let G=n()*7,tt=kh(G)+.4+n()*2.5;return[Ri.x+Math.cos(G)*tt,Ri.z+Math.sin(G)*tt,1+n()*1.3]}if(H<330){let G=-74+n()*160,tt=n()<.5?-1:1;return[Ci(G)+tt*(Hh(G)+.5+n()*2.2),G,1+n()*1.3]}return W(.6,1.4,.3,80)()},!1,1.35);let zt=xf();zt.repeat.set(2.2,2.2);let Gt=new ee(new ln(300,300).rotateX(-Math.PI/2),new Ve({colorWrite:!1,depthWrite:!1,side:ze,map:zt,alphaTest:.5}));Gt.position.y=40,Gt.castShadow=!0,Gt.frustumCulled=!1,i.add(Gt),e.canopy=Gt,e.anim.push(H=>{Gt.position.x=Math.sin(H*.35)*1.4,Gt.position.z=Math.cos(H*.27)*1.1});let $=new Le,ne=new Ve({map:vf(),transparent:!0,opacity:.17,blending:ri,depthWrite:!1,side:ze,fog:!1});for(let H=0;H<14;H++){let G=new Le,tt=3+n()*5,j=n()*7,ut=8+n()*60;G.position.set(Math.cos(j)*ut,0,Math.sin(j)*ut);for(let st=0;st<2;st++){let Tt=new ee(new ln(tt,44).translate(0,22,0),ne);Tt.rotation.y=st*Math.PI/2,G.add(Tt)}G.quaternion.setFromUnitVectors(new B(0,1,0),e.sunDir),$.add(G)}i.add($),e.shafts=$,e.shaft=1,e.anim.push(H=>{ne.opacity=(.15+.03*Math.sin(H*.6))*e.shaft*(e.night?.12:1)});{let G=new Float32Array(720);for(let ut=0;ut<240;ut++)G[ut*3]=(n()-.5)*150,G[ut*3+1]=1+n()*14,G[ut*3+2]=(n()-.5)*150;let tt=new Se;tt.setAttribute("position",new Re(G,3));let j=new rs(tt,new Oi({map:gs("rgba(255,250,210,1)","rgba(255,250,210,0)"),size:.35,transparent:!0,opacity:.7,depthWrite:!1,blending:ri}));i.add(j),e.motes=j,e.moteMat=j.material,e.anim.push(ut=>{j.position.set(Math.sin(ut*.1)*3,Math.sin(ut*.23)*.8,Math.cos(ut*.13)*3)})}e.setQuality=H=>{e.quality=H;let G=H==="light";r.castShadow=!G,r.shadow.mapSize.set(H==="full"?2048:1024,H==="full"?2048:1024),r.shadow.map&&(r.shadow.map.dispose(),r.shadow.map=null),l.uDapple.value=G?1:0,$.visible=!G,Gt.visible=!G,v.material=e.river.material=G?m:u,u.normalMap=H==="full"?p:null,u.needsUpdate=!0;for(let tt of e.plants)tt.material=G?tt.userData.light:tt.userData.full,tt.count=Math.round(tt.userData.count*(H==="full"?1:H==="medium"?.75:.5)),tt.castShadow=tt.userData.shadow&&H==="full";e.setTime(e.day)};let Ee=[{sun:16773327,s:3.6,h:.55,sky:13625042,fog:6257238,f:.004,env:.55,mote:16777215,mo:.35,ex:1},{sun:16757854,s:3.7,h:.5,sky:16767408,fog:9071176,f:.0045,env:.5,mote:16767120,mo:.4,ex:1.02},{sun:15135468,s:2.4,h:.85,sky:14478572,fog:10335402,f:.0075,env:.65,mote:16777215,mo:.3,ex:1.02},{sun:10469631,s:2.5,h:.6,sky:9349344,fog:1977408,f:.005,env:.42,mote:14221146,mo:.8,ex:1.12}];return e.day=0,e.setTime=H=>{e.day=H;let G=Ee[H%Ee.length],tt=e.quality==="light";r.color.set(G.sun),r.intensity=G.s*(tt?.67:1),s.color.set(G.sky),s.intensity=G.h*(tt?2.3:1),i.fog.color.set(G.fog),i.fog.density=G.f,i.background.set(G.fog),i.environmentIntensity=G.env,e.moteMat.color.set(G.mote),e.moteMat.size=G.mo,t.toneMappingExposure=G.ex,e.night=H%Ee.length===3,e.motes.visible=!tt||e.night,e.fallTex.color.set(14676718).multiplyScalar(e.night?.5:1)},e.update=(H,G,tt)=>{e.time.value=H;for(let ut of e.anim)ut(H);r.target.position.set(G.x,0,G.z),r.position.copy(r.target.position).addScaledVector(e.sunDir,90);let j=r.shadow.camera;j.right!==tt&&(j.left=-tt,j.right=tt,j.top=tt,j.bottom=-tt,j.updateProjectionMatrix())},e}function Gf(){let i=(a,o,l,c)=>{let h=[];o=Math.pow(o,2.2),l=Math.pow(l,2.2),c=Math.pow(c,2.2);for(let f=0;f<a.attributes.position.count;f++)h.push(o,l,c);return a.setAttribute("color",new ie(h,3)),a},t=(a,o,l,c,h=1,f=1,p=1,u=10)=>new Je(a,u,Math.max(6,u-2)).scale(h,f,p).translate(o,l,c),e=wa([i(t(.2,0,.2,0),.85,.06,.1),i(t(.17,.26,.17,.08),.75,.04,.12),i(t(.16,.08,.16,.27),.9,.1,.1),i(t(.14,.12,.36,.1,1.6,.25,.8),.2,.5,.15)]),n=i(t(.34,0,.3,0,.8,.8,1.15,14),1,.93,.74),s=wa([i(t(.34,0,.26,0,.9,.62,1.15),1,.62,.05),i(t(.23,0,.34,.3,1,.7,.95),1,.7,.08),i(t(.08,.13,.48,.36),.05,.05,.05),i(t(.08,-.13,.48,.36),.05,.05,.05),i(t(.17,.3,.14,-.2,.7,.6,1.5),.08,.2,.75),i(t(.17,-.3,.14,-.2,.7,.6,1.5),.08,.2,.75),i(t(.09,.26,.07,.3,.8,.5,1.4),.08,.2,.75),i(t(.09,-.26,.07,.3,.8,.5,1.4),.08,.2,.75)]),r=i(t(.4,0,.36,0,.8,.85,1.1,14),1,.76,.12);return{berry:e,egg:n,frog:s,gold:r}}var Zl=class{constructor(){this.mute=!1,this.ctx=null,this.cool={}}wake(){if(!this.ctx)try{let t=this.ctx=new(window.AudioContext||window.webkitAudioContext);this.out=t.createGain(),this.out.gain.value=this.mute?0:.9;let e=t.createDynamicsCompressor();e.threshold.value=-16,e.ratio.value=4,this.out.connect(e).connect(t.destination);let n=t.sampleRate*1.4,s=t.createBuffer(2,n,t.sampleRate);for(let l=0;l<2;l++){let c=s.getChannelData(l);for(let h=0;h<n;h++)c[h]=(Math.random()*2-1)*Math.pow(1-h/n,2.6)}this.verb=t.createConvolver(),this.verb.buffer=s;let r=t.createGain();r.gain.value=.22,this.verb.connect(r).connect(this.out);let a=t.sampleRate*2;this.nb=t.createBuffer(1,a,t.sampleRate);let o=this.nb.getChannelData(0);for(let l=0;l<a;l++)o[l]=Math.random()*2-1;this.startAmbience()}catch{this.ctx=null}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}setMute(t){this.mute=t,this.out&&(this.out.gain.value=t?0:.9)}once(t,e){let n=this.ctx?this.ctx.currentTime:0;return this.cool[t]>n?!1:(this.cool[t]=n+e,!0)}tone(t,e=.12,n={}){if(!this.ctx)return;let s=this.ctx,r=s.currentTime+(n.delay||0),a=s.createOscillator(),o=s.createGain();a.type=n.type||"sine",a.frequency.setValueAtTime(t,r),n.to&&a.frequency.exponentialRampToValueAtTime(Math.max(20,n.to),r+e),o.gain.setValueAtTime(1e-4,r),o.gain.linearRampToValueAtTime(n.vol||.15,r+(n.attack||.008)),o.gain.exponentialRampToValueAtTime(1e-4,r+e),a.connect(o),o.connect(this.out),n.verb&&o.connect(this.verb),a.start(r),a.stop(r+e+.03)}noise(t,e,n={}){if(!this.ctx)return;let s=this.ctx,r=s.currentTime+(n.delay||0),a=s.createBufferSource(),o=s.createBiquadFilter(),l=s.createGain();a.buffer=this.nb,a.loop=!0,o.type=n.type||"bandpass",o.Q.value=n.q||1,o.frequency.setValueAtTime(e,r),n.to&&o.frequency.exponentialRampToValueAtTime(n.to,r+t),l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(n.vol||.12,r+(n.attack||t*.2)),l.gain.exponentialRampToValueAtTime(1e-4,r+t),a.connect(o).connect(l),l.connect(this.out),n.verb&&l.connect(this.verb),a.start(r,Math.random()),a.stop(r+t+.03)}startAmbience(){let t=this.ctx,e=(s,r,a,o,l)=>{let c=t.createBufferSource(),h=t.createBiquadFilter(),f=t.createGain();if(c.buffer=this.nb,c.loop=!0,h.type="bandpass",h.frequency.value=s,h.Q.value=r,f.gain.value=a,c.connect(h).connect(f).connect(this.out),o){let p=t.createOscillator(),u=t.createGain();p.frequency.value=o,u.gain.value=l,p.connect(u).connect(f.gain),p.start()}return c.start(),f};e(5600,9,.012,17,.011),e(7400,14,.006,11,.005),e(420,.6,.012,.13,.008),this.slide=e(2600,.8,0,0,0);let n=()=>{if(!this.ctx)return;let s=Math.random();if(s<.45){let r=2200+Math.random()*1800,a=2+(Math.random()*4|0);for(let o=0;o<a;o++)this.tone(r*(1+o*.04),.09,{to:r*1.35,vol:.022,delay:o*.13,verb:!0})}else if(s<.7){let r=1300+Math.random()*500;this.tone(r,.35,{to:r*.7,vol:.025,verb:!0}),this.tone(r*1.2,.3,{to:r*.8,vol:.02,delay:.42,verb:!0})}else if(s<.88)for(let r=0;r<3;r++)this.tone(170,.11,{type:"square",to:120,vol:.016,delay:r*.17,verb:!0});else for(let r=0;r<7;r++)this.tone(900-r*60,.07,{type:"triangle",vol:.02,delay:r*.09,verb:!0});this.amb=setTimeout(n,1800+Math.random()*4200)};this.amb=setTimeout(n,1200)}setSlide(t,e){if(this.slide){let n=this.ctx;this.slide.gain.setTargetAtTime(Math.min(.03,t*.0022)*(e?1.6:1),n.currentTime,.1)}}eat(t){t==="berry"?(this.tone(520,.08,{type:"triangle",to:900,vol:.13}),this.noise(.05,3e3,{vol:.05})):t==="egg"?(this.noise(.04,4200,{vol:.16,attack:.002,q:2}),this.noise(.05,2600,{vol:.1,delay:.05,attack:.002}),this.tone(300,.14,{to:150,vol:.12,delay:.03})):(this.tone(260,.16,{type:"square",to:120,vol:.06}),this.tone(330,.22,{to:90,vol:.16,delay:.06}),this.noise(.18,700,{to:250,vol:.08,delay:.05}))}gulp(){this.tone(210,.3,{to:60,vol:.22}),this.noise(.3,500,{to:160,vol:.12}),this.hiss()}hiss(){this.noise(.75,5200,{to:7800,vol:.11,q:.7,attack:.12,verb:!0}),this.noise(.6,9e3,{vol:.04,q:2,attack:.1})}rattle(){if(this.once("rattle",2.5))for(let t=0;t<16;t++)this.noise(.03,3600+t%2*900,{vol:.07,delay:t*.038,attack:.002,q:3})}splash(){this.once("splash",.5)&&(this.noise(.4,1500,{to:320,vol:.16,type:"lowpass",attack:.01,verb:!0}),this.tone(520,.12,{to:240,vol:.05,delay:.05}))}whoosh(){this.once("whoosh",.6)&&this.noise(.35,700,{to:3200,vol:.08,q:1.2})}bump(){this.once("bump",.4)&&this.tone(110,.12,{to:60,vol:.14})}level(){[660,880,1320].forEach((t,e)=>{this.tone(t,.22,{type:"triangle",vol:.11,delay:e*.07,verb:!0}),this.tone(t*2,.1,{vol:.03,delay:e*.07})})}evolve(){this.tone(70,.9,{to:40,vol:.25}),this.noise(1.1,900,{to:6500,vol:.09,q:.8,verb:!0}),[392,494,587,784,988,1175].forEach((t,e)=>{this.tone(t,.5,{type:"triangle",vol:.12,delay:.15+e*.09,verb:!0}),this.tone(t*1.5,.4,{vol:.04,delay:.15+e*.09,verb:!0})}),this.noise(.9,6e3,{vol:.08,q:.7,delay:.8,attack:.15,verb:!0})}power(){[784,988,1175,1568].forEach((t,e)=>{this.tone(t,.25,{type:"triangle",vol:.1,delay:e*.05,verb:!0})}),this.noise(.4,5e3,{to:9e3,vol:.04,q:3})}caught(){this.tone(300,.5,{type:"sawtooth",to:70,vol:.12}),this.tone(90,.3,{to:45,vol:.2,delay:.1}),this.noise(.3,400,{vol:.1,type:"lowpass"})}coin(){this.tone(1180,.07,{type:"triangle",vol:.09}),this.tone(1760,.2,{type:"triangle",vol:.09,delay:.06,verb:!0})}growl(){this.tone(70,.9,{type:"sawtooth",to:42,vol:.2,attack:.1,verb:!0}),this.noise(.9,260,{to:120,vol:.2,type:"lowpass",attack:.15})}snap(){this.noise(.06,1800,{vol:.25,attack:.002,q:1.5}),this.tone(130,.15,{to:50,vol:.24})}strike(){this.noise(.22,1200,{to:5200,vol:.16,q:.9,attack:.02})}thud(){this.tone(80,.35,{to:32,vol:.32}),this.noise(.25,300,{to:90,vol:.2,type:"lowpass",attack:.01})}gust(){this.noise(1.1,400,{to:1600,vol:.18,q:.6,attack:.25,verb:!0})}screech(){this.tone(2100,.5,{type:"sawtooth",to:1300,vol:.05,attack:.05,verb:!0}),this.tone(2650,.45,{type:"triangle",to:1600,vol:.07,delay:.04,verb:!0}),this.noise(.45,3200,{to:2100,vol:.06,q:5,verb:!0})}bite(){this.noise(.08,1500,{vol:.2,attack:.003}),this.tone(240,.14,{type:"square",to:90,vol:.1})}hurt(){this.tone(240,.35,{type:"sawtooth",to:80,vol:.14}),this.noise(.2,500,{vol:.14,type:"lowpass"})}block(){this.tone(900,.25,{type:"triangle",to:1400,vol:.12,verb:!0}),this.noise(.1,4e3,{vol:.06,q:4})}freeze(){for(let t=0;t<6;t++)this.tone(2e3+t*260,.3,{vol:.05,delay:t*.05,verb:!0});this.noise(.6,7e3,{vol:.06,q:2,verb:!0})}tick(){this.tone(980,.05,{type:"square",vol:.05})}bossIn(){[110,104,98].forEach((t,e)=>this.tone(t,.55,{type:"sawtooth",vol:.12,delay:e*.38,verb:!0})),this.tone(49,1.5,{vol:.28})}bossDown(){this.tone(120,1.1,{type:"sawtooth",to:34,vol:.18,verb:!0}),this.win(.7)}win(t=0){[523,659,784,1047,1319,1568].forEach((e,n)=>this.tone(e,.45,{type:"triangle",vol:.12,delay:t+n*.11,verb:!0}))}lose(){[392,349,311,262].forEach((t,e)=>this.tone(t,.4,{type:"triangle",vol:.1,delay:e*.16,verb:!0}))}tap(){this.tone(700,.06,{type:"triangle",vol:.08})}};var qh=Math.PI*2,Xn=(i,t,e)=>Math.max(t,Math.min(e,i)),Jl=i=>Math.atan2(Math.sin(i),Math.cos(i)),Gh=i=>i*i*(3-2*i),Ra=[{id:"croc",name:"Old Snapjaw",hint:"It charges along the red strip"},{id:"scorpion",name:"Queen Sting",hint:"Get out of the red circle"},{id:"eagle",name:"Stormwing",hint:"Watch for its shadow"},{id:"king",name:"King Coil",hint:"It strikes fast, then rests"}],$l=class{constructor(t,e){this.round=e;let n=e?new Mi(1,48).rotateX(-Math.PI/2):new ln(1,1).rotateX(-Math.PI/2).translate(0,0,.5),s=r=>{let a=new ee(n,new Ve({color:16726556,transparent:!0,opacity:r,depthWrite:!1,fog:!1}));return a.renderOrder=4,a.visible=!1,t.add(a),a};this.back=s(.26),this.fill=s(.42),this.scene=t}show(t,e,n,s,r,a){for(let o of[this.back,this.fill])o.visible=!0,o.position.set(t,o===this.back?.12:.15,e),o.rotation.y=this.round?0:Math.PI/2-r;this.round?(this.back.scale.set(n,1,n),this.fill.scale.set(n*a,1,n*a)):(this.back.scale.set(s,1,n),this.fill.scale.set(s,1,n*a))}hide(){this.back.visible=this.fill.visible=!1}dispose(){this.scene.remove(this.back,this.fill)}},hv=(i,t,e,n=9)=>new An(t,i,e,n,1).translate(0,e/2,0);function pr(i,t,e,n){let s=new Le,r=new ee(hv(t,e,n),i),a=new ee(new Je(t*1.12,9,7),i);return r.castShadow=a.castShadow=!0,s.add(r,a),s.len=n,s}var uv=new B(0,1,0),SS=new B,bS=new B,Vh=new B;function mr(i,t,e,n,s,r,a){Vh.set(s-t,r-e,a-n);let o=Vh.length()||1;i.position.set(t,e,n),i.quaternion.setFromUnitVectors(uv,Vh.multiplyScalar(1/o)),i.scale.set(1,o/i.len,1)}var Ta=class{constructor(t,e,n){this.scene=t,this.def=e,this.o=n,this.hp=this.max=n.hp,this.state="enter",this.t=0,this.n=0,this.hitCool=0,this.dead=!1,this.flash=0,this.frozen=0,this.circle=new $l(t,!0),this.strip=new $l(t,!1),this.vis=[],this.aura=new ee(new ls(.86,1,48).rotateX(-Math.PI/2),new Ve({color:10354538,transparent:!0,opacity:.8,depthWrite:!1,fog:!1})),this.aura.renderOrder=5,this.aura.visible=!1,t.add(this.aura),this.vis.push(this.aura)}go(t){this.state=t,this.t=0}get tired(){return this.state==="tired"}update(t,e){if(this.flash=Math.max(0,this.flash-t),this.hitCool=Math.max(0,this.hitCool-t),this.dead){this.t+=t,this.die(t,e);return}this.frozen>0&&(this.frozen-=t,t=0),this.t+=t,this.c=e,this.think(t,e),this.pose(t,e);let n=this.bodyR()+1.3+.25*Math.sin(e.time*6);this.aura.visible=this.tired,this.aura.position.set(this.x,.2,this.z),this.aura.scale.set(n,1,n)}hit(t,e){return!this.tired||this.hitCool>0||this.dead?!1:(this.hitCool=.55,this.damage(t,e),!0)}damage(t,e){this.hp=Math.max(0,this.hp-t),this.flash=.18,this.hp<=0&&(this.dead=!0,this.t=0,this.circle.hide(),this.strip.hide(),this.aura.visible=!1,e.sound.bossDown())}inStrip(t,e,n,s,r,a){let o=t.x-e,l=t.z-n,c=o*Math.cos(s)+l*Math.sin(s),h=-o*Math.sin(s)+l*Math.cos(s);return c>-1&&c<r+1&&Math.abs(h)<a/2+t.R*.5}inRound(t,e,n,s){return Math.hypot(t.x-e,t.z-n)<s+t.R*.5}dispose(){this.circle.dispose(),this.strip.dispose();for(let t of this.vis)this.scene.remove(t),t.traverse&&t.traverse(e=>{e.geometry&&e.geometry.dispose()})}tint(t){for(let e of t)e.emissive&&(this.frozen>0?e.emissive.setHex(1723002):e.emissive.setHex(this.flash>0?11151888:0))}},Kl=class extends Ta{constructor(t,e,n){super(t,e,n);let s=e.id==="croc";this.croc=s;let r=s?1.75:1.8,a=Math.random()*qh,o=n.px+Math.cos(a)*30,l=n.pz+Math.sin(a)*30,c=Math.min(1,(Ye-8)/Math.hypot(o,l));this.s=new Ss(t,{kind:s?"croc":"anaconda",x:o*c,z:l*c,heading:Math.atan2(n.pz-l,n.px-o),R:r,L:s?19:34,pattern:s?"natural":"gold"}),this.s.base=s?5:6.5,this.s.speed=0,this.s.label.visible=!1,s&&this.buildCroc(t)}get x(){return this.s.x}get z(){return this.s.z}bodyR(){return this.croc?3.4:3}buildCroc(t){let e=this.legMat=new Ce({color:4868652,roughness:.8}),n=this.scuteMat=new Ce({color:3355934,roughness:.75,flatShading:!0});this.legs=[];for(let[a,o]of[[8,1],[8,-1],[28,1],[28,-1]]){let l=pr(e,.62,.48,1),c=pr(e,.46,.36,1),h=new ee(new Je(.62,10,7).scale(1.4,.4,1),e);h.castShadow=!0,t.add(l,c,h),this.vis.push(l,c,h),this.legs.push({ring:a,sd:o,up:l,low:c,foot:h});for(let f=0;f<4;f++){let p=new ee(new zn(.09,.4,6).rotateZ(-Math.PI/2).translate(.95,0,(f-1.5)*.3),n);h.add(p)}}this.SC=0;for(let a=6;a<hi-5;a+=2)this.SC+=a>40?1:4;this.scutes=new yn(new zn(.26,.42,4),n,this.SC),this.scutes.castShadow=!0,this.scutes.frustumCulled=!1,t.add(this.scutes),this.vis.push(this.scutes);let s=new Ce({color:15919824,roughness:.35}),r=new zn(.075,.3,6);for(let[a,o]of[[this.s.jawU,-1],[this.s.jawL,1]])for(let l of[-1,1])for(let c=0;c<9;c++){let h=new ee(r,s),f=c/8;h.position.set(l*(.88-.42*Math.pow(f,.6)),o*-.04+o*.1,1.5+f*3.4),o<0&&(h.rotation.x=Math.PI),h.scale.setScalar(.8+.7*Math.abs(Math.sin(c*1.9))),a.add(h)}this.d=new De}think(t,e){let n=this.s,s=e.player,r=Math.atan2(s.z-n.z,s.x-n.x),a=Math.hypot(s.x-n.x,s.z-n.z),o=this.o.slow;if(n.openWant=0,n.hoodWant=0,this.state==="enter")n.want=r,n.speed=n.base,n.turn=2,this.t>1.8&&this.go("move");else if(this.state==="move")n.want=r+Math.sin(e.time*.9)*.3,n.speed=n.base*(a>24?1.8:1),n.turn=1.9,this.t>1.6&&a<24&&(this.n++,this.spin=this.n%3===0,this.go("aim"),e.sound.once("growl",1)&&(this.croc?e.sound.growl():e.sound.hiss()));else if(this.state==="aim"){let c=1.25*o;n.speed=.01,n.openWant=1,this.spin?(this.sr=this.croc?9.5:11,this.circle.show(n.x,n.z,this.sr,0,0,Xn(this.t/c,0,1))):(this.t<c*.6&&(n.want=r,n.turn=3,this.dir=n.heading),this.len=25,this.wid=this.croc?5.4:4.8,this.strip.show(n.x,n.z,this.len,this.wid,this.dir,Xn(this.t/c,0,1))),this.t>c&&(this.sx=n.x,this.sz=n.z,this.done=!1,this.go(this.spin?"spin":"dash"),this.croc?e.sound.snap():e.sound.strike())}else if(this.state==="dash"){n.want=n.heading=this.dir,n.speed=34,n.openWant=1,!this.done&&Math.hypot(e.player.x-n.x,e.player.z-n.z)<this.wid*.62+e.player.R&&(this.done=e.hurt());let c=Math.hypot(n.x,n.z)>Ye-2;(Math.hypot(n.x-this.sx,n.z-this.sz)>this.len-5||c||this.t>1.2)&&(this.strip.hide(),e.shake(.5),this.go("tired"))}else this.state==="spin"?(n.speed=20,n.turn=9,n.want=n.heading+1,n.openWant=1,!this.done&&this.t<.45&&this.inRound(e.player,this.sx,this.sz,this.sr)&&(this.done=e.hurt()),this.t>.7&&(this.circle.hide(),e.shake(.4),this.go("tired"))):this.state==="tired"&&(n.speed=.4,n.openWant=.3+.3*Math.sin(e.time*5),this.t>3.6*o&&this.go("move"));let l=Math.hypot(n.x,n.z);l>Ye-1&&(n.x*=(Ye-1)/l,n.z*=(Ye-1)/l),n.sink+=((Wn(n.x,n.z)>.4?.7:0)-n.sink)*Math.min(1,t*4)}touches(t,e,n){let s=this.s;for(let a=0;a<hi*.7;a+=2)if(Math.hypot(s.cx[a]-t,s.cz[a]-e)<s.cr[a]+n)return!0;let r=[0,0];return s.headTip(r),Math.hypot(r[0]-t,r[1]-e)<2.6+n}pose(t,e){let n=this.s;n.update(t,e.time),n.label.visible=!1,this.croc&&(this.poseLegs(),this.tint([this.legMat,this.scuteMat]))}poseLegs(){let t=this.s,e=this.d,n=0;for(let s of this.legs){let r=s.ring,a=t.cx[r-2]-t.cx[r+2],o=t.cz[r-2]-t.cz[r+2],l=Math.hypot(a,o)||1,c=a/l,h=o/l,f=h*s.sd,p=-c*s.sd,u=t.cr[r],m=Math.sin(t.travel*.9+(s.sd>0?0:Math.PI)+(r>20?Math.PI/2:0)),v=t.cx[r]+f*u*.75,g=t.cz[r]+p*u*.75,x=v+f*1.7+c*(m*.5-.4),y=g+p*1.7+h*(m*.5-.4),A=x+f*.35+c*(.9+m*.6),M=y+p*.35+h*(.9+m*.6),T=Math.max(0,Math.cos(t.travel*.9))*.3*Math.min(1,t.speed);mr(s.up,v,1.3,g,x,1.15,y),mr(s.low,x,1.15,y,A,.3+T,M),s.foot.position.set(A,.24+T,M),s.foot.rotation.y=Math.atan2(-h,c)}for(let s=6;s<hi-5;s+=2){let r=t.cx[s-1]-t.cx[s+1],a=t.cz[s-1]-t.cz[s+1],o=Math.hypot(r,a)||1,l=a/o,c=-r/o,h=t.cr[s],f=h*.85,p=s>40;for(let u of p?[0]:[-.62,-.22,.22,.62]){let m=f+f*Math.sqrt(1-u*u);e.position.set(t.cx[s]+l*h*u,m+.06-t.sink*t.R*.9,t.cz[s]+c*h*u),e.rotation.set(0,Math.atan2(l,c),0);let v=p?.9+.9*(h/1.4):.8+.5*(h/2);e.scale.set(v*.8,v*(p?1.7:.9),v*1.2),e.updateMatrix(),this.scutes.setMatrixAt(n++,e.matrix)}}this.scutes.count=n,this.scutes.instanceMatrix.needsUpdate=!0}die(t,e){let n=this.s;if(n.speed=0,n.openWant=0,n.ghost=9,n.update(t,e.time),n.label.visible=!1,this.legs){let s=n.body.visible;for(let r of this.vis)r!==this.aura&&(r.visible=s)}}dispose(){super.dispose(),this.s.dispose()}},Wh=class extends Ta{constructor(t,e,n){super(t,e,n);let s=Math.random()*qh;this.x=n.px+Math.cos(s)*26,this.z=n.pz+Math.sin(s)*26;let r=Math.min(1,(Ye-8)/Math.hypot(this.x,this.z));this.x*=r,this.z*=r,this.h=Math.atan2(n.pz-this.z,n.px-this.x),this.walk=0,this.reach=0;let a=this.shell=new mn({color:1840144,roughness:.32,clearcoat:1,clearcoatRoughness:.25,envMapIntensity:.7,shadowSide:We}),o=this.soft=new mn({color:5909522,roughness:.45,clearcoat:.6,clearcoatRoughness:.3,shadowSide:We}),l=this.g=new Le;t.add(l),this.vis.push(l),l.scale.setScalar(1.55);let c=(h,f,p,u,m,v,g=a)=>{let x=new ee(new Je(1,20,14),g);return x.scale.set(h,f,p),x.position.set(u,m,v),x.castShadow=!0,l.add(x),x};c(1.25,.62,1.05,1,1.05,0);for(let h=0;h<7;h++)c(.36,.62+.12*Math.sin(h*.55+.6),1.12+.26*Math.sin(h*.5+.3),.15-h*.44,1.06,0);for(let h of[-1,1])c(.13,.13,.13,1.55,1.6,h*.14,new Ce({color:328965,roughness:.05})),c(.3,.2,.2,2.15,.95,h*.28,o);this.legs=[];for(let h of[-1,1])for(let f=0;f<4;f++){let p=pr(o,.2,.15,1),u=pr(o,.15,.05,1);l.add(p,u),this.legs.push({s:h,i:f,u:p,l:u,a:.75-f*.62})}this.arms=[-1,1].map(h=>{let f=pr(a,.26,.3,1),p=pr(a,.32,.3,1),u=new Le,m=new ee(new Je(1,16,12),a);m.scale.set(.95,.42,.62),m.position.x=.6;let v=y=>{let A=new ee(new zn(.26,1.7,9).rotateZ(-Math.PI/2).translate(.85,0,0),a),M=new Le;return M.position.set(1.2,0,y*.3),M.add(A),M},g=v(1),x=v(-1);return u.add(m,g,x),u.traverse(y=>{y.castShadow=!0}),l.add(f,p,u),{s:h,u:f,l:p,claw:u,f1:g,f2:x}}),this.tail=[];for(let h=0;h<6;h++){let f=new ee(new Je(1,14,10),h===5?o:a);f.castShadow=!0,f.scale.set(.58-h*.03,.46-h*.02,.46-h*.02),l.add(f),this.tail.push(f)}this.sting=new ee(new zn(.2,1.15,10).translate(0,.55,0),a),this.sting.castShadow=!0,l.add(this.sting)}bodyR(){return 3.4}think(t,e){let n=e.player,s=Math.atan2(n.z-this.z,n.x-this.x),r=Math.hypot(n.x-this.x,n.z-this.z),a=this.o.slow,o=0,l=0;if(this.state==="enter")o=5,l=2,this.t>1.6&&this.go("move");else if(this.state==="move")o=r>9?6.4:0,l=2.4,this.t>1.3&&r<14&&(this.n++,this.kind=this.n%3===0?"sweep":"sting",this.go("aim"),e.sound.rattle());else if(this.state==="aim"){let h=1.25*a,f=Xn(this.t/h,0,1);if(this.kind==="sting"){if(l=3,this.t<h*.62){let p=Math.min(r,11);this.ax=this.x+Math.cos(s)*p,this.az=this.z+Math.sin(s)*p}this.circle.show(this.ax,this.az,4.6,0,0,f)}else this.circle.show(this.x,this.z,9.5,0,0,f);this.t>h&&(this.go("strike"),this.done=!1,e.sound.strike())}else this.state==="strike"?(this.t>.12&&!this.done&&(this.done=!0,(this.kind==="sting"?this.inRound(n,this.ax,this.az,4.6):this.inRound(n,this.x,this.z,9.5))&&e.hurt(),e.shake(.6),e.sound.thud(),this.circle.hide(),this.kind==="sting"&&e.burst(this.ax,.4,this.az,14201994,16,6)),this.kind==="sweep"&&(this.h+=t*11*(this.t<.5?1:0)),this.t>.55&&this.go("tired")):this.state==="tired"&&this.t>3.6*a&&this.go("move");if(l){let h=Jl(s-this.h);this.h+=Xn(h,-l*t,l*t)}this.x+=Math.cos(this.h)*o*t,this.z+=Math.sin(this.h)*o*t,this.walk+=o*t;let c=Math.hypot(this.x,this.z);c>Ye-3&&(this.x*=(Ye-3)/c,this.z*=(Ye-3)/c)}touches(t,e,n){return Math.hypot(this.x-t,this.z-e)<3.6+n}pose(t,e){let n=this.g,s=this.tired,r=s?-.35+.05*Math.sin(e.time*5):.05*Math.sin(this.walk*2);n.position.set(this.x,r,this.z),n.rotation.y=-this.h;for(let M of this.legs){let T=Math.sin(this.walk*1.5+M.i*Math.PI*.5+(M.s>0?0:Math.PI)),w=Math.max(0,Math.cos(this.walk*1.5+M.i*Math.PI*.5+(M.s>0?0:Math.PI)))*.35,d=.9-M.i*.6,b=M.s*.9,P=d+Math.sin(M.a)*2.3+T*.4,I=M.s*3.3,N=d+Math.sin(M.a)*1.1,k=M.s*2.1;mr(M.u,d,.95,b,N,2-r*.5,k),mr(M.l,N,2-r*.5,k,P,w*.7-r*.6,I)}let a=this.state==="strike"&&this.kind==="sweep"?1:0,o=this.state==="aim"?.5+.12*Math.sin(e.time*20):s?.05:.3+.1*Math.sin(e.time*3);for(let M of this.arms){let T=Math.sin(e.time*2+M.s)*.15,w=s?.5:1.1+(this.state==="aim"?.7:0),d=2,b=M.s*(2+a*.9),P=3.3+T-a*.8,I=M.s*(1.5+a*1.7);mr(M.u,1.5,1,M.s*.8,d,w+.35,b),mr(M.l,d,w+.35,b,P,w,I),M.claw.position.set(P,w,I),M.claw.rotation.y=-M.s*(-.25+a*.5),M.f1.rotation.y=-o*.6,M.f2.rotation.y=o*.6}let l=this.state==="strike"&&this.kind==="sting"?Gh(Xn(this.t/.12,0,1)):s&&this.kind==="sting"?1-Gh(Xn((this.t-2.4)/1,0,1)):0,c=this.state==="aim"&&this.kind==="sting"?Gh(Xn(this.t/.6,0,1)):0,h=this.ax!==void 0?Math.min(7,Math.hypot(this.ax-this.x,this.az-this.z)/1.55):4,f=-2.7,p=1.1,u=[2.6*(1-l)+0-c*1.4*(1-l),0],m=-1*(1-l)+h*l-c*.9*(1-l),v=(4.4+.3*Math.sin(e.time*1.7))*(1-l)+.5*l,g=-4.6+l*4.4,x=4.6+l*2.6,y=f,A=p;for(let M=0;M<6;M++){let T=(M+1)/6,w=(1-T)*(1-T)*f+2*(1-T)*T*g+T*T*m,d=(1-T)*(1-T)*p+2*(1-T)*T*x+T*T*v,b=this.tail[M],P=Math.hypot(w-y,d-A);b.position.set((w+y)/2,(d+A)/2,0),b.rotation.z=Math.atan2(d-A,w-y),b.scale.x=P*.62,y=w,A=d}this.sting.position.set(m,v,0),this.sting.rotation.z=Math.atan2(v-6,m+1.5+.01)*0+(l>.5?Math.PI:-2.2),this.tint([this.shell,this.soft])}die(t,e){this.g.rotation.x=Math.min(Math.PI,this.t*4),this.g.position.y=Math.sin(Math.min(1,this.t*1.2)*Math.PI)*2+(this.t>.7?1.6:0),this.g.visible=this.t<1.2||Math.sin(this.t*24)>0}};function dv(i,t,e){let r=document.createElement("canvas");r.width=512,r.height=256;let a=r.getContext("2d"),o=Rn(e),l=(h,f,p,u,m)=>{let v=a.createLinearGradient(h,f,h,f+u);v.addColorStop(0,m[0]),v.addColorStop(.55,m[1]),v.addColorStop(.8,m[2]),v.addColorStop(.86,t),v.addColorStop(1,t),a.fillStyle=v,a.beginPath(),a.moveTo(h-p*.42,f),a.lineTo(h-p*.5,f+u*.7),a.quadraticCurveTo(h-p*.42,f+u,h+p*.05,f+u),a.quadraticCurveTo(h+p*.5,f+u*.95,h+p*.5,f+u*.7),a.lineTo(h+p*.42,f),a.fill(),a.strokeStyle="rgba(0,0,0,.75)",a.lineWidth=2,a.stroke();for(let g=1;g<5;g++)a.fillStyle="rgba(20,12,6,.3)",a.fillRect(h-p*.4,f+u*g*.16,p*.8,u*.05);a.strokeStyle="rgba(255,240,210,.75)",a.beginPath(),a.moveTo(h,f),a.lineTo(h+p*.03,f+u*.95),a.stroke()};for(let[h,f,p]of[[96,156,15],[66,92,20],[38,66,28],[16,48,36],[0,34,40]])for(let u=0;u<=p;u++){let m=i[o()*i.length|0];l((u+.5)*512/p,h,512/p*1.35,f*(.94+o()*.06),m)}let c=new as(r);return c.colorSpace=Fe,c.anisotropy=4,c}var Aa=class{constructor(t,e,n){let s=n?[["#6a3a18","#a8622a","#e0b070"],["#5a3014","#96551f","#d8a462"]]:[["#3a2a1a","#6a4a2a","#a8854e"],["#2e2116","#5a3e24","#96703e"],["#443020","#74522e","#b08a54"]];this.tex=dv(s,n?"#2a1a10":"#1a120c",n?3:9);let r=this.mat=new Ce({map:this.tex,side:ze,alphaTest:.4,roughness:.8,color:n?15259848:11573376}),a=this.bodyMat=new Ce({map:this.tex,roughness:.85,color:n?16777215:10521204}),o=this.white=new Ce({color:n?14196840:16052196,roughness:.8}),l=new Ce({color:15902748,roughness:.4}),c=new Ce({color:657414,roughness:.1}),h=this.g=new Le;t.add(h),h.scale.setScalar(e);let f=(y,A,M,T,w,d,b,P,I=h)=>{let N=new ee(y,A);return N.position.set(M,T,w),N.scale.set(d,b,P),N.castShadow=!0,I.add(N),N},p=new Je(1,18,12);f(p,a,0,0,0,1.25,.55,.6);let u=this.head=new Le;u.position.set(1.2,.12,0),h.add(u),f(p,o,0,0,0,.55,.36,.36,u),f(new zn(.17,.62,10).rotateZ(-Math.PI/2-.35),l,.72,-.08,0,1,1,.8,u);for(let y of[-1,1])f(p,l,.3,.13,y*.27,.09,.09,.06,u),f(p,c,.32,.14,y*.3,.055,.055,.045,u);this.wings=[-1,1].map(y=>{let A=(b,P,I)=>{let N=new Se,k=6,F=[],z=[],Z=[];for(let et=0;et<=k;et++){let W=et/k,ct=P+(I-P)*W,it=y*b*W;if(F.push(.55-.25*W*W,.06*Math.sin(W*3),it,.55-.25*W*W-ct,0,it),z.push(W,1,W,0),et<k){let ot=et*2;Z.push(ot,ot+1,ot+2,ot+1,ot+3,ot+2)}}return N.setAttribute("position",new ie(F,3)),N.setAttribute("uv",new ie(z,2)),N.setIndex(Z),N.computeVertexNormals(),N},M=new Le,T=new Le;M.position.set(.25,.2,y*.35);let w=new ee(A(2.1,1.75,1.95),r),d=new ee(A(2.4,1.95,1),r);return w.castShadow=d.castShadow=!0,M.add(w,T),T.add(d),T.position.set(-.1,.03,y*2.1),h.add(M),{s:y,a:M,b:T}});let m=new Se,v=[],g=[],x=[];for(let y=0;y<=6;y++){let A=(y/6-.5)*1.1;if(v.push(-.9,.02,Math.sin(A)*.3,-.9-Math.cos(A)*1.5,.02,Math.sin(A)*1.5),g.push(y/12,1,y/12,0),y<6){let M=y*2;x.push(M,M+1,M+2,M+1,M+3,M+2)}}m.setAttribute("position",new ie(v,3)),m.setAttribute("uv",new ie(g,2)),m.setIndex(x),m.computeVertexNormals(),f(m,r,0,0,0,1,1,1);for(let y of[-1,1])for(let A=0;A<3;A++)f(new zn(.07,.5,6),l,.1+A*.16,-.62,y*.26,1,-1,1);this.scene=t}flap(t,e){for(let n of this.wings)n.a.rotation.x=-n.s*t,n.b.rotation.x=-n.s*e}dispose(){this.scene.remove(this.g),this.g.traverse(t=>{t.geometry&&t.geometry.dispose()}),this.tex.dispose()}},Xh=class extends Ta{constructor(t,e,n){super(t,e,n),this.b=new Aa(t,2.1,!1),this.vis.push(this.b.g),this.a=Math.random()*qh,this.x=n.px+Math.cos(this.a)*40,this.z=n.pz+Math.sin(this.a)*40,this.y=14,this.h=this.a+Math.PI,this.bank=0,this.shadow=new ee(new Mi(1,32).rotateX(-Math.PI/2),new Ve({color:0,transparent:!0,opacity:.35,depthWrite:!1})),this.shadow.renderOrder=3,t.add(this.shadow),this.vis.push(this.shadow)}bodyR(){return 3}think(t,e){let n=e.player,s=this.o.slow,r=Math.atan2(n.z-this.z,n.x-this.x),a=Math.hypot(n.x-this.x,n.z-this.z),o=9,l=(c,h,f)=>{let p=Xn(Jl(c-this.h),-f*t,f*t);this.h+=p,this.bank+=((t?p/t:0)*.25-this.bank)*Math.min(1,t*4),this.x+=Math.cos(this.h)*h*t,this.z+=Math.sin(this.h)*h*t};if(this.state==="enter"||this.state==="move"){this.a+=t*.8;let c=n.x+Math.cos(this.a)*13,h=n.z+Math.sin(this.a)*9-3;l(Math.atan2(h-this.z,c-this.x),Math.min(24,6+Math.hypot(c-this.x,h-this.z)*1.4),3.2),this.t>(this.state==="enter"?2.4:2.2)&&(this.n++,this.kind=this.n%3===0?"gust":"dive",this.go("aim"),e.sound.screech())}else if(this.state==="aim"){let c=1.35*s,h=Xn(this.t/c,0,1);if(this.bank*=.9,this.kind==="dive"){this.t<c*.62&&(this.ax=n.x,this.az=n.z),this.circle.show(this.ax,this.az,5,0,0,h);let f=Jl(Math.atan2(this.az-this.z,this.ax-this.x)-this.h);this.h+=f*Math.min(1,t*5),o=12}else this.t<c*.5&&(this.dir=this.h=this.h+Jl(r-this.h)*Math.min(1,t*6)),this.strip.show(this.x,this.z,30,9,this.dir,h),o=5;this.t>c&&(this.go("strike"),this.done=!1,this.sx=this.x,this.sz=this.z,this.sy=this.y,e.sound.whoosh(),this.kind==="gust"&&e.sound.gust())}else if(this.state==="strike")if(this.kind==="dive"){let c=Xn(this.t/.42,0,1);this.x=this.sx+(this.ax-this.sx)*c,this.z=this.sz+(this.az-this.sz)*c,this.y=this.sy+(1.5-this.sy)*c*c,o=this.y,c>=1&&(this.inRound(n,this.ax,this.az,5)&&e.hurt(),e.shake(.7),e.sound.thud(),e.burst(this.x,.5,this.z,14207136,20,7),this.circle.hide(),this.go("tired"))}else{for(let c=0;c<2;c++){let h=Math.random()*30,f=(Math.random()-.5)*9;e.burst(this.x+Math.cos(this.dir)*h-Math.sin(this.dir)*f,.8,this.z+Math.sin(this.dir)*h+Math.cos(this.dir)*f,15398624,1,5)}!this.done&&this.t>.15&&this.inStrip(n,this.x,this.z,this.dir,30,9)&&(this.done=e.hurt()),o=5,this.t>.8&&(this.strip.hide(),this.go("tired"))}else this.state==="tired"&&(o=1.5,this.bank*=.9,this.t>3.6*s&&this.go("move"));this.y+=(o-this.y)*Math.min(1,t*(this.state==="tired"?6:2.5))}touches(t,e,n){return this.y<4&&Math.hypot(this.x-t,this.z-e)<4.2+n}pose(t,e){let n=this.b.g;if(n.position.set(this.x,this.y,this.z),n.rotation.order="YXZ",n.rotation.y=-this.h,n.rotation.x=Xn(this.bank,-.7,.7),n.rotation.z=this.state==="strike"&&this.kind==="dive"?-.9:0,this.tired)this.b.flap(-.12+.05*Math.sin(e.time*5),-.2);else if(this.state==="strike"&&this.kind==="dive")this.b.flap(.5,-1.1);else{let r=e.time*(this.kind==="gust"&&(this.state==="aim"||this.state==="strike")?14:5);this.b.flap(Math.sin(r)*.5,Math.sin(r-.9)*.45)}this.b.head.rotation.z=this.tired?-.3+.1*Math.sin(e.time*4):0,this.shadow.position.set(this.x,.1,this.z);let s=3+(14-Math.min(14,this.y))*.12;this.shadow.scale.set(s,1,s),this.shadow.material.opacity=.18+.2*(1-Math.min(1,this.y/14)),this.tint([this.b.mat,this.b.bodyMat,this.b.white])}die(t){this.y+=t*14*this.t,this.x+=t*10,this.b.g.position.set(this.x,this.y,this.z),this.b.flap(Math.sin(this.t*22)*.7,Math.sin(this.t*22-.9)*.6),this.shadow.material.opacity=Math.max(0,.3-this.t*.2),this.b.g.visible=this.t<2.4}dispose(){super.dispose(),this.b.tex.dispose()}};function Vf(i,t,e){let n=Ra.find(s=>s.id===t);return new{croc:Kl,king:Kl,scorpion:Wh,eagle:Xh}[t](i,n,e)}var Wf="coil-kingdom-save",Xf=["\u{1F98A}","\u{1F43C}","\u{1F981}","\u{1F438}","\u{1F984}","\u{1F419}","\u{1F42F}","\u{1F428}","\u{1F996}","\u{1F427}","\u{1F436}","\u{1F431}"],Ca=()=>({day:1,coins:0,best:1,wins:0,diff:"medium",pattern:"natural",owned:["natural"],up:{start:0,power:0,sprint:0},stars:[],tries:[]}),Ht={v:1,cur:-1,players:[],q:"auto",step:"full",far:2,mute:!1,gentle:!1};try{let i=JSON.parse(localStorage.getItem(Wf)||"null");i&&i.v===1&&(Object.assign(Ht,i),Ht.players=(i.players||[]).map(t=>({...Ca(),...t,up:{...Ca().up,...t.up||{}}})))}catch{}Ht.players[Ht.cur]||(Ht.cur=Ht.players.length?0:-1);var dn=()=>{try{localStorage.setItem(Wf,JSON.stringify(Ht))}catch{}};function Ql(i){Ht.players.push({pic:i,...Ca()}),Ht.cur=Ht.players.length-1,dn()}function qf(i){Ht.players[i]={pic:Ht.players[i].pic,...Ca()},dn()}function Yf(i){Ht.players.splice(i,1),Ht.cur=Math.min(Ht.cur,Ht.players.length-1),Ht.cur<0&&Ht.players.length&&(Ht.cur=0),dn()}var fv=Ca(),de=()=>Ht.players[Ht.cur]||fv,Yh={easy:{off:[-2,-1,-1,0,0,1,-2,2],speed:.78,hunt:0,lose:1,grow:.25,hearts:5,slow:1.5,boss:.7,coin:1},medium:{off:[-1,0,-2,1,2,1,4,6],speed:1,hunt:1,lose:2,grow:.4,hearts:3,slow:1,boss:1,coin:1.25},hard:{off:[0,1,-1,2,3,5,7,9],speed:1.15,hunt:2,lose:3,grow:.7,hearts:3,slow:.78,boss:1.35,coin:1.6}},Zf=[{kind:"coral",name:"Noodle"},{kind:"emerald",name:"Zigzag"},{kind:"grass",name:"Wiggles"},{kind:"python",name:"Pickle"},{kind:"golden",name:"Custard"},{kind:"viper",name:"Biscuit"},{kind:"night",name:"Pepper"},{kind:"cobra",name:"Waffles"}],Zh=[[1,"grass"],[5,"viper"],[10,"cobra"],[16,"python"],[23,"anaconda"]],Ii={magnet:{name:"Magnet",icon:"\u{1F9F2}",color:16734794,time:10},speed:{name:"Speed",icon:"\u26A1",color:16765998,time:7},shield:{name:"Shield",icon:"\u{1F6E1}\uFE0F",color:5944575,time:12},giant:{name:"Giant",icon:"\u{1F344}",color:16747066,time:9},freeze:{name:"Freeze",icon:"\u2744\uFE0F",color:10152191,time:5},ghost:{name:"Ghost",icon:"\u{1F47B}",color:14734591,time:9},double:{name:"Double food",icon:"\u{1F347}",color:11557631,time:12},hawk:{name:"Hawk friend",icon:"\u{1F985}",color:13146714,time:14}},Jh={start:{name:"Bigger start",icon:"\u{1F40D}",text:"Begin each round a level higher",cost:[30,70,130,220,350]},power:{name:"Longer power-ups",icon:"\u2B50",text:"Power-ups last longer",cost:[25,60,120,200,320]},sprint:{name:"More sprint",icon:"\u{1F4A8}",text:"Sprint for longer",cost:[20,50,100,170,280]}},gr=[{i:"\u{1F353}",name:"Berry snack",goal:"berry",n:10,t:45,lv:1,r:0},{i:"\u{1F95A}",name:"Egg hunt",goal:"egg",n:6,t:50,lv:1,r:2},{i:"\u2B06\uFE0F",name:"Grow to level 4",goal:"level",n:4,t:60,lv:1,r:3},{i:"\u{1FA99}",name:"Coin collector",goal:"coin",n:6,t:60,lv:2,r:3},{i:"\u{1F40A}",name:"Beat Old Snapjaw",goal:"croc",n:1,t:120,lv:6,r:0},{i:"\u{1F40D}",name:"Eat 2 snakes",goal:"snake",n:2,t:60,lv:4,r:5,off:-2},{i:"\u{1F438}",name:"Frog catcher",goal:"frog",n:5,t:60,lv:2,r:4},{i:"\u23F1\uFE0F",name:"Stay safe",goal:"safe",n:35,t:35,lv:2,r:5,off:3,hunt:1},{i:"\u2B50",name:"Power up",goal:"power",n:3,t:60,lv:3,r:4},{i:"\u{1F982}",name:"Beat Queen Sting",goal:"scorpion",n:1,t:120,lv:8,r:0},{i:"\u{1F353}",name:"Berry feast",goal:"berry",n:20,t:65,lv:3,r:5},{i:"\u{1F3CA}",name:"Swim and eat",goal:"swim",n:5,t:70,lv:4,r:4},{i:"\u{1F40D}",name:"Eat 4 snakes",goal:"snake",n:4,t:75,lv:6,r:6,off:-2},{i:"\u2B06\uFE0F",name:"Become a cobra",goal:"level",n:10,t:90,lv:4,r:6},{i:"\u{1F985}",name:"Beat Stormwing",goal:"eagle",n:1,t:120,lv:10,r:0},{i:"\u23F1\uFE0F",name:"Stay safe again",goal:"safe",n:45,t:45,lv:4,r:7,off:4,hunt:2},{i:"\u{1FA99}",name:"Treasure rush",goal:"coin",n:12,t:65,lv:4,r:6},{i:"\u{1F95A}",name:"Big egg hunt",goal:"egg",n:14,t:65,lv:4,r:6},{i:"\u{1F40D}",name:"Eat 6 snakes",goal:"snake",n:6,t:80,lv:9,r:8,off:-2},{i:"\u{1F451}",name:"Beat King Coil",goal:"king",n:1,t:130,lv:13,r:0},{i:"\u{1F438}",name:"Frog feast",goal:"frog",n:10,t:75,lv:6,r:7},{i:"\u2B06\uFE0F",name:"Become a python",goal:"level",n:16,t:100,lv:9,r:8},{i:"\u{1F3CA}",name:"River dinner",goal:"swim",n:10,t:75,lv:8,r:7},{i:"\u23F1\uFE0F",name:"Everyone is hungry",goal:"safe",n:60,t:60,lv:6,r:8,off:5,hunt:2},{i:"\u{1F40A}",name:"Snapjaw is back",goal:"croc",n:1,t:130,lv:12,r:0,boss:1.6},{i:"\u2B50",name:"Power party",goal:"power",n:6,t:85,lv:8,r:7},{i:"\u{1F40D}",name:"Eat 9 snakes",goal:"snake",n:8,t:100,lv:14,r:8,off:-2},{i:"\u{1F982}",name:"Queen Sting is back",goal:"scorpion",n:1,t:130,lv:15,r:0,boss:1.8},{i:"\u2B06\uFE0F",name:"Become an anaconda",goal:"level",n:23,t:120,lv:16,r:8},{i:"\u{1F451}",name:"The last King Coil",goal:"king",n:1,t:150,lv:20,r:0,boss:2.2}];async function pv(){let i=new URLSearchParams(location.search),t=i.has("test"),e=i.has("auto"),n=_=>document.getElementById(_),s=(_,R)=>document.querySelectorAll(_).forEach(R);if(window.Trouble&&Trouble.crashes>0&&Ht.q==="auto"&&(Ht.step="light"),i.get("q"))Ht.q=i.get("q"),Ht.step=Ht.q;else if(Ht.q==="auto"&&/Mac|iP(hone|ad|od)/.test(navigator.userAgent)){let _=/Version\/(\d+)/.exec(navigator.userAgent);_&&+_[1]<17&&(Ht.step="light")}let r=n("view"),a;try{a=new Wl({canvas:r,antialias:!0,powerPreference:"high-performance"})}catch(_){throw n("cover").innerHTML="<h1>Sorry</h1><p>This device is too old to draw the 3D jungle.</p>",_}a.toneMapping=oa,a.shadowMap.enabled=!0;let o=new ns,l=new an(40,1,1,400),c=await Hf(o,a),h=new Zl;h.setMute(Ht.mute),zh(Ht.gentle);let f=Rn(Date.now()&65535),p=(_,R,U)=>Math.max(R,Math.min(U,_)),u={on:!1,paused:!1,phase:"round",ch:null,chI:0,t:0,total:120,count:0,caught:0,lost:0,coins:0,hearts:3,boss:null,bossWait:0,endWait:0,day:1,off:null,hunt:0,rivals:0},m=()=>Yh[de().diff]||Yh.medium,v=_=>u.off!==null?u.off+_.idx%3:m().off[_.idx],g=_=>{let R="grass";for(let[U,X]of Zh)_>=U&&(R=X);return R},x=_=>Zh.find(R=>R[0]>_),y=_=>Math.min(1.55,.42+.032*_),A=_=>Math.min(38,5+1.05*_),M=_=>2.6+_*.95,T=_=>_.level+(_===d&&J.giant>0?6:0);function w(_,R){_.level=R,_.tR=y(R),_.tL=A(R)*(_.kind==="viper"||_.kind==="night"?.85:1)}try{let _=await(await fetch("skins/skins.json")).json();await Promise.all(Object.entries(_).map(([R,U])=>new Promise(X=>{let ht=new Image;ht.onload=()=>{Df(R,ht,U.tile),X()},ht.onerror=X,ht.src=U.file})))}catch{}Bh(Ht.q==="auto"?Ht.step:Ht.q);let d=new Ss(o,{kind:"grass",x:0,z:6,heading:-Math.PI/2,isPlayer:!0,R:y(1),L:A(1),pattern:de().pattern});d.xp=0,w(d,1),d.base=7.6;let b=Zf.map((_,R)=>{let U=new Ss(o,{kind:_.kind,x:60,z:60,R:.5,L:6,name:_.name});return U.def=_,U.idx=R,U.xp=0,w(U,1),U.base=5.3+R%4*.3,U.think=0,U.respawn=1e9,U.alive=!1,U}),P=[d,...b],I=Gf(),N=new Ce({vertexColors:!0,roughness:.4,shadowSide:We});N.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * 0.3;`)};{let _=new An(.42,.42,.11,22).rotateX(Math.PI/2).translate(0,.45,0),R=_.attributes.position.count,U=new Float32Array(R*3);for(let X=0;X<R;X++){let ht=Math.hypot(_.attributes.position.getX(X),_.attributes.position.getY(X)-.45)<.1?1:.8;U[X*3]=ht,U[X*3+1]=.5*ht,U[X*3+2]=.03}_.setAttribute("color",new Re(U,3)),I.coin=_}let k={berry:1.9,egg:1.7,frog:1.8,gold:1.9,coin:1.7},F=1,z=0,Z={berry:{n:84,xp:1},egg:{n:30,xp:3},frog:{n:13,xp:5},gold:{n:2,xp:12},coin:{n:14,xp:0}},et=[],W=new De;function ct(_=1.5,R=Ye-4){let U,X,ht=0;do{let Et=f()*7,$t=Math.sqrt(f())*R;U=Math.cos(Et)*$t,X=Math.sin(Et)*$t}while(ht++<40&&Cn.some(Et=>Math.hypot(Et.x-U,Et.z-X)<Et.r+_));return[U,X]}let it=0;for(let _ in Z)it+=Z[_].n;let ot=new yn(new ln(1,1).rotateX(-Math.PI/2),new Ve({map:gs("rgba(255,246,200,1)","rgba(255,246,200,0)"),transparent:!0,opacity:.42,depthWrite:!1,blending:ri}),it);ot.frustumCulled=!1,ot.renderOrder=2,o.add(ot);let Nt=0;for(let _ in Z){let R=Z[_];R.mesh=new yn(I[_],N,R.n),R.mesh.castShadow=!0,R.mesh.receiveShadow=!0,R.mesh.frustumCulled=!1,o.add(R.mesh);for(let U=0;U<R.n;U++){let X={type:_,i:U,n:Nt++,x:0,z:0,y:0,rot:f()*7,hop:f()*3,s:1,held:!1};Ut(X),et.push(X)}}function Ut(_){let R=_.type==="berry"&&_.i%5===0,U,X,ht=0,Et;do[U,X]=ct(1),Et=Wn(U,X);while(ht++<60&&(R?Et<1:Et>-.5));_.x=U,_.z=X,_.y=0,_.s=.01,_.held=!1,ce(_)}function ce(_){let R=_.s*k[_.type]*F,U=_.type==="frog"?0:.1+.08*Math.sin(z*2.2+_.n);W.position.set(_.x,_.y+U*R,_.z),W.rotation.set(0,_.rot+(_.type==="frog"?0:z*(_.type==="coin"?2.4:.6)),0),W.scale.setScalar(R),W.updateMatrix(),Z[_.type].mesh.setMatrixAt(_.i,W.matrix);let X=R*(_.type==="gold"?3.4:2.2)*(1+.1*Math.sin(z*3+_.n));W.position.set(_.x,.05,_.z),W.rotation.set(0,0,0),W.scale.set(X,1,X),W.updateMatrix(),ot.setMatrixAt(_.n,W.matrix)}let J={};for(let _ in Ii)J[_]=0,Ii[_].tex=Tf(_);let yt=Array.from({length:6},()=>{let _=new Le,R=new ee(new Je(.95,20,14),new mn({transparent:!0,opacity:.4,roughness:.05,emissiveIntensity:.5,depthWrite:!1})),U=new ni(new Bn({map:Ii.magnet.tex,transparent:!0}));U.scale.set(1.7,1.7,1),U.renderOrder=7;let X=new ni(new Bn({map:gs(),transparent:!0,opacity:.5,blending:ri,depthWrite:!1}));return X.scale.set(5,5,1),_.add(X,R,U),o.add(_),_.visible=!1,{type:"magnet",g:_,orb:R,icon:U,glow:X,wait:0}});function zt(_){let R,U,X=0;do[R,U]=ct(2.5,Ye-10);while(X++<30&&(Math.hypot(R-d.x,U-d.z)<12||yt.some($t=>$t!==_&&$t.g.visible&&Math.hypot($t.x-R,$t.z-U)<18)));let ht=Object.keys(Ii).filter($t=>!yt.some(V=>V!==_&&V.g.visible&&V.type===$t));_.type=ht[f()*ht.length|0];let Et=Ii[_.type];_.icon.material.map=Et.tex,_.orb.material.color.set(Et.color),_.orb.material.emissive.set(Et.color),_.glow.material.color.set(Et.color),_.x=R,_.z=U,_.g.position.set(R,1.5,U),_.g.visible=!0,_.wait=0}let Gt=new ee(new Je(1,24,16),new mn({color:5944575,transparent:!0,opacity:.2,roughness:.02,emissive:2779852,emissiveIntensity:.35,depthWrite:!1}));Gt.visible=!1,o.add(Gt);let $=new Aa(o,.72,!0);$.g.visible=!1,Object.assign($,{x:0,y:6,z:0,h:0,food:null,wait:0});function ne(_){let R=Ii[_];if(J[_]=Math.max(J[_],R.time*(1+.15*de().up.power)),h.power(),nt(R.icon+" "+R.name+"!",1.3),Ft(d.x,1.5,d.z,R.color,26,6),u.ch&&u.ch.goal==="power"&&u.count++,_==="freeze"){h.freeze();for(let U of b)U.alive&&Ft(U.x,1,U.z,12579583,12,3);u.boss&&(u.boss.frozen=3)}_==="hawk"&&($.x=d.x+20,$.z=d.z-16,$.y=12,$.food=null)}function Ee(_){let R=J.hawk>0;if($.g.visible=R||$.y<20&&$.g.visible,!$.g.visible)return;let U,X,ht=5;if(R)if(u.boss&&!u.boss.dead)$.wait-=_,U=u.boss.x+($.wait<.5?0:Math.cos(z*1.6)*8),X=u.boss.z+($.wait<.5?0:Math.sin(z*1.6)*8),ht=$.wait<.5?3:7,$.wait<=0&&Math.hypot(U-$.x,X-$.z)<3&&($.wait=2.4,u.boss.damage(bs()*.6,Es),Ft(u.boss.x,2,u.boss.z,16765040,8,4),h.bite());else if($.food&&$.food.held)U=d.x,X=d.z,ht=2.5,Math.hypot(U-$.x,X-$.z)<2.2&&(Mt(d,$.food),$.food=null);else{if(!$.food||$.food.s<.5){let V=34;$.food=null;for(let Qt of et)if(Qt.s>=1&&!Qt.held){let _t=Math.hypot(Qt.x-d.x,Qt.z-d.z)-(Qt.type==="berry"?0:9);_t<V&&(V=_t,$.food=Qt)}}$.food?(U=$.food.x,X=$.food.z,ht=1.4,Math.hypot(U-$.x,X-$.z)<1.3&&($.food.held=!0)):(U=d.x,X=d.z)}else if($.food&&($.food.held=!1,$.food.y=0,$.food=null),U=$.x+Math.cos($.h)*20,X=$.z+Math.sin($.h)*20,ht=30,$.y>19){$.g.visible=!1;return}let Et=Math.hypot(U-$.x,X-$.z)||1,$t=Math.min(24,6+Et*3);if($.x+=(U-$.x)/Et*Math.min(Et,$t*_),$.z+=(X-$.z)/Et*Math.min(Et,$t*_),$.y+=(ht-$.y)*Math.min(1,_*4),Et>.5){let V=Math.atan2(X-$.z,U-$.x);$.h+=Math.atan2(Math.sin(V-$.h),Math.cos(V-$.h))*Math.min(1,_*7)}$.food&&$.food.held&&($.food.x=$.x,$.food.z=$.z,$.food.y=$.y-1.2),$.g.position.set($.x,$.y,$.z),$.g.rotation.y=-$.h,$.flap(Math.sin(z*9)*.55,Math.sin(z*9-.9)*.5)}let H=260,G=new Float32Array(H*3),tt=new Float32Array(H*3),j=new Float32Array(H*3),ut=new Float32Array(H),st=0,Tt=new Se;Tt.setAttribute("position",new Re(G,3)),Tt.setAttribute("color",new Re(tt,3));let vt=new rs(Tt,new Oi({map:gs(),size:.7,vertexColors:!0,transparent:!0,depthWrite:!1,blending:ri}));vt.frustumCulled=!1,o.add(vt);for(let _=0;_<H;_++)G[_*3+1]=-50;let Vt=new jt;function Ft(_,R,U,X,ht=10,Et=4){Vt.set(X);for(let $t=0;$t<ht;$t++){let V=st=(st+1)%H,Qt=f()*7,_t=f()*1.2;G[V*3]=_,G[V*3+1]=R,G[V*3+2]=U,j[V*3]=Math.cos(Qt)*Math.cos(_t)*Et*(.4+f()),j[V*3+1]=Math.sin(_t)*Et+1,j[V*3+2]=Math.sin(Qt)*Math.cos(_t)*Et*(.4+f()),ut[V]=.5+f()*.5,tt[V*3]=Vt.r,tt[V*3+1]=Vt.g,tt[V*3+2]=Vt.b}}let fe=[],te=new ls(.82,1,40).rotateX(-Math.PI/2),re=0;for(let _=0;_<28;_++){let R=new ee(te,new Ve({color:15138804,transparent:!0,opacity:0,depthWrite:!1}));R.visible=!1,R.position.y=.09,R.renderOrder=3,o.add(R),fe.push({m:R,t:0,s:1})}function L(_,R,U){let X=fe[re=(re+1)%fe.length];X.m.position.x=_,X.m.position.z=R,X.t=1.3,X.s=U}let xt={dir:null,sprint:!1,keys:{},id:null,ox:0,oy:0},Zt=n("stick"),Yt=n("knob");r.addEventListener("pointerdown",_=>{h.wake(),u.on&&(xt.id===null?(xt.id=_.pointerId,xt.ox=_.clientX,xt.oy=_.clientY,Zt.style.display="block",Zt.style.left=_.clientX+"px",Zt.style.top=_.clientY+"px",Yt.style.transform=""):xt.sprint=!0,r.setPointerCapture(_.pointerId))}),r.addEventListener("pointermove",_=>{if(_.pointerId!==xt.id)return;let R=_.clientX-xt.ox,U=_.clientY-xt.oy,X=Math.hypot(R,U);if(X>8){xt.dir=Math.atan2(U,R);let ht=Math.min(X,46);Yt.style.transform=`translate(${R/X*ht}px,${U/X*ht}px)`}});let mt=_=>{_.pointerId===xt.id&&(xt.id=null,Zt.style.display="none"),xt.sprint=!1};r.addEventListener("pointerup",mt),r.addEventListener("pointercancel",mt),addEventListener("keydown",_=>{xt.keys[_.code]=!0,_.code==="Space"&&u.on&&_.preventDefault(),_.code==="Escape"&&u.on&&$i(!0),h.wake()}),addEventListener("keyup",_=>{xt.keys[_.code]=!1});function Me(){let _=xt.keys,R=(_.ArrowRight||_.KeyD?1:0)-(_.ArrowLeft||_.KeyA?1:0),U=(_.ArrowDown||_.KeyS?1:0)-(_.ArrowUp||_.KeyW?1:0);return R||U?Math.atan2(U,R):null}n("sprint").addEventListener("pointerdown",_=>{xt.sprint=!0,_.preventDefault()}),n("sprint").addEventListener("pointerup",()=>{xt.sprint=!1}),n("sprint").addEventListener("pointerleave",()=>{xt.sprint=!1});let kt=["full","medium","light"];function Kt(_){Ht.step=_,Bh(_),c.setQuality(_),a.shadowMap.type=hs,a.shadowMap.needsUpdate=!0,a.setPixelRatio(Math.min(devicePixelRatio||1,_==="full"?2:_==="medium"?1.5:1)),ot.material.opacity=_==="light"?.24:.42;for(let R of P)R.applyQuality();u.boss&&u.boss.s&&u.boss.s.applyQuality(),o.traverse(R=>{if(R.material)for(let U of[].concat(R.material))U.needsUpdate=!0}),lt(),s("#quality button",R=>R.classList.toggle("on",R.dataset.q===Ht.q)),n("qnow").textContent=Ht.q==="auto"?"Now using: "+_:""}let C=0,S=0,Y=1.5;function dt(_){if(Ht.q!=="auto"||t)return;if(Y>0){Y-=_;return}if(C+=_,S++,C<3)return;let R=S/C;C=S=0;let U=kt.indexOf(Ht.step);R<38&&U<2&&(Kt(kt[U+1]),dn(),Y=2)}function lt(){a.setSize(innerWidth,innerHeight,!1),l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix()}addEventListener("resize",lt);let gt={lv:n("lv"),kind:n("kind"),bar:n("xpbar"),next:n("next"),banner:n("banner"),chips:n("chips"),energy:n("energy")},wt=0;function nt(_,R=2.4){gt.banner.textContent=_,gt.banner.classList.add("show"),wt=R}function rt(_){let R=n(_);R.classList.remove("go"),R.offsetWidth,R.classList.add("go")}let St=(_,R)=>{_._t!==R&&(_._t=R,_.textContent=R)};function It(){gt.lv.textContent=d.level,gt.kind.textContent=Ms[d.kind].name,gt.bar.style.width=Math.min(100,d.xp/M(d.level)*100)+"%";let _=x(d.level);gt.next.textContent=_?`${Ms[_[1]].name} at level ${_[0]}`:"King of the jungle!"}function D(_,R){if(_===d&&J.double>0&&(R*=2),_!==d&&(R*=m().grow,_.level>=Math.max(1,d.level+v(_))+2)){_.xp=0;return}_.xp+=R;let U=!1;for(;_.xp>=M(_.level);)_.xp-=M(_.level),w(_,_.level+1),U=!0;if(_===d){if(U){de().best=Math.max(de().best,d.level);let X=g(d.level);X!==d.kind?(d.setKind(X),w(d,d.level),at(X)):(h.level(),Ft(d.x,1,d.z,16773792,14,5)),u.ch&&u.ch.goal==="level"&&(u.count=Math.max(u.count,d.level))}It()}}function at(_){nt("You evolved into "+(_==="anaconda"?"an ":"a ")+Ms[_].name+"!",3),rt("flash"),h.evolve(),je=Math.max(je,.5);for(let R=0;R<=hi;R+=4)Ft(d.cx[R],1,d.cz[R],R%8?16773792:10289034,5,5)}let pt={berry:16734826,egg:16774864,frog:16760906,gold:16765514,coin:16765514};function Mt(_,R){if(R.type==="coin"){u.coins++,h.coin(),Ft(R.x,.8,R.z,16765514,9,4),u.ch&&u.ch.goal==="coin"&&u.count++,Ut(R);return}D(_,Z[R.type].xp),_.swallow(R.type==="berry"?.22:R.type==="egg"?.4:.55),_===d&&(h.eat(R.type==="gold"?"egg":R.type),R.type==="gold"&&(h.level(),nt("Golden egg!",1.2)),Ft(R.x,.5,R.z,pt[R.type],7,3),u.ch&&(u.ch.goal===R.type||u.ch.goal==="swim"&&d.sink>.4)&&u.count++),Ut(R)}function Pt(_,R){if(R===d&&J.shield>0){J.shield=0,d.ghost=1.5,h.block(),Ft(d.x,1.5,d.z,5944575,30,7),nt("Your shield saved you!",1.3),_.want=_.heading+Math.PI,_.think=1.2;return}R.alive=!1,R.respawn=R===d?1.4:4,_.swallow(.85),_===d?h.gulp():R===d&&h.caught();for(let U=0;U<=hi;U+=3)Ft(R.cx[U],.6,R.cz[U],16777215,3,3);D(_,2+R.level*1.3),R===d?(u.caught++,rt("ouch"),$.food&&($.food.held=!1,$.food=null),nt(_.name+" got you! Back in a moment\u2026",1.6)):_===d&&(u.coins+=2,u.ch&&u.ch.goal==="snake"&&u.count++,nt("Gulp! You ate "+R.name,1.4))}function Dt(_){let R,U,X=0;do[R,U]=ct(3,Ye-8);while(X++<30&&P.some(ht=>ht!==_&&ht.alive&&Math.hypot(ht.x-R,ht.z-U)<22));if(_.teleport(R,U,Math.atan2(-U,-R)),_.alive=!0,_.ghost=3,_.xp=0,_===d){w(_,Math.max(1,_.level-m().lose));let ht=g(_.level);ht!==_.kind&&_.setKind(ht),w(_,_.level),It(),xt.dir=null}else w(_,Math.max(1,d.level+v(_)+(f()*3|0)-1));_.R=_.tR,_.L=_.tL}let Xt=[0,0];function ft(_,R){if(_.think-=R,_.think>0)return;_.think=.25+f()*.2;let U=null,X=1e9,ht=u.hunt,Et=T(_),$t=J.ghost>0;for(let _t of P)if(_t!==_&&_t.alive&&T(_t)>Et){let he=Math.hypot(_t.x-_.x,_t.z-_.z);he<13&&he<X&&(X=he,U=Math.atan2(_.z-_t.z,_.x-_t.x))}if(U===null){X=17;for(let _t of P)if(_t!==_&&_t.alive&&T(_t)<Et&&_t.ghost<=0&&!(_t===d&&(ht===0||$t))){let he=Math.min(hi,12),ge=Math.hypot(_t.cx[he]-_.x,_t.cz[he]-_.z)+(_t===d?[0,6,-7][ht]:0);ge<X&&(X=ge,U=Math.atan2(_t.cz[he]-_.z,_t.cx[he]-_.x))}}if(U===null){X=1e9;for(let _t=0;_t<16;_t++){let he=et[f()*et.length|0];if(he.type==="coin"&&_!==d||he.held)continue;let ge=Math.hypot(he.x-_.x,he.z-_.z);ge<X&&(X=ge,U=Math.atan2(he.z-_.z,he.x-_.x))}U===null&&(U=_.heading)}let V=_.x+Math.cos(U)*5,Qt=_.z+Math.sin(U)*5;Math.hypot(V,Qt)>Ye-3&&(U=Math.atan2(-_.z,-_.x)+.6);for(let _t of Cn)Math.hypot(_t.x-V,_t.z-Qt)<_t.r+1.5&&(U+=.9);_.want=U}function pe(_){let R=Math.hypot(_.x,_.z);if(R>Ye){_.x*=Ye/R,_.z*=Ye/R;let X=Math.atan2(_.z,_.x)+Math.PI/2,ht=Math.cos(_.heading-X);_.heading=ht>=0?X:X+Math.PI,_!==d&&(_.want=Math.atan2(-_.z,-_.x))}let U=_.R*1.35;for(let X of Cn){let ht=_.x-X.x,Et=_.z-X.z,$t=Math.hypot(ht,Et),V=X.r+U;if($t<V&&$t>1e-4){_.x=X.x+ht/$t*V,_.z=X.z+Et/$t*V,_===d&&u.on&&h.bump();let Qt=Math.atan2(Et,ht)+Math.PI/2,ge=(Math.cos(_.heading-Qt)>=0?Qt:Qt+Math.PI)-_.heading;ge=Math.atan2(Math.sin(ge),Math.cos(ge)),_.heading+=ge*.5}}}function qt(){for(let _ in J)J[_]=0;for(let _ of b)_.alive=!1,_.respawn=1e9,_.skip=!1,_.update(0,z);u.boss&&(u.boss.dispose(),u.boss=null);for(let _ of yt)_.g.visible=!1;$.g.visible=!1,$.food&&($.food.held=!1),$.food=null,Gt.visible=!1}function Lt(_,R,U){qt(),d.alive=!0,d.ghost=2,d.xp=0;let X=g(_);d.base=7.6,X!==d.kind&&d.setKind(X),w(d,_),d.R=d.tR,d.L=d.tL,d.teleport(R,U,-Math.PI/2),q.set(R,0,U),O=1,xt.dir=null,xt.sprint=!1,u.coins=u.count=u.caught=u.lost=0,u.endWait=0,u.on=!0,u.paused=!1,Y=1.5,C=S=0,s(".panel",ht=>ht.classList.remove("show")),n("home").classList.remove("show"),n("hud").classList.remove("off"),n("bossbar").classList.add("off"),It();for(let ht of yt)zt(ht);gt.banner.classList.remove("show")}function me(_){u.rivals=Math.min(_,Ht.step==="light"?5:8),b.slice(0,u.rivals).forEach(R=>{R.respawn=0})}function Ae(){u.ch=null,u.off=null,u.hunt=m().hunt,u.day=de().day,u.phase="round",u.t=u.total=120,c.setTime((u.day-1)%4),Lt(1+de().up.start,0,6),me(8),nt("Day "+u.day,1.8)}function Qe(_){let R=gr[_];de().diff==="easy"&&!ui(R.goal)&&(R={...R,t:R.goal==="safe"?R.t:Math.round(R.t*1.25),n:R.goal==="level"||R.goal==="safe"?R.n:Math.max(1,Math.round(R.n*.7))}),u.ch=R,u.chI=_,u.off=R.off===void 0?null:R.off,u.hunt=R.hunt!==void 0&&de().diff!=="easy"?R.hunt:R.hunt?1:m().hunt,u.t=u.total=R.t,c.setTime(Math.floor(_/5)%4),Lt(R.lv,0,6),ui(R.goal)?ws(R.goal,(5+R.lv*1.1)*11*(R.boss||1)):(u.phase="round",me(R.r)),R.goal==="level"&&(u.count=d.level),nt(R.i+" "+R.name,2.2)}let ui=_=>Ra.some(R=>R.id===_),bs=()=>(5+d.level*1.1)*(J.giant>0?1.7:1);function ws(_,R){u.phase="boss";for(let U of b)U.alive&&(Ft(U.x,1,U.z,16777215,16,4),U.alive=!1);for(let U of b)U.respawn=1e9;u.hearts=u.maxHearts=m().hearts,d.alive||Dt(d),d.ghost=2.5,u.boss=Vf(o,_,{px:d.x,pz:d.z,hp:R*m().boss,slow:m().slow}),u.boss.s&&u.boss.s.applyQuality(),u.bossLv=d.level,u.bossId=_,u.bossHp=R,n("bossname").textContent=u.boss.def.name,n("bossbar").classList.remove("off"),nt(u.boss.def.name+"! "+u.boss.def.hint,3.2),h.bossIn(),je=.6}let je=0,Es={player:d,sound:h,burst:Ft,get time(){return z},shake:_=>{je=Math.max(je,_)},hurt(){if(d.ghost>0||!d.alive||u.endWait>0||J.ghost>0)return!0;if(J.shield>0)return J.shield=0,d.ghost=1.5,h.block(),Ft(d.x,1.5,d.z,5944575,30,7),nt("Your shield saved you!",1.3),!0;u.hearts--,u.lost++,d.ghost=2,rt("ouch"),h.hurt(),je=.8;for(let _=0;_<=hi;_+=8)Ft(d.cx[_],.8,d.cz[_],16747114,3,4);return u.hearts<=0&&di(!1),!0}},In=!1;function di(_){u.endWait>0||(In=_,u.endWait=_?2.2:1.4,_?(nt(u.ch?"You did it!":"You beat "+u.boss.def.name+"!",2.2),u.boss||h.win()):(h.lose(),nt(u.ch&&!u.boss?"Time is up!":"Ouch!",1.4)))}function Ia(){u.on=!1,n("hud").classList.add("off"),Zt.style.display="none",xt.id=null,h.setSlide(0,!1);let _=de(),R=m().coin,U=0;if(n("rstars").textContent="",u.ch)if(In){let ht=u.ch.goal,Et=ui(ht)?3-Math.min(2,u.lost):ht==="safe"?3-Math.min(2,u.caught):u.t/u.total>.4?3:u.t/u.total>.15?2:1,$t=_.stars[u.chI]||0;U=Math.max(0,Et-$t)*10+5,_.stars[u.chI]=Math.max($t,Et),n("rstars").textContent="\u2B50".repeat(Et)+"\u2606".repeat(3-Et),n("rtitle").textContent="Challenge done!",n("rtext").textContent=Et<3?"Try again for more stars, or climb on.":"All three stars!",n("again").textContent=u.chI+1<gr.length?"\u25B6 Next":"\u25B6 Again",Pi=()=>Qe(Math.min(gr.length-1,u.chI+1))}else{_.tries[u.chI]=(_.tries[u.chI]||0)+1,n("rtitle").textContent="So close!",n("rtext").textContent=_.tries[u.chI]===3&&!_.stars[u.chI]?"The next challenge is open too, so you can come back to this one.":u.ch.i+" "+u.ch.name,n("again").textContent="\u21BB Try again";let ht=u.chI;Pi=()=>Qe(ht)}else if(In)U=Math.min(90,16+u.day*4),_.day=u.day+1,_.wins++,n("rtitle").textContent="Day "+u.day+" done!",n("rtext").textContent=`You beat ${Ra[(u.day-1)%4].name} as a level ${d.level} ${Ms[d.kind].name.toLowerCase()}.`,n("again").textContent="\u25B6 Day "+_.day,Pi=Ae;else{U=5,n("rtitle").textContent="Good try!",n("rtext").textContent="You keep your coins. Fight the boss again, just as big as before.",n("again").textContent="\u21BB Fight again";let ht=u.bossLv,Et=u.bossId,$t=u.bossHp;Pi=()=>{u.ch=null,Lt(ht,0,6),ws(Et,$t)}}let X=Math.round((u.coins+U)*R);_.coins+=X,n("rcoins").textContent="\u{1FA99} +"+X,dn(),u.coins=0,fn("result")}let Pi=Ae;function bn(){u.on=!1,u.paused=!1,qt(),u.ch=null,c.setTime((de().day-1)%4),n("hud").classList.add("off"),s(".panel",R=>R.classList.remove("show")),n("home").classList.add("show"),n("home").classList.remove("busy"),h.setSlide(0,!1);let _=g(Math.max(1,de().best));_!==d.kind&&d.setKind(_),d.pattern!==de().pattern&&d.setPattern(de().pattern),Oh(de().pattern),w(d,9),d.R=d.tR=.8,d.L=d.tL=15,d.alive=!0,d.ghost=0,d.sink=0,d.teleport(Ci(-58)+17,-54,2.6);for(let R=0;R<90;R++)xr(1/30);n("who").textContent=de().pic||"\u{1F642}",n("purse").lastElementChild.textContent=de().coins,n("play").lastElementChild.textContent="Day "+de().day,s(".diff button",R=>R.classList.toggle("on",R.dataset.d===de().diff))}function xr(_){let R=Ci(-58)+16,U=-56,X=Math.atan2(d.z-U,d.x-R);d.speed=2.6,d.turn=1.6,d.want=X+Math.PI/2+(Math.hypot(d.x-R,d.z-U)-5)*.25,d.openWant=0,d.hoodWant=.8,d.update(_,z),d.label.visible=!1}function $i(_){!u.on||u.endWait>0||(u.paused=_,n("paused").classList.toggle("show",_),_&&(Zt.style.display="none",xt.id=null,xt.sprint=!1,h.setSlide(0,!1)))}let Ts=null;function fn(_){s(".panel",R=>R.classList.remove("show")),n(_).classList.add("show"),n("home").classList.add("busy"),h.tap()}let Ze=(_,R)=>{n(_).onclick=()=>{h.wake(),h.tap(),R()}};s(".back",_=>{_.onclick=()=>{h.tap(),Ht.players.length&&(_.closest(".panel").classList.remove("show"),u.paused?n("paused").classList.add("show"):(_.closest(".panel").id==="look"&&d.pattern!==de().pattern&&d.setPattern(de().pattern),Pa()))}});function Pa(){n("who").textContent=de().pic||"\u{1F642}",n("purse").lastElementChild.textContent=de().coins,n("play").lastElementChild.textContent="Day "+de().day,n("home").classList.add("show"),n("home").classList.remove("busy")}Ze("play",Ae),Ze("again",()=>Pi()),Ze("rhome",bn),Ze("resume",()=>$i(!1)),Ze("quit",bn),Ze("pset",()=>fn("settings")),Ze("pause",()=>$i(!0)),Ze("gear",()=>fn("settings")),Ze("toHelp",()=>fn("help")),s(".diff button",_=>{_.onclick=()=>{h.wake(),h.tap(),de().diff=_.dataset.d,dn(),s(".diff button",R=>R.classList.toggle("on",R.dataset.d===de().diff))}}),n("zin").onclick=()=>{Ht.far=Math.max(0,Ht.far-1),dn()},n("zout").onclick=()=>{Ht.far=Math.min(6,Ht.far+1),dn()},s("#quality button",_=>{_.onclick=()=>{Ht.q=_.dataset.q,Kt(Ht.q==="auto"?"full":Ht.q),Y=1.5,C=S=0,dn()}});let _r=()=>{n("mute").textContent=Ht.mute?"\u{1F507} Sound: off":"\u{1F50A} Sound: on",n("gentle").textContent=Ht.gentle?"\u{1F60A} Gentle snakes: on":"\u{1F60A} Gentle snakes: off",n("gentle").classList.toggle("on",Ht.gentle)};Ze("mute",()=>{Ht.mute=!Ht.mute,h.setMute(Ht.mute),_r(),dn()}),Ze("gentle",()=>{Ht.gentle=!Ht.gentle,zh(Ht.gentle);for(let _ of P)_.buildHead(),_.applyQuality();_r(),dn()}),_r(),n("powlist").innerHTML=Object.values(Ii).map(_=>`<span>${_.icon} ${_.name}</span>`).join("");let pn=(_,R,U)=>{let X=document.createElement(_);return X.innerHTML=R,U&&(X.className=U),X};Ze("toLadder",()=>{let _=de().stars,R=n("rungs");R.innerHTML="",n("stars").textContent=`\u2B50 ${_.reduce((X,ht)=>X+(ht||0),0)} of ${gr.length*3}`;let U=null;gr.forEach((X,ht)=>{let Et=ht===0||_[ht]>0||_[ht-1]>0||de().tries[ht-1]>=3,$t=pn("button",`<b>${Et?X.i:"\u{1F512}"}</b>${ht+1}. ${X.name}<i>${Et?"\u2B50".repeat(_[ht]||0)+"\u2606".repeat(3-(_[ht]||0)):""}</i>`,(ui(X.goal)?"boss ":"")+(Et?"":"lock ")+(Et&&!_[ht]?"next":""));Et&&($t.onclick=()=>{h.tap(),Qe(ht)}),Et&&!_[ht]&&(U=$t),R.append($t)}),fn("ladder"),U&&U.scrollIntoView({block:"center"})});function La(){s(".purse2",R=>{R.textContent="\u{1FA99} "+de().coins});let _=n("pats");_.innerHTML="";for(let R in ba){let U=ba[R],X=de().owned.includes(R),ht=U.rainbow?"linear-gradient(90deg,#f55,#fb3,#5d5,#5bf,#c6f)":U.ramp?`linear-gradient(135deg,${U.ramp.join(",")})`:"linear-gradient(135deg,#4a5a2a,#a8a060,#6a4a2a)",Et=pn("button",`<i style="background:${ht}"></i>${U.name}<span>${X?de().pattern===R?"\u2713":"Use":"\u{1FA99} "+U.cost}</span>`,de().pattern===R?"on":"");Et.onclick=()=>{X?(de().pattern=R,h.tap()):de().coins>=U.cost?(de().coins-=U.cost,de().owned.push(R),de().pattern=R,h.evolve(),Ft(d.x,1,d.z,16773792,40,6)):h.bump(),dn(),d.setPattern(R),Oh(R),La()},_.append(Et)}}Ze("toLook",()=>{La(),fn("look")});function vr(){s(".purse2",R=>{R.textContent="\u{1FA99} "+de().coins});let _=n("uplist");_.innerHTML="";for(let R in Jh){let U=Jh[R],X=de().up[R],ht=U.cost[X],Et=pn("div",`<b>${U.icon}</b><div>${U.name}<small>${U.text}</small><small>${"\u25CF".repeat(X)}${"\u25CB".repeat(U.cost.length-X)}</small></div>`,"card"),$t=pn("button",ht?"\u{1FA99} "+ht:"Full",ht&&de().coins>=ht?"on":"");$t.onclick=()=>{ht&&de().coins>=ht?(de().coins-=ht,de().up[R]++,dn(),h.level(),vr()):h.bump()},Et.append($t),_.append(Et)}}Ze("toUp",()=>{vr(),fn("ups")});function E(_){let R=n("plist");if(R.innerHTML="",R.classList.toggle("pick",!!_),n("players").querySelector("h2").textContent=_?"Pick your picture":"Who is playing?",n("players").querySelector(".back").style.display=Ht.players.length?"":"none",_){for(let U of Xf.filter(X=>!Ht.players.some(ht=>ht.pic===X))){let X=pn("button",U,"face");X.onclick=()=>{h.wake(),h.tap(),Ql(U),bn()},R.append(X)}return}if(Ht.players.forEach((U,X)=>{let ht=pn("div","",X===Ht.cur?"on":""),Et=pn("button",U.pic,"face");Et.onclick=()=>{Ht.cur=X,dn(),h.tap(),bn()},ht.append(Et,pn("div",`Day ${U.day} &nbsp; \u{1FA99} ${U.coins}`));for(let[$t,V]of[["Start again",()=>qf(X)],["Remove",()=>Yf(X)]]){let Qt=pn("button",$t,"mini"),_t=!1;Qt.onclick=()=>{if(!_t){_t=!0,Qt.textContent="Sure?",Qt.style.background="#a03a22";return}V(),h.tap(),bn(),Ht.players.length?(E(),fn("players")):(E(!0),fn("players"))},ht.append(Qt)}R.append(ht)}),Ht.players.length<6){let U=pn("div",""),X=pn("button","\uFF0B","face");X.onclick=()=>{h.tap(),E(!0)},U.append(X,pn("div","New player")),R.append(U)}}Ze("who",()=>{E(),fn("players")}),document.addEventListener("visibilitychange",()=>{document.hidden&&$i(!0)});let O=1,Q=1,q=new B(0,0,6);function K(){let _=u.boss;if(!_)return;let R=Math.atan2(_.z-d.z,_.x-d.x);if(_.tired)d.want=R;else if(_.state==="aim")if(_.circle.back.visible){let U=_.circle.back.position;d.want=Math.atan2(d.z-U.z,d.x-U.x)||0}else d.want=(_.dir||0)+Math.PI/2;else d.want=R+Math.PI*.55}function Ct(){let _=u.ch.goal,R=1e9,U=null;for(let X of b)if(X.alive&&T(X)>T(d)&&Math.hypot(X.x-d.x,X.z-d.z)<12)return;if(_==="power"){for(let X of yt)if(X.g.visible){let ht=Math.hypot(X.x-d.x,X.z-d.z);ht<R&&(R=ht,U=X)}}if(_==="snake"){for(let X of b)if(X.alive&&T(X)<T(d)){let ht=Math.hypot(X.cx[30]-d.x,X.cz[30]-d.z);ht<R&&(R=ht,U={x:X.cx[30],z:X.cz[30]})}}for(let X of et)if(X.type===_||_==="swim"&&Wn(X.x,X.z)>.8){let ht=Math.hypot(X.x-d.x,X.z-d.z);ht<R&&(R=ht,U=X)}if(U){d.want=Math.atan2(U.z-d.z,U.x-d.x);for(let X of Cn)if(Math.hypot(X.x-d.x-Math.cos(d.want)*3,X.z-d.z-Math.sin(d.want)*3)<X.r+1){d.want+=.9;break}}}function Wt(_){let R=xt.dir,U=Me();U!==null&&(R=U),e?(d.think=d.think||0,ft(d,_),u.boss?K():u.ch&&Ct()):R!==null&&(d.want=R);let X=(xt.sprint||xt.keys.Space||xt.keys.ShiftLeft||e&&u.boss&&u.boss.state==="aim")&&O>.02;if(O=p(O+(X?-_/(2+de().up.sprint*.5):_/4),0,1),X&&h.whoosh(),u.endWait>0){if(u.endWait-=_,u.endWait<=0){Ia();return}}else if(u.phase==="round"||u.ch){let V=Math.ceil(u.t);u.t=Math.max(0,u.t-_),u.t<10&&Math.ceil(u.t)!==V&&u.t>0&&h.tick(),u.ch&&!ui(u.ch.goal)&&(u.ch.goal==="safe"?u.caught<3&&u.t<=0:u.count>=u.ch.n)?di(!0):u.ch&&u.ch.goal==="safe"&&u.caught>=3?di(!1):u.t<=0&&(u.ch?di(!1):ws(Ra[(u.day-1)%4].id,Math.min(430,130+u.day*22)))}let ht=!1,Et=J.giant>0;d.tR=y(d.level)*(Et?1.5:1);let $t=30*Q+16;for(let V of P){if(!V.alive){V.respawn-=_,V.respawn<=0?Dt(V):V.update(0,z);continue}let Qt=V!==d&&J.freeze>0;V!==d&&ft(V,_);let _t=Wn(V.x,V.z)>.4;V===d&&_t&&!V.wasWet&&h.splash(),V.wasWet=_t;let he=V===d?0:Math.hypot(V.x-d.x,V.z-d.z);V!==d&&T(V)>T(d)&&d.alive&&d.ghost<=0&&J.ghost<=0&&he<11&&(ht=!0),V.skip=he>$t+V.L,V.sink+=((_t?1:0)-V.sink)*Math.min(1,_*5),V.speed=Qt?0:V.base*(_t?.86:1)*(V===d?(X?1.5:1)*(J.speed>0?1.6:1):m().speed*(1+Math.min(12,u.day)*.012))*(1+V.level*.006),V.turn=V===d?p(V.speed/(1.5*V.R*V.K.stout*1.08),4.5,12):4.5/(.8+V.R*.5),V.openWant=0,V.hoodWant=.25,V.update(Qt?0:_,z),pe(V),_t&&!Qt&&(V.rip=(V.rip||0)-_,V.rip<0&&(V.rip=.22,L(V.x,V.z,1+V.R*2)))}ht&&h.rattle(),h.setSlide(d.alive?d.speed:0,d.sink>.5);for(let V of P){if(!V.alive)continue;V.headTip(Xt);let Qt=V.R*1.3+.55,_t=J.magnet>0;for(let he of et){if(he.held)continue;let ge=he.x-Xt[0],sn=he.z-Xt[1],bt=ge*ge+sn*sn;if(!(bt>130||he.type==="coin"&&V!==d)){if(bt<16&&(V.openWant=1),V===d&&_t&&bt>.01){let ye=Math.sqrt(bt),oe=Math.min(ye,16*_);he.x-=ge/ye*oe,he.z-=sn/ye*oe,he.y=.3}bt<Qt*Qt&&Mt(V,he)}}}if(u.endWait<=0)for(let V of P){if(!V.alive||V.ghost>0||V!==d&&J.freeze>0)continue;V.headTip(Xt);let Qt=T(V);for(let _t of P){if(V===_t||!_t.alive||_t.ghost>0||_t===d&&J.ghost>0||Math.hypot(_t.x-Xt[0],_t.z-Xt[1])>_t.L+5)continue;let he=!1,ge=!1,sn=V.R*.9,bt=T(_t);for(let ye=0;ye<=hi;ye+=2){let oe=Math.hypot(_t.cx[ye]-Xt[0],_t.cz[ye]-Xt[1]);if(oe<4&&(ge=!0),oe<_t.cr[ye]+sn){he=!0;break}}if(ge&&(Qt>bt&&(V.openWant=1),V.hoodWant=1),he&&Qt>bt){Pt(V,_t);break}}}if(u.boss){let V=u.boss;if(V.update(_,Es),V.dead){if(u.endWait<=0){rt("flash"),je=1;for(let Qt=0;Qt<6;Qt++)Ft(V.x+(f()-.5)*8,1+f()*2,V.z+(f()-.5)*8,Qt%2?16765514:10289034,14,8);u.coins+=10,di(!0)}}else{d.headTip(Xt);let Qt=d.R*.9;if(V.touches(Xt[0],Xt[1],Qt)){if(V.tired)d.openWant=1,d.hoodWant=1,V.hit(bs(),Es)&&(d.swallow(.1),h.bite(),je=Math.max(je,.25),Ft(Xt[0],1.5,Xt[1],16773792,12,5));else if(V.state==="move"){let _t=d.x-V.x,he=d.z-V.z,ge=Math.hypot(_t,he)||1;d.x+=_t/ge*_*6,d.z+=he/ge*_*6}}}}for(let V in J)J[V]>0&&(J[V]-=_);for(let V of yt){if(V.wait>0){V.wait-=_,V.wait<=0&&zt(V);continue}V.g.position.y=1.5+Math.sin(z*2+V.x)*.25,d.alive&&Math.hypot(V.x-d.x,V.z-d.z)<2+d.R&&(V.g.visible=!1,V.wait=9,ne(V.type))}Ee(_),Gt.visible=J.shield>0&&d.alive,Gt.visible&&(Gt.position.set(d.x,1,d.z),Gt.scale.setScalar(d.R*3.6+.12*Math.sin(z*5))),dt(_)}let At=!1;function Ot(_){if(_!==At){At=_;for(let R of[d.body.material])R.transparent=_,R.opacity=_?.45:1,R.needsUpdate=!0}}function Jt(_){u.paused&&(_=0),z+=_,u.on&&!u.paused?Wt(_):!u.on&&n("home").classList.contains("show")&&xr(_),Ot(J.ghost>0),F=Math.pow(Math.max(1,Q),.6);for(let bt of et){if(bt.s<1&&(bt.s=Math.min(1,bt.s+_*3)),bt.type==="frog"&&!bt.held)if(bt.hop-=_,bt.hop<.4&&bt.hop>0){let ye=1-bt.hop/.4;bt.y=Math.sin(ye*Math.PI)*.7,bt.x+=Math.sin(bt.rot)*_*3,bt.z+=Math.cos(bt.rot)*_*3,Math.hypot(bt.x,bt.z)>Ye-5&&(bt.rot+=Math.PI)}else bt.hop<=0&&(bt.hop=1.5+f()*3,bt.rot+=(f()-.5)*2,bt.y=0);ce(bt)}for(let bt in Z)Z[bt].mesh.instanceMatrix.needsUpdate=!0;ot.instanceMatrix.needsUpdate=!0;for(let bt of fe)if(bt.t>0){bt.t-=_;let ye=1-bt.t/1.3;bt.m.scale.setScalar(bt.s*(.6+ye*2.4)),bt.m.material.opacity=.5*(1-ye),bt.m.visible=bt.t>0}for(let bt=0;bt<H;bt++)ut[bt]>0&&(ut[bt]-=_,j[bt*3+1]-=9*_,G[bt*3]+=j[bt*3]*_,G[bt*3+1]+=j[bt*3+1]*_,G[bt*3+2]+=j[bt*3+2]*_,ut[bt]<=0&&(G[bt*3+1]=-50));Tt.attributes.position.needsUpdate=Tt.attributes.color.needsUpdate=!0;let R=l.aspect<1;if(!u.on&&n("home").classList.contains("show")){let bt=Ci(-58)+14,ye=R?1.35:1,oe=n("look").classList.contains("show");return l.position.set(bt+7*ye,6.5*ye,-56+15*ye),l.lookAt(bt-3+(oe&&!R?4:0),R?oe?-1.5:1.5:.9,-60),q.set(bt,0,-58),Q=1,c.shaft=.5,c.update(z,q,34),se(_)}for(let bt of P){let ye=T(bt),oe=T(d);bt===d?bt.setLabel(String(ye),"#ffffff"):bt.setLabel(String(ye),ye<oe?"#8dff7a":ye>oe?"#ff6a5a":"#ffe36a")}let U=(.72+Ht.far*.14)*(1+d.level*.026)*(R?1.3:1)*(window.zoomMul||1),X=u.boss?Math.min(26,Math.hypot(u.boss.x-d.x,u.boss.z-d.z)):0,ht=u.boss?(R?1.9:1.45)+X*.022:0,Et=Math.max(ht,Math.min(U,(R?2.9:2.2)*(window.zoomMul||1)));Q+=(Et-Q)*Math.min(1,_*1.5),c.shaft=Math.min(1,1.1/Q);let $t=d.x,V=d.z;if(u.boss){let bt=u.boss.x-$t,ye=u.boss.z-V,oe=Math.hypot(bt,ye)||1,Be=Math.min(oe*.4,9);$t+=bt/oe*Be,V+=ye/oe*Be*(ye>0?.9:.6)}q.x+=($t-q.x)*Math.min(1,_*5),q.z+=(V-q.z)*Math.min(1,_*5),je=Math.max(0,je-_*1.6);let Qt=je*je*.9,_t=25*Q;if(l.position.set(q.x+Math.sin(z*61)*Qt,_t+Math.sin(z*47)*Qt,q.z+_t*.72),l.lookAt(q.x,0,q.z-1.5*Q),window.camFix){let bt=window.camFix;l.position.set(d.x+bt[0],bt[1],d.z+bt[2]),l.lookAt(d.x+(bt[3]||0),bt[4]||.5,d.z+(bt[5]||0))}for(let bt of P)bt.label.scale.set(2.6*Q,1.3*Q,1);c.update(z,q,34*Q+6),gt.energy.style.width=O*100+"%";let he=Math.ceil(u.t),ge=n("time");ge.classList.toggle("low",he<=10),St(ge,u.phase==="boss"&&!u.ch?"Boss!":`${he/60|0}:${String(he%60).padStart(2,"0")}`),St(n("coins"),"\u{1FA99} "+u.coins),St(n("goal"),u.ch&&!ui(u.ch.goal)?u.ch.goal==="safe"?`${u.ch.i} ${"\u2764\uFE0F".repeat(Math.max(0,3-u.caught))}`:`${u.ch.i} ${Math.min(u.count,u.ch.n)} / ${u.ch.n}`:""),u.boss&&(n("bosshp").style.width=u.boss.hp/u.boss.max*100+"%",St(n("hearts"),"\u2764\uFE0F".repeat(Math.max(0,u.hearts))+"\u{1F5A4}".repeat(Math.max(0,u.maxHearts-u.hearts))));let sn="";for(let bt in J)J[bt]>0&&(sn+=`<span class="chip">${Ii[bt].icon} ${Math.ceil(J[bt])}</span>`);gt.chips._t!==sn&&(gt.chips._t=sn,gt.chips.innerHTML=sn),se(_)}function se(_){wt>0&&(wt-=_,wt<=0&&gt.banner.classList.remove("show"))}if(Kt(Ht.q==="auto"?Ht.step:Ht.q),bn(),Ht.players.length||(E(!0),fn("players")),Jt(0),a.render(o,l),n("cover").classList.add("hide"),setTimeout(()=>n("cover").remove(),700),window.__ready=!0,t)window.game={player:d,rivals:b,snakes:P,save:Ht,me:de,applyQuality:Kt,gain:D,camera:l,scene:o,renderer:a,world:c,G:u,foods:et,input:xt,active:J,power:ne,startDay:Ae,startChallenge:Qe,startBoss:ws,ready:Lt,goHome:bn,addPlayer:Ql,open:fn,setFar:_=>{Ht.far=_},start:()=>{Ht.players.length||Ql("\u{1F98A}"),Ae()}},window.step=(_,R=1/30)=>{for(let U=0;U<_;U++)Jt(R);return a.render(o,l),a.info.render},window.tick=(_,R=1/30)=>{for(let U=0;U<_;U++)Jt(R)},window.done=!0;else{let _=performance.now(),R=U=>{let X=Math.max(0,Math.min(.05,(U-_)/1e3));_=U,Jt(X),a.render(o,l),requestAnimationFrame(R)};requestAnimationFrame(R)}}pv();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
